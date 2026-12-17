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
</defs></svg>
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
        <button class="card main" id="cBots"><span class="ic"><svg class="i"><use href="#i-bot"/></svg></span><span><b>Jogar contra bots</b><small>Desafie o Stockfish, de fácil a mestre</small></span><svg class="i go"><use href="#i-go"/></svg></button>
        <button class="card" disabled title="Chega nas próximas fases"><span class="ic"><svg class="i"><use href="#i-grad"/></svg></span><span><b>Treinador<span class="soon">Em breve</span></b><small>Aprenda enquanto joga</small></span><svg class="i go"><use href="#i-go"/></svg></button>
        <button class="card" id="cFriend"><span class="ic"><svg class="i"><use href="#i-users"/></svg></span><span><b>Jogar com um amigo</b><small>Duas pessoas no mesmo aparelho</small></span><svg class="i go"><use href="#i-go"/></svg></button>
        <button class="card" disabled title="Chega nas próximas fases"><span class="ic"><svg class="i"><use href="#i-trophy"/></svg></span><span><b>Torneios<span class="soon">Em breve</span></b><small>Arenas abertas a todos</small></span><svg class="i go"><use href="#i-go"/></svg></button>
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
function snd(name,force){if((!cfg.sound&&!force)||!EV[name])return;const vol=cfg.master*cfg.fx;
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
function renderCo(){let h='';for(let i=0;i<8;i++){const col=cfg.bt?'var(--d)':'';
  const lightAt=(r,c)=>(r+c)%2===0;
  h+=`<span class="lb" style="left:0;top:${i*12.5}%;color:${lightAt(i,0)?'var(--d)':'var(--l)'}">${flip?i+1:8-i}</span>`;
  h+=`<span class="lb" style="right:${(7-i)*12.5}%;bottom:0;color:${lightAt(7,i)?'var(--d)':'var(--l)'}">${'abcdefgh'[flip?7-i:i]}</span>`}
 $('co').innerHTML=h}
function renderHL(){let h='';const box=(q,cl)=>{const{r,c}=disp(q);h+=`<div class="h ${cl}" style="left:${c*12.5}%;top:${r*12.5}%"></div>`};
 if(last){box(last.f,'last');box(last.t,'last')}
 if(sel>=0)box(sel,'sel');
 {const X=rv?st[rv.i]:S;if(inCheck(X))box(kingSq(X,X.turn),'chk')}
 for(const m of lg)box(m.t,S.b[m.t]||m.e?'ring':'dot');
 if(pre){box(pre.f,'pre');box(pre.t,'pre')}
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
 els[m.t]=el;place(el,m.t);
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
 if(winner){const ke=els[kingSq(S,winner==='w'?'b':'w')];if(ke){ke.classList.add(cfg.anim?'shake':'x');setTimeout(()=>ke.classList.add('fall'),cfg.anim?500:0)}}
 setTimeout(()=>{const lost=vs&&winner===vs.color;snd(kind==='win'?(lost?'defeat':'victory'):'draw');if(kind==='win'&&!lost)confetti();
  modal(`<h2>${kind==='win'?(vs?(lost?'Você perdeu':'Você venceu'):'Fim de jogo'):'Empate'}</h2><p>${text}</p><div class="ctl"><button class="pri" id="mNew">Nova partida</button><button id="mClose">Ver tabuleiro</button></div>`);
  $('mNew').onclick=()=>{closeModal();newGame()};$('mClose').onclick=closeModal},winner?900:350)}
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
 drag.moved=true;const el=els[drag.q],R=board.getBoundingClientRect(),s=R.width/8;el.classList.add('drag');el.style.transform=`translate(${e.clientX-R.left-s/2}px,${e.clientY-R.top-s/2}px)`});
board.addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;const el=els[d.q];if(!el)return;el.classList.remove('drag');
 if(d.pre)return preUp(d,e,el);
 if(d.moved){const ms=lg.filter(x=>x.f===d.q&&x.t===sqAt(e));if(ms.length)attempt(ms);else place(el,d.q)}else if(d.was)deselect()});
board.addEventListener('pointercancel',()=>{if(drag){const el=els[drag.q];if(el){el.classList.remove('drag');place(el,drag.q)}drag=null}});

/* ===== 12b. PRÉ-LANCE, SETAS E MARCAÇÕES ===== */
let pre=null,psel=-1,plg=[],marks=[],ad=null,toastT=0;
const UA=$('ua'),MC={g:'#4caf6a',r:'#e5655b',b:'#4f9be8',y:'#f0c264'};
function toast(t,k){const e=$('toast');e.textContent=t;e.className='on'+(k==='err'?' err':'');clearTimeout(toastT);toastT=setTimeout(()=>{e.className=''},2800)}
// Pré-lance: só contra o Stockfish, na vez dele. Casas calculadas pela geometria da peça (sem bloqueios), como no Lichess;
// na hora de jogar, o lance passa pelo gerador de lances legais existente e é descartado se ficou ilegal.
const canPre=()=>!!vs&&!over&&!pend&&!rv&&!menuOn&&S.turn===vs.color;
function preDests(q){const p=S.b[q],pc=colorOf(p),t=p.toLowerCase(),r=q>>3,c=q&7,o=[];
 const add=(rr,cc)=>{if(rr<0||rr>7||cc<0||cc>7)return;const x=rr*8+cc,v=S.b[x];if(v&&colorOf(v)===pc)return;o.push(x)};
 if(t==='p'){const d=pc==='w'?-1:1,sr=pc==='w'?6:1;add(r+d,c);if(r===sr)add(r+2*d,c);add(r+d,c-1);add(r+d,c+1)}
 else if(t==='n')for(const[dr,dc]of N)add(r+dr,c+dc);
 else if(t==='k'){for(const[dr,dc]of K)add(r+dr,c+dc);const base=pc==='w'?60:4;
  if(q===base){if(S.c.includes(pc==='w'?'K':'k'))o.push(base+2);if(S.c.includes(pc==='w'?'Q':'q'))o.push(base-2)}}
 else for(const dirs of t==='b'?[D]:t==='r'?[O]:[D,O])for(const[dr,dc]of dirs){let rr=r+dr,cc=c+dc;while(rr>=0&&rr<8&&cc>=0&&cc<8){add(rr,cc);rr+=dr;cc+=dc}}
 return o}
function preSelect(q){psel=q;plg=q>=0?preDests(q):[];renderHL()}
function setPre(f,t){pre={f,t};psel=-1;plg=[];renderHL()}
function preDown(e,q){const pc=vs.color==='w'?'b':'w';
 if(psel>=0&&plg.includes(q)){setPre(psel,q);return}
 if(pre)pre=null;
 const p=S.b[q];
 if(p&&colorOf(p)===pc){const was=psel===q;preSelect(q);drag={q,sx:e.clientX,sy:e.clientY,moved:false,was,pre:true};board.setPointerCapture(e.pointerId)}
 else{psel=-1;plg=[];renderHL()}}
function preUp(d,e,el){const t=sqAt(e);
 if(d.moved){place(el,d.q);if(t>=0&&plg.includes(t))setPre(d.q,t);else preSelect(-1)}
 else if(d.was)preSelect(-1)}
function runPre(){const my=gid,p=pre;
 setTimeout(()=>{if(my!==gid||over||pre!==p||!p||pend||rv||!vs||S.turn===vs.color)return;
  pre=null;const ms=legal(S).filter(m=>m.f===p.f&&m.t===p.t);
  if(!ms.length){renderHL();toast('Pré-lance descartado: não é mais possível.');return}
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
 const sec=Math.ceil(clk[k]/1000);if(clk[k]<=10000&&clk[k]>0&&sec!==lowSec)lowSec=sec;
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
const CL=[['Melhor','★','#8cc063'],['Excelente','!','#6fb3a0'],['Bom','✓','#9fb2a6'],['Imprecisão','?!','#f2c94c'],['Erro','?','#f2994a'],['Gafe','??','#eb5757']];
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
  put('pH',H.length?`<table class="tbl">${H.slice(0,15).map(g=>{const m=mine(g);return`<tr><td>${g.createdAt?g.createdAt.toLocaleDateString('pt-BR'):''}</td><td>${g.mode==='bot'?'Stockfish '+(g.botElo||''):'Dois jogadores'}</td><td>${CAT_N[g.category]||''}</td><td><span class="chip ${m||'N'}">${m||g.result}</span></td><td>${Math.ceil(g.plies/2)} lances</td></tr>`}).join('')}</table>`:'<div class="empty">Nenhuma partida salva ainda. Jogue logado para registrar o histórico.</div>')}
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
  const nv=Math.max(100,Math.round(me+(dev?8:32)*(sc-1/(1+10**((vs.elo-me)/400)))));d.r[cat]=nv;loc.delta=nv-me;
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
async function hint(auto){if(!vs||over||rv||S.turn===vs.color){if(!auto)toast('A dica vale na sua vez, contra o Stockfish.');return}
 if(rk&&!cheat()){toast('Na competitiva não há dicas.');return}
 const s=S;help=true;if(cheat())dev=true;try{const r=await evalPos(s,14);if(r&&S===s&&!over){if(ghost()){drawArrow(null);ghostSend(r.best)}else drawArrow(r.best)}}catch(e){toast(ENG_ERR,'err')}}
$('bHint').onclick=()=>hint();
$('code').onchange=()=>{if(cheat()&&vs){toast(vs.online?'Online, os códigos só valem no modo Códigos liberados.':'Modo dev ativo: esta partida vale 75% menos Elo.');hint(true)}else if($('code').value)toast('Código inválido ou partida sem Stockfish.','err')};
const mv0=doMove;doMove=function(m){drawArrow(null);mv0(m);if(!replay&&cheat())hint(true)};
const co0=renderCo;renderCo=function(){co0();if(!hist.length){help=false;dev=false;drawArrow(null);setTimeout(()=>{if(cheat())hint(true)},300)}};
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
 const hist_=d.h.length?d.h.map((g,i)=>`<button class="li" data-g="${i}">${new Date(g.at).toLocaleDateString('pt-BR')} · ${g.mode==='bot'?'Stockfish '+g.botElo+' · '+win(g):'Dois jogadores · '+g.result}${g.delta!=null?` · ${g.delta>0?'+':''}${g.delta} Elo`:''}</button>`).join(''):'<p>Partidas finalizadas aparecem aqui.</p>';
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
const mini=f=>`<div class="mb">${fromFEN(f+' w - - 0 1').b.map((p,i)=>`<i class="${((i>>3)+i)&1?'d':''}">${G[p]||''}</i>`).join('')}</div>`;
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
const FB={bri:['!!','#1baca6','Brilhante'],gre:['!','#8fb4d9','Ótimo'],best:['★','#81b64c','Melhor'],exc:['👍','#81b64c','Excelente'],good:['✓','#77915f','Bom'],dub:['?','#6f8ea8','Duvidoso'],ina:['??','#8a8886','Imprecisão'],mis:['??','#e0a526','Erro'],blu:['??','#ca3431','Gafe']};
const badge=document.createElement('div');badge.id='fbk';
const VAL={p:1,n:3,b:3,r:5,q:9,k:99};let lossPrev=0;
async function judge(a,b,m,g){const x=await evalPos(a,12),y=await evalPos(b,12);if(!x||!y||g!==gid||S!==b)return;
 const W=a.turn==='w',loss=W?wp(x.w)-wp(y.w):wp(y.w)-wp(x.w),best=uciOf(m)===x.best,pc=a.b[m.f].toLowerCase(),cap=a.b[m.t];
 const sac=pc!=='p'&&VAL[pc]>(cap?VAL[cap.toLowerCase()]:0)+1&&attacked(b.b,m.t,b.turn)&&(W?wp(y.w):100-wp(y.w))>=45;
 const k=loss<2&&sac?'bri':best&&lossPrev>=10?'gre':best?'best':loss<2?'exc':loss<5?'good':loss<8?'dub':loss<12?'ina':loss<20?'mis':'blu';lossPrev=loss;
 const[t,c,n]=FB[k],{r,c:col}=disp(m.t);badge.textContent=t;badge.title=n;badge.style.cssText=`left:${col*12.5+8}%;top:${r*12.5-1}%;background:${c}`;board.append(badge);say(`${n}${best?'':' · melhor era '+(x.best||'')}`)}
const mv1=doMove;doMove=function(m){const a=S;badge.remove();mv1(m);if(ui.fb&&!replay&&(!rk||cheat()))judge(a,S,m,gid)};
/* cartão do oponente e botões como no modelo */
const bub=document.createElement('div');bub.className='bub';$('status').before(bub);
const say=t=>{bub.innerHTML=`<span>${vs?'🤖':'👥'}</span><p>${esc(t)}</p>`};
const co1=renderCo;renderCo=function(){co1();if(!hist.length){badge.remove();lossPrev=0;say(vs?`Stockfish ${vs.elo} (${titleOf(vs.elo)}). Boa partida!`:'Partida a dois. Boa sorte!')}};
const undo=document.createElement('button');undo.innerHTML='↶<span>Voltar</span>';$('bRes').after(undo,$('bHint'));$('bHint').innerHTML='💡<span>Dica</span>';
undo.onclick=()=>{if(over||rv||!vs||rk||S.turn===vs.color||hist.length<2){toast('Só dá para voltar na sua vez, em partida sem classificação contra o Stockfish.');return}
 for(let i=0;i<2;i++){seen[key(S)]--;st.pop();mv.pop();hist.pop();S=st[st.length-1]}help=true;const z=mv[mv.length-1];last=z?{f:z.f,t:z.t}:null;sel=-1;lg=[];badge.remove();drawArrow(null);drawPieces(S);renderHL();renderMoves();setStatus('Lance desfeito')};
/* telas de modo */
setup=function(kind){const sel={tc:'600+0',c:'r'},bot=kind!=='friend',ranked=kind==='rank';
 const lb=v=>{const[a,b]=v.split('+');return+a?a/60+(+b?' | '+b:' min'):'Sem relógio'};
 const T={'⚡ Bullet':['60+0','60+1','120+1'],'🔥 Blitz':['180+0','180+2','300+0','300+3'],'⏱ Rápida':['600+0','600+1','900+10','1800+0'],'♜ Outras':ranked?['3600+0']:['3600+0','0+0']};
 const[ic,nm]={rank:['🏆','Competitiva'],casual:['🤖','Jogar com bots'],friend:['🤝','Jogar com um amigo']}[kind];
 page(`<div class="play"><div class="prev">${mini('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR')}</div><div class="bx"><h2 class="ct">${ic} ${nm}</h2><div class="bub"><span>♜</span><p id="tx"></p></div>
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
document.querySelectorAll('nav .sub button').forEach(b=>{const i={Sem:'🤖',Competitiva:'🏆',Ranking:'📊',Contra:'♟️',Com:'🤝',Meu:'👤',Histórico:'📁',Partidas:'📁'}[b.textContent.split(' ')[0]];if(i)b.textContent=i+'  '+b.textContent});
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
 user:svg('<rect x="2" y="2" width="20" height="20" rx="4" fill="#ddd"/><g fill="#888"><circle cx="12" cy="9" r="4"/><path d="M5 20q1-7 7-7t7 7z"/></g>')};
document.querySelectorAll('nav .sub').forEach(x=>x.remove());
const MENUS={bPlay:[['bot','Sem classificação',()=>mode(false)],['medal','Competitiva',()=>mode(true)],['pawn','Contra o Stockfish',()=>setup('casual')],['friend','Jogar com um amigo',()=>setup('friend')],0,['chart','Ranking',()=>showRank()],['folder','Histórico de partidas',()=>showProfile('part')]],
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
<script src="js/online.js"></script>
<script>import('./js/cloud.js').then(()=>{if(window.Cloud)Cloud.onChange(()=>{syncAccount();syncGate()});syncGate()}).catch(e=>{console.warn('Firebase indisponível:',e);gateFail=true;syncGate()})</script>
</body>
</html>
