<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>ProjectChess</title>
<style>
/* ===== 1. TOKENS E TEMAS — identidade "ébano e latão" ===== */
:root{color-scheme:dark;--bg:#302e2b;--panel:#262421;--panel2:#2b2926;--raise:#3a3835;--raise2:#464340;--line:#3b3936;--ink:#f4f4f3;--mut:#a09d98;--acc:#81b64c;--acc2:#9fd35f;--onacc:#ffffff;--ok:#81b64c;--bad:#e5655b;--l:#eeeed2;--d:#769656;
--sans:"Avenir Next","Segoe UI Variable Text","Segoe UI",system-ui,-apple-system,"Helvetica Neue",sans-serif;--serif:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif}
#board[data-bt=wood]{--l:#ecd3a6;--d:#a9744f}
#board[data-bt=blue]{--l:#dee3e6;--d:#8ca2ad}
#board[data-bt=graphite]{--l:#d6d9de;--d:#6b7280}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%}
body{background:var(--bg);color:var(--ink);font:15px/1.45 var(--sans);padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
button,select,input{font:inherit;color:inherit}
.i{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
button{background:var(--raise);border:1px solid var(--line);border-radius:10px;padding:9px 14px;cursor:pointer;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:background .15s,border-color .15s,transform .06s}
button:hover:not(:disabled){background:var(--raise2)}
button:active:not(:disabled){transform:translateY(1px)}
button:disabled{opacity:.4;cursor:not-allowed}
:focus-visible{outline:2px solid var(--acc2);outline-offset:2px}
button.pri{background:var(--acc);border-color:var(--acc);color:var(--onacc);font-weight:700}
button.pri:hover:not(:disabled){background:var(--acc2);border-color:var(--acc2)}
select{background:var(--raise);border:1px solid var(--line);border-radius:10px;padding:9px 10px;font-weight:600;cursor:pointer}
select:hover{border-color:var(--raise2)}
/* ===== 2. LAYOUT ===== */
#side{position:fixed;left:0;top:0;bottom:0;width:236px;z-index:30;display:flex;flex-direction:column;gap:8px;padding:18px 14px;background:var(--panel);border-right:1px solid #1d1b19;overflow:auto}
.brand{display:flex;align-items:center;gap:12px;padding:4px 10px 20px}
.logo{width:38px;height:38px;border-radius:10px;background:var(--acc);color:#fff;display:grid;place-items:center}
.logo .i{width:24px;height:24px;stroke-width:2}
.wm{font:800 23px var(--sans);letter-spacing:-.4px}
nav{display:flex;flex-direction:column;gap:8px;flex:1}
nav button{background:transparent;border:0;border-radius:12px;padding:17px 18px;color:#c3c2c1;font-weight:700;font-size:17px;justify-content:flex-start;gap:16px;width:100%;text-align:left}
nav button .i{width:27px;height:27px;color:var(--acc);stroke-width:2}
nav button:hover:not(:disabled){background:var(--raise);color:#fff}
nav button.on{background:rgba(129,182,76,.16);color:#fff;box-shadow:inset 4px 0 0 var(--acc)}
button.acct{margin-top:8px;width:100%;display:block;text-align:left;padding:16px 18px;background:var(--panel2);border:1px solid var(--line);color:#fff;font-weight:700;font-size:16px;border-radius:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
button.acct::before{content:"";display:inline-block;width:24px;height:24px;border-radius:7px;background:var(--acc);vertical-align:-6px;margin-right:12px}
button.acct:hover:not(:disabled){background:var(--raise);border-color:var(--raise2)}
main{margin-left:236px;display:grid;gap:22px;padding:22px 24px 32px;justify-content:center;grid-template-columns:minmax(0,1fr)}
.stage{width:min(calc(100vw - 236px - 48px),calc(100dvh - 300px),780px);min-width:280px;margin:0 auto}
@media(min-width:1180px){main{grid-template-columns:auto 430px;align-items:start}.stage{width:min(calc(100vw - 236px - 48px - 430px - 22px),calc(100dvh - 175px),800px)}}
.pl{display:flex;justify-content:space-between;align-items:center;padding:9px 2px}
.pi{display:flex;align-items:center;gap:12px;min-width:0}
.av{width:38px;height:38px;border-radius:10px;background:var(--raise);border:1px solid var(--line);display:grid;place-items:center;flex:none;overflow:hidden}
.av img{width:30px;height:30px}
.nm{font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.clk{font:600 22px ui-monospace,"SF Mono",Menlo,Consolas,monospace;background:var(--panel);border:1px solid var(--line);color:var(--mut);padding:5px 12px;border-radius:9px;min-width:96px;text-align:right;font-variant-numeric:tabular-nums;transition:background .2s,color .2s}
.clk.on{background:var(--ink);border-color:var(--ink);color:#14171b}
.clk.low{background:var(--bad);border-color:var(--bad);color:#fff;animation:blink 1s infinite}
body[data-anim=off] .clk.low{animation:none}
@keyframes blink{50%{opacity:.75}}
#panel{background:var(--panel);border:1px solid #1f1d1b;border-radius:12px;display:flex;flex-direction:column;max-height:calc(100dvh - 44px);overflow:auto;box-shadow:0 24px 48px -28px #000}
@media(max-width:1179px){#panel{max-height:none}}
.ph{padding:16px 20px;font:700 19px var(--serif);display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line)}
.ph .i{color:var(--acc)}
#status{display:flex;align-items:center;gap:10px;font-weight:600;min-height:48px;padding:12px 20px;background:var(--panel2);border-bottom:1px solid var(--line)}
#status::before{content:"";width:13px;height:13px;border-radius:50%;flex:none;background:#f3f0e8;box-shadow:0 0 0 2px #6b7380}
#status[data-t=b]::before{background:#15171b;box-shadow:0 0 0 2px #6b7380}
#status[data-t=x]::before{background:var(--mut);box-shadow:none}
#moves{margin:0;padding:8px;list-style:none;overflow:auto;flex:1;min-height:120px;max-height:260px;display:grid;grid-template-columns:44px 1fr 1fr;gap:2px 0;align-content:start;font-variant-numeric:tabular-nums;font-weight:600}
#moves:empty::before{content:"Os lances aparecem aqui.";grid-column:1/-1;color:var(--mut);font-weight:500;padding:18px 10px}
#moves li{padding:6px 10px;border-radius:7px}
#moves .n{color:var(--mut);text-align:right;font-weight:500;padding-right:10px}
#moves .cur{background:var(--raise);color:#fff;box-shadow:inset 0 -2px 0 var(--acc)}
body[data-moves=off]:not(.rv) #moves{display:none}
.ctl{display:flex;gap:8px;flex-wrap:wrap;padding:12px 20px}
.ctl>button{flex:1 1 auto}
.ctl>select{flex:1 1 140px}
.gc{display:flex;flex-direction:column;gap:10px;padding:16px 20px 18px;border-top:1px solid var(--line)}
.gc1{display:flex;gap:8px}
.gc1 select{flex:1 1 auto;min-width:0}
.gc1 .pri{flex:none}
.gc .wide{width:100%}
.tools{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.tools button{flex-direction:column;gap:5px;padding:10px 6px;font-size:12.5px;font-weight:600;color:#c9ced6}
.tools .dg:hover:not(:disabled){border-color:var(--bad);color:var(--bad)}
.tip{margin:0;color:var(--mut);font-size:12.5px;line-height:1.5}
/* ===== 3. TABULEIRO ===== */
#board{position:relative;width:100%;aspect-ratio:1;container-type:inline-size;touch-action:none;user-select:none;border-radius:6px;overflow:hidden;box-shadow:0 0 0 6px var(--panel),0 0 0 7px var(--line),0 28px 50px -18px #000;background:conic-gradient(var(--d) 25%,var(--l) 0 50%,var(--d) 0 75%,var(--l) 0) 0 0/25% 25%}
#board.start{animation:boardIn .5s ease-out}
@keyframes boardIn{from{transform:scale(.95);opacity:.4}}
#hl,#co,#pcs{position:absolute;inset:0}
#hl,#co{pointer-events:none}
.h{position:absolute;width:12.5%;height:12.5%}
.last{background:rgba(245,200,60,.42)}
.sel{background:rgba(245,200,60,.58)}
.pre{background:rgba(214,64,64,.5)}
.chk{background:radial-gradient(circle,#ff0000 0,rgba(231,0,0,.8) 25%,rgba(169,0,0,0) 89%,rgba(158,0,0,0) 100%)}
body[data-anim=on] .chk{animation:pulse .8s ease-out}
@keyframes pulse{from{transform:scale(1.5);opacity:0}}
.dot::after{content:"";position:absolute;inset:34%;border-radius:50%;background:rgba(0,0,0,.16)}
.ring::after{content:"";position:absolute;inset:0;border-radius:50%;border:1.1cqw solid rgba(0,0,0,.16);background:transparent}
.pm.dot::after{background:rgba(196,48,48,.38)}
.pm.ring::after{border-color:rgba(196,48,48,.38)}
body[data-hints=off] .dot,body[data-hints=off] .ring{display:none}
.lb{position:absolute;font:700 2.1cqw var(--sans);padding:.5cqw .7cqw;line-height:1}
body[data-coords=off] #co{display:none}
.pc{position:absolute;left:0;top:0;width:12.5%;height:12.5%;display:grid;place-items:center;line-height:1;cursor:grab;transition:transform .18s cubic-bezier(.3,.7,.3,1);will-change:transform}
body[data-anim=off] .pc{transition:none}
.pc.drag{transition:none;z-index:9;cursor:grabbing;filter:drop-shadow(0 1cqw 1.2cqw #0008)}
.pc.cap{pointer-events:none;animation:out .22s forwards}
@keyframes out{to{opacity:0;scale:.4}}
.pc.fall{rotate:90deg;opacity:.75;transition:rotate .5s,opacity .5s}
.pc.shake{animation:shake .5s}
@keyframes shake{25%{translate:-5% 0}75%{translate:5% 0}}
.pc img{width:94%;height:94%;pointer-events:none;user-select:none;-webkit-user-drag:none}
.burst{position:absolute;width:12.5%;height:12.5%;border-radius:50%;border:.8cqw solid #fff;pointer-events:none;animation:burst .4s ease-out forwards}
@keyframes burst{from{transform:scale(.3);opacity:.9}to{transform:scale(1.9);opacity:0}}
#ua{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:8}
/* ===== 3b. ANÁLISE ===== */
[hidden]{display:none!important}
.bw{display:flex;gap:10px}
#board{flex:1;min-width:0;width:auto}
#eb{display:none;flex:none;width:20px;position:relative;background:#3b414b;border-radius:5px;overflow:hidden}
body.rv #eb{display:block}
#ebw{position:absolute;left:0;right:0;bottom:0;height:50%;background:#f1f1f1;transition:height .35s}
#eb.fl #ebw{top:0;bottom:auto}
#ebt{position:absolute;left:0;right:0;text-align:center;font:700 9px system-ui}
#ebt.lo{bottom:2px;color:#222}#ebt.hi{top:2px;color:#eee}
#eb.fl #ebt.lo{bottom:auto;top:2px}#eb.fl #ebt.hi{top:auto;bottom:2px}
#ar{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#an{display:flex;flex-direction:column;gap:8px;font-size:13px;padding:0 0 12px;border-top:1px solid var(--line)}
#an .ctl{padding:12px 20px 0}
#an .ctl button{padding:9px 6px}
#aProg,#aLines,#aSum{padding:0 20px}
#aProg{color:var(--mut)}
#aLines div{padding:6px 0;border-top:1px solid var(--line)}
#aLines small{color:var(--mut)}
.cl{font-size:11px;font-weight:800;margin-left:3px}
#moves li[data-i]{cursor:pointer}
#moves li[data-i]:hover{background:var(--raise2)}
/* ===== 4. MODAIS E EFEITOS ===== */
#ov{position:fixed;inset:0;background:rgba(6,8,10,.74);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);display:none;place-items:center;z-index:50;padding:14px}
#ov.on{display:grid;animation:fade .2s}
@keyframes fade{from{opacity:0}}
.md{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:24px;width:min(470px,100%);max-height:90dvh;overflow:auto;animation:pop .22s ease-out;box-shadow:0 30px 70px -20px #000}
body[data-anim=off] .md,body[data-anim=off] #ov.on,body[data-anim=off] #board.start{animation:none}
@keyframes pop{from{transform:translateY(12px) scale(.97);opacity:0}}
.md h2{margin:0 0 14px;font:700 26px/1.15 var(--serif)}
.md .ctl{padding:14px 0 0}
.md p{color:#cfd4db;line-height:1.55}
.md a{color:var(--acc2)}
.row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--line)}
.row input[type=range]{width:150px;accent-color:var(--acc)}
.row input[type=checkbox]{width:20px;height:20px;accent-color:var(--acc)}
.row input[type=color]{width:42px;height:30px;border:1px solid var(--line);border-radius:8px;background:var(--bg);padding:2px}
.pv{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
.pv button{padding:5px 10px;font-size:13px;border-radius:999px}
.promo{display:flex;gap:8px;justify-content:center}
.promo button{background:var(--raise);padding:6px 10px}
.cf{position:fixed;top:-12px;width:9px;height:14px;z-index:60;animation:fall 2.6s linear forwards;pointer-events:none}
@keyframes fall{to{transform:translateY(105vh) rotate(720deg)}}
@media(prefers-reduced-motion:reduce){.pc{transition:none}.card{transition:none}}
#toast{position:fixed;left:50%;bottom:calc(24px + var(--bn,0px));transform:translate(-50%,20px);background:var(--ink);color:#14171b;font-weight:600;padding:10px 16px;border-radius:12px;box-shadow:0 12px 30px #0009;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;z-index:70;max-width:min(92vw,420px);text-align:center}
#toast.on{opacity:1;transform:translate(-50%,0)}
#toast.err{background:var(--bad);color:#fff}
/* ===== 3c. MENU INICIAL ===== */
#menu{padding:0 0 12px}
.mh{display:flex;align-items:center;justify-content:center;gap:14px;padding:24px 20px;font:800 32px var(--sans);background:#201e1b;border-radius:12px 12px 0 0}
.mh #mhImg{width:46px;height:46px;border-radius:12px;background:var(--raise);border:1px solid var(--line);display:grid;place-items:center}
.mh #mhImg img{width:36px;height:36px}
.msub{margin:0;padding:18px 20px 0;color:var(--mut);text-align:center}
.cards{display:flex;flex-direction:column;gap:12px;padding:18px 22px 8px}
.card{display:grid;grid-template-columns:56px 1fr 18px;align-items:center;gap:18px;text-align:left;width:100%;background:#2b2926;border:1px solid #363431;border-radius:12px;padding:16px 20px;font-weight:500}
.card:hover:not(:disabled){border-color:var(--acc);background:#34322f;transform:translateY(-1px)}
.card .ic{width:56px;height:56px;border-radius:14px;display:grid;place-items:center;background:transparent;color:var(--acc2)}
.card .ic .i{width:38px;height:38px;stroke-width:1.6}
.card b{display:block;font:800 22px var(--sans);color:var(--ink)}
.card small{display:block;color:var(--mut);font-size:15px;font-weight:400;margin-top:1px}
.card .go{color:var(--mut);width:18px;height:18px}
.card.main{border-color:#4d6b2a;background:linear-gradient(120deg,#33422a,#2b2926 70%)}
.card.main .ic{background:var(--acc);color:#fff}
.card.main .ic .i{width:32px;height:32px}
.card:disabled{opacity:1;background:transparent;border-style:dashed;cursor:default}
.card:disabled .ic{background:transparent;border:1px solid var(--line);color:var(--mut)}
.card:disabled b{color:#aab2be}
.soon{font:600 11.5px var(--sans);color:var(--mut);border:1px solid var(--line);border-radius:999px;padding:1px 8px;margin-left:8px;vertical-align:2px}
.mf{display:flex;justify-content:center;gap:10px;padding:8px 16px 0}
.mf button{background:transparent;border:0;color:var(--mut);font-size:14px;padding:8px 10px}
.mf button:hover:not(:disabled){background:var(--panel2);color:var(--ink)}
/* ===== 3d. CONTA / PERFIL / CLASSIFICAÇÃO ===== */
.tabs{display:flex;gap:6px;margin-bottom:14px;background:var(--bg);padding:4px;border-radius:12px;border:1px solid var(--line)}
.tabs button{flex:1;background:transparent;border:0}
.tabs button.on{background:var(--acc);color:var(--onacc)}
.fm{display:flex;flex-direction:column;gap:12px}
.fm label{display:flex;flex-direction:column;gap:5px;font-size:13px;color:var(--mut);font-weight:600}
.fm input,.fm select,#pC,#rK,#rS{background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:10px;font:inherit}
.fm input:focus,#pC:focus{border-color:var(--acc)}
.er{color:#ff9a90;font-size:13px;min-height:18px}
.lnk{background:transparent;border:0;color:var(--acc2);padding:2px;text-align:left;font-size:13px;justify-content:flex-start}
.md h3{margin:20px 0 8px;font:700 14px var(--sans);color:var(--acc2)}
.tbl{width:100%;border-collapse:collapse;font-size:14px}
.tbl td{padding:8px 6px;border-top:1px solid var(--line)}
.tbl tr.r1,.tbl tr.r2,.tbl tr.r3{background:rgba(224,169,59,.06)}
.rk{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--raise);font-weight:700;font-size:13px}
.r1 .rk{background:#e0a93b;color:#1d1504}.r2 .rk{background:#b9c0ca;color:#14171b}.r3 .rk{background:#b9794a;color:#1b0f06}
.mut{color:var(--mut)}
.chip{display:inline-block;min-width:24px;text-align:center;border-radius:6px;padding:1px 7px;font-weight:800;background:var(--raise2)}
.chip.V{background:var(--ok);color:#0d1f14}.chip.D{background:var(--bad);color:#fff}.chip.E{background:#7d8590;color:#fff}
.ph2{display:flex;align-items:center;gap:14px;margin-bottom:12px}
.ph2 h2{margin:0}
.avl{width:52px;height:52px;border-radius:14px;background:var(--acc);color:var(--onacc);display:grid;place-items:center;font:700 26px var(--serif)}
.tiles{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.tile{background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:10px 12px}
.tile small{display:block;color:var(--mut)}
.tile b{font:700 26px var(--serif)}
.empty{color:var(--mut);padding:14px;border:1px dashed var(--line);border-radius:12px;text-align:center}
.ld{display:flex;align-items:center;gap:10px;color:var(--mut)}
.ld::before{content:"";width:16px;height:16px;border:2px solid var(--line);border-top-color:var(--acc);border-radius:50%;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.ld::before{animation-duration:2s}}
/* ===== 3e. PORTA DE LOGIN ===== */
#gate{position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:16px;overflow:auto;background:radial-gradient(900px 500px at 50% -10%,rgba(129,182,76,.18),transparent),var(--bg)}
.gbox{width:min(440px,100%);background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:32px 30px;box-shadow:0 30px 70px -20px #000;animation:pop .25s ease-out}
.gbrand{display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:14px}
.gbox h1{margin:0 0 6px;text-align:center;font:800 27px var(--sans)}
.gbox .sub{text-align:center;color:var(--mut);margin:0 0 20px}
.gbox .fm input,.gbox .fm select{padding:13px;font-size:16px}
.gbox button.pri{padding:14px;font-size:16px;width:100%}
.gbox .tabs button{padding:11px}
.gbox .lnk{margin-top:10px}
/* ===== 5. CELULAR: navegação inferior ===== */
@media(max-width:700px){
 body{--bn:64px;padding-bottom:calc(64px + env(safe-area-inset-bottom))}
 #side{position:sticky;top:0;bottom:auto;width:auto;height:54px;flex-direction:row;align-items:center;gap:0;padding:0 14px;background:var(--bg);border-right:0;border-bottom:1px solid var(--line);overflow:visible}
 .brand{padding:0;margin-right:auto}
 nav{position:fixed;left:0;right:0;bottom:0;z-index:35;margin:0;display:grid;grid-template-columns:repeat(5,1fr);gap:0;flex:none;background:var(--panel);border-top:1px solid var(--line);padding:4px 4px calc(4px + env(safe-area-inset-bottom))}
 nav button{flex-direction:column;justify-content:center;text-align:center;gap:3px;font-size:11px;padding:7px 2px;border-radius:10px}
 nav button .i{width:22px;height:22px}
 nav button.on{box-shadow:none;background:var(--panel2);color:var(--acc2)}
 button.acct{width:auto;max-width:150px;margin:0;padding:8px 12px;font-size:14px}
 button.acct::before{display:none}
 main{margin-left:0;padding:10px 14px 20px;gap:14px}
 .stage{width:min(calc(100vw - 28px),calc(100dvh - 300px),780px)}
 .wm{font-size:19px}
 .md{padding:20px;border-radius:18px}
 #moves{max-height:170px}
 .clk{font-size:19px;min-width:84px}
 .card{padding:16px 16px}
 .gbox{padding:24px 20px}
}
</style>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2381b64c'/%3E%3Cg fill='white'%3E%3Ccircle cx='16' cy='10' r='5'/%3E%3Cpath d='M11 15h10l-2 2 3 8H10l3-8zM8 25h16v3H8z'/%3E%3C/g%3E%3C/svg%3E">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>:root{--sans:Manrope,system-ui,sans-serif!important;--serif:Manrope,system-ui,sans-serif!important}
.sub{display:none;flex-direction:column;padding-left:38px}.sub.open{display:flex}nav .sub button{font-size:14px;padding:8px 10px}
@media(max-width:900px){.sub{display:none!important}}@media(min-width:901px){#menu .card,#menu .mf{display:none}}
#xb{display:flex;gap:8px;padding:10px 20px}#xb input{min-width:0;flex:1;background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:8px}
.tg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0 12px}.tg .on{background:var(--acc)}
#gate{background-image:repeating-conic-gradient(#3b4a2c 0 25%,#262421 0 50%)!important;background-size:160px 160px!important;animation:mv 14s linear infinite}
@keyframes mv{to{background-position:160px 160px}}@media(prefers-reduced-motion:reduce){#gate{animation:none}}</style>
<style>#pg{position:fixed;inset:0 0 0 236px;z-index:25;overflow:auto;background:var(--bg);padding:20px}.pw{max-width:980px;margin:auto}
@media(max-width:900px){#pg{inset:54px 0 0}}@media(min-width:901px){#panel:has(#menu:not([hidden])){display:none}}
.gc1,#bBot,.gc .tip{display:none!important}.bx{background:var(--panel);border-radius:8px;padding:18px;margin-bottom:16px}.pw input[type=range]{width:100%}
.ban{display:block;width:100%;height:auto;border-radius:8px}.ban0{height:140px;border-radius:8px;background:repeating-conic-gradient(#739552 0 25%,#4b5e38 0 50%) 0/70px 70px}
.hi{display:flex;gap:16px;margin-top:14px;flex-wrap:wrap}.av2{width:150px;height:150px;object-fit:cover;border-radius:6px;background:#ddd}#stx{background:none;border:0}
.li{display:flex;width:100%;margin-bottom:6px}.tabs [data-tb].on{border-bottom:3px solid var(--acc)}
.mq{position:fixed;left:0;right:0;overflow:hidden;pointer-events:none;white-space:nowrap}.mq.top{top:8px;font-weight:800;font-size:22px}.mq.bot{bottom:8px;opacity:.8}
.mq span{display:inline-flex;gap:14px;animation:sl 40s linear infinite}@keyframes sl{to{transform:translateX(-50%)}}@media(prefers-reduced-motion:reduce){.mq span{animation:none}}
.mb{display:grid;grid-template:repeat(8,17px)/repeat(8,17px);font:15px/17px serif;text-align:center}.mb i{background:#ebecd0;color:#000;font-style:normal}.mb i.d{background:#739552}</style>
<style>nav .sub,nav .sub.open{display:none!important}@media(min-width:901px){nav .sub.show{display:flex!important;position:fixed;left:226px;width:250px;padding:8px;background:#1d1b19;border-radius:0 8px 8px 0;box-shadow:0 12px 30px #0008;z-index:50}}
.play{display:grid;grid-template-columns:auto minmax(280px,440px);gap:20px;justify-content:center;align-items:start}.prev .mb{grid-template:repeat(8,min(5.5vw,68px))/repeat(8,min(5.5vw,68px));font-size:min(4.4vw,52px)}.prev .mb i{display:grid;place-items:center}
@media(max-width:1100px){.play{grid-template-columns:1fr}.prev{display:none}}.ct{text-align:center;margin:0 0 14px}.big{width:100%;padding:16px;font-size:20px;margin-top:14px}
.bub{display:flex;gap:12px;align-items:center;padding:12px}.bub span{font-size:44px}.bub p{margin:0;background:#fff;color:#222;border-radius:8px;padding:12px;flex:1}
#gv{flex:1;display:flex;flex-direction:column}#gv[hidden]{display:none}#gv .gc{margin-top:auto}#gv .tools button{font-size:22px;padding:12px 6px}#gv .tools span{font-size:12px}
#xb{padding:4px 20px}#board{position:relative}#fbk{position:absolute;z-index:20;min-width:26px;height:26px;padding:0 4px;border-radius:13px;display:grid;place-items:center;color:#fff;font:800 14px var(--sans);box-shadow:0 2px 6px #0008;pointer-events:none}</style>
<style>.fly{position:fixed;z-index:60;width:290px;background:#1d1b19;padding:8px;border-radius:0 8px 8px 0;box-shadow:0 14px 34px #000a}.fly[hidden]{display:none}
.fly button{display:flex;width:100%;justify-content:flex-start;gap:14px;background:none;border:0;border-radius:6px;padding:8px 12px;font-weight:700}.fly button:hover{background:#3a3835}.fly hr{border:0;border-top:1px solid #3b3936;margin:8px 4px}
#bAcct{display:flex!important;align-items:center;gap:10px}#bAcct img{width:32px;height:32px;border-radius:5px;object-fit:cover}#avBot.foto>*{visibility:hidden}</style>
<style>
#co{z-index:6}.lb{font-weight:800;font-size:max(12px,3cqw)}
#preChip{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(76px + env(safe-area-inset-bottom));z-index:50;min-height:44px;padding:0 18px;white-space:nowrap}#preChip[hidden]{display:none}
.md:has(.gh){width:min(760px,96vw);max-width:none;max-height:90dvh;overflow:auto}
.gtabs{display:flex;gap:4px;overflow-x:auto;border-bottom:1px solid var(--line);margin:10px 0}.gtabs button{background:none;border:0;border-bottom:3px solid transparent;border-radius:0}.gtabs button.on{border-color:var(--ok)}
.gh{display:grid;grid-template-columns:112px 1fr auto;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);align-items:center;text-align:left}
.mini{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);aspect-ratio:1}.mini i{background:#ebecd0;min-width:0;min-height:0}.mini i.d{background:#739552}.mini i>*{width:100%;height:100%;display:block}
.gh p{margin:2px 0}.gh small{display:flex;flex-wrap:wrap;gap:4px 12px;opacity:.7;margin-top:6px}.ga{display:flex;flex-direction:column;gap:6px;align-items:stretch}
@media(max-width:700px){main{padding:6px 6px 24px}.stage{width:min(calc(100vw - 12px),calc(100dvh - 220px))}
#panel button,.md button{min-height:46px}button{touch-action:manipulation}.clk{font-size:24px}#board{border-radius:2px}
#ov{align-items:flex-end;padding:0}.md,.md:has(.gh){width:100%;max-width:100%;max-height:88dvh;overflow:auto;border-radius:20px 20px 0 0;padding-bottom:calc(20px + env(safe-area-inset-bottom))}
.gh{grid-template-columns:84px 1fr}.ga{grid-column:1/-1;flex-direction:row}.ga button{flex:1}}
</style>
</head>

<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-pawn" viewBox="0 0 24 24"><circle cx="12" cy="6.5" r="3.2"/><path d="M9 11.5h6M9.8 11.5 8.2 18h7.6l-1.6-6.5M6.5 21h11"/></symbol>
<symbol id="i-home" viewBox="0 0 24 24"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></symbol>
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></symbol>
<symbol id="i-sliders" viewBox="0 0 24 24"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></symbol>
<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></symbol>
<symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9z"/></symbol>
<symbol id="i-bot" viewBox="0 0 24 24"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/></symbol>
<symbol id="i-grad" viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></symbol>
<symbol id="i-users" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></symbol>
<symbol id="i-trophy" viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0z"/></symbol>
<symbol id="i-dice" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="3"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/></symbol>
<symbol id="i-history" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/></symbol>
<symbol id="i-chart" viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/></symbol>
<symbol id="i-flip" viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></symbol>
<symbol id="i-flag" viewBox="0 0 24 24"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/></symbol>
<symbol id="i-eq" viewBox="0 0 24 24"><path d="M5 9h14M5 15h14"/></symbol>
<symbol id="i-list" viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></symbol>
<symbol id="i-go" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></symbol>
<symbol id="i-first" viewBox="0 0 24 24"><path d="m11 17-5-5 5-5M18 17l-5-5 5-5"/></symbol>
<symbol id="i-prev" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></symbol>
<symbol id="i-last" viewBox="0 0 24 24"><path d="m13 17 5-5-5-5M6 17l5-5-5-5"/></symbol>
<symbol id="i-fire" viewBox="0 0 24 24"><path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 2 2s2-3 1-7z"/></symbol><symbol id="i-clock" viewBox="0 0 24 24"><path d="M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v5l3 2M10 2h4"/></symbol><symbol id="i-hand" viewBox="0 0 24 24"><path d="M3 8l4-3 5 3 5-3 4 3v7l-9 6-9-6zM8 12l4-4 5 6"/></symbol><symbol id="i-folder" viewBox="0 0 24 24"><path d="M3 6h6l2 3h10v11H3z"/></symbol><symbol id="i-undo" viewBox="0 0 24 24"><path d="M9 7 4 12l5 5M4 12h11a5 5 0 0 1 0 10"/></symbol><symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0l-1 2H9z"/></symbol><symbol id="i-thumb" viewBox="0 0 24 24"><path d="M7 11v10H3V11zM7 11l5-8c3 0 2 4 2 6h6l-2 12H7"/></symbol><symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3 3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z"/></symbol><symbol id="i-check" viewBox="0 0 24 24"><path d="m4 13 5 5L20 6"/></symbol><symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 21 4 13a5 5 0 0 1 8-6 5 5 0 0 1 8 6z"/></symbol><symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol></defs></svg>
<div id="side">
  <span class="brand"><span class="logo"><svg class="i"><use href="#i-pawn"/></svg></span><span class="wm">ProjectChess</span></span>
  <nav aria-label="Principal">
    <button class="on" id="bPlay"><svg class="i"><use href="#i-home"/></svg><span>Jogar</span></button>
    <button id="bAnN"><svg class="i"><use href="#i-search"/></svg><span>Análise</span></button>
    <button id="bProf"><svg class="i"><use href="#i-user"/></svg><span>Perfil</span></button>
    <button id="bSet"><svg class="i"><use href="#i-sliders"/></svg><span>Configurações</span></button>
    <button id="bAbout"><svg class="i"><use href="#i-info"/></svg><span>Sobre</span></button>
  </nav>
  <button id="bAcct" class="acct">Entrar</button>
</div>
<main>
  <section class="stage">
    <div class="pl"><div class="pi"><span class="av" id="avTop"></span><span class="nm" id="nTop"></span></div><span class="clk" id="cTop"></span></div>
    <div class="bw"><div id="eb"><div id="ebw"></div><span id="ebt"></span></div><div id="board" data-bt="green"><div id="hl"></div><svg id="ar" viewBox="0 0 8 8"></svg><div id="co"></div><div id="pcs"></div><svg id="ua" viewBox="0 0 8 8" aria-hidden="true"></svg></div></div>
    <div class="pl"><div class="pi"><span class="av" id="avBot"></span><span class="nm" id="nBot"></span></div><span class="clk" id="cBot"></span></div>
  </section>
  <aside id="panel">
    <div id="menu">
      <div class="mh"><span id="mhImg"></span> Jogar xadrez</div>
      <p class="msub">Escolha como você quer jogar.</p>
      <div class="cards">
        <button class="card" id="cOn"><span class="ic"><svg class="i"><use href="#i-zap"/></svg></span><span><b>Jogar online</b><small>Matchmaking com jogadores reais do seu nível</small></span><svg class="i go"><use href="#i-go"/></svg></button>
        <button class="card" id="cTour"><span class="ic"><svg class="i"><use href="#i-trophy"/></svg></span><span><b>Campeonatos</b><small>Torneios, temporadas oficiais e ranking global</small></span><svg class="i go"><use href="#i-go"/></svg></button>
        <button class="card main" id="cBots"><span class="ic"><svg class="i"><use href="#i-bot"/></svg></span><span><b>Jogar contra bots</b><small>Desafie o Stockfish, de fácil a mestre</small></span><svg class="i go"><use href="#i-go"/></svg></button>
        <button class="card" disabled title="Chega nas próximas fases"><span class="ic"><svg class="i"><use href="#i-grad"/></svg></span><span><b>Treinador<span class="soon">Em breve</span></b><small>Aprenda enquanto joga</small></span><svg class="i go"><use href="#i-go"/></svg></button>
        <button class="card" id="cFriend"><span class="ic"><svg class="i"><use href="#i-users"/></svg></span><span><b>Jogar com um amigo</b><small>Duas pessoas no mesmo aparelho</small></span><svg class="i go"><use href="#i-go"/></svg></button>
        <button class="card" disabled title="Chega nas próximas fases"><span class="ic"><svg class="i"><use href="#i-dice"/></svg></span><span><b>Variantes<span class="soon">Em breve</span></b><small>Jeitos novos de jogar xadrez</small></span><svg class="i go"><use href="#i-go"/></svg></button>
      </div>
      <div class="mf"><button id="bHist"><svg class="i"><use href="#i-history"/></svg>Histórico de partidas</button><button id="bRank"><svg class="i"><use href="#i-chart"/></svg>Classificação</button></div>
    </div>
    <div id="gv" hidden>
    <div class="ph"><svg class="i"><use href="#i-pawn"/></svg>Partida</div>
    <div id="status"></div>
    <ol id="moves"></ol>
    <div class="gc">
      <div class="gc1">
        <select id="tc" aria-label="Controle de tempo">
          <option value="0+0">Sem relógio</option>
          <optgroup label="Bullet"><option value="60+0">1 min</option><option value="60+1">1 | 1</option><option value="120+1">2 | 1</option></optgroup>
          <optgroup label="Blitz"><option value="180+0">3 min</option><option value="180+2">3 | 2</option><option value="300+0">5 min</option></optgroup>
          <optgroup label="Rápida"><option value="600+0">10 min</option><option value="900+10">15 | 10</option><option value="1800+0">30 min</option></optgroup>
          <optgroup label="Clássica"><option value="3600+0">60 min</option><option value="5400+30">90 | 30</option></optgroup>
        </select>
        <button class="pri" id="bNew">Nova partida</button>
      </div>
      <button class="wide" id="bBot"><svg class="i"><use href="#i-bot"/></svg>Contra o Stockfish</button>
      <div class="tools">
        <button id="bFlip"><svg class="i"><use href="#i-flip"/></svg><span>Virar</span></button>
        <button id="bAn"><svg class="i"><use href="#i-search"/></svg><span>Analisar</span></button>
        <button id="bMv"><svg class="i"><use href="#i-list"/></svg><span id="bMvT">Lances: ocultos</span></button>
        <button id="bMenu"><svg class="i"><use href="#i-home"/></svg><span>Menu</span></button>
        <button id="bRes" class="dg"><svg class="i"><use href="#i-flag"/></svg><span>Desistir</span></button>
        <button id="bDraw"><svg class="i"><use href="#i-eq"/></svg><span>Empate</span></button>
      </div>
      <p class="tip">Botão direito no tabuleiro desenha setas e marca casas (Shift vermelho, Ctrl azul, Alt amarelo). Em lances de cavalo a seta faz um L curvado. Contra o Stockfish, jogue na vez dele para deixar um pré-lance; clique de novo ou use Esc para cancelar.</p>
    </div>
    <div id="an" hidden>
      <div class="ctl"><button id="aF" aria-label="Início"><svg class="i"><use href="#i-first"/></svg></button><button id="aP" aria-label="Lance anterior"><svg class="i"><use href="#i-prev"/></svg></button><button id="aN" aria-label="Próximo lance"><svg class="i"><use href="#i-go"/></svg></button><button id="aL" aria-label="Final"><svg class="i"><use href="#i-last"/></svg></button><button id="aX">Sair</button></div>
      <div id="aProg"></div><div id="aLines"></div><div id="aSum"></div>
    </div>
    </div>
  </aside>
</main>
<div id="ov"><div class="md" id="md" role="dialog" aria-modal="true"></div></div>
<div id="toast" role="status" aria-live="polite"></div>
<div id="gate" role="dialog" aria-modal="true" aria-labelledby="gT"><div class="gbox" id="gBox"></div></div>

<script>
/* ===== 5. REGRAS DO XADREZ (puro, sem DOM — testável em Node) ===== */
/*ENGINE_START*/
const N=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],K=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]],D=[[-1,-1],[-1,1],[1,-1],[1,1]],O=[[-1,0],[1,0],[0,-1],[0,1]];
const CR={60:'KQ',63:'K',56:'Q',4:'kq',7:'k',0:'q'};
const START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
function fromFEN(f){const [pp,t,c,e,h,n]=f.split(' ');const b=[];for(const ch of pp){if(ch==='/')continue;if(ch>='1'&&ch<='8')for(let i=0;i<+ch;i++)b.push('');else b.push(ch)}
 return{b,turn:t,c:c==='-'?'':c,ep:e==='-'?-1:(8-+e[1])*8+'abcdefgh'.indexOf(e[0]),half:+h||0,full:+n||1}}
function attacked(b,sq,by){const r=sq>>3,c=sq&7,W=by==='w',at=(rr,cc)=>rr>=0&&rr<8&&cc>=0&&cc<8?b[rr*8+cc]:'';
 const pd=W?1:-1,P=W?'P':'p';if(at(r+pd,c-1)===P||at(r+pd,c+1)===P)return true;
 for(const [dr,dc] of N)if(at(r+dr,c+dc)===(W?'N':'n'))return true;
 for(const [dr,dc] of K)if(at(r+dr,c+dc)===(W?'K':'k'))return true;
 for(const [dirs,a] of [[D,W?'B':'b'],[O,W?'R':'r']])for(const [dr,dc] of dirs){let rr=r+dr,cc=c+dc;
  while(rr>=0&&rr<8&&cc>=0&&cc<8){const v=b[rr*8+cc];if(v){if(v===a||v===(W?'Q':'q'))return true;break}rr+=dr;cc+=dc}}
 return false}
function gen(s){const b=s.b,W=s.turn==='w',o=[],add=(f,t,x)=>o.push({f,t,...x}),en=W?'b':'w';
 for(let f=0;f<64;f++){const p=b[f];if(!p||(p<'a')!==W)continue;const r=f>>3,c=f&7,t=p.toLowerCase();
  if(t==='p'){const d=W?-1:1,sr=W?6:1,pr=W?0:7;
   const push=(to,x)=>{if((to>>3)===pr)for(const q of 'qrbn')add(f,to,{p:q,...x});else add(f,to,x)};
   let q=f+d*8;if(!b[q]){push(q);if(r===sr&&!b[q+d*8])add(f,q+d*8)}
   for(const dc of [-1,1]){const cc=c+dc;if(cc<0||cc>7)continue;q=f+d*8+dc;if(b[q]&&(b[q]<'a')!==W)push(q);else if(q===s.ep)add(f,q,{e:1})}
  }else if(t==='n'||t==='k'){
   for(const [dr,dc] of t==='n'?N:K){const rr=r+dr,cc=c+dc;if(rr<0||rr>7||cc<0||cc>7)continue;const q=rr*8+cc;if(!b[q]||(b[q]<'a')!==W)add(f,q)}
   const base=W?60:4;
   if(t==='k'&&f===base&&!attacked(b,base,en)){
    if(s.c.includes(W?'K':'k')&&!b[base+1]&&!b[base+2]&&b[base+3]===(W?'R':'r')&&!attacked(b,base+1,en)&&!attacked(b,base+2,en))add(f,base+2,{c:[base+3,base+1]});
    if(s.c.includes(W?'Q':'q')&&!b[base-1]&&!b[base-2]&&!b[base-3]&&b[base-4]===(W?'R':'r')&&!attacked(b,base-1,en)&&!attacked(b,base-2,en))add(f,base-2,{c:[base-4,base-1]})}
  }else{for(const [dr,dc] of t==='b'?D:t==='r'?O:D.concat(O)){let rr=r+dr,cc=c+dc;
   while(rr>=0&&rr<8&&cc>=0&&cc<8){const q=rr*8+cc;if(!b[q])add(f,q);else{if((b[q]<'a')!==W)add(f,q);break}rr+=dr;cc+=dc}}}}
 return o}
function apply(s,m){const b=s.b.slice(),p=b[m.f],W=p<'a',cap=b[m.t]||m.e;
 b[m.t]=m.p?(W?m.p.toUpperCase():m.p):p;b[m.f]='';
 if(m.e)b[m.t+(W?8:-8)]='';
 if(m.c){b[m.c[1]]=b[m.c[0]];b[m.c[0]]=''}
 let c=s.c;for(const q of [m.f,m.t])if(CR[q])for(const ch of CR[q])c=c.replace(ch,'');
 const dp=(p==='P'||p==='p')&&Math.abs(m.t-m.f)===16,pawn=p==='P'||p==='p';
 return{b,turn:W?'b':'w',c,ep:dp?(m.f+m.t)/2:-1,half:(pawn||cap)?0:s.half+1,full:s.full+(W?0:1)}}
function kingSq(s,col){return s.b.indexOf(col==='w'?'K':'k')}
function inCheck(s){return attacked(s.b,kingSq(s,s.turn),s.turn==='w'?'b':'w')}
function legal(s){const me=s.turn,en=me==='w'?'b':'w';return gen(s).filter(m=>{const n=apply(s,m);return!attacked(n.b,kingSq(n,me),en)})}
function key(s){return s.b.join(',')+s.turn+s.c+s.ep}
function insufficient(s){const x=s.b.filter(p=>p&&p.toLowerCase()!=='k');return x.length===0||(x.length===1&&'bn'.includes(x[0].toLowerCase()))}
function sanOf(s,m,all){const p=s.b[m.f],t=p.toLowerCase(),sq=q=>'abcdefgh'[q&7]+(8-(q>>3));
 if(m.c)return(m.t&7)>4?'O-O':'O-O-O';
 const cap=s.b[m.t]||m.e;let o='';
 if(t==='p'){if(cap)o+='abcdefgh'[m.f&7]+'x';o+=sq(m.t);if(m.p)o+='='+m.p.toUpperCase();return o}
 o=t.toUpperCase();const amb=all.filter(x=>x.t===m.t&&x.f!==m.f&&s.b[x.f]===p);
 if(amb.length){if(!amb.some(x=>(x.f&7)===(m.f&7)))o+='abcdefgh'[m.f&7];else if(!amb.some(x=>(x.f>>3)===(m.f>>3)))o+=8-(m.f>>3);else o+=sq(m.f)}
 return o+(cap?'x':'')+sq(m.t)}
function perft(s,d){if(!d)return 1;let n=0;for(const m of legal(s))n+=d===1?1:perft(apply(s,m),d-1);return n}
/*ENGINE_END*/

/* ===== 6. CONFIGURAÇÕES (persistidas em localStorage; Firestore só na Fase 3) ===== */
const DEF={sound:true,master:.8,fx:.9,bt:'green',ps:'sashite',bg:'#302e2b',anim:!matchMedia('(prefers-reduced-motion:reduce)').matches,coords:true,hints:true,moves:false,curve:true};
let cfg={...DEF};try{Object.assign(cfg,JSON.parse(localStorage.getItem('xadrez.cfg')||'{}'))}catch(e){}
const $=id=>document.getElementById(id);
function saveCfg(){try{localStorage.setItem('xadrez.cfg',JSON.stringify(cfg))}catch(e){}if(typeof cloudSaveCfg==='function')cloudSaveCfg()}
function applyCfg(){const B=document.body;if(cfg.bg==='#121519')cfg.bg=DEF.bg;B.dataset.anim=cfg.anim?'on':'off';B.dataset.coords=cfg.coords?'on':'off';B.dataset.hints=cfg.hints?'on':'off';B.dataset.moves=cfg.moves?'on':'off';$('bMvT').textContent=cfg.moves?'Lances: visíveis':'Lances: ocultos';
 $('board').dataset.bt=cfg.bt;B.style.background=cfg.bg;els.forEach(e=>e&&glyphize(e));$('mhImg').innerHTML=pieceImg('P',36);drawClk();renderCo()}

/* ===== 7. SOM (madeira por síntese modal: sem arquivos de áudio e sem direitos autorais) ===== */
let actx=null,mix=null;
// Arquivos reais em sounds/<evento>.ogg (com .wav de reserva). Sons CC0, veja sounds/CREDITS.txt
const EV={move:['Movimento'],capture:['Captura'],check:['Xeque'],castle:['Roque'],promotion:['Promoção'],checkmate:['Xeque-mate'],victory:['Vitória'],defeat:['Derrota'],draw:['Empate'],'game-start':['Início da partida'],notification:['Notificação']};
const bufs={},sndExt=(()=>{try{return new Audio().canPlayType('audio/ogg; codecs="vorbis"')?'ogg':'wav'}catch(e){return'wav'}})();
async function loadSounds(){if(!actx)return;await Promise.all(Object.keys(EV).map(async k=>{if(bufs[k])return;
 try{const r=await fetch(`sounds/${k}.${sndExt}`);bufs[k]=await actx.decodeAudioData(await r.arrayBuffer())}catch(e){}}))}
function unlockAudio(){if(actx){if(actx.state==='suspended')actx.resume();return}
 try{actx=new(window.AudioContext||window.webkitAudioContext)();mix=actx.createGain();mix.connect(actx.destination);loadSounds()}catch(e){actx=null}}
addEventListener('pointerdown',unlockAudio,{passive:true});addEventListener('keydown',unlockAudio);
/* sons sintetizados: toque de madeira na captura, sininhos no xeque e no mate */
function nota(f,ini,dur,vol,tipo='sine',fim){const t=actx.currentTime+ini,o=actx.createOscillator(),g=actx.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(fim)o.frequency.exponentialRampToValueAtTime(fim,t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(mix);o.start(t);o.stop(t+dur+.02)}
const SUAVE={capture(){nota(320,0,.11,.6,'triangle',140);nota(1100,0,.04,.15,'triangle');nota(190,.05,.14,.4,'sine',90)},
 check(){nota(784,0,.28,.3);nota(1175,.09,.4,.25);nota(2350,.09,.18,.04)},
 checkmate(){[523,659,784,1047].forEach((f,i)=>{nota(f,i*.09,.6,.25);nota(f*2,i*.09,.25,.04)})}};
function snd(name,force){if((!cfg.sound&&!force)||!EV[name])return;const vol=cfg.master*cfg.fx;
 if(actx&&SUAVE[name]){mix.gain.value=vol;SUAVE[name]();return}
 if(actx&&bufs[name]){mix.gain.value=vol;const src=actx.createBufferSource();src.buffer=bufs[name];src.connect(mix);src.start();return}
 try{const a=new Audio(`sounds/${name}.${sndExt}`);a.volume=Math.min(1,vol);a.play().catch(()=>{})}catch(e){}} // reserva: abre por file:// ou antes do desbloqueio

/* ===== 8. ESTADO DA PARTIDA ===== */
let gid=0,vs=null,mv=[],st=[],rv=null,inc=0,S,hist=[],els=[],sel=-1,lg=[],flip=false,over=false,last=null,drag=null,pend=false,clk={w:0,b:0},tcSec=0,seen={},lowSec=-1,tick=Date.now(),booting=true,menuOn=true;
const colorOf=p=>p<'a'?'w':'b';
const disp=q=>flip?{r:7-(q>>3),c:7-(q&7)}:{r:q>>3,c:q&7};
const place=(el,q)=>{const{r,c}=disp(q);el.style.transform=`translate(${c*100}%,${r*100}%)`};
// Peças: arquivos SVG originais do Sashité (CC0), sem modificação, em pieces/<first|second>/<peça>.svg
const PN={K:'king',Q:'queen',R:'rook',B:'bishop',N:'knight',P:'pawn'};
// Dois conjuntos completos e separados (nunca misturados). Sashité é o padrão; Chessnut (Apache 2.0) é a opção secundária.
const PS={sashite:{n:'Sashité (padrão)',url:p=>`pieces/${p<'a'?'first':'second'}/${PN[p.toUpperCase()]}.svg`,all:'KQRBNPkqrbnp'},
 chessnut:{n:'Chessnut',url:p=>`pieces/chessnut/${p<'a'?'w':'b'}${p.toUpperCase()}.svg`}};
const avail={};
function curSet(){const k=PS[cfg.ps]?cfg.ps:'sashite';return avail[k]!==false?k:(Object.keys(PS).find(x=>avail[x]!==false)||k)}
const pieceImg=(p,z)=>`<img src="${PS[curSet()].url(p)}" alt=""${z?` width="${z}" height="${z}"`:''} draggable="false">`;
function glyphize(el){const p=el.dataset.p;el.innerHTML=pieceImg(p);el.className='pc '+colorOf(p)+(el.classList.contains('drag')?' drag':'')}
function mkPiece(q,p){const el=document.createElement('div');el.dataset.p=p;glyphize(el);place(el,q);$('pcs').appendChild(el);els[q]=el}

/* ===== 9. RENDERIZAÇÃO ===== */
function renderCo(){let h='';for(let i=0;i<8;i++){const col='';
  const lightAt=(r,c)=>(r+c)%2===0;
  h+=`<span class="lb" style="left:0;top:${i*12.5}%;color:${lightAt(i,0)?'color-mix(in srgb,var(--d) 35%,#000)':'#fff'}">${flip?i+1:8-i}</span>`;
  h+=`<span class="lb" style="right:${(7-i)*12.5}%;bottom:0;color:${lightAt(7,i)?'color-mix(in srgb,var(--d) 35%,#000)':'#fff'}">${'abcdefgh'[flip?7-i:i]}</span>`}
 $('co').innerHTML=h}
function renderHL(){let h='';const box=(q,cl)=>{const{r,c}=disp(q);h+=`<div class="h ${cl}" style="left:${c*12.5}%;top:${r*12.5}%"></div>`};
 if(last){box(last.f,'last');box(last.t,'last')}
 if(sel>=0)box(sel,'sel');
 {const X=rv?st[rv.i]:S;if(inCheck(X))box(kingSq(X,X.turn),'chk')}
 for(const m of lg)box(m.t,S.b[m.t]||m.e?'ring':'dot');
 if(pre)pre.forEach(m=>{box(m.f,'pre');box(m.t,'pre')});
 if(psel>=0)box(psel,'sel');
 for(const t of plg)box(t,(S.b[t]?'ring':'dot')+' pm');
 $('hl').innerHTML=h;drawMarks()}
function renderMoves(){const o=$('moves');let h='';hist.forEach((x,i)=>{if(i%2===0)h+=`<li class="n">${i/2+1}.</li>`;const c=rv&&rv.cls[i+1],cur=rv?i+1===rv.i:i===hist.length-1;
 h+=`<li data-i="${i+1}"${cur?' class="cur"':''}>${x}${c!=null?`<span class="cl" style="color:${CL[c][2]}" title="${CL[c][0]}">${CL[c][1]}</span>`:''}</li>`});o.innerHTML=h;const cu=o.querySelector('.cur');if(cu)cu.scrollIntoView({block:'nearest'});else o.scrollTop=o.scrollHeight}
function fmt(ms){if(ms<10000)return(Math.max(ms,0)/1000).toFixed(1);const s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function drawClk(){const top=flip?'w':'b',bot=flip?'b':'w';
 const nm=k=>vs?(k===vs.color?'Stockfish '+vs.elo:'Você'):(k==='w'?'Brancas':'Pretas');$('nTop').textContent=nm(top);$('nBot').textContent=nm(bot);$('avTop').innerHTML=pieceImg(top==='w'?'K':'k');$('avBot').innerHTML=pieceImg(bot==='w'?'K':'k');
 for(const [id,k] of [['cTop',top],['cBot',bot]]){const e=$(id);e.style.visibility=tcSec?'visible':'hidden';e.textContent=fmt(clk[k]);
  const run=!over&&tcSec&&hist.length&&S.turn===k;e.className='clk'+(run?' on':'')+(run&&clk[k]<=10000?' low':'')}}
function setStatus(t){$('status').textContent=t;$('status').dataset.t=over||!S?'x':S.turn}

/* ===== 10. EFEITOS VISUAIS ===== */
function burst(q){if(!cfg.anim)return;const{r,c}=disp(q),e=document.createElement('div');e.className='burst';e.style.left=c*12.5+'%';e.style.top=r*12.5+'%';$('pcs').appendChild(e);setTimeout(()=>e.remove(),450)}
function confetti(){if(!cfg.anim)return;const cs=['#8cc063','#f2c94c','#eb5757','#56ccf2','#bb6bd9'];
 for(let i=0;i<48;i++){const e=document.createElement('i');e.className='cf';e.style.left=Math.random()*100+'vw';e.style.background=cs[i%5];e.style.animationDelay=Math.random()*.8+'s';e.style.animationDuration=2+Math.random()*1.5+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),4500)}}
function modal(html){$('md').innerHTML=html;$('ov').classList.add('on')}
function closeModal(){$('ov').classList.remove('on');pend=false}

/* ===== 11. JOGADAS ===== */
function doMove(m){
 marks=[];psel=-1;plg=[];
 const W=S.turn==='w',capSq=m.e?m.t+(W?8:-8):m.t,cap=S.b[capSq],all=legal(S);let san=sanOf(S,m,all);
 const was=S;S=apply(S,m);
 const el=els[m.f];els[m.f]=null;
 if(cap){const ce=els[capSq];els[capSq]=null;if(ce){ce.classList.add('cap');setTimeout(()=>ce.remove(),cfg.anim?230:0);burst(capSq)}}
 els[m.t]=el;place(el,m.t);if(cfg.anim){el.classList.remove('pouso');void el.offsetWidth;el.classList.add('pouso')}
 if(m.c){const re=els[m.c[0]];els[m.c[0]]=null;els[m.c[1]]=re;place(re,m.c[1])}
 if(m.p){el.dataset.p=W?m.p.toUpperCase():m.p;setTimeout(()=>glyphize(el),cfg.anim?160:0)}
 last={f:m.f,t:m.t};sel=-1;lg=[];
 const L=legal(S),chk=inCheck(S),k=key(S);seen[k]=(seen[k]||0)+1;
 if(chk)san+=L.length?'+':'#';hist.push(san);mv.push(m);st.push(S);if(tcSec&&!over)clk[W?'w':'b']+=inc*1000;
 let ev=cap?'capture':'move';if(m.c)ev='castle';if(m.p)ev='promotion';if(chk)ev='check';
 let res=null;
 if(!L.length){res=chk?{t:`Xeque-mate — ${W?'Brancas':'Pretas'} vencem`,k:'win',w:W?'w':'b'}:{t:'Afogamento — empate',k:'draw'}}
 else if(S.half>=100)res={t:'Empate pela regra dos 50 lances',k:'draw'};
 else if(seen[k]>=3)res={t:'Empate por repetição tripla',k:'draw'};
 else if(insufficient(S))res={t:'Empate por material insuficiente',k:'draw'};
 if(res&&res.k==='win')ev='checkmate';
 snd(ev);renderHL();renderMoves();lowSec=-1;
 if(res)finish(res.t,res.k,res.w);else setStatus(`Vez das ${S.turn==='w'?'Brancas':'Pretas'}${chk?' — xeque':''}`);
 drawClk();if(vs&&!over&&S.turn===vs.color)botTurn();else if(vs&&!over&&pre)runPre()}
function finish(text,kind,winner){over=true;pre=null;psel=-1;plg=[];recordGame(text,kind,winner);updUI();setStatus(text);drawClk();renderHL();
 const mate=!!winner&&text.startsWith('Xeque-mate');
 if(mate)marcarMate(winner);else if(winner){const ke=els[kingSq(S,winner==='w'?'b':'w')];if(ke){ke.classList.add(cfg.anim?'shake':'x');setTimeout(()=>ke.classList.add('fall'),cfg.anim?500:0)}}
 setTimeout(()=>{const lost=vs&&winner===vs.color;snd(kind==='win'?(lost?'defeat':'victory'):'draw');if(kind==='win'&&!lost)confetti();
  modal(`<h2>${kind==='win'?(vs?(lost?'Você perdeu':'Você venceu'):'Fim de jogo'):'Empate'}</h2><p>${text}</p><div class="ctl"><button class="pri" id="mNew">Nova partida</button><button id="mClose">Ver tabuleiro</button></div>`);
  $('mNew').onclick=()=>{closeModal();newGame()};$('mClose').onclick=closeModal},mate?3200:winner?900:350)}
function marcarMate(v){const perde=v==='w'?'b':'w',rei=kingSq(S,perde),meu=kingSq(S,v);
 // peça(s) que dão o xeque: testa uma por vez, deixando as outras só como bloqueio
 const bloq=perde==='w'?'P':'p',dando=S.b.map((p,q)=>p&&colorOf(p)===v&&attacked(S.b.map((x,i)=>x&&i!==q&&colorOf(x)===v?bloq:x),rei,v)?q:-1).filter(q=>q>=0);
 const marca=(q,cls,html='')=>{const{r,c}=disp(q),e=document.createElement('div');e.className='mate '+cls+(c===7?' borda':'')+(r===0?' topo':'');e.style.left=c*12.5+'%';e.style.top=r*12.5+'%';e.innerHTML=html;$('pcs').appendChild(e)};
 dando.forEach(q=>marca(q,'da'));
 marca(rei,'perdeu',`<b><em>♚\uFE0E</em><span>Xeque-mate</span></b>`);
 marca(meu,'venceu',`<b><em>♛\uFE0E</em><span>Vencedor</span></b>`)}
function attempt(ms){if(ms.length>1){pend=true;const W=S.turn==='w';
  modal(`<h2>Promover peão</h2><div class="promo">${'qrbn'.split('').map(q=>`<button data-q="${q}" >${pieceImg(W?q.toUpperCase():q,56)}</button>`).join('')}</div>`);
  $('md').querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const m=ms.find(x=>x.p===b.dataset.q);closeModal();doMove(m)});
  if(els[ms[0].f])place(els[ms[0].f],ms[0].f)}
 else doMove(ms[0])}

/* ===== 12. ENTRADA: ARRASTAR E CLICAR ===== */
const board=$('board');
function sqAt(e){const R=board.getBoundingClientRect();const c=Math.floor((e.clientX-R.left)/R.width*8),r=Math.floor((e.clientY-R.top)/R.height*8);
 if(c<0||c>7||r<0||r>7)return -1;return flip?(7-r)*8+(7-c):r*8+c}
function select(q){sel=q;lg=legal(S).filter(m=>m.f===q);renderHL()}
function deselect(){sel=-1;lg=[];renderHL()}
board.addEventListener('pointerdown',e=>{if(e.button!==0)return;if(marks.length)clearMarks();if(menuOn||over||pend||rv)return;const pm=canPre();if(vs&&S.turn===vs.color&&!pm)return;const q=sqAt(e);if(q<0)return;if(pm)return preDown(e,q);
 const ms=sel>=0?lg.filter(x=>x.t===q):[];if(ms.length){attempt(ms);return}
 const p=S.b[q];if(p&&colorOf(p)===S.turn){const was=sel===q;select(q);drag={q,sx:e.clientX,sy:e.clientY,moved:false,was};board.setPointerCapture(e.pointerId)}else deselect()});
board.addEventListener('pointermove',e=>{if(!drag)return;if(!drag.moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<5)return;
 drag.moved=true;const el=drag.el||els[drag.q],R=board.getBoundingClientRect(),s=R.width/8;el.classList.add('drag');el.style.transform=`translate(${e.clientX-R.left-s/2}px,${e.clientY-R.top-s/2}px)`});
board.addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;const el=d.el||els[d.q];if(!el)return;el.classList.remove('drag');
 if(d.pre)return preUp(d,e,el);
 if(d.moved){const ms=lg.filter(x=>x.f===d.q&&x.t===sqAt(e));if(ms.length)attempt(ms);else{const t=sqAt(e);if(t>=0&&t!==d.q)snd('illegal');place(el,d.q)}}else if(d.was)deselect()});
board.addEventListener('pointercancel',()=>{if(drag){const el=els[drag.q];if(el){el.classList.remove('drag');place(el,drag.q)}drag=null}});

/* ===== 12b. PRÉ-LANCE, SETAS E MARCAÇÕES ===== */
let pre=null,psel=-1,plg=[],marks=[],ad=null,toastT=0;
const UA=$('ua'),MC={g:'#4caf6a',r:'#e5655b',b:'#4f9be8',y:'#f0c264'};
function toast(t,k){const e=$('toast');e.textContent=t;e.className='on'+(k==='err'?' err':'');clearTimeout(toastT);toastT=setTimeout(()=>{e.className=''},2800)}
// Pré-lance: só contra o Stockfish, na vez dele. Casas calculadas pela geometria da peça (sem bloqueios), como no Lichess;
// na hora de jogar, o lance passa pelo gerador de lances legais existente e é descartado se ficou ilegal.
const canPre=()=>!!vs&&!over&&!pend&&!rv&&!menuOn&&S.turn===vs.color;
function vb(){const b=S.b.slice();(pre||[]).forEach(m=>{const p=b[m.f];if(!p)return;b[m.t]=p;b[m.f]='';
 if(p.toLowerCase()==='k'&&Math.abs(m.t-m.f)===2){const a=m.t>m.f?m.f+3:m.f-4;b[(m.f+m.t)/2]=b[a];b[a]=''}
 if(p.toLowerCase()==='p'&&(m.t<8||m.t>55))b[m.t]=p<'a'?'Q':'q'});return b}
function vels(){const v={};Object.keys(els).forEach(q=>{if(els[q])v[q]=els[q]});(pre||[]).forEach(m=>{const e=v[m.f];if(!e)return;if(v[m.t])v[m.t].style.visibility='hidden';v[m.t]=e;delete v[m.f];
 if(e.dataset.p.toLowerCase()==='k'&&Math.abs(m.t-m.f)===2){const a=m.t>m.f?m.f+3:m.f-4,x=(m.f+m.t)/2;if(v[a]){v[x]=v[a];delete v[a]}}});return v}
function syncPre(){Object.keys(els).forEach(q=>{const e=els[q];if(e){e.style.visibility='';place(e,+q)}});const v=vels();if(pre)Object.keys(v).forEach(q=>place(v[q],+q));
 const c=document.getElementById('preChip');if(c){c.hidden=!pre;if(pre)c.querySelector('b').textContent=pre.length}}
function preDests(q){const B=vb(),p=B[q],pc=colorOf(p),t=p.toLowerCase(),r=q>>3,c=q&7,o=[];
 const add=(rr,cc)=>{if(rr<0||rr>7||cc<0||cc>7)return;const x=rr*8+cc,v=B[x];if(v&&colorOf(v)===pc)return;o.push(x)};
 if(t==='p'){const d=pc==='w'?-1:1,sr=pc==='w'?6:1;add(r+d,c);if(r===sr)add(r+2*d,c);add(r+d,c-1);add(r+d,c+1)}
 else if(t==='n')for(const[dr,dc]of N)add(r+dr,c+dc);
 else if(t==='k'){for(const[dr,dc]of K)add(r+dr,c+dc);const base=pc==='w'?60:4;
  if(q===base){if(S.c.includes(pc==='w'?'K':'k'))o.push(base+2);if(S.c.includes(pc==='w'?'Q':'q'))o.push(base-2)}}
 else for(const dirs of t==='b'?[D]:t==='r'?[O]:[D,O])for(const[dr,dc]of dirs){let rr=r+dr,cc=c+dc;while(rr>=0&&rr<8&&cc>=0&&cc<8){add(rr,cc);rr+=dr;cc+=dc}}
 return o}
function preSelect(q){psel=q;plg=q>=0?preDests(q):[];renderHL()}
function setPre(f,t){snd('premove');if((pre||[]).length<10)pre=[...(pre||[]),{f,t}];psel=-1;plg=[];renderHL()}
function preDown(e,q){const pc=vs.color==='w'?'b':'w';
 if(psel>=0&&plg.includes(q)){setPre(psel,q);return}
 const p=vb()[q];
 if(p&&colorOf(p)===pc){const was=psel===q;preSelect(q);drag={q,el:vels()[q],sx:e.clientX,sy:e.clientY,moved:false,was,pre:true};board.setPointerCapture(e.pointerId)}
 else{if(psel<0)pre=null;psel=-1;plg=[];renderHL()}}
function preUp(d,e,el){const t=sqAt(e);
 if(d.moved){place(el,d.q);if(t>=0&&plg.includes(t))setPre(d.q,t);else preSelect(-1)}
 else if(d.was)preSelect(-1)}
function runPre(){const my=gid,p=pre&&pre[0];
 setTimeout(()=>{if(my!==gid||over||!pre||pre[0]!==p||pend||rv||!vs||S.turn===vs.color)return;
  pre=pre.length>1?pre.slice(1):null;const ms=legal(S).filter(m=>m.f===p.f&&m.t===p.t);
  if(!ms.length){pre=null;renderHL();snd('illegal');toast('Pré-lance descartado: não é mais possível.');return}
  doMove(ms.find(m=>m.p==='q')||ms[0])},cfg.anim?90:0)}
function cancelPre(){if(pre||psel>=0){pre=null;psel=-1;plg=[];renderHL();return true}return false}
// Setas e marcações (botão direito). Guardadas por casa, então acompanham o tabuleiro virado.
const ctr=q=>{const{r,c}=disp(q);return[c+.5,r+.5]};
const brushOf=e=>e.shiftKey?'r':(e.ctrlKey||e.metaKey)?'b':e.altKey?'y':'g';
function arrowSvg(a,z,w,hl,hw){const dx=z[0]-a[0],dy=z[1]-a[1],ax=Math.round(Math.abs(dx)),ay=Math.round(Math.abs(dy));
 if(cfg.curve&&((ax===2&&ay===1)||(ax===1&&ay===2))){ // cavalo: perna longa primeiro, depois a curta, com canto arredondado
  const e=ax>ay?[z[0],a[1]]:[a[0],z[1]],u1=[Math.sign(e[0]-a[0]),Math.sign(e[1]-a[1])],u2=[Math.sign(z[0]-e[0]),Math.sign(z[1]-e[1])],r=.34,
   p1=[e[0]-u1[0]*r,e[1]-u1[1]*r],p2=[e[0]+u2[0]*r,e[1]+u2[1]*r],hb=[z[0]-u2[0]*hl,z[1]-u2[1]*hl],px=-u2[1]*hw,py=u2[0]*hw;
  return `<path d="M${a[0]} ${a[1]}L${p1[0]} ${p1[1]}Q${e[0]} ${e[1]} ${p2[0]} ${p2[1]}L${hb[0]} ${hb[1]}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><polygon stroke="none" points="${z[0]-u2[0]*.05},${z[1]-u2[1]*.05} ${hb[0]+px},${hb[1]+py} ${hb[0]-px},${hb[1]-py}"/>`}
 const L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,hx=z[0]-ux*hl,hy=z[1]-uy*hl,px=-uy*hw,py=ux*hw;
 return `<line x1="${a[0]}" y1="${a[1]}" x2="${hx}" y2="${hy}" stroke-width="${w}" stroke-linecap="round"/><polygon stroke="none" points="${z[0]-ux*.05},${z[1]-uy*.05} ${hx+px},${hy+py} ${hx-px},${hy-py}"/>`}
function drawMarks(){if(!UA)return;const L=ad?marks.concat([{f:ad.f,t:ad.t,b:ad.b,pv:1}]):marks;let h='';
 for(const m of L){const a=ctr(m.f),op=m.pv?.55:.85,col=MC[m.b];
  if(m.f===m.t){h+=`<circle cx="${a[0]}" cy="${a[1]}" r=".43" fill="none" stroke="${col}" stroke-width=".07" opacity="${op}"/>`;continue}
  const z=ctr(m.t);h+=`<g opacity="${op}" fill="${col}" stroke="${col}">${arrowSvg(a,z,.16,.34,.2)}</g>`}
 UA.innerHTML=h}
function toggleMark(f,t,b){const i=marks.findIndex(m=>m.f===f&&m.t===t);
 if(i>=0){if(marks[i].b===b)marks.splice(i,1);else marks[i].b=b}else marks.push({f,t,b})}
function clearMarks(){marks=[];ad=null;drawMarks()}
board.addEventListener('contextmenu',e=>e.preventDefault());
board.addEventListener('pointerdown',e=>{if(e.button!==2||menuOn)return;const f=sqAt(e);if(f<0)return;
 if(pre||psel>=0){pre=null;psel=-1;plg=[];renderHL()}
 ad={f,t:f,b:brushOf(e)};board.setPointerCapture(e.pointerId);drawMarks()});
board.addEventListener('pointermove',e=>{if(!ad)return;const t=sqAt(e);if(t>=0&&t!==ad.t){ad.t=t;drawMarks()}});
board.addEventListener('pointerup',e=>{if(!ad||e.button!==2)return;const a=ad;ad=null;toggleMark(a.f,a.t,a.b);drawMarks()});
board.addEventListener('pointercancel',()=>{if(ad){ad=null;drawMarks()}});
addEventListener('keydown',e=>{if(e.key!=='Escape'||!S||$('ov').classList.contains('on'))return;
 const had=marks.length>0;if(had)clearMarks();if(!cancelPre()&&!had)return});

/* ===== 13. PARTIDA, RELÓGIO E CONTROLES ===== */
function newGame(){gid++;pre=null;psel=-1;plg=[];marks=[];ad=null;if(rv){Eng.stop();rv=null;document.body.classList.remove('rv');$('an').hidden=true;$('ar').innerHTML=''}{const[a,b]=$('tc').value.split('+');tcSec=+a;inc=+b}S=fromFEN(START);hist=[];mv=[];st=[S];els=[];sel=-1;lg=[];last=null;over=false;pend=false;seen={};seen[key(S)]=1;clk={w:tcSec*1000,b:tcSec*1000};lowSec=-1;
 $('pcs').innerHTML='';S.b.forEach((p,q)=>p&&mkPiece(q,p));renderCo();renderHL();renderMoves();drawClk();setStatus('Vez das Brancas');
 board.classList.remove('start');void board.offsetWidth;board.classList.add('start');snd('game-start');updUI();if(!booting)setMenu(false);if(vs&&vs.color==='w')botTurn()}
setInterval(()=>{const n=Date.now(),dt=n-tick;tick=n;if(menuOn||over||rv||!tcSec||!hist.length)return;const k=S.turn;clk[k]-=dt;
 const sec=Math.ceil(clk[k]/1000);if(clk[k]<=10000&&clk[k]>0&&sec!==lowSec){lowSec=sec;if(sec===10&&(!vs||k!==vs.color))snd('tenseconds')}
 if(clk[k]<=0){clk[k]=0;finish(`Tempo esgotado — ${k==='w'?'Pretas':'Brancas'} vencem`,'win',k==='w'?'b':'w')}drawClk()},100);
$('bMv').onclick=()=>{cfg.moves=!cfg.moves;saveCfg();applyCfg()};$('bNew').onclick=newGame;$('tc').onchange=newGame;
$('bFlip').onclick=()=>{flip=!flip;els.forEach((e,q)=>e&&place(e,q));renderCo();renderHL();drawClk();if(rv)showPos(rv.i)};
$('bRes').onclick=()=>{if(over)return;const l=vs?(vs.color==='w'?'b':'w'):S.turn,w=l==='w'?'b':'w';finish(`${l==='w'?'Brancas':'Pretas'} desistiram — ${w==='w'?'Brancas':'Pretas'} vencem`,'win',w)};
$('bDraw').onclick=()=>{if(!over&&!vs)finish('Empate por acordo','draw')};
$('ov').addEventListener('pointerdown',e=>{if(e.target===$('ov')&&!pend)closeModal()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!pend)closeModal()});

/* ===== 14. TELAS: CONFIGURAÇÕES E SOBRE ===== */
$('bSet').onclick=()=>{const sw=(k,t)=>`<div class="row"><label for="${k}">${t}</label><input type="checkbox" id="${k}" data-k="${k}" ${cfg[k]?'checked':''}></div>`;
 const sl=(k,t)=>`<div class="row"><label for="${k}">${t}</label><input type="range" id="${k}" data-k="${k}" min="0" max="1" step=".05" value="${cfg[k]}"></div>`;
 const se=(k,t,o)=>`<div class="row"><label for="${k}">${t}</label><select id="${k}" data-k="${k}">${o.map(([v,n])=>`<option value="${v}" ${cfg[k]===v?'selected':''}>${n}</option>`).join('')}</select></div>`;
 modal(`<h2>Configurações</h2>${sw('sound','Sons')}${sl('master','Volume geral')}${sl('fx','Volume dos efeitos')}${se('ps','Conjunto de peças',Object.entries(PS).map(([k,v])=>[k,v.n+(avail[k]===false?' (arquivos ausentes)':'')]))}
 <div class="pv">${Object.entries(EV).map(([k,v])=>`<button data-pv="${k}">${v[0]}</button>`).join('')}</div>
 ${se('bt','Tema do tabuleiro',[['green','Verde e creme'],['wood','Madeira'],['blue','Azul'],['graphite','Grafite']])}
 <div class="row"><label for="bg">Cor de fundo</label><input type="color" id="bg" data-k="bg" value="${cfg.bg}"></div>
 ${sw('moves','Mostrar lista de lances')}${sw('anim','Animações')}${sw('coords','Coordenadas')}${sw('hints','Indicadores de jogadas legais')}${sw('curve','Setas curvadas para o cavalo')}
 <div class="ctl" style="margin-top:10px"><button class="pri" id="mOk">Concluir</button><button id="mRst">Restaurar padrão</button></div>`);
 $('md').querySelectorAll('[data-k]').forEach(i=>i.oninput=()=>{const k=i.dataset.k;cfg[k]=i.type==='checkbox'?i.checked:i.type==='range'?+i.value:i.value;saveCfg();applyCfg()});
 $('md').querySelectorAll('[data-pv]').forEach(b=>b.onclick=()=>{unlockAudio();snd(b.dataset.pv,true)});
 $('mOk').onclick=closeModal;$('mRst').onclick=()=>{cfg={...DEF};saveCfg();applyCfg();closeModal()}};
$('bAbout').onclick=()=>{modal(`<h2>Sobre</h2><p>Partida local para dois jogadores, ou contra o Stockfish com Elo ajustável, com análise pelo Stockfish 19 Lite (WebAssembly), licenciado sob GPL-3.0. Código-fonte: <a href=\"https://github.com/official-stockfish/Stockfish\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--acc)\">Stockfish</a> e <a href=\"https://github.com/nmrugg/stockfish.js\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--acc)\">Stockfish.js</a>; licença em engine/Copying.txt. Peças: Sashité (domínio público) e Chessnut (Apache 2.0, Alexis Luengas). Sons CC0 (SFX Kit, Wyzowl). Detalhes em sounds/CREDITS.txt.</p><div class="ctl"><button class="pri" id="mOk">Fechar</button></div>`);$('mOk').onclick=closeModal};

/* ===== 14b. ANÁLISE COM STOCKFISH (Fase 2) ===== */
const liveRated=false; // Fase 4: true durante partida ranqueada ao vivo => engine e análise bloqueadas
/*AN_START*/
const sqn=q=>'abcdefgh'[q&7]+(8-(q>>3)),uciOf=m=>sqn(m.f)+sqn(m.t)+(m.p||'');
function toFEN(s){let r='';for(let i=0;i<8;i++){let e=0;for(let j=0;j<8;j++){const p=s.b[i*8+j];if(!p)e++;else{if(e)r+=e;e=0;r+=p}}if(e)r+=e;if(i<7)r+='/'}
 return `${r} ${s.turn} ${s.c||'-'} ${s.ep>=0?sqn(s.ep):'-'} ${s.half} ${s.full}`}
// O Stockfish (.js + .wasm, mesmo nome) pode ficar em engine/ ou ao lado do index.html.
const ENG_URLS=['engine/stockfish-19-lite-single.js','stockfish-19-lite-single.js'];
const ENG_ERR='Não foi possível iniciar o Stockfish. Confira se stockfish-19-lite-single.js e stockfish-19-lite-single.wasm estão na pasta engine/ (ou ao lado do index.html) e abra o site por um servidor HTTP (ex.: python -m http.server), não clicando duas vezes no arquivo.';
const Eng={w:null,p:null,cur:null,h:null,seq:0,
 init(){return this.p||(this.p=new Promise((res,rej)=>{let i=0;
  const next=()=>{if(i>=ENG_URLS.length)return rej(new Error('worker'));let w;
   try{w=new Worker(ENG_URLS[i++])}catch(e){return next()}
   const t=setTimeout(()=>{try{w.terminate()}catch(e){}next()},25000);
   w.onerror=()=>{clearTimeout(t);try{w.terminate()}catch(e){}next()};
   w.onmessage=e=>{const l=String(e.data);if(l==='readyok'){clearTimeout(t);this.w=w;w.onerror=()=>{this.p=null};res()}else if(this.h)this.h(l)};
   w.postMessage('uci');w.postMessage('isready')};next()}).catch(e=>{this.p=null;throw e}))},
 async go(fen,depth,mpv,cb){const my=++this.seq;await this.init();if(this.cur){this.w.postMessage('stop');await this.cur.p}
  if(my!==this.seq)return null;
  let done;const job={lines:[],p:new Promise(r=>done=r)};this.cur=job;
  this.h=l=>{if(l.startsWith('info')&&l.includes(' pv ')){const sc=l.match(/score (cp|mate) (-?\d+)/);if(!sc)return;const mp=l.match(/ multipv (\d+)/),d=l.match(/ depth (\d+)/);
    job.lines[(mp?+mp[1]:1)-1]={d:+d[1],k:sc[1],v:+sc[2],pv:l.split(' pv ')[1].trim().split(' ')};if(cb)cb(job.lines)}
   else if(l.startsWith('bestmove')){if(this.cur===job)this.cur=null;done(job.lines)}};
  this.w.postMessage('setoption name MultiPV value '+mpv);this.w.postMessage('position fen '+fen);this.w.postMessage('go '+(typeof depth==='number'?'depth '+depth:depth));
  return job.p},
 stop(){this.seq++;if(this.cur)this.w.postMessage('stop')}};
const val=(l,sg)=>sg*(l.k==='cp'?l.v:(l.v>0?10000-l.v:-10000-l.v));
const wp=w=>Math.abs(w)>=9000?(w>0?100:0):50+50*(2/(1+Math.exp(-0.00368208*Math.max(-1500,Math.min(1500,w))))-1);
const fmtEv=w=>Math.abs(w)>=9000?(w>0?'':'-')+'#'+(10000-Math.abs(w)):(w>0?'+':'')+(w/100).toFixed(2);
async function evalPos(s,depth){if(!legal(s).length){const c=inCheck(s);return{w:c?(s.turn==='w'?-10000:10000):0,best:null}}
 const r=await Eng.go(toFEN(s),depth,1);if(!r||!r[0])return null;return{w:val(r[0],s.turn==='w'?1:-1),best:r[0].pv[0]}}
const CL=[['Melhor','<svg class="i"><use href="#i-star"/></svg>','#8cc063'],['Excelente','!','#6fb3a0'],['Bom','<svg class="i"><use href="#i-check"/></svg>','#9fb2a6'],['Imprecisão','?!','#f2c94c'],['Erro','?','#f2994a'],['Gafe','??','#eb5757']];
function clsIdx(isBest,a,b,white){const pa=wp(a),pb=wp(b),loss=white?pa-pb:pb-pa;return isBest||loss<=.5?0:loss<2?1:loss<5?2:loss<10?3:loss<20?4:5}
function pvSan(s,pv){let c=s,o=[];for(const u of pv.slice(0,8)){const m=legal(c).find(x=>uciOf(x)===u);if(!m)break;const san=sanOf(c,m,legal(c));
 if(c.turn==='w')o.push(c.full+'.');else if(!o.length)o.push(c.full+'…');o.push(san);c=apply(c,m)}return o.join(' ')}
/*AN_END*/
function drawPieces(X){$('pcs').innerHTML='';els=[];X.b.forEach((p,q)=>p&&mkPiece(q,p))}
function updateBar(w){if(w==null)w=rv&&rv.ev[rv.i];$('eb').classList.toggle('fl',flip);const t=$('ebt');
 if(w==null){$('ebw').style.height='50%';t.textContent='';return}
 $('ebw').style.height=wp(w)+'%';t.textContent=fmtEv(w).replace('+','');t.className=w>=0?'lo':'hi'}
function drawArrow(u){const a=$('ar');if(!u){a.innerHTML='';return}
 const q=x=>{const{r,c}=disp((8-+x[1])*8+'abcdefgh'.indexOf(x[0]));return[c+.5,r+.5]};
 const A=q(u.slice(0,2)),Z=q(u.slice(2,4));
 a.innerHTML=`<g fill="#8cc063" stroke="#8cc063" opacity=".8">${arrowSvg(A,Z,.15,.3,.2)}</g>`}
function showLines(s,L){const sg=s.turn==='w'?1:-1;$('aLines').innerHTML=L.filter(Boolean).map(l=>`<div><b>${fmtEv(val(l,sg))}</b> <small>prof. ${l.d}</small> ${pvSan(s,l.pv)}</div>`).join('');
 if(L[0]){updateBar(val(L[0],sg));drawArrow(L[0].pv[0])}}
async function liveAnalyze(){if(liveRated||!rv)return;const tok=rv,i=rv.i,s=st[i];if(!legal(s).length){drawArrow(null);return}
 const r=await Eng.go(toFEN(s),18,3,L=>{if(rv===tok&&tok.i===i)showLines(s,L)});if(rv===tok&&tok.i===i&&r)showLines(s,r)}
function showPos(i){marks=[];rv.i=Math.max(0,Math.min(mv.length,i));const X=st[rv.i];sel=-1;lg=[];last=rv.i?{f:mv[rv.i-1].f,t:mv[rv.i-1].t}:null;
 drawPieces(X);renderHL();renderMoves();updateBar();drawArrow(null);$('aLines').innerHTML='';if(rv.done)liveAnalyze();else Eng.stop()}
function summary(){const c={w:Array(6).fill(0),b:Array(6).fill(0)};for(let i=1;i<=mv.length;i++)if(rv.cls[i]!=null)c[st[i-1].turn][rv.cls[i]]++;
 const f=k=>CL.map((x,j)=>`<span style="color:${x[2]}" title="${x[0]}">${x[1]} ${c[k][j]}</span>`).join(' · ');
 $('aSum').innerHTML=`<div>Brancas: ${f('w')}</div><div>Pretas: ${f('b')}</div>`}
async function startReview(){if(liveRated||rv||(vs&&!over))return;if(!mv.length){setStatus('Jogue ao menos um lance para analisar.');return}
 const tok=rv={i:mv.length,ev:[],best:[],cls:[],done:false};document.body.classList.add('rv');$('an').hidden=false;$('aSum').innerHTML='';showPos(tok.i);
 $('aProg').textContent='Carregando o Stockfish…';
 try{await Eng.init()}catch(e){$('aProg').textContent=ENG_ERR;return}
 for(let i=0;i<st.length;i++){if(rv!==tok)return;$('aProg').textContent=`Analisando posição ${i}/${mv.length}…`;const r=await evalPos(st[i],12);if(rv!==tok||!r)return;
  tok.ev[i]=r.w;tok.best[i]=r.best;if(i>0)tok.cls[i]=clsIdx(uciOf(mv[i-1])===tok.best[i-1],tok.ev[i-1],r.w,st[i-1].turn==='w');if(i===tok.i)updateBar();renderMoves()}
 tok.done=true;$('aProg').textContent='Análise concluída (Stockfish 19 Lite, profundidade 12 por lance).';summary();liveAnalyze()}
function exitReview(){Eng.stop();rv=null;document.body.classList.remove('rv');$('an').hidden=true;drawArrow(null);last=mv.length?{f:mv[mv.length-1].f,t:mv[mv.length-1].t}:null;drawPieces(S);renderHL();renderMoves()}
$('bAn').disabled=liveRated;$('bAn').onclick=startReview;$('aX').onclick=exitReview;
$('aF').onclick=()=>rv&&showPos(0);$('aP').onclick=()=>rv&&showPos(rv.i-1);$('aN').onclick=()=>rv&&showPos(rv.i+1);$('aL').onclick=()=>rv&&showPos(mv.length);
$('moves').onclick=e=>{const li=e.target.closest('li[data-i]');if(rv&&li)showPos(+li.dataset.i)};
addEventListener('keydown',e=>{if(!rv||$('ov').classList.contains('on'))return;if(e.key==='ArrowLeft')showPos(rv.i-1);else if(e.key==='ArrowRight')showPos(rv.i+1)});

/* ===== 14c. JOGAR CONTRA O STOCKFISH (Fase 2b) ===== */
const ELO_MIN=1320,ELO_MAX=3190; // faixa calibrada do UCI_Elo da engine; abaixo disso, método próprio aproximado
/*BOT_START*/
const Bot=Object.assign({},Eng,{w:null,p:null,cur:null,h:null,seq:0}); // worker separado da análise: opções de força não vazam para ela
async function botPick(s,elo,color,clkMs){const L=legal(s);if(L.length===1)return L[0];await Bot.init();const send=c=>Bot.w.postMessage(c);
 if(elo>=ELO_MIN){send('setoption name UCI_LimitStrength value true');send('setoption name UCI_Elo value '+Math.min(elo,ELO_MAX));
  let mt=Math.max(150,Math.min(1500,200+elo*.4));if(clkMs!=null)mt=Math.min(mt,Math.max(80,clkMs/40));
  const r=await Bot.go(toFEN(s),'movetime '+Math.round(mt),1);return r&&r[0]?L.find(m=>uciOf(m)===r[0].pv[0])||null:null}
 if(Math.random()<(ELO_MIN-elo)/ELO_MIN*.75)return L[Math.random()*L.length|0];
 send('setoption name UCI_LimitStrength value false');
 const r=await Bot.go(toFEN(s),'depth 3',6),ls=(r||[]).filter(Boolean);if(!ls.length)return null;
 const v=ls.map(l=>Math.max(-3000,Math.min(3000,val(l,1)))),T=60+(ELO_MIN-elo)*.9,w=v.map(x=>Math.exp((x-v[0])/T));
 let u=Math.random()*w.reduce((a,b)=>a+b,0),k=0;while(k<w.length-1&&(u-=w[k])>0)k++;
 return L.find(m=>uciOf(m)===ls[k].pv[0])||null}
/*BOT_END*/
async function botTurn(){const my=gid;if(!vs||over||rv||S.turn!==vs.color)return;setStatus('Stockfish está pensando…');const t0=Date.now();let m=null;
 try{m=await botPick(S,vs.elo,vs.color,tcSec?clk[vs.color]:null)}catch(e){setStatus(ENG_ERR);return}
 const wait=500-(Date.now()-t0);if(wait>0)await new Promise(r=>setTimeout(r,wait));
 if(my!==gid||over||!vs||S.turn!==vs.color||pend||!m)return;doMove(m)}
function updUI(){$('bAn').disabled=liveRated||!!(vs&&!over);$('bAn').title=vs&&!over?'A análise fica disponível quando a partida terminar':'';$('bDraw').disabled=!!vs;$('bDraw').title=vs?'O Stockfish ainda não aceita empate por acordo':''}
$('bBot').onclick=()=>{const e0=vs?vs.elo:1500;
 modal(`<h2>Jogar contra o Stockfish</h2>
 <div class="row"><label for="bEn">Elo</label><input id="bEn" type="number" min="100" max="3200" step="1" value="${e0}" style="width:90px;background:var(--bg);color:inherit;border:1px solid var(--line);border-radius:8px;padding:6px"></div>
 <input id="bEr" type="range" min="100" max="3200" step="10" value="${e0}" style="width:100%" aria-label="Elo">
 <p id="bNote" style="color:var(--mut);font-size:13px;margin:6px 0"></p>
 <div class="row"><label for="bC">Você joga de</label><select id="bC"><option value="w">Brancas</option><option value="b">Pretas</option><option value="r">Aleatório</option></select></div>
 <p style="color:var(--mut);font-size:13px;margin:6px 0">Usa o controle de tempo selecionado ao lado. Durante a partida a análise do Stockfish fica bloqueada.</p>
 <div class="ctl"><button class="pri" id="bGo">Jogar</button><button id="bPP">Jogar a dois</button></div>`);
 const n=$('bEn'),r=$('bEr'),note=$('bNote'),clamp=v=>Math.max(100,Math.min(3200,Math.round(+v)||1500));
 const upd=()=>{const e=clamp(n.value);note.textContent=e>=ELO_MIN?'Elo calibrado pelo próprio Stockfish (opção UCI_Elo, referência CCRL em controle longo). A força real varia com o tempo de reflexão e não equivale a um Elo Chess.com ou Lichess.':'Abaixo de '+ELO_MIN+' o Stockfish não tem calibração. Uso um método próprio (erros aleatórios ponderados), então o Elo é apenas uma estimativa.'};
 n.oninput=()=>{r.value=clamp(n.value);upd()};r.oninput=()=>{n.value=r.value;upd()};upd();
 $('bGo').onclick=()=>{const e=clamp(n.value);let c=$('bC').value;if(c==='r')c=Math.random()<.5?'w':'b';closeModal();vs={elo:e,color:c==='w'?'b':'w'};flip=c==='b';newGame()};
 $('bPP').onclick=()=>{closeModal();vs=null;flip=false;newGame()}};

/* ===== 14d. MENU INICIAL ===== */
function setMenu(on){menuOn=on;$('menu').hidden=!on;$('gv').hidden=on}
$('cBots').onclick=()=>$('bBot').onclick();
$('cFriend').onclick=()=>{vs=null;flip=false;newGame()};
$('bMenu').onclick=()=>{if(!over&&hist.length&&!confirm('Sair da partida atual?'))return;
 vs=null;flip=false;booting=true;newGame();booting=false;setMenu(true)};

/* ===== 14e. CONTA, PERFIL E CLASSIFICAÇÃO (Fase 3; js/cloud.js) ===== */
let appReady=false,syncedUid=null,cfgT=0;
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CAT_N={bullet:'Bullet',blitz:'Blitz',rapid:'Rápida',classical:'Clássica',unlimited:'Sem relógio'};
const COUNTRIES=[['','Não informado'],['BR','Brasil'],['PT','Portugal'],['AR','Argentina'],['CL','Chile'],['CO','Colômbia'],['MX','México'],['UY','Uruguai'],['PY','Paraguai'],['US','Estados Unidos'],['CA','Canadá'],['ES','Espanha'],['FR','França'],['DE','Alemanha'],['IT','Itália'],['GB','Reino Unido'],['NL','Países Baixos'],['PL','Polônia'],['UA','Ucrânia'],['RU','Rússia'],['IN','Índia'],['CN','China'],['JP','Japão']];
const cOpts=sel=>COUNTRIES.map(([v,n])=>`<option value="${v}"${v===sel?' selected':''}>${n}</option>`).join('');
const cl=()=>window.Cloud||null;
function syncAccount(){const C=cl();if(!appReady||!C||!C.ready)return;
 const b=$('bAcct');b.textContent=C.user&&C.profile?C.profile.username:'Entrar';b.title=C.configured?'':'Firebase não configurado';
 if(C.user&&C.profile){if(syncedUid!==C.user.uid){syncedUid=C.user.uid;
   if(C.profile.settings){Object.assign(cfg,C.profile.settings);try{localStorage.setItem('xadrez.cfg',JSON.stringify(cfg))}catch(e){}applyCfg()}
   else C.saveSettings(cfg).catch(()=>{})}} // conta nova: sobe as configurações atuais
 else syncedUid=null}
function cloudSaveCfg(){const C=cl();if(!C||!C.user||!C.profile)return;clearTimeout(cfgT);cfgT=setTimeout(()=>C.saveSettings(cfg).catch(()=>{}),800)}
function recordGame(text,kind,winner){const C=cl();if(!C||!C.user||!C.profile||hist.length<1)return;
 const rec={mode:vs?'bot':'local',category:C.categoryOf(tcSec,inc),tc:`${tcSec}+${inc}`,result:winner?(winner==='w'?'1-0':'0-1'):'1/2-1/2',reason:text,moves:hist.slice()};
 if(vs){rec.color=vs.color==='w'?'b':'w';rec.botElo=Math.round(vs.elo)}
 C.saveGame(rec).catch(e=>console.warn('Histórico não salvo:',e.message))}
function showAccount(){const C=cl();
 if(!C||!C.ready){modal('<h2>Conta</h2><p>O serviço de contas não carregou. Abra o site por um servidor (http://localhost) e verifique a conexão.</p><div class="ctl"><button class="pri" id="mOk">Fechar</button></div>');$('mOk').onclick=closeModal;return}
 if(!C.configured){modal('<h2>Conta</h2><p>Firebase não configurado. Cole o <code>firebaseConfig</code> do seu projeto em <code>js/firebase-config.js</code> e recarregue a página.</p><div class="ctl"><button class="pri" id="mOk">Fechar</button></div>');$('mOk').onclick=closeModal;return}
 if(C.user&&!C.profile){modal(`<h2>Perfil não encontrado</h2><p>Você está autenticado, mas o perfil não foi criado (provavelmente as regras do Firestore ainda não foram publicadas). Veja o LEIA-ME-FIREBASE.md.</p><div class="ctl"><button id="mOut">Sair</button><button class="pri" id="mOk">Fechar</button></div>`);$('mOk').onclick=closeModal;$('mOut').onclick=()=>{C.logout();closeModal()};return}
 if(C.user)return showProfile();
 let mode='in';const draw=err=>{modal(`<h2>${mode==='in'?'Entrar':'Criar conta'}</h2>
  <div class="tabs"><button class="${mode==='in'?'on':''}" data-m="in">Entrar</button><button class="${mode==='up'?'on':''}" data-m="up">Criar conta</button></div>
  <form id="fAcc" class="fm" autocomplete="on">
   ${mode==='up'?'<label>Nome de jogador<input id="fU" required minlength="3" maxlength="20" pattern="[A-Za-z0-9_]{3,20}" autocomplete="username" placeholder="3 a 20 letras, números ou _"></label>':''}
   <label>E-mail<input id="fE" type="email" required autocomplete="email"></label>
   <label>Senha<input id="fP" type="password" required minlength="6" autocomplete="${mode==='in'?'current-password':'new-password'}"></label>
   ${mode==='up'?`<label>País (para o ranking nacional)<select id="fC">${cOpts('BR')}</select></label>`:''}
   <div class="er" id="fErr" role="alert">${err?esc(err):''}</div>
   <div class="ctl"><button class="pri" id="fGo" type="submit">${mode==='in'?'Entrar':'Criar conta'}</button><button type="button" id="fX">Cancelar</button></div>
   ${mode==='in'?'<button type="button" id="fR" class="lnk">Esqueci minha senha</button>':''}
  </form>`);
  $('md').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;draw()});$('fX').onclick=closeModal;
  const show=t=>{$('fErr').textContent=t};
  if($('fR'))$('fR').onclick=async()=>{const e=$('fE').value.trim();if(!e)return show('Digite seu e-mail acima.');
   try{await C.reset(e);show('Se o e-mail existir, enviamos um link para redefinir a senha.')}catch(x){show(C.errorMessage(x))}};
  $('fAcc').onsubmit=async ev=>{ev.preventDefault();$('fGo').disabled=true;show('');
   try{if(mode==='in')await C.signIn($('fE').value.trim(),$('fP').value);
    else await C.signUp({email:$('fE').value.trim(),password:$('fP').value,username:$('fU').value.trim(),country:$('fC').value});
    closeModal()}catch(x){$('fGo').disabled=false;show(C.errorMessage(x))}}};
 draw()}
async function showProfile(){const C=cl();if(!C||!C.user||!C.profile)return showAccount();const P=C.profile;
 modal(`<div class="ph2"><span class="avl">${esc(P.username.slice(0,1).toUpperCase())}</span><div><h2>${esc(P.username)}</h2><p class="mut" style="margin:0">${esc(C.user.email||'')}</p></div></div>
  <div class="row"><label for="pC">País</label><select id="pC">${cOpts(P.country||'')}</select></div>
  <h3>Ratings (Glicko-2)</h3><div id="pR" class="ld">Carregando…</div>
  <h3>Estatísticas de treino</h3><div id="pS" class="ld">Carregando…</div>
  <h3>Partidas recentes</h3><div id="pH" class="ld">Carregando…</div>
  <div class="ctl"><button id="mOut">Sair da conta</button><button class="pri" id="mOk">Fechar</button></div>`);
 $('mOk').onclick=closeModal;$('mOut').onclick=()=>{C.logout();closeModal()};
 $('pC').onchange=()=>C.saveCountry($('pC').value).then(()=>toast('País atualizado.')).catch(e=>toast(C.errorMessage(e),'err'));
 const put=(id,h,txt)=>{const e=$(id);if(!e)return false;e.className='';if(txt)e.textContent=h;else e.innerHTML=h;return true};
 try{const R=await C.ratings();
  if(!put('pR',`<div class="tiles">${C.CATS.map(k=>{const x=R[k];return`<div class="tile"><small>${CAT_N[k]}</small><b>${Math.round(x.r)}</b> <span class="mut">± ${Math.round(x.rd)}</span><small>${x.n} ranq.</small></div>`}).join('')}</div><small class="mut" style="display:block;margin-top:8px">Só o servidor altera ratings. Partidas ranqueadas dependem do multijogador (Fase 4); até lá, tudo está em 1500 (provisório).</small>`))return}
 catch(e){put('pR',C.errorMessage(e),1)}
 try{const H=await C.history(100);
  const mine=g=>g.mode==='local'?null:(g.result==='1/2-1/2'?'E':((g.result==='1-0')===(g.color==='w')?'V':'D'));
  const c={V:0,E:0,D:0};H.forEach(g=>{const m=mine(g);if(m)c[m]++});
  if(!put('pS',`<div>${H.length} partidas salvas · contra o Stockfish: <b style="color:var(--ok)">${c.V}V</b> · ${c.E}E · <b style="color:var(--bad)">${c.D}D</b></div><small class="mut">Partidas de treino não valem ranking. Baseado nas últimas 100.</small>`))return;
  put('pH',H.length?`<table class="tbl">${H.slice(0,15).map(g=>{const m=mine(g);return`<tr><td>${g.createdAt?g.createdAt.toLocaleDateString('pt-BR'):''}</td><td>${g.mode==='bot'?(g.fake||'Stockfish')+' ('+(g.botElo||'')+')':'Dois jogadores'}</td><td>${CAT_N[g.category]||''}</td><td><span class="chip ${m||'N'}">${m||g.result}</span></td><td>${Math.ceil(g.plies/2)} lances</td></tr>`}).join('')}</table>`:'<div class="empty">Nenhuma partida salva ainda. Jogue logado para registrar o histórico.</div>')}
 catch(e){put('pS',C.errorMessage(e),1);put('pH','',1)}}
async function showRank(){const C=cl();
 if(!C||!C.configured){modal('<h2>Classificação</h2><div class="empty">Disponível depois que o Firebase estiver configurado.</div><div class="ctl"><button class="pri" id="mOk">Fechar</button></div>');$('mOk').onclick=closeModal;return}
 const myC=C.profile&&C.profile.country||'';
 modal(`<h2>Classificação</h2><div class="ctl" style="padding:0 0 10px"><select id="rK">${C.CATS.map(k=>`<option value="${k}">${CAT_N[k]}</option>`).join('')}</select><select id="rS"><option value="">Global</option>${myC?`<option value="${myC}">Meu país (${myC})</option>`:''}</select></div><div id="rB" class="ld">Carregando…</div><div class="ctl"><button class="pri" id="mOk">Fechar</button></div>`);
 $('mOk').onclick=closeModal;let season=null;
 const load=async()=>{const B=$('rB');if(!B)return;B.className='ld';B.textContent='Carregando…';
  const done=(h,txt)=>{const b=$('rB');if(!b)return;b.className='';if(txt)b.textContent=h;else b.innerHTML=h};
  try{if(!season)season=await C.activeSeason();
   if(!season){done('<div class="empty">Nenhuma temporada ativa ainda. As temporadas e as classificações são criadas pelo servidor.</div>');return}
   const L=await C.leaderboard({season:season.id,category:$('rK').value,country:$('rS').value});
   done((season.name?`<small class="mut">Temporada: ${esc(season.name)}</small>`:'')+(L.length?`<table class="tbl">${L.map((x,i)=>`<tr class="${i<3?'r'+(i+1):''}"><td><span class="rk">${i+1}</span></td><td>${esc(x.username)} <small class="mut">${esc(x.country||'')}</small></td><td><b>${Math.round(x.rating)}</b></td><td>${x.games} p.</td></tr>`).join('')}</table>`:'<div class="empty">Ninguém classificado ainda. A tabela só é preenchida pelo servidor após partidas ranqueadas.</div>'))}
  catch(e){done(/index/i.test(e.message)?'Falta publicar os índices do Firestore (firestore.indexes.json).':C.errorMessage(e),1)}};
 $('rK').onchange=load;$('rS').onchange=load;load()}
/* ===== 14f. PORTA DE LOGIN (REQUIRE_LOGIN=false libera o site sem login) ===== */
const REQUIRE_LOGIN=true;
let gateKey='',gateMode='in',gateFail=false,gateEmail='';
function syncGate(){const g=$('gate');if(!g)return;const C=cl(),ok=!REQUIRE_LOGIN||!!(C&&C.ready&&C.user);
 g.hidden=ok;$('side').inert=!ok;document.querySelector('main').inert=!ok;
 if(ok){gateKey='';return}
 if(C&&C.ready)gateFail=false;if(!ok&&$('ov').classList.contains('on'))closeModal();
 const k=gateFail?'fail':!C||!C.ready?'load':!C.configured?'cfg':'form:'+gateMode;
 if(k===gateKey)return;gateKey=k;renderGate(k,C)}
function renderGate(k,C){const b=$('gBox'),head='<div class="gbrand"><span class="logo"><svg class="i"><use href="#i-pawn"/></svg></span><span class="wm">ProjectChess</span></div>';
 if(k==='load'){b.innerHTML=head+'<h1 id="gT">Carregando…</h1><div class="ld" style="justify-content:center">Conectando ao serviço de contas</div>';return}
 if(k==='fail'){b.innerHTML=head+'<h1 id="gT">Sem conexão com as contas</h1><p class="sub">O serviço de contas não carregou. Abra o site por um servidor (http://localhost), confira a internet e o arquivo js/cloud.js.</p><button class="pri" id="gRetry">Tentar de novo</button>';$('gRetry').onclick=()=>location.reload();return}
 if(k==='cfg'){b.innerHTML=head+'<h1 id="gT">Login indisponível</h1><p class="sub">Firebase não configurado. Cole o <code>firebaseConfig</code> do seu projeto em <code>js/firebase-config.js</code> e recarregue a página.</p>';return}
 const up=gateMode==='up';
 b.innerHTML=head+`<h1 id="gT">${up?'Criar conta':'Entrar'}</h1><p class="sub">${up?'Crie sua conta para começar a jogar.':'Faça login para jogar.'}</p>
  <div class="tabs"><button type="button" class="${up?'':'on'}" data-gm="in">Entrar</button><button type="button" class="${up?'on':''}" data-gm="up">Criar conta</button></div>
  <form id="gF" class="fm" autocomplete="on">
   ${up?'<label>Nome de jogador<input id="gU" required minlength="3" maxlength="20" pattern="[A-Za-z0-9_]{3,20}" autocomplete="username" placeholder="3 a 20 letras, números ou _"></label>':''}
   <label>E-mail<input id="gE" type="email" required autocomplete="email" value="${esc(gateEmail)}"></label>
   <label>Senha<input id="gP" type="password" required minlength="6" autocomplete="${up?'new-password':'current-password'}"></label>
   ${up?`<label>País (para o ranking nacional)<select id="gC">${cOpts('BR')}</select></label>`:''}
   <div class="er" id="gErr" role="alert"></div>
   <button class="pri" id="gGo" type="submit">${up?'Criar conta':'Entrar'}</button>
   ${up?'':'<button type="button" id="gR" class="lnk">Esqueci minha senha</button>'}
  </form>`;
 b.querySelectorAll('[data-gm]').forEach(x=>x.onclick=()=>{gateEmail=$('gE').value;gateMode=x.dataset.gm;gateKey='';syncGate()});
 const show=t=>{$('gErr').textContent=t};
 if($('gR'))$('gR').onclick=async()=>{const e=$('gE').value.trim();if(!e)return show('Digite seu e-mail acima.');try{await C.reset(e);show('Se o e-mail existir, enviamos um link para redefinir a senha.')}catch(x){show(C.errorMessage(x))}};
 $('gF').onsubmit=async ev=>{ev.preventDefault();$('gGo').disabled=true;show('');gateEmail=$('gE').value.trim();
  try{if(!up)await C.signIn(gateEmail,$('gP').value);else await C.signUp({email:gateEmail,password:$('gP').value,username:$('gU').value.trim(),country:$('gC').value});
   syncGate();syncAccount()}catch(x){$('gGo').disabled=false;show(C.errorMessage(x))}};
 const f=$(up?'gU':'gE');if(f)f.focus()}
syncGate();
setTimeout(()=>{const C=cl();if(!C||!C.ready){gateFail=true;syncGate()}},15000);

$('bPlay').onclick=()=>{if(!menuOn)$('bMenu').onclick()};
$('bAnN').onclick=()=>{if(menuOn){modal('<h2>Análise</h2><p>Jogue uma partida, ou ao menos alguns lances, e toque em Analisar para o Stockfish revisar cada posição.</p><div class="ctl"><button class="pri" id="mOk">Entendi</button></div>');$('mOk').onclick=closeModal}else if($('bAn').disabled)toast('A análise fica disponível quando a partida contra o Stockfish terminar.');else startReview()};
$('bAcct').onclick=showAccount;$('bProf').onclick=showAccount;$('bHist').onclick=showProfile;$('bRank').onclick=showRank;

/* ===== 15. INICIALIZAÇÃO ===== */
// Verifica cada conjunto separadamente (12 arquivos). Se o preferido estiver incompleto, usa o outro completo, sem misturar.
const chk=set=>Promise.all('KQRBNPkqrbnp'.split('').map(p=>new Promise(r=>{const i=new Image();i.onload=()=>r(true);i.onerror=()=>r(false);i.src=PS[set].url(p)}))).then(a=>a.every(Boolean));
Promise.all(Object.keys(PS).map(k=>chk(k).then(ok=>avail[k]=ok))).then(()=>{
 applyCfg();newGame();booting=false;setMenu(true);appReady=true;syncAccount();
 const want=PS[cfg.ps]?cfg.ps:'sashite';
 if(avail[want]===false){const ok=Object.keys(PS).some(k=>avail[k]);
  modal(ok?`<h2>Peças ${PS[want].n.replace(' (padrão)','')} não encontradas</h2><p>Usando o conjunto ${PS[curSet()].n.replace(' (padrão)','')}. Para ter as peças Sashité, rode <code>baixar-pecas.bat</code> (Windows) ou <code>sh baixar-pecas.sh</code> nesta pasta e recarregue a página.</p><div class="ctl"><button class="pri" id="mOk">Entendi</button></div>`
  :`<h2>Peças não encontradas</h2><p>Coloque as peças em <code>pieces/</code> (veja baixar-pecas.bat / baixar-pecas.sh) e recarregue.</p><div class="ctl"><button class="pri" id="mOk">Entendi</button></div>`);$('mOk').onclick=closeModal}});
</script>
<script>
/* ===== EXTRAS: modos, Elo local, histórico, dicas ===== */
let rk=false,help=false,replay=false;
const uid=()=>cl()&&Cloud.user?Cloud.user.uid:'anon';
const load=()=>{try{return JSON.parse(localStorage.getItem('pc.'+uid()))||{h:[],r:{}}}catch(e){return{h:[],r:{}}}};
const store=d=>{try{localStorage.setItem('pc.'+uid(),JSON.stringify(d))}catch(e){toast('O navegador não deixou salvar o histórico.','err')}};
const catOf=(b,i)=>!b?'unlimited':b+40*i<180?'bullet':b+40*i<600?'blitz':b+40*i<1800?'rapid':'classical';
const rating=(d,c)=>d.r[c]??400;
recordGame=function(text,kind,winner){if(replay||!hist.length)return;
 const d=load(),cat=catOf(tcSec,inc),color=vs?(vs.color==='w'?'b':'w'):null;
 const rec={mode:vs?'bot':'local',category:cat,tc:tcSec+'+'+inc,result:winner?(winner==='w'?'1-0':'0-1'):'1/2-1/2',reason:text,moves:hist.slice()};
 if(vs){rec.color=color;rec.botElo=Math.round(vs.elo)}
 const loc={...rec,at:Date.now()};
 if(vs&&(dev||rk&&!help)){const me=rating(d,cat),sc=winner?(winner===color?1:0):.5;
  const nv=Math.max(100,Math.round(me+32*(sc-1/(1+10**((vs.elo-me)/400)))*(dev&&sc>1/(1+10**((vs.elo-me)/400))?dev:1)));d.r[cat]=nv;loc.delta=nv-me;
  setTimeout(()=>toast(`Elo ${CAT_N[cat]}: ${me} → ${nv}`),1200)}
 d.h.unshift(loc);d.h=d.h.slice(0,100);store(d);
 const C=cl();if(C&&C.user&&C.profile)C.saveGame(rec).catch(e=>toast('Salvo só neste navegador. Erro na nuvem: '+e.message,'err'))};
const fin0=finish;finish=function(t,k,w){if(replay){over=true;return}fin0(t,k,w)};
function open_(d){closeModal();const snd0=cfg.sound;cfg.sound=false;replay=true;vs=null;rk=false;$('tc').disabled=false;$('tc').value='0+0';newGame();
 for(const n of d.moves){const L=legal(S),m=L.find(x=>sanOf(S,x,L)===n.replace(/[+#]$/,''));if(!m)break;doMove(m)}
 over=true;replay=false;cfg.sound=snd0;updUI();startReview()}
showProfile=function(){const d=load(),C=cl(),name=C&&C.profile?C.profile.username:'Convidado';
 modal(`<h2>${esc(name)}</h2><h3>Meu Elo (competitiva)</h3><p>${['bullet','blitz','rapid','classical'].map(c=>`${CAT_N[c]}: <b>${rating(d,c)}</b>`).join('<br>')}</p>
 <h3>Histórico (toque para analisar)</h3>${d.h.length?d.h.map((g,i)=>`<button class="lnk" data-g="${i}">${new Date(g.at).toLocaleDateString('pt-BR')}, ${g.mode==='bot'?'Stockfish '+g.botElo:'dois jogadores'}, ${g.result}${g.delta!=null?` (${g.delta>0?'+':''}${g.delta})`:''}</button>`).join('<br>'):'<p>Nenhuma partida salva ainda. Termine uma partida para ela aparecer aqui.</p>'}
 <div class="ctl"><button class="pri" id="mOk">Fechar</button>${C&&C.user?'<button id="mOut">Sair da conta</button>':''}</div>`);
 $('mOk').onclick=closeModal;if($('mOut'))$('mOut').onclick=()=>{C.logout();closeModal()};
 $('md').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>open_(d.h[b.dataset.g]))};
function mode(ranked){const d=load();let tc='600+0';
 const T={Bullet:['60+0','60+1','120+1'],Blitz:['180+0','180+2','300+0','300+3'],'Rápida':['600+0','600+1','900+10','1800+0']};
 const lb=v=>{const[a,b]=v.split('+');return a/60+(+b?' | '+b:' min')};
 modal(`<h2>${ranked?'Competitiva':'Sem classificação'}</h2>${Object.entries(T).map(([n,l])=>`<h3>${n}</h3><div class="tg">${l.map(v=>`<button data-t="${v}" class="${v===tc?'on':''}">${lb(v)}</button>`).join('')}</div>`).join('')}
 <div class="row"><label for="mE">Elo do Stockfish (100 a 3200)</label><input id="mE" type="number" min="100" max="3200" value="${rating(d,'rapid')}"></div>
 <div class="ctl"><button class="pri" id="mGo">Jogar</button><button id="mOk">Fechar</button></div>`);
 const sug=()=>{const[a,b]=tc.split('+');$('mE').value=rating(d,catOf(+a,+b))};
 $('md').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tc=b.dataset.t;$('md').querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));sug()});
 $('mOk').onclick=closeModal;
 $('mGo').onclick=()=>{const e=Math.max(100,Math.min(3200,Math.round(+$('mE').value)||400)),c=Math.random()<.5?'w':'b',t=$('tc');
  if(![...t.options].some(o=>o.value===tc))t.add(new Option(lb(tc),tc));t.value=tc;t.disabled=ranked;rk=ranked;closeModal();vs={elo:e,color:c==='w'?'b':'w'};flip=c==='b';newGame()}}
document.addEventListener('click',e=>{if(e.target.closest('#bGo,#bPP,#cFriend,#bMenu')){rk=false;$('tc').disabled=false}},true);
function sub(id,items){const p=$(id),box=document.createElement('div');box.className='sub';
 items.forEach(([n,f])=>{const b=document.createElement('button');b.textContent=n;b.onclick=f;box.appendChild(b)});p.after(box);p.addEventListener('click',()=>box.classList.toggle('open'))}
sub('bPlay',[['Sem classificação',()=>mode(false)],['Competitiva',()=>mode(true)],['Ranking',()=>showRank()],['Contra o Stockfish (livre)',()=>$('bBot').click()],['Com um amigo',()=>$('cFriend').click()]]);
sub('bProf',[['Meu perfil',()=>showProfile()],['Histórico',()=>showProfile()]]);
sub('bAnN',[['Partidas salvas',()=>showProfile()]]);
document.querySelector('#bPlay+.sub').classList.add('open');$('bProf').onclick=null;
$('bHist').onclick=()=>showProfile();
const xb=document.createElement('div');xb.id='xb';xb.innerHTML='<button id="bHint" class="pri">Dica</button><input id="code" placeholder="Códigos" aria-label="Códigos" autocomplete="off">';$('status').before(xb);
const ghost=()=>$('code').value.trim().toLowerCase()==='fantasma',cheat=()=>ghost()||$('code').value.trim().toLowerCase()==='immortal';
const okc=()=>!vs||!vs.online||!!(window.codesOk&&codesOk()); // códigos: bot, mesmo aparelho e amigos online
async function hint(auto){if(over||rv||(vs&&S.turn===vs.color)||!okc()){if(!auto)toast('A dica vale na sua vez, em partida com bot ou amigos.');return}
 if(rk&&!cheat()){toast('Na competitiva não há dicas.');return}
 const s=S;help=true;if(cheat())penal(.65);try{const r=await evalPos(s,14);if(r&&S===s&&!over){if(ghost()){drawArrow(null);ghostSend(r.best)}else drawArrow(r.best)}}catch(e){toast(ENG_ERR,'err')}}
$('bHint').onclick=()=>hint();
$('code').onchange=()=>{if(cheat()){if(!okc())return toast('Nesta partida online os códigos só valem entre amigos.','err');toast(vs&&!vs.online?'Modo dev ativo: o Elo ganho nesta partida é 35% menor.':'Código ativo.');hint(true)}else if($('code').value)toast('Código inválido.','err')};
const mv0=doMove;doMove=function(m){drawArrow(null);mv0(m);if(!replay&&cheat())hint(true)};
const co0=renderCo;renderCo=function(){co0();if(!hist.length){help=false;dev=false;drawArrow(null);limpar();setTimeout(()=>{if(cheat())hint(true);soprar()},300)}};
/* ===== CÓDIGOS SECRETOS (só contra o Stockfish): o lance não aparece na tela =====
   sussurro = fala o lance (computador ou celular, de preferência com fone)
   pulso    = vibra o lance (celular Android)
   aba      = mostra o lance no título da aba do navegador (computador)
   console  = mostra o lance no console, F12 (computador)
   janela   = mostra o lance numa janelinha separada (computador)
   icone    = ícone da aba alterna saída e chegada
   radar    = mini mapa 8x8 no canto da tela
   ping     = lance disfarçado de ping no canto (a=1 ... h=8)
   peca       = diz só qual peça mover
   enigma     = charada sobre o melhor lance
   termometro = quente ou frio conforme a peça que você pega
   Repetir devagar: tecla S ou digite repete
   Repetir: tecla R ou toque na linha de status. Desligar: digite off. */
let secreto='',ultimo=null,pedido=0;
const penal=f=>{dev=dev?Math.min(dev,f):f};
const PECA={p:'Peão',n:'Cavalo',b:'Bispo',r:'Torre',q:'Dama',k:'Rei'};
const minhaVez=()=>!over&&!rv&&okc()&&(!vs||S.turn!==vs.color);
/* escolhe a voz em português mais natural que o aparelho tiver */
function vozBoa(){const nota=v=>(/natural|neural/i.test(v.name)?8:0)+(/premium|enhanced|aprimorada/i.test(v.name)?6:0)+(/google/i.test(v.name)?4:0)+(/francisca|antonio|luciana|felipe/i.test(v.name)?2:0)+(/pt[-_]BR/i.test(v.lang)?10:0);
 return speechSynthesis.getVoices().filter(v=>/^pt/i.test(v.lang)).sort((a,b)=>nota(b)-nota(a))[0]}
window.speechSynthesis&&speechSynthesis.getVoices();
function falar(t){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';const v=vozBoa();if(v)u.voice=v;u.rate=lento?.75:1.3;speechSynthesis.speak(u)}
/* a=1 ... h=8. Cada número = essa quantidade de toques curtos.
   Ordem: coluna e linha de saída, pausa maior, coluna e linha de chegada. */
function vibrar(u){const n=['abcdefgh'.indexOf(u[0])+1,+u[1],'abcdefgh'.indexOf(u[2])+1,+u[3]],p=[];
 n.forEach((q,i)=>{for(let k=0;k<q;k++)p.push(120,k<q-1?160:i===1?1600:800)});p.pop();navigator.vibrate&&navigator.vibrate(p)}
const titulo0=document.title;let jan=null;
const escrever=t=>{if(jan&&!jan.closed)jan.document.body.textContent=t};
let lento=false,pisca=0,selo=null;
const link0=document.querySelector('link[rel~=icon]'),icone0=link0?link0.href:'data:,';
function icone(href){let l=document.querySelector('link[rel~=icon]');if(!l){l=document.createElement('link');l.rel='icon';document.head.append(l)}l.href=href}
/* icone: o ícone da aba alterna a casa de saída (cinza) e a de chegada (verde) */
function noIcone(u){clearInterval(pisca);let k=0;const desenha=()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle=k?'#2e7d32':'#555';x.fillRect(0,0,32,32);x.fillStyle='#fff';x.font='bold 22px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText((k?u.slice(2,4):u.slice(0,2)).toUpperCase(),16,17);icone(c.toDataURL());k^=1};desenha();pisca=setInterval(desenha,900)}
function canto(html){if(!selo){selo=document.createElement('div');selo.style.cssText='position:fixed;left:8px;bottom:6px;z-index:60;font:11px monospace;color:#8a8886;pointer-events:none';document.body.append(selo)}selo.innerHTML=html}
function noRadar(u){const q=c=>'abcdefgh'.indexOf(c[0])+(8-c[1])*8,de=q(u),para=q(u.slice(2));
 canto(`<div style="display:grid;grid-template:repeat(8,7px)/repeat(8,7px);opacity:.75">${Array.from({length:64},(_,i)=>`<i style="background:${i===para?'#9fd35f':i===de?'#f2c94c':((i>>3)+i)&1?'#3a3835':'#464340'}"></i>`).join('')}</div>`)}
/* pistas: ajudam a pensar, sem entregar o lance inteiro */
const casaN=c=>'abcdefgh'.indexOf(c[0])+(8-c[1])*8;
const caixa=t=>canto(`<div style="font:14px sans-serif;color:#f4f4f3;background:#262421;padding:8px 10px;border-radius:8px;max-width:220px">${t}</div>`);
function pista(u){const de=casaN(u),para=casaN(u.slice(2)),nome=PECA[S.b[de].toLowerCase()];
 if(secreto==='peca')return caixa(`Pense em: <b>${nome}</b>`);
 if(secreto==='enigma'){const m=legal(S).find(x=>uciOf(x)===u),xeque=m&&inCheck(apply(S,m)),sobe=((de>>3)-(para>>3))*(S.turn==='w'?1:-1),col=para&7;
  const verbo=xeque?'quer ameaçar o rei':S.b[para]?'está com fome':sobe>0?'quer avançar':sobe<0?'precisa recuar':'quer andar de lado';
  return caixa(`Alguém ${{p:'pequeno',n:'que salta',b:'que anda na diagonal',r:'que anda reto',q:'muito poderoso',k:'de coroa'}[S.b[de].toLowerCase()]} ${verbo}, ${col<3?'na ala da dama':col>4?'na ala do rei':'pelo centro'}.`)}
 if(sel<0)return caixa('🌡️ Toque numa peça.');
 caixa(sel===de?'🔥 Pegando fogo! É essa peça.':S.b[sel]===S.b[de]?'🌤️ Morno: o tipo é esse, mas a peça é outra.':'❄️ Frio.')}
board.addEventListener('pointerdown',()=>setTimeout(()=>{if(secreto==='termometro')entregar()},0));
function limpar(){clearInterval(pisca);if(selo){selo.remove();selo=null;}icone(icone0);document.title=titulo0;escrever('Aguardando…')}
function fechar(){limpar();jan&&!jan.closed&&jan.close();jan=null}
function entregar(){if(!ultimo||!secreto||!minhaVez()||ultimo.s!==S)return;const u=ultimo.u;
 if(secreto==='pulso')return vibrar(u);
  if(['peca','enigma','termometro'].includes(secreto))return pista(u);
 if(secreto==='icone')return noIcone(u);
 if(secreto==='radar')return noRadar(u);
 if(secreto==='ping')return canto(`ping ${'abcdefgh'.indexOf(u[0])+1}${u[1]}·${'abcdefgh'.indexOf(u[2])+1}${u[3]} ms`);
 if(secreto==='aba'||secreto==='console'||secreto==='janela'){
  const peca=PECA[(S.b[8*(8-u[1])+'abcdefgh'.indexOf(u[0])]||'p').toLowerCase()],txt=`${peca} ${u.slice(0,2)} → ${u.slice(2,4)}${u[4]?' ='+PECA[u[4]]:''}`;
  if(secreto==='aba')document.title=txt;else if(secreto==='console')console.log(txt);else escrever(txt);return}
 const de=8*(8-u[1])+'abcdefgh'.indexOf(u[0]),t=(S.b[de]||'p').toLowerCase(),casa=q=>q[0].toUpperCase()+' '+q[1];
 if(t==='k'&&Math.abs('abcdefgh'.indexOf(u[0])-'abcdefgh'.indexOf(u[2]))===2)return falar(u[2]==='g'?'Roque pequeno':'Roque grande');
 falar(`${PECA[t]} do ${casa(u.slice(0,2))} pro ${casa(u.slice(2,4))}${u[4]?', promova a '+PECA[u[4]]:''}`)}
async function soprar(){if(!secreto||!minhaVez())return;const s=S,n=++pedido;help=true;penal(.5);
 try{const r=await evalPos(s,14);if(r&&r.best&&S===s&&n===pedido){ultimo={s,u:r.best};entregar()}}catch(e){toast(ENG_ERR,'err')}}
const troca0=$('code').onchange;
$('code').onchange=()=>{const c=$('code').value.trim().toLowerCase();
 if(c==='repete'){$('code').value='';$('code').blur();lento=true;entregar();lento=false;return}
 if(c==='off'){secreto='';fechar();$('code').value='';window.speechSynthesis&&speechSynthesis.cancel();navigator.vibrate&&navigator.vibrate(0);return}
 if(!['sussurro','pulso','aba','console','janela','icone','radar','ping','peca','enigma','termometro'].includes(c)){secreto='';fechar();return troca0()}
 $('code').value='';$('code').blur();
 if(!okc()){toast('Nesta partida online os códigos só valem entre amigos.','err');return}
 if(c==='pulso'&&!navigator.vibrate){toast('Este aparelho não permite vibração. Use o outro código.','err');return}
 fechar();secreto=c;
 if(c==='janela'){jan=window.open('','lance','width=280,height=120');
  if(!jan){secreto='';toast('Permita pop-ups para este site e digite o código de novo.','err');return}
  jan.document.title='Notas';jan.document.body.style.cssText='font:20px sans-serif;background:#111;color:#ddd;text-align:center;padding-top:30px';escrever('Aguardando…')}
 if(c==='sussurro')falar('Ativado');else if(c==='pulso')navigator.vibrate(400);
 setTimeout(soprar,1300)};
const mvS=doMove;doMove=function(m){pedido++;limpar();window.speechSynthesis&&speechSynthesis.cancel();navigator.vibrate&&navigator.vibrate(0);mvS(m);if(!replay)soprar()};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if((k!=='r'&&k!=='s')||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;lento=k==='s';entregar();lento=false});
$('status').addEventListener('click',entregar);
</script>
<script src="js/jogadores-teste.js"></script>
<script>
/* ===== PÁGINAS, PEÇAS E PERSONALIZAÇÃO ===== */
let dev=false;
const SETS={cburnett:'Clássica',merida:'Merida',staunty:'Staunty',cardinal:'Cardinal',maestro:'Maestro',california:'California',fantasy:'Fantasia',spatial:'Espacial',celtic:'Celta',rhosgfx:'RhosGFX',pixel:'Pixel',horsey:'Cavalinhos',anarcandy:'Doces',totoy:'Totoy','kiwen-suwi':'Kiwen'};
for(const[k,n]of Object.entries(SETS))PS[k]={n,url:p=>`https://cdn.jsdelivr.net/gh/lichess-org/lila@master/public/piece/${k}/${p<'a'?'w':'b'}${p.toUpperCase()}.svg`};
let idb=(k,v)=>new Promise(res=>{const o=indexedDB.open('pc',1);o.onupgradeneeded=()=>o.result.createObjectStore('s');o.onerror=()=>res();o.onsuccess=()=>{const s=o.result.transaction('s','readwrite').objectStore('s'),q=v===undefined?s.get(k):s.put(v,k);q.onsuccess=()=>res(q.result);q.onerror=()=>res()}});
const file=cb=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const f=new FileReader();f.onload=()=>cb(f.result);f.readAsDataURL(i.files[0])};i.click()};
const pg=document.createElement('div');pg.id='pg';pg.hidden=true;document.body.append(pg);
const page=h=>{closeModal();pg.innerHTML=`<div class="pw">${h}</div>`;pg.hidden=false;pg.scrollTop=0};
const q=s=>pg.querySelector(s),qa=(s,f)=>pg.querySelectorAll(s).forEach(f);
document.addEventListener('click',e=>{if(e.target.closest('#side button'))pg.hidden=true},true);
const CATS=['bullet','blitz','rapid','classical'];
const chips=(name,list,cur)=>`<div class="tg" data-n="${name}">${list.map(([v,t])=>`<button data-v="${v}" class="${v===cur?'on':''}">${t}</button>`).join('')}</div>`;
function setup(kind){const sel={tc:'600+0',c:'r'},bot=kind!=='friend',ranked=kind==='rank';
 const T=['60+0','60+1','120+1','180+0','180+2','300+0','300+3','600+0','600+1','900+10','1800+0','3600+0'].concat(ranked?[]:['0+0']);
 const lb=v=>{const[a,b]=v.split('+');return+a?a/60+(+b?' | '+b:' min'):'Sem relógio'};
 page(`<h1>${{rank:'Competitiva',casual:'Sem classificação',friend:'Jogar com um amigo'}[kind]}</h1><div class="bx"><h3>Tempo</h3>${chips('tc',T.map(v=>[v,lb(v)]),sel.tc)}
 ${bot?`<h3>Elo do Stockfish: <output id="eo"></output></h3><input id="el" type="range" min="100" max="3200" step="50" value="${rating(load(),'rapid')}"><h3>Suas peças</h3>${chips('c',[['w','Brancas'],['b','Pretas'],['r','Aleatório']],'r')}`:''}
 <button class="pri" id="go">Jogar</button></div>`);
 if(bot){const u=()=>q('#eo').textContent=q('#el').value;q('#el').oninput=u;u()}
 qa('.tg button',b=>b.onclick=()=>{sel[b.parentNode.dataset.n]=b.dataset.v;[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b))});
 q('#go').onclick=()=>{const t=$('tc'),e=bot?+q('#el').value:0,c=ranked||sel.c==='r'?(Math.random()<.5?'w':'b'):sel.c;
  if(![...t.options].some(o=>o.value===sel.tc))t.add(new Option(lb(sel.tc),sel.tc));t.value=sel.tc;rk=ranked;pg.hidden=true;vs=bot?{elo:e,color:c==='w'?'b':'w'}:null;flip=bot&&c==='b';newGame()}}
mode=r=>setup(r?'rank':'casual');$('bBot').onclick=()=>setup('casual');$('cFriend').onclick=()=>setup('friend');
showProfile=async function(tab='geral'){const C=cl(),P=C&&C.profile,id=uid(),d=load(),name=P?P.username:'Convidado';
 const[ban,av]=await Promise.all([idb(id+'ban'),idb(id+'av')]),st_=localStorage.getItem('pc.st'+id)||'';
 const win=g=>g.result==='1/2-1/2'?'E':(g.result==='1-0')===(g.color==='w')?'V':'D',bots=d.h.filter(g=>g.mode==='bot'),cnt=x=>bots.filter(g=>win(g)===x).length;
 const hist_=d.h.length?d.h.map((g,i)=>`<button class="li" data-g="${i}">${new Date(g.at).toLocaleDateString('pt-BR')} · ${g.mode==='bot'?(g.fake||'Stockfish')+' ('+g.botElo+') · '+win(g):'Dois jogadores · '+g.result}${g.delta!=null?` · ${g.delta>0?'+':''}${g.delta} Elo`:''}</button>`).join(''):'<p>Partidas finalizadas aparecem aqui.</p>';
 const stats=`<div class="bx"><h3>Elo</h3>${CATS.map(c=>`<p>${CAT_N[c]}: <b>${rating(d,c)}</b> · ${titleOf(rating(d,c))}</p>`).join('')}<p>${cnt('V')} vitórias, ${cnt('E')} empates, ${cnt('D')} derrotas</p></div>`;
 page(`<div class="bx hd">${ban?`<img class="ban" src="${ban}" alt="">`:'<div class="ban0"></div>'}<div class="hi"><img class="av2" id="av2" src="${av||`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23888'%3E%3Ccircle cx='12' cy='7' r='3.5'/%3E%3Cpath d='M9 11h6l-2 2 3 6H8l3-6zM6 20h12v2H6z'/%3E%3C/svg%3E`}" alt="Foto"><div><h1>${esc(name)} <small>${esc(P&&P.country||'')}</small></h1><input id="stx" placeholder="Insira um status aqui" value="${esc(st_)}"><p>${d.h.length} partidas</p></div></div>
 <p><button id="eb1">Trocar banner</button> <button id="ea">Trocar foto</button> ${C&&C.user?'<button id="out">Sair</button>':''}</p><div class="tabs">${[['geral','Visão geral'],['part','Partidas'],['est','Estatísticas']].map(([k,t])=>`<button data-tb="${k}" class="${k===tab?'on':''}">${t}</button>`).join('')}</div></div>
 ${tab!=='part'?stats:''}${tab!=='est'?`<div class="bx"><h3>Histórico de partidas (${d.h.length})</h3>${hist_}</div>`:''}`);
 q('#eb1').onclick=()=>file(async u=>{await idb(id+'ban',u);showProfile(tab)});q('#ea').onclick=()=>file(async u=>{await idb(id+'av',u);showProfile(tab)});
 q('#stx').onchange=e=>localStorage.setItem('pc.st'+id,e.target.value);if(q('#out'))q('#out').onclick=()=>{C.logout();pg.hidden=true};
 qa('[data-tb]',b=>b.onclick=()=>showProfile(b.dataset.tb));qa('[data-g]',b=>b.onclick=()=>{pg.hidden=true;open_(d.h[b.dataset.g])})};
showRank=function(cat='rapid'){const C=cl(),me={username:C&&C.profile?C.profile.username:'Você',r:{[cat]:rating(load(),cat)},me:1};
 const L=[...(window.TEST_PLAYERS||[]),me].sort((a,b)=>b.r[cat]-a.r[cat]),pos=L.indexOf(me)+1;
 page(`<h1>Ranking</h1>${chips('k',CATS.map(c=>[c,CAT_N[c]]),cat)}<div class="bx"><p>Sua posição: <b>${pos}º</b> de ${L.length}</p><table class="tbl">${L.map((x,i)=>`<tr${x.me?' class="r1"':''}><td>${i+1}</td><td>${titleOf(x.r[cat])!=='Iniciante'?`<b style="background:#7c2929;border-radius:3px;padding:0 4px">${titleOf(x.r[cat])}</b> `:''}${esc(x.username)} ${x.country?String.fromCodePoint(...[...x.country].map(c=>127397+c.charCodeAt())):''}${x.name?`<br><small class="mut">${esc(x.name)}</small>`:''}</td><td>${x.r[cat]}</td></tr>`).join('')}</table><small class="mut">O ranking inclui jogadores simulados.</small></div>`);
 qa('[data-v]',b=>b.onclick=()=>showRank(b.dataset.v))};
const bgi=async()=>{const u=await idb('bgimg');document.body.style.background=u?`url(${u}) center/cover fixed`:''};bgi();
function settings(){const sw=(k,t)=>`<label><input type="checkbox" data-k="${k}" ${cfg[k]?'checked':''}> ${t}</label><br>`;
 page(`<h1>Configurações</h1><div class="bx"><h3>Peças</h3>${chips('ps',Object.keys(PS).map(k=>[k,`<img src="${PS[k].url('N')}" width="36" height="36" alt=""><br>${PS[k].n.replace(' (padrão)','')}`]),curSet())}</div>
 <div class="bx"><h3>Fundo</h3><input type="color" data-k="bg" value="${cfg.bg}" aria-label="Cor de fundo"> <button id="bi">Imagem ou GIF</button> <button id="br">Remover imagem</button><h3>Jogo</h3>${sw('sound','Sons')}${sw('anim','Animações')}${sw('coords','Coordenadas')}</div>`);
 const ap=()=>{saveCfg();applyCfg();drawPieces(S)};
 qa('[data-v]',b=>b.onclick=()=>{cfg.ps=b.dataset.v;ap();settings()});qa('[data-k]',i=>i.oninput=()=>{cfg[i.dataset.k]=i.type==='checkbox'?i.checked:i.value;ap()});
 q('#bi').onclick=()=>file(async u=>{await idb('bgimg',u);bgi()});q('#br').onclick=async()=>{await idb('bgimg','');bgi()}}
$('bSet').onclick=settings;$('bProf').onclick=()=>showProfile();
/* jogadores salvos no Firestore (coleção test_players, leitura pública) */
const fv=v=>'mapValue'in v?Object.fromEntries(Object.entries(v.mapValue.fields).map(([k,x])=>[k,fv(x)])):'integerValue'in v?+v.integerValue:Object.values(v)[0];
if(window.FB_PROJECT)fetch(`https://firestore.googleapis.com/v1/projects/${window.FB_PROJECT}/databases/(default)/documents/test_players?pageSize=300`).then(r=>r.ok?r.json():Promise.reject(r.status))
 .then(async j=>{let docs=j.documents||[];if(j.nextPageToken){const m=await(await fetch(`https://firestore.googleapis.com/v1/projects/${window.FB_PROJECT}/databases/(default)/documents/test_players?pageSize=300&pageToken=${j.nextPageToken}`)).json();docs=docs.concat(m.documents||[])}
  if(docs.length)window.TEST_PLAYERS=docs.map(d=>fv({mapValue:d}))}).catch(e=>console.warn('Ranking: não li test_players',e));
/* login: faixa de texto e posições passando */
const G={K:'♔',Q:'♕',R:'♖',B:'♗',N:'♘',P:'♙',k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
const mini=f=>`<div class="mb">${fromFEN(f+' w - - 0 1').b.map((p,i)=>`<i class="${((i>>3)+i)&1?'d':''}">${p?pieceImg(p):''}</i>`).join('')}</div>`;
const F=['r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR','rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR','6rk/5Npp/8/8/8/8/8/6K1','3R2k1/5ppp/8/8/8/8/5PPP/6K1'].map(mini).join('');
$('gate').insertAdjacentHTML('beforeend',`<div class="mq top"><span>${'Xeque-mate. Sua vez. Calcule, ataque, vença. '.repeat(6)}</span></div><div class="mq bot"><span>${F.repeat(4)}</span></div>`);
</script>
<script>
/* ===== TÍTULOS, FEEDBACK DE LANCES, VISUAL E TEMAS ===== */
const titleOf=r=>r>=2500?'GM':r>=2400?'IM':r>=2300?'FM':r>=2200?'CM':r>=2000?'Especialista':r>=1800?'Classe A':r>=1600?'Classe B':r>=1400?'Classe C':r>=1200?'Classe D':'Iniciante';
let ui={};try{ui=JSON.parse(localStorage.getItem('pc.ui'))||{}}catch(e){}
const uiSave=()=>{localStorage.setItem('pc.ui',JSON.stringify(ui));theme()};
function theme(){const set=(el,k,v)=>v?el.style.setProperty(k,v):el.style.removeProperty(k);
 for(const k of['bg','panel','acc'])set(document.body,'--'+k,ui[k]);set(board,'--l',ui.l);set(board,'--d',ui.d)}
const ap0=applyCfg;applyCfg=function(){ap0();theme()};theme();
/* fila: dica e feedback dividem o mesmo motor sem se cancelar */
const ev0=evalPos;let chain=Promise.resolve();evalPos=(s,d)=>chain=chain.then(()=>ev0(s,d)).catch(()=>null);
const FB={bri:['!!','#1baca6','Brilhante'],gre:['!','#8fb4d9','Ótimo'],best:['<svg class="i"><use href="#i-star"/></svg>','#81b64c','Melhor'],exc:['<svg class="i"><use href="#i-thumb"/></svg>','#81b64c','Excelente'],good:['<svg class="i"><use href="#i-check"/></svg>','#77915f','Bom'],dub:['?','#6f8ea8','Duvidoso'],ina:['??','#8a8886','Imprecisão'],mis:['??','#e0a526','Erro'],blu:['??','#ca3431','Gafe']};
const badge=document.createElement('div');badge.id='fbk';
const VAL={p:1,n:3,b:3,r:5,q:9,k:99};let lossPrev=0;
async function judge(a,b,m,g){const x=await evalPos(a,12),y=await evalPos(b,12);if(!x||!y||g!==gid||S!==b)return;
 const W=a.turn==='w',loss=W?wp(x.w)-wp(y.w):wp(y.w)-wp(x.w),best=uciOf(m)===x.best,pc=a.b[m.f].toLowerCase(),cap=a.b[m.t];
 const sac=pc!=='p'&&VAL[pc]>(cap?VAL[cap.toLowerCase()]:0)+1&&attacked(b.b,m.t,b.turn)&&(W?wp(y.w):100-wp(y.w))>=45;
 const k=loss<2&&sac?'bri':best&&lossPrev>=10?'gre':best?'best':loss<2?'exc':loss<5?'good':loss<8?'dub':loss<12?'ina':loss<20?'mis':'blu';lossPrev=loss;
 const[t,c,n]=FB[k],{r,c:col}=disp(m.t);badge.innerHTML=t;badge.title=n;badge.className=k==='bri'?'bri'+(col>5?' esq':''):'';badge.style.cssText=`left:${col*12.5+8}%;top:${r*12.5-1}%;background:${c}`;board.append(badge);say(`${n}${best?'':' · melhor era '+(x.best||'')}`)}
const mv1=doMove;doMove=function(m){const a=S;badge.remove();mv1(m);if(ui.fb&&!replay&&(!rk||cheat()))judge(a,S,m,gid)};
/* cartão do oponente e botões como no modelo */
const bub=document.createElement('div');bub.className='bub';$('status').before(bub);
const say=t=>{bub.innerHTML=`<span>${vs?'<svg class="i"><use href="#i-bot"/></svg>':'<svg class="i"><use href="#i-users"/></svg>'}</span><p>${esc(t)}</p>`};
const co1=renderCo;renderCo=function(){co1();if(!hist.length){badge.remove();lossPrev=0;say(vs?`Stockfish ${vs.elo} (${titleOf(vs.elo)}). Boa partida!`:'Partida a dois. Boa sorte!')}};
const undo=document.createElement('button');undo.innerHTML='<svg class="i"><use href="#i-undo"/></svg><span>Voltar</span>';$('bRes').after(undo,$('bHint'));$('bHint').innerHTML='<svg class="i"><use href="#i-bulb"/></svg><span>Dica</span>';
undo.onclick=()=>{if(over||rv||!vs||rk||S.turn===vs.color||hist.length<2){toast('Só dá para voltar na sua vez, em partida sem classificação contra o Stockfish.');return}
 for(let i=0;i<2;i++){seen[key(S)]--;st.pop();mv.pop();hist.pop();S=st[st.length-1]}help=true;const z=mv[mv.length-1];last=z?{f:z.f,t:z.t}:null;sel=-1;lg=[];badge.remove();drawArrow(null);drawPieces(S);renderHL();renderMoves();setStatus('Lance desfeito')};
/* telas de modo */
setup=function(kind){const sel={tc:'600+0',c:'r'},bot=kind!=='friend',ranked=kind==='rank';
 const lb=v=>{const[a,b]=v.split('+');return+a?a/60+(+b?' | '+b:' min'):'Sem relógio'};
 const T={'<svg class="i"><use href="#i-zap"/></svg> Bullet':['60+0','60+1','120+1'],'<svg class="i"><use href="#i-fire"/></svg> Blitz':['180+0','180+2','300+0','300+3'],'<svg class="i"><use href="#i-clock"/></svg> Rápida':['600+0','600+1','900+10','1800+0'],'<svg class="i"><use href="#i-pawn"/></svg> Outras':ranked?['3600+0']:['3600+0','0+0']};
 const[ic,nm]={rank:['<svg class="i"><use href="#i-trophy"/></svg>','Competitiva'],casual:['<svg class="i"><use href="#i-bot"/></svg>','Jogar com bots'],friend:['<svg class="i"><use href="#i-hand"/></svg>','Jogar com um amigo']}[kind];
 page(`<div class="play"><div class="prev">${mini('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR')}</div><div class="bx"><h2 class="ct">${ic} ${nm}</h2><div class="bub"><span><svg class="i"><use href="#i-pawn"/></svg></span><p id="tx"></p></div>
 ${Object.entries(T).map(([n,l])=>`<h3>${n}</h3><div class="tg" data-n="tc">${l.map(v=>`<button data-v="${v}" class="${v===sel.tc?'on':''}">${lb(v)}</button>`).join('')}</div>`).join('')}
 ${bot?`<h3>Força do Stockfish</h3><input id="el" type="range" min="100" max="3200" step="50" value="${rating(load(),'rapid')}"><h3>Suas peças</h3>${chips('c',[['w','Brancas'],['b','Pretas'],['r','Aleatório']],'r')}`:''}<button class="pri big" id="go">Jogar</button></div></div>`);
 const u=()=>q('#tx').textContent=bot?`Stockfish ${q('#el').value} · ${titleOf(+q('#el').value)}`:'Chame seu amigo e escolha o tempo.';if(bot)q('#el').oninput=u;u();
 qa('.tg button',b=>b.onclick=()=>{const n=b.parentNode.dataset.n;sel[n]=b.dataset.v;qa(`[data-n="${n}"] button`,x=>x.classList.toggle('on',x===b))});
 q('#go').onclick=()=>{const t=$('tc'),e=bot?+q('#el').value:0,c=ranked||sel.c==='r'?(Math.random()<.5?'w':'b'):sel.c;
  if(![...t.options].some(o=>o.value===sel.tc))t.add(new Option(lb(sel.tc),sel.tc));t.value=sel.tc;rk=ranked;pg.hidden=true;vs=bot?{elo:e,color:c==='w'?'b':'w'}:null;flip=bot&&c==='b';newGame()}};
/* configurações extras */
const s0=settings;settings=function(){s0();const P={Clássico:{},Floresta:{bg:'#16261d',panel:'#1d3326',l:'#e3ecd3',d:'#6f8a78'},Oceano:{bg:'#14202e',panel:'#1b2b3d',acc:'#3b8fd4',l:'#dee3e6',d:'#5d87a8'},Roxo:{bg:'#1f1830',panel:'#2a2140',acc:'#8e63d6',l:'#e8e0f0',d:'#8a6fb0'},Madeira:{bg:'#2b2018',panel:'#3a2c21',acc:'#c2894b',l:'#f0d9b5',d:'#b58863'}};
 q('.pw').insertAdjacentHTML('beforeend',`<div class="bx"><h3>Temas</h3><div class="tg">${Object.keys(P).map(n=>`<button data-th="${n}">${n}</button>`).join('')}</div>
 ${[['bg','Fundo','#302e2b'],['panel','Painéis','#262421'],['acc','Destaque','#81b64c'],['l','Casas claras','#ebecd0'],['d','Casas escuras','#739552']].map(([k,t,v])=>`<label><input type="color" data-u="${k}" value="${ui[k]||v}"> ${t}</label><br>`).join('')}
 <h3>Feedback de lance</h3><label><input type="checkbox" id="fbx" ${ui.fb?'checked':''}> Avaliar cada lance (desligado na competitiva)</label></div>`);
 qa('[data-th]',b=>b.onclick=()=>{ui={fb:ui.fb,...P[b.dataset.th]};uiSave();settings()});qa('[data-u]',i=>i.oninput=()=>{ui[i.dataset.u]=i.value;uiSave()});q('#fbx').onchange=e=>{ui.fb=e.target.checked;uiSave();if(!ui.fb)badge.remove()}};
$('bSet').onclick=()=>settings();
document.querySelectorAll('nav .sub button').forEach(b=>{const i={Sem:'<svg class="i"><use href="#i-bot"/></svg>',Competitiva:'<svg class="i"><use href="#i-trophy"/></svg>',Ranking:'<svg class="i"><use href="#i-chart"/></svg>',Contra:'<svg class="i"><use href="#i-pawn"/></svg>',Com:'<svg class="i"><use href="#i-hand"/></svg>',Meu:'<svg class="i"><use href="#i-user"/></svg>',Histórico:'<svg class="i"><use href="#i-folder"/></svg>',Partidas:'<svg class="i"><use href="#i-folder"/></svg>'}[b.textContent.split(' ')[0]];if(i)b.insertAdjacentHTML('afterbegin',i+' ')});
</script>
<script>
/* ===== SUB-ABAS (fora da barra lateral), ÍCONES, FOTO E SONS ===== */
const svg=b=>`<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">${b}</svg>`;
const IC={bot:svg('<rect x="3" y="4" width="18" height="13" rx="3" fill="#7fb2e5"/><circle cx="9" cy="10" r="1.6" fill="#1d3550"/><circle cx="15" cy="10" r="1.6" fill="#1d3550"/><path d="M9 13q3 2 6 0" stroke="#1d3550" fill="none"/><path d="M8 20h8" stroke="#ccc" stroke-width="2"/>'),
 medal:svg('<path d="M7 2h4l3 8h-4zM17 2h-4l-3 8h4z" fill="#4c9a5a"/><circle cx="12" cy="15" r="6.5" fill="#f2c94c" stroke="#c8922a" stroke-width="1.5"/>'),
 pawn:svg('<g fill="#81b64c"><circle cx="12" cy="6" r="3.5"/><path d="M8 10h8l-2 2 2.5 7h-9l2.5-7zM5 19h14v3H5z"/></g>'),
 friend:svg('<g fill="#e0a070"><circle cx="8" cy="8" r="3.5"/><path d="M2 20q0-8 6-8t6 8z"/></g><g fill="#b97a4f"><circle cx="17" cy="9" r="3"/><path d="M13 20q0-7 4-7t5 7z"/></g>'),
 chart:svg('<path d="M3 12h5v9H3z" fill="#3b8fd4"/><path d="M10 4h5v17h-5z" fill="#56b4f0"/><path d="M17 9h5v12h-5z" fill="#2f6fa8"/>'),
 folder:svg('<path d="M2 5h8l2 3h10v12H2z" fill="#c8922a"/><path d="M2 10h20v10H2z" fill="#f2cf7a"/>'),
 dice:svg('<rect x="3" y="3" width="18" height="18" rx="4" fill="#9b8cd9"/><g fill="#fff"><circle cx="8" cy="8" r="1.7"/><circle cx="16" cy="8" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="8" cy="16" r="1.7"/><circle cx="16" cy="16" r="1.7"/></g>'),
 trophy:svg('<g fill="#d9b36c"><path d="M7 3h10v6a5 5 0 0 1-10 0z"/><path d="M10.5 14h3v3h3v3h-9v-3h3z"/></g><path d="M7 5H3c0 4 2 6 4 6M17 5h4c0 4-2 6-4 6" fill="none" stroke="#d9b36c" stroke-width="1.6"/>'),
  user:svg('<rect x="2" y="2" width="20" height="20" rx="4" fill="#ddd"/><g fill="#888"><circle cx="12" cy="9" r="4"/><path d="M5 20q1-7 7-7t7 7z"/></g>')};
document.querySelectorAll('nav .sub').forEach(x=>x.remove());
const MENUS={bPlay:[['bot','Sem classificação',()=>mode(false)],['medal','Competitiva',()=>mode(true)],['pawn','Contra o Stockfish',()=>setup('casual')],['friend','Jogar com um amigo',()=>setup('friend')],['trophy','Campeonatos',()=>window.abrirCampeonatos&&window.abrirCampeonatos()],['dice','Variantes',()=>window.abrirVariantes&&window.abrirVariantes()],0,['chart','Ranking',()=>showRank()],['folder','Histórico de partidas',()=>showProfile('part')]],
 bProf:[['user','Meu perfil',()=>showProfile()],['chart','Estatísticas',()=>showProfile('est')],['folder','Histórico de partidas',()=>showProfile('part')]],
 bAnN:[['folder','Partidas salvas',()=>showProfile('part')]]};
let flyT;const closeFly=()=>{clearTimeout(flyT);document.querySelectorAll('.fly').forEach(f=>f.hidden=true)};
for(const[id,items]of Object.entries(MENUS)){const btn=$(id),f=document.createElement('div');f.className='fly';f.hidden=true;
 for(const it of items){if(!it){f.append(document.createElement('hr'));continue}const b=document.createElement('button');b.innerHTML=IC[it[0]]+`<span>${it[1]}</span>`;b.onclick=()=>{closeFly();it[2]()};f.append(b)}
 document.body.append(f);
 const open=()=>{closeFly();if(innerWidth<=900)return;f.hidden=false;const r=btn.getBoundingClientRect();f.style.left=r.right+'px';f.style.top=Math.max(4,Math.min(r.top,innerHeight-f.offsetHeight-4))+'px'};
 btn.addEventListener('mouseenter',()=>{clearTimeout(flyT);flyT=setTimeout(open,document.querySelector('.fly:not([hidden])')?350:0)});
 btn.addEventListener('mouseleave',()=>clearTimeout(flyT));f.addEventListener('mouseenter',()=>clearTimeout(flyT));btn.addEventListener('click',()=>setTimeout(open,0))}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.fly,#side nav'))closeFly()});addEventListener('keydown',e=>{if(e.key==='Escape')closeFly()});
/* foto de perfil na barra e no tabuleiro */
async function avatar(){const u=await idb(uid()+'av'),b=$('bAcct'),C=cl();b.querySelector('img')?.remove();
 if(u&&C&&C.user){const i=new Image();i.src=u;i.alt='';b.prepend(i)}
 $('avBot').style.background=u?`url(${u}) center/cover`:'';$('avBot').classList.toggle('foto',!!u)}
const sy0=syncAccount;syncAccount=function(){sy0();avatar()};
const ea0=idb;idb=async(k,v)=>{const r=await ea0(k,v);if(v!==undefined&&k.endsWith('av'))avatar();return r};avatar();
/* sons de interface */
let au;const beep=(f,d,v)=>{if(!cfg.sound||!au)return;const o=au.createOscillator(),g=au.createGain();o.frequency.value=f;g.gain.setValueAtTime(v*cfg.master,au.currentTime);g.gain.exponentialRampToValueAtTime(.0001,au.currentTime+d);o.connect(g).connect(au.destination);o.start();o.stop(au.currentTime+d)};
document.addEventListener('pointerdown',e=>{au=au||new AudioContext();au.resume();if(e.target.closest('button,select,input[type=checkbox]'))beep(520,.09,.12)},true);
document.addEventListener('pointerover',e=>{const b=e.target.closest('nav button,.fly button,.tg button,.card');if(b&&!b.contains(e.relatedTarget))beep(880,.04,.035)});
</script>
<script>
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

</script>
<script>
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

</script>
<script>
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

</script>
<script>import('./js/cloud.js').then(()=>{if(window.Cloud)Cloud.onChange(()=>{syncAccount();syncGate()});syncGate()}).catch(e=>{console.warn('Firebase indisponível:',e);gateFail=true;syncGate()})</script>
<button id="preChip" hidden>Cancelar pré-lances (<b>0</b>)</button>
<script>
{const rh=renderHL;renderHL=function(){rh();syncPre()};$('preChip').onclick=()=>cancelPre();
const dm=doMove;doMove=function(m){dm(m);if(navigator.vibrate&&matchMedia('(pointer:coarse)').matches)try{navigator.vibrate(12)}catch(e){}};
const OP=[['e4 e5 Nf3 Nc6 Bc4','Abertura Italiana'],['e4 e5 Nf3 Nc6 Bb5','Ruy López'],['e4 c5','Defesa Siciliana'],['e4 e6','Defesa Francesa'],['e4 c6','Defesa Caro-Kann'],['e4 e5 Bc4','Abertura do Bispo'],['d4 d5 c4','Gambito da Dama'],['d4 Nf6','Defesa Índia'],['Nf3','Abertura Réti'],['c4','Abertura Inglesa'],['e4 e5','Jogo Aberto'],['d4','Peão da Dama'],['e4','Peão do Rei']];
const ic=i=>`<svg class="i"><use href="#i-${i}"/></svg>`;
const mini=mv=>{let X=fromFEN('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');for(const n of mv){const L=legal(X),m=L.find(x=>sanOf(X,x,L)===n.replace(/[+#]$/,''));if(!m)break;X=apply(X,m)}return `<div class="mini">${X.b.map((p,i)=>`<i class="${((i>>3)+i)&1?'d':''}">${p?pieceImg(p):''}</i>`).join('')}</div>`};
showProfile=function(tab){const d=load(),C=cl(),name=esc(C&&C.profile?C.profile.username:'Convidado');tab=typeof tab==='string'?tab:'all';
const F={all:['Todas',g=>1],fav:['Favoritas',g=>g.fav],online:['Ao vivo',g=>g.mode==='online'],bot:['Bot',g=>g.mode==='bot'],local:['Local',g=>g.mode==='local']};
const res=g=>g.result==='1/2-1/2'?'E':(g.result==='1-0')===(g.color!=='b')?'V':'D';
const mine=d.h.filter(g=>g.color),n={V:0,E:0,D:0};mine.forEach(g=>n[res(g)]++);
const list=d.h.filter(F[tab][1]);
modal(`<div class="ph2"><span class="avl">${ic('pawn')}</span><div><h2>${name}</h2><p class="mut">${d.h.length} partidas: ${n.V} vitórias, ${n.E} empates, ${n.D} derrotas</p></div></div>
<p>${['bullet','blitz','rapid','classical'].map(c=>`${CAT_N[c]} <b>${rating(d,c)}</b>`).join(' &nbsp; ')}</p>
<div class="gtabs">${Object.keys(F).map(k=>`<button data-t="${k}" class="${k===tab?'on':''}">${F[k][0]}</button>`).join('')}</div>
${list.slice(0,30).map(g=>{const i=d.h.indexOf(g),s=g.moves.join(' '),o=OP.find(x=>(s+' ').startsWith(x[0]+' ')),opp=g.mode==='bot'?'Stockfish ('+g.botElo+')':esc(g.opp||(g.mode==='online'?'Adversário':'Segundo jogador')),me=g.mode==='local'?'Brancas':name+' ('+rating(d,g.category)+')';
return `<div class="gh">${mini(g.moves)}<div><p>${ic(g.mode==='bot'?'bot':'users')} ${g.tc.split('+').map((v,k)=>k?v:v/60).join(' + ')}</p><p><b>${g.color==='b'?opp:me}</b> ${g.result.split('-')[0]}</p><p><b>${g.color==='b'?me:opp}</b> ${g.result.split('-')[1]}</p>
<small><span>${o?o[1]:'Abertura livre'}</span><span>${Math.ceil(g.moves.length/2)} lances</span><span>${esc(g.reason||'')}</span><span>${new Date(g.at).toLocaleDateString('pt-BR')}</span>${g.delta!=null?`<span>Elo ${g.delta>0?'+':''}${g.delta}</span>`:''}</small></div>
<div class="ga"><button data-g="${i}">${ic('search')} Revisar</button><button data-f="${i}" aria-pressed="${!!g.fav}">${ic(g.fav?'check':'heart')} ${g.fav?'Favorita':'Favoritar'}</button></div></div>`}).join('')||'<p class="mut">Nenhuma partida aqui ainda.</p>'}
<div class="ctl"><button class="pri" id="mOk">Fechar</button>${C&&C.user?'<button id="mOut">Sair da conta</button>':''}</div>`);
$('mOk').onclick=closeModal;if($('mOut'))$('mOut').onclick=()=>{C.logout();closeModal()};
const q=a=>$('md').querySelectorAll(a);q('[data-t]').forEach(b=>b.onclick=()=>showProfile(b.dataset.t));q('[data-g]').forEach(b=>b.onclick=()=>open_(d.h[b.dataset.g]));
q('[data-f]').forEach(b=>b.onclick=()=>{const g=d.h[b.dataset.f];g.fav=!g.fav;store(d);showProfile(tab)})};
$('bHist').onclick=()=>showProfile()}
</script>
<style id="mobcss">
/* ===== MOBILE ESTILO APP CHESS.COM ===== */
#home,#np,#hjogar{display:none}
/* corrige as peças dos tabuleiros de prévia (setup e login), que estouravam o tamanho */
.mb i,.mini i{position:relative;overflow:hidden;min-width:0;min-height:0}
.mb i img,.mini i img{display:block;width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain}
.prev .mb{overflow:hidden;border-radius:8px}
@media(max-width:700px){
 :root{--bn:64px}
 /* navegação inferior */
 nav{background:#262421;border-top:1px solid #1d1b19;padding:6px 4px calc(6px + env(safe-area-inset-bottom))}
 nav button{color:#a09d98;font-weight:700;font-size:12px;gap:4px;background:transparent!important}
 nav button .i{color:currentColor;width:26px;height:26px}
 nav button.on{color:#fff}
 nav button.on .i{color:#fff}
 /* esconde o cabeçalho antigo em início, nova partida e partida */
 body.hm #side,body.np #side,body.gm #side{height:0;min-height:0;padding:0;border:0;overflow:visible}
 body.hm .brand,body.hm #bAcct,body.np .brand,body.np #bAcct,body.gm .brand,body.gm #bAcct{display:none}
 body.hm main,body.np main{display:none}
 /* início */
 body.hm #home{display:block}
 body.hm #hjogar{display:block}
 #home,#np{position:fixed;left:0;right:0;top:0;bottom:calc(var(--bn) + env(safe-area-inset-bottom));z-index:26;background:var(--bg);overflow:auto;padding:calc(10px + env(safe-area-inset-top)) 14px 110px;-webkit-overflow-scrolling:touch}
 .hh{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:52px;margin-bottom:10px}
 .hh .l{display:flex;align-items:center;gap:12px}
 .hh .r{display:flex;justify-content:flex-end;gap:6px}
 .hav{width:46px;height:46px;border-radius:7px;background:#e8e8e8;display:grid;place-items:center;overflow:hidden;padding:0;border:0}
 .hav img{width:100%;height:100%;object-fit:cover}
 .hav svg{width:30px;height:30px;color:#9a9a9a;fill:none;stroke:currentColor;stroke-width:1.6}
 .stk{display:flex;align-items:center;gap:4px;font-weight:800;font-size:20px;color:#fff}
 .stk svg{width:30px;height:30px;color:#8a8886;fill:#8a8886;stroke:none}
 .stk.hot svg{color:#f2994a;fill:#f2994a}
 .hlogo{display:flex;align-items:center;gap:6px;font-weight:800;font-size:23px;letter-spacing:-.5px;color:#fff}
 .hlogo b{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:var(--acc)}
 .hlogo svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2.2}
 .hic{background:transparent;border:0;padding:6px;min-height:44px;min-width:44px;color:#9fd35f}
 .hic svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 .hbn{display:grid;grid-template-columns:132px 1fr;gap:14px;align-items:center;width:100%;text-align:left;background:transparent;border:0;padding:0;margin:6px 0 18px;font-weight:400}
 .hbn .mb{grid-template:repeat(8,1fr)/repeat(8,1fr);width:132px;height:132px;border-radius:8px;overflow:hidden;box-shadow:0 4px 12px #0008}
 .hbn .mb i{display:grid;place-items:center;min-width:0;min-height:0}
 .hbn .mb img{width:100%;height:100%}
 .tag{display:inline-block;background:#e5392f;color:#fff;font-weight:800;font-size:15px;letter-spacing:.5px;padding:4px 10px;border-radius:4px;margin-bottom:8px}
 .hbn strong{display:block;font-size:19px;line-height:1.25;font-weight:800;color:#fff}
 .hrow{display:flex;gap:12px;overflow-x:auto;margin:0 -14px 22px;padding:0 14px;scroll-snap-type:x mandatory;scrollbar-width:none}
 .hrow::-webkit-scrollbar{display:none}
 .hc{flex:none;scroll-snap-align:start;border-radius:16px;position:relative;overflow:hidden;text-align:left;border:0;padding:0;font-weight:400}
 .hc.big{width:min(76vw,300px);height:152px;background:radial-gradient(circle at 78% 30%,#4f8a3a,transparent 55%),linear-gradient(135deg,#25451f,#17301a);box-shadow:0 6px 14px #0006}
 .hc.big h3{margin:0;position:absolute;left:18px;top:14px;font:800 28px var(--sans);color:#fff}
 .hc.big .pw2{position:absolute;right:14px;top:10px;width:70px;height:70px;opacity:.95;filter:drop-shadow(0 6px 4px #0007)}
 .hc.big .pw2 img{width:100%;height:100%}
 .hc.big small{position:absolute;left:18px;bottom:14px;color:#cfe5c0;font-size:14px;font-weight:600}
 .hc.big .gb{position:absolute;right:14px;bottom:14px;background:#81b64c;color:#fff;font-weight:800;font-size:18px;padding:9px 18px;border-radius:9px;box-shadow:0 3px 0 #45753c}
 .hc.sm{width:min(44vw,170px);height:152px;background:var(--panel);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:12px;text-align:center}
 .hc.sm svg{width:48px;height:48px;color:var(--acc);fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
 .hc.sm b{font-size:17px;font-weight:800;color:#fff}
 .hc.sm small{color:var(--mut);font-size:13px}
 .hs{font:800 19px var(--sans);margin:0 0 12px;color:#fff;display:flex;justify-content:space-between;align-items:center}
 .hs button{background:transparent;border:0;color:var(--acc2);font-size:14px;padding:4px;min-height:0}
 .rbox{background:var(--panel);border:1px solid #1f1d1b;border-radius:18px;padding:12px;margin-bottom:24px}
 .rg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
 .rt{background:#302e2b;border-radius:8px;padding:12px 2px 10px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px}
 .rt svg{width:36px;height:36px}
 .rt b{font-size:14px;font-weight:700;color:#d8d7d4}
 .rt span{font-size:18px;font-weight:800;color:#fff}
 .rsum{text-align:center;font-weight:800;font-size:18px;padding:18px 8px 6px;color:#fff}
 .rlk{display:block;margin:6px auto 4px;background:transparent;border:0;color:#d8d7d4;text-decoration:underline;font-size:16px;font-weight:600;min-height:0}
 .hg{display:grid;grid-template-columns:44px 1fr auto;align-items:center;gap:12px;width:100%;text-align:left;background:var(--panel);border:1px solid #1f1d1b;border-radius:12px;padding:10px 12px;margin-bottom:8px;font-weight:600}
 .hg i{font-style:normal;display:grid;place-items:center;width:44px;height:44px;border-radius:8px;font-weight:800;font-size:18px;background:#4a4744;color:#fff}
 .hg i.V{background:var(--ok)}.hg i.D{background:var(--bad)}
 .hg small{display:block;color:var(--mut);font-weight:500}
 .hg .go2{color:var(--mut);width:20px;height:20px}
 .hempty{color:var(--mut);text-align:center;padding:16px;border:1px dashed #3b3936;border-radius:12px}
 #hjogar{position:fixed;left:14px;right:14px;bottom:calc(var(--bn) + env(safe-area-inset-bottom) + 10px);z-index:27;min-height:58px;border-radius:12px;background:#81b64c;border:0;color:#fff;font:800 28px var(--sans);letter-spacing:.3px;box-shadow:0 5px 0 #45753c,0 12px 24px #0008;text-shadow:0 2px 2px #0004}
 #hjogar:active{transform:translateY(3px);box-shadow:0 2px 0 #45753c}
 /* nova partida */
 body.np #np{display:block}
 .nh{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;height:52px;margin-bottom:14px}
 .nh button{background:transparent;border:0;color:#9a9893;padding:6px;min-height:44px}
 .nh button svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
 .nh h2{margin:0;text-align:center;font:800 23px var(--sans);color:#fff;display:flex;align-items:center;justify-content:center;gap:12px}
 .nh h2 svg{width:30px;height:30px;color:var(--acc2);fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 .tsel{position:relative;display:flex;align-items:center;justify-content:center;gap:12px;background:var(--panel);border:1px solid #1f1d1b;border-radius:12px;min-height:58px;box-shadow:0 3px 0 #1b1a18;margin-bottom:14px;font-weight:800;font-size:22px;color:#fff}
 .tsel svg{width:34px;height:34px}
 .tsel select{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:18px;cursor:pointer}
 .tsel .chv{position:absolute;right:18px;width:22px;height:22px;fill:none;stroke:#9a9893;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
 .npgo{width:100%;min-height:62px;border-radius:12px;background:#81b64c;border:0;color:#fff;font:800 27px var(--sans);box-shadow:0 5px 0 #45753c;margin-bottom:22px;text-shadow:0 2px 2px #0004}
 .npgo:active{transform:translateY(3px);box-shadow:0 2px 0 #45753c}
 .nb{width:100%;min-height:58px;display:flex;align-items:center;justify-content:center;gap:14px;background:var(--panel);border:1px solid #1f1d1b;border-radius:12px;box-shadow:0 3px 0 #1b1a18;margin-bottom:10px;font-weight:800;font-size:19px;color:#e8e7e5}
 .nb svg{width:30px;height:30px;color:var(--acc2);fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 .nb:disabled{opacity:.55}
 .nb small{font-size:12px;color:var(--mut);font-weight:600;border:1px solid #4a4744;border-radius:999px;padding:1px 8px}
 .nmore{display:block;margin:4px auto 10px;background:transparent;border:0;color:#9a9893;min-height:44px;padding:6px 20px}
 .nmore svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s}
 .nmore.open svg{transform:rotate(180deg)}
 .nx{display:none}.nx.open{display:block}
 /* partida: tabuleiro de ponta a ponta */
 body.gm main{padding:calc(4px + env(safe-area-inset-top)) 0 14px;gap:6px}
 body.gm .stage{width:min(100vw,calc(100dvh - 300px));min-width:0}
 body.gm #board{border-radius:0;box-shadow:none}
 body.gm .pl{padding:6px 12px}
 body.gm .av{width:36px;height:36px}
 body.gm #panel{border-radius:0;border-left:0;border-right:0;box-shadow:none}
 body.gm .ph{display:none}
 body.gm #status{min-height:38px;padding:8px 14px;font-size:14px}
 body.gm .bub{padding:6px 12px;gap:10px}
 body.gm .bub span{font-size:20px;display:grid;place-items:center}
 body.gm .bub svg{width:28px;height:28px}
 body.gm .bub p{padding:8px 10px;font-size:13px;border-radius:10px}
 body.gm #xb{padding:4px 12px}
 body.gm #moves{max-height:96px;min-height:60px}
 body.gm .gc{padding:10px 12px 12px;gap:8px}
 body.gm .tools{grid-template-columns:repeat(4,1fr);gap:6px}
 body.gm #gv .tools button{padding:8px 2px;font-size:20px;min-height:54px;border-radius:12px;background:#302e2b;box-shadow:0 3px 0 #1b1a18}
 body.gm #gv .tools .i{width:22px;height:22px}
 body.gm #gv .tools span{font-size:11px;font-weight:700}
}
</style>
<div id="home"></div>
<button id="hjogar" type="button">Jogar</button>
<div id="np"></div>
<script>
/* ===== MOBILE: início, nova partida e navegação no estilo do app do Chess.com ===== */
{
const MQ=matchMedia('(max-width:700px)'),B=document.body;
let scr=null,was={hm:false,np:false,gm:false},wasKey='';
const ic=(p,x='')=>`<svg viewBox="0 0 24 24" ${x} aria-hidden="true">${p}</svg>`;
const P={
 pawn:'<circle cx="12" cy="6.5" r="3.2"/><path d="M9 11.5h6M9.8 11.5 8.2 18h7.6l-1.6-6.5M6.5 21h11"/>',
 chart:'<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
 sl:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
 user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 flame:'<path d="M12 2c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 2 2s2-3 1-7z"/>',
 back:'<path d="m15 18-6-6 6-6"/>',go:'<path d="m9 18 6-6-6-6"/>',chv:'<path d="m6 9 6 6 6-6"/>',
 clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M10 2h4"/>',
 hand:'<path d="M3 8l4-3 5 3 5-3 4 3v7l-9 6-9-6zM8 12l4-4 5 6"/>',
 bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
 trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0z"/>',
 grad:'<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
 dice:'<rect width="18" height="18" x="3" y="3" rx="3"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/>',
 hist:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
 search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'};
const I=(k,c='')=>`<svg viewBox="0 0 24 24" class="${c}" aria-hidden="true">${P[k]}</svg>`;
const CI={
 bullet:'<svg viewBox="0 0 32 32"><ellipse cx="16" cy="16" rx="6" ry="12.5" transform="rotate(45 16 16)" fill="#f2c94c"/><path d="M6 26l6-6" stroke="#f2c94c" stroke-width="2" stroke-linecap="round" opacity=".6"/></svg>',
 blitz:'<svg viewBox="0 0 32 32"><path d="M19 2 6 18h8l-2 12 14-18h-9z" fill="#f2c94c"/></svg>',
 rapid:'<svg viewBox="0 0 32 32"><circle cx="16" cy="18" r="10" fill="#f4f4f3" stroke="#81b64c" stroke-width="4"/><path d="M16 18l3-6M13 3h6" stroke="#444" stroke-width="2.5" stroke-linecap="round"/></svg>',
 classical:'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="6" fill="#f2c94c"/><g stroke="#f2a93b" stroke-width="3" stroke-linecap="round"><path d="M16 2v4M16 26v4M2 16h4M26 16h4M6 6l3 3M23 23l3 3M26 6l-3 3M9 23l-3 3"/></g></svg>'};
const lbl=v=>{const[a,b]=v.split('+');return+a?a/60+(+b?' | '+b:' min'):'Sem relógio'};
const TCG=[['Bullet',['60+0','60+1','120+1']],['Blitz',['180+0','180+2','300+0','300+3']],['Rápida',['600+0','600+1','900+10','1800+0']],['Clássica',['3600+0']]];
const resOf=g=>g.color?(g.result==='1/2-1/2'?'E':(g.result==='1-0')===(g.color==='w')?'V':'D'):'';
function streak(d){const ds=new Set(d.h.map(g=>new Date(g.at).toDateString()));let n=0,x=new Date();if(!ds.has(x.toDateString()))x.setDate(x.getDate()-1);while(ds.has(x.toDateString())){n++;x.setDate(x.getDate()-1)}return n}
async function renderHome(){const d=load(),C=cl(),av=await idb(uid()+'av'),h=$('home'),sk=streak(d),mine=d.h.filter(g=>g.color),n={V:0,E:0,D:0};mine.forEach(g=>n[resOf(g)]++);
 const rows=d.h.slice(0,3).map((g,i)=>{const r=resOf(g);return`<button class="hg" data-g="${i}"><i class="${r}">${r||'•'}</i><span>${g.mode==='bot'?'Stockfish '+g.botElo:'Dois jogadores'}<small>${lbl(g.tc)} · ${Math.ceil(g.moves.length/2)} lances · ${new Date(g.at).toLocaleDateString('pt-BR')}${g.delta!=null?` · ${g.delta>0?'+':''}${g.delta} Elo`:''}</small></span>${I('go','go2')}</button>`}).join('');
 h.innerHTML=`<div class="hh"><div class="l"><button class="hav" id="hAv" aria-label="Perfil">${av?`<img src="${av}" alt="">`:I('user')}</button><span class="stk${sk?' hot':''}">${I('flame')}${sk}</span></div>
  <span class="hlogo"><b>${I('pawn')}</b>ProjectChess</span>
  <div class="r"><button class="hic" id="hRk" aria-label="Ranking">${I('chart')}</button><button class="hic" id="hSt" aria-label="Configurações">${I('sl')}</button></div></div>
 <button class="hbn" id="hBn"><span>${mini('r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R')}</span><span><span class="tag">STOCKFISH</span><strong>Desafie o Stockfish, de 100 a 3200 de Elo</strong></span></button>
 <div class="hrow"><button class="hc big" id="hTr"><h3>Treino</h3><span class="pw2">${pieceImg('N')}</span><small>${mine.filter(g=>g.mode==='bot').length} partidas contra bots</small><span class="gb">Jogue!</span></button>
  <button class="hc sm" id="hFr">${I('users')}<b>Com um amigo</b><small>No mesmo aparelho</small></button>
  <button class="hc sm" id="hCo">${I('trophy')}<b>Competitiva</b><small>Valendo Elo</small></button></div>
 <h2 class="hs">Ratings</h2>
 <div class="rbox"><div class="rg">${['bullet','blitz','rapid','classical'].map(c=>`<div class="rt">${CI[c]}<b>${CAT_N[c]}</b><span>${rating(d,c)}</span></div>`).join('')}</div>
  <div class="rsum">${mine.length?`${n.V}V · ${n.E}E · ${n.D}D`:'Jogue partidas competitivas para ver suas estatísticas'}</div><button class="rlk" id="hHow">Como funciona o Elo?</button></div>
 <h2 class="hs">Histórico de partidas${d.h.length?'<button id="hAll">Ver tudo</button>':''}</h2>${rows||'<div class="hempty">Termine uma partida para ela aparecer aqui.</div>'}`;
 const g=id=>h.querySelector(id);
 g('#hAv').onclick=()=>showProfile();g('#hRk').onclick=()=>showRank();g('#hSt').onclick=()=>settings();
 g('#hBn').onclick=g('#hTr').onclick=()=>setup('casual');g('#hFr').onclick=()=>setup('friend');g('#hCo').onclick=()=>setup('rank');
 g('#hHow').onclick=()=>{modal('<h2>Como funciona o Elo?</h2><p>Na Competitiva, cada vitória contra o Stockfish sobe seu Elo e cada derrota desce, conforme a diferença de força. Elo mais alto vale mais pontos quando você vence. Os valores ficam salvos neste navegador e na sua conta.</p><div class="ctl"><button class="pri" id="mOk">Entendi</button></div>');$('mOk').onclick=closeModal};
 if(g('#hAll'))g('#hAll').onclick=()=>showProfile('all');
 h.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>open_(d.h[b.dataset.g]))}
function renderNp(){const d=load(),el=$('np');
 el.innerHTML=`<div class="nh"><button id="nBk" aria-label="Voltar">${I('back')}</button><h2>${I('hand')}Nova partida</h2><span></span></div>
 <label class="tsel">${I('clock')}<span id="nTl">10 min</span><select id="nT" aria-label="Controle de tempo">${TCG.map(([n,l])=>`<optgroup label="${n}">${l.map(v=>`<option value="${v}"${v==='600+0'?' selected':''}>${lbl(v)}</option>`).join('')}</optgroup>`).join('')}</select>${I('chv','chv')}</label>
 <button class="npgo" id="nGo">Começar Partida</button>
 <button class="nb" id="nTr">${I('trophy')}Campeonatos</button>
 <button class="nb" id="nFr">${I('users')}Jogar com um amigo</button>
 <button class="nb" id="nBt">${I('bot')}Jogar com Bots</button>
 <button class="nb" id="nRk">${I('trophy')}Competitiva</button>
 <button class="nb" disabled>${I('grad')}Jogar contra o Treinador <small>Em breve</small></button>
 <button class="nmore" id="nMo" aria-label="Mais opções">${I('chv')}</button>
 <div class="nx" id="nX"><button class="nb" id="nRn">${I('chart')}Ranking</button><button class="nb" id="nHi">${I('hist')}Histórico de partidas</button><button class="nb" id="nVa">${I('dice')}Variantes</button></div>`;
 const g=id=>el.querySelector(id),sel=g('#nT');
 sel.onchange=()=>g('#nTl').textContent=lbl(sel.value);
 g('#nBk').onclick=()=>{scr=null};
 g('#nFr').onclick=()=>setup('friend');g('#nBt').onclick=()=>setup('casual');g('#nRk').onclick=()=>setup('rank');
 if(g('#nVa'))g('#nVa').onclick=()=>window.abrirVariantes&&window.abrirVariantes();
 g('#nRn').onclick=()=>showRank();g('#nHi').onclick=()=>showProfile('all');
 g('#nMo').onclick=()=>{g('#nMo').classList.toggle('open');g('#nX').classList.toggle('open')};
 g('#nGo').onclick=()=>{const v=sel.value,[a,b]=v.split('+').map(Number),elo=rating(load(),catOf(a,b)),c=Math.random()<.5?'w':'b',t=$('tc');
  if(![...t.options].some(o=>o.value===v))t.add(new Option(lbl(v),v));t.value=v;rk=true;pg.hidden=true;scr=null;vs={elo,color:c==='w'?'b':'w'};flip=c==='b';newGame()}}
$('hjogar').onclick=()=>{scr='np'};
function sync(){const m=MQ.matches,free=m&&pg.hidden,hm=free&&menuOn&&scr!=='np',np=free&&menuOn&&scr==='np',gm=free&&!menuOn;
 if(!menuOn&&scr)scr=null;
 B.classList.toggle('hm',hm);B.classList.toggle('np',np);B.classList.toggle('gm',gm);
 const key=uid();
 if(hm&&(!was.hm||wasKey!==key)){wasKey=key;renderHome()}
 if(np&&!was.np)renderNp();
 was={hm,np,gm}}
setInterval(sync,150);sync();
/* rótulos da barra inferior no celular, como no app */
const names=[['bPlay','Início'],['bAnN','Análise'],['bProf','Perfil'],['bSet','Ajustes'],['bAbout','Sobre']],orig={};
names.forEach(([id])=>orig[id]=$(id).querySelector('span').textContent);
const lab=()=>names.forEach(([id,t])=>$(id).querySelector('span').textContent=MQ.matches?t:orig[id]);
lab();MQ.addEventListener('change',()=>{lab();sync()});
document.addEventListener('click',e=>{if(e.target.closest('#side nav button'))scr=null},true);
}
</script>
<style>
#pg{background:var(--wall,radial-gradient(900px 420px at 80% -10%,#81b64c30,transparent),var(--bg))}
#pg .pw>*{animation:sobe .35s both}@keyframes sobe{from{opacity:0;transform:translateY(14px)}}
#pg .bx{border-radius:12px;border:1px solid var(--line);box-shadow:0 6px 0 #0003}
button{position:relative;transition:transform .12s,filter .12s}button:hover{filter:brightness(1.14)}button:active{transform:scale(.95)}
.onda{position:fixed;width:12px;height:12px;margin:-6px;border-radius:50%;border:2px solid var(--acc2);pointer-events:none;z-index:999;animation:onda .5s ease-out forwards}@keyframes onda{to{transform:scale(7);opacity:0}}
.pf{display:grid;gap:14px}.pf .bx{margin:0}
.pfh{overflow:hidden;padding:0!important}.pfb{height:150px;background:repeating-conic-gradient(#769656 0 25%,#5d7c44 0 50%) 0 0/64px 64px;background-size:64px;animation:anda 12s linear infinite}@keyframes anda{to{background-position:128px 0}}
img.pfb{width:100%;object-fit:cover;animation:none;display:block}
.pfi{display:flex;gap:16px;align-items:flex-end;flex-wrap:wrap;padding:0 18px 14px}.pfi img{width:120px;height:120px;margin-top:-44px;border-radius:10px;border:4px solid var(--panel);background:var(--raise);object-fit:cover;position:relative}
.pfi h1{margin:8px 0 0}.pfa{display:flex;gap:8px;flex-wrap:wrap;padding:0 18px 14px}
.pft{display:flex;border-top:1px solid var(--line);overflow:auto}.pft button{flex:1;background:none;border:0;border-bottom:3px solid transparent;border-radius:0;padding:13px;white-space:nowrap}.pft .on{border-color:var(--acc);color:var(--acc2)}
.pfr{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.pfr div{background:var(--panel);border-radius:12px;padding:14px;border-bottom:4px solid var(--acc)}.pfr b{display:block;font-size:30px}.pfr .i{color:var(--acc2)}
.pfw button{width:74px;height:46px;border:2px solid var(--line);border-radius:8px;color:#fff}
.pf{max-width:1050px;margin:auto}.pfb{height:130px;animation:none}.pfi{padding:24px;align-items:flex-start}.pfi img{width:160px;height:160px;margin:0;border:0;border-radius:6px;background:#e6e5e3}.pfn{flex:1;min-width:220px}.pfn h1{margin:0;display:flex;gap:10px;align-items:center}.pfn input{background:none;border:0;padding:12px 0;width:100%;color:var(--mut)}.pfn p{margin-top:28px}
.pfa{padding:0 24px 16px}.pfa[hidden]{display:none}.pft button{flex:none;padding:16px 18px}
.pfg{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:24px;align-items:start}.pfg>div{display:grid;gap:18px;min-width:0;align-content:start}#pg .pw:has(.pf),.pf{max-width:1240px}.pfm .bx{padding:22px}.pfm .gh{grid-template-columns:128px minmax(0,1fr) auto}.pfm .mini{width:128px;max-width:128px;margin:0;font-size:12px}.pfm .mini i{height:auto;aspect-ratio:1;line-height:1;min-width:0}.pfm .mini img{width:100%;height:100%}@media(max-width:560px){.pfm .gh{grid-template-columns:96px minmax(0,1fr)}.pfm .mini{width:96px}}.ct{text-align:center}.vz{display:grid;justify-items:center;gap:8px;padding:60px 10px;text-align:center;color:var(--mut)}.vz .i{width:36px;height:36px}
.tema{height:62px;border:0;border-radius:8px;color:#fff;font-weight:800;display:flex;justify-content:space-between;align-items:center;padding:0 8px 0 12px;background:linear-gradient(90deg,#262421cc,#0000),repeating-conic-gradient(#769656 0 25%,#bbbca6 0 50%) 0 0/62px 62px}.tema span{font-size:22px;line-height:28px}.lg{width:100%;padding:12px}
.fm{display:flex;gap:8px}.fm input{flex:1;min-width:0}.it{display:flex;gap:10px;align-items:center;justify-content:space-between;overflow-wrap:anywhere}
@media(max-width:800px){.pfg{grid-template-columns:1fr}.pfi img{width:100px;height:100px}}
@media(prefers-reduced-motion:reduce){#pg *,.onda{animation:none!important}}
</style>
<script>
{
const W={Padrão:'',Tabuleiro:'repeating-conic-gradient(#2f3a27 0 25%,#283121 0 50%) 0 0/120px 120px',Aurora:'linear-gradient(150deg,#14352f,#1e2247 55%,#3a1d45) fixed',Brasa:'radial-gradient(circle at 20% 110%,#8a3b12,#261a17 60%) fixed'};
const paint=async()=>{const k=localStorage.getItem('pc.wall')||'Padrão',img=k==='Foto'&&await idb(uid()+'wall'),v=img?`linear-gradient(#000a,#000a),url("${img}") center/cover fixed`:W[k];
 v?pg.style.setProperty('--wall',v):pg.style.removeProperty('--wall')};
paint();
addEventListener('pointerdown',e=>{if(!e.target.closest('button'))return;const o=document.createElement('i');o.className='onda';o.style.left=e.clientX+'px';o.style.top=e.clientY+'px';document.body.append(o);setTimeout(()=>o.remove(),500)});

/* ícone e mini tabuleiro próprios: os originais são locais de outro bloco */
const ic=i=>`<svg class="i"><use href="#i-${i}"/></svg>`;
const mini=mv=>{let X=fromFEN('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');for(const n of mv){const L=legal(X),m=L.find(x=>sanOf(X,x,L)===n.replace(/[+#]$/,''));if(!m)break;X=apply(X,m)}return `<div class="mini">${X.b.map((p,i)=>`<i class="${((i>>3)+i)&1?'d':''}">${p?pieceImg(p):''}</i>`).join('')}</div>`};
showProfile=async function(tab,filter='all'){
 const T={geral:'Visão Geral',part:'Partidas',est:'Estatísticas',post:'Postagens',amig:'Amigos',prem:'Prêmios',club:'Clubes'};
 tab=T[tab]?tab:'geral';
 const d=load(),C=cl(),P=C&&C.profile,id=uid(),name=P?P.username:'Convidado';
 const[ban,av]=await Promise.all([idb(id+'ban'),idb(id+'av')]);
 const get=(k,v)=>{try{return JSON.parse(localStorage.getItem(k+id))||v}catch(e){return v}},put=(k,v)=>localStorage.setItem(k+id,JSON.stringify(v));
 const am=get('pc.am',[]),po=get('pc.po',[]),st=localStorage.getItem('pc.st'+id)||'';
 const res=g=>g.result==='1/2-1/2'?'E':(g.result==='1-0')===(g.color!=='b')?'V':'D';
 const n={V:0,E:0,D:0};d.h.filter(g=>g.color).forEach(g=>n[res(g)]++);
 const days=new Set(d.h.map(g=>new Date(g.at).toDateString())),x=new Date();let serie=0;
 if(!days.has(x.toDateString()))x.setDate(x.getDate()-1);
 while(days.has(x.toDateString())){serie++;x.setDate(x.getDate()-1)}
 const born=(C&&C.user&&C.user.metadata&&C.user.metadata.creationTime)||(d.h.length&&Math.min(...d.h.map(g=>+new Date(g.at))));
 const F={all:['Todas',g=>1],fav:['Favoritas',g=>g.fav],online:['Ao vivo',g=>g.mode==='online'],bot:['Bot',g=>g.mode==='bot'],local:['Local',g=>g.mode==='local']};
 const none=(i,t,s)=>`<div class="vz">${ic(i)}<b>${t}</b><span>${s}</span></div>`;
 const rows=l=>l.map(g=>{const i=d.h.indexOf(g),opp=g.mode==='bot'?'Stockfish '+g.botElo:esc(g.opp||(g.mode==='online'?'Adversário':'Segundo jogador'));
  return`<div class="gh">${mini(g.moves)}<div><p><b>${opp}</b> ${g.result}</p><small>${Math.ceil(g.moves.length/2)} lances, ${new Date(g.at).toLocaleDateString('pt-BR')}</small></div><div class="ga"><button data-g="${i}">${ic('search')} Revisar</button><button data-f="${i}">${ic(g.fav?'check':'heart')} ${g.fav?'Favorita':'Favoritar'}</button></div></div>`}).join('')||none('pawn','Sem Histórico de Partida','Partidas finalizadas serão mostradas aqui');
 const box=(t,h)=>`<div class="bx"><h3>${t}</h3>${h}</div>`;
 const elo=`<div class="pfr">${[['bullet','zap'],['blitz','fire'],['rapid','clock'],['classical','trophy']].map(([c,i])=>`<div>${ic(i)} ${CAT_N[c]}<b>${rating(d,c)}</b></div>`).join('')}</div>`;
 const form=(k,ph,b)=>`<form class="fm" data-add="${k}"><input required maxlength="200" placeholder="${ph}"><button>${b}</button></form>`;
 const list=(k,l,e)=>l.map((t,i)=>`<p class="it"><span>${esc(t)}</span><button data-del="${k}:${i}" aria-label="Remover">${ic('x')}</button></p>`).join('')||e;
 const body={
  geral:()=>box('Partidas diárias (0)',`<p class="ct">Você não tem partidas diárias ativas. <button class="pri" id="jg">Jogar</button></p>`)+box(`Histórico de Partidas (${d.h.length})`,rows(d.h.slice(0,5))),
  part:()=>box('Partidas',`<div class="gtabs">${Object.keys(F).map(k=>`<button data-k="${k}" class="${k===filter?'on':''}">${F[k][0]}</button>`).join('')}</div>${rows(d.h.filter(F[filter][1]).slice(0,30))}`),
  est:()=>elo+box('Resultados',`<p>${n.V} vitórias, ${n.E} empates, ${n.D} derrotas</p>`),
  post:()=>box('Postagens',form('pc.po','Escreva algo','Publicar')+list('pc.po',po,none('info','Nenhuma postagem','Suas postagens aparecem aqui'))),
  amig:()=>box(`Amigos (${am.length})`,form('pc.am','Nome de usuário','Adicionar')+list('pc.am',am,none('users','Nenhum amigo','Adicione pelo nome de usuário'))),
  prem:()=>box('Prêmios',[['Primeira partida',d.h.length>0],['Primeira vitória',n.V>0],['10 vitórias',n.V>=10],['Série de 7 dias',serie>=7]].map(([t,ok])=>`<p class="it" style="opacity:${ok?1:.4}">${ic(ok?'trophy':'flag')} <span>${t}</span></p>`).join('')),
  club:()=>box('Clubes',none('home','Você não participa de clubes','Os clubes ainda não estão disponíveis no site'))}[tab]();
 const flag=P&&P.country==='BR'?'<svg viewBox="0 0 32 22" width="32" height="22" role="img" aria-label="Brasil"><rect width="32" height="22" fill="#4f9d4a"/><path d="M16 3 29 11 16 19 3 11z" fill="#f4d03f"/><circle cx="16" cy="11" r="4.5" fill="#24408e"/></svg>':esc(P&&P.country||'');
 const peao="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-3 -1 30 26' fill='%23888'%3E%3Ccircle cx='12' cy='6' r='4'/%3E%3Cpath d='M8 10h8l-2 2 2 7H8l2-7zM5 20h14v3H5z'/%3E%3C/svg%3E";
 page(`<div class="pf"><div class="bx pfh">${ban?`<img class="pfb" src="${ban}" alt="">`:''}<div class="pfi"><img src="${av||peao}" alt="Foto"><div class="pfn"><h1>${esc(name)} ${flag}</h1><input id="stx" placeholder="Insira um status aqui" value="${esc(st)}"><p class="mut">${born?`Entrou em <b>${new Date(born).toLocaleDateString('pt-BR',{dateStyle:'medium'})}</b> &nbsp; `:''}${am.length} Amigos &nbsp; <b>Online agora</b></p></div><button id="edit">Editar perfil</button></div>
 <div class="pfa" hidden><button id="eav">${ic('user')} Trocar foto</button><button id="ebn">${ic('flag')} Trocar banner</button>${C&&C.user?`<button id="sair">${ic('x')} Sair da conta</button>`:''}<span class="pfw">Fundo: ${Object.keys(W).map(k=>`<button data-w="${k}" style="background:${W[k]||'var(--raise)'}">${k}</button>`).join(' ')} <button data-w="Foto">Foto</button></span></div>
 <div class="pft">${Object.entries(T).map(([k,t])=>`<button data-tb="${k}" class="${k===tab?'on':''}">${t}</button>`).join('')}</div></div>
 <div class="pfg"><div class="pfm">${body}</div><div class="pfs">${box(`${ic('fire')} Série de ${serie} ${serie===1?'Dia':'Dias'}`,'')}<button class="tema" id="tm">O seu tema<span>♛♝♟<br>♚♞♜</span></button>${box('Amigos','<p class="mut">Busque amigos pelo nome de usuário.</p><button class="lg" data-tb="amig">Adicionar Amigos</button>')}</div></div></div>`);
 q('#edit').onclick=()=>q('.pfa').hidden=!q('.pfa').hidden;
 q('#stx').onchange=e=>localStorage.setItem('pc.st'+id,e.target.value);
 q('#eav').onclick=()=>file(async u=>{await idb(id+'av',u);showProfile(tab)});
 q('#ebn').onclick=()=>file(async u=>{await idb(id+'ban',u);showProfile(tab)});
 if(q('#sair'))q('#sair').onclick=()=>{C.logout();pg.hidden=true};
 if(q('#jg'))q('#jg').onclick=()=>setup('casual');
 q('#tm').onclick=()=>settings();
 qa('[data-tb]',b=>b.onclick=()=>showProfile(b.dataset.tb));
 qa('[data-k]',b=>b.onclick=()=>showProfile('part',b.dataset.k));
 qa('[data-g]',b=>b.onclick=()=>{pg.hidden=true;open_(d.h[b.dataset.g])});
 qa('[data-f]',b=>b.onclick=()=>{const g=d.h[b.dataset.f];g.fav=!g.fav;store(d);showProfile(tab,filter)});
 qa('[data-add]',f=>f.onsubmit=e=>{e.preventDefault();const k=f.dataset.add,v=f.querySelector('input').value.trim();if(v){put(k,[v,...get(k,[])]);showProfile(tab)}});
 qa('[data-del]',b=>b.onclick=()=>{const[k,i]=b.dataset.del.split(':'),l=get(k,[]);l.splice(+i,1);put(k,l);showProfile(tab)});
 qa('[data-w]',b=>b.onclick=()=>{const k=b.dataset.w,set=()=>{localStorage.setItem('pc.wall',k);paint()};k==='Foto'?file(async u=>{await idb(id+'wall',u);set()}):set()});
};

/* partida com amigo: mostra o nick e a foto dele, não o Stockfish */
const clock0=drawClk;
drawClk=function(){clock0();if(!vs||!vs.online)return;
 const o=vs.opp||vs.opponent||vs.friend||vs,nick=typeof o==='string'?o:o.username||o.nick||o.name||o.oppName||o.oppNick||vs.oppName||'Amigo',foto=o.avatar||o.photo||o.photoURL;
 const top=flip?'w':'b',P=cl()&&cl().profile;
 for(const[nm,av,k]of[['nTop','avTop',top],['nBot','avBot',top==='w'?'b':'w']]){const rival=k!==vs.color;$(nm).textContent=rival?nick:(P?P.username:'Você');
  if(rival&&foto){const im=new Image();im.src=foto;im.style.cssText='width:100%;height:100%;object-fit:cover';$(av).replaceChildren(im)}}};
}
</script>
<style>
.pc{transition:transform .08s ease-out}.pc.drag{transition:none}
.mate{position:absolute;width:12.5%;height:12.5%;pointer-events:none;z-index:6}
.mate.da{background:#81b64c80}.mate.perdeu{background:#d33b2e99}.mate.venceu{background:#81b64c66}
.mate b{position:absolute;right:-12%;top:-12%;display:flex;align-items:center;gap:4px;padding:0 1cqw;height:5cqw;min-width:5cqw;justify-content:center;border-radius:3cqw;background:#fff;color:#d32f2f;font:800 2.8cqw var(--sans,sans-serif);white-space:nowrap;box-shadow:0 2px 6px #0007;z-index:12;animation:some .35s cubic-bezier(.2,1.6,.4,1) both,vira .3s 1.8s forwards}
.mate.borda b{right:0}.mate.topo b{top:0}
.mate em{font-style:normal;font-size:3.8cqw;line-height:1}.mate.perdeu em{rotate:90deg}
.mate.venceu b{color:#5d9632}
.mate span{overflow:hidden;max-width:30cqw;animation:recolhe .3s 1.8s forwards}
@keyframes some{from{scale:0}}@keyframes recolhe{to{max-width:0;margin-left:-4px}}
.mate.perdeu b{--f:#d32f2f}.mate.venceu b{--f:#81b64c}@keyframes vira{to{background:var(--f);color:#fff}}
#fbk.bri::after{content:'BRILHANTE';position:absolute;left:calc(100% + 4px);padding:2px 6px;border-radius:6px;background:#1baca6;color:#fff;font:800 11px var(--sans,sans-serif);letter-spacing:.5px}
#fbk.bri.esq::after{left:auto;right:calc(100% + 4px)}
body[data-anim=off] .pc img{animation:none}
</style>
<style>
@media(min-width:1180px){main{grid-template-columns:auto 470px}#panel{height:calc(100dvh - 44px)}.stage{width:min(calc(100vw - 236px - 48px - 470px - 22px),calc(100dvh - 150px),860px)}}
body.rv #gv{display:flex;flex-direction:column;min-height:0;flex:1}body.rv #gv[hidden]{display:none}
body.rv #gv>.ph,body.rv #status,body.rv .gc,body.rv #aSum,body:not(.rv) #rvTop,body:not(.rv) #rvSum{display:none}
body.rv #moves{flex:1;max-height:none;min-height:180px;order:0}body.rv.sum #moves,body.rv.sum .rvb,body.rv.sum .rvbal,body.rv:not(.sum) #rvSum{display:none}
#rvTop{padding:0 16px}.rvh{text-align:center;font-weight:800;font-size:18px;padding:14px;margin:0 -16px 10px;background:#1f1e1b}
.rvc{display:flex;gap:10px;align-items:flex-start}.rvc>i{width:64px;height:64px;flex:none;border-radius:12px;background:var(--raise);display:grid;place-items:center}.rvc>i .i{width:38px;height:38px}
.rvbal{flex:1;min-height:76px;background:#fff;color:#222;border-radius:10px;padding:12px;font-weight:700}.rvbal em{float:right;font-style:normal;background:#e4e4e4;border-radius:4px;padding:2px 8px}.rvbal small{display:block;font-weight:500;margin-top:6px}
.rvb{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 8px}
.ic2{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;color:#fff;font:800 11px var(--sans);flex:none;vertical-align:middle}.ic2 .i{width:13px;height:13px}
#rvSum{padding:12px 16px;overflow:auto;flex:1}#rvSum table{width:100%;border-collapse:collapse;text-align:center;font-weight:700}#rvSum td{padding:7px 4px}#rvSum td:first-child{text-align:left}
.ac{display:inline-block;min-width:64px;padding:6px;border-radius:5px;background:#fff;color:#222;font-size:18px}
#rvSum button{width:100%;margin-top:12px;font-size:20px;padding:16px}
#rvG{position:relative;height:74px;margin:8px 16px;background:#4a4845;border-radius:4px;cursor:pointer;flex:none}#rvG svg{width:100%;height:100%;display:block}#rvG b{position:absolute;width:7px;height:7px;margin:-3.5px;border-radius:50%;pointer-events:none}#rvG u{position:absolute;top:0;bottom:0;width:2px;background:var(--acc)}
body:not(.rv) #rvG{display:none}
#an .ctl button{flex:1;min-height:48px}
.mvb{position:absolute;width:5cqw;height:5cqw;z-index:8;pointer-events:none}
</style>
<script>
/* ===== REVISÃO DA PARTIDA ===== */
(()=>{const T=[['Brilhante','!!','#1baca6'],['Ótimo','!','#749bbf'],['Melhor','★','#81b64c'],['Excelente','👍\uFE0E','#81b64c'],['Bom','✓','#95b776'],['Imprecisão','?!','#f7c631'],['Erro','?','#ffa459'],['Capivarada','??','#fa412d']];
const FIG={K:'♚',Q:'♛',R:'♜',B:'♝',N:'♞'},V={p:1,n:3,b:3,r:5,q:9,k:99};
const ic=k=>`<span class="ic2" style="background:${T[k][2]}" title="${T[k][0]}">${T[k][1]}</span>`;
const loss=i=>Math.max(0,st[i-1].turn==='w'?wp(rv.ev[i-1])-wp(rv.ev[i]):wp(rv.ev[i])-wp(rv.ev[i-1]));
function tipo(i){const c=rv.cls[i];if(c==null)return null;if(c>0)return[2,3,4,5,6,7][c];
 const m=mv[i-1],a=st[i-1],b=st[i],pc=a.b[m.f].toLowerCase(),cap=a.b[m.t],chance=a.turn==='w'?wp(rv.ev[i]):100-wp(rv.ev[i]);
 if(pc!=='p'&&V[pc]>(cap?V[cap.toLowerCase()]:0)+1&&attacked(b.b,m.t,b.turn)&&chance>=45)return 0;
 return i>1&&rv.cls[i-1]>=4?1:2}
const gv=$('gv'),moves=$('moves'),add=(id,onde,pos)=>{const e=document.createElement('div');e.id=id;onde.insertAdjacentElement(pos,e);return e};
const top_=add('rvTop',moves,'beforebegin'),sum=add('rvSum',moves,'beforebegin'),g=add('rvG',moves,'afterend');
top_.innerHTML=`<div class="rvh">Revisão da Partida</div><div class="rvc"><i><svg class="i"><use href="#i-bot"/></svg></i><div class="rvbal" id="rvF"></div></div><div class="rvb"><button id="rvE">Explicar</button><button id="rvM">★ Melhor</button><button class="pri" id="rvP">→ Próximo</button></div>`;
let visto=null,timer=0;
const parar=()=>{clearInterval(timer);timer=0;const b=$('aPlay');if(b)b.textContent='▶'};
const play=document.createElement('button');play.id='aPlay';play.textContent='▶';play.setAttribute('aria-label','Reproduzir');$('aN').before(play);
play.onclick=()=>{if(timer)return parar();if(rv.i>=mv.length)showPos(0);play.textContent='❚❚';timer=setInterval(()=>{if(!rv||rv.i>=mv.length)return parar();showPos(rv.i+1)},900)};
$('rvP').onclick=()=>showPos(rv.i+1);
$('rvM').onclick=()=>{const i=rv.i;if(!i||!rv.best[i-1])return;const u=rv.best[i-1];showPos(i-1);Eng.stop();drawArrow(u)};
$('rvE').onclick=()=>{const i=rv.i,k=i?tipo(i):null;if(k==null)return toast('Escolha um lance já analisado.');
 const t=['Sacrifício de peça que mantém a posição boa.','Aproveitou o erro do adversário.','É o lance que o motor escolheria.','Quase tão forte quanto o melhor.','Lance sólido.','Havia opção um pouco melhor.','Este lance piora bastante a posição.','Este lance entrega a vantagem ou a partida.'][k];
 $('rvF').insertAdjacentHTML('beforeend',`<small>${t} Queda na chance de vitória: ${loss(i).toFixed(0)}%.</small>`)};
g.onclick=e=>{const r=g.getBoundingClientRect();showPos(Math.round((e.clientX-r.left)/r.width*mv.length))};
function ui(){if(!rv){visto=null;parar();document.body.classList.remove('sum');return}
 if(visto!==rv){visto=rv;document.body.classList.add('sum')}
 const i=rv.i,k=i?tipo(i):null,n=mv.length||1;
 moves.querySelectorAll('li[data-i]').forEach(li=>{const j=+li.dataset.i,t=tipo(j),san=hist[j-1].replace(/^[KQRBN]/,c=>FIG[c]+' ');li.innerHTML=(t!=null&&t!==4?ic(t)+' ':'')+san;li.style.color=t!=null&&[0,1,2,6,7].includes(t)?T[t][2]:''});
 $('rvF').innerHTML=!i?'Vamos revisar a partida.':k==null?'Analisando…':`${ic(k)} ${esc(hist[i-1])} é ${k===5||k===6||k===7?'um'+(k===6?' ':'a '):''}${T[k][0].toLowerCase()}<em>${fmtEv(rv.ev[i])}</em>`;
 document.querySelector('.mvb')?.remove();if(k!=null){const{r,c}=disp(mv[i-1].t),e=document.createElement('div');e.className='mvb';e.style.left=`calc(${c*12.5+12.5}% - ${c===7?5:2.5}cqw)`;e.style.top=`calc(${r*12.5}% - ${r?2.5:0}cqw)`;e.innerHTML=ic(k);e.firstChild.style.cssText+=';width:100%;height:100%;font-size:2.6cqw';$('pcs').appendChild(e)}
 const pts=[];for(let j=0;j<=mv.length;j++)if(rv.ev[j]!=null)pts.push([j,j/n*100,40-wp(rv.ev[j])*.4]);
 g.innerHTML=(pts.length?`<svg viewBox="0 0 100 40" preserveAspectRatio="none"><path fill="#fff" d="M0 40${pts.map(p=>`L${p[1]} ${p[2]}`).join('')}L${pts.at(-1)[1]} 40Z"/><path stroke="#8886" d="M0 20H100"/></svg>`:'')+pts.map(([j,x,y])=>{const t=j?tipo(j):null;return t!=null&&[0,1,2,6,7].includes(t)?`<b style="left:${x}%;top:${y/.4}%;background:${T[t][2]}"></b>`:''}).join('')+`<u style="left:${i/n*100}%"></u>`;
 const lado=c=>{const L=[];for(let j=1;j<=mv.length;j++)if(st[j-1].turn===c&&rv.cls[j]!=null)L.push(j);
  return{n:T.map((_,t)=>L.filter(j=>tipo(j)===t).length),ac:L.length?(L.reduce((a,j)=>a+Math.max(0,Math.min(100,103.17*Math.exp(-.04354*loss(j))-3.17)),0)/L.length).toFixed(1):'–'}};
 const W=lado('w'),B=lado('b');
 sum.innerHTML=`<table><tr><td>Jogadores</td><td>Brancas</td><td></td><td>Pretas</td></tr><tr><td>Precisão (estimada)</td><td><span class="ac">${W.ac}</span></td><td></td><td><span class="ac">${B.ac}</span></td></tr>${T.map((x,t)=>`<tr><td>${x[0]}</td><td style="color:${x[2]}">${W.n[t]}</td><td>${ic(t)}</td><td style="color:${x[2]}">${B.n[t]}</td></tr>`).join('')}</table><button class="pri" id="rvGo" ${rv.done?'':'disabled'}>${rv.done?'Começar a Revisão':'Analisando…'}</button>`;
 $('rvGo').onclick=()=>{document.body.classList.remove('sum');showPos(0)}}
const rm=renderMoves;renderMoves=function(){rm();ui()};
summary=function(){ui()};})();
</script>
<style>.pc.oculta{opacity:0!important}body.nevoa:not(.rv) #moves{visibility:hidden}</style>
<script>
/* ===== VARIANTES (contra o Stockfish; não mexem no Elo) ===== */
(()=>{const M={colina:['Rei da Colina','Leve seu rei a uma das 4 casas do centro e vença na hora.'],xeques:['Três Xeques','Quem der o terceiro xeque vence.'],nevoa:['Névoa de Guerra','Você só vê as peças adversárias que as suas estão atacando.'],dama:['Caça à Dama','Capturar a dama adversária vence na hora.'],cacada:['Caçada','O primeiro a capturar 6 peças vence.'],sobreviva:['Sobrevivência','Chegue ao seu 30º lance sem levar mate e você vence.']};
let modo='';
const ativo=()=>modo;
const bt=[...document.querySelectorAll('.card')].find(b=>b.textContent.includes('Variantes'));
if(!bt)return;bt.disabled=false;bt.title='';bt.querySelector('.soon')?.remove();
bt.onclick=()=>{modal(`<h2>Variantes</h2><button data-mo="trio" style="display:block;width:100%;text-align:left;margin:8px 0;padding:12px;border:1px solid #d9b36c"><b>2 contra 1</b> <small>(online, 3 jogadores)</small><br><small>Crie um lobby, convide 2 amigos: dois controlam as mesmas peças contra um.</small></button>${Object.entries(M).map(([k,[n,d]])=>`<button data-mo="${k}" style="display:block;width:100%;text-align:left;margin:8px 0;padding:12px"><b>${n}</b><br><small>${d}</small></button>`).join('')}<div class="ctl"><button id="mClose">Voltar</button></div>`);
 $('mClose').onclick=closeModal;$('md').querySelectorAll('[data-mo]').forEach(b=>b.onclick=()=>{closeModal();if(b.dataset.mo==='trio'){window.Trio?Trio.abrir():toast('Entre na sua conta para jogar online.');return}escolher(b.dataset.mo)})};
function escolher(k){modal(`<h2>${M[k][0]}</h2><p>${M[k][1]}</p><button data-w="bot" style="display:block;width:100%;text-align:left;margin:8px 0;padding:12px"><b>Contra o Stockfish</b></button><button data-w="loc" style="display:block;width:100%;text-align:left;margin:8px 0;padding:12px"><b>Com um amigo no mesmo aparelho</b></button><button data-w="on" style="display:block;width:100%;text-align:left;margin:8px 0;padding:12px;border:1px solid #d9b36c"><b>Online com um amigo</b><br><small>Convite pelo botão Amigos, com códigos liberados para os dois.</small></button><div class="ctl"><button id="mClose">Voltar</button></div>`);
 $('mClose').onclick=()=>bt.onclick();
 $('md').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{closeModal();const w=b.dataset.w;
  if(w==='on'){modo='';window.VPREF=k;if($('fBar').hidden)$('fBtn').click();toast('Escolha um amigo e toque em Convidar. '+M[k][0]+' já vem selecionada.');return}
  modo=k;setup(w==='bot'?'casual':'friend');toast('Modo '+M[k][0]+': escolha o tempo e toque em Jogar.')})}
window.setVar=k=>{modo=k||''};window.VM=M;
window.abrirVariantes=bt.onclick;
document.addEventListener('click',e=>{if(e.target.closest('#cOn,#cBots,#cFriend,#bBot,#bMenu,#side button')){modo='';window.VPREF=''}},true);
function nevoa(){const on=ativo()==='nevoa';document.body.classList.toggle('nevoa',on&&!over);
 const eu=vs?(vs.color==='w'?'b':'w'):S.turn;
 els.forEach((el,q)=>el&&el.classList.toggle('oculta',on&&!over&&!rv&&!!S.b[q]&&colorOf(S.b[q])!==eu&&!attacked(S.b,q,eu)))}
const rm=renderMoves;renderMoves=function(){rm();nevoa()};
const mvV=doMove;doMove=function(m){const quem=S.turn;mvV(m);const k=ativo();if(!k)return;
 if(k==='nevoa'){if(vs&&quem===vs.color){last=null;renderHL()}return nevoa()}
 if(over||replay)return;const nome=quem==='w'?'Brancas':'Pretas';
 if(k==='colina'&&[27,28,35,36].includes(kingSq(S,quem)))return finish(`Rei no centro — ${nome} vencem`,'win',quem);
 const rival=quem==='w'?'b':'w',doRival=S.b.filter(p=>p&&colorOf(p)===rival);
 if(k==='dama'&&!doRival.some(p=>p.toLowerCase()==='q'))return finish(`Dama capturada — ${nome} vencem`,'win',quem);
 if(k==='cacada'){const n=16-doRival.length;if(n>=6)return finish(`Sexta captura — ${nome} vencem`,'win',quem);if(last&&S.b[last.t])$('status').textContent+=` · Caçada: ${n} de 6 (${nome})`}
 if(k==='sobreviva'&&quem===(vs?(vs.online?'b':vs.color==='w'?'b':'w'):'w')){const n=hist.filter((x,i)=>i%2===(quem==='w'?0:1)).length;if(n>=30)return finish(`Você sobreviveu 30 lances — ${nome} vencem`,'win',quem);if(n%5===0)toast(`Sobrevivência: ${n} de 30 lances`)}
 if(k==='xeques'){const n=hist.filter((x,i)=>i%2===(quem==='w'?0:1)&&/[+#]/.test(x)).length;
  if(n>=3)return finish(`Terceiro xeque — ${nome} vencem`,'win',quem);if(inCheck(S))toast(`${nome}: ${n} de 3 xeques`)}};
const fim=finish;finish=function(...a){fim(...a);nevoa()};
const rec=recordGame;recordGame=(...a)=>ativo()?undefined:rec(...a);
/* códigos (immortal/fantasma) nas variantes: se existe lance que vence na hora, a dica o mostra; senão vale o Stockfish */
const ev0=evalPos;evalPos=async function(s,d){const k=ativo();if(k&&!over){const me=s.turn,riv=me==='w'?'b':'w',cap=16-s.b.filter(p=>p&&colorOf(p)===riv).length,
  m=legal(s).find(x=>{const t=s.b[x.t];if(k==='colina')return s.b[x.f].toLowerCase()==='k'&&[27,28,35,36].includes(x.t);if(k==='dama')return t&&t.toLowerCase()==='q';
   if(k==='cacada')return cap>=5&&(t||x.e);if(k==='xeques'){const n=hist.filter((h,i)=>i%2===(me==='w'?0:1)&&/[+#]/.test(h)).length;return n>=2&&inCheck(apply(s,x))}return false});
  if(m)return{w:me==='w'?9990:-9990,best:uciOf(m)}}
 return ev0(s,d)};})();
</script>
<script>
/* garante que o botão Campeonatos sempre responda e diz o motivo se não abrir */
document.addEventListener('click',e=>{if(!e.target.closest('#cTour,#nTr'))return;
 if(typeof window.abrirCampeonatos!=='function'){e.stopPropagation();toast('Campeonatos não carregou. Recarregue com Ctrl+F5.','err');return}
 toast('Abrindo campeonatos…')},true);
</script>
<script>
/* ===== SONS DO JOGO (arquivos mp3 embutidos) ===== */
(()=>{const MP3={"capture": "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VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7lGRRj/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7lGRRj/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7lGRRj/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "castle": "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4PODAxYoY9QMtKuZib5kyF6T+dQqUuny48z8Z4mh/zSPM1dT4TfYSV4ceh/w0j5J+3++ln7mhIoEpJxMCRclVd61GkW4lIR0Q04VMzkpFtDUhJkNLP/7lERTjMIcEEMRmEhwRcIYY2cMRgbEKQ5mPSGRFYhfyZwM4BXenW7/kv1uSJg7UHfPSx7+e/z37ZZ//WEADQ0KAmYWjgZrx00HG4a4AMmECMeD/Y1kLpSKXM+MsgMlFVkoaghSyHhgI5Z5HDvU+Cq6g7nYlBV//ErhL/5V3/r/1akIAAKAo9IgpPJbqCKjT5BwjGgLFGTDpS8iEtMBdbOHgguDBGKBcMhYKgKCwHjA2MDYwD4yHi5AjUXUBgwQdHSy2WWWAwYKwyNNVX1V02/6qqqq4apKr+2///6aplitvqqG4AAHhafhxmKS4SUWYSERUexMxbCTlaZSGqYRDI0dKF1F1IH+DVU0000VX+qn/+hMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7lGR/D/MCISIrCRwyL8HE9S3pDEAAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "game-end": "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", "game-start": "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qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7lETECMILGUCbTxowPYHII2MmNgTMJRLhvMLg/YWhTJekIqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqAAAAAgSaSbpoOCuBCkGN0uQ6hQEgomQVzuGsSgq6JXSwKndZ2oGuo9UDWoGnxEDTxLI4LB2JQVDsSgqdKnRKdiUFcShqWBXEQMhqIgaOwaBo8oANJO0QizAi6xjEXyRdOE0RGSuC6voLEwyAF6GGqoUOAydJIrBVx4GcsrOg1uLPyKpZ+n+VqfpR8q4NLcIv/yx7vw7VTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7lEScj/KSCUHoLxioQuGnoycJCAAAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "illegal": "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", "move-check": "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", "move-opponent": "SUQzBAAAAAABH1RFTkMAAAALAAADUHJvIFRvb2xzAFRYWFgAAAAjAAADb3JpZ2luYXRvcl9yZWZlcmVuY2UAYWFPNEtSaTBGdlNrAFREUkMAAAAMAAADMjAxOS0wNC0yMQBUWFhYAAAAGgAAA3RpbWVfcmVmZXJlbmNlADE3MjgwMDAwMABUU1NFAAAADwAAA0xhdmY1OC4yOS4xMDAAAAAAAAAAAAAAAP/7VAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEluZm8AAAAPAAAACAAADMAALS0tLS0tLS0tLS0tS0tLS0tLS0tLS0tLaWlpaWlpaWlpaWlpaYeHh4eHh4eHh4eHh6WlpaWlpaWlpaWlpaXDw8PDw8PDw8PDw8Ph4eHh4eHh4eHh4eHh////////////////AAAAAExhdmM1OC41NAAAAAAAAAAAAAAAACQFIAAAAAAAAAzAtT5aKv/7lGQAAAMuIUgFayAAK2EmYaGMAJEU9125jAAQuwqiQzMAAAKBMONMiRAxccEGgZG+hG8YGaAIFGECGECAIIpAvuYcWNBzBFD13PGMHPqKFkErHpVO683L6en7UjEsxjEYsf/4fXjFJYwwpKSxz/zzzzz1SRuN05+UB8H3gg6T/8uCAYWD9QIYfBhERE67ogQAAAAAEID8EAQEgIAgCEEHfwQDGUBAEAQDAPg+D7xGH9IY/w+CQAAADI5JdpbbpbaAA6ZYAyFXcEJHokDzFGi4UgYCWvUwVkiD+QCq6Qw3DURd0BvR8QkCDqEaC7LXQsQ63sPrTb63cmOV7tyG4BZNI11OFLIBpuRqKT0omsb+dWW009nVva12rhMZ2b9JrePNfrW62s/1v/yw3j2xcq5Zdu43L3/+sP/7OrXSQ/TYzBRhgwB+cNUE5DhqY37f9Qhl6TaNDQCwPUBsEhaHyIG6A7y2XugnQNP4Q/j1BxCQPCczIQTPDZMuHMBjQyiQjP/7lGQJjNPiKEkPcyACLuIIwew8AIoIlyhs4KPAxYmiiYeZyGS3NUHMKCYwqvDo7SNQiAxKEDC5qNKlwyuFjFJQOz0MVLmhRMolTXh10lb1NnLAApb2IpEuLVpazoxm9Y7lS61c7jV1l+td/mWXMv1u7h3Hnccd4//3KZ7gWKK9939/+xRsq2wb394K/IwMYbZO3RgwJAylIEDLLgg7reiSkjmmrAOykkUo3UuX1kOaz5CE3bHig8OR06alBWaySxVZIcUDKR8rDikyHAGkRsOqlBQpU8NBWVeKYp8l8qeGZa8TraA0eg9Q6l0FAMdkfVEMxr5nmdqaDQx6OYoiwKuBr5VjN38r5v9H+n1DJfSVgtfqCYpLDqrQj4YxS0RIMYgS1dxbGHQ5gljxHrUJ7Im5MEIL5ihz7tDB9GEUrS5HU240wEQKNNMoYhODIwGAtIEBjSYQYzw1yEK19oJR5BBLBkM0zQOdJgBFy2JHGYMd3EgyTLnmtX+GGE4QcsOq1//7lGQhDNKfHUcbKRyQNeKIgmHmdAncRRRM6wgBDgnhAawlmN3WW/56ThlS3o/0536GuLev1EgAEzGU4YLHnAo6LgSQLJKAjN3FEVC6QP0DRogvKGoIsjSMB1rOVY3I5HVJTZSbARMyQAAuYCkVZ4sAUQFGNVkXnCg48oJdr3MtBMAIg4HbdhMFwgwSDTgqPL4fyLTlmRLinLMxGcq4ABoeJa1LAs8AjYDVdX/160fzbaFoZt3/b7//m3wNAY8LRvNASMamBTswEUxqAxAY49USsiqQmZE0MIkIBD2AJEDtRkQYQMFrRV0Gqlp41ZB2jiiBQsu9rmx0DrUIQLaKqkAH6gpMGLJwUxgtEjalQxBxCVqr2+UmmesE4aNq3FctJLCRyhsH2ELayC6yREeAQkHFEciLLOGt3/2eSp9X/8toUjGaeY+14XcAooiDmGQHR+FZFkZklBmy5mBUBz0ANRgo4NGwEFRgONjNjmULFBxAwBj8pjDb/P8hHDubpsrf+//7lGRAhPI2E0cw2Eh4SmJoIGt4RAnQTxJMZYcA7YmhgZwZYLYoI3DgQLkKOSalQwaJUoUMtKtKoXSS2ZIdtlQcqLVrvAFZm0JdA71JBTJk5MQKDrWLxFsER0oVxUZoDTTMT8z3xjA1aETgNJNbzDdX9ztq1KoT0k3/V8upHd9W7t9tI1QvoBggqWFKAGKAoTWNM4s7CxNE00OggFpI5zgGlBUv6sCFjO2rjJ6V2OQ71EBCAbUDAMawUI9humtxtIpOlwVQLrbm7bVUg28LC39QEOS2tO3FeriUNhh5Pk2Jt+ASJVWlaCAJtPIkiqrQrRc1/1f9n6OvI/77W/7PU93VUwUPmDhQoBmbRpoAB9C4MAHQGhXWalM1M5McwYcc2JUSiIhgRIVUhwOcVq06mbhspVzUuNap7FzCxOWMIZyBdUGgzRqjSwJlIoYIOGSgxu9oKpJspAapqb80craHmTMHTcEgaTNqOMgGCewwAMgNLvjSEcHoZKJoBFiAEMqSU//7lGRhDPIKE0cZOEjoRgKIIG9YJgtYdv4N6MfBNgmgAaxoiBxileVTVwHF0k7Udt+atl9K3w7CREVE4CszCPov9H3opwsHM+DEUYLFjKNgc5QExpP3DUYxqOZROfFkk0EW0eUGzhtAwU/WA6PXnHJSmU4KoXZbgzjCGsI0/spaGxVKwiD8CtBORnkKmXf/p9aKqhYGBAaRHJjo+bMFgADNSMTUpkhIlmmHMHQUj+Mu6eQuIS5kWxngxhSwhFl7QiMJDZW261CEOECaNmTI5BeylYfALO9jrHN+24z5SxwMgMEwbLKRHiv/1fRZCiF5K4zEMOPMbgJkp7hh9F4CjHFPG9UGuJjocAiTyPTBNTMhgnQYNEVnBbYWk7EBqKItrpkCnTcZ2xCJydtaviQblRQmIRQNh8iVY/L7///oWUI3jBHHoTzKMQQzwANSYTiy8gCjT44O/w0k0QAOKfLxpHhHiTggAMVoqqGOmqg4LQExGvRx6oAhiVQbhTvjCNCp0f/7lGR3D/LPHT+DekJgUSKIAGNYGgp4TvwM7ySBOoofwZ1lQAOFyYsaCZ48DyC9NSP/+7xbQWDAQKFwJwEFAEuFeTKWC65yXHe0Ilhi4RjBBotBQc7yAE8j0ZAy5AhhC54XWWU+TO5Xm0+Ftik1+3UzpgKXSsRCMFSptoTcxdfuT//99W2W0XtMozMQBG/A4uMyneY4IU2asvmaheHkxAHDOsPGfxGqIEScUEkpAwQgOGuDDSTbxv7towXsLtDs99jKfJdirqh7muMoJHMieV//4/0Law5aCtKEPTqmTdDDbhzMDDHBDzcAtuMS2ONVS7MlEckMkRIcYNIEWZxUuwu2wQjKGKXVAXWFAoMxBhC0DICPTYKCJSATBEQlzx/mf/1/3PYOIjg6IcNMho0aTO2P9IEYgmEC0DOmTVNzHMDUhxYwZOQd14eOoEFMA64C6g7JUFXJWi9EFy1wYOn52rg16qGPmK47RP5exQWi/ZsvzPaVBUoMAsEmTmBrkmMJwP/7lGR+D/KAHr6DTB0QT4J34GspZgmsTvYM6wiJUgoewb5lAFATEikyILNlwwObxskgMwRrmMubjB+hnmUgFVAXzLeIRrcbdiDmtJqMNoH9np2ZtVd0owPCESgpCRxQFnS0twz//o0VuQowRswwQFOjLGwqoMeZK1xt0xmJJgV43yedBgYmYwVznEeZLRVbMMEDWmKgIRR4gMGQksacN/4RDwmEpyiQkQmoOftHkQkKgBeBaoQHJEAlIRwH2OzzT4grNEs8kTbyBM4DEA5RpGgFAYTFSQ4wMKS9dh1pkmhMXEE9s6dIbjxYkokFH3jE1IY//I//GJ9LX0xBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7lGSLD/IxFLYDWTJQSMJHAmMsOgAAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "move-self": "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", "notify": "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kEGBF5O0XXOLnJOn5ZOpkBMFiJAQlto2NaKiUUjVPDLtztDTZ5X5RaNigJmBwZKtsHp29rYBMBwqMJGmNmCsNiRIMpjEAqKHK0QmfVkGeNsmKiWnIxkmjp+mXkDGKgwn0GEAEeXtxcDjN4lDVgZMTJFpWQ1NUzOvcu4TqQF0jmSSPasAANyBDuKgPGEckoZ74cBuwRIwBpqQnogYwW4A7akAzWgUIZoyVX08YZA3LB0wnBQxrA8CAkux5y2LQqfKYBokaHa6SLE6yOpwjTjx8cCYqPJL0aDOp36f/tsp+ttk6zDu8OLHY/QJQobSKSGpIcYpvh7IXGkJGdz5JuhrnRMwdElZnxhiIGJSliTQAJRRRpxsmxqjc1ZOA9Rc8cG2/6x0AwwmgzjCJQeMfQgQxlqUwgHEakc2yKE4mZk6IR81yBczvVA6fsk34d821TAAgCIRYTHTbctoopIdRf/7lGRtD/LiFjwb3UjwQoJXkHMpYgpgYuwPdYOJRoqdwd0lkGdMm5mv9Dp1HW0c3t91//eGocr8ff4H9RTL2GMaBmCgdG/oIGUCDnHgZHKwJnLguHJDCGnhyGj6HGPjrHR0TmtpjHPtHCeBYEXaRVRluw04lITHBc0kUYZIFBS7+ByKUigIgERnAFax3RUx2ijPogMJAo0mzDQZPN9UE5s8zNB2OR4I4I1TlH01xHNilzsqs5J3NOGUnjAQRB1FVTUDJLSIiBJDGKGNIt6qFmQ0KGfkFP+EdxyQqY0sPOCQPTGgaR4gTGs+jXFlgxjDNdEDP08DTdsjgt+DYE5D1rAKNNAfMOAe+Ak5k6o2/tFTTTlP1nytaqxm1vVbLGzzeVroqwLjvF3Hm+bN+oDahNOYwGwq4OPjDgNbMJYxzyyaGi/ylHEJKH8KaJwPYe5ZFGXw0zoR6ocXzaIJoLRqjSi4vNmadrjcqjSgcNAyEhIaCrKB4qLNNRQWDwFFd4qj8f/7lGR5B7JSFDsDm0oyU8MHYGO6GEtQcnysvMsAvIgSVPw82VFf///+sVQQUmRsm4daURyGuUw5cqmSaKZSTpAQVGIgDII2WRRm4c6GKNUOo0GS4lUrSJV7SkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==", "premove": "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", "promote": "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mISsXjMfRyMx1Ho3BE7EVg+OUioxQlhkXTUlNxWZ12RoLlCSov/9AAFiAYMCZeWlISFCjENWRvkvRUwkMBNFRJnpqtaXi4auXSD6ESXHl0EfTzTbrf/7lGSKj8JZG78DWWHQS4PH4GMpLAoQcuQMZYkI+4yeDYYKEjBjlM7erBgdI8kx93qb//+MTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "tenseconds": "SUQzBAAAAAABH1RFTkMAAAALAAADUHJvIFRvb2xzAFRYWFgAAAAjAAADb3JpZ2luYXRvcl9yZWZlcmVuY2UAYWFPNEtsSXU1dlNrAFREUkMAAAAMAAADMjAxOS0wNC0yMQBUWFhYAAAAGgAAA3RpbWVfcmVmZXJlbmNlADE3MjgwMDAwMABUU1NFAAAADwAAA0xhdmY1OC4yOS4xMDAAAAAAAAAAAAAAAP/7VAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEluZm8AAAAPAAAAGwAAKUAADQ0NFxcXFyAgICApKSkzMzMzPDw8PEVFRU9PT09YWFhYYWFhYWtra3R0dHR9fX19hoaGkJCQkJmZmZmioqKsrKystbW1tb6+vr7IyMjR0dHR2tra2uTk5O3t7e329vb2////AAAAAExhdmM1OC41NAAAAAAAAAAAAAAAACQC9gAAAAAAAClArxTlTv/7lGQAAAM7YEOFAWAAJEAWEaAIABF1c3n49aIQsq5iQwBwAP///////////////////Yxmxn+xA0HeT4NDQ5KZuaHN733DDd8MYzm/e/QNDkmg7CYcVHeHsnkgBMEcvQJBMONNx2Ew0re/33sZy97GMqXvfe83N3EgPBMKwHgJixubwaGio7B2HF3At5z/g/p8H3wQ//X1Bi5WoEAQdyjgQOZQMQfHA+8QHP+XeUDAVIVQTYVAQwS//9oRRJAAH4k4Gc7BcPxji5m8zfs7OSMWPwQABDUdf5wEQdCqBz8fARFiWibde/H8oOB7NBCQPpb1Uiyrx7Gti7LouPs/9le98l47/+Ctj4JBy4ZTjcn/vfCrvmGMrfn0z7/7NDR77v/vvd/9773v2ffdfmhxd/72c1nwIb//+3//gT////////6N//n+hgAh///nmCIWz///b+PnkUUSG////9SZdpYH5s5/////0Ih4iah2XaxgABuUraXBjbUUknFCS3BGT//7lGQMARQCYNz/PWAGLWoZveAIAM01bWPniRPQsCjn/ACJMOJadCtSxzFATPpFp1h5124njtXdDjYdZ1EwJRUiWnIY+Led7ljt8tolLKTR/3a7plv//18trbX/xLfuv/5/2nLR/9ltbDr3T//8+3n/tU64vHaHxQnGvMZxGyKWnkHU5yjYXbPxVnnoQAAABJJGQAB5535JL8/Rv+//nv////RW/oRv/+Qjf0ZiUdP//9FBi4Z//2PJRD1DvMMqVsogQ8j9PETwuzGOY/j9HqPUlJ+nwtOTZI5KV7FrQxkdnMgVAupS8zeil/8qmKUpKVEyr/m1qX++rK1b/r6s1r+Sjcx811w2SzXs3NWzNZJQqHRpAC11a+HICoNVHXcYOjga5UAAAkKqX/+k+SdTqXv/6bf9P9tv9f/6WN/2p//a/+X////co5hMxrSe1Ls6aleIVWh2Z2NAACbYyRPS0D+CGqhyO0tDuMbFHZwqZsc3b2Ll5afWGf9ZGCELfjYZlf/7lGQYAQP3YNN56F12J6AKDQQiXo61iUGmDTeQv5BotBMKilmnlV/7p1UVnaOmGKb5Q9f4O/77vlaiVO2j/2b4bi8oIma7tq15gq9uI++7tFtXEJLxaKhWDJo41cSxwVG6J06cXPPOHm+k1Hhd11uziboAFo21kiQAA8wPrJAwJSICRXpvW/e/1u//mez/T0rDNv/qGlwo/iyJtttttbEexaVT8ci+RyyMQZAWRmaJOpdk+VTFLzp1x1rnrgqjMQon1cEh7icE8L/+H99dD5/4pf3X42rZeUqrDQsvWJm3bY0vKXSvrtZP/nyVftK6qjHzWxKhQbwq0IQyJURNqUsKwKqvmikrC2fn+zTQwk60AAYDbb61kkD/CH58aQ2FPg0oyX5jN15KXrbWc274I7W7v95ziX+tj9hVK//0E0eabtl1tskZAAHpiijOxijx10Pqx4nbFrLTUW+K4lYcZgsRnOI0VnEiCgq9lKwSrO6ZDO8P+yr7Kkt0PIlircpyvP/7lGQgAAPFYs5p5U10M8oqHQAiGo7BizunjXlQ0JOo9ACNEqSiOtt+jurQFkMrKh1Q11Q4qakvWyvC/utouDZ+CUKJ+s7XLCNsulKNy0uKlHnVEFxuKe3VetbWkBQMNttrGSQH8D9JREFR2NwrU2Rnc6GSl9F6fhKL/6f9dtv69W//V2/d3T///9OwJL7IQQpbdZbbY0SAPeC8QqKw7XKpRBRuN3WP6OoWMa7vGpaa36Z1uG5QH825G8i3wBfLpE4R9T5vk5Fg/lIULn+4UnqhSBOM8KaqpBC87kbQ5T3/NC18++7/o4x8WYlyPD3nWb6ewMl0bdUUxr5urEYu2TS8xH8jzDEgACjf/bupEC/iDiSWUwkTBgZ5+gMs+O6Ql0gr///ZQYUoyWIY8CdTy5B/pd2uq6Oz/+nxWhJJbLbZEQAB/yR83QaTAGeDoNeOHdTXb1cuzocoylRKrla0r4N//m+CIm/nmu21+K6bnqLlp4MhXr5t15uF7qrh7syV+//7lGQigAO8Y85tGQAENGX6PaCUAJT5d3H495IQ4wcpdwJgAh9RCc6vBkIa3T5g0PvGo5YjTnFh+YGA46CASGniYHAWGVJRANA/DsSKaHjD65hFcOHOUYAYDf/exkgZv8b/VoQsV2ZYQC8jo+yoPQsqu5D9LKpkFR6Z/Zv/vqHyCIq/V/o///vIq9ERMRETETEyzu/0kTRRKAAGIigNI0BNNKsQgA0U4SeTS5JIXc23mihVSmFkju1AGoEkApRE++1DfhgEnyoFYnMP54kM41aWTadGL+7Z/ut2eBOX5Un9fVL+mf/ijym6PMx4e7Z3T636YpT++YMKLrWmjNIGvfFb7pSlM7j2neXxrcsL6zfN/fcT3/zvOd/0zfd4E08BlVar+c0t6Ukpq97x5gx//6v//MbYUDDff37XWtohEkEAK6fXz/exGXIxQleoH0JcwsQFgBLixQNn0+6tOv1GpWe7anKT/av0SHit/VWcmqmYiG2saIBVSQHEphwawLXWAv/7lGQKAAPpW9x/YQAGKCAZ/eAIAI9ReVXnpQyYwijntBCKOpLJZSBEJm7gsRdXFwn+A4A1h7LjlVJkkw8Og7CEG05VofStjL2FjvbaeDsVXaU1WL8QV/112saHrHUITt0dVSu29Xfxc/qqk0zXyqbX//MkrUfV/ftzySKjBNDVkjp5QppWYhRWjqYuKoAAAsmliQIA/oVoatsmSYbGXafif5n/fIKQ/051ycp9n61AAczUKcViIiWlXZG4iAAAXp6pUM4sSiLqcKGrQ7jGMqQW5cMwcWurQsw3z60SK8XwLNANlpmWGb//a+ouGuo4jum/7vucklpr1ooWpnpmaVZr5Va8kRSryTf9rJNgG1T20h7sUdcNftTMdKALHB0QH0jvbkQgbHTysXtrTHDXGpQIBLLbJECAB6++ey0NkNAsH/L9Y3/8//z//nYz09P//1P9F1p9H//8zxmA78RCYVqVFgV1doiLYgAAK9f7NJgIvJFa0FkjVysrJSZgJWh1Uf/7lGQPgAPSX815A0xyMsrp3wgivgyFbTelGG+Y/6imtACJK6gyaCr/+qkXsCOktWF6r+DFQ+qWJHD0MK2WAaYatmNw6tSWW3+kXaMSits6y+q1EaJiHamhdgJNRWlFndtktnvWUwyQHJSTY2nXaaiKFwikTJWJVVEU3Lq4G9VAAAAkKu9/0QAP/7eZJGYfUvr3rMv6zZGA2v/9//ZJm8X5S/+jJP9FL/H//SNkOiT/qMtNiWSWyxokANQx+pwZicyNZO0tmPmvGnMzbsLY9Leg/kvO6oL/rej5oWCFGVjl9M3xWorXhM4UqwYzNFP+FemWj38GIWsjl6czI16a1S+8/goi83cgyHCWR8klSpTgUZbj/xGMgACWCWVlAAA7AMK/j1EcrFIOUCQrMEIu2yt/7KZFVbeU//2q7v3vC5G/9yoaVTeVjPv6u3/6URUEUD8BH9/DegwBJLLLGiAB0/CppjsY9hsZbZESzdzWxXFqQSX9vDClzikc2EgvPXLRaP/7lGQVAILBWs1o5h0UTgrprQRFrIx9XzO0EoAZC6kmtoJQAsl62R9+mpwr39O6Xh/+ULyQ6RZRnLlP/9Sf+euWSZg49W6kpG0zzrYpoG1zxImBAHKJbY0SAPGXh5mQPM5IGDRCCwQRxlqwjqa0mpVIqbsREp+GJ6nrhXMhWQ8OKdgrOZ5r6v6HLd21RXMn7Tu1t/5GWUBhWHHudqCYykeAAHJJJI0SAP/NAEhM2qclGWl2UQEnHnnYjmMquRDL0MesSUgxtjN5AHFqvPR1VRVzIrNUQdiNKQYyIhC1VynVY2POx0cuRXTnCV89VMx2RLiggS7o5A4KWVxAc6dk90C3W33nggstSIAH/j656erszsfVhgLMQ4gU9UNKo7/PYtC1srI1vR7LJV7vq3u9H++kZPKIuak1vvdEe2j/9hxiChmtkwnJUqBRhcLhht/vtZFEEgkbfXFl2l/W9/8cfqXzU2PZmmwpOXLp2jsQJIewA7RKIe5JzEUCBo4TCEG8Ef/7lGQcgAQIXdLuCWAETaeabcCUAJAVa4P5hZAYwYBo9wAgAskGlu4J5u3ZJ0/XL3vJCKecUektPH3KVHJvZVVHsra85R/54qYVPn2VT7PuZy9ZRqvF37JPtTa6+k3016s2aGpfB8v/////7wANgAANh/v/tbHG00CP8gR//6acXSAgujmvECsMUYfaIKwqLnYOsPJcexUQiGIfBw1tBMj+25zB6xApSvmoi2qiC7j9yjz0hMH0n9n8tUxUTTxEy7O7vtpagSAASA+a5Ial05fYIDr3L7wvYneGHq2IfmgcB4QDAMkTj1JlJuSCYN4EZWmmUIGZPg5oG0GMHTh2GIsqX3fLTzphqy9L/xS7P/j/+upvYyo//l3/7YQOH7699xcT/+a30/m5q2Vvijc+fNGf7L6+/++E2yTPRQBttcMLYNbZESiSAAFO1TJJgGz2oNK6QtJsE7jIWDT662auzjyOLt3axVzLvop8xZmZhpdmSWpEgArxJRAUMJzCYBXrnf/7lGQKgBPAWVl/PQAGLGAJ7+CIAA8RY1PnmPFYtKin/BCKuOYVymhnCoVLNkqg8oImZVrvZRUPihY6O7aDpFhGVm///GwzMMv7UlV///mJhF4j6VS0eLj4ifbFhYWXhihZueZym6X/XKb/6/l6mlQsVEUPhCDo4p1oMnUcSIoqaKG8bO91pggABweYn3dgACvmaUMYMVs+xEr17mf/qEHUn62mgGkNE1Fmdv3YhFVCRdexTREMsRDu7GQABO9TBOjIVxPhNmFElxiI5KtxvI6HRiUoKU5rdqBv+1JEcqqBiVV+2tXqpmZmZN511b5rHf9HVjqs3c0dFq5unVqm1Q1hs6HTjnVrIo86tmt+jsqlprCMLlKDUcAUEw+bgRAGACAKB8L8sF2/OmxlhAATEVVhO2t/k7jZgty8q9f+vl//K1+C5//XX6//5nycYv5n9W7f/ohA6yGL75tt/ttfmiQBvDk1tGO3OTmO5XgFOViVRSyLro61VVv0VGxaCpEwqf/7lGQTgAMmX9Fp6SrmMwNKDQBpWIv9jT+ljLHY450o9BMKgoJmIixHYrN/rL1KbmMdk+ilKjqciF2lQpLm2SRJk2/T+xjfos3qjKRWMZWYWGLOQ6srJcDLehkQ6aFEhIqsAADbbfWIgAPoMCaNXmZ7GShMfDQJo6uq9IX59rJvnQ5bivs/ynu/KRiQocXR//i6iXcsWja3bbWJEgeqVt/JIFQSH++N1S03e09bBQAQGrmIGJQ1iTwSXve8I1h/1eU8iOzeU1yqtA4trXqlVnqhnR2McrhgsAmlpa32Uvv/ZXKmjlV0LMhrP1dvRTStVLHao004AG2w3+1jSA/zZM7D87Vm+wjopJkDZEVHe4mVG7+p30/s3/aiECgh29Kl2d/4YFQRDRcWPIEdH/6lallstttiIAHMS+jLgcdakR8vffPNTL2IUBDT0SP1c63NmRccsvy9W3I19URqc5o6lnIcYL8hc5esnGosMKdeH5Ff/T/L7Pv3LrZnaHGFNsz0j//7lGQpAALwYs5pAR8mOQfKDQRibosRfz20MQARBx+n9oJQAlMEyGYJmg38Xbw9BgKBbtvtsySB5/TOeo2bHKRMSa7FRoCB/oXjPvM4jNs2DClSv03b/+d/2r//dWdDq4YIPpT/+qk76xLbbbtdY0gB6wXmGaFm/N9iHYgsjsvJFqcQ5RhIlQiOp3q/VNlOtks9VcpjuyFyWeYwdym0gZJEHRzNIroVFR99bN3//6o3RvVT77OxHOsl0IFqyL0DYqFwALbrfda0SB/oh00MLzK+JCjC4QLKoxooMmQBgexqkVVTK92kcyqno7f/1UUMIK/7W/+WWE0GqcRFVUf/0KUc0NrVUAVXVYAIYJZo21tjSRJJAZv/aVoCDRUh+n//uQ5GPNf/rEBy3zrdqyyztc5MCR2vuY6vbprc/7E3foFAPl96KX49uH5fLYu/8Rkao1zufFqnKncJ+WU9v7Hx6lm5+UUliG5f97DDd2/dxpN5dllPLs5ZKJZUpIcfjO/rf//7lGQ+AAWcX1V+IwSEXsnaTcCoAJBZaYP4xpAQvwArfwAiAp/b/ksqTmv7rv6f+H6v/b/8af8v1Ux7nr+9z/7eUz3dSvqx+Fu9UsU9vOksU8spLG///Yf//y6xsBsMNf9/v76K02GgiMaJeEhd+1z2FY1SLOFsgISQqadQmJiJVEIpGQHdHJxgFANhqFPkzzfz2aE0BYm9Ub9ql3SPwvZMpix4V/uNRufPdS7O56K/1/5lDzy2APT5GupmZm4e7mWeXf7WRpIlAEkQjVQI+un4E3hAbHcXByoX2kYILmKJEPlEnDDj3VTVOgthOGYvoJmSaRwnjzLyM6kgnZNZPRHwmGp02TWePoJtMnr2c4ZnvTQ/SUtAwMZuXxw1etH9akzc4gxgYMgeTV+rq/3QYxN3WdNFKu601uttXzLrAAaIaIAAaIUI382UgCCBY4cE6HG09Cr1ullsDQ7IO386Sd2Y/neL/0M9v/izPgapq6l3qJh7q2SASdNI4RJiEkFQ1//7lGQJgBM9Udp/PQAGMYeJz+CIAA0BeVfnjLHYuIAnNBCJehUJ/lgPIR5D1Sdxf+NGMNNaaamnkaENhyVf5ItC5TMzc/RK1f8ocsHVMcY2n//+V1vqV6+UZv++f2hm4n+TV9f4/+av/i4n//lfHku4V7hPSD/eSSgAADA4RU8iAAH/n8vX7F9Pv/0/vfVX2+v/83Jt6vdv/nMeOGg4DLVfSin1tY4ObPVKPEzMy0ROtiRIW8X66VVAvlAHS4nUpjK23KK8NgjKtUQKCoD6AilDFk1UBgEJjF+3ggJ1Ckx8NjIqAndSbLpHxuW7Nc0Oisv/lYxowDOW1EfaX///+hnKpZkzB4YHnEQBJxZYkcSFlO6AAJKBZGj8UasZ4vUFwBS9OX5DO3dQp65NGtP4hcTNA6JEjfSlhdn1hkNsyBJqlQJNLbtJESQB95dBGhLjNc2ofX1UNqtEzU/IEYHcFHQb8RJpsQ3zGNK636Aa72zLGuraWcySKKkA2dB0i4pSsv/7lGQfgRK4ME7pqCr0QMpJrQDiWovxjz+mmLUQvQ6m/ACJOMecK2AHi0OyylJ5UaaOnbyQNLMHW/FDbQAAJZBXGSAAp7uOtff+xaAINxvt0rnVnf3o7Bxit//7/ZmQg7d0Yyf/a0coRGFsdVYz//8pjL/noKIFOHVVHZOoSXXUbW2PrUs4YhJUTM2JA0MF/U6CttvhFM4fBelbsZLEc/vO0W+7lv5NcgaRzCxyqz//3e9TMyYuYg16Ns/iZ/eiuhXIxPq+T939J/2kOUPhAVHkUYUEE3Ie9iNRuKEAAAHmQCt/0lY7B/wLik/zSv36VBhw+dAaG/9bDbtyWfLCwubacu/77qC4CUSu/oUASWACy1tAAfspkQzWf/2bf2AlCuqDsdnWEIENSzWXIqROQPHVoiULY/p3dznEhU4/tPNobbmuhFqzspqG0djIapeQttcuz2Z+rcROYaK2YqCwkDPc+5qlR7CJgABBAJbWiQAFb6/9tVIcrO73QhUaFZmtof/7lGQ6BILaY83o4y0kNufpvQACBomJjzGggKsQ+p9mdFAV0hV0iSDrtS1v/stzmRqvTZvv+mxEW4yzHo1EPsofyIEAbsaIAHiF4VVTx4uYPCSrZCCCGJpqoYh7yHURZDHJVmRW/qRLFVvz//q7XVlMcXIzIzW19/lZ6bzUSEhzCFC0u7q10MtHbtun0EiyAC2NEAD/wZkd6oQSHkDkzyki7UQSnf5zuWFqYo4vKtHVU9fVWOKlL+U6f/zFYSBVoMaWc3ZuE/zyT1zbaesAAQQAbVskAf+P4f/5hIAgEkOQQ9FRKE6YIozLzWciul1EiHZ0LkdS//dZK1KsI1S0r77qpfIi7773/ur1b7pOGZLpXnFnd5A+hjjo7+AHgBKygAB/zNOhRWHBZxAyMprJazN1e9FiweNVqKlxdv+dnu6e9jrb9L0ZkBIQQVILOisn9SdLmVXavVCiYgJHOqc2fk5Jgd3eIiY/9jIJzpmjDnTt73X3pjB/e52IYEwJmb80k//7lGRZgEJtV01oJhUmRioZagQFWJkdg1vmYZ7wjJPotBAJYoQxLIBYlIeHAgDoYHjZmiOye+Swbq5xfnXu/bpgJDjBgeLFji/8rAef//n8QYYwRhZhWbRl+IEp4DXfRwxOatyixY5lDEOUkvbgmIuiHJmN13/dyiduRQ5K4AikTXYl4XgaY/k7DcvwdNIdt6CHIAS8VxZrzc/ACwjXF2M4YY38QlrK3uhmD1VCyAKfB/Ltj2B9o8Oz8zBMR0wgHixISAQHR27Z+ZnhfA/4AAu+lBCH/n5CtursTadn//oqGZXsyKGON/9f/f/r9ieo6Bnf/////+Nog+4jlTZiQRhZOCylIJkH2PelSFiERQAV4smkRCx++0aIUDbQoD+t7dz2pqJMbLutuUsnsJ49MUpHhQZBcR5oapi+EOT1o7lJTKEjGSppojfepZhmhLlTFGNMgIpQLwOcywnA7SgPkuoOZEng2GaUzISsaJzl+itcE3lbAQs/Iq2k3J1DbPgvhv/7lGRHgMYcYlRoyX4iHcTJ8wBioI0BX2HnmE3YxymlzACOsehhj0ExIoTACOCmAdFenmUWw0SThHwcAjIh4jiuLELAuzkEwOlHl4jEgP8kRNlgY7AyvtEd7IACIUUZmzuzG6/5772i3a52ZEDL///nyn/9H4RiqqZmHZ/rYiAMsIhqgOpiNJzgFtThLlEpXEsJBiltWtVVlFhMkQCczUk5WubP8xs5s76rZlmlqzG1ylL9NUMpkMZ/5al/ukK5UcrKX0Mb1Lfyl6/DClZwYC5WfMYKYMBPzIJNi+282uasgADg+/+/8/n///+WS/X//QYwIGQRxwhoEX2Xvlc55U/lL/k2EVFx7+P5eeNjzR36AAgAAGsbIAH/T///aigCKEMg7flE6f2o7NQ1t6BjH9W0q10R8v/0MaUTGsS8kUfyJK0Y2Yrf3lqrfVvMo/5+aRRqyJxSXfDjlzyqntRYTsJO2tsuRY6loAAAAAlsaJAGupwgJip7sqoX7nIqJmRmZ//7lGQ4DAK+YU7oojXUPEpZnQCikokZXSpgCRWRD6kmKACJO9ie/2b/6lYxX9CpM79umpJHWqu5Cdsn+Y3/kdIY5DA2anO3a5IkAADh1crqURNW9Socx/76mOpkNMmb/+pX1/qy0tXulwzhSZg3RzT764omxlfFZI9LmOKuHoqBUeLl213W9iCVAqEhYwzMLlQAzAlraABB9f/+MMImnJXBCTBhjn5SystDENORZMLP/o5xZFYOC/mr/tKrjpELskRcr0/8z0/yDpw5O9Hp3W4KNcerSv/oQADSHGWyXektG1vkMhELVRa6o7pRU+nkFqyik9WKznS9/sPMUBMsXu1JR5uLvZYla7fu+6b/4gyyy2D5FP+8uDx1J6ShvNWAAIAAJbIiQv/B06ksd040jtciUVDsyxcwqE1RUKZESX79RNlVUN/N/12SIBEw0aOUiTOVG1v//9bZTihEWo5hosFXqMM7PELwZoMtsQAHfZ3Wm9fY9wfbFbzP4Bgg0L4Mdv/7lERVjEJJW8oYAkViSsuJnQQFWMjNPS5gGFURGiul6BAVYzghTlvnw+YNFPX7lBnFOUjf9f/SIIEMgMh3Kj6ZTk3len/kUSOWTDMi0TsSE3s6wA7bGSAf/O5yACc72Vzi7VMUXZ6pqRXKVBFSo88lEUi/9BptWbbqyX72UyufrdbRTs1V/e7bf3qmKRU+UrlFgSLgLGe7xW6/6oACmrqIMzv40pm/ZRFnlRBCyOrypPT+7AKQhDE/9X6fmrEsiyi56V7mJbzizL7etba33f7/nabizJWZu/p5Py5R9fnv1gnfwAAA5I0AAPQLKGWnOx2qwUyur8a6PUpWYtra6E/+V7P35C09m3xAc4sCCRRYRxxaiCTmIa206Gqv0QTjcHDofZbKqkZEqjq7WpEZI2SAHnaak12bYHERbbGH6qRVD3Mnc9v+jlrZ8mqCRRffV1tphCAI4otdJw7v/JbN379p/8f987TiGFkJEzud7M7B0VNfXJb/Z6fdL9qPKxD3VP/7lGRzDNJMWMmYBTViSgvZSgBFlojlXShgCNWRFCukzAEasVyqY8ZwzGTzt/5T6P+hERvM28QyqGS5rZiiSOZF67/Pv88qX5n//7wTjUkBwIhnffGLfbjXinCR99WXWoADr+n1YrmZLVSXUGOK7K1FaT/nIcdTnb1OgEdOn9QIgGIDCAoIzAIbCEmI5/e4+VNrYsUVUYAwsgSdHZ0JEA8jNsTbkJGoi73EADt+T9HHcpbVIUkxDmdooZWGzIT/oDHdd/Sg5kb+2psUTQNDY6i5bP26n3fn/c7+d+f93c9FCkxPRzv8gwv7OZkG07i1GkAAFyob/0crXW+zXs1lPdrUQ3/uoZnxy5codGdP7askxU1UD8ns0/fcf7h//m7b/KNev/swojm08tpK/1qtI5jySvpJrPdfrkJLD2sAC6G//RHOn7sNOSoLVTtpc/+hDo5zCR/1Xb+642aBRVkGPA6x/f7w73ffKt3H8+jP0IRFWanoOOVbPvq4x7qDonSqG//7lGSRDMJMYMkYAi1wRytpIwBGrAlldyBgCTWBEa2kjAEisGxAApRH/RUMl4ZupjMV0lO5ZHZ/+pXmI371lbtz6w0kIT40NT4dX5WtNxv/fuVu/c//+C7SY9RYEDLfw37jcK2jfL7rp6+AasgAaJNIhuiXZGkSX83/3YYzEXt4Q7/7GoSiMJwyzpJnZHHKawPbnlN0qLm5m+4UxyBCHGFL266iEMYmESpHe3ZaKuBHAAB7rt5vzs/m0Y7/9AhnQyt9ZK9HtRCaNCqF0DQR4ezjkW7gZCP+MqbIgeNbmfGKIrE27WcPqmlfg1+k6DHcMm0xJAAB7//yWV/erJZGchCvrv/8zs5q0vlFN6O3XS6NEDDZ1zEnYjdHpo7hDX/9Oftm/Cv/vVuMnMFCFJnfkKl1h6pVveuz1oqJVgHAD/2Tkm7k/+iDGJ/SgqjJRLTrOSwfBBhdyCrk9L7e+LoKQr7lqM3ilf3+lRdRZ96KTMq+psHbR017yl1Jz333+KAIyP/7lGSujMI7WkiYAjXSRAtpAwBIyEhZYRxgCRkJJq2jjAEmsQAvSOzrZz6t6t/2UGGoV73ZUOFKxue9kwZbFD0c4x9RMTrdWqaye/9SW1vq7zP7zhpG3Z81Fp+9bNfASQ/xZrD7e3UPCW9F8mn/sJHc7fScpAw+rNszc3PC2hHHwd6R0+TTx/Uc+jW06vbTzzre9WP8+ako6akEkOk6lXtt3KiD+V5bK7XcNS5eDB/7ui/pqn/mBVjGv6xNEXUuimRxS9jp0VtRgsTbCOMwT3I+vefIZDY5//0xRrAlKHx4M7WeVRXazYamwcxS4NKK1fv/28jf/T6UlBnOgiBRShVOHFjXFZVHD3O9mesToehwGiwkuzDnhLblttccxm6Aya1+6gvpNTbUu8+2T1nhN67hHArVYqYmtuWISXYH8zNVcJNwgM0aF8Sai0jO2Sn9Er6aDQHF3VdDoZznco/Ufkc+X6aH8aSFJ4/0IgQ4huskulLPaA9XU2Jcwb+Lqm3VN//7lGTQjcITX0YQAk6yRqtY0wBJ1kilfRQgCXyZCC2ixAKnWkzuuWdNJ5du08jV53Gvjd4iebVbTMWsR7Cg71N/M6vDh9e/Pee3rv8l1HjBKEDjmI+zQ+HXI847FRdhcbKs31IVc79SwJGJHtVYtpVbAYHO33d02q9NYs1tU+Mx8tqLViiscrZR4zzU6dprKSzV7hqbIdNVrr5tt9BV/8////////mv//p6o8gIYCQocQXvQoEYovQMbFSuvFoMDtCHkJhLLn0EqJBozsGlKCOsHNK7cv514ufXZlhclH9IV4SelW9Oaw8pTvQ2qnOEd763+2iqsur/Xv6fpp9ITEKlbNqIHGCgROrOI2Mqtt4KTF6hJd1XpjZXNDFVF8moMB/hxj7vrFVzB3AhNVr3jdcQmtLt7guzELiftc+I4abmqNNbez8d1mrrfgXjLGab+ylQRPYLjqaIpYqKDDhcXoJjc20vUjyQgNnQ9FQ5u0PjNmi69dn8Q5Z6lqUJ2TR7vv/7lGT2D/LhXsKABX5CVMvoYACv5EslfQgAFfrJYa8hQBEzkX8XFw/SpTpKNxGYQMj9tFdq8EfqTuixq3W7ca3G/T+/S2yr/9fciQ2ImsZx40DyjOcqkT5xI1lN9CVEi3xfW88G/OCoVVstMTtrfHrHrnFpWezjHrJa8v02P12+b1wqykjKCPJiHCrHfo1w/fqdy3SLbf3mandWn9//9f7o30aY/9Pm0Zx0SbCKExZbmXcMjxIo+t5ysqtL6SIt5YEiqFGmFE9RTHWA8mxeLRkw3YaswVy+tRvYdYzuinQ0kqSaWMlJ+G+n0D7NceRWLpzcJPl1NZ3af4ebia8bKtU0I/58zv5M1pCsVNuJWL9k0rvW/Xcs03S0/SMQTozAKcnBBKj8ZOTD9m1WtalWKq1yfWtPxXpDS9dgbMTFMVR6MglEUSUX7yYnWQlXatmB9uJ6s8ux5c3T0f/R/5v+kwiHXQTFVZa7irgUxXUqbD2xTu27CHG8P5OzVgM0z6DqDP/7lGTyj/K6XsGABX6yUCwYQADs8gstgwQAHfrJjbBggAO+sRZfnUKNl7Tftur3VrfOn2H6yzUX1FdWyXxmDNCa5m53rLC4wI8X4zCLAqEACUDWZ2mZGX//yKn8yNMJf///2pRI1B9NPMR1c9rEWsXTElFEiQQxQRw9BsDolFDxzLH/x0ylDHR6tWmYmHo4kYg9fmmJGoahIX4VEhoC/t//+30VHYwUKCOR41/V5sZWkmnCVsGiULAqNjgaIUp0VGjiNhqMGkJZJvNzclG83/3kqmyiQrJpHTqBtzUZKpKPQrLuJiEscRuWTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7lETuCdK/Xz+AAWcCUyu4EACv1knBWuWgBRNBMC3cCAEnUVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ=="};
const buf={};let eu=true;
Object.assign(EV,{illegal:['Lance ilegal'],premove:['Pré-lance'],tenseconds:['10 segundos']});
const ARQ={capture:'capture',check:'move-check',checkmate:'',castle:'castle',promotion:'promote',victory:'game-end',defeat:'game-end',draw:'game-end','game-start':'game-start',notification:'notify',illegal:'illegal',premove:'premove',tenseconds:'tenseconds'};
loadSounds=async function(){if(!actx)return;await Promise.all(Object.keys(MP3).map(async k=>{if(buf[k])return;
 try{const r=await fetch('data:audio/mpeg;base64,'+MP3[k]);buf[k]=await actx.decodeAudioData(await r.arrayBuffer())}catch(e){}}))};
let fimMate=false;
snd=function(name,force){if(name==='game-start')fimMate=false;if((name==='victory'||name==='defeat')&&fimMate){fimMate=false;return}if((!cfg.sound&&!force)||!EV[name])return;const a=name==='move'?(eu?'move-self':'move-opponent'):ARQ[name];
 if(a&&actx&&buf[a]){mix.gain.value=cfg.master*cfg.fx;const src=actx.createBufferSource();src.buffer=buf[a];src.connect(mix);src.start()}};
const mm=marcarMate;marcarMate=function(v){fimMate=true;snd('victory');mm(v)};
const dm=doMove;doMove=function(m){eu=!vs||S.turn!==vs.color;dm(m)};
const ts=toast;toast=function(t,k,...r){if(k!=='err')snd('notification');return ts(t,k,...r)};
if(actx)loadSounds()})();
</script>
</body>
</html>
