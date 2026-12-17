// Camada Firebase (SDK modular, sem framework). Carregada dinamicamente pelo index.html:
// se algo falhar aqui, o jogo continua funcionando normalmente.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js';
import {
  getAuth, setPersistence, browserLocalPersistence, onAuthStateChanged, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, signOut, sendPasswordResetEmail, updateProfile
} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js';
import {
  getFirestore, doc, getDoc, updateDoc, writeBatch, collection, query, where, orderBy, limit, getDocs,
  serverTimestamp, addDoc, deleteDoc, setDoc
} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

const configured = !!firebaseConfig.apiKey && !/COLE_AQUI/.test(firebaseConfig.apiKey) && !/COLE_AQUI/.test(firebaseConfig.appId);
const CATS = ['bullet', 'blitz', 'rapid', 'classical'];
const DEFAULT_RATINGS = () => Object.fromEntries(CATS.map(c => [c, { r: 1500, rd: 350, vol: 0.06, n: 0 }]));
const SETTING_KEYS = ['sound', 'master', 'fx', 'bt', 'ps', 'bg', 'anim', 'coords', 'hints', 'moves'];
const listeners = new Set();
const Cloud = {
  configured, user: null, profile: null, ready: false, CATS,
  onChange(fn) { listeners.add(fn); if (Cloud.ready) fn(Cloud) },
  _emit() { listeners.forEach(f => { try { f(Cloud) } catch (e) { console.error(e) } }) }
};
window.Cloud = Cloud;

// categoria pelo tempo estimado de uma partida (base + 40 * incremento), como no Lichess
Cloud.categoryOf = (base, inc) => { if (!base) return 'unlimited'; const t = base + 40 * inc; return t < 180 ? 'bullet' : t < 480 ? 'blitz' : t < 1500 ? 'rapid' : 'classical' };

const ERR = {
  'auth/email-already-in-use': 'Este e-mail já está cadastrado.', 'auth/invalid-email': 'E-mail inválido.', 'auth/weak-password': 'A senha precisa ter ao menos 6 caracteres.',
  'auth/invalid-credential': 'E-mail ou senha incorretos.', 'auth/wrong-password': 'E-mail ou senha incorretos.', 'auth/user-not-found': 'E-mail ou senha incorretos.',
  'auth/too-many-requests': 'Muitas tentativas. Aguarde um pouco e tente de novo.', 'auth/network-request-failed': 'Sem conexão com o servidor.',
  'permission-denied': 'O servidor recusou a operação (verifique se as regras do Firestore foram publicadas).'
};
const msg = e => ERR[e && e.code && String(e.code).replace('firestore/', '')] || ERR[e && e.code] || (e && e.message) || 'Erro inesperado.';
Cloud.errorMessage = msg;

if (!configured) { Cloud.ready = true; Cloud._emit() }
else {
  const app = initializeApp(firebaseConfig), auth = getAuth(app), db = getFirestore(app);
  setPersistence(auth, browserLocalPersistence).catch(() => { }); // sessão persiste entre visitas
  const refresh = async () => {
    const u = auth.currentUser; Cloud.user = u ? { uid: u.uid, email: u.email } : null; Cloud.profile = null;
    if (u) { try { const s = await getDoc(doc(db, 'users', u.uid)); Cloud.profile = s.exists() ? s.data() : null } catch (e) { console.error(e) } }
    Cloud.ready = true; Cloud._emit()
  };
  onAuthStateChanged(auth, () => { refresh() });

  Cloud.usernameFree = async n => { const s = await getDoc(doc(db, 'usernames', n.toLowerCase())); return !s.exists() };
  Cloud.signUp = async ({ email, password, username, country }) => {
    if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) throw new Error('Nome de jogador: 3 a 20 letras, números ou _.');
    console.log("[TESTE] Verificando username...");
    const livre = await Cloud.usernameFree(username);
    console.log("[TESTE] Username disponível:", livre);
    if (!livre) throw new Error("Esse nome de usuário já está em uso.");
    console.log("[TESTE] Verificação concluída. Criando conta...");
    const cred = await createUserWithEmailAndPassword(auth, email, password), u = cred.user;
    try {
      console.log("[DIAGNÓSTICO]", {
        uid: u.uid,
        authUid: auth.currentUser?.uid,
        username,
        usernameLower: username.toLowerCase(),
        country,
        createdAt: "serverTimestamp()"
      });
      console.log("UID:", u.uid);
      console.log("AUTH UID:", auth.currentUser?.uid);
      console.log("USERNAME:", username);
      console.log("USERNAME LOWER:", username.toLowerCase());
      console.log("COUNTRY:", JSON.stringify(country));
      console.log("COUNTRY TYPE:", typeof country);
      const b = writeBatch(db);
      const lower = username.toLowerCase();

      console.log("[TESTE] UID autenticado:", u.uid);
      console.log("[TESTE] Criando username e perfil...");

      b.set(doc(db, 'usernames', lower), {
        uid: u.uid
      });

      b.set(doc(db, 'users', u.uid), {
        username,
        usernameLower: lower,
        country: country || '',
        createdAt: serverTimestamp()
      });

      console.log("[TESTE] Enviando batch...");

      await b.commit();

      console.log("[TESTE] Cadastro concluído!");

      await updateProfile(u, {
        displayName: username
      }).catch(() => { });

    } catch (e) {
      console.error("[ERRO NO BATCH]", e.code, e.message);
      await u.delete().catch(() => { });
      throw e;
    }
    await refresh()
  };
  Cloud.signIn = (email, password) => signInWithEmailAndPassword(auth, email, password);
  Cloud.logout = () => signOut(auth);
  Cloud.reset = email => sendPasswordResetEmail(auth, email);

  Cloud.saveSettings = async cfg => {
    if (!auth.currentUser || !Cloud.profile) return;
    const s = {}; for (const k of SETTING_KEYS) if (cfg[k] !== undefined) s[k] = cfg[k];
    await updateDoc(doc(db, 'users', auth.currentUser.uid), { settings: s }); Cloud.profile.settings = s
  };
  Cloud.saveCountry = async c => { await updateDoc(doc(db, 'users', auth.currentUser.uid), { country: c }); Cloud.profile.country = c };

  // histórico privado de partidas NÃO ranqueadas (rated sempre false; ver firestore.rules)
  Cloud.saveGame = async g => {
    if (!auth.currentUser || !Cloud.profile) return;
    const d = { mode: g.mode, rated: false, category: g.category, tc: g.tc, result: g.result, moves: g.moves.slice(0, 600), plies: Math.min(g.moves.length, 600), createdAt: serverTimestamp() };
    if (g.color) d.color = g.color; if (Number.isInteger(g.botElo)) d.botElo = g.botElo; if (g.reason) d.reason = String(g.reason).slice(0, 120);
    await addDoc(collection(db, 'users', auth.currentUser.uid, 'games'), d)
  };
  Cloud.history = async (n = 30) => {
    if (!auth.currentUser) return [];
    const s = await getDocs(query(collection(db, 'users', auth.currentUser.uid, 'games'), orderBy('createdAt', 'desc'), limit(n)));
    return s.docs.map(x => ({ id: x.id, ...x.data(), createdAt: x.data().createdAt && x.data().createdAt.toDate ? x.data().createdAt.toDate() : null }))
  };
  Cloud.deleteGame = id => deleteDoc(doc(db, 'users', auth.currentUser.uid, 'games', id));

  // dados competitivos: somente leitura (escritos pelo Worker)
  Cloud.ratings = async () => {
    if (!auth.currentUser) return DEFAULT_RATINGS();
    const s = await getDoc(doc(db, 'ratings', auth.currentUser.uid)); return s.exists() ? s.data() : DEFAULT_RATINGS()
  };
  Cloud.stats = async () => { if (!auth.currentUser) return null; const s = await getDoc(doc(db, 'stats', auth.currentUser.uid)); return s.exists() ? s.data() : null };
  Cloud.activeSeason = async () => {
    const s = await getDocs(query(collection(db, 'seasons'), where('active', '==', true), limit(1)));
    return s.empty ? null : { id: s.docs[0].id, ...s.docs[0].data() }
  };
  Cloud.leaderboard = async ({ season, category, country, n = 50 }) => {
    const c = [where('season', '==', season), where('category', '==', category)]; if (country) c.push(where('country', '==', country));
    const s = await getDocs(query(collection(db, 'standings'), ...c, orderBy('rating', 'desc'), limit(n))); return s.docs.map(x => x.data())
  };
}
