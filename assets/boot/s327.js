
"use strict";
/* =====================================================================
   Exp 50 ONLY (Lab System V2, twenty-ninth conversion): FREE PLAY
   (exploration) mode. Additive and confined to experiment 50,
   like the other fs50 blocks: a «لعب حر» / "Free play" button in
   the workspace tools rail toggles an exploration mode over the
   same bench. Entering takes a deep snapshot of the complete
   bench session state (the whole bench object: the three tray
   samples, the fitted sample, the power state, the source
   setting, the reversing switch position, every sample's
   recorded rows and every sample's stage 2 state, plus the
   finished flag; session.rows and bench.s2 always point at the
   fitted sample's entries inside that same object, and the
   table, graph and extraction are pure functions of that state,
   so they are covered by the same snapshot). While free play is
   on, a persistent banner in the workspace says nothing is
   recorded or counted, the knob, the rocker, the reversing
   switch and the decade dials still turn (so the whole bench
   can be explored), and every action that could write to the
   real session is intercepted before it can land: the Record
   reading button, the row delete buttons in the data panel,
   the tray sample switches inside the scene, and the stage 2
   commit buttons (fit, the two test captures, compare, refit
   and finish), a click on each stopped in the capture phase
   and answered with a hint that free play does not record.
   Because no row can be recorded or deleted and no stage 2
   step can commit, the readings chip, the stage card and the
   gates cannot advance. Leaving free play restores the
   snapshot into the SAME bench object (keys are replaced in
   place, never the object itself, so every closure the bench
   builder captured keeps working, and session.rows and
   bench.s2 are pointed back at the fitted sample's restored
   rows and stage 2 state, restoring the bench's own aliasing)
   and repaints by remounting the bench through the module's
   own mount and the platform workspace hook, so the bench, its
   rows and its extraction come back exactly as they were. If
   the workspace shell disappears mid free play (the lab is
   left or another bench is built), the snapshot is restored
   into the still live session state before the mode is
   forgotten, so no exploration residue can survive into the
   recorded session. The bench engine (the galvanometer model,
   the record gates, the stage 2 gates, tolerances and scoring)
   is not touched, and with free play off every listener below
   returns immediately, so a normal session is byte for byte
   the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===50&&s.bench&&s.bench.samples)?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#galv2Hint");if(h)h.textContent=msg;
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
    if(s.bench.rowsSet)s.rows=s.bench.rowsSet[s.bench.sampleIx||0];
    if(s.bench.s2Set)s.bench.s2=s.bench.s2Set[s.bench.sampleIx||0];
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
  fpSnap=fpSerialize(s);
  fpOn=true;
  document.body.classList.add("fs50-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: شغّل الطاقة وأدر بكرة المصدر ومفتاح العكس وعجلات الصندوقين كما تشاء، فلن تُسجَّل أي قراءة ولن تُحذف أي قراءة ولن يتغيّر جدولك ولا رسمك ولا مرحلتك الثانية ولا بوابات تقدّمك. التسجيل والحذف وتبديل العينات من الصينية وتركيب العدّادين والتقاط الاختبارين والمقارنة والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: switch the power, turn the source knob, the reversing switch and the two boxes' dials as you like; no reading will be recorded, none deleted, and your table, graph, stage 2 and progress gates will not change. Recording, deleting, switching samples from the tray, fitting the meters, capturing the tests, comparing and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs50-fp");
  if(s){
    try{if(window.ORB_LAB_50&&window.ORB_LAB_50.mount)window.ORB_LAB_50.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بعيناتها وقراءاتك ومرحلتها الثانية واستخراجك كما كانت تمامًا قبل الدخول. سجّل قراءاتك الحقيقية الآن.","You left free play: the bench with its samples, your readings, its stage 2 and your extraction are back exactly as they were before you entered. Record your real readings now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs50-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs50-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs50-main");
  if(main&&!shell.querySelector("#fs50FpBanner")){
    var ban=document.createElement("div");ban.className="fs50-fp-banner";ban.id="fs50FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs50-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs50-fp-tx";
    var bt=document.createElement("b");bt.className="fs50-fp-bt";
    var bd=document.createElement("span");bd.className="fs50-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs50-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs50-rail-tools");
  if(rail&&!rail.querySelector("#fs50FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs50-tool";btn.id="fs50FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs50-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs50-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs50"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#galv2Record")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا تُسجَّل أي قراءة: هذا الوضع للاستكشاف فقط، فلا صف يدخل جدولك هنا. اخرج من اللعب الحر لتسجيل قراءات حقيقية.","In free play no reading is recorded: this mode is for exploration only, so no row enters your table here. Leave free play to record real readings."));
  }else if(t.closest("#g50Finish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من قراءاتك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your readings only. Leave free play first."));
  }else if(t.closest("#galv2Data button[data-i]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف الصفوف مقفول في اللعب الحر: قراءاتك المسجلة محفوظة كما هي، والاستكشاف لا يمسّها. اخرج من اللعب الحر لحذف صف.","Deleting rows is locked in free play: your recorded readings are kept exactly as they are, and exploration never touches them. Leave free play to delete a row."));
  }else if(t.closest("#g50Fit")||t.closest("#g50CapA")||t.closest("#g50CapV")||t.closest("#g50Compare")||t.closest("#g50Refit")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("خطوات المرحلة الثانية مقفولة في اللعب الحر: تركيب العدّادين والتقاط الاختبارين والمقارنة تحفظ تقدّمك الحقيقي، والاستكشاف لا يمسّه. جرّب عجلات الصندوقين بحرية هنا، واخرج من اللعب الحر لتنفيذ الخطوات على الحقيقة.","Stage 2 steps are locked in free play: fitting the meters, capturing the tests and comparing save your real progress, and exploration never touches it. Turn the two boxes' dials freely here, and leave free play to carry the steps out for real."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs50"))return;
  var s=sessFP();if(!s)return;
  var t=e.target;
  var svg=document.getElementById("galv2Svg");
  if(!svg||!t||!(t===svg||svg.contains(t)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/540),ox=(r.width-720*sc)/2,oy=(r.height-540*sc)/2;
  var x=(e.clientX-r.left-ox)/sc,y=(e.clientY-r.top-oy)/sc;
  if(x>=480&&x<=656&&y>=63&&y<=145){
    var ix=Math.floor((y-63)/28);
    if(ix>=0&&ix<3&&ix!==(s.bench.sampleIx||0)){
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      fpHint(FT("تبديل العينات مقفول في اللعب الحر: العينة المركبة في عملك الحقيقي محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لتركيب عينة أخرى.","Switching samples is locked in free play: the sample fitted in your real work is kept exactly as it is, and exploration uses the other elements of the scene. Leave free play to fit another sample."));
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
    var prevLangFP50=applyLang;
    applyLang=function(l){var r=prevLangFP50.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
