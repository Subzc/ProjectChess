/* ProjectChess: matchmaking 1x1 (Firestore) + lobby e detalhes visuais */
(()=>{
const css=document.createElement('style');css.textContent=`
#menu{background:radial-gradient(120% 40% at 50% 0,#d9b36c22,transparent),repeating-linear-gradient(45deg,#ffffff04 0 14px,transparent 14px 28px)}
.card{border:1px solid #d9b36c2e!important;transition:transform .18s,border-color .18s}.card:not(:disabled):hover{transform:translateX(4px);border-color:#d9b36c!important}
#cOn{background:linear-gradient(110deg,#4d6b2c,#2b2926 75%)!important}
.ox{margin:12px 0;padding:12px;border:1px solid #d9b36c40;border-radius:10px;background:var(--panel2)}.ox h3{margin:0 0 6px;color:#d9b36c}.ox p{margin:4px 0;color:var(--mut)}
.mini{display:grid;grid-template-columns:repeat(8,1fr);max-width:208px;margin:8px auto;border:4px solid #5a4327;border-radius:4px;font:20px/26px serif;text-align:center}.mini i{font-style:normal;height:26px;background:#ebecd0;color:#111}.mini i.d{background:#739552}
.hero{display:flex;gap:16px;flex-wrap:wrap;justify-content:space-between;align-items:center;background:linear-gradient(120deg,#3c2f1c,var(--panel))}
.nums{display:flex;gap:22px}.nums b{display:block;font-size:28px;color:#d9b36c}
.tcs{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}.tcs button{padding:14px;text-align:left}.tcs b{display:block;font-size:20px}
.radar{width:120px;height:120px;border-radius:50%;margin:14px auto;border:2px solid #d9b36c;background:conic-gradient(#d9b36c88,transparent 30%);animation:spin 1.6s linear infinite}@keyframes spin{to{transform:rotate(1turn)}}
#chat{display:flex;gap:6px;flex-wrap:wrap;padding:8px}#chat[hidden]{display:none}
@media(prefers-reduced-motion:reduce){.radar{animation:none}.card{transition:none}}`;
document.head.append(css);

const TCS=[['60+0','1 min','Bullet'],['120+1','2 | 1','Bullet'],['180+2','3 | 2','Blitz'],['300+0','5 min','Blitz'],['600+0','10 min','Rápida'],['900+10','15 | 10','Rápida']];
const MSG=['Boa sorte!','Bom lance!','Ops…','Bom jogo!','Obrigado!'];
let F,db,g=null,search=null,remote=false,flagAt=0;

async function fire(){if(db)return true;
 const C=cl();if(!C||!C.user||!C.profile){showAccount();return false}
 // usa a mesma versão do SDK que o cloud.js já carregou
 const url=performance.getEntriesByType('resource').map(e=>e.name).find(n=>/gstatic\.com\/firebasejs\/.+\/firebase-app\.js/.test(n))||'https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js'; // mesma versão do cloud.js
 const A=await import(url);F=await import(url.replace('firebase-app','firebase-firestore'));db=F.getFirestore(A.getApps()[0]);return true}
const falha=(onde,e)=>{console.error(onde,e);toast(`Erro em ${onde}: ${e.code||e.message}`,'err')};
const me=()=>cl().user.uid,ref=(c,id)=>F.doc(db,c,id);
const key_=()=>'pc.on'+(cl()&&cl().user?cl().user.uid:'');
const record=()=>{try{return JSON.parse(localStorage.getItem(key_()))||[]}catch(e){return[]}};
const eloOf=tc=>{const[a,b]=tc.split('+');return Math.round(rating(load(),catOf(+a,+b)))};

async function lobby(){if(g&&!over){pg.hidden=true;return}if(!await fire())return;
 const h=record(),n=r=>h.filter(x=>x.r===r).length;
 let q_=[];try{q_=(await F.getDocs(F.collection(db,'queue'))).docs.map(d=>d.data()).filter(fresh)}catch(e){falha('fila',e)}
 page(`<div class="bx hero"><div><h1>Arena online</h1><p>${esc(cl().profile.username)}, escolha o ritmo e enfrente uma pessoa de verdade.</p></div><div class="nums"><span><b>${n('V')}</b>vitórias</span><span><b>${n('E')}</b>empates</span><span><b>${n('D')}</b>derrotas</span></div></div>
 <div class="bx"><h3>Ritmo</h3><div class="tcs">${TCS.map(([v,l,c])=>`<button data-q="${v}"><b>${l}</b>${c}, Elo ${eloOf(v)}<br><small>${q_.filter(x=>x.tc===v&&!x.match).length} na fila</small></button>`).join('')}</div></div>
 <div class="bx"><h3>Como funciona o pareamento</h3><p>Você entra na fila do ritmo escolhido. Primeiro procuramos alguém a até 100 pontos do seu Elo, e a faixa aumenta 50 pontos a cada 2 segundos. As cores são sorteadas. Partidas online são casuais e não alteram o Elo.</p></div>
 <div class="bx"><h3>Últimos adversários</h3>${h.slice(0,8).map(x=>`<p>${{V:'Vitória',E:'Empate',D:'Derrota'}[x.r]} contra <b>${esc(x.opp)}</b>, ${x.tc}, ${x.n} lances</p>`).join('')||'<p>Sua primeira partida aparece aqui.</p>'}</div>`);
 qa('[data-q]',b=>b.onclick=()=>find(b.dataset.q))}
const fresh=x=>x.at&&Date.now()-x.at.toMillis()<60000;

async function find(tc){stop();const s=search={tc,t0:Date.now(),elo:eloOf(tc)},mine=ref('queue',me());
 try{await F.setDoc(mine,{uid:me(),name:cl().profile.username,elo:s.elo,tc,match:'',at:F.serverTimestamp()})}catch(e){search=null;toast('Não foi possível entrar na fila. Confira as regras.','err');return}
 pg.hidden=true;modal(`<h2>Procurando adversário</h2><div class="radar"></div><p id="sT"></p><div class="ctl"><button id="sX">Cancelar busca</button></div>`);pend=true;
 $('sX').onclick=()=>{stop();pend=false;closeModal()};
 s.un=F.onSnapshot(mine,d=>{const m=d.data()&&d.data().match;if(m&&search===s)join(m)});
 let tick=0;s.iv=setInterval(async()=>{const sec=Math.round((Date.now()-s.t0)/1000),range=100+Math.floor(sec/2)*50;
  if($('sT'))$('sT').textContent=`${sec} s na fila, faixa de Elo ${s.elo-range} a ${s.elo+range}`;
  if(++tick%10===0)F.updateDoc(mine,{at:F.serverTimestamp()}).catch(()=>{});
  if(tick%2||s.busy)return;s.busy=true;
  try{const L=(await F.getDocs(F.query(F.collection(db,'queue'),F.where('tc','==',tc)))).docs.map(d=>d.data()).filter(x=>x.uid!==me()&&!x.match&&fresh(x)&&Math.abs(x.elo-s.elo)<=range).sort((a,b)=>Math.abs(a.elo-s.elo)-Math.abs(b.elo-s.elo));
   if(L[0]&&search===s)await pair(L[0],s)}catch(e){console.warn(e)}s.busy=false},1000)}
async function pair(o,s){const id=F.doc(F.collection(db,'live')).id,a={uid:me(),name:cl().profile.username,elo:s.elo},b={uid:o.uid,name:o.name,elo:o.elo},[w,k]=Math.random()<.5?[a,b]:[b,a],ms=+s.tc.split('+')[0]*1000;
 await F.runTransaction(db,async t=>{const x=await t.get(ref('queue',me())),y=await t.get(ref('queue',o.uid));
  if(!x.exists()||!y.exists()||x.data().match||y.data().match)return;
  t.set(ref('live',id),{players:[w.uid,k.uid],w,b:k,tc:s.tc,moves:[],clk:{w:ms,b:ms},status:'playing',winner:'',reason:'',draw:'',chat:{by:'',i:0,n:0},lastAt:F.serverTimestamp()});
  t.update(x.ref,{match:id});t.update(y.ref,{match:id})})}
function stop(){if(!search)return;clearInterval(search.iv);search.un&&search.un();search=null;F.deleteDoc(ref('queue',me())).catch(()=>{})}

async function join(id){stop();pend=false;closeModal();const d=(await F.getDoc(ref('live',id))).data(),color=d.w.uid===me()?'w':'b',opp=color==='w'?d.b:d.w;
 g={id,color,opp,tc:d.tc,chat:0,assist:d.assist,friend:!!d.invite,tid:d.tid,tkey:d.tkey};const t=$('tc');if(![...t.options].some(o=>o.value===d.tc))t.add(new Option(d.tc,d.tc));t.value=d.tc;
 rk=false;vs={color:color==='w'?'b':'w',elo:opp.elo,online:true,opp};flip=color==='b';pg.hidden=true;baseNew();names();$('chat').hidden=false;$('bNew').disabled=t.disabled=true;
 toast(`Você joga de ${color==='w'?'brancas':'pretas'} contra ${opp.name}.${d.assist==='codigos'?' Códigos liberados para os dois.':''}`);$('code').value='';
 g.un=F.onSnapshot(ref('live',id),s=>sync(s.data()),()=>toast('Conexão com a partida perdida.','err'))}
function names(){if(!g)return;const mine=`${cl().profile.username} (${eloOf(g.tc)})`,their=`${g.opp.name} (${g.opp.elo})`;$('nBot').textContent=mine;$('nTop').textContent=their}
function sync(d){if(!g||!d)return;
 while(!over&&d.moves.length>mv.length){const m=legal(S).find(x=>uciOf(x)===d.moves[mv.length]);if(!m)break;remote=true;doMove(m);remote=false;clk={...d.clk};drawClk();names()}
 if(d.chat.n>g.chat){g.chat=d.chat.n;if(d.chat.by!==me())toast(`${g.opp.name}: ${MSG[d.chat.i]||''}`)}
 if(d.draw&&d.draw!==me()&&!over){$('bDraw').classList.add('on');toast('Empate oferecido. Toque em Empate para aceitar.')}g.draw=d.draw;
 if(d.status==='over'&&!over){remote=true;finish(d.reason,d.winner?'win':'draw',d.winner||undefined);remote=false}}
const send=o=>g&&F.updateDoc(ref('live',g.id),o).catch(e=>console.warn(e));

const baseNew=newGame,baseDo=doMove,baseFin=finish,baseUp=updUI,baseBot=botTurn,baseRec=recordGame,baseJudge=judge,baseHint=hint;
const live=()=>g&&!over;
doMove=m=>{const mineTurn=g&&!remote&&S.turn===g.color;baseDo(m);names();if(mineTurn){$('bDraw').classList.remove('on');send({moves:mv.map(uciOf),clk:{...clk},lastAt:F.serverTimestamp(),draw:''})}};
botTurn=()=>vs&&vs.online?undefined:baseBot();
judge=(...a)=>live()?undefined:baseJudge(...a);
hint=(...a)=>{if(!live())return baseHint(...a);if(g.assist==='codigos'&&cheat())return treino(ghost(),!a[0]);if(g.assist&&!a[0])return treino(false,true);if(!a[0])toast('Sem dicas nesta partida.')};
recordGame=(...a)=>g?undefined:baseRec(...a);
updUI=()=>{baseUp();if(live()){$('bAn').disabled=true;$('bDraw').disabled=false;$('bDraw').title='Oferecer ou aceitar empate'}};
finish=(text,kind,winner)=>{if(!g)return baseFin(text,kind,winner);
 // o relógio do adversário tem 4 s de tolerância para o lance chegar
 if(!remote&&winner===g.color&&text.startsWith('Tempo')){flagAt=flagAt||Date.now();if(Date.now()-flagAt<4000)return}
 baseFin(text,kind,winner);flagAt=0;if(g.tid&&!remote&&window.PC&&PC.onEnd)try{PC.onEnd(g,winner||'')}catch(e){console.warn(e)}
 $('chat').hidden=true;$('bNew').disabled=$('tc').disabled=false;
 if(!remote)setTimeout(()=>send({status:'over',winner:winner||'',reason:text}),300);
 const r=!winner?'E':winner===g.color?'V':'D';localStorage.setItem(key_(),JSON.stringify([{r,opp:g.opp.name,tc:g.tc,n:Math.ceil(mv.length/2)},...record()].slice(0,50)));
 const tc=g.tc,fr=g.friend?friends.find(f=>other(f)===g.opp.uid):null,isF=g.friend;setTimeout(()=>{const b=$('mNew');if(b){b.textContent=isF?'Revanche':'Buscar outra partida';b.onclick=()=>{closeModal();leave();isF?fr&&invite(fr):find(tc)}}},1100)};
function leave(){if(!g)return;g.un&&g.un();g=null;vs=null;$('chat').hidden=true;$('bDraw').classList.remove('on')}

$('status').insertAdjacentHTML('afterend',`<div id="chat" hidden>${MSG.map((m,i)=>`<button data-m="${i}">${m}</button>`).join('')}</div>`);
let last_=0;$('chat').onclick=e=>{const i=e.target.dataset.m;if(i==null||Date.now()-last_<3000)return;last_=Date.now();send({chat:{by:me(),i:+i,n:Date.now()}})};
const oDraw=$('bDraw').onclick,oMenu=$('bMenu').onclick,oNew=$('bNew').onclick;
$('bDraw').onclick=e=>{if(!live())return g?undefined:oDraw(e);
 if(g.draw&&g.draw!==me())finish('Empate por acordo','draw');else{send({draw:me()});toast('Proposta de empate enviada.')}};
$('bMenu').onclick=e=>{if(live()){toast('Termine ou desista da partida antes de sair.');return}leave();oMenu(e)};
$('bNew').onclick=e=>{leave();oNew(e)};
for(const id of['cBots','cFriend','bBot']){const o=$(id).onclick;$(id).onclick=e=>{if(live())return toast('Há uma partida online em andamento.');leave();o&&o(e)}}
$('cOn').onclick=lobby;addEventListener('pagehide',stop);

/* modo fantasma (só contra o Stockfish): o melhor lance vai para o celular, sem seta */
const NOME={p:'Peão',n:'Cavalo',b:'Bispo',r:'Torre',q:'Dama',k:'Rei'};
window.ghostSend=async u=>{if(!u||!vs||(vs.online&&g?.assist!=='codigos')||!await fire())return;
 const de=8*(8-u[1])+'abcdefgh'.indexOf(u[0]),peca=NOME[(S.b[de]||'p').toLowerCase()];
 F.setDoc(F.doc(db,'users',me(),'assist','move'),{texto:`${u.slice(0,2)} → ${u.slice(2,4)}`,peca:peca+(u[4]?`, promova a ${NOME[u[4]]}`:''),at:F.serverTimestamp()}).catch(e=>falha('lance no celular',e))};
/* no celular: abra o site com #espelho no fim do endereço (ex.: https://subzc.github.io/projectchess/#espelho), na mesma conta do computador */
let mirror=null;const wantMirror=()=>/^#espelho\/?$/i.test(location.hash);
function stopMirror(){if(!mirror)return;clearInterval(mirror.wait);mirror.un&&mirror.un();try{mirror.wl&&mirror.wl.release()}catch(e){}mirror.v&&mirror.v.remove();mirror=null}
function startMirror(){if(mirror||!wantMirror())return;const m=mirror={};
 // a tela preta só entra depois do login, para não cobrir o formulário de entrada
 m.wait=setInterval(async()=>{const C=cl();if(!C||!C.user||!C.profile||m.busy)return;m.busy=true;
  let ok=false;try{ok=await fire()}catch(e){console.error(e)}m.busy=false;if(!ok||mirror!==m)return;clearInterval(m.wait);
  const v=m.v=document.createElement('div');v.id='mirror';v.style.cssText='position:fixed;inset:0;z-index:999;background:#000;color:#d9b36c;display:grid;place-content:center;text-align:center;font:600 20px var(--sans,sans-serif);padding:16px';v.textContent='Aguardando o lance…';document.body.append(v);
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(w=>{m.wl=w}).catch(()=>{})}catch(e){} // mantém a tela acesa
  m.un=F.onSnapshot(F.doc(db,'users',me(),'assist','move'),d=>{const x=d.data();if(x)v.innerHTML=`<div>${esc(x.peca)}</div><div style="font-size:64px">${esc(x.texto)}</div>`},e=>{v.textContent='Sem conexão com a conta ('+(e.code||e.message)+')';console.error('espelho',e)})},500)}
addEventListener('hashchange',()=>{wantMirror()?startMirror():stopMirror()});startMirror();

/* amigos e convites */
const css2=document.createElement('style');css2.textContent=`
#fBtn{position:fixed;right:16px;bottom:16px;z-index:40;border-radius:24px;padding:12px 20px;background:#d9b36c;color:#1d1b19;font-weight:800}
#fBar{position:fixed;top:0;right:0;bottom:0;width:min(310px,100%);z-index:41;overflow:auto;padding:16px;background:var(--panel);border-left:1px solid #d9b36c55;box-shadow:-14px 0 34px #0008}#fBar[hidden],#inv[hidden]{display:none}
.fr{display:flex;align-items:center;gap:8px;padding:10px;margin:6px 0;background:var(--panel2);border-radius:8px}.fr b{flex:1}.fdot{width:9px;height:9px;border-radius:50%;background:#666}.fdot.on{background:#81b64c;box-shadow:0 0 8px #81b64c}
#inv{position:fixed;inset:0;z-index:45;overflow:auto;background:#000c;padding:16px}.iw{max-width:760px;margin:auto;padding:22px;border-radius:16px;border:1px solid #d9b36c;background:linear-gradient(160deg,#3c2f1c,var(--panel) 35%)}
.vs{display:flex;justify-content:space-around;align-items:center;text-align:center;margin:12px 0}.vs b{display:block;font-size:20px}.vs em{font:800 34px var(--sans);color:#d9b36c}
.og{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.og button{padding:12px;text-align:left;border:1px solid #ffffff22}.og button.on{border-color:#d9b36c;background:#d9b36c2b}.og small{display:block;color:var(--mut)}`;
document.head.append(css2);
document.body.insertAdjacentHTML('beforeend','<button id="fBtn">Amigos</button><aside id="fBar" hidden></aside><div id="inv" hidden></div>');
let friends=[],seen={},started=false,waiting=null;
const chave=(a,b)=>a<b?a+'_'+b:b+'_'+a,other=f=>f.users.find(u=>u!==me());
async function social(){if(started||!cl()||!cl().user||!cl().profile)return;started=true;if(!await fire()){started=false;return}
 const beat=()=>F.setDoc(ref('presence',me()),{at:F.serverTimestamp()}).catch(()=>{});beat();setInterval(()=>{beat();draw()},30000);
 const err=n=>e=>falha(n,e);
 F.onSnapshot(F.query(F.collection(db,'friendships'),F.where('users','array-contains',me())),s=>{friends=s.docs.map(d=>({id:d.id,...d.data()}));draw()},err('amigos'));
 F.onSnapshot(F.query(F.collection(db,'invites'),F.where('to','==',me())),s=>s.docs.forEach(d=>{const x=d.data();if(x.status==='pending'&&!seen[d.id]&&x.at&&Date.now()-x.at.toMillis()<120000){seen[d.id]=1;incoming(d.id,x)}}),err('convites'))}
setInterval(social,1500);
async function draw(){const bar=$('fBar'),pend_=friends.filter(f=>f.status==='pending'&&f.from!==me()).length;$('fBtn').textContent=pend_?`Amigos (${pend_} pedido)`:'Amigos';if(bar.hidden)return;
 const on={};await Promise.all(friends.map(async f=>{const d=await F.getDoc(ref('presence',other(f))).catch(()=>null);on[f.id]=d&&d.data()&&d.data().at&&Date.now()-d.data().at.toMillis()<70000}));
 const typed=$('fName')?$('fName').value:'';
 bar.innerHTML=`<h2>Amigos</h2><div class="fr"><input id="fName" placeholder="Nome do jogador" maxlength="20" style="flex:1;min-width:0"><button class="pri" id="fAdd">Adicionar</button></div>${friends.map(f=>{const n=esc(f.names[other(f)]),x=`<button data-x="${f.id}" aria-label="Remover">✕</button>`;return`<div class="fr"><span class="fdot ${on[f.id]?'on':''}"></span><b>${n}</b>${f.status==='ok'?`<button class="pri" data-i="${f.id}">Convidar</button>`:f.from===me()?'<small>enviado</small>':`<button class="pri" data-a="${f.id}">Aceitar</button>`}${x}</div>`}).join('')||'<p>Adicione um amigo pelo nome de jogador dele.</p>'}<button id="fClose">Fechar</button>`;
 $('fName').value=typed;$('fAdd').onclick=add;$('fClose').onclick=()=>bar.hidden=true;
 bar.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>F.updateDoc(ref('friendships',b.dataset.a),{status:'ok'}));
 bar.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>F.deleteDoc(ref('friendships',b.dataset.x)));
 bar.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>invite(friends.find(f=>f.id===b.dataset.i)))}
async function add(){const name=$('fName').value.trim(),d=name&&await F.getDoc(ref('usernames',name.toLowerCase()));
 if(!d||!d.exists())return toast('Jogador não encontrado.','err');const u=d.data().uid;if(u===me())return toast('Esse é o seu próprio nome.','err');
 if(friends.some(f=>other(f)===u))return toast('Esse jogador já está na lista.');
 await F.setDoc(ref('friendships',chave(me(),u)),{users:[me(),u],names:{[me()]:cl().profile.username,[u]:name},from:me(),status:'pending'}).then(()=>{$('fName').value='';toast('Pedido enviado.')},e=>falha('pedido de amizade',e))}
$('fBtn').onclick=async()=>{if(!await fire())return;await social();$('fBar').hidden=!$('fBar').hidden;draw()};
const COR={w:'Brancas',b:'Pretas',r:'Sorteio'};
function invite(f){if(live())return toast('Termine a partida atual primeiro.');
 const u=other(f),sel={assist:'0',tc:'300+0',color:'r'},box=$('inv');
 const grp=(k,list)=>`<div class="og">${list.map(([v,t,s])=>`<button data-k="${k}" data-v="${v}" class="${sel[k]===v?'on':''}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>`;
 box.innerHTML=`<div class="iw"><h1>Desafiar ${esc(f.names[u])}</h1><div class="vs"><span><b>${esc(cl().profile.username)}</b>você</span><em>×</em><span><b>${esc(f.names[u])}</b>seu amigo</span></div>
 <h3>Modo</h3>${grp('assist',[['0','Partida justa','Sem dicas nem análise durante o jogo'],['1','Treino','Os dois podem pedir dica, com seta no tabuleiro'],['2','Códigos liberados','Os dois podem usar immortal e fantasma']])}
 <h3>Tempo</h3>${grp('tc',TCS.map(([v,l,c])=>[v,l,c]))}<h3>Suas peças</h3>${grp('color',[['w','Brancas','Você começa'],['b','Pretas','Seu amigo começa'],['r','Sorteio','Decidido ao aceitar']])}
 <p id="sum"></p><div class="ctl"><button class="pri" id="iGo">Enviar convite</button><button id="iNo">Cancelar</button></div></div>`;
 box.hidden=false;const sum=()=>$('sum').textContent=`Resumo: ${['partida justa','treino','códigos liberados para os dois'][sel.assist]}, ${TCS.find(t=>t[0]===sel.tc)[1]}, suas peças: ${COR[sel.color]}. Não altera o Elo.`;sum();
 box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{sel[b.dataset.k]=b.dataset.v;box.querySelectorAll(`[data-k="${b.dataset.k}"]`).forEach(x=>x.classList.toggle('on',x===b));sum()});
 let id=null,un=null;const close=()=>{box.hidden=true;un&&un();clearTimeout(waiting)};
 $('iNo').onclick=()=>{if(id)F.updateDoc(ref('invites',id),{status:'cancelled'}).catch(()=>{});close()};
 $('iGo').onclick=async()=>{$('iGo').disabled=true;const r=F.doc(F.collection(db,'invites'));id=r.id;
 const convite = {
  from: me(),
  to: u,
  fromName: cl().profile.username,
  fromElo: eloOf(sel.tc),
  tc: sel.tc,
  color: sel.color,
  assist: sel.assist === '2'
    ? 'codigos'
    : sel.assist === '1',
  status: 'pending',
  match: '',
  at: F.serverTimestamp()
};

console.log('CHECK CONVITE COMPLETO', {
  ...convite,
  friendshipId: f.id,
  expectedId: chave(me(), u),
  friendshipUsers: f.users,
  friendshipStatus: f.status,
  checks: {
    fromNameString: typeof convite.fromName === 'string',
    tcString: typeof convite.tc === 'string',
    colorValid: ['r', 'w', 'b'].includes(convite.color),
    assistValid: [false, true, 'codigos'].includes(convite.assist),
    friendshipIdMatches: f.id === chave(me(), u)
  }
});


try {
  await F.setDoc(r, convite);
} catch (e) {
  console.error('convite', e);
  close();
  return toast(
    `Não foi possível convidar (${e.code || e.message}).`,
    'err'
  );
}

$('sum').textContent = 'Convite enviado. Aguardando a resposta…';

un = F.onSnapshot(r, d => {
  const x = d.data();

  if (x.status === 'accepted') {
    close();
    $('fBar').hidden = true;
    leave();
    join(x.match);
  } else if (x.status === 'declined') {
    close();
    toast('Convite recusado.');
  }
});


waiting = setTimeout(() => {
  $('iNo').onclick();
  toast('O convite expirou.');
}, 120000);
};
}

function incoming(id,x){const r=ref('invites',id),mine=x.color==='r'?'sorteadas':COR[x.color==='w'?'b':'w'];
 modal(`<h2>${esc(x.fromName)} desafiou você</h2><p>${x.assist==='codigos'?'<b>Códigos liberados:</b> os dois podem usar immortal (seta) e fantasma (lance no celular, sem o outro ver).':x.assist?'Treino: os dois podem pedir dica.':'Partida justa, sem dicas.'}</p><p>Tempo: ${TCS.find(t=>t[0]===x.tc)?.[1]||esc(x.tc)}. Suas peças: ${mine}.</p><div class="ctl"><button class="pri" id="yes">Aceitar</button><button id="no">Recusar</button></div>`);
 $('no').onclick=()=>{closeModal();F.updateDoc(r,{status:'declined'}).catch(()=>{})};
 $('yes').onclick=async()=>{if(live())return toast('Termine a partida atual primeiro.');closeModal();leave();stop();
  const L=F.doc(F.collection(db,'live')),a={uid:x.from,name:x.fromName,elo:x.fromElo},b={uid:me(),name:cl().profile.username,elo:eloOf(x.tc)},c=x.color==='r'?(Math.random()<.5?'w':'b'):x.color,[w,k]=c==='w'?[a,b]:[b,a],ms=+x.tc.split('+')[0]*1000;
  const B=F.writeBatch(db);B.set(L,{players:[w.uid,k.uid],w,b:k,tc:x.tc,moves:[],clk:{w:ms,b:ms},status:'playing',winner:'',reason:'',draw:'',chat:{by:'',i:0,n:0},lastAt:F.serverTimestamp(),assist:x.assist,invite:id});
  B.update(r,{status:'accepted',match:L.id});
  try{await B.commit();join(L.id)}catch(e){toast('O convite não está mais disponível.','err')}}}
async function treino(oculto,manual){if(S.turn!==g.color){if(manual)toast('Peça a dica na sua vez.');return}const s=S,r=await evalPos(s,12).catch(()=>null);if(!r||S!==s||!live())return;if(oculto){drawArrow(null);ghostSend(r.best)}else drawArrow(r.best)}

/* layout para celular */
const cssM=document.createElement('style');cssM.textContent=`
#board{touch-action:none;user-select:none;-webkit-user-select:none}
@media(max-width:900px){
html,body{overflow-x:hidden}
html body main{display:flex;flex-direction:column;align-items:stretch;gap:8px;padding:6px 6px 80px;width:100%;box-sizing:border-box}
html body .stage{width:min(100%,calc(100dvh - 180px))!important;min-width:min(100%,280px);margin:0 auto}
html body #panel{width:100%;max-width:none;box-sizing:border-box}
html body .tools{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
html body button{min-height:44px;touch-action:manipulation}
html body input,html body select{font-size:16px}
.tip{display:none}
#fBtn{right:10px;bottom:calc(10px + env(safe-area-inset-bottom));padding:8px 14px}
#fBar{width:100%;box-sizing:border-box}
#inv{padding:8px}.iw{padding:14px}.og{grid-template-columns:1fr 1fr}
#chat{justify-content:center}.nums{width:100%;justify-content:space-between}
}`;
document.head.append(cssM);

/* detalhes do menu: abertura em destaque e dicas */
const OP=[['Ruy López','1.e4 e5 2.Cf3 Cc6 3.Bb5','Pressiona o cavalo que defende o peão de e5.','r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R'],
 ['Defesa Siciliana','1.e4 c5','As pretas disputam d4 sem copiar as brancas.','rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR'],
 ['Gambito da Dama','1.d4 d5 2.c4','Oferece o peão de c4 para dominar o centro.','rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR'],
 ['Italiana','1.e4 e5 2.Cf3 Cc6 3.Bc4','Desenvolvimento rápido mirando a casa f7.','r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R']];
let oi=new Date().getDate()%OP.length;
$('menu').querySelector('.cards').insertAdjacentHTML('afterend','<div class="ox" id="ox"></div><div class="ox"><h3>Três princípios de abertura</h3><p>Ocupe o centro com peões.</p><p>Desenvolva cavalos e bispos antes da dama.</p><p>Faça o roque cedo para proteger o rei.</p></div>');
function opening(){const[n,san,why,fen]=OP[oi],c=[];for(const ch of fen.replace(/\//g,''))if(+ch)for(let i=0;i<+ch;i++)c.push('');else c.push(G[ch]);
 $('ox').innerHTML=`<h3>${n}</h3><div class="mini">${c.map((p,i)=>`<i class="${((i>>3)+i)%2?'d':''}">${p}</i>`).join('')}</div><p><b>${san}</b></p><p>${why}</p><button id="oN">Próxima abertura</button>`;$('oN').onclick=()=>{oi=(oi+1)%OP.length;opening()}}
opening();
/* ponte usada por js/campeonatos.js */
window.PC={fire,fb:()=>({F,db,ref}),join:id=>join(id),cur:()=>g,onEnd:null};
})();
