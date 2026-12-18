/* ProjectChess: adversário "humano" (Stockfish ajustado ao seu Elo) para Competitiva e Sem classificação */
(()=>{
const N=[['Dmitri_K','RU','m'],['sasha_volkov88','RU','m'],['NikitaSokolov','RU','m'],['anya_smirnova','RU','f'],['Vlad_Orlov','RU','m'],['kirill.chess','RU','m'],['tanya_m91','RU','f'],['IvanPetrov77','RU','m'],
['jake_miller','US','m'],['EmilyR_chess','US','f'],['chrisw1994','US','m'],['brooklyn_knight','US','m'],['MadisonPlays','US','f'],['tylerj_04','US','m'],['rookie_ryan','US','m'],['SarahBishop','US','f'],
['lucas_ferreira','BR','m'],['mari.xadrez','BR','f'],['PedroH_09','BR','m'],['joao_torre','BR','m'],['biancaS','BR','f'],['rafael_gambito','BR','m'],['Thiago.Lima','BR','m'],['camila_peao','BR','f'],
['tiago_m_87','PT','m'],['ines.costa','PT','f'],['RicardoPT','PT','m'],['henrique_xeque','PT','m'],
['Lukas_Brandt','DE','m'],['jonas.w','DE','m'],['LenaSchach','DE','f'],['max_fischer_2','DE','m'],
['pawel_k','PL','m'],['Kasia_Nowak','PL','f'],['marcin1985','PL','m'],
['arjun_sharma','IN','m'],['PriyaChess','IN','f'],['rohit.k','IN','m'],['vikram_g7','IN','m'],
['carlos_mdz','ES','m'],['LauraGambit','ES','f'],['alvaro_r','ES','m'],['sofia.reyes','MX','f'],['diegoMX','MX','m'],
['antoine_b','FR','m'],['Camille.L','FR','f'],['marco_rossi','IT','m'],['giulia_bianchi','IT','f'],
['emre_tr','TR','m'],['Elif.K','TR','f'],['yusuf_77','TR','m'],['oleksiy_p','UA','m'],['Marta_UA','UA','f'],['ahmed_hassan','EG','m'],['kenji_s','JP','m'],['mateo_ar','AR','m'],['valentina_cl','CL','f'],['liam_oconnor','IE','m'],['oscar_nilsson','SE','m']];
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
let last='';
const mk=(name,cc,g)=>{const i=rnd(1,95);
 const ini=name[0].toUpperCase(),hue=rnd(0,359),fb=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="hsl(${hue} 35% 38%)"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="sans-serif">${ini}</text></svg>`)}`;
 const img=new Image();img.alt=name;img.style.cssText='width:100%;height:100%;object-fit:cover';img.onerror=()=>{img.onerror=null;img.src=fb};img.src=`https://randomuser.me/api/portraits/${g==='f'?'women':'men'}/${i}.jpg`;
 return{name,cc,img}};
const pick=()=>{let n;do n=N[rnd(0,N.length-1)];while(n[0]===last);last=n[0];return mk(...n)};window.PCN=N;window.PCmk=mk;
const css=document.createElement('style');css.textContent='.cc{display:inline-block;margin-left:6px;padding:1px 5px;border:1px solid #d9b36c55;border-radius:4px;font:700 10px/14px sans-serif;color:#d9b36c;vertical-align:middle}';document.head.append(css);
const s0=setup;
setup=function(kind){
 if(kind!=='rank'&&kind!=='casual')return s0(kind);
 const ranked=kind==='rank',sel={tc:'600+0',c:'r'},T=['60+0','60+1','120+1','180+0','180+2','300+0','300+3','600+0','600+1','900+10','1800+0'],
 lb=v=>{const[a,b]=v.split('+');return a/60+(+b?' | '+b:' min')};
 page(`<h1>${ranked?'Competitiva':'Sem classificação'}</h1><div class="bx"><h3>Tempo</h3>${chips('tc',T.map(v=>[v,lb(v)]),sel.tc)}${ranked?'':`<h3>Suas peças</h3>${chips('c',[['w','Brancas'],['b','Pretas'],['r','Aleatório']],'r')}`}
 <p class="mut">Você será pareado com um jogador do seu nível.${ranked?' A partida altera o seu Elo.':' A partida não altera o seu Elo.'}</p><button class="pri" id="go">Buscar partida</button>
 <p><button id="eng">Treinar contra o Stockfish (escolher Elo)</button></p></div>`);
 qa('.tg button',b=>b.onclick=()=>{sel[b.parentNode.dataset.n]=b.dataset.v;[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b))});
 q('#eng').onclick=()=>{s0('casual');const h=q('h1');if(h)h.textContent='Treino contra o Stockfish'};
 q('#go').onclick=async()=>{const[a,b]=sel.tc.split('+'),my=rating(load(),catOf(+a,+b)),elo=Math.max(100,Math.min(3200,my+rnd(-35,35))),P=pick(),c=ranked||sel.c==='r'?(Math.random()<.5?'w':'b'):sel.c;
  let cancel=false;pg.hidden=true;pend=true;
  modal(`<h2>Procurando adversário</h2><div class="radar"></div><p id="sT">Buscando jogadores do seu nível...</p><div class="ctl"><button id="sX">Cancelar busca</button></div>`);
  $('sX').onclick=()=>{cancel=true;pend=false;closeModal()};
  const t0=Date.now(),iv=setInterval(()=>{const s=Math.round((Date.now()-t0)/1000);if($('sT'))$('sT').textContent=`${s} s na fila, faixa de Elo ${my-100-s*25} a ${my+100+s*25}`},500);
  await sleep(rnd(3500,9000));clearInterval(iv);if(cancel)return;
  const t=$('tc');if(![...t.options].some(o=>o.value===sel.tc))t.add(new Option(lb(sel.tc),sel.tc));t.value=sel.tc;
  closeModal();rk=ranked;vs={elo,color:c==='w'?'b':'w',fake:P};flip=c==='b';newGame();toast(`Adversário encontrado: ${P.name} (${elo}).`)}};
const dc=drawClk;drawClk=function(){dc();if(!vs||!vs.fake)return;const f=vs.fake,top=flip?'w':'b';
 if(top===vs.color){$('nTop').innerHTML=`${esc(f.name)} (${vs.elo})<span class="cc">${f.cc}</span>`;$('avTop').replaceChildren(f.img)}
 else{$('nBot').innerHTML=`${esc(f.name)} (${vs.elo})<span class="cc">${f.cc}</span>`;$('avBot').replaceChildren(f.img)}};
const bp=botPick;botPick=async(...a)=>{const r=await bp(...a);if(vs&&vs.fake&&!over){const fast=typeof tcSec!=='undefined'&&tcSec&&tcSec<=120;await sleep(fast?rnd(150,700):rnd(600,2800))}return r};
const ss=setStatus;setStatus=function(t){return ss(vs&&vs.fake&&/Stockfish/.test(t)?'Adversário pensando…':t)};
const rg=recordGame;recordGame=function(...a){const f=vs&&vs.fake;rg(...a);if(f){try{const d=load(),h=d.h.reduce((x,y)=>!x||y.at>x.at?y:x,null);if(h){h.fake=f.name;store(d)}}catch(e){}}};
})();
