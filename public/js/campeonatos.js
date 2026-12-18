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
let PRJ='',F,db,g=null,search=null,remote=false,flagAt=0;

async function fire(){if(db)return true;
 const C=cl();if(!C||!C.user||!C.profile){showAccount();return false}
 // usa a mesma versão do SDK que o cloud.js já carregou
 const url=performance.getEntriesByType('resource').map(e=>e.name).find(n=>/gstatic\.com\/firebasejs\/.+\/firebase-app\.js/.test(n));
 if(!url){toast('Não encontrei o Firebase carregado.','err');return false}
 const A=await import(url);F=await import(url.replace('firebase-app','firebase-firestore'));db=F.getFirestore(A.getApps()[0]);PRJ=window.FB_PROJECT||A.getApps()[0].options.projectId||'';return true}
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
 g={id,color,opp,tc:d.tc,tid:d.tid||'',tkey:d.tkey||'',chat:0,assist:d.assist,friend:!!d.invite,variant:d.variant||''};window.setVar&&setVar(d.variant||'');const t=$('tc');if(![...t.options].some(o=>o.value===d.tc))t.add(new Option(d.tc,d.tc));t.value=d.tc;
 rk=false;vs={color:color==='w'?'b':'w',elo:opp.elo,online:true};flip=color==='b';pg.hidden=true;baseNew();names();$('chat').hidden=false;$('bNew').disabled=t.disabled=true;
 toast(`Você joga de ${color==='w'?'brancas':'pretas'} contra ${opp.name}.${g.variant&&window.VM&&VM[g.variant]?' Variante: '+VM[g.variant][0]+'.':''}${g.variant==='sobreviva'?' Pretas sobrevivem 30 lances; Brancas precisam dar mate antes.':''}${d.assist==='codigos'?' Códigos liberados para os dois.':''}`);$('code').value='';
 g.un=F.onSnapshot(ref('live',id),s=>sync(s.data()),()=>toast('Conexão com a partida perdida.','err'))}
function names(){if(!g)return;
 if(g.trio){$('nBot').textContent=[cl().profile.username,...g.mates].join(' e ')+(g.mates.length?'':' (sozinho)');$('nTop').textContent=g.opp.name+(g.foes>1?'':' (sozinho)');return}
 const mine=`${cl().profile.username} (${eloOf(g.tc)})`,their=`${g.opp.name} (${g.opp.elo})`;$('nBot').textContent=mine;$('nTop').textContent=their}
function sync(d){if(!g||!d)return;
 while(!over&&d.moves.length>mv.length){const m=legal(S).find(x=>uciOf(x)===d.moves[mv.length]);if(!m)break;remote=true;doMove(m);remote=false;clk={...d.clk};drawClk();names()}
 if(d.chat.n>g.chat){g.chat=d.chat.n;if(d.chat.by!==me())toast(`${g.opp.name}: ${MSG[d.chat.i]||''}`)}
 if(d.draw&&d.draw!==me()&&!over){$('bDraw').classList.add('on');toast('Empate oferecido. Toque em Empate para aceitar.')}g.draw=d.draw;
 if(d.status==='over'&&!over){remote=true;finish(d.reason,d.winner?'win':'draw',d.winner||undefined);remote=false}}
const send=o=>g&&F.updateDoc(ref(g.trio?'trios':'live',g.id),o).catch(e=>console.warn(e));
/* lances por HTTPS direto (sem depender do canal em tempo real do SDK, que às vezes fica preso); o SDK segue como reserva */
const RB=()=>`https://firestore.googleapis.com/v1/projects/${PRJ}/databases/(default)/documents`,canRest=()=>PRJ&&cl().user&&typeof cl().user.getIdToken==='function';
const dec=v=>v.stringValue!==undefined?v.stringValue:v.integerValue!==undefined?+v.integerValue:v.doubleValue!==undefined?v.doubleValue:v.booleanValue!==undefined?v.booleanValue:v.arrayValue?(v.arrayValue.values||[]).map(dec):v.mapValue?Object.fromEntries(Object.entries(v.mapValue.fields||{}).map(([k,x])=>[k,dec(x)])):null;
async function restMove(o,id){const t=await cl().user.getIdToken(),n=Math.round,r=await fetch(RB()+':commit',{method:'POST',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},
 body:JSON.stringify({writes:[{update:{name:`projects/${PRJ}/databases/(default)/documents/live/${id}`,fields:{moves:{arrayValue:{values:o.moves.map(x=>({stringValue:x}))}},clk:{mapValue:{fields:{w:{integerValue:String(n(o.clk.w))},b:{integerValue:String(n(o.clk.b))}}}},draw:{stringValue:''}}},
  updateMask:{fieldPaths:['moves','clk','draw']},currentDocument:{exists:true},updateTransforms:[{fieldPath:'lastAt',setToServerValue:'REQUEST_TIME'}]}]})});
 if(!r.ok)throw new Error('http '+r.status)}
async function pushMove(o,gg,n=0){
 if(canRest())try{await restMove(o,gg.id);return}catch(e){console.warn('lance via HTTPS falhou, usando o SDK:',e.message)}
 F.updateDoc(ref('live',gg.id),o).catch(async e=>{console.warn('lance não enviado',e.code);if(g!==gg||over)return;
 try{const d=(await F.getDocFromServer(ref('live',gg.id))).data();if(d&&d.moves.length>=o.moves.length)return sync(d)}catch(x){}
 if(n<4)setTimeout(()=>g===gg&&!over&&pushMove(o,gg,n+1),1000*(n+1));else toast('Seu lance não foi enviado. Confira a conexão.','err')})}
let pulling=false,pt=0;
async function pull(){if(!g||g.trio||over||pulling)return;const gg=g;pulling=true;try{let d;
 if(canRest()){const r=await fetch(RB()+'/live/'+gg.id,{headers:{Authorization:'Bearer '+await cl().user.getIdToken()}});if(!r.ok)throw 0;d=dec({mapValue:{fields:(await r.json()).fields}})}
 else d=(await F.getDocFromServer(ref('live',gg.id))).data();
 if(g===gg&&d)sync(d)}catch(e){}pulling=false}
setInterval(()=>{if(g&&!g.trio&&!over&&(S.turn!==g.color||++pt%4===0))pull()},1000);
['visibilitychange','focus','online'].forEach(ev=>addEventListener(ev,()=>{if(!document.hidden)pull()}));
const baseNew=newGame,baseDo=doMove,baseFin=finish,baseUp=updUI,baseBot=botTurn,baseRec=recordGame,baseJudge=judge,baseHint=hint;
const live=()=>g&&!over;
doMove=m=>{const mineTurn=g&&!remote&&S.turn===g.color;
 if(mineTurn){const c={...clk};if(tcSec)c[S.turn]+=inc*1000;const o={moves:[...mv.map(uciOf),uciOf(m)],clk:c,lastAt:F.serverTimestamp(),draw:''};g.trio?send(o):pushMove(o,g)} // envia antes de desenhar
 try{baseDo(m)}finally{names();if(mineTurn)$('bDraw').classList.remove('on')}};
botTurn=()=>vs&&vs.online?undefined:baseBot();
judge=(...a)=>live()?undefined:baseJudge(...a);
const codesOk=()=>!!g&&(g.friend||g.trio||g.assist==='codigos');window.codesOk=codesOk; // entre amigos os códigos valem em qualquer modo
hint=(...a)=>{if(!live())return baseHint(...a);if(codesOk()&&cheat())return treino(ghost(),!a[0]);if(g.assist&&!a[0])return treino(false,true);if(!a[0])toast('Sem dicas nesta partida.')};
recordGame=(...a)=>g?undefined:baseRec(...a);
updUI=()=>{baseUp();if(live()){$('bAn').disabled=true;$('bDraw').disabled=false;$('bDraw').title='Oferecer ou aceitar empate'}};
finish=(text,kind,winner)=>{if(!g)return baseFin(text,kind,winner);
 // o relógio do adversário tem 4 s de tolerância para o lance chegar
 if(!remote&&winner===g.color&&text.startsWith('Tempo')){flagAt=flagAt||Date.now();if(Date.now()-flagAt<4000)return}
 baseFin(text,kind,winner);flagAt=0;if(g&&g.tid&&window.PC&&PC.onEnd)PC.onEnd(g,winner);$('chat').hidden=true;$('bNew').disabled=$('tc').disabled=false;
 if(!remote)setTimeout(()=>send({status:'over',winner:winner||'',reason:text}),300);
 const r=!winner?'E':winner===g.color?'V':'D';localStorage.setItem(key_(),JSON.stringify([{r,opp:g.opp.name,tc:g.tc,n:Math.ceil(mv.length/2)},...record()].slice(0,50)));
 if(g.trio){const d0=T&&T.d,host=!!d0&&d0.host===me();if($('tchat'))$('tchat').hidden=true;setTimeout(()=>{const b=$('mNew');if(b){b.textContent=host?'Revanche (novo lobby)':'Fechar';b.onclick=()=>{closeModal();trioFim(host,d0)}}},1100);return}
 const tc=g.tc,fr=g.friend?friends.find(f=>other(f)===g.opp.uid):null,isF=g.friend,vr=g.variant||'';setTimeout(()=>{const b=$('mNew');if(b){b.textContent=isF?'Revanche':'Buscar outra partida';b.onclick=()=>{closeModal();leave();isF?fr&&invite(fr,vr):find(tc)}}},1100)};
function leave(){if(!g)return;if(g.trio){const t=T;T=null;t&&t.un&&t.un();t&&t.unC&&t.unC();if($('tchat'))$('tchat').hidden=true}g.un&&g.un();g=null;vs=null;window.setVar&&setVar('');$('chat').hidden=true;$('bDraw').classList.remove('on')}

$('status').insertAdjacentHTML('afterend',`<div id="chat" hidden>${MSG.map((m,i)=>`<button data-m="${i}">${m}</button>`).join('')}</div>`);
let last_=0;$('chat').onclick=e=>{const i=e.target.dataset.m;if(i==null||Date.now()-last_<3000)return;last_=Date.now();send({chat:{by:me(),i:+i,n:Date.now()}})};
const oDraw=$('bDraw').onclick,oMenu=$('bMenu').onclick,oNew=$('bNew').onclick;
$('bDraw').onclick=e=>{if(!live())return g?undefined:oDraw(e);
 if(g.trio){if(g.draw&&g.draw!==g.color)finish('Empate por acordo','draw');else{send({draw:g.color});toast('Proposta de empate enviada.')}return}
 if(g.draw&&g.draw!==me())finish('Empate por acordo','draw');else{send({draw:me()});toast('Proposta de empate enviada.')}};
$('bMenu').onclick=e=>{if(live()){toast('Termine ou desista da partida antes de sair.');return}leave();oMenu(e)};
$('bNew').onclick=e=>{leave();oNew(e)};
for(const id of['cBots','cFriend','bBot']){const o=$(id).onclick;$(id).onclick=e=>{if(live())return toast('Há uma partida online em andamento.');leave();o&&o(e)}}
$('cOn').onclick=lobby;window.PC={fire,join,fb:()=>({F,db,ref,me}),cur:()=>g,onEnd:null};addEventListener('pagehide',stop);

/* modo fantasma (só contra o Stockfish): o melhor lance vai para o celular, sem seta */
const NOME={p:'Peão',n:'Cavalo',b:'Bispo',r:'Torre',q:'Dama',k:'Rei'};
window.ghostSend=async u=>{if(!u||!vs||(vs&&vs.online&&!codesOk())||!await fire())return;
 const de=8*(8-u[1])+'abcdefgh'.indexOf(u[0]),peca=NOME[(S.b[de]||'p').toLowerCase()];
 F.setDoc(F.doc(db,'users',me(),'assist','move'),{texto:`${u.slice(0,2)} - ${u.slice(2,4)}`,peca:peca+(u[4]?`, promova a ${NOME[u[4]]}`:''),at:F.serverTimestamp()}).catch(e=>falha('lance no celular',e))};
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
 F.onSnapshot(F.query(F.collection(db,'invites'),F.where('to','==',me())),s=>s.docs.forEach(d=>{const x=d.data();if(x.status==='pending'&&!seen[d.id]&&x.at&&Date.now()-x.at.toMillis()<120000){seen[d.id]=1;incoming(d.id,x)}}),err('convites'));
 F.onSnapshot(F.query(F.collection(db,'trios'),F.where('members','array-contains',me())),trioSnap,e=>console.warn('2 contra 1 (publique as regras novas do Firestore):',e.code))}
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
function invite(f,pv){if(live())return toast('Termine a partida atual primeiro.');
 const u=other(f),sel={assist:(pv===undefined?window.VPREF:pv)?'2':'0',tc:'300+0',color:'r',variant:(pv===undefined?window.VPREF:pv)||''},box=$('inv');
 const grp=(k,list)=>`<div class="og">${list.map(([v,t,s])=>`<button data-k="${k}" data-v="${v}" class="${sel[k]===v?'on':''}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>`;
 box.innerHTML=`<div class="iw"><h1>Desafiar ${esc(f.names[u])}</h1><div class="vs"><span><b>${esc(cl().profile.username)}</b>você</span><em>×</em><span><b>${esc(f.names[u])}</b>seu amigo</span></div>
 <h3>Modo</h3>${grp('assist',[['0','Partida justa','Sem botão de dica. Os códigos continuam valendo entre amigos'],['1','Treino','Os dois podem pedir dica, com seta no tabuleiro'],['2','Códigos liberados','Os dois podem usar immortal e fantasma']])}
 <h3>Variante</h3>${grp('variant',[['','Xadrez normal','Regras clássicas'],...Object.entries(window.VM||{}).map(([k,[n,d]])=>[k,n,d])])}
 <h3>Tempo</h3>${grp('tc',TCS.map(([v,l,c])=>[v,l,c]))}<h3>Suas peças</h3>${grp('color',[['w','Brancas','Você começa'],['b','Pretas','Seu amigo começa'],['r','Sorteio','Decidido ao aceitar']])}
 <p id="sum"></p><div class="ctl"><button class="pri" id="iGo">Enviar convite</button><button id="iNo">Cancelar</button></div></div>`;
 box.hidden=false;window.VPREF='';const sum=()=>$('sum').textContent=`Resumo: ${sel.variant&&window.VM&&VM[sel.variant]?VM[sel.variant][0]+', ':''}${['partida justa','treino','códigos liberados para os dois'][sel.assist]}, ${TCS.find(t=>t[0]===sel.tc)[1]}, suas peças: ${COR[sel.color]}. Não altera o Elo.`;sum();
 box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{sel[b.dataset.k]=b.dataset.v;if(b.dataset.k==='variant'&&sel.variant&&sel.assist!=='2'){sel.assist='2';box.querySelectorAll('[data-k="assist"]').forEach(x=>x.classList.toggle('on',x.dataset.v==='2'))}box.querySelectorAll(`[data-k="${b.dataset.k}"]`).forEach(x=>x.classList.toggle('on',x===b));sum()});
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
  variant: sel.variant,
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
 modal(`<h2>${esc(x.fromName)} desafiou você</h2>${x.variant&&window.VM&&VM[x.variant]?`<p><b>Variante: ${esc(VM[x.variant][0])}.</b> ${esc(VM[x.variant][1])}</p>`:''}<p>${x.assist==='codigos'?'<b>Códigos liberados:</b> os dois podem usar immortal (seta) e fantasma (lance no celular, sem o outro ver).':x.assist?'Treino: os dois podem pedir dica.':'Partida justa, sem botão de dica. Os códigos continuam valendo entre amigos.'}</p><p>Tempo: ${TCS.find(t=>t[0]===x.tc)?.[1]||esc(x.tc)}. Suas peças: ${mine}.</p><div class="ctl"><button class="pri" id="yes">Aceitar</button><button id="no">Recusar</button></div>`);
 $('no').onclick=()=>{closeModal();F.updateDoc(r,{status:'declined'}).catch(()=>{})};
 $('yes').onclick=async()=>{if(live())return toast('Termine a partida atual primeiro.');closeModal();leave();stop();
  const L=F.doc(F.collection(db,'live')),a={uid:x.from,name:x.fromName,elo:x.fromElo},b={uid:me(),name:cl().profile.username,elo:eloOf(x.tc)},c=x.color==='r'?(Math.random()<.5?'w':'b'):x.color,[w,k]=c==='w'?[a,b]:[b,a],ms=+x.tc.split('+')[0]*1000;
  const B=F.writeBatch(db);B.set(L,{players:[w.uid,k.uid],w,b:k,tc:x.tc,moves:[],clk:{w:ms,b:ms},status:'playing',winner:'',reason:'',draw:'',chat:{by:'',i:0,n:0},lastAt:F.serverTimestamp(),assist:x.assist,invite:id,variant:x.variant||''});
  B.update(r,{status:'accepted',match:L.id});
  try{await B.commit();join(L.id)}catch(e){toast('O convite não está mais disponível.','err')}}}

/* ===== 2 CONTRA 1: três jogadores. Dois amigos controlam as mesmas peças contra um (coleção trios + trios/{id}/chat) ===== */
const css3=document.createElement('style');css3.textContent=`
.tpl{display:grid;gap:8px}.tp{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--panel2);border-radius:10px}.tp b{flex:1}.tp small{color:var(--mut)}
.tsd{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tsd button{padding:14px;text-align:left;border:2px solid #ffffff22;min-height:84px}.tsd button.on{border-color:#d9b36c;background:#d9b36c22}.tsd button:disabled{opacity:.45}.tsd b{display:block;font-size:18px}.tsd small{display:block;color:var(--mut);margin-top:4px}
.tlg{max-height:150px;overflow:auto;display:flex;flex-direction:column;gap:3px;font-size:14px;margin-bottom:8px}.tlg p{margin:0}.tlg i{font-style:normal;color:#d9b36c}
.tin{display:flex;gap:6px}.tin input{flex:1;min-width:0}.tf{display:flex;align-items:center;gap:10px;padding:10px;margin:6px 0;background:var(--panel2);border-radius:8px}
#tchat{margin:6px 0;padding:8px;border:1px solid #d9b36c40;border-radius:10px;background:var(--panel2)}#tchat[hidden]{display:none}#tchat .tlg{max-height:84px;margin-bottom:6px;font-size:13px}`;
document.head.append(css3);
let T=null,tseen={};
const NOMEQ=(d,u)=>(d&&d.names&&d.names[u])||'Jogador',tcLabel=v=>{const x=TCS.find(t=>t[0]===v);return x?x[1]:v};
const sqN=s=>8*(8-+s[1])+'abcdefgh'.indexOf(s[0].toLowerCase());
const sugOf=t=>{const m=/^\s*([a-h][1-8])\s*[-> ]?\s*([a-h][1-8])\s*$/i.exec(t);return m?[sqN(m[1]),sqN(m[2])]:null};
$('status').insertAdjacentHTML('afterend','<div id="tchat" hidden><div class="tlg" id="tlog"></div><div class="tin"><input id="tmsg" maxlength="140" placeholder="Fale com seu parceiro (ex.: e2e4 mostra uma seta)"><button id="tsend">Enviar</button></div></div>');
{const say=()=>{const i=$('tmsg'),t=i.value.trim();if(!t||!g||!g.trio)return;i.value='';trioSay(g.color,t)};$('tsend').onclick=say;$('tmsg').onkeydown=e=>{if(e.key==='Enter')say()}}

// convites para lobby e retomada de partida (ouvinte iniciado em social())
function trioSnap(s){const u=me();
 s.docs.forEach(x=>{const d=x.data(),id=x.id;if(T&&T.id===id)return;const joined=d.joined||[],declined=d.declined||[];
  if(d.status==='lobby'&&d.host!==u&&!joined.includes(u)&&!declined.includes(u)&&!tseen[id]&&!live()&&d.createdAt&&Date.now()-d.createdAt.toMillis()<600000){tseen[id]=1;trioInvite(id,d)}
  else if(d.status==='playing'&&joined.includes(u)&&!g&&!tseen['p'+id]){tseen['p'+id]=1;trioResume(id,d)}})}
function trioInvite(id,d){
 modal(`<h2>${esc(NOMEQ(d,d.host))} chamou você para o 2 contra 1</h2><p>Três jogadores: dois amigos controlam as mesmas peças contra um. Tempo: ${esc(tcLabel(d.tc))}.${d.solo2x?' Quem joga sozinho recebe o dobro do tempo.':''}</p><p>Participantes: ${d.members.map(m=>esc(NOMEQ(d,m))).join(', ')}.</p><div class="ctl"><button class="pri" id="tYes">Entrar no lobby</button><button id="tNo">Recusar</button></div>`);
 $('tNo').onclick=()=>{closeModal();F.updateDoc(ref('trios',id),{declined:F.arrayUnion(me())}).catch(()=>{})};
 $('tYes').onclick=async()=>{closeModal();try{await F.updateDoc(ref('trios',id),{joined:F.arrayUnion(me())});trioEnter(id)}catch(e){falha('entrar no lobby',e)}}}
function trioResume(id,d){
 modal(`<h2>Partida 2 contra 1 em andamento</h2><p>Você faz parte de uma partida de ${esc(NOMEQ(d,d.host))}. Quer voltar para ela?</p><div class="ctl"><button class="pri" id="tYes">Retomar</button><button id="tNo">Agora não</button></div>`);
 $('tNo').onclick=closeModal;$('tYes').onclick=()=>{closeModal();trioEnter(id)}}

// criar lobby
async function trioAbrir(){if(live())return toast('Termine a partida atual primeiro.');if(!await fire())return;await social();
 const ok=friends.filter(f=>f.status==='ok');
 page(`<h1>2 contra 1</h1><div class="bx"><p>Crie um lobby e convide dois amigos. Os três escolhem o lado: dois jogam juntos, com as mesmas peças, contra o terceiro. É partida casual, sem Elo.</p></div>${ok.length<2?'<div class="bx"><p>Você precisa de pelo menos 2 amigos aceitos na lista. Abra "Amigos" e adicione jogadores pelo nome.</p></div>':`<div class="bx"><h3>Convide 2 amigos <small id="tCnt">(0/2)</small></h3>${ok.map(f=>`<label class="tf"><input type="checkbox" data-f="${other(f)}"><b>${esc((f.names&&f.names[other(f)])||'Jogador')}</b></label>`).join('')}</div><div class="bx"><h3>Tempo</h3><select id="tTc">${TCS.map(([v,l,c])=>`<option value="${v}"${v==='600+0'?' selected':''}>${l} (${c})</option>`).join('')}</select><label class="tf"><input type="checkbox" id="tSolo"><span>Quem jogar sozinho recebe o dobro do tempo</span></label></div><div class="ctl"><button class="pri" id="tCr" disabled>Criar lobby</button></div>`}`);
 if(ok.length<2)return;
 const bx=[...pg.querySelectorAll('[data-f]')],upd=()=>{const n=bx.filter(b=>b.checked).length;$('tCnt').textContent=`(${n}/2)`;bx.forEach(b=>b.disabled=n>=2&&!b.checked);$('tCr').disabled=n!==2};bx.forEach(b=>b.onchange=upd);
 $('tCr').onclick=()=>{$('tCr').disabled=true;trioCreate(bx.filter(b=>b.checked).map(b=>b.dataset.f),$('tTc').value,$('tSolo').checked,ok)}}
async function trioCreate(ids,tc,solo2x,list){const u=me(),id=F.doc(F.collection(db,'trios')).id,nm={[u]:cl().profile.username};
 ids.forEach(x=>{const f=list.find(f=>other(f)===x);nm[x]=(f&&f.names&&f.names[x])||'Jogador'});
 try{await F.setDoc(ref('trios',id),{host:u,members:[u,...ids],names:nm,tc,solo2x:!!solo2x,status:'lobby',joined:[u],sideW:[],sideB:[],declined:[],moves:[],clk:{w:0,b:0},draw:'',winner:'',reason:'',createdAt:F.serverTimestamp()})}
 catch(e){return falha('criar lobby (publique o firestore.rules novo)',e)}
 trioEnter(id)}

function trioClose(){if(!T)return;T.un&&T.un();T.unC&&T.unC();T=null}
function trioEnter(id){trioClose();T={id};T.un=F.onSnapshot(ref('trios',id),trioDoc,e=>falha('lobby 2 contra 1',e));trioChatSub('all')}
function trioDoc(s){if(!T)return;
 if(!s.exists()){const host=T.d&&T.d.host===me();trioClose();if(g&&g.trio&&!over)leave();pg.hidden=true;toast(host?'Lobby encerrado.':'O anfitrião fechou o lobby.');return}
 const d=s.data();T.d=d;
 if(d.status==='lobby')trioRender(d);
 else if(!g||!g.trio){if(d.status==='playing')trioPlay(d);else trioClose()}
 else tsync(d)}

// lobby: jogadores, escolha de lado e conversa
function trioRender(d){const u=me(),host=d.host===u,joined=d.joined||[],W=d.sideW||[],Bk=d.sideB||[],mine=W.includes(u)?'w':Bk.includes(u)?'b':'';
 if(!$('tPl')){page(`<h1>2 contra 1</h1><p id="tInfo"></p><div class="bx"><h3>Jogadores</h3><div class="tpl" id="tPl"></div></div><div class="bx"><h3>Escolha seu lado</h3><div class="tsd" id="tSd"></div><p class="mut" id="tHint"></p></div><div class="bx"><h3>Conversa do lobby</h3><div class="tlg" id="tCh"></div><div class="tin"><input id="tIn" maxlength="140" placeholder="Combine com o grupo…"><button id="tOk">Enviar</button></div></div><div class="ctl"><button class="pri" id="tGo">Iniciar partida</button><button id="tOut"></button></div>`);
  const say=()=>{const i=$('tIn'),t=i.value.trim();if(t){trioSay('all',t);i.value=''}};$('tOk').onclick=say;$('tIn').onkeydown=e=>{if(e.key==='Enter')say()};
  $('tOut').onclick=trioLeave;$('tGo').onclick=trioStart}
 else if(pg.hidden&&!T.shown){pg.hidden=false}
 T.shown=1;
 $('tInfo').textContent=`Tempo ${tcLabel(d.tc)}${d.solo2x?', e quem joga sozinho recebe o dobro do tempo':''}. Dois jogadores ficam do mesmo lado e jogam juntos contra o terceiro.`;
 $('tPl').innerHTML=d.members.map(m=>{const st=joined.includes(m)?'No lobby':(d.declined||[]).includes(m)?'Recusou':'Aguardando…',side=W.includes(m)?'Brancas':Bk.includes(m)?'Pretas':'';
  return`<div class="tp"><b>${esc(NOMEQ(d,m))}${m===d.host?' <small>(anfitrião)</small>':''}${m===u?' <small>(você)</small>':''}</b><small>${side?side+' · ':''}${st}</small></div>`}).join('');
 const L=c=>c==='w'?W:Bk,who=c=>L(c).map(m=>esc(NOMEQ(d,m))).join(' e ')||'ninguém ainda';
 $('tSd').innerHTML=['w','b'].map(c=>`<button data-s="${c}" class="${mine===c?'on':''}" ${!joined.includes(u)||(L(c).length>=2&&mine!==c)?'disabled':''}><b>${c==='w'?'Brancas':'Pretas'} (${L(c).length}/2)</b><small>${who(c)}</small></button>`).join('');
 $('tSd').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>trioSide(b.dataset.s));
 const pronto=joined.length===3&&W.length+Bk.length===3;
 $('tHint').textContent=pronto?(host?'Tudo certo: toque em Iniciar partida.':'Tudo certo: aguarde o anfitrião iniciar.'):joined.length<3?'Aguardando os dois amigos entrarem no lobby.':'Cada um precisa escolher um lado (no máximo 2 por lado).';
 $('tGo').hidden=!host;$('tGo').disabled=!pronto;$('tOut').textContent=host?'Cancelar lobby':'Sair do lobby';trioChatDraw()}
function trioSide(c){const u=me();F.updateDoc(ref('trios',T.id),c==='w'?{sideW:F.arrayUnion(u),sideB:F.arrayRemove(u)}:{sideB:F.arrayUnion(u),sideW:F.arrayRemove(u)}).catch(e=>e.code==='permission-denied'?toast('Esse lado já está cheio.','err'):falha('escolher lado',e))}
function trioStart(){const d=T.d,solo=d.sideW.length===1?'w':d.sideB.length===1?'b':'',ms=+d.tc.split('+')[0]*1000;
 F.updateDoc(ref('trios',T.id),{status:'playing',clk:{w:solo==='w'&&d.solo2x?ms*2:ms,b:solo==='b'&&d.solo2x?ms*2:ms},lastAt:F.serverTimestamp()}).catch(e=>falha('iniciar partida',e))}
async function trioLeave(){const d=T&&T.d,id=T&&T.id;if(!id)return;pg.hidden=true;trioClose();
 try{if(d&&d.host===me())await F.deleteDoc(ref('trios',id));else await F.updateDoc(ref('trios',id),{joined:F.arrayRemove(me()),sideW:F.arrayRemove(me()),sideB:F.arrayRemove(me())})}catch(e){falha('sair do lobby',e)}}

// conversa (lobby: todos; partida: só a equipe) e sugestão de lance por seta
function trioSay(side,t){if(!T)return;const sg=sugOf(t);if(sg&&g&&g.trio){marks.push({f:sg[0],t:sg[1],b:'y'});drawMarks()}
 F.addDoc(F.collection(db,'trios',T.id,'chat'),{u:me(),side,t:t.slice(0,140),at:F.serverTimestamp()}).catch(e=>falha('mensagem',e))}
function trioChatSub(side){if(!T)return;T.unC&&T.unC();T.chat=[];T.nSeen=-1;
 T.unC=F.onSnapshot(F.query(F.collection(db,'trios',T.id,'chat'),F.where('side','==',side)),s=>{if(!T)return;
  const L=s.docs.map(x=>x.data()).sort((a,b)=>(a.at?a.at.toMillis():9e15)-(b.at?b.at.toMillis():9e15)),novas=T.nSeen>=0?L.slice(T.nSeen):[];T.chat=L;T.nSeen=L.length;
  novas.forEach(m=>{if(m.u===me()||!g||!g.trio||over)return;const sg=sugOf(m.t);if(sg){marks.push({f:sg[0],t:sg[1],b:'y'});drawMarks()}toast(`${NOMEQ(T.d,m.u)}: ${m.t}`.slice(0,90))});
  trioChatDraw()},e=>console.warn('chat do 2 contra 1',e))}
function trioChatDraw(){if(!T)return;const h=(T.chat||[]).slice(-40).map(m=>`<p><i>${esc(NOMEQ(T.d,m.u))}:</i> ${sugOf(m.t)?'sugere '+esc(m.t.trim()):esc(m.t)}</p>`).join('')||'<p class="mut">Sem mensagens ainda.</p>';
 for(const el of[$('tCh'),$('tlog')])if(el){el.innerHTML=h;el.scrollTop=el.scrollHeight}}

// partida
function trioPlay(d){const u=me();if(!(d.sideW||[]).includes(u)&&!(d.sideB||[]).includes(u))return;
 const color=d.sideW.includes(u)?'w':'b',eq=color==='w'?d.sideW:d.sideB,foes=color==='w'?d.sideB:d.sideW,nm=x=>NOMEQ(d,x);
 g={id:T.id,trio:1,color,opp:{name:foes.map(nm).join(' e '),elo:1500,uid:foes[0]},mates:eq.filter(x=>x!==u).map(nm),foes:foes.length,tc:d.tc,chat:0,assist:false,friend:false,draw:''};
 const t=$('tc');if(![...t.options].some(o=>o.value===d.tc))t.add(new Option(d.tc,d.tc));t.value=d.tc;
 rk=false;vs={color:color==='w'?'b':'w',elo:1500,online:true};flip=color==='b';pg.hidden=true;window.setVar&&setVar('');baseNew();names();$('chat').hidden=true;$('bNew').disabled=t.disabled=true;
 clk={...d.clk};drawClk();
 if(g.mates.length){trioChatSub(color);$('tchat').hidden=false}else{T.unC&&T.unC();T.unC=null;T.chat=[];$('tchat').hidden=true}
 const bp=document.querySelector('.bub p');if(bp)bp.textContent=g.mates.length?`2 contra 1: você joga com ${g.mates.join(' e ')} contra ${g.opp.name}. Combinem os lances no chat da equipe.`:`2 contra 1: você joga sozinho contra ${g.opp.name}.`;
 toast(`Você joga de ${color==='w'?'brancas':'pretas'} ${g.mates.length?'com '+g.mates.join(' e '):'sozinho'} contra ${g.opp.name}.`);
 tsync(d)}
function tsync(d){if(!g||!g.trio||!d)return;
 if(mv.length>d.moves.length||mv.some((m,i)=>uciOf(m)!==d.moves[i])){trioRebuild(d);return} // um lance foi recusado (parceiro jogou primeiro)
 while(!over&&d.moves.length>mv.length){const m=legal(S).find(x=>uciOf(x)===d.moves[mv.length]);if(!m)break;remote=true;doMove(m);remote=false;clk={...d.clk};drawClk();names()}
 if(d.draw&&d.draw!==g.color&&!over){$('bDraw').classList.add('on');if(g.draw!==d.draw)toast('Empate oferecido. Toque em Empate para aceitar.')}else if(!d.draw)$('bDraw').classList.remove('on');g.draw=d.draw;
 if(d.status==='over'&&!over){remote=true;finish(d.reason,d.winner?'win':'draw',d.winner||undefined);remote=false}}
function trioRebuild(d){const snd=cfg.sound;cfg.sound=false;baseNew();remote=true;
 for(const x of d.moves){const m=legal(S).find(y=>uciOf(y)===x);if(!m)break;doMove(m)}
 remote=false;cfg.sound=snd;clk={...d.clk};drawClk();names();$('bNew').disabled=$('tc').disabled=true;toast('Tabuleiro sincronizado com o grupo.')}
async function trioFim(host,d0){const id=g&&g.id;leave();trioClose();
 if(!host||!d0)return;
 try{await F.deleteDoc(ref('trios',id))}catch(e){}
 const nid=F.doc(F.collection(db,'trios')).id;
 try{await F.setDoc(ref('trios',nid),{host:me(),members:[me(),...d0.members.filter(x=>x!==me())],names:d0.names,tc:d0.tc,solo2x:!!d0.solo2x,status:'lobby',joined:[me()],sideW:[],sideB:[],declined:[],moves:[],clk:{w:0,b:0},draw:'',winner:'',reason:'',createdAt:F.serverTimestamp()});trioEnter(nid)}catch(e){falha('revanche',e)}}
window.Trio={abrir:trioAbrir};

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
})();
