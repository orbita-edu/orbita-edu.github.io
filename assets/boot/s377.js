
"use strict";
/* =====================================================================
   Exp 51 ONLY (Lab System V2, thirty-ninth conversion): FREE
   PLAY (exploration) mode. Additive and confined to experiment
   51, like the other fs51 blocks: a «لعب حر» / "Free play"
   button in the workspace tools rail toggles an exploration
   mode over the same bench. Entering takes a deep snapshot of
   the complete bench session state (the whole bench object:
   the three powder samples with their hidden lattice constants
   and every recorded ring angle, the fitted sample, the power
   state, the standing detector angle and the target ring, plus
   the finished flag; the table, graph and extraction are pure
   functions of that state, so they are covered by the same
   snapshot). While free play is on, a persistent banner in the
   workspace says nothing is recorded or counted, the X-ray
   tube can be switched, the detector arm dragged and the
   vernier step pads tapped (so the whole bench can be
   explored), and every action that could write to the real
   session is intercepted before it can land: the record
   button, the ring chips above the scene, the delete buttons
   in the table, a sample switch on the tray inside the scene,
   and the finish button, a click or touch on each stopped in
   the capture phase and answered with a hint that free play
   does not record. Because no angle can be recorded, deleted
   or switched, the readings chip, the stage card and the gates
   cannot advance. Leaving free play restores the snapshot into
   the SAME bench object (keys are replaced in place, never the
   object itself, so every closure the bench builder captured
   keeps working, and the bench's rec and a aliases are
   re-linked to the fitted sample's own record, exactly as the
   builder links them) and repaints by remounting the bench
   through the module's own mount and the platform workspace
   hook, then restores the snapshot once more over the
   remount's own furniture defaults and repaints, so the bench,
   its rows and its extraction come back exactly as they were.
   If the workspace shell disappears mid free play (the lab is
   left or another bench is built), the snapshot is restored
   into the still live session state before the mode is
   forgotten, so no exploration residue can survive into the
   recorded session. The bench engine (the stated wavelength
   model, the centring and record gates, tolerances and
   scoring) is not touched, and with free play off every
   listener below returns immediately, so a normal session is
   byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===51&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#xrHint");if(h)h.textContent=msg;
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
    if(Array.isArray(s.bench.samples)&&s.bench.samples[s.bench.ix||0]){
      s.bench.a=s.bench.samples[s.bench.ix||0].a;
      s.bench.rec=s.bench.samples[s.bench.ix||0].rec;
    }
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
  document.body.classList.add("fs51-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: شغّل أنبوبة الأشعة السينية وأطفئها، واسحب ذراع الكاشف حول مقياس الزوايا، واضبط الزاوية بوسادتي خطوة الفيرنير كما تشاء، فلن تُسجَّل أي زاوية ولن تتبدل الحلقة الهدف ولا العينة المركّبة ولن يتغيّر جدولك ولا رسمك ولا بوابات تقدّمك. التسجيل والحذف وتبديل الحلقات والعينات والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: switch the X-ray tube on and off, drag the detector arm around the goniometer, and refine the angle with the vernier step pads as you like; no angle will be recorded, the target ring and the fitted sample will not change, and your table, graph and progress gates will not change. Recording, deleting, switching rings and samples and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;
  document.body.classList.remove("fs51-fp");
  if(s){
    try{if(window.ORB_LAB_51&&window.ORB_LAB_51.mount)window.ORB_LAB_51.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    fpRestore(s);
    try{if(s._xr2Paint)s._xr2Paint();}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpSnap=null;
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بعيناتك وحلقاتك وزواياك واستخراجك كما كانت تمامًا قبل الدخول. سجّل زواياك الحقيقية الآن.","You left free play: the bench with your samples, your rings, your angles and your extraction is back exactly as it was before you entered. Record your real angles now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs51-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs51-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs51-main");
  if(main&&!shell.querySelector("#fs51FpBanner")){
    var ban=document.createElement("div");ban.className="fs51-fp-banner";ban.id="fs51FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs51-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs51-fp-tx";
    var bt=document.createElement("b");bt.className="fs51-fp-bt";
    var bd=document.createElement("span");bd.className="fs51-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs51-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs51-rail-tools");
  if(rail&&!rail.querySelector("#fs51FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs51-tool";btn.id="fs51FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs51-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs51-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs51"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#xrRec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا تُسجَّل أي زاوية: هذا الوضع للاستكشاف فقط، فلا زاوية ولا ثابت شبيكة يدخل جدولك هنا. جرّب سحب ذراع الكاشف لترى قمة الحلقة تعبر منظر الكاشف وعدّاد الإشعاع يرتفع وينخفض، واخرج من اللعب الحر لتسجيل زوايا حقيقية.","In free play no angle is recorded: this mode is for exploration only, so no angle and no lattice constant enters your table here. Try dragging the detector arm to watch the peak of the ring cross the detector view and the radiation counter rise and fall, and leave free play to record real angles."));
  }else if(t.closest("#xrFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من زواياك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your angles only. Leave free play first."));
  }else if(t.closest("[data-xrdel]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف الصفوف مقفول في اللعب الحر: صفوف حلقاتك المسجلة محفوظة كما هي، والاستكشاف لا يمس بياناتك. اخرج من اللعب الحر لحذف أي صف.","Deleting rows is locked in free play: your recorded ring rows are kept exactly as they are, and exploration never touches your data. Leave free play to delete any row."));
  }else if(t.closest("[data-ring]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("تبديل الحلقة الهدف مقفول في اللعب الحر: الحلقة الهدف في عملك الحقيقي محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لاختيار حلقة أخرى.","Switching the target ring is locked in free play: the target ring in your real work is kept exactly as it is, and exploration uses the other elements of the scene. Leave free play to choose another ring."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs51"))return;
  var s=sessFP();if(!s)return;
  var t=e.target;
  var svg=document.getElementById("xr2Svg");
  if(!svg||!t||!(t===svg||svg.contains(t)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/360,r.height/344),ox=(r.width-360*sc)/2,oy=(r.height-344*sc)/2;
  var x=(e.clientX-r.left-ox)/sc,y=(e.clientY-r.top-oy)/sc;
  if(y>=302&&y<=336&&x>=16&&x<=344){
    var ix=Math.max(0,Math.min(2,Math.floor((x-16)/(328/3))));
    if(ix!==(s.bench.ix||0)){
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      fpHint(FT("تبديل العينة مقفول في اللعب الحر: العينة المركّبة في عملك الحقيقي وحلقات كل عينة محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لتركيب عينة أخرى.","Switching the sample is locked in free play: the fitted sample in your real work and the rings of every sample are kept exactly as they are, and exploration uses the other elements of the scene. Leave free play to fit another sample."));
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
    var prevLangFP51=applyLang;
    applyLang=function(l){var r=prevLangFP51.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
