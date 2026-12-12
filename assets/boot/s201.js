
"use strict";
/* =====================================================================
   Exp 86 ONLY (Lab System V2, fourth conversion): FREE PLAY
   (exploration) mode. Additive and confined to experiment 86, like
   the other fs86 blocks: a «لعب حر» / "Free play" button in the
   workspace tools rail toggles an exploration mode over the same
   bench. Entering takes a deep snapshot of the complete bench
   session state (the whole bench object: the fitted sample, every
   sample's bottom reading, poured depth, carriage position, standing
   surface reading and recorded runs, the selected part and the panel
   flag, plus the session's finished flag; the extraction state is a
   pure function of the readings, so it is covered by the same
   snapshot). While free play is on, a persistent banner in the
   workspace says nothing is recorded or counted, the carriage and
   the liquid surface still drag freely, and every action that could
   write to the real session is intercepted before it can land: the
   record button (a click is stopped in the capture phase and answered
   with a hint that free play does not record), the surface refocus
   button, the table's delete and clear controls, the finish button,
   and sample switching (the rail's sample rows are inert, and taps
   on the scene's samples tray are stopped at pointerdown by the same
   hit region the bench itself uses). Because no reading can be
   written, the counted-runs chip, the stage card and the gates cannot
   advance. Leaving free play restores the snapshot into the SAME
   bench object (keys are replaced in place, never the object itself,
   so every closure the bench builder captured keeps working) and
   repaints through the bench's own paint path, so the bench, tables,
   graph and extraction come back exactly as they were. If the
   workspace shell disappears mid free play (the lab is left or
   another bench is built), the snapshot is restored into the still
   live session bench before the mode is forgotten, so no exploration
   residue can survive into the recorded session. The bench engine
   (LAB_RIDX, buildRidxBench, ridxState, ridxExtract, the gates,
   tolerances and scoring) is not touched, and with free play off
   every listener below returns immediately, so a normal session is
   byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===86&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#ridxHint");if(h)h.textContent=msg;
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
    if(fpBanD)fpBanD.textContent=FT("استكشف بحرية: لا شيء هنا يُسجَّل أو يُحتسَب، وتبديل العينة مقفول. عند الخروج يرجع كل شيء كما كان بالضبط.","Explore freely: nothing here is recorded or counted, and swapping the sample is locked. On exit everything returns exactly as it was.");
    if(fpBanX)fpBanX.textContent=FT("إنهاء اللعب الحر","End free play");
  }
}
function fpEnter(){
  var s=sessFP();if(!s||fpOn)return;
  fpSnap=fpSerialize(s);
  fpOn=true;
  document.body.classList.add("fs86-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: اسحب العربة واسكب السائل وجرّب كما تشاء، فلن يُسجَّل أي قياس ولن يتغيّر جدولك ولا بوابات تقدّمك. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: drag the carriage, pour the liquid and try anything you like; no reading will be recorded and your table and progress gates will not change. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  if(s&&fpSnap){try{fpRestoreBench(s.bench,JSON.parse(fpSnap).bench);}catch(e){}}
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs86-fp");
  if(s&&s._ridxPaint){try{s._ridxPaint();}catch(e){}}
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بمواضعها وجداولك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قياساتك الحقيقية الآن.","You left free play: the bench with its positions, your tables and your extraction are back exactly as they were before you entered. Record your real readings now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    if(s&&fpSnap){try{fpRestoreBench(s.bench,JSON.parse(fpSnap).bench);}catch(e){}}
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs86-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs86-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs86-main");
  if(main&&!shell.querySelector("#fs86FpBanner")){
    var ban=document.createElement("div");ban.className="fs86-fp-banner";ban.id="fs86FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs86-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs86-fp-tx";
    var bt=document.createElement("b");bt.className="fs86-fp-bt";
    var bd=document.createElement("span");bd.className="fs86-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs86-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs86-rail-tools");
  if(rail&&!rail.querySelector("#fs86FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs86-tool";btn.id="fs86FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs86-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs86-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs86"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#ridxRec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا يُسجَّل أي قياس: هذا الوضع للاستكشاف فقط، وجدولك وبواباتك لا تتغيّر هنا. اخرج من اللعب الحر لتسجيل قياسات حقيقية.","In free play no reading is recorded: this mode is for exploration only, and your table and gates do not change here. Leave free play to record real readings."));
  }else if(t.closest("#ridxFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من قياساتك المسجلة فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your recorded readings only. Leave free play first."));
  }else if(t.closest("[data-delridx]")||t.closest("#ridxClearSmp")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف القياسات مقفول في اللعب الحر: جدولك محفوظ كما هو ولا يمسّه الاستكشاف. اخرج من اللعب الحر للتعديل على الجدول.","Deleting readings is locked in free play: your table is kept exactly as it is and exploration cannot touch it. Leave free play to edit the table."));
  }else if(t.closest("#ridxRefocusS")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("إعادة تركيز قراءة السطح مقفولة في اللعب الحر حتى تبقى قراءتك المسجلة كما هي: اخرج من اللعب الحر لإعادة تسجيلها.","Refocusing the surface reading is locked in free play so your recorded reading stays as it is: leave free play to record it afresh."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs86"))return;
  var svg=document.getElementById("ridx2Svg");if(!svg)return;
  if(e.target!==svg&&!(svg.contains&&svg.contains(e.target)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var x=(e.clientX-r.left-(r.width-720*sc)/2)/sc;
  var y=(e.clientY-r.top-(r.height-500*sc)/2)/sc;
  if(x>=20&&x<=328&&y>=44&&y<=136){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("تبديل العينة مقفول في اللعب الحر حتى يبقى عملك المسجل آمنًا: العينة المركّبة الآن تبقى كما هي طوال الاستكشاف. اخرج من اللعب الحر للتبديل.","Swapping the sample is locked in free play so your recorded work stays safe: the sample fitted now stays as it is throughout the exploration. Leave free play to swap."));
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
    var prevLangFP86=applyLang;
    applyLang=function(l){var r=prevLangFP86.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
