
"use strict";
/* =====================================================================
   Exp 98 ONLY (Lab System V2, optics expansion): FREE PLAY
   for the Lloyd mirror bench, mirroring the Exp 92 and 94
   blocks: a free play button in the tools rail snapshots
   the bench, lets the student drag the markers and the screen carriage
   and raise the gauge and switch cards with recording, finishing, deleting
   and clearing locked by name, and restores the snapshot
   exactly on exit. The bench engine is not touched.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===98&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#lloyHint");if(h)h.textContent=msg;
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
    if(fpBanD)fpBanD.textContent=FT("استكشف بحرية: لا شيء هنا يُسجَّل أو يُحتسَب، وتبديل البطاقة مقفول. عند الخروج يرجع كل شيء كما كان بالضبط.","Explore freely: nothing here is recorded or counted, and switching the card is locked. On exit everything returns exactly as it was.");
    if(fpBanX)fpBanX.textContent=FT("إنهاء اللعب الحر","End free play");
  }
}
function fpEnter(){
  var s=sessFP();if(!s||fpOn)return;
  fpSnap=fpSerialize(s);
  fpOn=true;
  document.body.classList.add("fs98-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: اسحب العلامتين وعربة الشاشة وفك مقياس الارتفاع وارفعه وأعده وبدّل طاقة الليزر كما تشاء، فلن يُسجَّل أي قياس ولن يتغير جدولك. عند الخروج يرجع كل شيء كما كان بالضبط.",
    "You entered free play: drag the markers, the screen carriage and the height gauge jaw, raise and put away the gauge and switch the laser power as you wish, for no row will be recorded and your table will not change. On leaving, everything returns exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  if(s&&fpSnap){try{fpRestoreBench(s.bench,JSON.parse(fpSnap).bench);}catch(e){}}
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs98-fp");
  if(s&&s._lloyPaint){try{s._lloyPaint();}catch(e){}}
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة ببطاقتها ومواضع شاشتها وفكها وعلاماتها وحكمها وقياساتك وجداولك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قياساتك الحقيقية الآن.",
    "You left free play: the bench returned with its card, screen, jaw and marker positions and verdict, your rows, tables and extraction exactly as they were before you entered. Record your real measurements now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    if(s&&fpSnap){try{fpRestoreBench(s.bench,JSON.parse(fpSnap).bench);}catch(e){}}
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs98-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs98-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs98-main");
  if(main&&!shell.querySelector("#fs98FpBanner")){
    var ban=document.createElement("div");ban.className="fs98-fp-banner";ban.id="fs98FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs98-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs98-fp-tx";
    var bt=document.createElement("b");bt.className="fs98-fp-bt";
    var bd=document.createElement("span");bd.className="fs98-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs98-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs98-rail-tools");
  if(rail&&!rail.querySelector("#fs98FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs98-tool";btn.id="fs98FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs98-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs98-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs98"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#lloyRec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا يُسجَّل أي قياس: هذا الوضع للاستكشاف فقط، فلا قياس يدخل جدولك هنا. اخرج من اللعب الحر لتسجيل قياسات حقيقية.","In free play no run is recorded: this mode is for exploration only, so no run enters your table here. Leave free play to record real readings."));
  }else if(t.closest("#lloyFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من قياساتك المسجلة فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your recorded readings only. Leave free play first."));
  }else if(t.closest("#lloyClearSmp")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("مسح قياسات البطاقة مقفول في اللعب الحر: جدولك محفوظ كما هو ولا يمسّه الاستكشاف. اخرج من اللعب الحر للتعديل على الجدول.","Clearing the rows of the card is locked in free play: your table is preserved as it is and exploration does not touch it. Leave free play to edit the table."));
  }else if(t.closest("button[data-dellloy2]")||t.closest("button[data-dellloy2h]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف القياسات مقفول في اللعب الحر: جدولك محفوظ كما هو ولا يمسّه الاستكشاف. اخرج من اللعب الحر للتعديل على الجدول.","Deleting rows is locked in free play: your table is preserved as it is and exploration does not touch it. Leave free play to edit the table."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs98"))return;
  var svg=document.getElementById("lloy2Svg");if(!svg)return;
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
    var prevLangFP98=applyLang;
    applyLang=function(l){var r=prevLangFP98.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
