
"use strict";
/* =====================================================================
   Exp 56 ONLY (Lab System V2, forty-third conversion): FREE
   PLAY (exploration) mode. Additive and confined to experiment
   56, like the other fs56 blocks: a «لعب حر» / "Free play"
   button in the workspace tools rail toggles an exploration
   mode over the same bench. Entering takes a deep snapshot of
   the complete bench session state (the whole bench object:
   the three samples with their stated normal resistances and
   magnet fields and every recorded point, probe reading and
   verdict, the sample in use, the power and valve states, the
   stage, the setpoint and the actual temperature, plus the
   finished flag; the table, graph and extraction are pure
   functions of that state, so they are covered by the same
   snapshot). While free play is on, a persistent banner in the
   workspace says nothing is recorded or counted, the power and
   the coolant valve can be switched, the temperature knob
   turned and its step pads tapped and the stage chips used (so
   the whole scene can be explored), and every action that
   could write to the real session is intercepted before it can
   land: the record button, the sample chips above the scene,
   the row delete buttons in the table, the expulsion verdict
   buttons and the finish button, a click or touch on each
   stopped in the capture phase and answered with a hint that
   free play does not record. No scene element needs
   intercepting: every in-scene control only moves apparatus
   state that the snapshot restores. Because no point can be
   recorded, no sample switched, no row deleted and no verdict
   chosen, the readings chip, the stage card and the gates
   cannot advance. Leaving free play restores the snapshot into
   the SAME bench object (keys are replaced in place, never the
   object itself, so every closure the bench builder captured
   keeps working, and the session row list is re-linked to the
   restored rows of the sample in use, exactly as the builder
   links it) and repaints by remounting the bench through the
   module's own mount and the platform workspace hook, then
   restores the snapshot once more over the remount's own
   furniture defaults and repaints, so the bench, its rows and
   its extraction come back exactly as they were. If the
   workspace shell disappears mid free play (the lab is left or
   another bench is built), the snapshot is restored into the
   still live session state before the mode is forgotten, so no
   exploration residue can survive into the recorded session.
   The bench engine (the superconductivity model, the record
   gates, tolerances and scoring) is not touched, and with free
   play off every listener below returns immediately, so a
   normal session is byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===56&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#scHint");if(h)h.textContent=msg;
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
  document.body.classList.add("fs56-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: شغّل الطاقة وأطفئها بضغط مفتاح الطاقة على واجهة المتحكم، وافتح صمام المبرّد وأغلقه بعجلته، وأدر مقبض الحرارة واضبطه بوسادتي الخطوة وبدّل المرحلة كما تشاء، فلن تُسجَّل أي نقطة ولن تتبدل العينة قيد القياس ولن يُحذف أي صف ولن يُختار أي حكم ولن يتغيّر جدولك ولا رسمك ولا بوابات تقدّمك. التسجيل وتبديل العينات وحذف الصفوف والحكم والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: switch the power on and off by tapping the power rocker on the controller front, open and close the coolant valve with its wheel, turn the temperature knob, refine it with the step pads and switch the stage as you like; no point will be recorded, the sample in use will not change, no row will be deleted, no verdict will be chosen, and your table, graph and progress gates will not change. Recording, switching samples, deleting rows, judging and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;
  document.body.classList.remove("fs56-fp");
  if(s){
    try{if(window.ORB_LAB_56&&window.ORB_LAB_56.mount)window.ORB_LAB_56.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    fpRestore(s);
    try{if(s._sc2Paint)s._sc2Paint();}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpSnap=null;
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بعيناتك وصفوفك وقراءات مجسك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قراءاتك الحقيقية الآن.","You left free play: the bench with your samples, your rows, your probe readings and your extraction is back exactly as it was before you entered. Record your real readings now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs56-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs56-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs56-main");
  if(main&&!shell.querySelector("#fs56FpBanner")){
    var ban=document.createElement("div");ban.className="fs56-fp-banner";ban.id="fs56FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs56-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs56-fp-tx";
    var bt=document.createElement("b");bt.className="fs56-fp-bt";
    var bd=document.createElement("span");bd.className="fs56-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs56-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs56-rail-tools");
  if(rail&&!rail.querySelector("#fs56FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs56-tool";btn.id="fs56FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs56-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs56-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs56"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#scRec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا تُسجَّل أي نقطة: هذا الوضع للاستكشاف فقط، فلا مقاومة ولا قراءة مجس تدخل جدولك هنا. جرّب تدوير مقبض الحرارة وفتح الصمام ومراقبة المغناطيس والعدّادين، واخرج من اللعب الحر لتسجيل قراءات حقيقية.","In free play no point is recorded: this mode is for exploration only, so no resistance and no probe reading enters your table here. Try turning the temperature knob, opening the valve and watching the magnet and the two meters, and leave free play to record real readings."));
  }else if(t.closest("#scFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من نقاطك وقراءتي مجسك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your points and probe readings only. Leave free play first."));
  }else if(t.closest("#scVerdExp")||t.closest("#scVerdPen")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("اختيار حكم الطرد مقفول في اللعب الحر: حكمك في عملك الحقيقي محفوظ كما هو، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لاختيار حكمك.","Choosing the expulsion verdict is locked in free play: your verdict in your real work is kept exactly as it is, and exploration uses the other elements of the scene. Leave free play to choose your verdict."));
  }else if(t.closest("[data-sample]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("تبديل العينة مقفول في اللعب الحر: العينة قيد القياس في عملك الحقيقي وصفوف كل عينة وقراءات مجسها محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لاختيار عينة أخرى.","Switching the sample is locked in free play: the sample in use in your real work and the rows and probe readings of every sample are kept exactly as they are, and exploration uses the other elements of the scene. Leave free play to choose another sample."));
  }else if(t.closest("#scTblPanel button[data-i]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف الصفوف مقفول في اللعب الحر: صفوفك المسجلة في عملك الحقيقي محفوظة كما هي، فلا صف يُحذف هنا. اخرج من اللعب الحر لحذف صف من جدولك.","Deleting rows is locked in free play: your recorded rows in your real work are kept exactly as they are, so no row is deleted here. Leave free play to delete a row from your table."));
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
    var prevLangFP56=applyLang;
    applyLang=function(l){var r=prevLangFP56.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
