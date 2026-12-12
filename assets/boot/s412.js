
"use strict";
/* =====================================================================
   Exp 60 ONLY (Lab System V2, forty-sixth conversion): FREE
   PLAY (exploration) mode. Additive and confined to experiment
   60, like the other fs60 blocks: a free play button in the
   workspace tools rail toggles an exploration mode over the
   same bench. Entering takes a deep snapshot of the complete
   bench session state (the whole bench object: the session
   parameters, the power state, the current setting and the
   standing angles, the two singles records and the eight
   coincidence records, plus the finished flag; the table,
   graph and extraction are pure functions of that state, so
   they are covered by the same snapshot), stops a running
   stopwatch, and swaps the real stopwatch for a frozen
   stand-in carrying the same accumulated time while free play
   lasts, because setting an angle by hand resets the watch in
   the shipped bench and the real accumulated time must survive
   exploration exactly, while the counters keep showing the
   counts at that accumulated time as the discs are explored;
   the real watch, stopped with its accumulated time intact, is
   put back on exit before the bench is remounted. While free
   play is on, a persistent banner in the workspace says
   nothing is recorded or counted, the power can be switched
   and the polarizer discs dragged and their step pads tapped
   (so the whole scene can be explored), and every action that
   could write to the real session is intercepted before it can
   land: the record button, the plan setting chips above the
   scene, the stopwatch start and reset buttons and the finish
   button, a click or touch on each stopped in the capture
   phase and answered with a hint that free play does not
   record. This bench has no row delete button by design:
   recounting a setting overwrites its record, and that path is
   the intercepted record button. No scene element needs
   intercepting: every in-scene control only moves apparatus
   state that the snapshot restores, and the frozen stopwatch
   stand-in absorbs the watch resets angle setting performs. Because no
   count can be recorded, no setting switched and the real
   stopwatch never run, the counted chip, the stage card and
   the gates cannot advance. Leaving free play restores the
   snapshot into the SAME bench object (keys are replaced in
   place, never the object itself, so every closure the bench
   builder captured keeps working) and the real stopwatch, and
   repaints by remounting the bench through the module's own
   mount and the platform workspace hook, then restores the
   snapshot once more over the remount's own furniture defaults
   and repaints, so the bench, its counts and its extraction
   come back exactly as they were. If the workspace shell
   disappears mid free play (the lab is left or another bench
   is built), the snapshot and the real stopwatch are restored
   into the still live session state before the mode is
   forgotten, so no exploration residue can survive into the
   recorded session. The bench engine (the coincidence model,
   the record gates, tolerances and scoring) is not touched,
   and with free play off every listener below returns
   immediately, so a normal session is byte for byte the old
   one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===60&&s.bench&&Array.isArray(s.bench.coinc))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#blHint");if(h)h.textContent=msg;
}
function fpRestoreBench(b,snap){
  Object.keys(b).forEach(function(k){if(!(k in snap))delete b[k];});
  Object.keys(snap).forEach(function(k){b[k]=snap[k];});
}
var fpSwSaved=null;
function fpRestore(s){
  if(!s||!fpSnap)return;
  try{
    var snap=JSON.parse(fpSnap);
    fpRestoreBench(s.bench,snap.bench);
    if(fpSwSaved)s.sw=fpSwSaved;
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
  document.body.classList.add("fs60-fp");
  try{if(s.sw&&s.sw.isRunning()&&typeof s.sw.stop==="function")s.sw.stop();}catch(e){}
  fpSwSaved=s.sw||null;
  try{
    if(fpSwSaved){
      var fpSwVal=fpSwSaved.value();
      s.sw={el:fpSwSaved.el,value:function(){return fpSwVal;},isRunning:function(){return false;},
        reset:function(){},stop:function(){},start:function(){},
        update:function(){try{fpSwSaved.update();}catch(e){}}};
    }
  }catch(e){}
  fpRender();
  fpHint(FT("دخلت اللعب الحر: شغّل الطاقة وأطفئها بضغط مفتاح الطاقة على لوحة التحكم، واسحب قرصي المستقطبين واضبطهما بوسادات الخطوة كما تشاء، فلن يُسجَّل أي عدّ ولن يتبدل إعداد الخطة قيد العدّ ولن تعمل ساعة الإيقاف الحقيقية ولن يتغيّر جدولك ولا رسمك ولا بوابات تقدّمك. التسجيل وتبديل إعدادات الخطة وساعة الإيقاف والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: switch the power on and off by tapping the power rocker on the control deck, and drag the two polarizer discs, refining them with the step pads, as you like; no count will be recorded, the plan setting being counted will not change, the real stopwatch will not run, and your table, graph and progress gates will not change. Recording, switching plan settings, the stopwatch and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;
  document.body.classList.remove("fs60-fp");
  if(s){
    try{if(window.ORB_LAB_60&&window.ORB_LAB_60.mount)window.ORB_LAB_60.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    fpRestore(s);
    try{if(s._blPaint)s._blPaint();}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* ===== Exp 60 ONLY: action-confirming sound toggle in the workspace rail =====
   Scoped under body.fs60 like every other fs60 rule, so the toggle's
   styling exists only while Exp 60's fullscreen workspace is on stage. */}
    }catch(e){}
  }
  fpSnap=null;
  fpRender();
  fpSwSaved=null;
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بعدّاتك وزاويتيك واستخراجك وساعة إيقافك كما كانت تمامًا قبل الدخول. سجّل عدّاتك الحقيقية الآن.","You left free play: the bench with your counts, your two angles, your extraction and your stopwatch is back exactly as it was before you entered. Record your real counts now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;fpSwSaved=null;
  document.body.classList.remove("fs60-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs60-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs60-main");
  if(main&&!shell.querySelector("#fs60FpBanner")){
    var ban=document.createElement("div");ban.className="fs60-fp-banner";ban.id="fs60FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs60-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs60-fp-tx";
    var bt=document.createElement("b");bt.className="fs60-fp-bt";
    var bd=document.createElement("span");bd.className="fs60-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs60-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs60-rail-tools");
  if(rail&&!rail.querySelector("#fs60FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs60-tool";btn.id="fs60FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs60-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs60-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs60"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#blRec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا يُسجَّل أي عدّ: هذا الوضع للاستكشاف فقط، فلا عدّ مفردات ولا عدّ توافقات يدخل جدولك هنا. جرّب سحب القرصين ومراقبة العدّادات، واخرج من اللعب الحر لتسجيل عدّات حقيقية.","In free play no count is recorded: this mode is for exploration only, so no singles count and no coincidence count enters your table here. Try dragging the two discs and watch the counters, and leave free play to record real counts."));
  }else if(t.closest("#blFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من عدّاتك العشرة فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your ten counts only. Leave free play first."));
  }else if(t.closest("[data-plan]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("تبديل إعداد الخطة مقفول في اللعب الحر: الإعداد قيد العدّ في عملك الحقيقي وعدّات كل إعداد محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لاختيار إعداد آخر.","Switching the plan setting is locked in free play: the setting being counted in your real work and the counts of every setting are kept exactly as they are, and exploration uses the other elements of the scene. Leave free play to choose another setting."));
  }else if(t.closest("#blSw .lab-sw-main")||t.closest("#blSw .lab-sw-reset")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("ساعة الإيقاف مقفولة في اللعب الحر: زمن عدّك الحقيقي محفوظ كما هو، فلا عدّ يُقاس هنا. اخرج من اللعب الحر لتشغيل الساعة وعدّ إعداد حقيقي.","The stopwatch is locked in free play: the time of your real count is kept exactly as it is, so no count is timed here. Leave free play to run the watch and count a real setting."));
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
    var prevLangFP60=applyLang;
    applyLang=function(l){var r=prevLangFP60.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
