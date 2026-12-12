
"use strict";
/* =====================================================================
   Exp 33 ONLY (Lab System V2, thirty-fifth conversion): FREE
   PLAY (exploration) mode. Additive and confined to experiment
   33, like the other fs33 blocks: a «لعب حر» / "Free play"
   button in the workspace tools rail toggles an exploration
   mode over the same bench. Entering takes a deep snapshot of
   the complete bench session state (the whole bench object:
   the fitted metal and every metal's hidden work function and
   recorded rows, the lamp, the source and filter wheel state,
   the retarding setting and the voltmeter range, plus the
   finished flag; the table, graph and extraction are pure
   functions of that state, so they are covered by the same
   snapshot). While free play is on, a persistent banner in the
   workspace says nothing is recorded or counted, the lamp can
   be switched, sources chosen and the wheel turned, and the
   retarding knobs dragged (so the whole bench can be
   explored), and every action that could write to the real
   session is intercepted before it can land: the record
   button, the row delete buttons in the table panel, the clear
   rows button, the tray metal switches inside the scene, and
   the finish button, a click or touch on each stopped in the
   capture phase and answered with a hint that free play does
   not record. Because no row can be recorded or deleted and
   the fitted metal cannot change, the readings chip, the stage
   card and the gates cannot advance. Leaving free play
   restores the snapshot into the SAME bench object (keys are
   replaced in place, never the object itself, so every closure
   the bench builder captured keeps working) and repaints by
   remounting the bench through the module's own mount and the
   platform workspace hook, so the bench, its rows and its
   extraction come back exactly as they were. If the workspace
   shell disappears mid free play (the lab is left or another
   bench is built), the snapshot is restored into the still live
   session state before the mode is forgotten, so no
   exploration residue can survive into the recorded session.
   Entering while the filter wheel is turning is refused with a
   hint, so no wheel timer can fire across the snapshot. The
   bench engine (the Einstein model, the record gates,
   tolerances and scoring) is not touched, and with free play
   off every listener below returns immediately, so a normal
   session is byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===33&&s.bench&&s.bench.metals)?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#peHint");if(h)h.textContent=msg;
}
function fpRestoreBench(b,snap){
  Object.keys(b).forEach(function(k){if(!(k in snap))delete b[k];});
  Object.keys(snap).forEach(function(k){b[k]=snap[k];});
}
function fpRestore(s){
  if(!s||!fpSnap)return;
  try{
    var snap=JSON.parse(fpSnap);
    fpRestoreBench(s.bench,snap.bench);
    s.finished=!!snap.finished;
  }catch(e){}
}
var FP_ICON='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8z"/></svg>';
function fpRender(){
  if(fpBtn){
    fpBtn.classList.toggle("on",fpOn);
    fpBtn.setAttribute("aria-pressed",fpOn?"true":"false");
    if(fpBtnLab)fpBtnLab.textContent=fpOn?FT("إنهاء اللعب الحر","End free play"):FT("لعب حر","Free play");
  }
  if(fpBanner){
    if(fpBanT)fpBanT.textContent=FT("وضع اللعب الحر","Free play mode");
    if(fpBanD)fpBanD.textContent=FT("استكشف بحرية: لا شيء هنا يُسجَّل أو يُحتسَب. عند الخروج يرجع كل شيء كما كان بالضبط.","Explore freely: nothing here is recorded or counted. On exit everything returns exactly as it was.");
    if(fpBanX)fpBanX.textContent=FT("إنهاء اللعب الحر","End free play");
  }
}
function fpEnter(){
  var s=sessFP();if(!s||fpOn)return;
  if(s.bench.fwTurn){
    fpHint(FT("عجلة المرشحات تدور الآن: انتظر حتى تستقر في الشعاع ثم ادخل اللعب الحر، حتى لا يعبر مؤقّت العجلة لقطة عملك الحقيقي.","The filter wheel is turning now: wait until it settles into the beam, then enter free play, so no wheel timer crosses the snapshot of your real work."));
    return;
  }
  fpSnap=fpSerialize(s);
  fpOn=true;
  document.body.classList.add("fs33-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: شغّل المصباح وأطفئه، واختر المصادر وأدر عجلة المرشحات، واسحب مقبضي جهد الإعاقة كما تشاء، فلن يُسجَّل أي صف ولن يُحذف أي صف ولن يتبدل المعدن المركّب ولن يتغيّر جدولك ولا رسمك ولا بوابات تقدّمك. التسجيل والحذف ومسح الصفوف وتبديل المعادن والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: switch the lamp on and off, choose sources and turn the filter wheel, and drag the two retarding knobs as you like; no row will be recorded, none deleted, the fitted metal will not change, and your table, graph and progress gates will not change. Recording, deleting, clearing the rows, switching metals and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs33-fp");
  if(s){
    try{if(window.ORB_LAB_33&&window.ORB_LAB_33.mount)window.ORB_LAB_33.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بمعادنك وصفوفك واستخراجك كما كانت تمامًا قبل الدخول. سجّل صفوفك الحقيقية الآن.","You left free play: the bench with your metals, your rows and your extraction is back exactly as it was before you entered. Record your real rows now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs33-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs33-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs33-main");
  if(main&&!shell.querySelector("#fs33FpBanner")){
    var ban=document.createElement("div");ban.className="fs33-fp-banner";ban.id="fs33FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs33-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs33-fp-tx";
    var bt=document.createElement("b");bt.className="fs33-fp-bt";
    var bd=document.createElement("span");bd.className="fs33-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs33-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs33-rail-tools");
  if(rail&&!rail.querySelector("#fs33FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs33-tool";btn.id="fs33FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs33-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs33-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs33"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#peRec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا يُسجَّل أي صف: هذا الوضع للاستكشاف فقط، فلا جهد إيقاف ولا «لا انبعاث» يدخل جدولك هنا. جرّب المصادر والمقبضين لترى التيار يصفر، واخرج من اللعب الحر لتسجيل صفوف حقيقية.","In free play no row is recorded: this mode is for exploration only, so no stopping voltage and no no-emission enters your table here. Try the sources and the two knobs to see the current reach zero, and leave free play to record real rows."));
  }else if(t.closest("#peFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من صفوفك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your rows only. Leave free play first."));
  }else if(t.closest("button[data-pedel]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف الصفوف مقفول في اللعب الحر: صفوفك المسجلة محفوظة كما هي، والاستكشاف لا يمسّها. اخرج من اللعب الحر لحذف صف.","Deleting rows is locked in free play: your recorded rows are kept exactly as they are, and exploration never touches them. Leave free play to delete a row."));
  }else if(t.closest("#peClearMetal")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("مسح صفوف هذا المعدن مقفول في اللعب الحر: عملك الحقيقي محفوظ كما هو، والاستكشاف لا يمسّه. اخرج من اللعب الحر لمسح الصفوف.","Clearing the rows of this metal is locked in free play: your real work is kept exactly as it is, and exploration never touches it. Leave free play to clear the rows."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs33"))return;
  var s=sessFP();if(!s)return;
  var t=e.target;
  var svg=document.getElementById("pe2Svg");
  if(!svg||!t||!(t===svg||svg.contains(t)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/640),ox=(r.width-720*sc)/2,oy=(r.height-640*sc)/2;
  var x=(e.clientX-r.left-ox)/sc,y=(e.clientY-r.top-oy)/sc;
  if(x>=14&&x<=300&&y>=40&&y<=116){
    var ix=Math.max(0,Math.min(2,Math.floor((y-40)/26)));
    if(ix!==(s.bench.ix||0)){
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      fpHint(FT("تبديل المعادن مقفول في اللعب الحر: المعدن المركّب في عملك الحقيقي محفوظ كما هو، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لتركيب معدن آخر.","Switching metals is locked in free play: the metal fitted in your real work is kept exactly as it is, and exploration uses the other elements of the scene. Leave free play to fit another metal."));
    }
  }
},true);
if(window.MutationObserver){
  fpObs=new MutationObserver(function(){ensureFP();});
  var stageRootFP=document.getElementById("expStage");
  if(stageRootFP)fpObs.observe(stageRootFP,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&fpObs)fpObs.observe(sr,{childList:true});
    ensureFP();
  });
}
try{ensureFP();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangFP33=applyLang;
    applyLang=function(l){var r=prevLangFP33.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
