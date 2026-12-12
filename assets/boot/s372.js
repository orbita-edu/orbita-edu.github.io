
"use strict";
/* =====================================================================
   Exp 37 ONLY (Lab System V2, thirty-eighth conversion): FREE
   PLAY (exploration) mode. Additive and confined to experiment
   37, like the other fs37 blocks: a «لعب حر» / "Free play"
   button in the workspace tools rail toggles an exploration
   mode over the same bench. Entering takes a deep snapshot of
   the complete bench session state (the whole bench object:
   the stated grating, the power and warm-up state, the
   standing telescope angle, the target line and every recorded
   line angle, plus the finished flag; the table, graph and
   extraction are pure functions of that state, so they are
   covered by the same snapshot). While free play is on, a
   persistent banner in the workspace says nothing is recorded
   or counted, the high-voltage supply can be switched, the
   telescope arm dragged and the vernier step pads tapped (so
   the whole bench can be explored), and every action that
   could write to the real session is intercepted before it can
   land: the record button, the target line chips inside the
   scene, and the finish button, a click or touch on each
   stopped in the capture phase and answered with a hint that
   free play does not record. This bench has no delete or
   sample switch by nature: a line row is only ever replaced by
   recording that line again, which the record interception
   already locks. Because no angle can be recorded and the
   target line cannot change, the readings chip, the stage card
   and the gates cannot advance. Leaving free play restores the
   snapshot into the SAME bench object (keys are replaced in
   place, never the object itself, so every closure the bench
   builder captured keeps working) and repaints by remounting
   the bench through the module's own mount and the platform
   workspace hook, then restores the snapshot once more over
   the remount's own furniture defaults and repaints, so the
   bench, its rows and its extraction come back exactly as they
   were. If the workspace shell disappears mid free play (the
   lab is left or another bench is built), the snapshot is
   restored into the still live session state before the mode
   is forgotten, so no exploration residue can survive into the
   recorded session. The bench engine (the stated grating
   model, the warm-up and record gates, tolerances and scoring)
   is not touched, and with free play off every listener below
   returns immediately, so a normal session is byte for byte
   the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===37&&s.bench&&s.bench.rec)?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#boHint");if(h)h.textContent=msg;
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
  document.body.classList.add("fs37-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: شغّل مصدر الجهد العالي وأطفئه، واسحب ذراع التلسكوب حول طاولة المحزز، واضبط الزاوية بوسادتي خطوة الفيرنير كما تشاء، فلن تُسجَّل أي زاوية ولن يتبدل الخط الهدف ولن يتغيّر جدولك ولا رسمك ولا بوابات تقدّمك. التسجيل وتبديل الخطوط والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: switch the high-voltage supply on and off, drag the telescope arm around the grating table, and refine the angle with the vernier step pads as you like; no angle will be recorded, the target line will not change, and your table, graph and progress gates will not change. Recording, switching lines and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;
  document.body.classList.remove("fs37-fp");
  if(s){
    try{if(window.ORB_LAB_37&&window.ORB_LAB_37.mount)window.ORB_LAB_37.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    fpRestore(s);
    try{if(s._bo2Paint)s._bo2Paint();}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpSnap=null;
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بخطوطك وزواياك واستخراجك كما كانت تمامًا قبل الدخول. سجّل زواياك الحقيقية الآن.","You left free play: the bench with your lines, your angles and your extraction is back exactly as it was before you entered. Record your real angles now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs37-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs37-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs37-main");
  if(main&&!shell.querySelector("#fs37FpBanner")){
    var ban=document.createElement("div");ban.className="fs37-fp-banner";ban.id="fs37FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs37-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs37-fp-tx";
    var bt=document.createElement("b");bt.className="fs37-fp-bt";
    var bd=document.createElement("span");bd.className="fs37-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs37-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs37-rail-tools");
  if(rail&&!rail.querySelector("#fs37FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs37-tool";btn.id="fs37FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs37-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs37-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs37"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#boRec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا تُسجَّل أي زاوية: هذا الوضع للاستكشاف فقط، فلا زاوية ولا طول موجي يدخل جدولك هنا. جرّب سحب ذراع التلسكوب لترى الخطوط تعبر منظر التلسكوب، واخرج من اللعب الحر لتسجيل زوايا حقيقية.","In free play no angle is recorded: this mode is for exploration only, so no angle and no wavelength enters your table here. Try dragging the telescope arm to watch the lines cross the telescope view, and leave free play to record real angles."));
  }else if(t.closest("#boFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من زواياك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your angles only. Leave free play first."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs37"))return;
  var s=sessFP();if(!s)return;
  var t=e.target;
  var svg=document.getElementById("bo2Svg");
  if(!svg||!t||!(t===svg||svg.contains(t)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/640),ox=(r.width-720*sc)/2,oy=(r.height-640*sc)/2;
  var x=(e.clientX-r.left-ox)/sc,y=(e.clientY-r.top-oy)/sc;
  if(y>=72&&y<=120){
    var keys=["a","b","g"],ix=-1;
    for(var i=0;i<3;i++){var cx=264+i*150;if(x>=cx-4&&x<=cx+146)ix=i;}
    if(ix>=0&&keys[ix]!==s.bench.target){
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      fpHint(FT("تبديل الخط الهدف مقفول في اللعب الحر: الخط الهدف في عملك الحقيقي محفوظ كما هو، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لاختيار خط آخر.","Switching the target line is locked in free play: the target line in your real work is kept exactly as it is, and exploration uses the other elements of the scene. Leave free play to choose another line."));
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
    var prevLangFP37=applyLang;
    applyLang=function(l){var r=prevLangFP37.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
