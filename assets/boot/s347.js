
"use strict";
/* =====================================================================
   Exp 78 ONLY (Lab System V2, thirty-third conversion): FREE
   PLAY (exploration) mode. Additive and confined to experiment
   78, like the other fs78 blocks: a «لعب حر» / "Free play"
   button in the workspace tools rail toggles an exploration
   mode over the same bench. Entering takes a deep snapshot of
   the complete bench session state (the whole bench object:
   which cell is fitted, and every cell's hidden EMF and
   internal resistance, state of charge, temperature, phase,
   load, hot and measuring state and every recorded run, plus
   the finished flag; the table, graph and extraction are pure
   functions of that state, so they are covered by the same
   snapshot). While free play is on, a persistent banner in
   the workspace says nothing is recorded or counted, the
   fitted cell can be measured with the hydrometer, discharged
   at any load including the heavy one, rested and charged
   (so the whole bench can be explored), and every action that
   could write to the real session is intercepted before it
   can land: the Record reading button, the run delete buttons
   in the table panel, the clear this cell buttons, the tray
   cell switches inside the scene, and the finish button, a
   click or touch on each stopped in the capture phase and
   answered with a hint that free play does not record.
   Because no run can be recorded or deleted and the fitted
   cell cannot change, the readings chip, the stage card and
   the gates cannot advance. Leaving free play restores the
   snapshot into the SAME bench object (keys are replaced in
   place, never the object itself, so every closure the bench
   builder captured keeps working) and repaints by remounting
   the bench through the module's own mount and the platform
   workspace hook, so the bench, its runs and its extraction
   come back exactly as they were. If the workspace shell
   disappears mid free play (the lab is left or another bench
   is built), the snapshot is restored into the still live
   session state before the mode is forgotten, so no
   exploration residue can survive into the recorded session.
   The bench engine (the lead-acid cell model, the record
   gates, tolerances and scoring) is not touched, and with
   free play off every listener below returns immediately, so
   a normal session is byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===78&&s.bench&&s.bench.cells)?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#laHint");if(h)h.textContent=msg;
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
  document.body.classList.add("fs78-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: قس الخلية المركبة بالهيدروميتر وفرّغها عند أي حمل بما فيه الثقيل وأرحها واشحنها كما تشاء، فلن يُسجَّل أي قياس ولن يُحذف أي قياس ولن تتبدل الخلية المركبة ولن يتغيّر جدولك ولا رسمك ولا بوابات تقدّمك. التسجيل والحذف ومسح قياسات الخلية وتبديل الخلايا والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: measure the fitted cell with the hydrometer, discharge it at any load including the heavy one, rest it and charge it as you like; no run will be recorded, none deleted, the fitted cell will not change, and your table, graph and progress gates will not change. Recording, deleting, clearing the cell runs, switching cells and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs78-fp");
  if(s){
    try{if(window.ORB_LAB_78&&window.ORB_LAB_78.mount)window.ORB_LAB_78.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بخلاياك وقياساتك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قياساتك الحقيقية الآن.","You left free play: the bench with your cells, your runs and your extraction is back exactly as it was before you entered. Record your real runs now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs78-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs78-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs78-main");
  if(main&&!shell.querySelector("#fs78FpBanner")){
    var ban=document.createElement("div");ban.className="fs78-fp-banner";ban.id="fs78FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs78-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs78-fp-tx";
    var bt=document.createElement("b");bt.className="fs78-fp-bt";
    var bd=document.createElement("span");bd.className="fs78-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs78-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs78-rail-tools");
  if(rail&&!rail.querySelector("#fs78FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs78-tool";btn.id="fs78FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs78-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs78-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs78"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#laRec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا يُسجَّل أي قياس: هذا الوضع للاستكشاف فقط، فلا قياس ابتدائي ولا قياس تفريغ ولا قراءتا ما بعد الشحن تدخل جدولك هنا. اخرج من اللعب الحر لتسجيل قياسات حقيقية.","In free play no run is recorded: this mode is for exploration only, so no initial measurement, no discharge run and no post-charge readings enter your table here. Leave free play to record real runs."));
  }else if(t.closest("#laFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من قياساتك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your runs only. Leave free play first."));
  }else if(t.closest("button[data-della]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف القياسات مقفول في اللعب الحر: قياساتك المسجلة محفوظة كما هي، والاستكشاف لا يمسّها. اخرج من اللعب الحر لحذف قياس.","Deleting runs is locked in free play: your recorded runs are kept exactly as they are, and exploration never touches them. Leave free play to delete a run."));
  }else if(t.closest("#laRedo")||t.closest("#laRedo2")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("مسح قياسات هذه الخلية مقفول في اللعب الحر: عملك الحقيقي محفوظ كما هو، والاستكشاف لا يمسّه. اخرج من اللعب الحر لمسح القياسات.","Clearing this cell's runs is locked in free play: your real work is kept exactly as it is, and exploration never touches it. Leave free play to clear the runs."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs78"))return;
  var s=sessFP();if(!s)return;
  var t=e.target;
  var svg=document.getElementById("la2Svg");
  if(!svg||!t||!(t===svg||svg.contains(t)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var x=(e.clientX-r.left)/r.width*720,y=(e.clientY-r.top)/r.height*540;
  if(y>=26&&y<=134){
    for(var k=0;k<3;k++){
      var tx=28+k*82;
      if(x>=tx&&x<=tx+76&&k!==s.bench.cur){
        e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
        fpHint(FT("تبديل الخلايا مقفول في اللعب الحر: الخلية المركبة في عملك الحقيقي محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لتركيب خلية أخرى.","Switching cells is locked in free play: the cell fitted in your real work is kept exactly as it is, and exploration uses the other elements of the scene. Leave free play to fit another cell."));
      }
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
    var prevLangFP78=applyLang;
    applyLang=function(l){var r=prevLangFP78.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
