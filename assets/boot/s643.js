"use strict";
/* =====================================================================
   ARENA PASS: HOME + COURSES (2026-12-15, Mohamed: "طبق Arena على
   جزء الموقع التالي: الصفحة الرئيسية والكورسات", with performance
   and formatting high on mobile and computer).
   The benches and the book courses already carry the Arena standard:
   an identity band, a live signature representation of the mechanism,
   a facts row, and the six-stage road. Home and Courses were still
   plain stacked cards. This layer brings the same standard to the
   two doors of the platform, reusing the specialty signature scenes
   from the core-experiments pass (window.__orbArenaCore.scene):
   1. Home: the two pillars become portals with a live signature
      scene (optics bench for the laboratory, the five book spines
      for courses) and a facts row; Orbi's welcome becomes a deep
      identity band; the accuracy ring gains instrument ticks; the
      six-stage road sits under the stats panel; Continue and the
      Daily challenge carry the signature strip of the experiment
      they point at; the three level cards carry their mechanism.
   2. Courses: an identity hero of the five book spines with the
      facts of the zone; the join-by-code card and the organizations
      card carry signature strips; every teacher/enrolled/certificate
      card gets a mechanism strip; each book cover gains its own
      animated mechanism glyph (pendulum, square wave, LED, lens
      beam, flame) and a sheen; section titles get an identity rule.
   Performance: strips are still scenes with CSS animation disabled,
   only the two home portals animate (transform/opacity only), no
   new images, no new requests. No physics, gate, scoring, enrolment,
   unlock, Orbi or loading code is touched: this layer only wraps
   renderHome / renderTeacherHome / showScreen and paints.
   Arabic and English, RTL safe, reduced motion honoured.
   ===================================================================== */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function num(v){try{return typeof AR==="function"?AR(v):String(v);}catch(e){return String(v);}}
function scene(id,uid,exp,still){
 try{
  if(window.__orbArenaCore&&typeof window.__orbArenaCore.scene==="function")
   return window.__orbArenaCore.scene(id,uid,exp,still);
 }catch(e){}
 return "";
}
function specIdOf(exp){
 try{
  if(exp&&typeof EXP_SPEC!=="undefined"&&EXP_SPEC[exp.n])return EXP_SPEC[exp.n].id;
 }catch(e){}
 return "mech";
}
function specNameOf(exp){
 try{
  var sp=(exp&&typeof EXP_SPEC!=="undefined")?EXP_SPEC[exp.n]:null;
  if(sp)return L(sp.ar,sp.en);
 }catch(e){}
 return L("المختبر الافتراضي","Virtual laboratory");
}
function expByN(n){
 try{
  if(typeof CATALOG!=="undefined")return CATALOG.find(function(e){return e.n===n;})||null;
 }catch(e){}
 return null;
}

/* ---------- the five book spines: courses identity scene ---------- */
var BOOKS=[
 {k:"S",c1:"#0b3b4f",c2:"#12805c",h:118},
 {k:"F",c1:"#123524",c2:"#17762e",h:132},
 {k:"A",c1:"#073b3f",c2:"#0e9488",h:108},
 {k:"H",c1:"#241b3a",c2:"#5b3ea8",h:126},
 {k:"C",c1:"#3a2410",c2:"#c0730a",h:114}
];
function spines(uid){
 var s='<defs><linearGradient id="hcbg'+uid+'" x1="0" y1="0" x2="0" y2="1">'
  +'<stop offset="0" stop-color="#16222b"/><stop offset=".62" stop-color="#101a21"/><stop offset="1" stop-color="#0a1218"/></linearGradient>'
  +'<radialGradient id="hcgl'+uid+'" cx=".5" cy=".4" r=".62"><stop offset="0" stop-color="#2dd4a7" stop-opacity=".20"/>'
  +'<stop offset="1" stop-color="#2dd4a7" stop-opacity="0"/></radialGradient>';
 BOOKS.forEach(function(b,i){
  s+='<linearGradient id="hcb'+uid+i+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+b.c1+'"/>'
   +'<stop offset="1" stop-color="'+b.c2+'"/></linearGradient>';
 });
 s+='</defs><rect width="640" height="190" fill="url(#hcbg'+uid+')"/><rect width="640" height="190" fill="url(#hcgl'+uid+')"/>';
 for(var gx=30;gx<640;gx+=44)s+='<line x1="'+gx+'" y1="10" x2="'+gx+'" y2="150" stroke="#ffffff" stroke-opacity=".04"/>';
 s+='<polygon points="16,152 624,152 640,190 0,190" fill="#1b2a33"/>'
  +'<line x1="16" y1="152" x2="624" y2="152" stroke="#2dd4a7" stroke-opacity=".45" stroke-width="2"/>';
 var x=118;
 BOOKS.forEach(function(b,i){
  var y=152-b.h;
  s+='<ellipse cx="'+(x+34)+'" cy="155" rx="40" ry="5" fill="#000" opacity=".4"/>'
   +'<rect x="'+x+'" y="'+y+'" width="68" height="'+b.h+'" rx="7" fill="url(#hcb'+uid+i+')" stroke="rgba(255,255,255,.22)" stroke-width="1.6"/>'
   +'<rect x="'+x+'" y="'+y+'" width="11" height="'+b.h+'" rx="5" fill="#000" opacity=".28"/>'
   +'<rect x="'+(x+11)+'" y="'+y+'" width="4" height="'+b.h+'" fill="#fff" opacity=".13"/>'
   +'<line x1="'+(x+18)+'" y1="'+(y+16)+'" x2="'+(x+58)+'" y2="'+(y+16)+'" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>'
   +'<line x1="'+(x+18)+'" y1="'+(152-16)+'" x2="'+(x+58)+'" y2="'+(152-16)+'" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>'
   +'<text x="'+(x+40)+'" y="'+(y+b.h/2+9)+'" text-anchor="middle" font-size="27" font-weight="800" fill="#eafff6" font-family="Georgia,serif">'+b.k+'</text>';
  x+=84;
 });
 /* the gem that opens a book, floating over the shelf */
 s+='<g class="hc-gem"><polygon points="320,14 340,34 320,58 300,34" fill="#2dd4a7" opacity=".92"/>'
  +'<polygon points="320,14 340,34 320,34" fill="#b8f5dd"/>'
  +'<polygon points="300,34 320,34 320,58" fill="#0e8a63"/></g>'
  +'<circle cx="86" cy="52" r="3" fill="#ffd166" class="ax-pulse"/>'
  +'<circle cx="556" cy="44" r="3" fill="#2dd4a7" class="ax-pulse"/>'
  +'<circle cx="586" cy="86" r="2.4" fill="#b78cff" class="ax-pulse"/>';
 return '<svg viewBox="0 0 640 190" direction="ltr" role="img" aria-label="'
  +esc(L("الكتب الخمسة على رف المختبر","The five books on the laboratory shelf"))
  +'" preserveAspectRatio="xMidYMid slice">'+s+'</svg>';
}

/* ---------- mechanism glyph per book cover ---------- */
function glyph(cls){
 var g="";
 if(cls==="bk-serway"){
  g='<line x1="14" y1="8" x2="46" y2="8" stroke="#cfe6da" stroke-width="3" stroke-linecap="round"/>'
   +'<g class="ax-swing" style="transform-origin:30px 8px"><line x1="30" y1="8" x2="30" y2="40" stroke="#cfe6da" stroke-width="2.2"/>'
   +'<circle cx="30" cy="45" r="7" fill="#ffb454"/><circle cx="27" cy="42" r="2.2" fill="#fff" opacity=".8"/></g>';
 }else if(cls==="bk-floyd"){
  g='<path d="M6 40 h10 V18 h12 v22 h12 V18 h12 v22 h6" fill="none" stroke="#5ef2c0" stroke-width="3" stroke-linejoin="round" stroke-dasharray="7 6" class="ax-flow"/>'
   +'<circle cx="52" cy="14" r="3.4" fill="#ffd166" class="ax-pulse"/>';
 }else if(cls==="bk-arduino"){
  g='<rect x="12" y="26" width="36" height="22" rx="5" fill="rgba(0,0,0,.28)" stroke="#8ff5e2" stroke-width="2"/>'
   +'<circle cx="30" cy="16" r="8" fill="#ff5964" class="ax-pulse"/><circle cx="27" cy="13" r="2.4" fill="#fff" opacity=".85"/>'
   +'<line x1="30" y1="24" x2="30" y2="26" stroke="#cfe6da" stroke-width="2.4"/>'
   +'<path d="M18 48 v6 M30 48 v6 M42 48 v6" stroke="#cfe6da" stroke-width="2.6" stroke-linecap="round"/>';
 }else if(cls==="bk-measure"){
  g='<line x1="4" y1="14" x2="30" y2="28" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round"/>'
   +'<line x1="4" y1="42" x2="30" y2="28" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round"/>'
   +'<ellipse cx="30" cy="28" rx="6" ry="20" fill="rgba(143,211,255,.35)" stroke="#bfe6ff" stroke-width="2.2"/>'
   +'<line x1="30" y1="28" x2="54" y2="28" stroke="#3fe0c5" stroke-width="2.8" stroke-linecap="round"/>'
   +'<circle cx="55" cy="28" r="3.6" fill="#fff"/>';
 }else if(cls==="bk-rashid"){
  g='<g class="ax-flame" style="transform-origin:30px 50px"><path d="M30 12 q15 17 0 30 q-15 -13 0 -30" fill="#ffb454"/>'
   +'<path d="M30 26 q7 8 0 15 q-7 -7 0 -15" fill="#ffe9a8"/></g>'
   +'<line x1="12" y1="52" x2="48" y2="52" stroke="#ffd9a0" stroke-width="3" stroke-linecap="round"/>';
 }
 if(!g)return "";
 return '<svg viewBox="0 0 60 60" direction="ltr" aria-hidden="true">'+g+'</svg>';
}

/* ---------- injected stylesheets: home + courses only ----------
   ARENA VERDICT ON EVERYTHING IN THIS PART (competing directions
   attacked, winner applied):
   - Identity: dark-lab signature scenes beat generic gradient cards
     and beat a full dark home (the theme toggle must stay honest).
   - Layout: portals with facts beat text pillars; the six-stage
     road on Home ties the door to the workspace inside.
   - Motion: only the two portals animate; strips are still, so a
     phone GPU never pays for decoration (performance verdict).
   - Mobile vs computer: SEPARATE versions on the same server and
     the same data. One shared identity sheet (colours, chips,
     glyphs), then a MOBILE sheet that only ever applies at
     max-width:1023px and a COMPUTER sheet that only ever applies
     at min-width:1024px. The two sheets are disjoint by media
     query, so developing the mobile version cannot move a pixel
     on computer, and the reverse. Layout, sizes, grids and hover
     live in the version sheets, never in the shared sheet. */
var cssShared=""
+"#scr-home .home-topbar{padding-bottom:14px}"
+"#homeGreet{font-size:1.22rem}"
+"#scr-home #homeAvatar{box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--teal)}"
/* Orbi identity band (shared identity, sizes per version) */
+"#scr-home .orbi-welcome{background:linear-gradient(120deg,#0b2e22 0%,#0e5c46 58%,#12805c 100%);"
+"border:1px solid rgba(47,212,167,.45);border-radius:20px;overflow:hidden;position:relative;"
+"box-shadow:0 14px 34px rgba(6,24,18,.28)}"
+"#scr-home .orbi-welcome::after{content:\"\";position:absolute;inset-inline-end:-46px;top:-46px;width:170px;height:170px;"
+"border-radius:50%;background:radial-gradient(circle,rgba(47,212,167,.34),transparent 68%);pointer-events:none}"
+"#scr-home .orbi-welcome-img{filter:drop-shadow(0 10px 18px rgba(0,0,0,.4));position:relative;z-index:1}"
+"#scr-home #orbiWelcomeGreet{color:#fff;font-size:1.06rem}"
+"#scr-home #orbiWelcomeSub{color:#cfe6da;font-size:.95rem}"
+".hc-orbi-chip{display:inline-block;margin-top:9px;font-size:.78rem;font-weight:800;color:#dff2e8;"
+"background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:3px 11px}"
/* portals (shared identity) */
+"#scr-home .pillar{padding:0;overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);"
+"border-radius:20px;text-align:start}"
+"#scr-home .pillar .hc-scene{line-height:0;border-bottom:1px solid rgba(255,255,255,.08)}"
+"#scr-home .pillar .hc-scene svg{width:100%;display:block}"
+"#scr-home .pillar>b{color:var(--teal-d)}"
+".hc-facts{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto}"
+".hc-facts span{font-size:.76rem;font-weight:800;color:var(--teal-d);background:var(--chip);"
+"border:1px solid var(--line);border-radius:999px;padding:3px 10px;line-height:1.6}"
+"#scr-home .pillar:focus-visible{outline:3px solid var(--amber);outline-offset:2px}"
+"#scr-home .pillar .hc-facts span{color:var(--teal-d)}"
+"#scr-home .pillar[data-nav=scr-exps]>b{color:#fff}"
+"#scr-home .pillar[data-nav=scr-exps]>span{color:var(--rail-ink,#cfe6da)}"
+"#scr-home .pillar[data-nav=scr-exps] .hc-facts span{color:#dff2e8;background:rgba(255,255,255,.10);border-color:rgba(255,255,255,.22)}"
/* quick access + stats identity */
+"#scr-home .qa-card{border-radius:18px;box-shadow:inset 0 3px 0 var(--teal),var(--shadow)}"
+"#scr-home .qa-card#qaRankCard{box-shadow:inset 0 3px 0 var(--amber),var(--shadow)}"
+"#scr-home .card.hero{border-radius:20px;background:linear-gradient(135deg,var(--surface) 55%,var(--chip) 130%)}"
+"#scr-home .ringbox .hc-ticks{position:absolute;inset:-7px;width:118px;height:118px;pointer-events:none}"
+"#scr-home .stat{border:1px solid var(--line);box-shadow:inset 0 3px 0 var(--teal)}"
+"#scr-home .stat b{font-variant-numeric:tabular-nums}"
/* six-stage road */
+".hc-road{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:-2px 0 14px;padding:0 2px}"
+".hc-road .hc-rl{font-size:.8rem;font-weight:800;color:var(--muted);margin-inline-end:2px}"
+".hc-road .hc-chip{font-size:.78rem;font-weight:700;color:var(--ink);background:var(--surface);"
+"border:1px solid var(--line);border-radius:999px;padding:4px 11px}"
+".hc-road .hc-chip i{font-style:normal;color:var(--teal);font-weight:800;margin-inline-end:4px}"
/* signature strips */
+".hc-strip{line-height:0;overflow:hidden}"
+".hc-strip svg{width:100%;display:block}"
+".hc-strip *{animation:none!important}"
+".hc-strip-parent{overflow:hidden;border-radius:20px}"
+".hc-spec-chip{display:inline-block;font-size:.76rem;font-weight:800;color:#0e5c46;background:#d9f2e6;"
+"border:1px solid #a9dcc4;border-radius:999px;padding:2px 10px;margin-bottom:8px;line-height:1.6}"
+"html[data-theme=dark] .hc-spec-chip{color:#8fe6c3;background:#123528;border-color:#1f5c44}"
+"#hcDailyCard{border-color:var(--amber)}"
+"#hcDailyCard .hc-spec-chip{color:#8a5a08;background:#faf0dc;border-color:#ecd3a3}"
+"html[data-theme=dark] #hcDailyCard .hc-spec-chip{color:#f0ad4e;background:#38290f;border-color:#6b4d16}"
+"#scr-home .lvlcard{flex-wrap:wrap;overflow:hidden;border-radius:20px}"
+"#scr-home .lvlcard .hc-strip{flex:1 1 100%}"
+"#scr-home .lvlcard .bar{height:9px}"
+"#scr-home .lvlcard .bar i{background:linear-gradient(90deg,var(--teal),#2dd4a7)}"
/* courses identity */
+"#scr-courses h1{color:var(--teal-d)}"
+".hc-courses-hero{position:relative;border-radius:20px;overflow:hidden;line-height:0;"
+"border:1px solid rgba(47,212,167,.4);box-shadow:0 14px 34px rgba(6,24,18,.26);margin:10px 0 16px}"
+".hc-courses-hero svg{width:100%;display:block}"
+".hc-hero-facts{position:absolute;inset-inline:0;bottom:0;display:flex;flex-wrap:wrap;gap:6px;"
+"padding:22px 14px 12px;line-height:1.5;background:linear-gradient(0deg,rgba(6,18,14,.82),transparent)}"
+".hc-hero-facts span{font-size:.78rem;font-weight:800;color:#dff2e8;background:rgba(255,255,255,.10);"
+"border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:3px 11px}"
+"#scr-courses .secttl{border-inline-start:4px solid var(--teal);padding-inline-start:10px}"
+"#scr-courses .book-courses-head h2{border-inline-start:4px solid var(--teal);padding-inline-start:10px}"
+"#coursesHowCard ol{list-style:none;padding-inline-start:0!important;counter-reset:hcstep}"
+"#coursesHowCard ol li{counter-increment:hcstep;position:relative;padding-inline-start:42px;margin:10px 0;line-height:1.8}"
+"#coursesHowCard ol li::before{content:counter(hcstep);position:absolute;inset-inline-start:0;top:1px;"
+"width:30px;height:30px;border-radius:50%;background:var(--teal);color:#fff;font-weight:800;"
+"display:flex;align-items:center;justify-content:center;font-size:.9rem}"
+"html[data-theme=dark] #coursesHowCard ol li::before{color:#06251f}"
+"#joinCard #jcCode{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:2px;"
+"text-align:center;font-weight:700;text-transform:uppercase}"
+"#scr-courses .book-entry-cover::after{content:\"\";position:absolute;top:0;bottom:0;width:46%;"
+"inset-inline-start:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.20),transparent);"
+"transform:skewX(-18deg);pointer-events:none}"
+".hc-bookglyph{position:absolute;bottom:34px;inset-inline-end:8px;width:56px;height:56px;line-height:0;"
+"opacity:.95;pointer-events:none;filter:drop-shadow(0 4px 8px rgba(0,0,0,.35))}"
+".hc-bookglyph svg{width:100%;height:100%}"
+"@keyframes hcGem{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}"
+".hc-gem{animation:hcGem 3.6s ease-in-out infinite}"
+"@media (prefers-reduced-motion:reduce){.hc-gem{animation:none}"
+"#scr-home .pillar .hc-scene *,#scr-courses .hc-courses-hero *,.hc-bookglyph *{animation:none!important}}";

/* ===== MOBILE VERSION (max-width:1023px): develops alone ===== */
var cssMobile=""
+"#scr-home .orbi-welcome{padding:14px 18px}"
+"#scr-home .orbi-welcome-img{height:92px}"
+"#scr-home .pillars{gap:12px;margin-top:14px}"
+"#scr-home .pillar .hc-scene svg{height:118px}"
+"#scr-home .pillar>b{padding:14px 16px 0;font-size:1.12rem}"
+"#scr-home .pillar>span{padding:2px 16px 0;font-size:.92rem}"
+".hc-facts{padding:12px 16px 16px}"
+"#scr-home .card.hero{padding:18px}"
+".hc-strip svg{height:72px}"
+".hc-strip-parent{padding:0 16px 16px!important}"
+".hc-strip-parent>.hc-strip{margin:0 -16px 14px}"
+"#scr-home .lvlcard{padding:0 16px 16px}"
+"#scr-home .lvlcard .hc-strip{margin:0 -16px 14px}"
+"#scr-home .lvlcard .hc-strip svg{height:62px}"
+"#scr-courses h1{font-size:1.55rem}"
+".hc-courses-hero svg{height:150px}"
+"#scr-courses .hc-strip-parent{margin-bottom:14px}"
+"@media (max-width:560px){"
+"#scr-home .pillar .hc-scene svg{height:104px}"
+"#scr-home .orbi-welcome-img{height:80px}"
+".hc-courses-hero svg{height:128px}"
+".hc-strip svg{height:62px}"
+"#scr-home .card.hero{padding:16px}"
+".hc-bookglyph{width:44px;height:44px;bottom:36px}"
+".hc-hero-facts{padding:18px 10px 10px;gap:5px}"
+".hc-hero-facts span{font-size:.72rem;padding:2px 9px}"
+"#scr-home .pillar .hc-facts span:nth-child(n+3){display:none!important}"
+"}"
+"@media (prefers-reduced-motion:reduce){#scr-home .pillar,#scr-home .lvlcard{transition:none}}";

/* ===== COMPUTER VERSION (min-width:1024px): develops alone ===== */
var cssDesktop=""
+"#scr-home .wrap{max-width:1120px}"
+"#scr-home .orbi-welcome{padding:18px 24px}"
+"#scr-home .orbi-welcome-img{height:108px}"
+"#scr-home .pillars{gap:18px;margin-top:18px}"
+"#scr-home .pillar{transition:transform .16s ease,box-shadow .16s ease,border-color .16s ease}"
+"#scr-home .pillar .hc-scene svg{height:150px}"
+"#scr-home .pillar>b{padding:16px 20px 0;font-size:1.2rem}"
+"#scr-home .pillar>span{padding:3px 20px 0;font-size:.95rem}"
+".hc-facts{padding:14px 20px 20px}"
+"#scr-home .pillar:hover{transform:translateY(-3px);border-color:var(--teal);"
+"box-shadow:0 6px 14px rgba(20,32,24,.08),0 18px 38px rgba(20,32,24,.12)}"
+"#scr-home .card.hero{padding:24px 26px}"
+"#scr-home .home-quick-access{grid-template-columns:repeat(2,minmax(0,1fr))}"
+".hc-strip{height:84px;background:#0d171f}"
+".hc-strip svg{width:560px;max-width:100%;height:auto;margin:-82px auto 0}"
+".hc-strip-parent{padding:0 20px 20px!important}"
+".hc-strip-parent>.hc-strip{margin:0 -20px 16px}"
+"#scr-home .lvlcard{padding:0 18px 18px;transition:transform .16s ease,box-shadow .16s ease,border-color .16s ease}"
+"#scr-home .lvlcard .hc-strip{margin:0 -18px 14px}"
+ "#scr-home .lvlcard .hc-strip{height:auto}"
+"#scr-home .lvlcard .hc-strip svg{width:100%;height:76px;margin:0}"
+"#scr-home .lvlcard:hover{transform:translateY(-3px);border-color:var(--teal);"
+"box-shadow:0 6px 14px rgba(20,32,24,.08),0 18px 38px rgba(20,32,24,.12)}"
+"#scr-courses h1{font-size:1.85rem}"
+".hc-courses-hero svg{height:190px}"
+"#scr-courses .book-entry-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}"
+"#homeCourses,#homeEnrolled{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}"
+"#homeCourses>.secttl,#homeEnrolled>.secttl{grid-column:1/-1}"
+"#homeCourses .hc-strip-parent,#homeEnrolled .hc-strip-parent{margin-bottom:0}"
+"#scr-courses .book-entry-card{transition:transform .16s ease,box-shadow .16s ease,border-color .16s ease}"
+"#scr-courses .book-entry-card:hover{transform:translateY(-3px);"
+"box-shadow:0 6px 14px rgba(20,32,24,.08),0 20px 42px rgba(20,32,24,.14)}"
+"#scr-courses .book-entry-cover::after{transition:inset-inline-start .7s ease}"
+"#scr-courses .book-entry-card:hover .book-entry-cover::after{inset-inline-start:115%}"
+"@media (prefers-reduced-motion:reduce){"
+"#scr-home .pillar,#scr-home .lvlcard,#scr-courses .book-entry-card,"
+"#scr-courses .book-entry-cover::after{transition:none}}";

function addSheet(id,cssText,media){
 var el=document.createElement("style");el.id=id;el.textContent=cssText;
 if(media)el.setAttribute("media",media);
 document.head.appendChild(el);return el;
}
addSheet("orbArenaHomeCoursesSharedCss",cssShared,null);
addSheet("orbArenaHomeCoursesMobileCss",cssMobile,"(max-width:1023px)");
addSheet("orbArenaHomeCoursesDesktopCss",cssDesktop,"(min-width:1024px)");
/* the running version, named on <html> for future per-version work */
try{
 var mq=window.matchMedia("(min-width:1024px)");
 var setView=function(){document.documentElement.dataset.hcView=mq.matches?"computer":"mobile";};
 setView();
 if(mq.addEventListener)mq.addEventListener("change",setView);
}catch(e){}

/* ---------- small builders ---------- */
function setText(el,txt){if(el&&el.textContent!==txt)el.textContent=txt;}
function factsRow(cls,items){
 var d=document.createElement("div");d.className=cls;
 d.innerHTML=items.map(function(){return "<span></span>";}).join("");
 fillFacts(d,items);return d;
}
function fillFacts(d,items){
 var spans=d.querySelectorAll("span");
 items.forEach(function(t,i){if(spans[i])setText(spans[i],t);});
}
function stripFor(card,specId,uid,exp){
 var strip=card.querySelector(":scope > .hc-strip");
 var want=specId+"|"+(EN()?"en":"ar");
 if(!strip){
  strip=document.createElement("div");strip.className="hc-strip";strip.setAttribute("aria-hidden","true");
  card.insertBefore(strip,card.firstChild);
  card.classList.add("hc-strip-parent");
 }
 if(strip.dataset.hc!==want){
  strip.dataset.hc=want;
  strip.innerHTML=scene(specId,uid,exp,true);
 }
 return strip;
}
function specChip(card,exp){
 var chip=card.querySelector(":scope > .hc-spec-chip");
 if(!chip){
  chip=document.createElement("span");chip.className="hc-spec-chip";
  var strip=card.querySelector(":scope > .hc-strip");
  if(strip&&strip.nextSibling)card.insertBefore(chip,strip.nextSibling);
  else card.appendChild(chip);
 }
 setText(chip,specNameOf(exp)+(exp?" · "+L("تجربة ","Experiment ")+num(exp.n):""));
}

/* ---------- HOME ---------- */
var STAGES=[["تجهيز","Set up"],["قياس","Measure"],["جدول","Table"],["رسم","Graph"],["استخراج","Extract"],["إنهاء","Finish"]];
function decorateHome(){
 var home=document.getElementById("scr-home");if(!home)return;
 /* Orbi chip */
 var grow=home.querySelector("#orbiWelcome .grow");
 if(grow){
  var chip=grow.querySelector(".hc-orbi-chip");
  if(!chip){chip=document.createElement("span");chip.className="hc-orbi-chip";grow.appendChild(chip);}
  setText(chip,L("معاك خطوة بخطوة جوه المعمل","With you step by step inside the lab"));
 }
 /* portals */
 var pillars=home.querySelectorAll(".pillars .pillar");
 pillars.forEach(function(p){
  var nav=p.dataset.nav||"";
  var isLab=nav==="scr-exps";
  var sc=p.querySelector(":scope > .hc-scene");
  var want=(isLab?"lab":"books")+"|"+(EN()?"en":"ar");
  if(!sc){
   sc=document.createElement("div");sc.className="hc-scene";sc.setAttribute("aria-hidden","true");
   p.insertBefore(sc,p.firstChild);
  }
  if(sc.dataset.hc!==want){
   sc.dataset.hc=want;
   sc.innerHTML=isLab?scene("optics","portal",null,false):spines("portal");
  }
  var facts=p.querySelector(":scope > .hc-facts");
  var items=isLab
   ?[num(130)+" "+L("تجربة","experiments"),num(12)+" "+L("تخصصًا","specialties"),num(6)+" "+L("مراحل مقفولة ببوابات","gated stages")]
   :[num(5)+" "+L("كورسات كتب","book courses"),num(154)+" "+L("درسًا","lessons"),num(159)+" "+L("تجربة داخل الكتب","book benches"),num(500)+" "+L("جوهرة للكتاب","gems per book")];
  if(!facts){facts=factsRow("hc-facts",items);p.appendChild(facts);}
  else fillFacts(facts,items);
 });
 /* instrument ticks around the accuracy ring */
 var ring=home.querySelector(".card.hero .ringbox");
 if(ring&&!ring.querySelector(".hc-ticks")){
  var ticks="";
  for(var i=0;i<48;i++){
   var a=i/48*Math.PI*2,major=i%12===0;
   var r1=major?50:53,r2=57;
   ticks+='<line x1="'+(59+Math.cos(a)*r1).toFixed(1)+'" y1="'+(59+Math.sin(a)*r1).toFixed(1)
    +'" x2="'+(59+Math.cos(a)*r2).toFixed(1)+'" y2="'+(59+Math.sin(a)*r2).toFixed(1)
    +'" stroke="var(--muted)" stroke-opacity="'+(major?.65:.3)+'" stroke-width="'+(major?2:1.2)+'"/>';
  }
  var svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("class","hc-ticks");svg.setAttribute("viewBox","0 0 118 118");svg.setAttribute("aria-hidden","true");
  svg.innerHTML=ticks;ring.appendChild(svg);
 }
 /* six-stage road under the stats panel */
 var hero=home.querySelector(".card.hero");
 if(hero){
  var road=home.querySelector(".hc-road");
  if(!road){
   road=document.createElement("div");road.className="hc-road";
   hero.parentNode.insertBefore(road,hero.nextSibling);
  }
  var html='<span class="hc-rl">'+esc(L("طريقك جوه كل تجربة:","Your road inside every experiment:"))+'</span>'
   +STAGES.map(function(s,i){return '<span class="hc-chip"><i>'+num(i+1)+'</i>'+esc(L(s[0],s[1]))+'</span>';}).join("");
  if(road.dataset.hc!==html){road.dataset.hc=html;road.innerHTML=html;}
 }
 /* continue + daily signature strips */
 var last=null;
 try{last=expByN(typeof S!=="undefined"?S.lastExp:null)||expByN(1);}catch(e){}
 var cont=document.getElementById("continueCard");
 if(cont&&last){stripFor(cont,specIdOf(last),"cont",last);specChip(cont,last);}
 var dailyCard=document.getElementById("hcDailyCard");
 if(!dailyCard){
  var btn=document.getElementById("dailyBtn");
  if(btn){dailyCard=btn.closest(".card");if(dailyCard)dailyCard.id="hcDailyCard";}
 }
 if(dailyCard){
  var dexp=null;
  try{if(typeof dailyChallenge==="function")dexp=dailyChallenge().exp;}catch(e){}
  if(dexp){stripFor(dailyCard,specIdOf(dexp),"daily",dexp);specChip(dailyCard,dexp);}
 }
 /* level cards */
 var lvlScenes=["mech","electronics","modern"];
 home.querySelectorAll("#homeLevels .lvlcard").forEach(function(card){
  var l=+card.dataset.lvl||0;
  var strip=card.querySelector(":scope > .hc-strip");
  var want="lvl"+l+"|"+(EN()?"en":"ar");
  if(!strip){
   strip=document.createElement("div");strip.className="hc-strip";strip.setAttribute("aria-hidden","true");
   card.insertBefore(strip,card.firstChild);
  }
  if(strip.dataset.hc!==want){
   strip.dataset.hc=want;
   strip.innerHTML=scene(lvlScenes[l]||"mech","lvl"+l,null,true);
  }
 });
}

/* ---------- COURSES ---------- */
var CARD_SCENES=["mech","elec","optics","heat","waves","mag","fluids","matter"];
function hashStr(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h);}
function decorateCourses(){
 var scr=document.getElementById("scr-courses");if(!scr)return;
 var wrap=scr.querySelector(".wrap");if(!wrap)return;
 /* identity hero under the title */
 var h1=document.getElementById("coursesH");
 if(h1){
  var hero=scr.querySelector(".hc-courses-hero");
  if(!hero){
   hero=document.createElement("div");hero.className="hc-courses-hero";
   h1.parentNode.insertBefore(hero,h1.nextSibling);
  }
  var want="hero|"+(EN()?"en":"ar");
  if(hero.dataset.hc!==want){
   hero.dataset.hc=want;
   hero.innerHTML=spines("hero")+'<div class="hc-hero-facts">'
    +'<span>'+esc(num(5)+" "+L("كورسات كتب","book courses"))+'</span>'
    +'<span>'+esc(num(500)+" "+L("جوهرة تفتح الكتاب مرة واحدة","gems unlock a book once"))+'</span>'
    +'<span>'+esc(L("كورسات معلمين بالكود","Teacher courses by code"))+'</span>'
    +'<span>'+esc(L("شهادة لكل كورس","A certificate per course"))+'</span></div>';
  }
 }
 /* join + organizations cards */
 var join=document.getElementById("joinCard");
 if(join)stripFor(join,"elec","join",null);
 var org=scr.querySelector("#homeTeacher > .card:not(#joinCard)");
 if(org)stripFor(org,"waves","org",null);
 var guest=document.getElementById("coursesGuestNote");
 if(guest)stripFor(guest,"measure","guest",null);
 /* teacher / enrolled / certificate cards: mechanism strip each */
 ["homeCourses","homeEnrolled","myCerts"].forEach(function(id){
  var box=document.getElementById(id);if(!box)return;
  box.querySelectorAll(":scope .card").forEach(function(card,ix){
   var title=(card.querySelector("b,h2,h3")||{}).textContent||id;
   stripFor(card,CARD_SCENES[hashStr(title)%CARD_SCENES.length],"cc"+id+ix,null);
  });
 });
 /* book covers: mechanism glyph */
 scr.querySelectorAll(".book-entry-cover").forEach(function(cover){
  if(cover.querySelector(".hc-bookglyph"))return;
  var cls=["bk-serway","bk-floyd","bk-arduino","bk-measure","bk-rashid"].filter(function(c){return cover.classList.contains(c);})[0];
  if(!cls)return;
  var g=document.createElement("span");g.className="hc-bookglyph";g.setAttribute("aria-hidden","true");
  g.innerHTML=glyph(cls);cover.appendChild(g);
 });
}

function decorateAll(){try{decorateHome();}catch(e){}try{decorateCourses();}catch(e){}}

/* ---------- wrap the shared doors, nothing else ---------- */
if(typeof renderHome==="function"){
 var rh0=renderHome;
 renderHome=function(){var r=rh0.apply(this,arguments);try{decorateHome();}catch(e){}return r;};
}
if(typeof renderTeacherHome==="function"){
 var rt0=renderTeacherHome;
 renderTeacherHome=function(){var r=rt0.apply(this,arguments);try{decorateCourses();}catch(e){}return r;};
}
if(typeof showScreen==="function"){
 var ss0=showScreen;
 showScreen=function(id){
  var r=ss0.apply(this,arguments);
  if(id==="scr-home"||id==="scr-courses"){
   try{requestAnimationFrame(decorateAll);}catch(e){decorateAll();}
  }
  return r;
 };
}
/* cards rendered by other layers (books injected, lists re-rendered,
   language or theme flips) repaint in place, debounced */
try{
 var timer=null;
 var mo=new MutationObserver(function(){
  if(timer)return;
  timer=setTimeout(function(){timer=null;decorateAll();},60);
 });
 ["scr-home","scr-courses"].forEach(function(id){
  var el=document.getElementById(id);
  if(el)mo.observe(el,{childList:true,subtree:true});
 });
 var mo2=new MutationObserver(function(){decorateAll();});
 mo2.observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir","data-theme"]});
}catch(e){}
decorateAll();
window.__orbArenaHomeCourses={decorateHome:decorateHome,decorateCourses:decorateCourses};
})();
