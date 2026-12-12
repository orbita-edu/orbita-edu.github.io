
"use strict";
/* =====================================================================
   Exp 3 ONLY (Lab System V2, forty-eighth conversion): FREE
   PLAY (exploration) mode. Additive and confined to experiment
   3, like the other fs3 blocks: a free play button in the
   workspace tools rail toggles an exploration mode over the
   same bench. Entering takes a deep snapshot of the complete
   bench session state (the whole bench object: the current
   metal and its fixed sample mass, the power, knob time and
   run state, and the extraction metal, plus the session rows
   of every metal and the finished flag; the table, graph and
   extraction are pure functions of that state, so they are
   covered by the same snapshot). While free play is on, a
   persistent banner in the workspace says nothing is recorded
   or counted, the supply can be switched on and off, the time
   knob turned and the heater run (so the whole scene can be
   explored), and every action that could write to the real
   session is intercepted before it can land: the record
   button, the new run button, the row delete buttons, the
   finish button, the extraction metal chips, and switching
   the metal sample, whether by its tray cell in the scene, its
   rail row, or the keyboard, each stopped in the capture phase
   and answered with a hint that free play does not record.
   Because no row can be recorded, deleted or switched away
   from, the counted chip, the stage card and the gates cannot
   advance. Leaving free play restores the snapshot into the
   SAME bench object and the SAME rows array (keys and rows are
   replaced in place, never the objects themselves, so every
   closure the bench builder captured keeps working) and
   repaints by remounting the bench through the module's own
   mount and the platform workspace hook, then restores the
   snapshot once more over the remount's own furniture defaults
   and repaints, with a final restore two frames later so a
   heating animation still in flight at the exit cannot write
   its end state over the restored bench, so the bench, its
   rows and its extraction come back exactly as they were. If
   the workspace shell disappears mid free play (the lab is
   left or another bench is built), the snapshot is restored
   into the still live session state before the mode is
   forgotten, so no exploration residue can survive into the
   recorded session. The bench engine (the heating model, the
   record gates, tolerances and scoring) is not touched, and
   with free play off every listener below returns immediately,
   so a normal session is byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===3&&s.bench&&s.bench.mat)?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,rows:s.rows,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#cal2Hint");if(h)h.textContent=msg;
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
    if(Array.isArray(s.rows)&&Array.isArray(snap.rows)){
      s.rows.length=0;
      snap.rows.forEach(function(r){s.rows.push(r);});
    }else s.rows=snap.rows;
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
  document.body.classList.add("fs3-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: شغّل مصدر الطاقة وأطفئه بمفتاحه المتأرجح، وأدر قرص الزمن بسحبه أو بوسادتي خطوته، وشغّل السخان وراقب عمود الترمومتر وهو يصعد كما تشاء، فلن يُسجَّل أي صف ولن يتبدل معدنك الحالي ولن يتغيّر جدولك ولا رسمك ولا بوابات تقدّمك. التسجيل والتشغيل الجديد وحذف الصفوف وتبديل المعدن والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: switch the power supply on and off with its rocker, turn the time knob by dragging it or with its step pads, and run the heater and watch the thermometer column climb as you like; no row will be recorded, your current metal will not change, and your table, graph and progress gates will not change. Recording, a new run, deleting rows, switching the metal and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  if(s){
    try{if(window.ORB_LAB_3&&window.ORB_LAB_3.mount)window.ORB_LAB_3.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    fpRestore(s);
    try{if(s._cal2Paint)s._cal2Paint();}catch(e){}
  }
  var finishExit=function(){
    fpRestore(s);
    try{if(s&&s._cal2Paint)s._cal2Paint();}catch(e){}
    try{
      var after=s?fpSerialize(s):null;
      if(before&&after!==before){fpRestore(s);if(s._cal2Paint)s._cal2Paint();}
    }catch(e){}
    fpOn=false;fpSnap=null;
    document.body.classList.remove("fs3-fp");
    fpRender();
    fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بصفوفك ومعدنك وكتلة عينتك واستخراجك كما كانت تمامًا قبل الدخول. سجّل صفوفك الحقيقية الآن.","You left free play: the bench with your rows, your metal, your sample mass and your extraction is back exactly as it was before you entered. Record your real rows now."));
  };
  if(window.requestAnimationFrame){
    requestAnimationFrame(function(){requestAnimationFrame(finishExit);});
  }else finishExit();
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs3-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs3-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs3-main");
  if(main&&!shell.querySelector("#fs3FpBanner")){
    var ban=document.createElement("div");ban.className="fs3-fp-banner";ban.id="fs3FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs3-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs3-fp-tx";
    var bt=document.createElement("b");bt.className="fs3-fp-bt";
    var bd=document.createElement("span");bd.className="fs3-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs3-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs3-rail-tools");
  if(rail&&!rail.querySelector("#fs3FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs3-tool";btn.id="fs3FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs3-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs3-orbi");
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
  if(!fpOn||!document.body.classList.contains("fs3"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#cal2Rec")){
    fpBlock(e,FT("في اللعب الحر لا يُسجَّل أي صف: هذا الوضع للاستكشاف فقط، فلا صف يدخل جدولك هنا. جرّب تشغيل المصدر وإدارة قرص الزمن وتشغيل السخان ومراقبة العمود وهو يصعد، واخرج من اللعب الحر لتسجيل صفوف حقيقية.","In free play no row is recorded: this mode is for exploration only, so no row enters your table here. Try switching the supply on, turning the time knob, running the heater and watching the column climb, and leave free play to record real rows."));
  }else if(t.closest("#cal2Finish")){
    fpBlock(e,FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من صفوفك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your rows only. Leave free play first."));
  }else if(t.closest("#cal2New")){
    fpBlock(e,FT("التشغيل الجديد مقفول في اللعب الحر: صفوف معدنك الحقيقي وكتلة عينته محفوظة كما هي، فلا شيء يُمسح هنا. اخرج من اللعب الحر لبدء تشغيل جديد.","A new run is locked in free play: the rows of your real metal and its sample mass are kept exactly as they are, so nothing is cleared here. Leave free play to start a new run."));
  }else if(t.closest("[data-delcal2]")){
    fpBlock(e,FT("حذف الصفوف مقفول في اللعب الحر: صفوفك المسجلة محفوظة كما هي، فلا صف يُحذف هنا. اخرج من اللعب الحر لحذف صف من جدولك.","Deleting rows is locked in free play: your recorded rows are kept exactly as they are, so no row is deleted here. Leave free play to delete a row from your table."));
  }else if(t.closest("[data-metal3]")||t.closest("[data-xmat2]")){
    fpBlock(e,FT("تبديل المعدن مقفول في اللعب الحر: معدنك الحالي وصفوف كل معدن محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لاختيار معدن آخر.","Switching the metal is locked in free play: your current metal and every metal's rows are kept exactly as they are, and exploration uses the other elements of the scene. Leave free play to choose another metal."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs3"))return;
  var t=e.target;if(!t||!t.closest)return;
  var svg=t.closest("#cal2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width)return;
  var sc=Math.min(r.width/800,r.height/470);
  var ox=(r.width-800*sc)/2,oy=(r.height-470*sc)/2;
  var x=(e.clientX-r.left-ox)/sc,y=(e.clientY-r.top-oy)/sc;
  if(y>=10&&y<=66&&x>=16&&x<=392){
    fpBlock(e,FT("تبديل المعدن مقفول في اللعب الحر: معدنك الحالي وصفوف كل معدن محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لاختيار معدن آخر.","Switching the metal is locked in free play: your current metal and every metal's rows are kept exactly as they are, and exploration uses the other elements of the scene. Leave free play to choose another metal."));
  }
},true);
document.addEventListener("keydown",function(e){
  if(!fpOn||!document.body.classList.contains("fs3"))return;
  var t=e.target;if(!t||!t.closest||!t.closest("#cal2Scene"))return;
  var s=sessFP();if(!s||s.bench.sel!=="M")return;
  if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
    fpBlock(e,FT("تبديل المعدن مقفول في اللعب الحر: معدنك الحالي وصفوف كل معدن محفوظة كما هي. اخرج من اللعب الحر لاختيار معدن آخر.","Switching the metal is locked in free play: your current metal and every metal's rows are kept exactly as they are. Leave free play to choose another metal."));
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
    var prevLangFP3=applyLang;
    applyLang=function(l){var r=prevLangFP3.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
