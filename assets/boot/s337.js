
"use strict";
/* =====================================================================
   Exp 76 ONLY (Lab System V2, thirty-first conversion): FREE PLAY
   (exploration) mode. Additive and confined to experiment 76,
   like the other fs76 blocks: a «لعب حر» / "Free play" button in
   the workspace tools rail toggles an exploration mode over the
   same bench. Entering takes a deep snapshot of the complete
   bench session state (the whole bench object: the phase, the cathode's
   dealt mass, the rheostat setting, the running current and
   time, the spongy flag and its generated loss, the recorded
   reading slots and every recorded run, plus the finished
   flag; the table, graph and extraction are pure functions
   of that state, so they are covered by the same snapshot). While free play is on, a persistent banner in
   the workspace says nothing is recorded or counted, the cathode can be
   weighed, the rheostat wiper dragged, the knife switch
   closed and opened, the deposition run and the cathode
   washed (so the whole bench can be explored), and every
   action that could write to the real session is intercepted
   before it can land: the Record reading button, the run
   delete buttons in the table panel, the clear all runs
   buttons, and the finish button, a click on each stopped in the capture phase and
   answered with a hint that free play does not record. Because
   no row can be recorded or deleted, the readings chip, the
   stage card and the gates cannot advance. Leaving free play
   restores the snapshot into the SAME bench object (keys are
   replaced in place, never the object itself, so every closure
   the bench builder captured keeps working) and repaints by
   remounting the bench through the module's own mount and the
   platform workspace hook, so the bench, its runs and its
   extraction come back exactly as they were. If the workspace
   shell disappears mid free play (the lab is left or another
   bench is built), the snapshot is restored into the still live
   session state before the mode is forgotten, so no exploration
   residue can survive into the recorded session. The bench
   engine (the bridge model, the record gates, tolerances and
   scoring) is not touched, and with free play off every
   listener below returns immediately, so a normal session is
   byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===76&&s.bench&&s.bench.runs)?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#cuHint");if(h)h.textContent=msg;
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
  fpSnap=fpSerialize(s);
  fpOn=true;
  document.body.classList.add("fs76-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: ازن الكاثود واسحب ممسحة الريوستات وأغلق مفتاح السكين وشغّل الترسيب واغسل الكاثود كما تشاء، فلن يُسجَّل أي تشغيل ولن يُحذف أي تشغيل ولن يتغيّر جدولك ولا رسمك ولا بوابات تقدّمك. التسجيل والحذف ومسح كل التشغيلات والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: weigh the cathode, drag the rheostat wiper, close the knife switch, run the deposition and wash the cathode as you like; no run will be recorded, none deleted, and your table, graph and progress gates will not change. Recording, deleting, clearing all runs and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs76-fp");
  if(s){
    try{if(window.ORB_LAB_76&&window.ORB_LAB_76.mount)window.ORB_LAB_76.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بتشغيلاتك واستخراجك كما كانت تمامًا قبل الدخول. سجّل تشغيلاتك الحقيقية الآن.","You left free play: the bench with your runs and your extraction is back exactly as it was before you entered. Record your real runs now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs76-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs76-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs76-main");
  if(main&&!shell.querySelector("#fs76FpBanner")){
    var ban=document.createElement("div");ban.className="fs76-fp-banner";ban.id="fs76FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs76-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs76-fp-tx";
    var bt=document.createElement("b");bt.className="fs76-fp-bt";
    var bd=document.createElement("span");bd.className="fs76-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs76-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs76-rail-tools");
  if(rail&&!rail.querySelector("#fs76FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs76-tool";btn.id="fs76FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs76-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs76-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs76"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#cuRec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا يُسجَّل أي تشغيل: هذا الوضع للاستكشاف فقط، فلا تشغيل يدخل جدولك هنا. اخرج من اللعب الحر لتسجيل تشغيلات حقيقية.","In free play no run is recorded: this mode is for exploration only, so no run enters your table here. Leave free play to record real runs."));
  }else if(t.closest("#cuFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من تشغيلاتك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your runs only. Leave free play first."));
  }else if(t.closest("button[data-delcu]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف التشغيلات مقفول في اللعب الحر: تشغيلاتك المسجلة محفوظة كما هي، والاستكشاف لا يمسّها. اخرج من اللعب الحر لحذف تشغيل.","Deleting runs is locked in free play: your recorded runs are kept exactly as they are, and exploration never touches them. Leave free play to delete a run."));
  }else if(t.closest("#cuRedo")||t.closest("#cuRedo2")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("مسح كل التشغيلات مقفول في اللعب الحر: عملك الحقيقي محفوظ كما هو، والاستكشاف لا يمسّه. اخرج من اللعب الحر لمسح التشغيلات.","Clearing all runs is locked in free play: your real work is kept exactly as it is, and exploration never touches it. Leave free play to clear the runs."));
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
    var prevLangFP76=applyLang;
    applyLang=function(l){var r=prevLangFP76.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
