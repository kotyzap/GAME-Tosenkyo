/* Tōsenkyō (from Konpira) · "Play full screen" walkthrough (Add to Home Screen): an animated phone with captions.
   One file for the game (prototype/a2hs.js) and the website (docs/a2hs.js, copied by deploy-site.sh).
   KonpiraA2HS(el, {lang:'en'|'cs'|'ja', platform:'ios'|'android', icon:'icon-180.png', page:'a2hs-page.jpg', wide:false})
   A finger moves to each button and taps it; the caption under the phone says what to do.
   Auto-plays while on screen, pauses off screen; with reduced motion it starts paused on still frames. */
(function(){
var TXT={
  en:{tabs:['iPhone','Android'],play:'Play',pause:'Pause',step:'Step',
    ios:{copy:'Copy',bm:'Add Bookmark',a2hs:'Add to Home Screen',find:'Find on Page',cancel:'Cancel',add:'Add',web:'Open as Web App',note:'An icon will be added to your Home Screen.'},
    and:{tab:'New tab',hist:'History',dl:'Downloads',bm:'Bookmarks',a2hs:'Add to Home screen',set:'Settings',cancel:'Cancel',add:'Add'},
    capIos:['Open the game in <b>Safari</b> and tap <b>Share</b> at the bottom.<small>iOS 26: tap ⋯ first, then Share.</small>',
            'Scroll down and tap <b>Add to Home Screen</b>.<small>Missing? Tap Edit Actions at the bottom and add it.</small>',
            'Tap <b>Add</b> in the top-right corner.',
            'Start Tōsenkyō from its new icon: full screen, no address bar.'],
    capAnd:['Open the game in <b>Chrome</b> and tap the menu <b>⋮</b>.',
            'Tap <b>Add to Home screen</b>.<small>Some phones say Install app.</small>',
            'Tap <b>Add</b> (or <b>Install</b>).',
            'Start Tōsenkyō from its new icon: full screen.']},
  cs:{tabs:['iPhone','Android'],play:'Přehrát',pause:'Pozastavit',step:'Krok',
    ios:{copy:'Kopírovat',bm:'Přidat záložku',a2hs:'Přidat na plochu',find:'Najít na stránce',cancel:'Zrušit',add:'Přidat',web:'Otevřít jako webovou aplikaci',note:'Na plochu se přidá ikona.'},
    and:{tab:'Nová karta',hist:'Historie',dl:'Stažené soubory',bm:'Záložky',a2hs:'Přidat na plochu',set:'Nastavení',cancel:'Zrušit',add:'Přidat'},
    capIos:['Otevři hru v <b>Safari</b> a dole klepni na <b>Sdílet</b>.<small>iOS 26: nejdřív klepni na ⋯, pak na Sdílet.</small>',
            'Sjeď dolů a klepni na <b>Přidat na plochu</b>.<small>Chybí? Dole klepni na Upravit akce a přidej ji.</small>',
            'Vpravo nahoře klepni na <b>Přidat</b>.',
            'Spusť Tōsenkyō novou ikonou: na celou obrazovku, bez adresního řádku.'],
    capAnd:['Otevři hru v <b>Chrome</b> a klepni na menu <b>⋮</b>.',
            'Klepni na <b>Přidat na plochu</b>.<small>Na některých telefonech Instalovat aplikaci.</small>',
            'Klepni na <b>Přidat</b> (nebo <b>Instalovat</b>).',
            'Spusť Tōsenkyō novou ikonou: na celou obrazovku.']},
  ja:{tabs:['iPhone','Android'],play:'再生',pause:'一時停止',step:'ステップ',
    ios:{copy:'コピー',bm:'ブックマークを追加',a2hs:'ホーム画面に追加',find:'ページを検索',cancel:'キャンセル',add:'追加',web:'Webアプリとして開く',note:'ホーム画面にアイコンが追加されます。'},
    and:{tab:'新しいタブ',hist:'履歴',dl:'ダウンロード',bm:'ブックマーク',a2hs:'ホーム画面に追加',set:'設定',cancel:'キャンセル',add:'追加'},
    capIos:['<b>Safari</b>でゲームを開き、下の<b>共有</b>をタップ。<small>iOS 26では先に⋯をタップしてから共有。</small>',
            '下にスクロールして<b>ホーム画面に追加</b>をタップ。<small>見つからない場合は、下の「アクションを編集」で追加します。</small>',
            '右上の<b>追加</b>をタップ。',
            '新しいアイコンから投扇興を起動。アドレスバーなしの全画面です。'],
    capAnd:['<b>Chrome</b>でゲームを開き、メニュー<b>⋮</b>をタップ。',
            '<b>ホーム画面に追加</b>をタップ。<small>機種によっては「アプリをインストール」。</small>',
            '<b>追加</b>(または<b>インストール</b>)をタップ。',
            '新しいアイコンから投扇興を起動。全画面で遊べます。']}
};

var CSS=
'.kp{--kp-a:var(--accent,#c8372d);display:flex;flex-direction:column;align-items:center;gap:12px}'+
'.kp-tabs{display:flex;gap:2px;border:1px solid currentColor;border-radius:99px;padding:3px}'+
'.kp-tabs button{border:0;background:none;color:inherit;font:600 13px/1 system-ui,sans-serif;padding:6px 14px;border-radius:99px;cursor:pointer}'+
'.kp-tabs button[aria-selected=true]{background:var(--kp-a);color:#fff}'+
'.kp-body{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}'+
'.kp-side{width:100%;max-width:30em}'+
'.kp button:focus-visible{outline:3px solid var(--kp-a);outline-offset:2px}'+
/* phone: everything inside is sized in em, 1em = phone width / 24 */
'.kp-phone{--w:var(--kp-w,240px);width:var(--w);font-size:calc(var(--w) / 24);aspect-ratio:9/19;flex:none;position:relative;'+
  'border:.7em solid #1b1512;border-radius:3.4em;background:#000;box-shadow:0 10px 30px rgba(0,0,0,.3)}'+
'.kp-scr{position:absolute;inset:0;border-radius:2.7em;overflow:hidden;background:#f2f2f7;color:#111;text-align:left;'+
  'font:500 1em/1.25 -apple-system,system-ui,"Segoe UI",Roboto,sans-serif;-webkit-user-select:none;user-select:none}'+
'.kp-scr *{box-sizing:border-box}'+
'.kp-L{position:absolute;inset:0;opacity:0;pointer-events:none;transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}'+
'.kp-L.kp-on{opacity:1}'+
'.kp-isl{position:absolute;z-index:30;top:.7em;left:50%;width:6.6em;height:1.9em;margin-left:-3.3em;border-radius:1em;background:#000}'+
'.kp-android .kp-isl{width:1.3em;height:1.3em;margin-left:-.65em;top:.75em}'+
'.kp-sb{position:absolute;top:0;left:0;right:0;height:3.2em;display:flex;justify-content:space-between;align-items:center;padding:0 2.2em;font-weight:700;font-size:.95em}'+
'.kp-bat{width:1.9em;height:.95em;border:.12em solid currentColor;border-radius:.3em;position:relative}'+
'.kp-bat:after{content:"";position:absolute;inset:.12em;right:.35em;background:currentColor;border-radius:.1em}'+
'.kp-pg{position:absolute;left:0;right:0;background:#1d1613 var(--kp-page) center/cover}'+
'.kp-t{transition:box-shadow .2s,background .2s}'+
'.kp-t.kp-hit{box-shadow:0 0 0 .25em var(--kp-a)}'+
/* finger */
'.kp-f{position:absolute;z-index:40;left:50%;top:92%;width:3.4em;height:3.4em;margin:-1.7em 0 0 -1.7em;border-radius:50%;pointer-events:none;opacity:0;'+
  'background:rgba(255,255,255,.5);border:.22em solid var(--kp-a);box-shadow:0 .3em 1em rgba(0,0,0,.4);'+
  'transition:left .75s cubic-bezier(.5,0,.3,1),top .75s cubic-bezier(.5,0,.3,1),transform .15s,opacity .3s}'+
'.kp-f.on{opacity:1}.kp-f.down{transform:scale(.72)}'+
'.kp-f.down:after{content:"";position:absolute;inset:-.3em;border-radius:50%;border:.2em solid var(--kp-a);animation:kpR .6s ease-out forwards}'+
'@keyframes kpR{to{transform:scale(2.2);opacity:0}}'+
'.kp-notr,.kp-notr *{transition:none!important}'+
/* iPhone · Safari */
'.kp-ios .kp-pg{top:3.2em;bottom:8.6em}'+
'.kp-sfb{position:absolute;left:0;right:0;bottom:0;height:8.6em;background:#f9f9f9;border-top:.08em solid #d1d1d6;padding:.8em 1.2em 0}'+
'.kp-url{background:#e3e3e8;border-radius:1em;height:2.6em;display:flex;align-items:center;justify-content:space-between;padding:0 1em;font-size:.95em}'+
'.kp-url b{font-weight:500}'+
'.kp-tb{display:flex;justify-content:space-between;align-items:center;margin-top:.7em;padding:0 .4em;color:#007aff;font-size:1.6em}'+
'.kp-ic{display:inline-flex;align-items:center;justify-content:center;width:1.5em;height:1.5em;border-radius:50%}'+
'.kp-ic svg{width:.75em;height:.85em}'+
'.kp-sheet{top:auto;height:72%;background:#f2f2f7;border-radius:1.6em 1.6em 0 0;padding:1.2em;box-shadow:0 -.3em 1em rgba(0,0,0,.2);transform:translateY(100%)}'+
'.kp-sheet.kp-on{transform:none}'+
'.kp-sh{display:flex;gap:.8em;align-items:center;padding-bottom:1em}'+
'.kp-sh img,.kp-card img{width:3.6em;height:3.6em;border-radius:.8em;display:block}'+
'.kp-sh b,.kp-card b{display:block}.kp-sh small,.kp-card small{color:#007aff;font-size:.85em}'+
'.kp-sh .kp-x{margin-left:auto;width:2em;height:2em;border-radius:50%;background:#e3e3e8;text-align:center;line-height:2em;color:#666}'+
'.kp-apps{display:flex;gap:1.2em;padding:.4em 0 1em;border-bottom:.08em solid #d1d1d6}'+
'.kp-apps i{width:4em;height:4em;border-radius:1em;background:#d1d1d6}'+
'.kp-grp{background:#fff;border-radius:1em;margin-top:1em;overflow:hidden}'+
'.kp-row{display:flex;justify-content:space-between;align-items:center;padding:1em 1.2em;border-bottom:.08em solid #e5e5ea}'+
'.kp-row:last-child{border-bottom:0}'+
'.kp-row.kp-hit{background:#fdeeec;font-weight:700;box-shadow:inset 0 0 0 .25em var(--kp-a)}'+
'.kp-dlg{background:#f2f2f7;padding-top:3.2em}'+
'.kp-dh{display:flex;justify-content:space-between;align-items:center;gap:.4em;padding:1em 1.2em;white-space:nowrap}'+
'.kp-dh b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;text-align:center}'+
'.kp-blue{color:#007aff;padding:.2em .5em;border-radius:.6em}'+
'.kp-card{margin:.6em 1.2em;background:#fff;border-radius:1em;padding:1em;display:flex;gap:1em;align-items:center}'+
'.kp-note{margin:.4em 1.6em;font-size:.8em;color:#6b6b70}'+
'.kp-tg{justify-content:space-between}.kp-sw{width:3em;height:1.8em;border-radius:1em;background:#34c759;position:relative;flex:none}'+
'.kp-sw:after{content:"";position:absolute;right:.15em;top:.15em;width:1.5em;height:1.5em;border-radius:50%;background:#fff}'+
/* home screen, both platforms */
'.kp-home{background:linear-gradient(165deg,#3b5f99,#1d1613 75%);color:#fff}'+
'.kp-android .kp-home{background:radial-gradient(circle at 30% 20%,#5a4a3a,#120e0c 70%)}'+
'.kp-grid{position:absolute;top:5em;left:1.4em;right:1.4em;display:grid;grid-template-columns:repeat(4,1fr);gap:1.6em .8em;justify-items:center}'+
'.kp-ai{display:flex;flex-direction:column;align-items:center;gap:.35em;font-size:.8em;width:5em;border-radius:1.2em}'+
'.kp-ai i,.kp-ai img{width:4.4em;height:4.4em;border-radius:1.1em;background:rgba(255,255,255,.28);display:block}'+
'.kp-ai small{height:.9em;width:3.4em;border-radius:.4em;background:rgba(255,255,255,.25)}'+
'.kp-ai.kp-t small{background:none;height:auto;width:auto;font-size:1em}'+
'.kp-ai.kp-t{transform:scale(0)}'+
'.kp-home.kp-on .kp-ai.kp-t{animation:kpPop .45s .15s cubic-bezier(.3,1.6,.5,1) forwards}'+
'.kp-notr .kp-home.kp-on .kp-ai.kp-t{animation:none;transform:none}'+
'@keyframes kpPop{to{transform:none}}'+
'.kp-ai.kp-t.kp-hit{box-shadow:none}.kp-ai.kp-t.kp-hit img{box-shadow:0 0 0 .3em var(--kp-a)}'+
'.kp-dock{position:absolute;left:1.2em;right:1.2em;bottom:1.6em;height:6.4em;border-radius:2em;background:rgba(255,255,255,.22);display:flex;justify-content:space-around;align-items:center}'+
'.kp-android .kp-dock{background:none;bottom:4em}'+
'.kp-dock i{width:4.4em;height:4.4em;border-radius:1.1em;background:rgba(255,255,255,.32)}'+
'.kp-android .kp-dock i{border-radius:50%}'+
/* the game opening full screen from the icon */
'.kp-open{background:#000 var(--kp-page) center/cover;transform:scale(.12);z-index:25}'+
'.kp-launch .kp-open{opacity:1;transform:none;transition:opacity .25s,transform .55s cubic-bezier(.2,.8,.2,1)}'+
/* Android · Chrome */
'.kp-android .kp-pg{top:7em;bottom:3.4em}'+
'.kp-ctb{position:absolute;top:3.2em;left:0;right:0;height:3.8em;display:flex;align-items:center;gap:.8em;padding:0 .9em;background:#fff;font-size:1em}'+
'.kp-ctb .kp-url{flex:1;background:#eceff4;justify-content:flex-start;border-radius:1.6em}'+
'.kp-tabn{width:1.6em;height:1.6em;border:.15em solid #333;border-radius:.35em;text-align:center;font-size:.75em;line-height:1.3em;font-weight:700}'+
'.kp-ctb .kp-ic{font-size:1.5em;font-weight:700;color:#333}'+
'.kp-nav{position:absolute;left:0;right:0;bottom:0;height:3.4em;background:#fff;display:flex;justify-content:space-around;align-items:center;color:#555;font-size:1.1em}'+
'.kp-home .kp-nav{background:none;color:#ddd}'+
'.kp-menu{inset:auto;top:3.6em;right:.6em;width:68%;background:#fff;border-radius:.8em;box-shadow:0 .4em 1.6em rgba(0,0,0,.35);'+
  'transform-origin:top right;transform:scale(.6);padding:.4em 0;z-index:5}'+
'.kp-menu.kp-on{transform:none}'+
'.kp-mtop{display:flex;justify-content:space-around;padding:.6em .4em 1em;border-bottom:.08em solid #e0e0e0;color:#444;font-size:1.15em}'+
'.kp-mi{display:flex;gap:1em;align-items:center;padding:.9em 1.2em}'+
'.kp-mi:before{content:"";width:1.3em;height:1.3em;border-radius:.3em;border:.15em solid #666;flex:none}'+
'.kp-mi.kp-hit{background:#fdeeec;font-weight:700;box-shadow:inset 0 0 0 .25em var(--kp-a)}'+
'.kp-dim{background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:6}'+
'.kp-adlg{width:84%;background:#fff;border-radius:1.6em;padding:1.6em 1.6em 1em;box-shadow:0 .6em 2em rgba(0,0,0,.4)}'+
'.kp-adlg b{font-size:1.25em;font-weight:500}'+
'.kp-af{display:flex;gap:1em;align-items:center;margin:1.4em 0 .6em;border-bottom:.15em solid var(--kp-a);padding-bottom:.5em}'+
'.kp-af img{width:2.6em;height:2.6em;border-radius:.6em;display:block}'+
'.kp-abtn{display:flex;justify-content:flex-end;gap:.6em;color:#1a73e8;font-weight:600}'+
'.kp-abtn span{padding:.6em .9em;border-radius:1.4em}'+
/* captions: narrow = only the current step plus dots; wide = all steps listed beside the phone */
'.kp-list{list-style:none;margin:0;padding:0;min-height:5.2em}'+
'.kp-list li{display:none}.kp-list li.cur{display:block}'+
'.kp-list button{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;border:0;background:none;color:inherit;font:inherit;line-height:1.4;padding:6px 8px;border-radius:10px;cursor:pointer}'+
'.kp-list i{flex:none;display:inline-flex;align-items:center;justify-content:center;width:1.6em;height:1.6em;border-radius:50%;background:var(--kp-a);color:#fff;font-style:normal;font-weight:700;font-size:.9em;margin-top:.05em}'+
'.kp-list small{display:block;opacity:.7;font-size:.88em;margin-top:2px}'+
'.kp-ctl{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:6px}'+
'.kp-pp{border:1px solid currentColor;background:none;color:inherit;border-radius:99px;width:30px;height:30px;font-size:11px;cursor:pointer;line-height:1}'+
'.kp-dots{display:flex;gap:6px}'+
'.kp-dots button{width:10px;height:10px;padding:0;border-radius:50%;border:1px solid currentColor;background:none;cursor:pointer;opacity:.6}'+
'.kp-dots button[aria-current=step]{background:var(--kp-a);border-color:var(--kp-a);opacity:1}'+
'@media (min-width:700px){'+
  '.kp-wide .kp-body{flex-direction:row;justify-content:center;gap:40px}'+
  '.kp-wide .kp-list li{display:block;opacity:.55;transition:opacity .3s}'+
  '.kp-wide .kp-list li.cur{opacity:1}'+
  '.kp-wide .kp-list li.cur button{background:color-mix(in srgb,var(--kp-a) 12%,transparent)}'+
  '.kp-wide .kp-list{min-height:0}.kp-wide .kp-list button{padding:10px 12px;font-size:17px}'+
  '.kp-wide .kp-dots{display:none}.kp-wide .kp-ctl{justify-content:flex-start;margin-left:12px}'+
'}';

var SHARE='<svg viewBox="0 0 11 13" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3.5 5H1.5v7.3h8V5h-2M5.5 8V.8M3.3 3l2.2-2.2L7.7 3"/></svg>';
var BOOK='<svg viewBox="0 0 13 11" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6.5 2C5 .9 3 .8 1 1.2v8.6c2-.4 4-.3 5.5.8 1.5-1.1 3.5-1.2 5.5-.8V1.2C10 .8 8 .9 6.5 2zM6.5 2v8.6"/></svg>';
var TABS='<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M3.5 1h6a1.5 1.5 0 0 1 1.5 1.5v6"/></svg>';

function sb(time){ return '<div class="kp-sb"><span>'+time+'</span><span class="kp-bat"></span></div>'; }
function blanks(n){ var s=''; for(var i=0;i<n;i++) s+='<div class="kp-ai"><i></i><small></small></div>'; return s; }
function homeIcon(o){ return '<div class="kp-ai kp-t" data-step="4"><img src="'+o.icon+'" alt=""><small>Tōsenkyō</small></div>'; }

function iosScreen(t,o){
  var s=t.ios;
  return '<div class="kp-L" data-on="12">'+sb('11:24')+'<div class="kp-pg"></div>'+
      '<div class="kp-sfb"><div class="kp-url"><span>aA</span><b>'+o.url+'</b><span>↻</span></div>'+
      '<div class="kp-tb"><span class="kp-ic">‹</span><span class="kp-ic" style="opacity:.35">›</span><span class="kp-ic kp-t" data-step="1">'+SHARE+'</span>'+
      '<span class="kp-ic">'+BOOK+'</span><span class="kp-ic">'+TABS+'</span></div></div></div>'+
    '<div class="kp-L kp-sheet" data-on="2"><div class="kp-sh"><img src="'+o.icon+'" alt=""><div><b>Tōsenkyō</b><small>'+o.url+'</small></div><span class="kp-x">×</span></div>'+
      '<div class="kp-apps"><i></i><i></i><i></i><i></i></div>'+
      '<div class="kp-grp"><div class="kp-row">'+s.copy+'<span>⧉</span></div><div class="kp-row">'+s.bm+'<span>☆</span></div></div>'+
      '<div class="kp-grp"><div class="kp-row kp-t" data-step="2">'+s.a2hs+'<span>⊞</span></div><div class="kp-row">'+s.find+'<span>⌕</span></div></div></div>'+
    '<div class="kp-L kp-dlg" data-on="3">'+sb('11:25')+'<div class="kp-dh"><span class="kp-blue">'+s.cancel+'</span><b>'+s.a2hs+'</b><span class="kp-blue kp-t" data-step="3"><b>'+s.add+'</b></span></div>'+
      '<div class="kp-card"><img src="'+o.icon+'" alt=""><div><b>Tōsenkyō</b><small>https://'+o.url+'/</small></div></div>'+
      '<p class="kp-note">'+s.note+'</p><div class="kp-card kp-tg">'+s.web+'<span class="kp-sw"></span></div></div>'+
    '<div class="kp-L kp-home" data-on="4">'+sb('11:25')+'<div class="kp-grid">'+blanks(6)+homeIcon(o)+blanks(1)+'</div><div class="kp-dock"><i></i><i></i><i></i><i></i></div></div>';
}
function andScreen(t,o){
  var s=t.and;
  return '<div class="kp-L" data-on="123">'+sb('11:28')+
      '<div class="kp-ctb"><span>⌂</span><div class="kp-url">'+o.url+'</div><span class="kp-tabn">1</span><span class="kp-ic kp-t" data-step="1">⋮</span></div>'+
      '<div class="kp-pg"></div><div class="kp-nav"><span>|||</span><span>○</span><span>‹</span></div></div>'+
    '<div class="kp-L kp-menu" data-on="2"><div class="kp-mtop"><span>→</span><span>☆</span><span>↓</span><span>ⓘ</span><span>↻</span></div>'+
      '<div class="kp-mi">'+s.tab+'</div><div class="kp-mi">'+s.hist+'</div><div class="kp-mi">'+s.dl+'</div><div class="kp-mi">'+s.bm+'</div>'+
      '<div class="kp-mi kp-t" data-step="2">'+s.a2hs+'</div><div class="kp-mi">'+s.set+'</div></div>'+
    '<div class="kp-L kp-dim" data-on="3"><div class="kp-adlg"><b>'+s.a2hs+'</b><div class="kp-af"><img src="'+o.icon+'" alt=""><span>Tōsenkyō</span></div>'+
      '<div class="kp-abtn"><span>'+s.cancel+'</span><span class="kp-t" data-step="3">'+s.add+'</span></div></div></div>'+
    '<div class="kp-L kp-home" data-on="4">'+sb('11:30')+'<div class="kp-grid">'+blanks(7)+homeIcon(o)+'</div>'+
      '<div class="kp-dock"><i></i><i></i><i></i><i></i></div><div class="kp-nav"><span>|||</span><span>○</span><span>‹</span></div></div>';
}

function KonpiraA2HS(root,o){
  o=o||{}; o.url=o.url||'tosenkyo.4xs.dev'; o.icon=o.icon||'icon-180.png';
  var t=TXT[o.lang]||TXT.en;
  if(!document.getElementById('kp-css')){ var st=document.createElement('style'); st.id='kp-css'; st.textContent=CSS; document.head.appendChild(st); }
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var plat=o.platform==='android'?'android':'ios', step=1, timers=[], playing=!reduce, vis=true;

  root.innerHTML='<div class="kp'+(o.wide?' kp-wide':'')+'">'+
    '<div class="kp-tabs" role="tablist"><button type="button" role="tab" data-p="ios">'+t.tabs[0]+'</button><button type="button" role="tab" data-p="android">'+t.tabs[1]+'</button></div>'+
    '<div class="kp-body"><div class="kp-phone"><div class="kp-scr"></div></div>'+
    '<div class="kp-side"><ol class="kp-list"></ol><div class="kp-ctl"><button type="button" class="kp-pp"></button><span class="kp-dots"></span></div></div></div></div>';
  var q=function(s){ return root.querySelector(s); };
  var scr=q('.kp-scr'), list=q('.kp-list'), dots=q('.kp-dots'), pp=q('.kp-pp'), f;
  if(o.page) scr.style.setProperty('--kp-page','url("'+o.page+'")');

  function later(ms,fn){ timers.push(setTimeout(fn,ms)); }
  function clear(){ timers.forEach(clearTimeout); timers=[]; }
  function noTr(fn){ scr.classList.add('kp-notr'); fn(); void scr.offsetWidth; scr.classList.remove('kp-notr'); }
  function centre(node){   // node centre in % of the screen, so it survives resizing
    var a=scr.getBoundingClientRect(), b=node.getBoundingClientRect();
    if(!a.width) return null;
    return [(b.left+b.width/2-a.left)/a.width*100, (b.top+b.height/2-a.top)/a.height*100];
  }
  function moveTo(p){ if(p){ f.style.left=p[0]+'%'; f.style.top=p[1]+'%'; } }

  function build(){
    clear();
    scr.className='kp-scr kp-'+plat;
    scr.innerHTML='<div class="kp-isl"></div>'+(plat==='ios'?iosScreen(t,o):andScreen(t,o))+'<div class="kp-L kp-open"></div><div class="kp-f"></div>';
    f=scr.querySelector('.kp-f');
    var caps=plat==='ios'?t.capIos:t.capAnd;
    list.innerHTML=caps.map(function(c,i){ return '<li><button type="button" data-s="'+(i+1)+'"><i>'+(i+1)+'</i><span>'+c+'</span></button></li>'; }).join('');
    dots.innerHTML=caps.map(function(c,i){ return '<button type="button" data-s="'+(i+1)+'" aria-label="'+t.step+' '+(i+1)+'"></button>'; }).join('');
    [].forEach.call(root.querySelectorAll('.kp-tabs button'),function(b){ b.setAttribute('aria-selected',b.getAttribute('data-p')===plat); });
  }

  function show(n){
    clear(); step=n;
    var anim=playing&&vis;
    scr.classList.remove('kp-launch'); f.classList.remove('down');
    [].forEach.call(scr.querySelectorAll('.kp-L[data-on]'),function(l){ l.classList.toggle('kp-on',l.getAttribute('data-on').indexOf(n)>=0); });
    [].forEach.call(scr.querySelectorAll('.kp-hit'),function(x){ x.classList.remove('kp-hit'); });
    [].forEach.call(list.children,function(li,i){ li.classList.toggle('cur',i+1===n); });
    [].forEach.call(dots.children,function(d,i){ if(i+1===n) d.setAttribute('aria-current','step'); else d.removeAttribute('aria-current'); });
    pp.textContent=playing?'❚❚':'▶'; pp.setAttribute('aria-label',playing?t.pause:t.play);
    var tg=scr.querySelector('.kp-t[data-step="'+n+'"]');
    if(!anim){   // still frame: finger already on the button
      noTr(function(){ moveTo(centre(tg)); f.classList.add('on'); tg.classList.add('kp-hit'); });
      return;
    }
    if(n===1) noTr(function(){ f.classList.remove('on'); f.style.left='50%'; f.style.top='92%'; });
    later(650,function(){ moveTo(centre(tg)); f.classList.add('on'); });
    later(1550,function(){ f.classList.add('down'); tg.classList.add('kp-hit'); });
    later(1850,function(){ f.classList.remove('down'); });
    if(n<4){ later(3100,function(){ show(n+1); }); return; }
    later(2250,function(){   // the game opens full screen out of the icon
      var p=centre(tg); if(p) scr.querySelector('.kp-open').style.transformOrigin=p[0]+'% '+p[1]+'%';
      f.classList.remove('on'); scr.classList.add('kp-launch');
    });
    later(5000,function(){ show(1); });
  }

  root.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b||!root.contains(b)) return;
    if(b.hasAttribute('data-p')){ plat=b.getAttribute('data-p'); build(); show(1); }
    else if(b.hasAttribute('data-s')) show(+b.getAttribute('data-s'));
    else if(b===pp){ playing=!playing; show(step); }
  });
  // run only while visible (also stops it inside a hidden game subpage)
  if('IntersectionObserver' in window) new IntersectionObserver(function(en){
    vis=en[en.length-1].isIntersecting; if(vis) show(step); else clear();
  }).observe(scr);

  build(); show(1);
}
window.KonpiraA2HS=KonpiraA2HS;
})();
