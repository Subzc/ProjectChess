/* ProjectChess: central de campeonatos (Suíço, Round Robin, Mata-mata, Arena), temporadas oficiais, ranking global e administração */
(()=>{
/* se o online.js estiver desatualizado e não tiver o PC, cria uma ponte própria */
if(!window.PC){let F_,db_;window.PC={fire:async()=>{if(db_)return true;const C=window.Cloud;if(!C||!C.user||!C.profile){showAccount();return false}
 const url=performance.getEntriesByType('resource').map(e=>e.name).find(n=>/gstatic\.com\/firebasejs\/.+\/firebase-app\.js/.test(n))||'https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js';
 const A=await import(url);F_=await import(url.replace('firebase-app','firebase-firestore'));db_=F_.getFirestore(A.getApps()[0]);return true},
 fb:()=>({F:F_,db:db_,ref:(c,i)=>F_.doc(db_,c,i)}),join:async()=>toast('Atualize o js/online.js para entrar em partidas de torneio.','err'),cur:()=>null,onEnd:null}}
const FM={swiss:'Sistema Suíço',rr:'Round Robin',ko:'Mata-mata',arena:'Arena'},PH={qualifier:'Fase classificatória',main:'Fase principal',playoffs:'Playoffs',final:'Grande final'},ST={open:'Inscrições abertas',running:'Em andamento',done:'Encerrado'},
TCL={'60+0':'1 min','180+2':'3 | 2','300+0':'5 min','600+0':'10 min','900+10':'15 | 10'},RS=['1-0','1/2-1/2','0-1'];
/* ===== motor ===== */
const rks=t=>Object.keys(t.rs||{}).map(Number).sort((a,b)=>a-b);
const norm=(t,pr,r)=>{if(r==='1/2-1/2'&&t.fmt==='ko'){const e=u=>(t.players.find(p=>p.uid===u)||{}).elo||0;return e(pr.w)>=e(pr.b)?'1-0':'0-1'}return r};
function table(t){const P={};(t.players||[]).forEach(p=>P[p.uid]={...p,pts:0,w:0,d:0,l:0,g:[],st:0,hot:false,bye:0});
 const A=t.fmt==='arena';
 for(const r of rks(t))(t.rs[r]||[]).forEach((pr,i)=>{const a=P[pr.w],b=P[pr.b];
  if(!pr.b){if(a){a.pts+=1;a.w++;a.bye++}return}const raw=(t.res||{})[r+'_'+i];if(!raw||!a||!b)return;const res=norm(t,pr,raw),s=res==='1-0'?[1,0]:res==='0-1'?[0,1]:[.5,.5];
  [[a,b,s[0]],[b,a,s[1]]].forEach(([x,y,v])=>{x.g.push([y.uid,v]);v===1?x.w++:v===.5?x.d++:x.l++;
   if(A){x.pts+=v===1?(x.st>=2?4:2):v===.5?(x.st>=2?2:1):0;x.st=v===1?x.st+1:0;x.hot=x.st>=2}else x.pts+=v})});
 const L=Object.values(P);L.forEach(x=>{x.bh=x.g.reduce((s,[o])=>s+P[o].pts,0);x.sb=x.g.reduce((s,[o,v])=>s+P[o].pts*v,0)});
 return L.sort((a,b)=>b.pts-a.pts||b.bh-a.bh||b.sb-a.sb||b.w-a.w||b.elo-a.elo)}
const played=t=>{const s=new Set(),by=new Set();for(const r of rks(t))t.rs[r].forEach(p=>{if(!p.b)by.add(p.w);else{s.add(p.w+'_'+p.b);s.add(p.b+'_'+p.w)}});return[s,by]};
function swissNext(t){const[pl,by]=played(t),st=table(t).map(x=>x.uid),wc={};st.forEach(u=>wc[u]=0);
 for(const r of rks(t))t.rs[r].forEach(p=>{if(p.b)wc[p.w]++;else{}});
 let pool=st.slice(),bye='';if(pool.length%2){const c=[...pool].reverse().find(u=>!by.has(u))||pool[pool.length-1];bye=c;pool=pool.filter(u=>u!==c)}
 let n=0;const solve=(l,strict)=>{if(!l.length)return[];if(++n>20000)return null;const a=l[0];for(let k=1;k<l.length;k++){const b=l[k];if(strict&&pl.has(a+'_'+b))continue;const x=solve(l.filter((_,i)=>i&&i!==k),strict);if(x)return[[a,b],...x]}return null};
 const pr=solve(pool,true)||(n=0,solve(pool,false))||pool.reduce((o,u,i)=>i%2?o:[...o,[u,pool[i+1]]],[]);
 const out=pr.map(([a,b])=>wc[a]<=wc[b]?{w:a,b}:{w:b,b:a});if(bye)out.push({w:bye,b:''});return out}
function rrAll(t){let l=t.players.map(p=>p.uid);if(l.length%2)l.push('');const n=l.length,o={};
 for(let r=0;r<n-1;r++){o[r]=[];for(let i=0;i<n/2;i++){let a=l[i],b=l[n-1-i];if(!a||!b){o[r].push({w:a||b,b:''});continue}(r+i)%2?o[r].push({w:b,b:a}):o[r].push({w:a,b})}l.splice(1,0,l.pop())}return o}
const seeds=S=>{let o=[1];while(o.length<S){const m=o.length*2+1;o=o.flatMap(x=>[x,m-x])}return o};
function koFirst(t){const l=[...t.players].sort((a,b)=>b.elo-a.elo).map(p=>p.uid);let S=2;while(S<l.length)S*=2;const o=seeds(S),r=[];
 for(let i=0;i<S;i+=2){const a=l[o[i]-1],b=l[o[i+1]-1];if(a&&b)r.push({w:a,b});else r.push({w:a||b,b:''})}return r}
const winner=(t,r,i)=>{const pr=t.rs[r][i];if(!pr.b)return pr.w;const x=(t.res||{})[r+'_'+i];if(!x)return null;return norm(t,pr,x)==='1-0'?pr.w:pr.b};
const complete=t=>rks(t).every(r=>t.rs[r].every((p,i)=>!p.b||(t.res||{})[r+'_'+i]));
/* devolve o próximo passo: {rs:{...}} para gravar, ou 'done' */
function step(t){if(!complete(t))return null;const ks=rks(t),n=ks.length;
 if(t.fmt==='rr')return'done';
 if(t.fmt==='swiss')return n<t.nr?{[n]:swissNext(t)}:'done';
 if(t.fmt==='arena')return Date.now()<t.endAt?{[n]:swissNext(t)}:'done';
 const W=t.rs[n-1].map((_,i)=>winner(t,n-1,i));if(W.length===1)return'done';const r=[];for(let i=0;i<W.length;i+=2)r.push({w:W[i],b:W[i+1]});return{[n]:r}}
const start=t=>t.fmt==='rr'?rrAll(t):t.fmt==='ko'?{0:koFirst(t)}:{0:swissNext({...t,rs:{}})};
const rounds=t=>t.fmt==='rr'?t.players.length-1+(t.players.length%2?1:0):t.fmt==='swiss'?t.nr:t.fmt==='ko'?Math.ceil(Math.log2(Math.max(2,t.players.length))):0;
/* ===== ranking global, títulos, conquistas ===== */
const PTS=[100,70,50,35,25,25,15,15];
function global(L){const U={};L.filter(t=>t.status==='done').forEach(t=>{const m=t.official?2:1;table(t).forEach((p,i)=>{const u=U[p.uid]||(U[p.uid]={uid:p.uid,name:p.name,pts:0,n:0,tit:0,off:0,w:0,l:0,inv:0});u.n++;u.w+=p.w;u.l+=p.l;u.pts+=(PTS[i]||10)*m;
 if(i===0){u.tit++;if(t.official)u.off++;if(!p.l&&t.fmt!=='arena')u.inv++}})});return Object.values(U).sort((a,b)=>b.pts-a.pts||b.tit-a.tit)}
const medals=u=>[[u.n>=1,'Estreante','Disputou o primeiro torneio'],[u.w>=10,'Dez vitórias','10 vitórias em torneios'],[u.tit>=1,'Campeão','Venceu um torneio'],[u.tit>=3,'Tricampeão','3 títulos'],[u.off>=1,'Campeão oficial','Venceu um campeonato oficial'],[u.inv>=1,'Invicto','Título sem nenhuma derrota'],[u.n>=10,'Veterano','10 torneios disputados']].filter(x=>x[0]);
window.PCT={table,swissNext,rrAll,koFirst,step,start,complete,global,norm};
if(typeof document==='undefined'||!window.PC)return;
/* ===== interface ===== */
const css=document.createElement('style');css.textContent=`.tn table{width:100%;border-collapse:collapse;font-size:14px}.tn th,.tn td{padding:7px 8px;text-align:left;border-bottom:1px solid var(--line)}.tn th{color:var(--mut);font-weight:600}.tn .sc{overflow-x:auto}
.tn .row{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:10px 0;border-bottom:1px solid var(--line)}.tn .row b{color:#d9b36c}.tn .tag{display:inline-block;padding:2px 8px;border:1px solid #d9b36c55;border-radius:99px;font-size:11px;color:#d9b36c;margin-right:6px}
.tn .rds{display:flex;gap:12px;overflow-x:auto;align-items:stretch}.tn .rd{min-width:230px;flex:1}.tn .pr{padding:8px 10px;margin:6px 0;border:1px solid var(--line);border-radius:8px;background:var(--panel2);display:flex;justify-content:space-between;gap:8px;align-items:center;font-size:14px}.tn .pr.me{border-color:#d9b36c}
.tn .win{color:#8fc25a;font-weight:700}.tn form label{display:block;margin:8px 0 2px;color:var(--mut)}.tn form input,.tn form select,.tn form textarea{width:100%;box-sizing:border-box}.tn .g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tn .hot{color:#e8793a}`;document.head.append(css);
let fb,T=[],view='list',cur=null,unsub=null,adm=false,iv=0;const me=()=>cl().user.uid,esc2=esc;
const H=(tab)=>`<div class="bx hero tn"><div><h1><svg class="i"><use href="#i-trophy"/></svg> Campeonatos</h1><p>Crie, dispute e acompanhe torneios de verdade, com ranking e temporadas oficiais.</p></div></div>
<div class="tabs tn">${[['list','Torneios'],['off','Oficiais'],['rank','Ranking global'],['champ','Campeões'],['new','Organizar'],...(adm?[['adm','Administração']]:[])].map(([k,t])=>`<button data-ta="tab" data-v="${k}" class="${k===tab?'on':''}">${t}</button>`).join('')}</div>`;
const draw=h=>{const s=pg.scrollTop;page(h);pg.dataset.v='t';pg.scrollTop=s};
async function open_(){try{await open0()}catch(e){console.error(e);toast('Campeonatos: '+(e.code||e.message||e),'err')}}
async function open0(){if(!await PC.fire())return;fb=PC.fb();const{F,db,ref}=fb;
 try{adm=(await F.getDoc(ref('admins',me()))).exists()}catch(e){adm=false}
 if(unsub)unsub();unsub=F.onSnapshot(F.query(F.collection(db,'tournaments'),F.orderBy('created','desc'),F.limit(150)),s=>{T=s.docs.map(d=>({id:d.id,...d.data()}));if(pg.dataset.v==='t'&&!pg.hidden&&view!=='new')render()},e=>toast('Erro ao carregar torneios: '+(e.code||e.message),'err'));
 clearInterval(iv);iv=setInterval(tick,6000);view='list';cur=null;render()}
const mineOwn=t=>t.owner===me()||adm,inT=t=>(t.pids||[]).includes(me());
async function tick(){if(!fb||!cl().user)return;const{F,ref}=fb;
 for(const t of T){if(!mineOwn(t))continue;
  if(t.status==='open'&&t.startAt&&Date.now()>=t.startAt&&(t.pids||[]).length>=2)await begin(t,true);
  else if(t.status==='running'){const o={},E=u=>(t.players.find(p=>p.uid===u)||{}).elo||1000;
   for(const r of rks(t))t.rs[r].forEach((p,i)=>{const k=r+'_'+i;if(p.b&&!(t.res||{})[k]&&isF(p.w)&&isF(p.b)){const x=Math.random(),pw=1/(1+Math.pow(10,(E(p.b)-E(p.w))/400));o['res.'+k]=x<.14?'1/2-1/2':x<.14+.86*pw?'1-0':'0-1'}});
   if(Object.keys(o).length){await F.updateDoc(ref('tournaments',t.id),o);continue}
   const s=step(t);if(s)await advance(t,s)}}}
/* ===== puxa o jogador para a partida assim que ela começa ===== */
const SK=()=>'pc.tseen'+me(),ld=()=>{try{return JSON.parse(localStorage.getItem(SK()))||[]}catch(e){return[]}},seen={has:k=>ld().includes(k),add:k=>{try{localStorage.setItem(SK(),JSON.stringify([...ld(),k].slice(-300)))}catch(e){}}},inGame=()=>!over&&(window.PCT_loc||(PC.cur()&&PC.cur().tid));
let wt=null,mine=[];
const ban=document.createElement('div');ban.id='pcBan';ban.hidden=true;document.body.append(ban);
const bcss=document.createElement('style');bcss.textContent='#pcBan{position:fixed;inset:0;z-index:300;display:grid;place-content:center;text-align:center;padding:20px;background:radial-gradient(70% 60% at 50% 45%,#3c2f1cee,#0c0b0af2);color:#fff}#pcBan[hidden]{display:none}#pcBan h1{margin:0;font-size:clamp(38px,11vw,128px);line-height:1;letter-spacing:.03em;color:#d9b36c;text-shadow:0 0 40px #d9b36c88;animation:pcb .7s ease-out}#pcBan p{font-size:clamp(16px,3vw,26px);margin:14px 0}#pcBan button{font-size:20px;padding:14px 34px}@keyframes pcb{from{transform:scale(.5);opacity:0}to{transform:none;opacity:1}}';document.head.append(bcss);
function announce(t,r,i,opp){seen.add(t.id+'_'+r+'_'+i);let n=4;const go=async()=>{clearInterval(h);ban.hidden=true;view='list';cur=null;try{await play(t,r,i)}catch(e){toast('Erro ao entrar na partida: '+(e.message||e),'err')}};
 const paint=()=>{ban.innerHTML=`<h1>PARTIDA INICIADA</h1><p>${esc(t.name)}: você enfrenta <b>${esc(opp)}</b></p><p>Entrando na partida em ${n}...</p><p><button class="pri" id="pcGo">Entrar agora</button> <button id="pcNo">Agora não</button></p>`;ban.querySelector('#pcGo').onclick=go;ban.querySelector('#pcNo').onclick=()=>{clearInterval(h);ban.hidden=true}};
 paint();ban.hidden=false;const h=setInterval(()=>{if(--n<=0)go();else paint()},1000)}
function check(){if(!cl().user||!fb||!ban.hidden||inGame())return;
 for(const t of mine){if(t.status!=='running')continue;for(const r of rks(t))for(const[i,p]of t.rs[r].entries()){const k=t.id+'_'+r+'_'+i;
  if(!p.b||seen.has(k)||(t.res||{})[r+'_'+i]||(p.w!==me()&&p.b!==me()))continue;
  const o=t.players.find(x=>x.uid===(p.w===me()?p.b:p.w));if(!T.some(x=>x.id===t.id))T=[...T,t];return announce(t,r,i,o?o.name:'adversário')}}}
async function watch(){if(wt||!cl().user||!cl().profile)return;wt=1;if(!await PC.fire()){wt=null;return}fb=PC.fb();const{F,db}=fb;
 F.onSnapshot(F.query(F.collection(db,'tournaments'),F.where('pids','array-contains',me())),s=>{mine=s.docs.map(d=>({id:d.id,...d.data()}));check()},e=>console.warn(e));setInterval(check,3000)}
setInterval(()=>{try{if(cl().user&&cl().profile)watch()}catch(e){}},3000);
window.PCT.playBot=playBot;
const isF=u=>String(u).startsWith('bot_');
async function addFakes(t){const{F,ref}=fb,N=window.PCN||[],used=new Set(t.players.map(p=>p.name)),need=t.max-t.players.length;if(need<=0)return toast('Todas as vagas já estão preenchidas.');
 const real=t.players.filter(p=>!isF(p.uid)),base=real.length?real.reduce((s,p)=>s+p.elo,0)/real.length:1000,pool=N.filter(n=>!used.has(n[0])).sort(()=>Math.random()-.5),add=[];
 for(let i=0;i<need;i++){const n=pool[i]||[`Jogador${Math.floor(Math.random()*9e4+1e4)}`,'BR','m'];add.push({uid:'bot_'+Math.random().toString(36).slice(2,10),name:n[0],cc:n[1],g:n[2],elo:Math.max(400,Math.min(2400,Math.round(base+(Math.random()-.5)*600))),fake:true})}
 const pl=[...t.players,...add];try{await F.updateDoc(ref('tournaments',t.id),{players:pl,pids:pl.map(p=>p.uid)});toast(add.length+' jogadores adicionados.')}catch(e){toast('Erro: '+(e.code||e.message),'err')}}
async function playBot(t,r,i,opp,c){try{const T=$('tc');if(![...T.options].some(o=>o.value===t.tc))T.add(new Option(TCL[t.tc]||t.tc,t.tc));T.value=t.tc;
 const f=window.PCmk?PCmk(opp.name,opp.cc||'',opp.g||'m'):{name:opp.name,cc:'',img:new Image()};closeModal();pg.hidden=true;rk=false;vs={elo:opp.elo,color:c==='w'?'b':'w',fake:f};flip=c==='b';newGame();window.PCT_loc={tid:t.id,key:r+'_'+i,f}}catch(e){console.error(e);toast('Não foi possível iniciar a partida: '+(e.message||e),'err')}}
const rg0=recordGame;recordGame=function(tx,k,w){const L=window.PCT_loc;rg0(tx,k,w);if(L&&vs&&vs.fake===L.f&&fb){window.PCT_loc=null;fb.F.updateDoc(fb.ref('tournaments',L.tid),{['res.'+L.key]:w?(w==='w'?'1-0':'0-1'):'1/2-1/2'}).catch(e=>console.warn(e))}};
async function begin(t,quiet){const{F,ref}=fb;if((t.players||[]).length<2)return toast('São necessários ao menos 2 inscritos.','err');
 const x={...t};const o={status:'running',startedAt:Date.now(),rs:start(x),res:{}};if(t.fmt==='swiss'&&!t.nr)o.nr=Math.max(3,Math.ceil(Math.log2(t.players.length))+1);
 if(t.fmt==='arena')o.endAt=Date.now()+(t.dur||30)*60000;
 try{await F.updateDoc(ref('tournaments',t.id),o);quiet||toast('Torneio iniciado.')}catch(e){toast('Sem permissão para iniciar: '+(e.code||e.message),'err')}}
async function advance(t,s){const{F,ref}=fb;try{
 if(s==='done'){const st=table(t);await F.updateDoc(ref('tournaments',t.id),{status:'done',endedAt:Date.now(),champ:{uid:st[0].uid,name:st[0].name},podium:st.slice(0,3).map(x=>({uid:x.uid,name:x.name}))});return}
 const o={};for(const k in s)o['rs.'+k]=s[k];await F.updateDoc(ref('tournaments',t.id),o)}catch(e){console.warn(e)}}
function render(){const t=cur&&T.find(x=>x.id===cur);if(cur&&t)return detail(t);cur=null;({list,off,rank,champ,new:form,adm:admin}[view]||list)()}
const card=t=>`<div class="row"><div><b>${esc(t.name)}</b><br><span class="tag">${FM[t.fmt]}</span><span class="tag">${TCL[t.tc]||t.tc}</span>${t.official?`<span class="tag">Oficial${t.phase?' · '+PH[t.phase]:''}</span>`:''}<span class="tag">${ST[t.status]}</span><br><small class="mut">${(t.pids||[]).length}/${t.max} inscritos${t.startAt?' · início '+new Date(t.startAt).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):''} · por ${esc(t.ownerName||'')}${t.champ?' · campeão '+esc(t.champ.name):''}</small></div><button data-ta="open" data-id="${t.id}">Abrir</button></div>`;
function list(){draw(H('list')+`<div class="bx tn"><h3>Em andamento e inscrições abertas</h3>${T.filter(t=>t.status!=='done'&&!t.official).map(card).join('')||'<p class="mut">Nenhum torneio ativo. Crie o primeiro na aba Organizar.</p>'}</div><div class="bx tn"><h3>Encerrados</h3>${T.filter(t=>t.status==='done'&&!t.official).slice(0,15).map(card).join('')||'<p class="mut">Sem torneios encerrados.</p>'}</div>`)}
function off(){const S={};T.filter(t=>t.official).forEach(t=>(S[t.season||'Sem temporada']=S[t.season||'Sem temporada']||[]).push(t));
 const body=Object.entries(S).map(([s,L])=>`<div class="bx tn"><h3>${esc(s)}</h3>${['qualifier','main','playoffs','final'].map(p=>L.filter(t=>t.phase===p).map(card).join('')).join('')}${L.find(t=>t.phase==='final'&&t.champ)?`<p><b>Campeão da temporada: ${esc(L.find(t=>t.phase==='final').champ.name)}</b></p>`:''}</div>`).join('');
 draw(H('off')+(body||'<div class="bx tn"><p class="mut">Nenhuma temporada oficial criada ainda. Administradores criam temporadas na aba Administração.</p></div>'))}
function rank(){const G=global(T),u=G.find(x=>x.uid===me());
 draw(H('rank')+`<div class="bx tn"><h3>Minhas conquistas</h3>${u?medals(u).map(m=>`<span class="tag" title="${m[2]}">${m[1]}</span>`).join(''):'<p class="mut">Dispute um torneio para desbloquear conquistas.</p>'}</div><div class="bx tn"><h3>Ranking global</h3><div class="sc"><table><tr><th>#</th><th>Jogador</th><th>Pontos</th><th>Torneios</th><th>Títulos</th><th>Oficiais</th></tr>${G.slice(0,100).map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.name)}${x.uid===me()?' (você)':''}</td><td><b>${x.pts}</b></td><td>${x.n}</td><td>${x.tit}</td><td>${x.off}</td></tr>`).join('')||'<tr><td colspan="6">Sem dados ainda.</td></tr>'}</table></div><p class="mut">Pontuação por colocação: 100, 70, 50, 35, 25, 25, 15, 15 e 10 pelos demais. Campeonatos oficiais valem o dobro.</p></div>`)}
function champ(){draw(H('champ')+`<div class="bx tn"><h3>Histórico de campeões</h3>${T.filter(t=>t.status==='done'&&t.champ).map(t=>`<div class="row"><div><b>${esc(t.champ.name)}</b><br><small class="mut">${esc(t.name)} · ${FM[t.fmt]}${t.official?' · Oficial'+(t.season?' · '+esc(t.season):''):''} · ${t.endedAt?new Date(t.endedAt).toLocaleDateString('pt-BR'):''}<br>Pódio: ${(t.podium||[]).map(p=>esc(p.name)).join(', ')}</small></div><button data-ta="open" data-id="${t.id}">Ver</button></div>`).join('')||'<p class="mut">Ainda não há campeões.</p>'}</div>`)}
const dtl=ms=>{const d=new Date(ms-new Date(ms).getTimezoneOffset()*6e4);return d.toISOString().slice(0,16)};
function form(){draw(H('new')+`<div class="bx tn"><h3>Organizar torneio</h3><form id="tf"><label>Nome</label><input name="name" maxlength="60" required placeholder="Ex.: Copa da Comunidade">
<div class="g2"><div><label>Formato</label><select name="fmt">${Object.entries(FM).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></div><div><label>Tempo de partida</label><select name="tc">${Object.entries(TCL).map(([k,v])=>`<option value="${k}" ${k==='600+0'?'selected':''}>${v}</option>`).join('')}</select></div>
<div><label>Máximo de participantes</label><input name="max" type="number" min="2" max="128" value="16"></div><div><label>Rodadas (Suíço, 0 = automático)</label><input name="nr" type="number" min="0" max="15" value="0"></div>
<div><label>Duração da Arena (minutos)</label><input name="dur" type="number" min="10" max="240" value="30"></div><div><label>Início automático</label><input name="startAt" type="datetime-local" value="${dtl(Date.now()+36e5)}"></div></div>
<label>Regras e descrição</label><textarea name="desc" rows="3" maxlength="500" placeholder="Regras, premiação, observações"></textarea>
<label><input type="checkbox" name="join" checked style="width:auto"> Participar também</label>
${adm?`<h3>Campeonato oficial</h3><label><input type="checkbox" name="official" style="width:auto"> Marcar como oficial</label><div class="g2"><div><label>Temporada</label><input name="season" placeholder="Temporada 1"></div><div><label>Fase</label><select name="phase"><option value="">Nenhuma</option>${Object.entries(PH).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></div></div>`:''}
<p><button class="pri" type="submit">Criar torneio</button></p></form></div>`)}
async function create(f,pre){const{F,db,ref}=fb,v=pre||Object.fromEntries(new FormData(f)),P=cl().profile,[a,b]=v.tc.split('+'),elo=Math.round(rating(load(),catOf(+a,+b)));
 const id=F.doc(F.collection(db,'tournaments')).id,pl=(v.join&&!pre)||pre?.join?[{uid:me(),name:P.username,elo}]:[],
 o={name:String(v.name).trim().slice(0,60),fmt:v.fmt,tc:v.tc,max:Math.max(2,Math.min(128,+v.max||16)),nr:+v.nr||0,dur:+v.dur||30,startAt:v.startAt?+new Date(v.startAt):0,desc:v.desc||'',status:'open',owner:me(),ownerName:P.username,official:!!v.official&&adm,season:adm?v.season||'':'',phase:adm?v.phase||'':'',players:pl,pids:pl.map(p=>p.uid),created:Date.now()};
 if(typeof v.startAt==='number')o.startAt=v.startAt;
 try{await F.setDoc(ref('tournaments',id),o);return id}catch(e){toast('Não foi possível criar: '+(e.code||e.message),'err')}}
function admin(){const mine=T.filter(mineOwn);draw(H('adm')+`<div class="bx tn"><h3>Criar temporada oficial</h3><p class="mut">Cria 4 campeonatos ligados: classificatória (Suíço), principal (Round Robin), playoffs (mata-mata) e grande final. Depois de cada fase, use Promover classificados na tela do torneio.</p><form id="sf"><div class="g2"><div><label>Nome da temporada</label><input name="season" required placeholder="Temporada 1"></div><div><label>Tempo</label><select name="tc">${Object.entries(TCL).map(([k,v])=>`<option value="${k}" ${k==='600+0'?'selected':''}>${v}</option>`).join('')}</select></div></div><p><button class="pri" type="submit">Criar temporada</button></p></form></div>
<div class="bx tn"><h3>Todos os torneios</h3>${mine.map(t=>`<div class="row"><div><b>${esc(t.name)}</b><br><span class="tag">${ST[t.status]}</span><span class="tag">${FM[t.fmt]}</span></div><span><button data-ta="open" data-id="${t.id}">Gerenciar</button> <button data-ta="del" data-id="${t.id}">Excluir</button></span></div>`).join('')||'<p class="mut">Nenhum.</p>'}</div>`)}
async function season(f){const v=Object.fromEntries(new FormData(f)),S=v.season.trim(),base={tc:v.tc,official:true,season:S,join:false,desc:''};
 const defs=[['Classificatória','swiss','qualifier',64,5],['Fase principal','rr','main',8,0],['Playoffs','ko','playoffs',4,0],['Grande final','ko','final',2,0]];
 for(const[n,fmt,phase,max,nr]of defs)await create(null,{...base,name:`${S}: ${n}`,fmt,phase,max,nr,official:true});toast('Temporada criada.');view='off';render()}
function detail(t){const st=table(t),mine=inT(t),own=mineOwn(t),ks=rks(t),canMe=u=>u===me();
 const names=Object.fromEntries((t.players||[]).map(p=>[p.uid,p.name]));
 const pairs=ks.map(r=>`<div class="rd"><h4>${t.fmt==='ko'?(t.rs[r].length===1?'Final':t.rs[r].length===2?'Semifinal':'Rodada '+(r+1)):'Rodada '+(r+1)}</h4>${t.rs[r].map((p,i)=>{const res=(t.res||{})[r+'_'+i],mn=canMe(p.w)||canMe(p.b),n=res?norm(t,p,res):'';
  return`<div class="pr ${mn?'me':''}"><span><span class="${n==='1-0'?'win':''}">${esc(names[p.w]||'?')}</span> x <span class="${n==='0-1'?'win':''}">${p.b?esc(names[p.b]||'?'):'(folga)'}</span></span><span>${p.b?(res?`<b>${res==='1/2-1/2'?'1/2':res}</b>`:(mn&&t.status==='running'?`<button data-ta="play" data-r="${r}" data-i="${i}">Jogar</button>`:'<small class="mut">aguardando</small>')):'1-0'}${own&&p.b&&t.status==='running'?` <select data-ta="res" data-r="${r}" data-i="${i}"><option value="">Definir</option>${RS.map(x=>`<option ${x===res?'selected':''}>${x}</option>`).join('')}</select>`:''}</span></div>`}).join('')}</div>`).join('');
 const nxt=T.find(x=>x.official&&x.season===t.season&&x.id!==t.id&&['qualifier','main','playoffs','final'].indexOf(x.phase)===['qualifier','main','playoffs','final'].indexOf(t.phase)+1);
 draw(H(view)+`<div class="bx tn"><p><button data-ta="back">Voltar</button></p><h2>${esc(t.name)}</h2><p><span class="tag">${FM[t.fmt]}</span><span class="tag">${TCL[t.tc]||t.tc}</span><span class="tag">${ST[t.status]}</span>${t.official?`<span class="tag">Oficial${t.phase?' · '+PH[t.phase]:''}${t.season?' · '+esc(t.season):''}</span>`:''}</p>
 <p class="mut">${esc(t.desc||'')} ${t.fmt==='arena'&&t.endAt?'Termina em '+new Date(t.endAt).toLocaleTimeString('pt-BR',{timeStyle:'short'})+'. Vitória 2 pts, empate 1, sequência de 2 vitórias vale pontos dobrados.':''}${' Códigos liberados nas partidas deste torneio.'}${t.fmt==='swiss'?` Rodadas: ${t.nr||'automático'}. Desempate: Buchholz, Sonneborn-Berger, vitórias.`:''}</p>
 <p>${(t.pids||[]).length}/${t.max} inscritos${t.startAt&&t.status==='open'?' · início '+new Date(t.startAt).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):''}</p>
 <p>${t.status==='open'?(mine?'<button data-ta="leave">Sair do torneio</button>':(t.pids||[]).length<t.max?'<button class="pri" data-ta="join">Inscrever-se</button>':'<span class="mut">Lotado</span>'):''}
 ${adm&&t.status==='open'&&(t.players||[]).length<t.max?'<button data-ta="fakes">Adicionar jogadores</button> ':''}${own&&t.status==='open'?'<button class="pri" data-ta="begin">Iniciar agora</button>':''}${own&&t.status==='running'?'<button data-ta="next">Verificar e avançar rodada</button> <button data-ta="end">Encerrar torneio</button>':''}${own&&t.status==='done'&&nxt?`<button data-ta="promo" data-id="${nxt.id}">Promover classificados para ${PH[nxt.phase]}</button>`:''}</p>
 ${t.champ?`<h3>Campeão: ${esc(t.champ.name)}</h3>`:''}</div>
 ${t.status!=='open'?`<div class="bx tn"><h3>Classificação ao vivo</h3><div class="sc"><table><tr><th>#</th><th>Jogador</th><th>Pts</th><th title="Buchholz">BH</th><th title="Sonneborn-Berger">SB</th><th>V</th><th>E</th><th>D</th></tr>${st.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.name)} <small class="mut">${x.elo}</small>${x.hot?' <span class="hot">sequência</span>':''}</td><td><b>${x.pts}</b></td><td>${x.bh}</td><td>${x.sb}</td><td>${x.w}</td><td>${x.d}</td><td>${x.l}</td></tr>`).join('')}</table></div></div>
 <div class="bx tn"><h3>${t.fmt==='ko'?'Chave':'Rodadas e partidas'}</h3><div class="${t.fmt==='ko'?'rds':''}">${pairs}</div></div>`
 :`<div class="bx tn"><h3>Inscritos</h3>${(t.players||[]).map(p=>`<p>${esc(p.name)} <small class="mut">${p.elo}</small></p>`).join('')||'<p class="mut">Ninguém inscrito ainda.</p>'}</div>`}`)}
async function play(t,r,i){const{F,db,ref}=fb,p=t.rs[r][i],oq=t.players.find(x=>x.uid===(p.w===me()?p.b:p.w));if(oq&&isF(oq.uid))return playBot(t,r,i,oq,p.w===me()?'w':'b');const id=`${t.id}_${r}_${i}`,W=t.players.find(x=>x.uid===p.w),B=t.players.find(x=>x.uid===p.b),ms=+t.tc.split('+')[0]*1000;
 try{const d=await F.getDoc(ref('live',id));if(!d.exists())await F.setDoc(ref('live',id),{players:[p.w,p.b],w:{uid:W.uid,name:W.name,elo:W.elo},b:{uid:B.uid,name:B.name,elo:B.elo},tc:t.tc,moves:[],clk:{w:ms,b:ms},status:'playing',winner:'',reason:'',draw:'',assist:'codigos',chat:{by:'',i:0,n:0},lastAt:F.serverTimestamp(),tid:t.id,tkey:r+'_'+i});
  else if(d.data().status==='over'){const x=d.data();await F.updateDoc(ref('tournaments',t.id),{['res.'+r+'_'+i]:x.winner?(x.winner==='w'?'1-0':'0-1'):'1/2-1/2'});return toast('Esta partida já tinha terminado. Resultado registrado.')}
  await PC.join(id)}catch(e){toast('Não foi possível abrir a partida: '+(e.code||e.message),'err')}}
if(window.PC)PC.onEnd=(g,w)=>{if(!fb)return;const r=w?(w==='w'?'1-0':'0-1'):'1/2-1/2';fb.F.updateDoc(fb.ref('tournaments',g.tid),{['res.'+g.tkey]:r}).catch(e=>console.warn(e))};
pg.addEventListener('click',async e=>{const b=e.target.closest('[data-ta]');if(!b||pg.dataset.v!=='t'||b.tagName==='SELECT')return;const a=b.dataset.ta,t=cur&&T.find(x=>x.id===cur),{F,ref}=fb||{};
 if(a==='tab'){view=b.dataset.v;cur=null;render()}else if(a==='open'){cur=b.dataset.id;render()}else if(a==='back'){cur=null;render()}
 else if(a==='join'){try{const P=cl().profile,[x,y]=t.tc.split('+');await F.updateDoc(ref('tournaments',t.id),{players:F.arrayUnion({uid:me(),name:P.username,elo:Math.round(rating(load(),catOf(+x,+y)))}),pids:F.arrayUnion(me())});toast('Inscrição confirmada.')}catch(x){toast('Não foi possível se inscrever: '+(x.code||x.message),'err')}}
 else if(a==='leave'){try{await F.updateDoc(ref('tournaments',t.id),{players:t.players.filter(p=>p.uid!==me()),pids:F.arrayRemove(me())})}catch(x){toast('Erro: '+(x.code||x.message),'err')}}
 else if(a==='fakes')addFakes(t);else if(a==='begin')begin(t);else if(a==='next'){const s=step(t);s?advance(t,s):toast('Ainda há partidas sem resultado.')}else if(a==='end')advance(t,'done');
 else if(a==='play')play(t,+b.dataset.r,+b.dataset.i);
 else if(a==='del'){if(confirm('Excluir este torneio?'))F.deleteDoc(ref('tournaments',b.dataset.id)).catch(x=>toast('Erro: '+x.code,'err'))}
 else if(a==='promo'){const top=table(t).slice(0,t.phase==='qualifier'?8:t.phase==='main'?4:2).map(({uid,name,elo})=>({uid,name,elo}));try{await F.updateDoc(ref('tournaments',b.dataset.id),{players:top,pids:top.map(p=>p.uid)});toast('Classificados promovidos.')}catch(x){toast('Erro: '+(x.code||x.message),'err')}}});
pg.addEventListener('change',async e=>{const s=e.target;if(s.dataset.ta!=='res'||pg.dataset.v!=='t')return;const t=T.find(x=>x.id===cur);if(!s.value)return;try{await fb.F.updateDoc(fb.ref('tournaments',t.id),{['res.'+s.dataset.r+'_'+s.dataset.i]:s.value})}catch(x){toast('Erro: '+(x.code||x.message),'err')}});
pg.addEventListener('submit',async e=>{e.preventDefault();if(e.target.id==='tf'){const id=await create(e.target);if(id){view='list';cur=id;toast('Torneio criado.');render()}}else if(e.target.id==='sf')season(e.target)});
document.addEventListener('click',e=>{if(e.target.closest('#cTour,#nTr')){e.preventDefault();e.stopPropagation();open_()}},true);
window.abrirCampeonatos=open_;
addEventListener('pagehide',()=>{unsub&&unsub()});
})();
