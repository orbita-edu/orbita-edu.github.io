
"use strict";
/* =====================================================================
   Exp 83 ONLY (Lab System V2, pilot): FREE PLAY (exploration) mode.
   Additive and confined to experiment 83, like the other fs83 blocks:
   a «لعب حر» / "Free play" button in the workspace tools rail toggles
   an exploration mode over the same bench. Entering takes a deep
   snapshot of the complete bench session state (the whole bench
   object: fitted element and sample, every sample's recorded runs
   and tables, the positions of both elements' uprights, the selected
   upright and the panel flag, plus the session's finished flag; the
   extraction state is a pure function of the runs, so it is covered
   by the same snapshot). While free play is on, a persistent banner
   in the workspace says nothing is recorded or counted, the uprights
   still drag freely, and every action that could write to the real
   session is intercepted before it can land: the record button (a
   click is stopped in the capture phase and answered with a hint
   that free play does not record), the table's delete and clear
   controls, the finish button, and element or sample switching
   (the rail's sample rows are inert, and taps on the scene's tray
   and swap panel are stopped at pointerdown by the same hit regions
   the bench itself uses). Because no run can be written, the
   counted-runs chip, the stage card and the gates cannot advance.
   Leaving free play restores the snapshot into the SAME bench object
   (keys are replaced in place, never the object itself, so every
   closure the bench builder captured keeps working) and repaints
   through the bench's own paint path, so the bench, tables, graph
   and extraction come back exactly as they were. If the workspace
   shell disappears mid free play (the lab is left or another bench
   is built), the snapshot is restored into the still live session
   bench before the mode is forgotten, so no exploration residue can
   survive into the recorded session. The bench engine (LAB_FOC,
   buildFocBench, focExtract, the gates, tolerances and scoring) is
   not touched, and with free play off every listener below returns
   immediately, so a normal session is byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===83&&s.bench&&Array.isArray(s.bench.sL))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#focHint");if(h)h.textContent=msg;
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
    if(fpBanD)fpBanD.textContent=FT("استكشف بحرية: لا شيء هنا يُسجَّل أو يُحتسَب، وتبديل العنصر أو العينة مقفول. عند الخروج يرجع كل شيء كما كان بالضبط.","Explore freely: nothing here is recorded or counted, and swapping the element or the sample is locked. On exit everything returns exactly as it was.");
    if(fpBanX)fpBanX.textContent=FT("إنهاء اللعب الحر","End free play");
  }
}
function fpEnter(){
  var s=sessFP();if(!s||fpOn)return;
  fpSnap=fpSerialize(s);
  fpOn=true;
  document.body.classList.add("fs83-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: اسحب القوائم وجرّب كما تشاء، فلن يُسجَّل أي قياس ولن يتغيّر جدولك ولا بوابات تقدّمك. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: drag the uprights and try anything you like; no run will be recorded and your table and progress gates will not change. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  if(s&&fpSnap){try{fpRestoreBench(s.bench,JSON.parse(fpSnap).bench);}catch(e){}}
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs83-fp");
  if(s&&s._focPaint){try{s._focPaint();}catch(e){}}
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بمواضعها وجداولك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قياساتك الحقيقية الآن.","You left free play: the bench with its positions, your tables and your extraction are back exactly as they were before you entered. Record your real runs now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    if(s&&fpSnap){try{fpRestoreBench(s.bench,JSON.parse(fpSnap).bench);}catch(e){}}
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs83-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs83-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs83-main");
  if(main&&!shell.querySelector("#fs83FpBanner")){
    var ban=document.createElement("div");ban.className="fs83-fp-banner";ban.id="fs83FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs83-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs83-fp-tx";
    var bt=document.createElement("b");bt.className="fs83-fp-bt";
    var bd=document.createElement("span");bd.className="fs83-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs83-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs83-rail-tools");
  if(rail&&!rail.querySelector("#fs83FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs83-tool";btn.id="fs83FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs83-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs83-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs83"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#focRec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا يُسجَّل أي قياس: هذا الوضع للاستكشاف فقط، وجدولك وبواباتك لا تتغيّر هنا. اخرج من اللعب الحر لتسجيل قياسات حقيقية.","In free play no run is recorded: this mode is for exploration only, and your table and gates do not change here. Leave free play to record real runs."));
  }else if(t.closest("#focFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من قياساتك المسجلة فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your recorded runs only. Leave free play first."));
  }else if(t.closest("[data-delfoc]")||t.closest("#focClearSmp")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف القياسات مقفول في اللعب الحر: جدولك محفوظ كما هو ولا يمسّه الاستكشاف. اخرج من اللعب الحر للتعديل على الجدول.","Deleting runs is locked in free play: your table is kept exactly as it is and exploration cannot touch it. Leave free play to edit the table."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs83"))return;
  var svg=document.getElementById("foc2Svg");if(!svg)return;
  if(e.target!==svg&&!(svg.contains&&svg.contains(e.target)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var x=(e.clientX-r.left-(r.width-720*sc)/2)/sc;
  var y=(e.clientY-r.top-(r.height-500*sc)/2)/sc;
  if(x>=552&&x<=700&&y>=18&&y<=138){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("تبديل العنصر أو العينة مقفول في اللعب الحر حتى يبقى عملك المسجل آمنًا: المركّب الآن يبقى كما هو طوال الاستكشاف. اخرج من اللعب الحر للتبديل.","Swapping the element or the sample is locked in free play so your recorded work stays safe: what is fitted now stays fitted throughout the exploration. Leave free play to swap."));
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
    var prevLangFP=applyLang;
    applyLang=function(l){var r=prevLangFP.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
