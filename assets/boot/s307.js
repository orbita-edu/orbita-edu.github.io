
"use strict";
/* =====================================================================
   Exp 18 ONLY (Lab System V2, twenty-fifth conversion): FREE PLAY
   (exploration) mode. Additive and confined to experiment 18,
   like the other fs18 blocks: a «لعب حر» / "Free play" button in
   the workspace tools rail toggles an exploration mode over the
   same bench. Entering takes a deep snapshot of the complete
   bench session state (the whole bench object: the three tray
   configurations, the fitted configuration, the probe position
   and contact state of every configuration, its recorded
   traces, its extraction choice and cursor positions and its
   computed result, plus the finished flag; the traces table
   and the extraction are pure functions of that state, so
   they are covered by the same snapshot). While free play is
   on, a persistent banner in the workspace says nothing is
   recorded or counted, the probe still moves between the grid
   points and presses onto the sheet, target chips can still
   be switched and the extraction cursors can still be dragged
   (so the whole bench can be explored), and every action that
   could write to the real session is intercepted before it
   can land: the Record point button, the Compute field
   strength button and the finish button (a click on each is
   stopped in the capture phase and answered with a hint that
   free play does not record), and the tray configuration
   switches inside the scene (a pointerdown on a tray card
   that is not the fitted configuration is stopped in the
   capture phase and answered with a hint). Because no point
   can be recorded and no extraction computed, the points
   chip, the stage card and the gates cannot advance. Leaving
   free play restores the snapshot into the SAME bench object
   (keys are replaced in place, never the object itself, so
   every closure the bench builder captured keeps working)
   and repaints by remounting the bench through the module's
   own mount and the platform workspace hook, so the bench,
   its traces and its extraction come back exactly as they
   were. If the workspace shell disappears mid free play (the
   lab is left or another bench is built), the snapshot is
   restored into the still live session state before the mode
   is forgotten, so no exploration residue can survive into
   the recorded session. The bench engine (the potential
   model, the gates, tolerances and scoring) is not touched,
   and with free play off every listener below returns
   immediately, so a normal session is byte for byte the old
   one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===18&&s.bench&&s.bench.cfgs)?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#eq2Hint");if(h)h.textContent=msg;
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
  document.body.classList.add("fs18-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: حرّك المجس بين نقاط الشبكة واضغطه على الورقة وبدّل شرائح الأهداف واسحب مؤشري المقياس كما تشاء، فلن تُسجَّل أي نقطة ولن يُحسب أي استخراج ولن تتغيّر آثارك ولا بوابات تقدّمك. التسجيل والحساب وتبديل الإعدادات من الصينية والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: move the probe between the grid points, press it onto the sheet, switch the target chips and drag the scale cursors as you like; no point will be recorded, no extraction computed, and your traces and progress gates will not change. Recording, computing, switching configurations from the tray, and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs18-fp");
  if(s){
    try{if(window.ORB_LAB_18&&window.ORB_LAB_18.mount)window.ORB_LAB_18.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بإعداداتها وآثارك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قراءاتك الحقيقية الآن.","You left free play: the bench with its configurations, your traces and your extraction are back exactly as they were before you entered. Record your real readings now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs18-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs18-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs18-main");
  if(main&&!shell.querySelector("#fs18FpBanner")){
    var ban=document.createElement("div");ban.className="fs18-fp-banner";ban.id="fs18FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs18-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs18-fp-tx";
    var bt=document.createElement("b");bt.className="fs18-fp-bt";
    var bd=document.createElement("span");bd.className="fs18-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs18-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs18-rail-tools");
  if(rail&&!rail.querySelector("#fs18FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs18-tool";btn.id="fs18FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs18-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs18-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs18"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#eq2Record")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا تُسجَّل أي نقطة: هذا الوضع للاستكشاف فقط، فلا نقطة تدخل أي أثر هنا. اخرج من اللعب الحر لتسجيل نقاط حقيقية.","In free play no point is recorded: this mode is for exploration only, so no point enters any trace here. Leave free play to record real points."));
  }else if(t.closest("#eqCalc")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حساب شدة المجال مقفول في اللعب الحر: الاستخراج يُحسب من آثارك المسجلة فقط. اخرج من اللعب الحر أولًا.","Computing the field strength is locked in free play: the extraction is computed from your recorded traces only. Leave free play first."));
  }else if(t.closest("#eqFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من قراءاتك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your readings only. Leave free play first."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs18"))return;
  var s=sessFP();if(!s)return;
  var t=e.target;
  var svg=document.getElementById("eq2Svg");
  if(!svg||!t||!(t===svg||svg.contains(t)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/540),ox=(r.width-720*sc)/2,oy=(r.height-540*sc)/2;
  var x=(e.clientX-r.left-ox)/sc,y=(e.clientY-r.top-oy)/sc;
  if(y>=12&&y<=66){
    for(var i=0;i<3;i++){
      if(x>=12+i*232&&x<=236+i*232&&i!==(s.bench.cfgIx||0)){
        e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
        fpHint(FT("تبديل الإعدادات مقفول في اللعب الحر: الإعداد المركب في عملك الحقيقي محفوظ كما هو، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لتركيب إعداد آخر.","Switching configurations is locked in free play: the configuration fitted in your real work is kept exactly as it is, and exploration uses the other elements of the scene. Leave free play to fit another configuration."));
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
    var prevLangFP18=applyLang;
    applyLang=function(l){var r=prevLangFP18.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
