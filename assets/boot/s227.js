
"use strict";
/* =====================================================================
   Exp 45 ONLY (Lab System V2, ninth conversion): FREE PLAY
   (exploration) mode. Additive and confined to experiment 45, like
   the other fs45 blocks: a «لعب حر» / "Free play" button in the
   workspace tools rail toggles an exploration mode over the same
   bench. Entering takes a deep snapshot of the complete bench
   session state (the whole bench object: the fitted sample, every
   sample's separation, screen distance, spacing, order, marker and
   target and recorded positions, the selection and table flags,
   plus the session's finished flag; the extraction state is a pure
   function of the readings, so it is covered by the same snapshot).
   While free play is on, a persistent banner in the workspace says
   nothing is recorded or counted, the marker still drags freely
   and the target brackets still tap (so the whole ruler range can
   be explored), and every action that could write to the real
   session is intercepted before it can land: the record button (a
   click is stopped in the capture phase and answered with a hint
   that free play does not record), the table's clear control, the
   finish button, sample switching (the rail's sample rows are
   inert in free play; the scene itself carries no sample
   panel to tap, Optics Realism Batch 4), and
   sliding the screen along the rail, on pointer or by the arrow
   keys, because a distance change would clear the recorded
   positions of the fitted sample (its hit region and its keyboard
   path are intercepted the same way). Because no reading can be
   written, the rows chip, the stage card and the gates cannot
   advance. Leaving free play restores the snapshot into the SAME
   bench object (keys are replaced in place, never the object
   itself, so every closure the bench builder captured keeps
   working) and repaints through the bench's own paint path, so the
   bench, tables, graph and extraction come back exactly as they
   were. If the workspace shell disappears mid free play (the lab
   is left or another bench is built), the snapshot is restored
   into the still live session bench before the mode is forgotten,
   so no exploration residue can survive into the recorded session.
   The bench engine (LAB_SLIT, buildSlit2Bench, slitExtract, the
   gates, tolerances and scoring) is not touched, and with free
   play off every listener below returns immediately, so a normal
   session is byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===45&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#slitHint");if(h)h.textContent=msg;
}
function fpRestoreBench(b,snap){
  Object.keys(b).forEach(function(k){if(!(k in snap))delete b[k];});
  Object.keys(snap).forEach(function(k){b[k]=snap[k];});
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
    if(fpBanD)fpBanD.textContent=FT("استكشف بحرية: لا شيء هنا يُسجَّل أو يُحتسَب، وتبديل العينة وإزلاق الشاشة مقفولان. عند الخروج يرجع كل شيء كما كان بالضبط.","Explore freely: nothing here is recorded or counted, and switching the sample and sliding the screen are locked. On exit everything returns exactly as it was.");
    if(fpBanX)fpBanX.textContent=FT("إنهاء اللعب الحر","End free play");
  }
}
function fpEnter(){
  var s=sessFP();if(!s||fpOn)return;
  fpSnap=fpSerialize(s);
  fpOn=true;
  document.body.classList.add("fs45-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: اسحب علامة القياس وبدّل الهدف بين القوسين وجرّب المسطرة كما تشاء، فلن يُسجَّل أي موضع ولن يتغيّر جدولك ولا بوابات تقدّمك. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: drag the measuring marker, switch the target between the two brackets and try the ruler as you like; no position will be recorded and your table and progress gates will not change. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  if(s&&fpSnap){try{fpRestoreBench(s.bench,JSON.parse(fpSnap).bench);}catch(e){}}
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs45-fp");
  if(s&&s._slitPaint){try{s._slitPaint();}catch(e){}}
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بعلامتها ومواضعك وجداولك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قياساتك الحقيقية الآن.","You left free play: the bench with its marker, your positions, your tables and your extraction are back exactly as they were before you entered. Record your real readings now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    if(s&&fpSnap){try{fpRestoreBench(s.bench,JSON.parse(fpSnap).bench);}catch(e){}}
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs45-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs45-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs45-main");
  if(main&&!shell.querySelector("#fs45FpBanner")){
    var ban=document.createElement("div");ban.className="fs45-fp-banner";ban.id="fs45FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs45-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs45-fp-tx";
    var bt=document.createElement("b");bt.className="fs45-fp-bt";
    var bd=document.createElement("span");bd.className="fs45-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs45-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs45-rail-tools");
  if(rail&&!rail.querySelector("#fs45FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs45-tool";btn.id="fs45FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs45-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs45-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs45"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#slitRec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا يُسجَّل أي موضع: هذا الوضع للاستكشاف فقط، فلا موضع يدخل جدولك هنا. اخرج من اللعب الحر لتسجيل قياسات حقيقية.","In free play no position is recorded: this mode is for exploration only, so no position enters your table here. Leave free play to record real readings."));
  }else if(t.closest("#slitFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من قياساتك المسجلة فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your recorded readings only. Leave free play first."));
  }else if(t.closest("#slitClearSmp")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("مسح موضعي العينة مقفول في اللعب الحر: جدولك محفوظ كما هو ولا يمسّه الاستكشاف. اخرج من اللعب الحر للتعديل على الجدول.","Clearing the positions of the sample is locked in free play: your table is kept exactly as it is and exploration cannot touch it. Leave free play to edit the table."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs45"))return;
  var svg=document.getElementById("slit2Svg");if(!svg)return;
  if(e.target!==svg&&!(svg.contains&&svg.contains(e.target)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var x=(e.clientX-r.left-(r.width-720*sc)/2)/sc;
  var y=(e.clientY-r.top-(r.height-500*sc)/2)/sc;
  var s=sessFP();
  if(s&&typeof slit2ScrX==="function"&&typeof slit2Smp==="function"){
    var sm=slit2Smp(s.bench),scrX=slit2ScrX(sm.D);
    if(x>=scrX-30&&x<=scrX+30&&y>=144&&y<=256){
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      fpHint(FT("إزلاق الشاشة مقفول في اللعب الحر: تغيير بُعد الشاشة يمسح المواضع المسجلة عند البُعد القديم، فهو تعديل على قياسك لا استكشاف. اخرج من اللعب الحر لتغيير البُعد.","Sliding the screen is locked in free play: changing the screen distance clears the positions recorded at the old distance, so it edits your measurement rather than exploring. Leave free play to change the distance."));
    }
  }
},true);
document.addEventListener("keydown",function(e){
  if(!fpOn||!document.body.classList.contains("fs45"))return;
  var t=e.target;
  if(!t||!t.closest||!t.closest("#slitScene"))return;
  if(e.key!=="ArrowUp"&&e.key!=="ArrowDown"&&e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;
  var s=sessFP();
  if(s&&s.bench&&s.bench.sel==="screen"){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("إزلاق الشاشة مقفول في اللعب الحر: تغيير بُعد الشاشة يمسح المواضع المسجلة عند البُعد القديم، فهو تعديل على قياسك لا استكشاف. اخرج من اللعب الحر لتغيير البُعد.","Sliding the screen is locked in free play: changing the screen distance clears the positions recorded at the old distance, so it edits your measurement rather than exploring. Leave free play to change the distance."));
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
    var prevLangFP45=applyLang;
    applyLang=function(l){var r=prevLangFP45.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
