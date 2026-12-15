"use strict";
/* =====================================================================
   ARENA PASS: BOOK COURSE PAGES (2026-12-15, Mohamed: the book
   course is not all one page; a unit click is a separate page, a
   lesson is separate, widgets organised, small images not
   everywhere, squares coordinated).
   Arena, judged: one long scroll with accordions lost (the whole
   book on one page is exactly what he rejected), new routes and
   rebuilt screens lost (gates, quizzes, benches and saved progress
   all live in this DOM). Winner: the same book DOM, paged. Book
   home shows the hero, the grades widget and coordinated
   unit tiles; a unit opens its own page with organised lesson
   rows and the unit exam; a lesson opens its own page with the
   lesson panel and its bench door. One breadcrumb bar walks back.
   Small decorative images are removed from everywhere except the
   one book cover. No gate, quiz, bench, grade or saving code is
   touched: this layer only pages what already exists.
   Arabic and English, RTL safe, reduced motion honoured.
   ===================================================================== */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}

var css=""
/* small images not everywhere: one cover stays, glyphs and strips go */
+".hc-bookglyph{display:none!important}"
+".book-world .ax-strip,.book-world .hc-strip{display:none!important}"
/* breadcrumb page bar */
+".bk-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:4px 0 14px}"
+".bk-bar .bk-back{min-height:48px;border-radius:12px;padding-inline:16px;font-weight:700}"
+".bk-crumbs{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-weight:700;line-height:1.6}"
+".bk-crumbs button{background:none;border:0;color:var(--teal-d);font:inherit;font-weight:800;cursor:pointer;padding:6px 4px;border-radius:8px}"
+".bk-crumbs .bk-sep{opacity:.45}"
+".bk-crumbs .bk-here{color:var(--ink)}"
+".bk-page-home .bk-bar{display:none}"
/* coordinated stat widgets: content sets the height, never a forced square */
+".book-world .book-hero-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}"
+"@media(min-width:760px){.book-world .book-hero-stats{grid-template-columns:repeat(4,1fr)}}"
+".book-world .book-hero-stats>span{display:grid;place-items:center;text-align:center;min-height:64px;width:100%;border-radius:16px;padding:10px;line-height:1.6;font-weight:700;overflow-wrap:anywhere}"
+".book-world .bk-stat{min-height:76px;display:grid;place-content:center;gap:4px;border-radius:16px;padding:10px;text-align:center;overflow-wrap:anywhere}"
/* book home: unit tiles grow with their text; a fixed square clipped
   the title, progress, grade and lock note into each other */
+".bk-page-home .book-units-sec{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}"
+".bk-page-home .book-sec-head{min-width:0;flex-wrap:wrap}"
+".bk-page-home .book-sec-head>div{min-width:0;flex:1 1 260px}"
+".bk-page-home .flowsteps{display:flex;flex-wrap:wrap;gap:6px;min-width:0}"
+"@media(min-width:760px){.bk-page-home .book-units-sec{grid-template-columns:repeat(3,minmax(0,1fr))}}"
+"@media(min-width:1100px){.bk-page-home .book-units-sec{grid-template-columns:repeat(4,minmax(0,1fr))}}"
+".bk-page-home .book-sec-head{grid-column:1/-1}"
+".bk-page-home .book-unit{display:flex;flex-direction:column;gap:8px;min-height:168px;height:100%;margin:0;padding:14px;border-radius:18px;overflow:visible;min-width:0}"
+".bk-page-home .book-unit>*{min-width:0;overflow-wrap:anywhere}"
+".bk-page-home .book-unit .unit-toggle>span:first-child{display:block;line-height:1.65;overflow-wrap:anywhere}"
+".bk-page-home .book-unit .lsn-unitprog,.bk-page-home .book-unit .bk-unit-grade,.bk-page-home .book-unit .unit-lock-note{display:block;width:100%;margin:0;line-height:1.65;overflow-wrap:anywhere}"
+".bk-page-home .book-custom-lessons{display:none!important}"
+".bk-page-home .book-unit .unit-body{display:none!important}"
+".bk-page-home .book-unit .unit-toggle{display:flex;flex-direction:column;align-items:flex-start;gap:8px;width:100%;min-width:0;text-align:start;background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:0;line-height:1.6}"
+".bk-page-home .book-unit .unit-toggle .chev{display:none}"
+".bk-page-home .book-unit .lsn-unitprog,.bk-page-home .book-unit .bk-unit-grade{font-size:.82rem}"
+".bk-page-home .book-unit .unit-lock-note{font-size:.82rem}"
+".bk-page-home .book-unit.unit-locked{opacity:.62}"
+".bk-free-tile{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-height:168px;height:100%;min-width:0;padding:14px;border-radius:18px;border:1.5px dashed var(--teal);background:var(--surface);color:var(--ink);font:inherit;text-align:start;cursor:pointer;line-height:1.6;overflow-wrap:anywhere}"
+".bk-free-tile b{font-size:1.02rem}.bk-free-tile span{color:var(--muted);font-size:.88rem;line-height:1.7}"
+".bk-page-home .book-free-sec{display:none!important}"
/* unit page */
+".bk-page-unit .book-hero,.bk-page-unit .bk-dash,.bk-page-unit .book-sec-head,"
+".bk-page-unit .book-free-sec,.bk-page-unit .book-add-exp{display:none!important}"
+".bk-page-unit .book-unit{display:none!important}"
+".bk-page-unit .book-unit.bk-current{display:block!important;border-radius:18px;padding:18px}"
+".bk-page-unit .book-unit.bk-current .unit-body{display:block!important}"
+".bk-page-unit .unit-toggle{pointer-events:none;color:#fff}"
+".bk-page-unit .unit-toggle .chev{display:none}"
/* organised lesson widgets */
+".book-world .lesson-row{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;padding:10px 14px;margin:0 0 10px;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);font:inherit;text-align:start;cursor:pointer;line-height:1.6}"
+".book-world .lesson-num{flex:0 0 auto;width:40px;height:40px;aspect-ratio:1/1;display:grid;place-items:center;border-radius:12px;background:var(--chip);border:1px solid var(--line);font-weight:800;color:var(--teal-d)}"
+".book-world .lesson-title{flex:1;min-width:0;font-weight:700;overflow-wrap:anywhere;line-height:1.65}"
+".book-world .lesson-badge{min-width:0;overflow-wrap:anywhere;text-align:end}"
+"@media(max-width:560px){.bk-page-home .book-units-sec{grid-template-columns:1fr}.bk-page-home .book-unit,.bk-free-tile{min-height:0}.book-world .lesson-row{align-items:flex-start}.book-world .lesson-badge{flex:0 1 auto}}"
+".book-world .lesson-badge{flex:0 0 auto;font-weight:800;color:var(--teal-d);font-size:.85rem}"
+".book-world .lesson-chev{flex:0 0 auto;opacity:.5}"
+"@media(min-width:900px){.bk-page-unit .book-unit.bk-current .unit-body .lesson-row{width:calc(50% - 5px);display:inline-flex;vertical-align:top;margin-inline-end:10px}}"
/* lesson page */
+".bk-page-lesson .book-hero,.bk-page-lesson .bk-dash,.bk-page-lesson .book-sec-head,"
+".bk-page-lesson .book-free-sec,.bk-page-lesson .book-add-exp{display:none!important}"
+".bk-page-lesson .book-unit{display:none!important}"
+".bk-page-lesson .book-unit.bk-current{display:block!important;border-radius:18px;padding:18px}"
+".bk-page-lesson .book-unit.bk-current .unit-body{display:block!important}"
+".bk-page-lesson .unit-toggle{display:none!important}"
+".bk-page-lesson .book-unit.bk-current .src,.bk-page-lesson .book-unit.bk-current .unit-body>p,"
+".bk-page-lesson .book-unit.bk-current .book-unit-pdf,.bk-page-lesson .book-unit.bk-current .quiz,"
+".bk-page-lesson .book-unit.bk-current .book-custom-lessons,.bk-page-lesson .book-unit.bk-current .lsn-unitprog,"
+".bk-page-lesson .book-unit.bk-current .bk-unit-grade{display:none!important}"
+".bk-page-lesson .lesson-row{display:none!important}"
+".bk-page-lesson .lesson-row.bk-current{display:flex!important;pointer-events:none;border-color:var(--teal)}"
+".bk-page-lesson .lesson-chev{display:none}"
+".bk-page-lesson .lesson-detail{display:none!important}"
+".bk-page-lesson .lesson-detail.bk-current{display:block!important}"
/* free world page */
+".bk-page-free .book-hero,.bk-page-free .bk-dash,.bk-page-free .book-units-sec,"
+".bk-page-free .book-add-exp{display:none!important}"
+"@keyframes bkRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}"
+".book-world.bk-paged .book-hero,.book-world.bk-paged .book-unit.bk-current,"
+".book-world.bk-paged .book-free-sec{animation:bkRise .32s ease both}"
+"@media(prefers-reduced-motion:reduce){.book-world.bk-paged *{animation:none!important}}";
var st=document.createElement("style");st.id="orbBookPagesCss";st.textContent=css;
document.head.appendChild(st);

function unitTitle(card){
 var t=card.querySelector(".unit-toggle span");
 return t?t.textContent.trim():"";
}
function lessonTitle(row){
 var t=row.querySelector(".lesson-title");
 return t?t.textContent.trim():"";
}
function setup(world){
 if(world.dataset.bkPaged)return;
 var units=world.querySelectorAll("[data-unit-card]");
 if(!units.length)return;
 world.dataset.bkPaged="1";
 world.classList.add("bk-paged","bk-page-home");
 var bar=document.createElement("div");bar.className="bk-bar";
 bar.innerHTML='<button type="button" class="btn bk-back"></button><nav class="bk-crumbs" aria-label="breadcrumb"></nav>';
 var hero=world.querySelector(".book-hero");
 if(hero)world.insertBefore(bar,hero);else world.insertBefore(bar,world.firstChild);
 var freeSec=world.querySelector(".book-free-sec");
 var unitsSec=world.querySelector(".book-units-sec");
 if(freeSec&&unitsSec){
  var tile=document.createElement("button");
  tile.type="button";tile.className="bk-free-tile";
  tile.innerHTML="<b></b><span></span>";
  unitsSec.appendChild(tile);
  tile.onclick=function(){go(world,"free");};
  world._bkFreeTile=tile;
 }
 world._bkBar=bar;
 render(world);
}
function go(world,page,unitIx,lessonIx){
 world.dataset.bkPage=page;
 if(unitIx!=null)world.dataset.bkUnit=unitIx;
 if(lessonIx!=null)world.dataset.bkLesson=lessonIx;
 render(world);
 try{world.scrollIntoView({block:"start"});}catch(e){}
 window.scrollTo(0,0);
}
function render(world){
 var page=world.dataset.bkPage||"home";
 var unitIx=+(world.dataset.bkUnit||0),lessonIx=+(world.dataset.bkLesson||0);
 world.classList.toggle("bk-page-home",page==="home");
 world.classList.toggle("bk-page-unit",page==="unit");
 world.classList.toggle("bk-page-lesson",page==="lesson");
 world.classList.toggle("bk-page-free",page==="free");
 var cards=world.querySelectorAll("[data-unit-card]");
 cards.forEach(function(card,i){
  card.classList.toggle("bk-current",i===unitIx&&(page==="unit"||page==="lesson"));
  if(page==="unit"&&i===unitIx)card.classList.add("unit-open");
  var rows=card.querySelectorAll(".lesson-row");
  var dets=card.querySelectorAll(".lesson-detail");
  rows.forEach(function(r,j){r.classList.toggle("bk-current",page==="lesson"&&i===unitIx&&j===lessonIx);});
  dets.forEach(function(d,j){
   var cur=page==="lesson"&&i===unitIx&&j===lessonIx;
   d.classList.toggle("bk-current",cur);
   if(cur)d.classList.add("show");
  });
 });
 var bar=world._bkBar;if(!bar)return;
 var back=bar.querySelector(".bk-back"),crumbs=bar.querySelector(".bk-crumbs");
 var card=cards[unitIx],row=card?card.querySelectorAll(".lesson-row")[lessonIx]:null;
 back.textContent=page==="lesson"?L("→ الوحدة","→ Unit")
  :L("→ كل الوحدات","→ All units");
 back.onclick=function(){
  if(page==="lesson")go(world,"unit",unitIx);
  else go(world,"home");
 };
 var bookName=L("الكتاب","Book");
 var h=world.querySelector(".book-hero h3");
 if(h)bookName=h.textContent.trim();
 crumbs.innerHTML="";
 function crumb(label,fn,here){
  var b=document.createElement(here?"span":"button");
  if(!here)b.type="button";
  b.className=here?"bk-here":"";
  b.textContent=label;
  if(fn)b.onclick=fn;
  crumbs.appendChild(b);
 }
 function sep(){var s=document.createElement("span");s.className="bk-sep";s.textContent="›";crumbs.appendChild(s);}
 crumb(bookName,function(){go(world,"home");},page==="home");
 if(page==="unit"||page==="lesson"){
  sep();
  crumb(card?unitTitle(card):"",function(){go(world,"unit",unitIx);},page==="unit");
 }
 if(page==="lesson"&&row){sep();crumb(lessonTitle(row),null,true);}
 if(page==="free"){sep();crumb(L("العالم الحر","Free world"),null,true);}
 if(world._bkFreeTile){
  world._bkFreeTile.querySelector("b").textContent=L("العالم الحر","Free world");
  world._bkFreeTile.querySelector("span").textContent=
   L("منضدة مفتوحة في نهاية الكتاب، وصّل وقِس بحرية.","An open bench at the end of the book: wire and measure freely.");
 }
}
function worldOf(el){return el?el.closest(".book-world"):null;}

document.addEventListener("click",function(e){
 var t=e.target;
 if(!t.closest)return;
 var world=worldOf(t);
 if(!world||!world.dataset.bkPaged)return;
 var page=world.dataset.bkPage||"home";
 var toggle=t.closest(".unit-toggle");
 if(toggle&&page==="home"){
  var card=toggle.closest("[data-unit-card]");
  if(card&&!card.classList.contains("unit-locked")&&!toggle.disabled){
   e.preventDefault();e.stopPropagation();
   go(world,"unit",+card.dataset.unitIndex||0);
  }
  return;
 }
 var row=t.closest(".lesson-row");
 if(row&&(page==="unit"||page==="home")){
  var card2=row.closest("[data-unit-card]");
  var rows=Array.from(card2.querySelectorAll(".lesson-row"));
  go(world,"lesson",+card2.dataset.unitIndex||0,rows.indexOf(row));
  return;
 }
 /* continue and review doors land on a lesson: follow them */
 if(t.closest("[data-book-continue],[data-lsn-continue],.bk-review button")){
  setTimeout(function(){
   var open=world.querySelector("[data-unit-card].unit-open");
   var det=world.querySelector(".lesson-detail.show");
   if(open&&det){
    var rows2=Array.from(open.querySelectorAll(".lesson-row"));
    var dets=Array.from(open.querySelectorAll(".lesson-detail"));
    go(world,"lesson",+open.dataset.unitIndex||0,Math.max(0,dets.indexOf(det)));
   }else if(open){
    go(world,"unit",+open.dataset.unitIndex||0);
   }
  },80);
 }
},true);

function setupAll(){
 document.querySelectorAll(".book-world").forEach(setup);
}
setupAll();
setInterval(setupAll,900);
try{
 new MutationObserver(function(){
  document.querySelectorAll(".book-world.bk-paged").forEach(render);
 }).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
}catch(e){}
window.__orbBookPages={go:go,render:render,setupAll:setupAll};
})();
