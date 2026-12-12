
"use strict";
/* =====================================================================
   Exp 20 ONLY (Magnetism Batch 1): FREE PLAY for the Exp 20
   bench, mirroring the optics blocks: a free play button
   in the tools rail snapshots the bench, lets the student
   explore with recording, finishing, deleting and clearing
   locked by name, and restores the snapshot exactly on
   exit. The bench engine is not touched.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===20&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#mt3Hint");if(h)h.textContent=msg;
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
    if(fpBanD)fpBanD.textContent=FT("استكشف بحرية: لا شيء هنا يُسجَّل أو يُحتسَب، وتبديل المحرك مقفول. عند الخروج يرجع كل شيء كما كان بالضبط.","Explore freely: nothing here is recorded or counted, and switching the motor is locked. On exit everything returns exactly as it was.");
    if(fpBanX)fpBanX.textContent=FT("إنهاء اللعب الحر","End free play");
  }
}
function fpEnter(){
  var s=sessFP();if(!s||fpOn)return;
  fpSnap=fpSerialize(s);
  fpOn=true;
  document.body.classList.add("fs20-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: شغّل المصدر وبدّل الجهد والاتجاه وراقب دوران المحرك وسرعته وعتبة تعثّره، فلن يُسجَّل أي صف ولن يتغير جدولك. عند الخروج يرجع كل شيء كما كان بالضبط.",
    "You entered free play: switch the supply, change the voltage and direction and watch the motor rotation, its speed and its stall threshold, for no row will be recorded and your table will not change. On leaving, everything returns exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  if(s&&fpSnap){try{fpRestoreBench(s.bench,JSON.parse(fpSnap).bench);}catch(e){}}
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs20-fp");
  if(s&&s._mt3Paint){try{s._mt3Paint();}catch(e){}}
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بمحركها وجهدها واتجاهها وصفوفك وجدولك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قياساتك الحقيقية الآن.",
    "You left free play: the bench returned with its motor, voltage and direction, your rows, table and extraction exactly as they were before you entered. Record your real measurements now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    if(s&&fpSnap){try{fpRestoreBench(s.bench,JSON.parse(fpSnap).bench);}catch(e){}}
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs20-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs20-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs20-main");
  if(main&&!shell.querySelector("#fs20FpBanner")){
    var ban=document.createElement("div");ban.className="fs20-fp-banner";ban.id="fs20FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs20-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs20-fp-tx";
    var bt=document.createElement("b");bt.className="fs20-fp-bt";
    var bd=document.createElement("span");bd.className="fs20-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs20-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs20-rail-tools");
  if(rail&&!rail.querySelector("#fs20FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs20-tool";btn.id="fs20FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs20-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs20-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs20"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#mt3Rec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا يُسجَّل أي قياس: هذا الوضع للاستكشاف فقط، فلا قياس يدخل جدولك هنا. اخرج من اللعب الحر لتسجيل قياسات حقيقية.","In free play no run is recorded: this mode is for exploration only, so no run enters your table here. Leave free play to record real readings."));
  }else if(t.closest("#mt3Finish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من قياساتك المسجلة فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your recorded readings only. Leave free play first."));
  }else if(t.closest("#mt3ClearSmp")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("مسح صفوف هذا المحرك مقفول في اللعب الحر: جدولك محفوظ كما هو ولا يمسّه الاستكشاف. اخرج من اللعب الحر للتعديل على الجدول.","Clearing the rows of this motor is locked in free play: your table is preserved as it is and exploration does not touch it. Leave free play to edit the table."));
  }else if(t.closest("button[data-delmt3]")||t.closest("button[data-delmt3h]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف القياسات مقفول في اللعب الحر: جدولك محفوظ كما هو ولا يمسّه الاستكشاف. اخرج من اللعب الحر للتعديل على الجدول.","Deleting rows is locked in free play: your table is preserved as it is and exploration does not touch it. Leave free play to edit the table."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs20"))return;
  var svg=document.getElementById("mt3Svg");if(!svg)return;
  if(e.target!==svg&&!(svg.contains&&svg.contains(e.target)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var x=(e.clientX-r.left-(r.width-720*sc)/2)/sc;
  var y=(e.clientY-r.top-(r.height-500*sc)/2)/sc;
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
    var prevLangFP20=applyLang;
    applyLang=function(l){var r=prevLangFP20.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
