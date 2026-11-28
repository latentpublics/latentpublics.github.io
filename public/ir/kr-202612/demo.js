// demo.js · Posting Simulator 결과 화면 시안 (가상 사례)
// tools/build_demo.py 로 시안 HTML에서 생성한다. 직접 고치지 말 것.
// Shadow DOM 안에 그려 덱의 CSS·클래스와 섞이지 않게 한다.
// ?print(PDF) 모드에서는 그리지 않고, #psdemo 안의 정지 화면 <img>가 보인다.
(function () {
  'use strict';
  if (document.documentElement.classList.contains('print')) return;
  var host = document.getElementById('psdemo');
  if (!host || !host.attachShadow) return;
  var R = host.attachShadow({ mode: 'open' });
  R.innerHTML = '<style>' + "\n\n:host{\n  \n  --ink-900:#1a1a1a; --ink-600:#6b6b6b; --ink-400:#9a9a9a; --ink-200:#c9c7c0;\n  --paper-000:#ffffff; --paper-050:#faf9f6; --paper-100:#f4f3ef; --paper-200:#eceae3; --paper-300:#e2dfd6;\n  --navy-050:#e6f1fb; --navy-100:#b5d4f4; --navy-200:#85b7eb; --navy-400:#378add;\n  --navy-600:#185fa5; --navy-800:#0c447c; --navy-900:#042c53;\n  --amber-050:#faeeda; --amber-500:#ef9f27; --amber-900:#633806;\n  --moss-050:#eaf3de; --moss-700:#3b6d11;\n  --brick-050:#fcebeb; --brick-700:#a32d2d; --brick-800:#8c2626;\n  --alpha-12:rgba(0,0,0,.12); --alpha-24:rgba(0,0,0,.24); --alpha-36:rgba(0,0,0,.36);\n\n  \n  --fg:var(--ink-900); --fg-muted:var(--ink-600); --fg-subtle:var(--ink-400); --fg-disabled:var(--ink-200);\n  --fg-on-nav:var(--paper-000); --fg-on-nav-muted:var(--navy-200);\n  --canvas:var(--paper-100); --surface:var(--paper-000); --surface-sunken:var(--paper-100);\n  --surface-muted:var(--paper-200); --surface-draft:var(--paper-050);\n  --nav:var(--navy-900); --nav-active:var(--navy-800); --nav-indicator:var(--amber-500);\n  --line:var(--alpha-12); --line-strong:var(--alpha-24); --line-heavy:var(--alpha-36);\n  --accent:var(--navy-800); --accent-hover:var(--navy-900); --accent-line:var(--navy-400);\n  --accent-soft:var(--navy-050); --on-accent-soft:var(--navy-900);\n  --lock:var(--amber-900); --lock-soft:var(--amber-050); --lock-line:var(--amber-500);\n  --positive:var(--moss-700); --positive-soft:var(--moss-050);\n  --negative:var(--brick-700); --negative-soft:var(--brick-050);\n  --brand:var(--navy-800);\n\n  --font-sans:\"Pretendard Variable\",Pretendard,system-ui,-apple-system,\"Apple SD Gothic Neo\",\"Noto Sans KR\",sans-serif;\n  --font-quote:\"Nanum Myeongjo\",Georgia,\"Apple SD Gothic Neo\",serif;\n\n  --radius-sm:6px; --radius-md:8px; --radius-lg:12px; --radius-full:9999px;\n  --shadow-xs:0 1px 2px rgba(26,26,24,.05);\n  --shadow-sm:0 1px 3px rgba(26,26,24,.07),0 1px 2px rgba(26,26,24,.05);\n  --shadow-md:0 4px 12px rgba(26,26,24,.09),0 1px 3px rgba(26,26,24,.06);\n  --shadow-lg:0 16px 40px rgba(26,26,24,.14),0 2px 8px rgba(26,26,24,.07);\n  --dur-fast:120ms; --dur-base:180ms; --ease-out:cubic-bezier(.2,.8,.3,1);\n}\n\n\n\n*{box-sizing:border-box}\n\n.root{\n  background:var(--canvas); color:var(--fg);\n  font-family:var(--font-sans); font-size:.875rem; line-height:1.7;\n  -webkit-font-smoothing:antialiased;\n}\nh1,h2,h3,h4{margin:0; font-weight:500; line-height:1.3}\np{margin:0}\n:focus-visible{outline:2px solid var(--accent-line); outline-offset:2px; border-radius:inherit}\nbutton{font:inherit; color:inherit; cursor:pointer; background:none; border:none}\n.kn{word-break:keep-all; text-wrap:pretty}\n.tnum{font-variant-numeric:tabular-nums}\n\n\n.app{display:grid; grid-template-columns:216px 1fr; min-height:100vh}\n.nav{background:var(--nav); color:var(--fg-on-nav); padding:20px 0; position:sticky; top:0; height:100vh; overflow-y:auto}\n.nav .brandrow{display:flex; align-items:center; gap:8px; padding:0 16px 20px; border-bottom:1px solid rgba(255,255,255,.1); margin-bottom:12px}\n.nav .mark{width:22px; height:22px; border-radius:var(--radius-sm); background:var(--nav-indicator); flex:none; display:grid; place-items:center}\n.nav .mark span{width:8px; height:8px; border-radius:2px; background:var(--navy-900)}\n.nav .pname{font-size:.8125rem; font-weight:600; letter-spacing:-.01em; line-height:1.3}\n.nav .ptag{font-size:.6875rem; font-weight:500; color:var(--fg-on-nav-muted); line-height:1.45}\n.nav ul{list-style:none; margin:0; padding:0}\n.nav li a{display:flex; align-items:center; gap:8px; padding:8px 16px; font-size:.8125rem; color:var(--fg-on-nav-muted); text-decoration:none; border-left:4px solid transparent; transition:background var(--dur-fast) var(--ease-out)}\n.nav li a:hover{background:rgba(255,255,255,.05); color:var(--fg-on-nav)}\n.nav li a.on{background:var(--nav-active); color:var(--fg-on-nav); border-left-color:var(--nav-indicator); font-weight:500}\n.nav .sect{font-size:.6875rem; font-weight:500; color:var(--fg-on-nav-muted); padding:16px 16px 6px; letter-spacing:.04em}\n\nmain{min-width:0; display:flex; flex-direction:column}\n.topbar{position:sticky; top:0; z-index:10; background:var(--surface); border-bottom:1px solid var(--line); padding:12px 24px; display:flex; align-items:center; gap:16px}\n.crumb{font-size:.75rem; color:var(--fg-muted); display:flex; align-items:center; gap:6px; flex-wrap:wrap}\n.crumb b{font-weight:500; color:var(--fg)}\n.crumb .sep{color:var(--fg-subtle)}\n.topbar .sp{flex:1}\n.wrap{padding:20px 24px 56px; max-width:1240px; width:100%}\n\n\n.btn{display:inline-flex; align-items:center; gap:6px; height:32px; padding:0 12px; border-radius:var(--radius-md); font-size:.8125rem; font-weight:500; border:1px solid var(--line-strong); background:var(--surface); transition:background var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out)}\n.btn:hover{border-color:var(--line-heavy); background:var(--surface-draft)}\n.btn-primary{background:var(--accent); color:var(--paper-000); border-color:var(--accent)}\n.btn-primary:hover{background:var(--accent-hover); border-color:var(--accent-hover)}\n.btn-sm{height:26px; padding:0 9px; font-size:.75rem}\n\n.card{background:var(--surface); border:1px solid var(--line); border-radius:var(--radius-lg); box-shadow:var(--shadow-xs)}\n.card-pad{padding:16px}\n.card-hd{display:flex; align-items:baseline; gap:10px; padding:14px 16px; border-bottom:1px solid var(--line); flex-wrap:wrap}\n.card-hd h2{font-size:1.125rem}\n.card-hd .sub{font-size:.75rem; color:var(--fg-muted)}\n.card-hd .sp{flex:1}\n\n.badge{display:inline-flex; align-items:center; gap:4px; height:20px; padding:0 7px; border-radius:var(--radius-sm); font-size:.6875rem; font-weight:500; white-space:nowrap}\n.badge-info{background:var(--accent-soft); color:var(--on-accent-soft)}\n.badge-lock{background:var(--lock-soft); color:var(--lock); border:1px solid var(--lock-line)}\n.badge-pos{background:var(--positive-soft); color:var(--positive)}\n.badge-neg{background:var(--negative-soft); color:var(--negative)}\n.badge-mute{background:var(--surface-muted); color:var(--fg-muted)}\n\n.lbl{font-size:.6875rem; font-weight:500; color:var(--fg-muted); letter-spacing:.02em}\n.hr{height:1px; background:var(--line); border:0; margin:14px 0}\n\n.seg{display:inline-flex; background:var(--surface-muted); border-radius:var(--radius-md); padding:2px; gap:2px}\n.seg button{height:26px; padding:0 10px; border-radius:var(--radius-sm); font-size:.75rem; font-weight:500; color:var(--fg-muted); transition:background var(--dur-fast) var(--ease-out)}\n.seg button[aria-pressed=\"true\"]{background:var(--surface); color:var(--fg); box-shadow:var(--shadow-xs)}\n.seg button:disabled{color:var(--fg-disabled); cursor:not-allowed}\n\n\n.notice{display:flex; gap:10px; align-items:flex-start; background:var(--lock-soft); border:1px solid var(--lock-line); border-radius:var(--radius-md); padding:10px 12px; margin-bottom:16px}\n.notice svg{flex:none; margin-top:2px}\n.notice p{font-size:.75rem; color:var(--lock); line-height:1.5}\n.notice b{font-weight:600}\n\n\n.grid2{display:grid; grid-template-columns:1.35fr 1fr; gap:16px; align-items:start}\n.post{background:var(--surface-draft); border:1px solid var(--line); border-radius:var(--radius-md); padding:12px 14px}\n.post .meta{display:flex; align-items:center; gap:8px; margin-bottom:8px}\n.post .av{width:28px; height:28px; border-radius:var(--radius-full); background:var(--navy-600); color:#fff; display:grid; place-items:center; font-size:.6875rem; font-weight:600; flex:none}\n.post .who{font-size:.75rem; font-weight:500; line-height:1.3}\n.post .when{font-size:.6875rem; color:var(--fg-subtle)}\n.post .body{font-size:.875rem; line-height:1.75}\n.post .body span.s{border-radius:3px; padding:1px 0; transition:background var(--dur-fast) var(--ease-out)}\n.post .body span.s.risk{background:var(--negative-soft); box-shadow:inset 0 -2px 0 var(--negative)}\n.post .body span.s.mixed{background:var(--lock-soft); box-shadow:inset 0 -2px 0 var(--lock-line)}\n.post .body span.s.hl{background:var(--navy-100)}\n\n.kv{display:grid; grid-template-columns:auto 1fr; gap:6px 12px; font-size:.8125rem}\n.kv dt{color:var(--fg-muted); font-size:.75rem; white-space:nowrap}\n.kv dd{margin:0}\n\n\n.scorewrap{display:grid; grid-template-columns:auto 1fr; gap:24px; align-items:center}\n.hero{text-align:center; padding-right:24px; border-right:1px solid var(--line)}\n.hero .val{font-size:2.125rem; line-height:1.2; font-weight:500; letter-spacing:-.02em}\n.hero .val.pos{color:var(--positive)} .hero .val.neg{color:var(--negative)}\n.hero .cap{font-size:.6875rem; font-weight:500; color:var(--fg-muted)}\n\n.gauge{position:relative; height:12px; border-radius:var(--radius-full); overflow:hidden; background:var(--surface-muted)}\n.gauge .ramp{position:absolute; inset:0}\n.gauge .band{position:absolute; top:0; bottom:0; background:rgba(255,255,255,.55); border-left:2px solid var(--fg); border-right:2px solid var(--fg); opacity:.32}\n.gauge .pin{position:absolute; top:-4px; bottom:-4px; width:3px; background:var(--fg); border-radius:2px; box-shadow:0 0 0 2px var(--surface)}\n.gticks{display:flex; justify-content:space-between; font-size:.6875rem; color:var(--fg-subtle); margin-top:5px}\n\n.stack{display:flex; height:22px; border-radius:var(--radius-sm); overflow:hidden; gap:2px; background:var(--surface)}\n.stack div{display:grid; place-items:center; font-size:.6875rem; font-weight:500}\n.stack .neg{background:var(--negative-soft); color:var(--negative)}\n.stack .mid{background:var(--surface-muted); color:var(--fg-muted)}\n.stack .pos{background:var(--positive-soft); color:var(--positive)}\n\n.statrow{display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:var(--line); border-radius:var(--radius-md); overflow:hidden; margin-top:14px}\n.statrow div{background:var(--surface); padding:10px 12px}\n.statrow .n{font-size:1.125rem; font-weight:500; line-height:1.4}\n.statrow .k{font-size:.6875rem; color:var(--fg-muted)}\n\n\n.hmlayout{display:grid; grid-template-columns:1fr 268px; gap:18px; align-items:start}\n.hmscroll{overflow-x:auto; padding-bottom:4px}\ntable.hm{border-collapse:separate; border-spacing:2px; font-size:.75rem}\ntable.hm th{font-weight:500; color:var(--fg-muted); font-size:.6875rem; padding:0 4px; white-space:nowrap}\ntable.hm th.rowh{text-align:right; padding-right:8px; color:var(--fg)}\ntable.hm th.colh{text-align:center; height:26px; vertical-align:bottom; padding-bottom:4px}\ntable.hm th.grp{text-align:center; font-size:.6875rem; color:var(--fg-subtle); padding-bottom:2px; font-weight:500}\ntable.hm td{padding:0}\n.cell{position:relative; width:52px; height:40px; border-radius:var(--radius-sm); display:grid; place-items:center; cursor:pointer; overflow:hidden; border:1px solid rgba(0,0,0,.05); transition:box-shadow var(--dur-fast) var(--ease-out)}\n.cell:hover{box-shadow:0 0 0 2px var(--fg)}\n.cell[aria-pressed=\"true\"]{box-shadow:0 0 0 2px var(--accent-line),0 0 0 4px var(--accent-soft)}\n.cell .num{position:relative; z-index:2; font-size:.75rem; font-weight:500; font-variant-numeric:tabular-nums; letter-spacing:-.01em}\n.cell .tex{position:absolute; inset:0; z-index:1; pointer-events:none}\n.cell.sparse{background:var(--surface-muted); cursor:not-allowed; border-style:dashed; border-color:var(--line-strong)}\n.cell.sparse .num{font-size:.6875rem; color:var(--fg-subtle); font-weight:500}\n.cell.sparse:hover{box-shadow:none}\n.marg{width:52px; height:40px; border-radius:var(--radius-sm); display:grid; place-items:center; font-size:.75rem; font-weight:500; font-variant-numeric:tabular-nums; background:var(--surface-sunken); border:1px dashed var(--line-strong)}\n\n.hmlegend{display:flex; flex-wrap:wrap; gap:18px; align-items:flex-start; margin-top:14px; padding-top:12px; border-top:1px solid var(--line)}\n.scalelg{min-width:220px}\n.scalebar{height:10px; border-radius:var(--radius-full); margin:4px 0}\n.scalelg .ends{display:flex; justify-content:space-between; font-size:.6875rem; color:var(--fg-subtle)}\n.texlg{display:flex; gap:12px}\n.texlg .item{display:flex; align-items:center; gap:6px; font-size:.6875rem; color:var(--fg-muted)}\n.texlg .sw{width:26px; height:20px; border-radius:4px; border:1px solid var(--line-strong); background:var(--surface-muted); position:relative; overflow:hidden}\n\n.factor{font-size:.75rem}\n.factor .row{margin-bottom:9px}\n.factor .top{display:flex; justify-content:space-between; gap:8px; margin-bottom:3px}\n.factor .nm{color:var(--fg)}\n.factor .eta{color:var(--fg-muted); font-variant-numeric:tabular-nums}\n.factor .track{height:6px; background:var(--surface-muted); border-radius:var(--radius-full); overflow:hidden}\n.factor .fill{height:100%; background:var(--navy-600); border-radius:var(--radius-full)}\n\n\n.opwrap{display:grid; grid-template-columns:repeat(auto-fit,minmax(286px,1fr)); gap:12px}\n.opcard{border:1px solid var(--line); border-radius:var(--radius-md); padding:12px; background:var(--surface); display:flex; flex-direction:column; gap:8px}\n.opcard.minor{border-color:var(--lock-line); background:var(--surface-draft)}\n.opcard .hd{display:flex; align-items:flex-start; gap:8px}\n.opcard .nm{font-size:.8125rem; font-weight:500; line-height:1.4}\n.opcard .dm{font-size:.6875rem; color:var(--fg-muted); line-height:1.45}\n.opcard .sc{margin-left:auto; font-size:.8125rem; font-weight:600; font-variant-numeric:tabular-nums; padding:1px 7px; border-radius:var(--radius-sm); white-space:nowrap}\n.opcard blockquote{margin:0; font-family:var(--font-quote); font-size:.8125rem; line-height:1.75; color:var(--fg)}\n.empty{border:1px dashed var(--line-strong); border-radius:var(--radius-md); padding:20px; text-align:center; background:var(--surface-draft)}\n.empty p{font-size:.8125rem; color:var(--fg-muted); margin-bottom:10px}\n\n\n.sumcard{background:var(--accent-soft); border:1px solid var(--accent-line); border-radius:var(--radius-lg); padding:16px}\n.sumcard h2{color:var(--on-accent-soft); font-size:1.125rem; margin-bottom:10px; display:flex; align-items:center; gap:8px}\n.sumcard ol{margin:0; padding-left:20px; display:flex; flex-direction:column; gap:9px}\n.sumcard li{font-size:.875rem; line-height:1.75; color:var(--on-accent-soft)}\n.sumcard li b{font-weight:600}\n.meet{display:flex; flex-wrap:wrap; gap:6px; margin-top:12px; padding-top:12px; border-top:1px solid var(--accent-line)}\n\n.risk{border:1px solid var(--line); border-radius:var(--radius-md); overflow:hidden}\n.risk .r{display:grid; grid-template-columns:auto 1fr; gap:10px; padding:11px 12px; border-bottom:1px solid var(--line); cursor:pointer; transition:background var(--dur-fast) var(--ease-out)}\n.risk .r:last-child{border-bottom:0}\n.risk .r:hover{background:var(--surface-draft)}\n.risk .d{font-size:.8125rem; font-weight:600; font-variant-numeric:tabular-nums; align-self:start; padding:1px 7px; border-radius:var(--radius-sm); white-space:nowrap}\n.risk .q{font-size:.8125rem; line-height:1.6; margin-bottom:4px}\n.risk .seg2{font-size:.6875rem; color:var(--fg-muted); margin-bottom:6px}\n.risk .fix{font-size:.75rem; line-height:1.65; background:var(--positive-soft); border-left:3px solid var(--positive); padding:7px 9px; border-radius:0 var(--radius-sm) var(--radius-sm) 0}\n.risk .fix b{color:var(--positive); font-weight:600}\n\n\ndetails.tv{margin-top:14px; font-size:.8125rem}\ndetails.tv summary{cursor:pointer; font-size:.75rem; color:var(--fg-muted); font-weight:500; padding:6px 0}\ntable.dt{border-collapse:collapse; width:100%; margin-top:8px; font-size:.75rem}\ntable.dt th,table.dt td{border:1px solid var(--line); padding:5px 8px; text-align:right; font-variant-numeric:tabular-nums}\ntable.dt th{background:var(--surface-sunken); font-weight:500; color:var(--fg-muted); font-size:.6875rem}\ntable.dt th:first-child,table.dt td:first-child{text-align:left}\n\nfooter{border-top:1px solid var(--line); margin-top:28px; padding-top:16px; font-size:.6875rem; color:var(--fg-muted); line-height:1.6}\nfooter b{color:var(--fg); font-weight:600}\nfooter .fg{display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:14px}\n\n.tip{position:fixed; z-index:70; pointer-events:none; opacity:0; background:var(--navy-900); color:#fff; border-radius:var(--radius-md); padding:8px 10px; font-size:.75rem; line-height:1.55; box-shadow:var(--shadow-lg); max-width:240px; transition:opacity var(--dur-fast) var(--ease-out)}\n.tip b{font-weight:600}\n.tip .tr{display:flex; justify-content:space-between; gap:14px; color:var(--navy-100)}\n.tip .tr span:last-child{color:#fff; font-variant-numeric:tabular-nums}\n\n.sec{margin-top:18px}\n.sectitle{display:flex; align-items:baseline; gap:10px; margin-bottom:10px; flex-wrap:wrap}\n.sectitle .no{width:20px; height:20px; border-radius:var(--radius-full); background:var(--accent); color:#fff; font-size:.6875rem; font-weight:600; display:grid; place-items:center; flex:none}\n.sectitle h2{font-size:1.3125rem}\n.sectitle .sub{font-size:.75rem; color:var(--fg-muted)}\n.sectitle .sp{flex:1}\n\n\n.hint{display:inline-grid; place-items:center; width:15px; height:15px; border-radius:var(--radius-full); border:1px solid var(--line-strong); color:var(--fg-muted); font-size:.625rem; font-weight:600; vertical-align:middle; margin-left:4px; flex:none; line-height:1}\n.hint:hover{background:var(--accent-soft); border-color:var(--accent-line); color:var(--accent)}\n.pop{position:fixed; z-index:60; max-width:310px; background:var(--surface); border:1px solid var(--line-strong); border-radius:var(--radius-md); box-shadow:var(--shadow-lg); padding:12px 14px; font-size:.75rem; line-height:1.7; display:none}\n.pop.on{display:block}\n.pop .t{display:block; font-weight:600; font-size:.8125rem; margin-bottom:5px}\n.pop b{font-weight:600}\n.pop code{font-family:var(--font-mono); font-size:.6875rem; background:var(--surface-sunken); padding:1px 4px; border-radius:3px}\n\n\n.cfgbody{display:none; margin-top:12px; border-top:1px solid var(--line); padding-top:12px}\n.cfgbody.on{display:block}\n.cfggrid{display:grid; grid-template-columns:1.3fr 1fr; gap:20px; align-items:start}\n\n\n\n.vtop{display:flex; align-items:center; gap:16px}\n.vnum{font-size:2.75rem; line-height:1; font-weight:600; font-variant-numeric:tabular-nums; letter-spacing:-.03em}\n.vmetric{font-size:.75rem; font-weight:500; color:var(--fg-muted); margin-bottom:5px; display:flex; align-items:center}\n.verdict{display:flex; flex-direction:column; gap:10px; align-items:flex-start}\n.vbadge{display:inline-flex; align-items:center; gap:8px; padding:6px 14px; border-radius:var(--radius-full); font-size:1.3125rem; font-weight:600; line-height:1.3}\n.vlead{font-size:.875rem; line-height:1.75}\n.vscore{display:flex; align-items:center; gap:10px; font-size:.75rem; color:var(--fg-muted)}\n.vscore .n{font-size:1.125rem; font-weight:600; font-variant-numeric:tabular-nums; color:var(--fg)}\n.minibar{position:relative; height:7px; width:170px; border-radius:var(--radius-full); overflow:visible}\n.minibar .fillbar{position:absolute; inset:0; border-radius:var(--radius-full)}\n.minibar .pin{position:absolute; top:-3px; bottom:-3px; width:3px; background:var(--fg); border-radius:2px; box-shadow:0 0 0 1.5px var(--surface)}\n\n\n.dotwrap{padding-left:24px; border-left:1px solid var(--line)}\n.dots{display:grid; grid-template-columns:repeat(20,1fr); gap:3px; max-width:400px}\n.dots i{aspect-ratio:1; border-radius:2px; display:block}\n.dotlg{display:flex; gap:16px; flex-wrap:wrap; margin-top:10px; font-size:.75rem}\n.dotlg span{display:inline-flex; align-items:center; gap:6px; color:var(--fg-muted)}\n.dotlg .sw2{width:11px; height:11px; border-radius:2px; display:inline-block; flex:none}\n.dotlg em{font-style:normal; color:var(--fg); font-weight:600; font-variant-numeric:tabular-nums}\n\n\n.poles{display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:16px}\n.pole{border:1px solid var(--line); border-radius:var(--radius-md); padding:12px 14px; background:var(--surface-draft)}\n.pole .k{font-size:.6875rem; font-weight:500; color:var(--fg-muted); margin-bottom:4px}\n.pole .v{font-size:.9375rem; font-weight:500; line-height:1.45}\n.pole .s{font-size:.75rem; color:var(--fg-muted); margin-top:4px}\n\n\n.ctxrow{display:flex; flex-wrap:wrap; gap:6px; align-items:center; margin-top:12px}\n.ctx{display:inline-flex; align-items:center; gap:5px; height:27px; padding:0 11px; border-radius:var(--radius-full); font-size:.75rem; border:1px solid var(--line-strong); background:var(--surface); transition:border-color var(--dur-fast) var(--ease-out)}\n.ctx.filled{background:var(--accent-soft); border-color:var(--accent-line); color:var(--on-accent-soft)}\n.ctx.add{border-style:dashed; color:var(--fg-muted)}\n.ctx:hover{border-color:var(--line-heavy)}\n.ctxbody{margin-top:10px; border:1px solid var(--line); border-radius:var(--radius-md); padding:11px 13px; background:var(--surface-draft); font-size:.8125rem; line-height:1.7; color:var(--fg-muted); display:none}\n.ctxbody.on{display:block}\n.ctxbody .t{display:block; font-size:.6875rem; font-weight:500; color:var(--fg); margin-bottom:4px}\n\n.recbadge{display:inline-flex; align-items:center; height:15px; padding:0 5px; border-radius:3px; background:var(--lock-line); color:var(--navy-900); font-size:.625rem; font-weight:600; margin-left:5px}\n.strength{font-size:.6875rem; color:var(--fg-muted); white-space:nowrap}\n\n\n\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01ms!important; animation-duration:.01ms!important}}\n\n\n:host{display:block;color-scheme:light}\n.root{min-height:100%}\n.app{grid-template-columns:1fr;min-height:0}\n.nav{display:none}\n.topbar{position:sticky;top:0}\n.tip,.pop,.hint{display:none!important}\n.wrap{max-width:none}\n" + '</style>' + "<div class=\"root\"><div class=\"app\">\n  \n  <aside class=\"nav\">\n    <div class=\"brandrow\">\n      <div class=\"mark\"><span></span></div>\n      <div>\n        <div class=\"pname\">Posting&nbsp;Simulator</div>\n        <div class=\"ptag\">Institute for Latent Publics</div>\n      </div>\n    </div>\n    <div class=\"sect\">작업</div>\n    <ul>\n      <li><a href=\"#\">새 시뮬레이션</a></li>\n      <li><a href=\"#\" class=\"on\">실행 결과</a></li>\n      <li><a href=\"#\">계정 주체 관리</a></li>\n      <li><a href=\"#\">표본 설정</a></li>\n    </ul>\n    <div class=\"sect\">보관</div>\n    <ul>\n      <li><a href=\"#\">지난 실행 24건</a></li>\n      <li><a href=\"#\">문구 수정 이력</a></li>\n    </ul>\n  </aside>\n\n  <main>\n    \n    <div class=\"topbar\">\n      <div class=\"crumb\">\n        <span>실행 결과</span><span class=\"sep\">/</span>\n        <b>새솔초 학교복합시설 설계공모 발표</b>\n        <span class=\"badge badge-mute\">2026-10-12 18:42</span>\n      </div>\n      <div class=\"sp\"></div>\n      <button class=\"btn btn-sm\">PDF 내보내기</button>\n      <button class=\"btn btn-sm btn-primary\">새로운 포스팅 테스트</button>\n    </div>\n\n    <div class=\"wrap\">\n\n      \n      <div class=\"notice\" role=\"note\">\n        <svg width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" aria-hidden=\"true\">\n          <circle cx=\"8\" cy=\"8\" r=\"7\" stroke=\"#633806\" stroke-width=\"1.5\"/>\n          <path d=\"M8 4.8v4.4M8 11.4h.01\" stroke=\"#633806\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n        </svg>\n        <p class=\"kn\"><b>이 화면의 모든 수치와 문장은 AI가 생성한 시뮬레이션 결과입니다.</b>\n        실제 사람의 응답이 아니며 현실의 반응과 차이가 있을 수 있습니다. 게시 여부를 가리는 참고 자료로만 사용하십시오.\n        본 결과물은 의뢰 고객에게만 제공되는 비공개 자료이며, 외부 공개 자료에 인용할 경우 그에 따른 책임은 이용자에게 있습니다.</p>\n      </div>\n\n      \n      <div class=\"card\">\n        <div class=\"card-hd\">\n          <h2>검토 대상 포스팅</h2>\n          <div class=\"sp\"></div>\n          <div class=\"seg\" role=\"group\" aria-label=\"게시 매체\">\n            <button aria-pressed=\"true\">소셜미디어 게시물</button>\n            <button aria-pressed=\"false\" disabled title=\"같은 내용을 보도자료 형식으로 재실행 (v2)\">보도자료</button>\n          </div>\n          <button class=\"btn btn-sm\" id=\"cfgBtn\" aria-expanded=\"false\">실행 설정</button>\n        </div>\n        <div class=\"card-pad\">\n          <div class=\"post\">\n            <div class=\"meta\">\n              <div class=\"av\">새솔</div>\n              <div>\n                <div class=\"who\">새솔도시공사 <span class=\"badge badge-mute\">가상</span></div>\n                <div class=\"when\">공식 페이지 · 팔로워 8,412</div>\n              </div>\n            </div>\n            <div class=\"body kn\" id=\"postBody\"></div>\n          </div>\n\n          <div class=\"ctxrow\">\n            <span class=\"lbl\" style=\"margin-right:2px\">추가 정보</span>\n            <button class=\"ctx filled\" data-ctx=\"who\">발언자 맥락</button>\n            <button class=\"ctx add\" data-ctx=\"etc\">기타 맥락 +</button>\n            <span style=\"font-size:.6875rem;color:var(--fg-subtle)\">넣지 않아도 결과는 나옵니다</span>\n          </div>\n          <div class=\"ctxbody kn\" id=\"ctx-who\">\n            <span class=\"t\">발언자 맥락</span>\n            2023년 설립한 지방공기업. 새솔지구 공공분양·행복주택 3,000세대 공급을 주관. 2026년 상반기 지구 내 생활SOC\n            준공 지연으로 입주예정자 협의회와 마찰이 있었고 지역 언론에 두 차례 보도됨. 구도심 주민 사이에\n            \"신도시만 챙긴다\"는 인식이 일부 형성되어 있음.\n          </div>\n          <div class=\"ctxbody kn\" id=\"ctx-etc\">\n            <span class=\"t\">기타 맥락: 비어 있음</span>\n            사업 배경, 앞선 보도, 주민 민원, 같은 계정이 최근에 한 말처럼 이 글을 읽는 사람이 이미 알고 있을 법한 것을\n            자유롭게 적는 칸입니다. <b style=\"color:var(--fg)\">비워 두어도 결과는 나옵니다.</b>\n            채울수록 반응이 이 계정의 사정에 맞게 조정됩니다.\n          </div>\n\n          <div class=\"cfgbody\" id=\"cfgPanel\">\n            <div class=\"cfggrid\">\n              <dl class=\"kv\">\n                <dt>표본</dt><dd class=\"tnum\">6,000명 · 경기 신도시 유형 인구구성</dd>\n                <dt>인구 데이터</dt><dd>populi-core v2 · 한국 인구 100만 명 기반</dd>\n                <dt>점수 산정</dt><dd>6,000명 한 번에 · <span class=\"tnum\">11초</span></dd>\n                <dt>의견 문장</dt><dd>고른 집단만 생성 · <span class=\"tnum\">9건</span></dd>\n                <dt>보기 기준</dt><dd>탭은 늘 고정 · 추천만 자동</dd>\n              </dl>\n              <div>\n                <div class=\"lbl\" style=\"margin-bottom:6px\">색 램프</div>\n                <div class=\"seg\" role=\"group\" aria-label=\"색 램프 선택\">\n                  <button id=\"rampA\" aria-pressed=\"true\">빨강 ↔ 초록</button>\n                  <button id=\"rampB\" aria-pressed=\"false\">색각 보정</button>\n                </div>\n                <p class=\"kn\" style=\"font-size:.6875rem;color:var(--fg-muted);margin-top:8px\" id=\"rampNote\"></p>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      \n      <div class=\"sec\">\n        <div class=\"sectitle\">\n          <div class=\"no\">1</div>\n          <h2>이 글을 올리면</h2>\n          <div class=\"sub\">표본 6,000명이 읽었을 때의 반응</div>\n        </div>\n        <div class=\"card card-pad\">\n          <div class=\"scorewrap\">\n            <div class=\"verdict\">\n              <div class=\"vtop\">\n                <div class=\"vnum\" id=\"heroVal\"></div>\n                <div>\n                  <div class=\"vmetric\">반응 점수<button class=\"hint\" data-pop=\"score\" aria-label=\"반응 점수 설명\">?</button></div>\n                  <div class=\"vbadge\" id=\"vBadge\"></div>\n                </div>\n              </div>\n              <div class=\"vscore\">\n                <div class=\"minibar\"><div class=\"fillbar\" id=\"gaugeRamp\"></div><div class=\"pin\" id=\"gaugePin\"></div></div>\n                <span class=\"tnum\">부정 −100 · 중립 0 · 긍정 +100</span>\n              </div>\n              <p class=\"vlead kn\" id=\"vLead\"></p>\n            </div>\n            <div class=\"dotwrap\">\n              <div class=\"lbl\" style=\"margin-bottom:7px\">100명이 읽는다면</div>\n              <div class=\"dots\" id=\"dots\" role=\"img\" aria-label=\"100명 중 반응 분포\"></div>\n              <div class=\"dotlg\" id=\"dotLegend\"></div>\n            </div>\n          </div>\n\n          <div class=\"poles\">\n            <div class=\"pole\">\n              <div class=\"k\">가장 긍정적인 집단</div>\n              <div class=\"v\" id=\"poleHi\"></div>\n              <div class=\"s\" id=\"poleHiS\"></div>\n            </div>\n            <div class=\"pole\">\n              <div class=\"k\">가장 부정적인 집단</div>\n              <div class=\"v\" id=\"poleLo\"></div>\n              <div class=\"s\" id=\"poleLoS\"></div>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      \n      <div class=\"sec\">\n        <div class=\"sectitle\">\n          <div class=\"no\">2</div>\n          <h2>어떤 사람이 어떻게 반응하나</h2>\n          <div class=\"sub\">칸을 누르면 그 사람들이 실제로 한 말이 아래에 열립니다</div>\n          <div class=\"sp\"></div>\n          <div class=\"seg\" role=\"group\" aria-label=\"보기 기준 선택\">\n            <button data-axis=\"age-income\" aria-pressed=\"true\">나이 × 소득</button>\n            <button data-axis=\"age-family\" aria-pressed=\"false\">나이 × 가족<span class=\"recbadge\">추천</span></button>\n            <button data-axis=\"age-region\" aria-pressed=\"false\">나이 × 사는 곳</button>\n          </div>\n        </div>\n        <div class=\"card card-pad\">\n          <div class=\"hmlayout\">\n            <div>\n              <div class=\"hmscroll\"><div id=\"hmHost\"></div></div>\n              <div class=\"hmlegend\">\n                <div class=\"scalelg\">\n                  <div class=\"lbl\">색과 숫자: 긍정·부정 정도</div>\n                  <div class=\"scalebar\" id=\"scaleBar\"></div>\n                  <div class=\"ends\"><span>부정</span><span>중립</span><span>긍정</span></div>\n                </div>\n                <div>\n                  <div class=\"lbl\" style=\"margin-bottom:5px\">빗금: 그 안에서 의견이 갈리나<button class=\"hint\" data-pop=\"spread\" aria-label=\"빗금 설명\">?</button></div>\n                  <div class=\"texlg\">\n                    <div class=\"item\"><div class=\"sw\" data-tex=\"0\"></div>거의 한목소리</div>\n                    <div class=\"item\"><div class=\"sw\" data-tex=\"1\"></div>갈림</div>\n                    <div class=\"item\"><div class=\"sw\" data-tex=\"2\"></div>완전히 양분</div>\n                  </div>\n                </div>\n                <div>\n                  <div class=\"lbl\" style=\"margin-bottom:5px\">빈 칸<button class=\"hint\" data-pop=\"sparse\" aria-label=\"빈 칸 설명\">?</button></div>\n                  <div class=\"texlg\">\n                    <div class=\"item\"><div class=\"sw\" style=\"border-style:dashed;background:var(--surface-muted)\"></div>사람이 적어 보류</div>\n                  </div>\n                </div>\n              </div>\n              <details class=\"tv\">\n                <summary>표로 보기 (색 없이 동일 데이터)</summary>\n                <div id=\"tableHost\"></div>\n              </details>\n            </div>\n\n            <div>\n              <div class=\"card card-pad\" style=\"box-shadow:none;background:var(--surface-draft)\">\n                <div class=\"lbl\">무엇이 의견을 가르나<button class=\"hint\" data-pop=\"factor\" aria-label=\"계산 방식 설명\">?</button></div>\n                <p style=\"font-size:.6875rem;color:var(--fg-subtle);margin:2px 0 10px\">이 글에 한해, 반응 차이를 가장 크게 만드는 것부터</p>\n                <div class=\"factor\" id=\"factorHost\"></div>\n                <p class=\"kn\" style=\"font-size:.6875rem;color:var(--fg-muted);margin-top:10px;padding-top:10px;border-top:1px solid var(--line)\">\n                  이 글은 소득이나 사는 곳보다 <b style=\"color:var(--fg);font-weight:600\">집에 초등학생 자녀가 있는지</b>에서 두 배 이상 크게 갈립니다.\n                  그래서 위에서 <b style=\"color:var(--fg);font-weight:600\">나이 × 가족</b>에 추천 표시가 붙어 있습니다. 보기 기준 자체는 글이 바뀌어도 늘 같은 세 가지입니다.\n                </p>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      \n      <div class=\"sec\">\n        <div class=\"sectitle\">\n          <div class=\"no\">3</div>\n          <h2>개인별 의견</h2>\n          <div class=\"sub\" id=\"opSub\">40–49세 × 7분위</div>\n        </div>\n        <div class=\"card card-pad\">\n          <div id=\"opHost\"></div>\n          <div style=\"display:flex;align-items:center;gap:10px;margin-top:12px\">\n            <button class=\"btn btn-sm\" id=\"moreOp\">다른 의견 더 들어보기</button>\n            <span style=\"font-size:.6875rem;color:var(--fg-subtle)\" id=\"moreOpNote\">이 집단에서 의견을 세 건 더 생성합니다</span>\n          </div>\n          <p class=\"kn\" style=\"font-size:.6875rem;color:var(--fg-muted);margin-top:12px;padding-top:12px;border-top:1px solid var(--line)\">\n            스코어는 전 표본 <span class=\"tnum\">6,000</span>명에 대해 한 번에 산정되고, 의견 문장은 선택한 집단에 대해서만 생성됩니다.\n            <span class=\"badge badge-lock\">소수 의견</span>은 같은 셀 안에서 평균과 부호가 반대인 응답입니다. 집단을 하나의 입장으로 묶지 않기 위한 장치입니다.\n          </p>\n        </div>\n      </div>\n\n      \n      <div class=\"sec\">\n        <div class=\"sectitle\">\n          <div class=\"no\">4</div>\n          <h2>최종 분석 요약</h2>\n          <div class=\"sub\">판단 근거 · 위험 문구 · 수정 제안</div>\n        </div>\n\n        <div class=\"sumcard\">\n          <h2>\n            <svg width=\"15\" height=\"15\" viewBox=\"0 0 16 16\" fill=\"none\" aria-hidden=\"true\">\n              <path d=\"M8 1.6l1.7 4.1 4.3.3-3.3 2.8 1 4.3L8 10.9l-3.7 2.2 1-4.3L2 6l4.3-.3L8 1.6z\" fill=\"#042c53\"/>\n            </svg>\n            읽어야 할 네 가지\n          </h2>\n          <ol>\n            <li class=\"kn\">전체 평균은 <b id=\"nMean\"></b>으로 약한 호감이지만, 올려도 된다는 뜻은 아닙니다.\n              100명 중 긍정 <b id=\"nPos\"></b>과 부정 <b id=\"nNeg\"></b>이 거의 같은 크기로 맞서 있습니다.</li>\n            <li class=\"kn\">갈리는 지점은 소득도 사는 곳도 아니라 <b>집에 초등학생 자녀가 있는지</b>입니다.\n              그런 집은 평균 <b id=\"nKid\"></b>, 그렇지 않은 집은 <b id=\"nNokid\"></b>로 방향이 아예 반대입니다. 같은 지구에 사는 사람들인데도 그렇습니다.</li>\n            <li class=\"kn\">부정 반응의 절반 이상이 <b>설계안이 아니라 운영시간과 출입 관리</b>를 두고 나왔습니다.\n              공모 지침에 운영 계획이 없으면 어떤 설계안을 뽑아도 같은 반발이 돌아옵니다.</li>\n            <li class=\"kn\">가장 부정적인 칸(<span id=\"nLo\"></span>) 안에도 <b>긍정적인 사람이 섞여</b> 있습니다.\n              한 집단을 하나의 입장으로 묶어 대응하면 그쪽을 놓칩니다.</li>\n          </ol>\n          <div class=\"meet\">\n            <span class=\"lbl\" style=\"align-self:center\">게시 전에 먼저 만나야 할 집단</span>\n            <span class=\"badge badge-info\">학령아동 맞벌이 가구</span>\n            <span class=\"badge badge-info\">교대·야간 근무 가구</span>\n            <span class=\"badge badge-lock\">장애아동 가구 · n=41 추정 불안정</span>\n          </div>\n        </div>\n\n        <div class=\"card\" style=\"margin-top:14px\">\n          <div class=\"card-hd\">\n            <h2>위험 문구와 수정 제안</h2>\n            <div class=\"sub\">항목에 마우스를 올리면 위 원문에서 해당 문장이 표시됩니다</div>\n          </div>\n          <div class=\"risk\" id=\"riskHost\"></div>\n        </div>\n      </div>\n\n      \n      <details class=\"tv\" style=\"margin-top:22px\">\n        <summary style=\"font-size:.8125rem;color:var(--fg);font-weight:500\">숫자가 어떻게 나오는지: 자세한 설명</summary>\n        <div class=\"card card-pad\" style=\"margin-top:10px;font-size:.8125rem;line-height:1.8;color:var(--fg-muted)\">\n          <p class=\"kn\"><b style=\"color:var(--fg)\">반응 점수(−100 ~ +100).</b> 각 사람의 반응을 「긍정 ↔ 부정」 방향 하나로 투영해 얻은 값입니다\n            (semantic projection). 설문처럼 선택지를 고르게 하는 것이 아니라, 반응을 그 축 위의 좌표로 바꾸는 방식입니다.\n            전체 점수는 표본 가중치를 반영한 평균입니다.</p>\n          <p class=\"kn\" style=\"margin-top:10px\"><b style=\"color:var(--fg)\">100명이 읽는다면.</b> 점수 분포를 정규분포로 근사해\n            <code>+15 초과</code>를 긍정, <code>−15 미만</code>을 부정, 그 사이를 중립으로 나눈 비율입니다. 반올림 때문에 합이 100에서 1 벗어날 수 있습니다.</p>\n          <p class=\"kn\" style=\"margin-top:10px\"><b style=\"color:var(--fg)\">빗금(의견이 갈리는 정도).</b> 그 칸 안 점수들의 표준편차입니다.\n            38 미만이면 빗금 없음, 38~48이면 옅은 빗금, 48 이상이면 짙은 빗금입니다. 평균이 같아도 빗금이 짙으면 전혀 다른 상황입니다.</p>\n          <p class=\"kn\" style=\"margin-top:10px\"><b style=\"color:var(--fg)\">무엇이 의견을 가르나.</b> 변수별 <b style=\"color:var(--fg)\">에타 제곱(η²)</b>입니다.\n            전체 점수 차이 중 그 변수 하나로 설명되는 비율. 0~1 값이고, 통상 0.01 작음 · 0.06 중간 · 0.14 이상 큼으로 읽습니다.\n            현재 가족 구성 0.21 · 나이 0.14 · 소득 0.09 · 사는 곳 0.07 · 자가·임차 0.03입니다.</p>\n          <p class=\"kn\" style=\"margin-top:10px\"><b style=\"color:var(--fg)\">빈 칸.</b> 해당 조합에 들어가는 사람이 30명 미만이면 점수를 내지 않고 비워 둡니다.\n            적은 인원으로 낸 평균은 흔들리기 때문입니다. 숨기지 않고 자리를 남기는 것은 어디가 비었는지도 판단 재료이기 때문입니다.</p>\n          <p class=\"kn\" style=\"margin-top:10px\"><b style=\"color:var(--fg)\">색.</b> 기본 램프는 적록색약 조건에서 두 끝이 측정상 구분되지 않습니다(ΔE 4.6, 안전 기준 8).\n            그래서 모든 칸에 부호가 붙은 숫자를 함께 넣었고, 위 설정에서 색각 보정 램프(ΔE 23.6)로 바꿀 수 있습니다.</p>\n        </div>\n      </details>\n\n      \n      <footer>\n        <div class=\"fg\">\n          <p class=\"kn\"><b>AI 생성물 고지.</b> 본 서비스는 생성형 AI를 기반으로 동작하며, 화면의 모든 수치·의견 문장은\n            AI가 생성한 것입니다. 실제 사람의 응답이 아니고 여론조사가 아닙니다. 내보내는 PDF에는 기계 판독용 메타데이터가 함께 기록됩니다.</p>\n          <p class=\"kn\"><b>비공개 원칙.</b> 업로드한 내용과 산출물은 의뢰 고객만 열람할 수 있고, 모델 학습이나 연구에 사용하지 않습니다.\n            고객이 산출물을 외부 공개 자료에 활용하는 경우 그에 따른 모든 책임은 고객에게 있습니다.</p>\n          <p class=\"kn\"><b>해석의 한계.</b> 합성 응답은 집단 간 상대 비교와 갈림 지점 탐색에 쓰도록 설계되었습니다.\n            개인 단위 예측과 절대 수치의 정확도는 보장되지 않으며, 중요한 의사결정 전에는 실제 당사자 조사가 필요합니다.</p>\n        </div>\n        <p style=\"margin-top:14px;color:var(--fg-subtle)\">시안 · 2026-10-12 · 사례와 기관명은 모두 가상입니다. 디자인 시스템 v1 토큰 기준.</p>\n      </footer>\n    </div>\n  </main>\n</div>\n\n<div class=\"tip\" id=\"tip\" role=\"status\" aria-live=\"polite\"></div></div>";
  try {

/* ══════════════════════════════════════════════════════════════
   1. 색 램프: 발산형(diverging): 두 극 + 중립 회색
      · 기본 A : brick ↔ moss (요청) : 적록색약 ΔE 4.6 → 셀 숫자 필수
      · 보정 B : amber ↔ navy       : protan ΔE 23.6, 전 항목 통과
      두 램프 모두 arm별 명도 단조 증가 검증됨.
   ══════════════════════════════════════════════════════════════ */
const RAMPS = {
  A:{ name:'빨강 ↔ 초록',
      neg:['#eceae3','#f6dcdc','#e6b0b0','#cf7a7a','#b84a4a','#8c2626'],
      pos:['#eceae3','#e3eed3','#c3d9a1','#9cc06f','#6f9c3a','#3b6d11'],
      note:'기본 램프입니다. 적록색약이 있으면 빨강과 초록이 비슷하게 보일 수 있어, 모든 칸에 숫자를 함께 넣었습니다.' },
  B:{ name:'색각 보정 (앰버 ↔ 네이비)',
      neg:['#eceae3','#faeeda','#f0d2a3','#e0ac63','#c98a2e','#b4701a'],
      pos:['#eceae3','#e6f1fb','#b5d4f4','#85b7eb','#4a93d9','#185fa5'],
      note:'주황 ↔ 파랑으로 바꾼 램프입니다. 색각 유형과 관계없이 두 끝이 구분됩니다. 따뜻한 색이 부정, 차가운 색이 긍정입니다.' }
};
let ramp = 'A';

const SG = v => (v>0?'+':(v<0?'\u2212':'')) + Math.abs(v);
const hex2rgb = h => [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const rgb2css = c => `rgb(${c.map(v=>Math.round(v)).join(',')})`;
function armColor(stops, t){            // t: 0 → 1
  const x = Math.max(0,Math.min(1,t)) * (stops.length-1);
  const i = Math.min(Math.floor(x), stops.length-2), f = x-i;
  const a = hex2rgb(stops[i]), b = hex2rgb(stops[i+1]);
  return rgb2css(a.map((v,k)=>v+(b[k]-v)*f));
}
/* 주변합 숫자는 색 없이 읽혀야 하므로 활성 램프의 진한 끝 색만 빌려 쓴다 */
const margInk = v => v < 0
  ? (ramp==='A' ? 'var(--negative)' : '#9e6116')
  : (ramp==='A' ? 'var(--positive)' : 'var(--navy-600)');
const scoreColor = s => s < 0
  ? armColor(RAMPS[ramp].neg, Math.min(1,-s/100))
  : armColor(RAMPS[ramp].pos, Math.min(1, s/100));
const lightness = css => { const [r,g,b]=css.match(/\d+/g).map(Number);
  return (0.2126*r + 0.7152*g + 0.0722*b)/255; };
const inkOn = css => lightness(css) < 0.55 ? '#ffffff' : 'var(--fg)';

/* 해칭: 45° 한 각도만. 분산(SD) 세 단계. 장식이 아니라 세 번째 데이터 채널. */
function texStyle(level, dark){
  if(!level) return 'none';
  const c = dark ? 'rgba(255,255,255,.34)' : 'rgba(0,0,0,.16)';
  const period = level === 2 ? 6 : 11;
  return `repeating-linear-gradient(45deg, ${c} 0 1.3px, transparent 1.3px ${period}px)`;
}
const sdLevel = sd => sd >= 48 ? 2 : (sd >= 38 ? 1 : 0);

/* ══════════════════════════════════════════════════════════════
   2. 데이터: 결정론적 생성. 가상 사례이며 실제 조사치가 아님.
   ══════════════════════════════════════════════════════════════ */
const AGE = ['19–29','30–39','40–49','50–59','60–69','70+'];
const AGE_EFF = [22,-16,-22,4,17,13];
const AGE_SD  = [26,50,54,38,30,27];
const AGE_SHARE = [.17,.21,.22,.17,.14,.09];
const N_TOTAL = 6000;

function jitter(a,b){ const s = Math.sin((a+1)*12.9898 + (b+1)*78.233)*43758.5453; return (s - Math.floor(s))*2-1; }

const AXES = {
  'age-income':{
    rowLabel:'나이', colLabel:'소득: 낮은 쪽부터 1에서 10까지',
    rows:AGE, cols:['1','2','3','4','5','6','7','8','9','10'], colSuffix:'분위',
    groups:[['하위',3],['중위',4],['상위',3]],
    colNote:'1이 하위 10%',
    build(r,c){
      const dec = c+1;
      let m = 10 + AGE_EFF[r] + (14 - 3.2*(dec-1));
      if((r===1||r===2) && dec>=7) m -= 9;
      if(r>=4 && dec<=3) m += 5;
      m += jitter(r,c)*5;
      let sd = AGE_SD[r] + jitter(c,r)*4 + (dec>=7 && (r===1||r===2) ? 3 : 0);
      // 소득분위 분포: 고령일수록 하위분위에 몰림
      const tilt = r>=4 ? (1.45 - 0.09*(dec-1)) : (r===0 ? (1.2 - 0.045*(dec-1)) : (0.78 + 0.05*(dec-1)));
      const n = Math.round(N_TOTAL * AGE_SHARE[r] * tilt/10);
      return {m, sd, n};
    }
  },
  'age-family':{
    rowLabel:'나이', colLabel:'가족 구성: 여섯 유형',
    rows:AGE, cols:['학령아동','미취학아동','성인자녀','자녀없음 부부','1인가구','조손·한부모'],
    groups:null, colNote:'없는 조합은 빈 칸으로 둡니다',
    build(r,c){
      const FAM_EFF = [-30,-8,14,20,24,4];
      const FAM_SD  = [52,46,30,27,25,44];
      const N = [ //         학령  미취학 성인자녀 부부  1인   조손한부모
        [  0,  40,   0, 120, 560,  22],   // 19–29
        [240, 430,   0, 210, 210,  58],   // 30–39
        [560, 120,  90, 230, 180,  96],   // 40–49
        [120,  14, 420, 290, 150,  64],   // 50–59
        [ 18,   0, 330, 300, 170,  52],   // 60–69
        [  6,   0, 120, 210, 190,  26]    // 70+
      ];
      let m = 6 + FAM_EFF[c] + AGE_EFF[r]*0.45 + jitter(r+9,c)*6;
      let sd = (FAM_SD[c] + AGE_SD[r])/2 + jitter(c+5,r)*3;
      return {m, sd, n:N[r][c]};
    }
  },
  'age-region':{
    rowLabel:'나이', colLabel:'사는 곳: 네 구역',
    rows:AGE, cols:['새솔지구 입주예정','인근 구도심','경기 기타','서울·인천'],
    groups:null, colNote:'',
    build(r,c){
      const REG_EFF = [-4,16,6,2];
      const REG_SD  = [50,34,30,28];
      const N = [
        [210, 240, 380, 190],
        [430, 250, 420, 160],
        [470, 300, 430, 120],
        [190, 340, 400,  90],
        [100, 390, 310,  60],
        [ 40, 300, 180,  35]
      ];
      let m = 6 + REG_EFF[c] + AGE_EFF[r]*0.8 + jitter(r+3,c+7)*6;
      if(c===0 && (r===1||r===2)) m -= 11;      // 입주예정 학부모: 전용 기대 충돌
      if(c===1 && r>=4) m += 9;                  // 구도심 고령: 접근성
      let sd = (REG_SD[c] + AGE_SD[r])/2 + jitter(c+1,r+1)*3;
      return {m, sd, n:N[r][c]};
    }
  }
};

const grids = {};
for(const key in AXES){
  const ax = AXES[key];
  grids[key] = ax.rows.map((_,r)=> ax.cols.map((_,c)=>{
    const d = ax.build(r,c);
    return {m:Math.max(-100,Math.min(100,Math.round(d.m))), sd:Math.round(d.sd), n:d.n};
  }));
}

/* 정규 근사로 선호 / 중립 / 비선호 비율 */
const erf = x => { const s=Math.sign(x); x=Math.abs(x);
  const t=1/(1+0.3275911*x);
  return s*(1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x)); };
const cdf = (x,m,sd) => 0.5*(1+erf((x-m)/(sd*Math.SQRT2)));
function shares(m,sd){
  const neg = cdf(-15,m,sd), pos = 1-cdf(15,m,sd);
  return {neg:Math.round(neg*100), pos:Math.round(pos*100), mid:100-Math.round(neg*100)-Math.round(pos*100)};
}
function overall(key){
  const g = grids[key]; let w=0, sum=0, sum2=0;
  g.forEach(row=>row.forEach(c=>{ if(c.n>0){ w+=c.n; sum+=c.m*c.n; sum2+=(c.m*c.m + c.sd*c.sd)*c.n; }}));
  const m = sum/w;
  return {m, sd:Math.sqrt(sum2/w - m*m), n:w};
}

const FACTORS = [
  {nm:'집에 초등학생 자녀가 있는지', eta:0.21},
  {nm:'나이', eta:0.14},
  {nm:'소득', eta:0.09},
  {nm:'사는 곳', eta:0.07},
  {nm:'자가인지 임차인지', eta:0.03}
];

/* 원문: 문장 단위로 쪼개 리스크를 귀속시킨다 */
const SENTENCES = [
  {id:'s1', t:'새솔지구 새솔초등학교 학교복합시설 설계공모를 시작합니다.', k:null},
  {id:'s2', t:' 수영장과 체육관, 작은도서관, 다함께돌봄센터가 학교와 한 울타리 안에 들어섭니다.', k:null},
  {id:'s3', t:' 학생은 수업시간에, 주민은 방과 후와 주말에 이용합니다. 운영시간은 평일 18시–21시, 주말 9시–18시로 계획하고 있습니다.', k:'risk'},
  {id:'s4', t:' 학생 안전을 위해 주민 출입구는 학교 출입구와 분리됩니다.', k:'risk'},
  {id:'s5', t:' 3,000세대 새솔지구와 인근 구도심 주민이 함께 쓰는 시설로 만들겠습니다.', k:'mixed'},
  {id:'s6', t:' 설계공모 지침은 10월 20일 공고 예정입니다.', k:null}
];

const RISKS = [
  {ref:'s3', d:-14, q:'운영시간은 평일 18시–21시, 주말 9시–18시로 계획하고 있습니다.',
   seg:'교대·야간 근무 가구 (평균 −33, n=287) · 맞벌이 30–40대 (−24, n=612)',
   fix:'운영시간은 입주 후 주민 수요조사로 확정하며, 야간·교대 근무 가구를 위한 연장 운영을 함께 검토합니다.'},
  {ref:'s4', d:-7, q:'학생 안전을 위해 주민 출입구는 학교 출입구와 분리됩니다.',
   seg:'학령아동 가구 (−26, n=944): 출입구 분리의 실효성 자체를 의심',
   fix:'주민 동선은 학생 활동구역과 물리적으로 분리되고, 수업시간에는 주민시설을 운영하지 않습니다. 저녁 시간에는 상시 관리인이 배치됩니다.'},
  {ref:'s5', d:-6, q:'3,000세대 새솔지구와 인근 구도심 주민이 함께 쓰는 시설로 만들겠습니다.',
   seg:'입주예정 30–40대 −6 (전용 기대와 충돌) ↔ 구도심 60대 이상 +11 (접근성). 두 집단에 정반대로 작용',
   fix:'문구는 유지를 권합니다. 표현을 바꾸면 한쪽을 잃습니다. 대신 이용 쿼터나 예약 방식을 한 줄 덧붙여 양쪽의 다른 불안을 각각 해소하십시오.'},
  {ref:null, d:null, q:'누락: 무장애 동선과 장애아동 돌봄에 대한 언급이 없습니다.',
   seg:'장애아동 가구 (−12, n=41). 표본이 작아 추정이 불안정합니다. 수치보다 "본조사 필요" 신호로 읽으십시오.',
   fix:'모든 주민시설은 무장애 동선으로 계획하며, 돌봄센터는 장애아동 통합 프로그램을 포함합니다.'}
];

/* 개별 의견: 선택한 셀에 대해서만 LLM으로 생성된다 */
const OPINIONS = {
  'age-income|2|6':[
    {nm:'김성호', dm:'43세 남성 · 사무직 · 경기 · 7분위 · 학령아동 2명', sc:-38, kind:'major',
     t:'수영장 때문에 외부 성인이 매일 학교 안을 드나드는 구조입니다. 출입구를 나눴다고 해도 운동장과 복도는 결국 겹칩니다. 아이가 다니는 학교에 저녁마다 모르는 사람이 들어오는 걸 환영할 학부모는 없습니다.'},
    {nm:'이정원', dm:'38세 여성 · 간호사(3교대) · 경기 · 7분위 · 맞벌이', sc:-21, kind:'major',
     t:'돌봄센터는 반갑습니다. 그런데 평일 18시부터 21시까지면 제 근무로는 쓸 수가 없어요. 결국 시간이 맞는 사람만 쓰는 시설이 됩니다. 저희 같은 집은 또 빠지는 거죠.'},
    {nm:'박미경', dm:'45세 여성 · 자영업 · 경기 · 7분위 · 학령아동 1명', sc:34, kind:'minor',
     t:'저는 찬성입니다. 아이 수영 가르치려고 차로 20분을 나가는데, 걸어서 갈 수 있다면 그게 더 안전합니다. 외부인 출입이 걱정이라면 저녁 시간 관리인을 두라고 요구하면 되는 일입니다.'}
  ],
  'age-income|0|1':[
    {nm:'정우진', dm:'27세 남성 · 생산직 · 경기 · 2분위 · 행복주택 1인가구', sc:41, kind:'major',
     t:'퇴근하고 걸어서 갈 수 있는 체육관이 생긴다는 게 제일 큽니다. 지금은 사설 헬스장 월 7만 원 내고 다니는데 그게 없어지면 그 돈이 그대로 남습니다.'},
    {nm:'한소영', dm:'24세 여성 · 사회초년생 · 경기 · 2분위 · 1인가구', sc:12, kind:'minor',
     t:'좋긴 한데 9시에 닫으면 저는 거의 못 씁니다. 야근하고 오면 이미 끝나 있을 시간이에요. 생긴다는 것만으로 반갑다고 하기는 좀 그렇습니다.'}
  ],
  'age-family|1|0':[
    {nm:'최현주', dm:'36세 여성 · 사무직 · 새솔지구 입주예정 · 학령아동 1명', sc:-44, kind:'major',
     t:'저희는 학교 때문에 이 지구를 골랐습니다. 그 학교를 주민시설과 같이 쓴다는 건 처음 듣는 이야기고, 분양 안내에도 없었습니다. 설계공모보다 먼저 입주예정자 설명회를 해야 하는 일입니다.'},
    {nm:'윤태욱', dm:'34세 남성 · 교사 · 경기 · 학령아동 1명', sc:-9, kind:'major',
     t:'시설을 같이 쓰는 건 방향은 맞습니다. 다만 관리 주체가 교육청인지 시인지가 안 정해지면 사고가 났을 때 책임이 뜹니다. 공모 지침에 그게 먼저 들어가야 합니다.'}
  ]
};

/* 손으로 쓰지 않은 셀의 의견은 셀의 스코어·분산에 맞춰 구성한다.
   실제 제품에서는 이 자리가 LLM 생성 결과로 채워진다. */
const SURNAME = ['김','이','박','최','정','강','조','윤','장','임','한','오','서','신','권','황'];
const FIRST_M = ['성호','정훈','우진','태욱','민석','재현','동규','현우','상우','기영','준서','영수'];
const FIRST_F = ['정원','미경','현주','소영','은지','지혜','수연','영란','보람','하나','세진','다인'];
const OCC = [
  ['생산직','사회초년생','물류 기사','카페 운영','간호사','대학원생'],
  ['사무직','교사','간호사','프리랜서','자영업','연구원'],
  ['사무직','자영업','공무원','학원 강사','건설기술자','간호사'],
  ['자영업','사무직','공무원','요양보호사','택시 기사','주부'],
  ['퇴직','자영업','경비','농업','요양보호사','전직 공무원'],
  ['퇴직','무직','경비','농업','자원봉사','전직 자영업']
];
const NEG_BANK = [
  '학교 안에 외부인이 드나드는 구조는 결국 운동장과 복도에서 겹칩니다. 출입구를 나눴다는 설명만으로는 부족합니다.',
  '운영시간이 저녁 여섯 시부터 아홉 시까지면 저희 같은 사람은 쓸 수가 없습니다. 결국 시간이 맞는 사람만 쓰는 시설이 됩니다.',
  '교육청이 맡는지 시가 맡는지가 아직 없습니다. 사고가 났을 때 책임이 뜨는 구조로 보입니다.',
  '주차 계획이 안 보입니다. 저녁마다 학교 앞이 차로 막히면 등하교가 더 위험해집니다.',
  '체육관과 수영장이 들어오면 소음은 결국 주변 주택으로 갑니다. 생기는 건 반갑지만 바로 옆에 사는 건 다른 문제입니다.',
  '신도시에 또 짓는다는 이야기로 들립니다. 구도심 학교들은 수영장은커녕 체육관도 낡은 채로 있습니다.',
  '이런 내용은 공모 전에 설명회를 먼저 해야 하는 일입니다. 발표부터 하고 의견을 받겠다는 순서가 뒤바뀌었습니다.'
];
const POS_BANK = [
  '걸어서 갈 수 있는 체육시설이 생기는 건 큽니다. 지금은 차로 이십 분을 나가야 합니다.',
  '사설 시설에 매달 내던 돈이 그대로 남습니다. 이런 건 있는 것만으로 생활비가 줄어듭니다.',
  '방과 후에 아이를 맡길 곳이 학교 안에 있다는 건 다른 어떤 조건보다 큽니다.',
  '구도심 쪽에는 이런 시설이 아예 없습니다. 같이 쓴다는 조건이면 저는 찬성입니다.',
  '학교 부지를 저녁과 주말에 비워 두는 게 더 낭비입니다. 같이 쓰는 방향은 맞다고 봅니다.',
  '집 가까이에 실내에서 걸을 수 있는 곳이 생깁니다. 겨울에는 갈 데가 마땅치 않았습니다.',
  '작은도서관이 같이 들어온다는 게 눈에 띕니다. 아이와 같이 갈 곳이 하나 생기는 겁니다.'
];
function prng(seed){ let s = seed; return ()=>{ s = (s*1103515245 + 12345) & 0x7fffffff; return s/0x7fffffff; }; }

function genOpinions(key, r, c, round=0){
  const ax = AXES[key], cell = grids[key][r][c];
  const rnd = prng(r*977 + c*131 + key.length*37 + 7 + round*4441);
  const sign = cell.m === 0 ? 1 : Math.sign(cell.m);
  const ageLo = [19,30,40,50,60,70][r], ageHi = [29,39,49,59,69,82][r];
  const out = [];

  for(let i=0; i<3; i++){
    const minor = (i === 2);
    const s = minor ? -sign : sign;
    const bank = s < 0 ? NEG_BANK : POS_BANK;
    const male = rnd() < 0.5;
    const nm = SURNAME[Math.floor(rnd()*SURNAME.length)]
             + (male ? FIRST_M : FIRST_F)[Math.floor(rnd()*12)];
    const age = ageLo + Math.floor(rnd()*(ageHi-ageLo+1));
    const occ = OCC[r][Math.floor(rnd()*6)];

    let tail;
    if(key === 'age-income')      tail = `경기 · ${ax.cols[c]}분위`;
    else if(key === 'age-family') tail = `경기 · ${ax.cols[c]} 가구`;
    else                          tail = ax.cols[c];

    const mag = minor
      ? 15 + Math.round(rnd()*26)
      : Math.min(92, Math.abs(cell.m) + Math.round((rnd()-0.35)*cell.sd*0.7));
    const sc = s * Math.max(6, mag);

    out.push({
      nm, dm:`${age}세 ${male?'남성':'여성'} · ${occ} · ${tail}`,
      sc, kind: minor ? 'minor' : 'major',
      t: bank[(i*3 + r + c + round*2) % bank.length]
    });
  }
  return out;
}

/* ══════════════════════════════════════════════════════════════
   3. 렌더
   ══════════════════════════════════════════════════════════════ */
let axisKey = 'age-income', selCell = {r:2, c:6}, opExtra = 0;
const $ = s => R.querySelector(s);
const tip = $('#tip');

function showTip(e, html){
  tip.innerHTML = html; tip.style.opacity = '1';
  const r = tip.getBoundingClientRect();
  let x = e.clientX + 14, y = e.clientY + 14;
  if(x + r.width > innerWidth - 8) x = e.clientX - r.width - 14;
  if(y + r.height > innerHeight - 8) y = e.clientY - r.height - 14;
  tip.style.left = x + 'px'; tip.style.top = y + 'px';
}
const hideTip = () => tip.style.opacity = '0';

function renderPost(){
  $('#postBody').innerHTML = SENTENCES
    .map(s => `<span class="s ${s.k||''}" data-sid="${s.id}">${s.t}</span>`).join('');
}

/* ① 한눈 판정: 축 탭과 무관하게 항상 같은 값을 보여준다 */
function renderGauge(){
  const pct = v => (v + 100)/2;
  const stops = [];
  for(let v=-100; v<=100; v+=5) stops.push(`${scoreColor(v)} ${pct(v)}%`);
  const ramp = `linear-gradient(90deg, ${stops.join(',')})`;
  $('#gaugeRamp').style.background = ramp;
  $('#scaleBar').style.background  = ramp;

  const o = overall('age-income'), m = Math.round(o.m), s = shares(o.m, o.sd);
  $('#gaugePin').style.left = `calc(${pct(o.m)}% - 1.5px)`;
  $('#heroVal').textContent = SG(m);
  $('#heroVal').style.color = m===0 ? 'var(--fg)' : margInk(m);

  /* 판정: 숫자가 아니라 문장으로 먼저 말한다 */
  const diff = s.pos - s.neg;
  let label, tone, lead;
  if(Math.abs(diff) < 18){
    label = '의견이 크게 갈립니다'; tone = 'warn';
    lead = `긍정 <b>${s.pos}명</b>과 부정 <b>${s.neg}명</b>이 거의 같은 크기입니다. 점수 하나로는 이 글의 반응을 설명할 수 없습니다.`;
  } else if(diff >= 18){
    label = '대체로 긍정적입니다'; tone = 'pos';
    lead = `부정이 <b>${s.neg}명</b>으로 크지 않습니다. 다만 그 ${s.neg}명이 어디에 몰려 있는지는 아래에서 확인하십시오.`;
  } else {
    label = '부정이 더 많습니다'; tone = 'neg';
    lead = `부정 <b>${s.neg}명</b>이 긍정 <b>${s.pos}명</b>을 넘습니다. 문구를 손보지 않고 올리면 반발이 눈에 띕니다.`;
  }
  const TONE = {
    warn:['var(--lock-soft)','var(--lock)','var(--lock-line)'],
    pos :['var(--positive-soft)','var(--positive)','var(--positive)'],
    neg :['var(--negative-soft)','var(--negative)','var(--negative)']
  }[tone];
  const vb = $('#vBadge');
  vb.textContent = label;
  vb.style.background = TONE[0]; vb.style.color = TONE[1];
  vb.style.boxShadow = `inset 0 0 0 1px ${TONE[2]}`;
  $('#vBadge').style.fontSize = '1.1875rem';
  $('#vLead').innerHTML = lead;

  /* 100명이 읽는다면: 점 100개 */
  const cNeg = scoreColor(-45), cMid = 'var(--surface-muted)', cPos = scoreColor(45);
  let d = '';
  for(let i=0;i<100;i++) d += `<i style="background:${i<s.pos?cPos:(i<s.pos+s.mid?cMid:cNeg)}"></i>`;
  $('#dots').innerHTML = d;
  $('#dotLegend').innerHTML =
    `<span><i class="sw2" style="background:${cPos}"></i>긍정 <em>${s.pos}명</em></span>`+
    `<span><i class="sw2" style="background:${cMid}"></i>중립 <em>${s.mid}명</em></span>`+
    `<span><i class="sw2" style="background:${cNeg}"></i>부정 <em>${s.neg}명</em></span>`;

  /* 양끝 집단: 가족 구성 기준이 가장 읽기 쉬워 거기서 뽑는다 */
  const fax = AXES['age-family'], fg = grids['age-family'];
  let hi=null, lo=null;
  fg.forEach((row,r)=>row.forEach((c,ci)=>{
    if(c.n < 30) return;
    if(!hi || c.m > hi.m) hi = {r,c:ci,...c};
    if(!lo || c.m < lo.m) lo = {r,c:ci,...c};
  }));
  const nm = o2 => `${fax.rows[o2.r]}세 · ${fax.cols[o2.c]}`;
  const sg = SG;
  $('#poleHi').textContent  = nm(hi);
  $('#poleHiS').textContent = `반응 점수 ${sg(hi.m)} · ${hi.n.toLocaleString()}명`;
  $('#poleLo').textContent  = nm(lo);
  $('#poleLoS').textContent = `반응 점수 ${sg(lo.m)} · ${lo.n.toLocaleString()}명`;

  R.querySelectorAll('.texlg .sw[data-tex]').forEach(el=>{
    el.style.backgroundImage = texStyle(+el.dataset.tex, false);
  });
}

function renderHeatmap(){
  const ax = AXES[axisKey], g = grids[axisKey];
  let h = `<table class="hm"><caption class="sr" style="position:absolute;left:-9999px">${ax.rowLabel} × ${ax.colLabel}</caption>`;

  if(ax.groups){
    h += `<tr><th></th>`;
    ax.groups.forEach(([nm,span]) => h += `<th class="grp" colspan="${span}">${nm}</th>`);
    h += `<th></th></tr>`;
  }
  h += `<tr><th></th>` + ax.cols.map(c=>`<th class="colh">${c}</th>`).join('') + `<th class="colh">전체</th></tr>`;

  g.forEach((row,r)=>{
    h += `<tr><th class="rowh">${ax.rows[r]}</th>`;
    row.forEach((cell,c)=>{
      if(cell.n < 30){
        h += `<td><div class="cell sparse" aria-disabled="true"><span class="num tnum">n&lt;30</span></div></td>`;
        return;
      }
      const bg = scoreColor(cell.m), dark = lightness(bg) < 0.55, lv = sdLevel(cell.sd);
      const on = r===selCell.r && c===selCell.c;
      h += `<td><button class="cell" aria-pressed="${on}" data-r="${r}" data-c="${c}"
        aria-label="${ax.rows[r]} ${ax.cols[c]} 선호도 ${cell.m}"
        style="background:${bg}">
        <span class="tex" style="background-image:${texStyle(lv,dark)}"></span>
        <span class="num" style="color:${inkOn(bg)}">${SG(cell.m)}</span></button></td>`;
    });
    // 행 주변합
    let w=0,s=0; row.forEach(c=>{ if(c.n>0){w+=c.n; s+=c.m*c.n;} });
    const rm = w? Math.round(s/w) : 0;
    h += `<td><div class="marg" style="color:${margInk(rm)}">${SG(rm)}</div></td></tr>`;
  });

  // 열 주변합
  h += `<tr><th class="rowh">전체</th>`;
  ax.cols.forEach((_,c)=>{
    let w=0,s=0; g.forEach(row=>{ const cell=row[c]; if(cell.n>0){w+=cell.n; s+=cell.m*cell.n;} });
    const cm = w? Math.round(s/w) : 0;
    h += `<td><div class="marg" style="color:${margInk(cm)}">${SG(cm)}</div></td>`;
  });
  h += `<td><div class="marg" style="background:var(--surface-muted)"></div></td></tr>`;
  h += `</table><div style="font-size:.6875rem;color:var(--fg-subtle);margin-top:6px">${ax.colLabel}${ax.colNote?' · '+ax.colNote:''}</div>`;
  $('#hmHost').innerHTML = h;

  $('#hmHost').querySelectorAll('.cell:not(.sparse)').forEach(btn=>{
    const r=+btn.dataset.r, c=+btn.dataset.c, cell=g[r][c], s=shares(cell.m,cell.sd);
    const lvTxt=['거의 한목소리','의견이 갈림','완전히 양분'][sdLevel(cell.sd)];
    btn.addEventListener('mousemove', e=>showTip(e,
      `<b>${ax.rows[r]} · ${ax.cols[c]}${ax.colSuffix||''}</b>
       <div class="tr"><span>반응 점수</span><span>${SG(cell.m)}</span></div>
       <div class="tr"><span>이 안에서는</span><span>${lvTxt}</span></div>
       <div class="tr"><span>해당 인원</span><span>${cell.n.toLocaleString()}명</span></div>
       <div class="tr"><span>100명이 읽는다면</span><span>긍정 ${s.pos} · 부정 ${s.neg}</span></div>`));
    btn.addEventListener('mouseleave', hideTip);
    btn.addEventListener('click', ()=>{ selCell={r,c}; opExtra=0;
      $('#moreOpNote').textContent='이 집단에서 의견을 세 건 더 생성합니다';
      renderHeatmap(); renderOpinions(); });
  });

  renderTable();
}

function renderTable(){
  const ax = AXES[axisKey], g = grids[axisKey];
  let h = `<table class="dt"><thead><tr><th>${ax.rowLabel}</th>`
    + ax.cols.map(c=>`<th>${c}</th>`).join('') + `</tr></thead><tbody>`;
  g.forEach((row,r)=>{
    h += `<tr><td>${ax.rows[r]}</td>` + row.map(c =>
      c.n<30 ? `<td style="color:var(--fg-subtle)">n&lt;30</td>`
             : `<td>${SG(c.m)} <span style="color:var(--fg-subtle)">(SD ${c.sd} · n ${c.n})</span></td>`
    ).join('') + `</tr>`;
  });
  $('#tableHost').innerHTML = h + `</tbody></table>`;
}

function renderFactors(){
  const strength = (e,i) => i===0 ? '가장 큼' : (e>=0.14 ? '큼' : (e>=0.06 ? '보통' : '작음'));
  $('#factorHost').innerHTML = FACTORS.map((f,i)=>`
    <div class="row">
      <div class="top"><span class="nm">${f.nm}</span><span class="strength">${strength(f.eta,i)}</span></div>
      <div class="track"><div class="fill" style="width:${(f.eta/0.25*100).toFixed(1)}%"></div></div>
    </div>`).join('');
}

function renderOpinions(){
  const ax = AXES[axisKey], cell = grids[axisKey][selCell.r][selCell.c];
  const name = `${ax.rows[selCell.r]} × ${ax.cols[selCell.c]}${ax.colSuffix||''}`;
  const spread = ['의견이 거의 같음','의견이 갈림','의견이 양분됨'][sdLevel(cell.sd)];
  $('#opSub').innerHTML = `${name} · 반응 점수 <b class="tnum">${SG(cell.m)}</b> · ${spread} · ${cell.n.toLocaleString()}명`;

  const key = `${axisKey}|${selCell.r}|${selCell.c}`;
  let list = (OPINIONS[key] || genOpinions(axisKey, selCell.r, selCell.c)).slice();
  for(let k=1; k<=opExtra; k++) list = list.concat(genOpinions(axisKey, selCell.r, selCell.c, k));

  $('#opHost').innerHTML = `<div class="opwrap">` + list.map(o=>{
    const neg = o.sc < 0;
    return `<article class="opcard ${o.kind==='minor'?'minor':''}">
      <div class="hd">
        <div><div class="nm">${o.nm} ${o.kind==='minor'?'<span class="badge badge-lock">소수 의견</span>':''}</div>
        <div class="dm">${o.dm}</div></div>
        <div class="sc" style="background:${neg?'var(--negative-soft)':'var(--positive-soft)'};color:${neg?'var(--negative)':'var(--positive)'}">${SG(o.sc)}</div>
      </div>
      <blockquote class="kn">${o.t}</blockquote>
    </article>`;
  }).join('') + `</div>`;
}

function renderRisks(){
  $('#riskHost').innerHTML = RISKS.map(k=>{
    const miss = k.d === null;
    return `<div class="r" data-ref="${k.ref||''}">
      <div class="d" style="background:${miss?'var(--lock-soft)':'var(--negative-soft)'};color:${miss?'var(--lock)':'var(--negative)'}">${miss?'누락':SG(k.d)}</div>
      <div>
        <p class="q kn">${miss?'':'「'}${k.q}${miss?'':'」'}</p>
        <p class="seg2 kn">${k.seg}</p>
        <p class="fix kn"><b>수정 제안</b> &nbsp;${k.fix}</p>
      </div>
    </div>`;
  }).join('');

  $('#riskHost').querySelectorAll('.r').forEach(el=>{
    const ref = el.dataset.ref;
    el.addEventListener('mouseenter', ()=>{
      if(!ref) return;
      const s = R.querySelector(`[data-sid="${ref}"]`);
      if(s){ s.classList.add('hl');  }
    });
    el.addEventListener('mouseleave', ()=>{
      R.querySelectorAll('.s.hl').forEach(s=>s.classList.remove('hl'));
    });
  });
}

/* ── 컨트롤 ─────────────────────────────────── */
R.querySelectorAll('[data-axis]').forEach(b=>{
  b.addEventListener('click', ()=>{
    R.querySelectorAll('[data-axis]').forEach(x=>x.setAttribute('aria-pressed','false'));
    b.setAttribute('aria-pressed','true');
    axisKey = b.dataset.axis;
    const g = grids[axisKey];
    // 기본 선택: 가장 낮은 셀(n>=30)
    let best = null;
    g.forEach((row,r)=>row.forEach((c,ci)=>{ if(c.n>=30 && (!best || c.m<best.m)) best={r, c:ci, m:c.m}; }));
    selCell = {r:best.r, c:best.c}; opExtra = 0;
    renderGauge(); renderHeatmap(); renderOpinions();
  });
});
$('#moreOp').addEventListener('click', ()=>{
  opExtra++; renderOpinions();
  $('#moreOpNote').textContent = `이 집단에서 ${3 + opExtra*3}건을 들었습니다 · 더 누르면 세 건씩 추가됩니다`;
});
$('#cfgBtn').addEventListener('click', ()=>{
  const on = $('#cfgPanel').classList.toggle('on');
  $('#cfgBtn').setAttribute('aria-expanded', on);
});
function setRamp(which){
  ramp = which;
  $('#rampA').setAttribute('aria-pressed', which==='A');
  $('#rampB').setAttribute('aria-pressed', which==='B');
  $('#rampNote').textContent = RAMPS[which].note;
  renderGauge(); renderHeatmap();
}
$('#rampA').addEventListener('click', ()=>setRamp('A'));
$('#rampB').addEventListener('click', ()=>setRamp('B'));

/* ── 서술 수치는 전부 데이터에서 계산한다 (하드코딩 금지) ── */
function renderNarrative(){
  const sgn = v => SG(Math.round(v));
  const g = grids['age-income'];

  const o = overall('age-income'), s = shares(o.m, o.sd);
  $('#nMean').textContent = sgn(o.m);
  $('#nPos').textContent  = s.pos + '명';
  $('#nNeg').textContent  = s.neg + '명';

  // 학령아동 가구 vs 그 밖: 가구구성 축 col 0
  const fg = grids['age-family'];
  const wmean = cols => { let w=0,sum=0;
    fg.forEach(row=>cols.forEach(ci=>{ const c=row[ci]; if(c.n>0){ w+=c.n; sum+=c.m*c.n; }}));
    return w ? sum/w : 0; };
  $('#nKid').textContent   = sgn(wmean([0]));
  $('#nNokid').textContent = sgn(wmean([1,2,3,4,5]));

  // 소수 의견이 존재하는 칸 (40대 · 소득 7분위)
  const anchor = g[2][6];
  $('#nLo').textContent = `40대 · 소득 중상위, 선호도 ${sgn(anchor.m)}`;
}

/* ── 도움말 팝오버 ─────────────────────────── */
const POPS = {
  score:{t:'반응 점수', b:'반응을 「긍정 ↔ 부정」 한 방향 위의 위치로 바꾼 값입니다. 0이 중립, +100이 가장 긍정, −100이 가장 부정입니다. 설문처럼 점수를 고르게 한 것이 아니라, 반응 자체를 그 축에 투영해 얻습니다.'},
  spread:{t:'빗금: 의견이 갈리는 정도', b:'같은 칸 안의 사람들이 서로 얼마나 다르게 반응했는지입니다. 빗금이 짙을수록 한 집단 안에서도 의견이 갈립니다. <b>평균이 같아도 빗금이 다르면 전혀 다른 상황입니다.</b>'},
  sparse:{t:'빈 칸', b:'그 조합에 해당하는 사람이 30명 미만이면 점수를 내지 않습니다. 적은 인원으로 낸 평균은 쉽게 흔들리기 때문입니다. 숨기지 않고 자리를 남긴 것은 어디가 비었는지도 판단 재료이기 때문입니다.'},
  factor:{t:'무엇이 의견을 가르나', b:'반응 차이를 가장 크게 만드는 것부터 순서대로입니다. 막대가 길수록 그 하나만으로 설명되는 차이가 큽니다. 계산 방식은 화면 맨 아래 <b>「숫자가 어떻게 나오는지」</b>에 적어 두었습니다.'}
};
const pop = document.createElement('div');
pop.className = 'pop'; R.appendChild(pop);
R.addEventListener('click', e=>{
  const h = e.target.closest('.hint');
  if(!h){ pop.classList.remove('on'); return; }
  const d = POPS[h.dataset.pop]; if(!d) return;
  pop.innerHTML = `<span class="t">${d.t}</span>${d.b}`;
  pop.classList.add('on');
  const r = h.getBoundingClientRect(), p = pop.getBoundingClientRect();
  let x = Math.min(r.left, innerWidth - p.width - 12);
  let y = r.bottom + 8;
  if(y + p.height > innerHeight - 12) y = Math.max(12, r.top - p.height - 8);
  pop.style.left = Math.max(12,x) + 'px'; pop.style.top = y + 'px';
  e.stopPropagation();
});

/* ── 선택 입력 맥락 칩 ─────────────────────── */
R.querySelectorAll('.ctx').forEach(b=>{
  b.addEventListener('click', ()=>{
    const id = 'ctx-' + b.dataset.ctx, el = $('#'+id), was = el.classList.contains('on');
    R.querySelectorAll('.ctxbody').forEach(x=>x.classList.remove('on'));
    if(!was) el.classList.add('on');
  });
});

/* ── 초기 렌더 ──────────────────────────────── */
renderPost(); renderFactors(); renderRisks(); renderNarrative();
setRamp('A'); renderOpinions();

  } catch (e) {
    // 그리다 실패하면 정지 화면으로 되돌린다
    host.replaceWith(host.cloneNode(true));
    return;
  }
  host.classList.add('live');

  // 왼쪽 단계 버튼: 시안 안의 해당 구역으로 스크롤
  var secs = R.querySelectorAll('.sec');
  var btns = document.querySelectorAll('[data-psgo]');
  Array.prototype.forEach.call(btns, function (b) {
    b.addEventListener('click', function () {
      var el = secs[+b.getAttribute('data-psgo')];
      if (!el) return;
      var hr = host.getBoundingClientRect(), er = el.getBoundingClientRect();
      var k = hr.height / host.offsetHeight || 1;
      host.scrollTo({ top: host.scrollTop + (er.top - hr.top) / k - 12, behavior: 'smooth' });
      Array.prototype.forEach.call(btns, function (x) { x.classList.toggle('on', x === b); });
    });
  });
})();
