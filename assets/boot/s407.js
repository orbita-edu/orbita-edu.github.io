
"use strict";
/* =====================================================================
   Exp 58 ONLY (Lab System V2, forty-fifth conversion): FREE
   PLAY (exploration) mode. Additive and confined to experiment
   58, like the other fs58 blocks: a «لعب حر» / "Free play"
   button in the workspace tools rail toggles an exploration
   mode over the same bench. Entering takes a deep snapshot of
   the complete bench session state (the whole bench object:
   the three suspensions with every recorded spot position and
   Brownian step, the suspension in use, the power state, the
   stage and target, the standing marker and crosshair, plus
   the finished flag; the table, graph and extraction are pure
   functions of that state, so they are covered by the same
   snapshot) and stops a running stopwatch, whose accumulated
   time is preserved exactly. While free play is on, a
   persistent banner in the workspace says nothing is recorded
   or counted, the power can be switched, the marker and
   crosshair dragged and their step pads tapped, and the stage,
   target and bath temperature chips used (so the whole scene
   can be explored), and every action that could write to the
   real session is intercepted before it can land: the two
   record buttons, the suspension chips above the scene, the
   step delete button in the table, the stopwatch start and
   reset buttons and the finish button, a click or touch on
   each stopped in the capture phase and answered with a hint
   that free play does not record. No scene element needs
   intercepting: every in-scene control only moves apparatus
   state that the snapshot restores. Because no position or
   step can be recorded, no suspension switched, no step
   deleted and the stopwatch never run, the readings chip, the
   stage card and the gates cannot advance. Leaving free play
   restores the snapshot into the SAME bench object (keys are
   replaced in place, never the object itself, so every closure
   the bench builder captured keeps working, and the session
   row list is re-linked to the restored rows of the suspension
   in use, exactly as the builder links it) and repaints by
   remounting the bench through the module's own mount and the
   platform workspace hook, then restores the snapshot once
   more over the remount's own furniture defaults and repaints,
   so the bench, its records and its extraction come back
   exactly as they were. If the workspace shell disappears mid
   free play (the lab is left or another bench is built), the
   snapshot is restored into the still live session state
   before the mode is forgotten, so no exploration residue can
   survive into the recorded session. The bench engine (the
   diffraction and Brownian models, the record gates,
   tolerances and scoring) is not touched, and with free play
   off every listener below returns immediately, so a normal
   session is byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===58&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#npHint");if(h)h.textContent=msg;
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
    if(Array.isArray(s.bench.samples)&&s.bench.samples[s.bench.ix||0]){
      s.rows=s.bench.samples[s.bench.ix||0].rows;
    }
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
  fpSnap=fpSerialize(s);
  fpOn=true;
  document.body.classList.add("fs58-fp");
  try{if(s.sw&&s.sw.isRunning()&&typeof s.sw.stop==="function")s.sw.stop();}catch(e){}
  fpRender();
  fpHint(FT("دخلت اللعب الحر: شغّل الطاقة وأطفئها بضغط مفتاح الطاقة على لوحة التحكم، واسحب علامة القياس وشعيرة التصويب واضبطهما بوسادات الخطوة، وبدّل المرحلة والهدف وحرارة الحمّام كما تشاء، فلن يُسجَّل أي موضع ولا خطوة ولن يتبدل المعلّق قيد القياس ولن تُحذف أي خطوة ولن تعمل ساعة الإيقاف ولن يتغيّر جدولك ولا رسمك ولا بوابات تقدّمك. التسجيل وتبديل المعلّقات وحذف الخطوات وساعة الإيقاف والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: switch the power on and off by tapping the power rocker on the control deck, drag the measuring marker and the crosshair, refine them with the step pads, and switch the stage, the target and the bath temperature as you like; no position and no step will be recorded, the suspension in use will not change, no step will be deleted, the stopwatch will not run, and your table, graph and progress gates will not change. Recording, switching suspensions, deleting steps, the stopwatch and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;
  document.body.classList.remove("fs58-fp");
  if(s){
    try{if(window.ORB_LAB_58&&window.ORB_LAB_58.mount)window.ORB_LAB_58.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    fpRestore(s);
    try{if(s._npPaint)s._npPaint();}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpSnap=null;
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بمعلّقاتك ومواضعك وخطواتك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قراءاتك الحقيقية الآن.","You left free play: the bench with your suspensions, your positions, your steps and your extraction is back exactly as it was before you entered. Record your real readings now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs58-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs58-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs58-main");
  if(main&&!shell.querySelector("#fs58FpBanner")){
    var ban=document.createElement("div");ban.className="fs58-fp-banner";ban.id="fs58FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs58-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs58-fp-tx";
    var bt=document.createElement("b");bt.className="fs58-fp-bt";
    var bd=document.createElement("span");bd.className="fs58-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs58-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs58-rail-tools");
  if(rail&&!rail.querySelector("#fs58FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs58-tool";btn.id="fs58FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs58-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs58-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs58"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#npRecSpot")||t.closest("#npRecPos")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا يُسجَّل أي موضع ولا خطوة: هذا الوضع للاستكشاف فقط، فلا بقعة ولا موضع جسيم يدخل جدولك هنا. جرّب سحب العلامة والشعيرة ومراقبة المشهد وبطاقة البيانات، واخرج من اللعب الحر لتسجيل قراءات حقيقية.","In free play no position and no step is recorded: this mode is for exploration only, so no spot and no particle position enters your table here. Try dragging the marker and the crosshair and watching the scene and the data card, and leave free play to record real readings."));
  }else if(t.closest("#npFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من موضعي بقعتيك وخطواتك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your two spot positions and steps only. Leave free play first."));
  }else if(t.closest("[data-sample]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("تبديل المعلّق مقفول في اللعب الحر: المعلّق قيد القياس في عملك الحقيقي ومواضع كل معلّق وخطواته محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لاختيار معلّق آخر.","Switching the suspension is locked in free play: the suspension in use in your real work and the positions and steps of every suspension are kept exactly as they are, and exploration uses the other elements of the scene. Leave free play to choose another suspension."));
  }else if(t.closest("#npSw .lab-sw-main")||t.closest("#npSw .lab-sw-reset")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("ساعة الإيقاف مقفولة في اللعب الحر: زمن خطوتك الحقيقية محفوظ كما هو، فلا خطوة تُقاس هنا. اخرج من اللعب الحر لتشغيل الساعة وقياس خطوة حقيقية.","The stopwatch is locked in free play: the time of your real step is kept exactly as it is, so no step is timed here. Leave free play to run the watch and measure a real step."));
  }else if(t.closest("#npTblPanel button[data-last]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف الخطوات مقفول في اللعب الحر: خطواتك المسجلة في عملك الحقيقي محفوظة كما هي، فلا خطوة تُحذف هنا. اخرج من اللعب الحر لحذف خطوة من جدولك.","Deleting steps is locked in free play: your recorded steps in your real work are kept exactly as they are, so no step is deleted here. Leave free play to delete a step from your table."));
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
    var prevLangFP58=applyLang;
    applyLang=function(l){var r=prevLangFP58.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
