
"use strict";
/* ================= NAV REDESIGN + HOME MOTION + ABOUT ACCORDION =================
   Appended last, in the same wrapper style as the blocks above: it only
   re-skins navigation and presentation. The bottom bar now carries three
   destinations (Home / Laboratory / Account); the destinations that lost
   their tab (Progress, Leaderboard, Courses) live on Home as tappable
   quick-access cards. The Progress card's ring is fed by the SAME counts
   the Progress screen's coverage component uses — doneVisibleCount()
   out of visibleExps().length — and guests see 0%. No physics, scoring,
   XP or price logic is read for writing, only displayed. */
function qaProgressPct(){
  try{
    if(typeof SESSION==="undefined"||!SESSION||(SESSION.mode!=="user"&&SESSION.mode!=="owner"))return{done:0,total:(typeof visibleExps==="function"?visibleExps().length:73),pct:0};
    var total=(typeof visibleExps==="function")?visibleExps().length:((typeof CATALOG!=="undefined")?CATALOG.length:0);
    var done=(typeof doneVisibleCount==="function")?doneVisibleCount():0;
    var pct=total?Math.round(done/total*100):0;
    return{done:done,total:total,pct:Math.max(0,Math.min(100,pct))};
  }catch(e){return{done:0,total:73,pct:0};}
}
function updateQaProgress(){
  var fg=document.getElementById("qaProgRingFg"),num=document.getElementById("qaProgPct"),
      sub=document.getElementById("qaProgSub"),card=document.getElementById("qaProgressCard");
  if(!fg||!num)return;
  var r=qaProgressPct();
  fg.style.strokeDashoffset=(163.4*(1-r.pct/100)).toFixed(1);
  num.textContent=AR(r.pct)+(LANG==="en"?"%":"٪");
  var set=(id,ar,en)=>{var el=document.getElementById(id);if(el)el.textContent=T(ar,en);};
  set("qaProgTitle","مؤشر تقدم التعلم","Learning Progress");
  set("qaRankTitle","الترتيب","Leaderboard");
  set("qaRankSub","لوحة الترتيب والرتب","Standings board & tiers");
  set("qaCoursesTitle","الكورسات","Courses");
  set("qaCoursesSub","كورسات المعلمين والمنظمات","Teachers' & organizations' courses");
  if(sub)sub.textContent=T(AR(r.done)+" من "+AR(r.total)+" تجربة منجزة — اضغط لعرض منحنى التقدم",AR(r.done)+" of "+AR(r.total)+" experiments completed — tap to view your progress curve");
  if(card)card.setAttribute("aria-label",T("مؤشر تقدم التعلم","Learning Progress"));
  var rk=document.getElementById("qaRankCard");if(rk)rk.setAttribute("aria-label",T("الترتيب","Leaderboard"));
  var cs=document.getElementById("qaCoursesCard");if(cs)cs.setAttribute("aria-label",T("الكورسات","Courses"));
  document.querySelectorAll("#scr-home .qa-arrow").forEach(function(a){a.textContent=LANG==="en"?"›":"‹";});
}
/* the ring refreshes inside the normal Home render, so it is correct on
   every arrival, language switch and progress change alike */
if(typeof renderHome==="function"){
  var _rhNav=renderHome;
  renderHome=function(){_rhNav();try{updateQaProgress();}catch(e){}};
}
/* ---------- Home entrance cascade: runs once per Home visit ---------- */
function runHomeCascade(){
  var home=document.getElementById("scr-home");if(!home)return;
  home.classList.remove("home-anim");
  void home.offsetWidth; /* restart the keyframes from the top */
  home.classList.add("home-anim");
}
/* ---------- About accordion: exactly one section open at a time ------ */
function wireAboutAccordion(){
  var body=document.getElementById("infoBody");if(!body)return;
  var accs=body.querySelectorAll(".about-acc");
  accs.forEach(function(acc,i){
    var head=acc.querySelector(".about-acc-head");if(!head)return;
    var open=i===0;
    acc.classList.toggle("open",open);
    head.setAttribute("aria-expanded",open?"true":"false");
    head.addEventListener("click",function(){
      var was=acc.classList.contains("open");
      accs.forEach(function(a){
        a.classList.remove("open");
        var h=a.querySelector(".about-acc-head");if(h)h.setAttribute("aria-expanded","false");
      });
      if(!was){acc.classList.add("open");head.setAttribute("aria-expanded","true");}
    });
  });
}
if(typeof renderInfo==="function"){
  var _riNav=renderInfo;
  renderInfo=function(){_riNav();try{wireAboutAccordion();}catch(e){}};
  try{wireAboutAccordion();}catch(e){}
}
/* ---------- screen hook: cascade on Home, ring refresh on Home ------- */
if(typeof showScreen==="function"){
  var _ssNav=showScreen;
  showScreen=function(id){_ssNav(id);if(id==="scr-home"){try{updateQaProgress();}catch(e){}try{runHomeCascade();}catch(e){}}};
}
try{updateQaProgress();}catch(e){}
if(document.getElementById("scr-home")&&document.getElementById("scr-home").classList.contains("on")){try{runHomeCascade();}catch(e){}}
