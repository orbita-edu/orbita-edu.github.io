
"use strict";
/* =====================================================================
   Exp 2 ONLY (Lab System V2, forty-seventh conversion): FREE
   PLAY (exploration) mode. Additive and confined to experiment
   2, like the other fs2 blocks: a free play button in the
   workspace tools rail toggles an exploration mode over the
   same bench. Entering takes a deep snapshot of the complete
   bench session state (the whole bench object: the stated Ta
   and T0, the current vessel, the rows and clock of every
   vessel, the thermometer immersion and the stopwatch state,
   plus the finished flag; the table, graph and extraction are
   pure functions of that state, so they are covered by the
   same snapshot). While free play is on, a persistent banner
   in the workspace says nothing is recorded or counted, the
   thermometer can be lowered and lifted and the drawn
   stopwatch started, paused and reset (so the whole scene can
   be explored), and every action that could write to the real
   session is intercepted before it can land: the record
   button, the new run button, the row delete buttons, the
   finish button, and switching the vessel sample, whether by
   its shelf cell in the scene, its rail row, or the keyboard,
   each stopped in the capture phase and answered with a hint
   that free play does not record. Because no row can be
   recorded, deleted or switched away from, the counted chip,
   the stage card and the gates cannot advance. Leaving free
   play restores the snapshot into the SAME bench object (keys
   are replaced in place, never the object itself, so every
   closure the bench builder captured keeps working), rebinds
   the session rows to the restored vessel, and repaints by
   remounting the bench through the module's own mount and the
   platform workspace hook, then restores the snapshot once
   more over the remount's own furniture defaults and repaints,
   so the bench, its rows and its extraction come back exactly
   as they were. If the workspace shell disappears mid free
   play (the lab is left or another bench is built), the
   snapshot is restored into the still live session state
   before the mode is forgotten, so no exploration residue can
   survive into the recorded session. The bench engine (the
   cooling model, the record gates, tolerances and scoring) is
   not touched, and with free play off every listener below
   returns immediately, so a normal session is byte for byte
   the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===2&&s.bench&&s.bench.rowsBy)?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#cl2Hint");if(h)h.textContent=msg;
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
    s.rows=s.bench.rowsBy[s.bench.vessel];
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
  document.body.classList.add("fs2-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: أنزل الترمومتر وارفعه بلمسه، وشغّل ساعة الإيقاف المرسومة وأوقفها وصفّرها كما تشاء وراقب عمود الترمومتر وهو ينخفض، فلن يُسجَّل أي صف ولن يتبدل وعاؤك الحالي ولن يتغيّر جدولك ولا رسمك ولا بوابات تقدّمك. التسجيل والتشغيل الجديد وحذف الصفوف وتبديل الوعاء والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: lower and lift the thermometer by tapping it, and start, pause and reset the drawn stopwatch as you like and watch the thermometer column fall; no row will be recorded, your current vessel will not change, and your table, graph and progress gates will not change. Recording, a new run, deleting rows, switching the vessel and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;
  document.body.classList.remove("fs2-fp");
  if(s){
    try{if(window.ORB_LAB_2&&window.ORB_LAB_2.mount)window.ORB_LAB_2.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    fpRestore(s);
    try{if(s._cl2Paint)s._cl2Paint();}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){fpRestore(s);if(s._cl2Paint)s._cl2Paint();}
    }catch(e){}
  }
  fpSnap=null;
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بصفوفك ووعائك وساعتك واستخراجك كما كانت تمامًا قبل الدخول. سجّل صفوفك الحقيقية الآن.","You left free play: the bench with your rows, your vessel, your watch and your extraction is back exactly as it was before you entered. Record your real rows now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs2-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs2-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs2-main");
  if(main&&!shell.querySelector("#fs2FpBanner")){
    var ban=document.createElement("div");ban.className="fs2-fp-banner";ban.id="fs2FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs2-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs2-fp-tx";
    var bt=document.createElement("b");bt.className="fs2-fp-bt";
    var bd=document.createElement("span");bd.className="fs2-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs2-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs2-rail-tools");
  if(rail&&!rail.querySelector("#fs2FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs2-tool";btn.id="fs2FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs2-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs2-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
function fpBlock(e,msg){
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  fpHint(msg);
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs2"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#cl2Rec")){
    fpBlock(e,FT("في اللعب الحر لا يُسجَّل أي صف: هذا الوضع للاستكشاف فقط، فلا صف يدخل جدولك هنا. جرّب إنزال الترمومتر وتشغيل الساعة ومراقبة العمود وهو ينخفض، واخرج من اللعب الحر لتسجيل صفوف حقيقية.","In free play no row is recorded: this mode is for exploration only, so no row enters your table here. Try lowering the thermometer, running the watch and watching the column fall, and leave free play to record real rows."));
  }else if(t.closest("#cl2Finish")){
    fpBlock(e,FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من صفوفك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your rows only. Leave free play first."));
  }else if(t.closest("#cl2New")){
    fpBlock(e,FT("التشغيل الجديد مقفول في اللعب الحر: صفوف وعائك الحقيقي وساعته محفوظة كما هي، فلا شيء يُمسح هنا. اخرج من اللعب الحر لبدء تشغيل جديد.","A new run is locked in free play: the rows and clock of your real vessel are kept exactly as they are, so nothing is cleared here. Leave free play to start a new run."));
  }else if(t.closest("[data-delcl2]")){
    fpBlock(e,FT("حذف الصفوف مقفول في اللعب الحر: صفوفك المسجلة محفوظة كما هي، فلا صف يُحذف هنا. اخرج من اللعب الحر لحذف صف من جدولك.","Deleting rows is locked in free play: your recorded rows are kept exactly as they are, so no row is deleted here. Leave free play to delete a row from your table."));
  }else if(t.closest("[data-vessel2]")){
    fpBlock(e,FT("تبديل الوعاء مقفول في اللعب الحر: وعاؤك الحالي وصفوف كل وعاء محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لاختيار وعاء آخر.","Switching the vessel is locked in free play: your current vessel and every vessel's rows are kept exactly as they are, and exploration uses the other elements of the scene. Leave free play to choose another vessel."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs2"))return;
  var t=e.target;if(!t||!t.closest)return;
  var svg=t.closest("#cl2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width)return;
  var sc=Math.min(r.width/720,r.height/470);
  var ox=(r.width-720*sc)/2,oy=(r.height-470*sc)/2;
  var x=(e.clientX-r.left-ox)/sc,y=(e.clientY-r.top-oy)/sc;
  if(y>=372&&y<=436&&x>=16&&x<=688){
    fpBlock(e,FT("تبديل الوعاء مقفول في اللعب الحر: وعاؤك الحالي وصفوف كل وعاء محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لاختيار وعاء آخر.","Switching the vessel is locked in free play: your current vessel and every vessel's rows are kept exactly as they are, and exploration uses the other elements of the scene. Leave free play to choose another vessel."));
  }
},true);
document.addEventListener("keydown",function(e){
  if(!fpOn||!document.body.classList.contains("fs2"))return;
  var t=e.target;if(!t||!t.closest||!t.closest("#cl2Scene"))return;
  var s=sessFP();if(!s||s.bench.sel!=="V")return;
  if(e.key==="ArrowRight"||e.key==="ArrowLeft"||e.key==="Enter"||e.key===" "){
    fpBlock(e,FT("تبديل الوعاء مقفول في اللعب الحر: وعاؤك الحالي وصفوف كل وعاء محفوظة كما هي. اخرج من اللعب الحر لاختيار وعاء آخر.","Switching the vessel is locked in free play: your current vessel and every vessel's rows are kept exactly as they are. Leave free play to choose another vessel."));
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
    var prevLangFP2=applyLang;
    applyLang=function(l){var r=prevLangFP2.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
