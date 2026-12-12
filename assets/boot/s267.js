
"use strict";
/* =====================================================================
   Exp 23 ONLY (Lab System V2, seventeenth conversion): FREE PLAY
   (exploration) mode. Additive and confined to experiment 23, like
   the other fs23 blocks: a «لعب حر» / "Free play" button in the
   workspace tools rail toggles an exploration mode over the same
   bench. Entering takes a deep snapshot of the complete bench
   session state (the whole bench object: the set length, the
   clamp state, the swing phase and the drag and clamp geometry,
   plus the session's recorded rows and finished flag; the
   extraction state is a pure function of the recorded rows, so
   it is covered by the same snapshot). While free play is on, a
   persistent banner in the workspace says nothing is recorded
   or counted, the bob still drags to set the length, the clamp
   still releases and re-grips and the stopwatch still runs on
   the learner's own taps (so the whole bench can be explored),
   and every action that could write to the real session is
   intercepted before it can land: the record button (a click is
   stopped in the capture phase and answered with a hint that
   free play does not record), the per-row delete buttons of the
   table, and the finish button. This bench has no samples, so
   there is no sample switching to lock. Because no reading can
   be written, the readings chip, the stage card and the gates
   cannot advance. Leaving free play restores the snapshot into
   the SAME bench object (keys are replaced in place, never the
   object itself, so every closure the bench builder captured
   keeps working) and into the same rows array, resets the kit
   stopwatch, and repaints by remounting the bench through the
   module's own mount and the platform workspace hook, so the
   bench, tables, graph and extraction come back exactly as they
   were. If the workspace shell disappears mid free play (the
   lab is left or another bench is built), the snapshot is
   restored into the still live session state before the mode is
   forgotten, so no exploration residue can survive into the
   recorded session. The bench engine (LAB_FRIC, fricExtract,
   the gates, tolerances and scoring) is not touched, and with
   free play off every listener below returns immediately, so a
   normal session is byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===23&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,rows:s.rows,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#fricHint");if(h)h.textContent=msg;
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
    s.rows.length=0;
    (snap.rows||[]).forEach(function(r){s.rows.push(r);});
    s.finished=!!snap.finished;
    if(s.sw&&s.sw.reset)s.sw.reset();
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
  document.body.classList.add("fs23-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: اسحب القالب وشدّ كما تشاء على أي سطح وبأي كتلة مضافة، فلن تُسجَّل أي قراءة ولن يتغيّر جدولك ولا بوابات تقدّمك. التسجيل والحذف وتبديل السطح أو الكتلة مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: drag the block and pull as you like, on any surface and at any added mass; no reading will be recorded and your table and progress gates will not change. Recording, deleting and switching the surface or the mass are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  fpRestore(s);
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs23-fp");
  if(s){
    /* Repaint through the bench's own mount: the pending tray
       frame is cancelled first so exactly one animation loop
       survives, then the workspace hook rebuilds the shell
       around the remounted bench. */
    try{if(window.__raf)cancelAnimationFrame(window.__raf);}catch(e){}
    try{if(window.ORB_LAB_23&&window.ORB_LAB_23.mount)window.ORB_LAB_23.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
  }
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بسطحها وكتلتها وقراءاتك وجدولك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قراءاتك الحقيقية الآن.","You left free play: the bench with its surface, its mass, your readings, your table and your extraction are back exactly as they were before you entered. Record your real readings now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs23-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs23-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs23-main");
  if(main&&!shell.querySelector("#fs23FpBanner")){
    var ban=document.createElement("div");ban.className="fs23-fp-banner";ban.id="fs23FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs23-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs23-fp-tx";
    var bt=document.createElement("b");bt.className="fs23-fp-bt";
    var bd=document.createElement("span");bd.className="fs23-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs23-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs23-rail-tools");
  if(rail&&!rail.querySelector("#fs23FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs23-tool";btn.id="fs23FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs23-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs23-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs23"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#fricRecord")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا تُسجَّل أي قراءة: هذا الوضع للاستكشاف فقط، فلا قراءة تدخل جدولك هنا. اخرج من اللعب الحر لتسجيل قراءات حقيقية.","In free play no reading is recorded: this mode is for exploration only, so no reading enters your table here. Leave free play to record real readings."));
  }else if(t.closest("#fricFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من قراءاتك المسجلة فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your recorded readings only. Leave free play first."));
  }else if(t.closest("#frPaneT button[data-i]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف الصفوف مقفول في اللعب الحر: جدولك محفوظ كما هو ولا يمسّه الاستكشاف. اخرج من اللعب الحر للتعديل على الجدول.","Deleting rows is locked in free play: your table is kept exactly as it is and exploration cannot touch it. Leave free play to edit the table."));
  }else if(t.closest("#fricSurfs button[data-surf]")||t.closest("#frPaneG button[data-gsurf]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("تبديل السطح مقفول في اللعب الحر: العينات لا تتبدل أثناء الاستكشاف حتى لا تختلط صفوف الأسطح. اخرج من اللعب الحر لتبديل السطح.","Switching the surface is locked in free play: the samples do not switch during exploration, so the rows of the surfaces can never mix. Leave free play to switch the surface."));
  }else if(t.closest("#fricAdded button[data-add]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("تبديل الكتلة المضافة مقفول في اللعب الحر: الكتلة جزء من هوية كل صف. اخرج من اللعب الحر لتبديل الكتلة.","Switching the added mass is locked in free play: the mass is part of the identity of every row. Leave free play to switch the mass."));
  }
},true);
/* The tray tap is a pointerdown on the scene, not a click: in
   free play a tap that lands on the tray zone (and not on the
   block itself, whose drag stays free) is intercepted in the
   capture phase with the same bilingual hint, using the same
   letterbox-aware conversion the bench itself uses. */
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs23"))return;
  var t=e.target;if(!t||!t.closest)return;
  var box=t.closest("#fricScene");if(!box)return;
  var svg=box.querySelector("svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/360,r.height/216),ox=(r.width-360*sc)/2,oy=(r.height-216*sc)/2;
  var px=(e.clientX-r.left-ox)/sc,py=(e.clientY-r.top-oy)/sc;
  var onBlock=px>=44&&px<=144&&py>=44&&py<=140;
  var onTray=px>=8&&px<=352&&py>=104&&py<=184;
  if(onTray&&!onBlock){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("تبديل السطح بالصينية مقفول في اللعب الحر: العينات لا تتبدل أثناء الاستكشاف حتى لا تختلط صفوف الأسطح. اخرج من اللعب الحر لتبديل السطح.","Switching the surface with the tray is locked in free play: the samples do not switch during exploration, so the rows of the surfaces can never mix. Leave free play to switch the surface."));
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
    var prevLangFP23=applyLang;
    applyLang=function(l){var r=prevLangFP23.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
