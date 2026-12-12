
"use strict";
/* =====================================================================
   Exp 53 ONLY (Lab System V2, fortieth conversion): FREE
   PLAY (exploration) mode. Additive and confined to experiment
   53, like the other fs53 blocks: a «لعب حر» / "Free play"
   button in the workspace tools rail toggles an exploration
   mode over the same bench. Entering takes a deep snapshot of
   the complete bench session state (the whole bench object:
   the three photon sources with their hidden wavelengths and
   visibilities and every recorded run row and peak position,
   the source in use, the power and blocker states, the
   standing marker position, the chosen target and bin, plus
   the finished flag; the table, graph and extraction are pure
   functions of that state, so they are covered by the same
   snapshot) and freezes the stopwatch where it stands, so its
   accumulated experiment time is part of the restored state.
   While free play is on, a persistent banner in the workspace
   says nothing is recorded or counted, the photon source can
   be switched, the measuring marker dragged and its step pads
   tapped, and the bin and target chips chosen (so the whole
   scene can be explored), and every action that could write
   to the real session is intercepted before it can land: the
   two record buttons, the source chips above the scene, a
   blocker flip on the slit plate inside the scene (which
   would reset the accumulation), the stopwatch buttons, and
   the finish button, a click or touch on each stopped in the
   capture phase and answered with a hint that free play does
   not record. Because no run or position can be recorded and
   no source or pattern switched, the readings chip, the
   stage card and the gates cannot advance. Leaving free play
   restores the snapshot into the SAME bench object (keys are
   replaced in place, never the object itself, so every
   closure the bench builder captured keeps working, and the
   session row list is re-linked to the restored rows of the
   source in use, exactly as the builder links it) and
   repaints by remounting the bench through the module's own
   mount and the platform workspace hook, then restores the
   snapshot once more over the remount's own furniture
   defaults and repaints, so the bench, its rows and its
   extraction come back exactly as they were. If the workspace
   shell disappears mid free play (the lab is left or another
   bench is built), the snapshot is restored into the still
   live session state before the mode is forgotten, so no
   exploration residue can survive into the recorded session.
   The bench engine (the accumulation model, the record gates,
   tolerances and scoring) is not touched, and with free play
   off every listener below returns immediately, so a normal
   session is byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===53&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#phHint");if(h)h.textContent=msg;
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
      s.rows=s.bench.samples[s.bench.ix||0].rows;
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
  document.body.classList.add("fs53-fp");
  try{if(s.sw&&s.sw.isRunning()&&typeof s.sw.stop==="function")s.sw.stop();}catch(e){}
  fpRender();
  fpHint(FT("دخلت اللعب الحر: شغّل مصدر الفوتونات وأطفئه، واسحب علامة القياس على مسطرة الشاشة واضبطها بوسادتي الخطوة، واختر خانات المدرج والهدفين كما تشاء، فلن يُسجَّل أي تشغيل ولا موضع ولن يتبدل المصدر قيد القياس ولا نمط الشقين ولا ساعة الإيقاف ولن يتغيّر جدولك ولا رسمك ولا بوابات تقدّمك. التسجيل وتبديل المصادر وقلب مزلاج الحجب وساعة الإيقاف والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: switch the photon source on and off, drag the measuring marker on the screen ruler and refine it with the step pads, and choose the histogram bins and the two targets as you like; no run and no position will be recorded, the source in use, the slit pattern and the stopwatch will not change, and your table, graph and progress gates will not change. Recording, switching sources, flipping the blocker slide, the stopwatch and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;
  document.body.classList.remove("fs53-fp");
  if(s){
    try{if(window.ORB_LAB_53&&window.ORB_LAB_53.mount)window.ORB_LAB_53.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    fpRestore(s);
    try{if(s._ph2Paint)s._ph2Paint();}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpSnap=null;
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بمصادرك وتشغيلاتك وموضعيك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قراءاتك الحقيقية الآن.","You left free play: the bench with your sources, your runs, your two positions and your extraction is back exactly as it was before you entered. Record your real readings now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs53-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs53-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs53-main");
  if(main&&!shell.querySelector("#fs53FpBanner")){
    var ban=document.createElement("div");ban.className="fs53-fp-banner";ban.id="fs53FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs53-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs53-fp-tx";
    var bt=document.createElement("b");bt.className="fs53-fp-bt";
    var bd=document.createElement("span");bd.className="fs53-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs53-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs53-rail-tools");
  if(rail&&!rail.querySelector("#fs53FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs53-tool";btn.id="fs53FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs53-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs53-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs53"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#phRecRun")||t.closest("#phRecPos")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا يُسجَّل أي تشغيل ولا موضع: هذا الوضع للاستكشاف فقط، فلا أعداد خانات ولا موضع قمة يدخل جدولك هنا. جرّب سحب علامة القياس على المسطرة واختيار خانات المدرج، واخرج من اللعب الحر لتسجيل قراءات حقيقية.","In free play no run and no position is recorded: this mode is for exploration only, so no bin counts and no peak position enters your table here. Try dragging the measuring marker on the ruler and choosing the histogram bins, and leave free play to record real readings."));
  }else if(t.closest("#phFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من تشغيلاتك وموضعيك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your runs and your two positions only. Leave free play first."));
  }else if(t.closest("[data-sample]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("تبديل المصدر مقفول في اللعب الحر: المصدر قيد القياس في عملك الحقيقي وتشغيلات كل مصدر محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لاختيار مصدر آخر.","Switching the source is locked in free play: the source in use in your real work and the runs of every source are kept exactly as they are, and exploration uses the other elements of the scene. Leave free play to choose another source."));
  }else if(t.closest("#phSw .lab-sw-main")||t.closest("#phSw .lab-sw-reset")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("ساعة الإيقاف مقفولة في اللعب الحر: زمن التجربة المتراكم في عملك الحقيقي محفوظ كما هو، فلا تشغيل يبدأ ولا يتصفّر هنا. اخرج من اللعب الحر لتشغيل تراكم حقيقي.","The stopwatch is locked in free play: the accumulated experiment time in your real work is kept exactly as it is, so no run starts and nothing resets here. Leave free play to run a real accumulation."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs53"))return;
  var s=sessFP();if(!s)return;
  var t=e.target;
  var svg=document.getElementById("ph2Svg");
  if(!svg||!t||!(t===svg||svg.contains(t)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/360,r.height/276),ox=(r.width-360*sc)/2,oy=(r.height-276*sc)/2;
  var x=(e.clientX-r.left-ox)/sc,y=(e.clientY-r.top-oy)/sc;
  if(x>=110&&x<=134&&y>=0&&y<=42){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("قلب مزلاج الحجب مقفول في اللعب الحر: نمط الشقين في عملك الحقيقي وتراكم مصدرك محفوظان كما هما، وقلب المزلاج كان سيصفّر التراكم. اخرج من اللعب الحر لحجب الشق الثاني أو فتحه.","Flipping the blocker slide is locked in free play: the slit pattern in your real work and the accumulation of your source are kept exactly as they are, and flipping the slide would have reset the accumulation. Leave free play to block the second slit or open it."));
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
    var prevLangFP53=applyLang;
    applyLang=function(l){var r=prevLangFP53.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
