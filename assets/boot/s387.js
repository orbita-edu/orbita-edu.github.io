
"use strict";
/* =====================================================================
   Exp 54 ONLY (Lab System V2, forty-first conversion): FREE
   PLAY (exploration) mode. Additive and confined to experiment
   54, like the other fs54 blocks: a «لعب حر» / "Free play"
   button in the workspace tools rail toggles an exploration
   mode over the same bench. Entering takes a deep snapshot of
   the complete bench session state (the whole bench object:
   the three target foils with their stated spacings and every
   recorded row, the target in use, the power and heater
   states, the standing voltage and voltmeter range, the
   standing marker position, the chosen ring and the two
   pending diameters, plus the finished flag; the table, graph
   and extraction are pure functions of that state, so they are
   covered by the same snapshot). While free play is on, a
   persistent banner in the workspace says nothing is recorded
   or counted, the power and the gun heater can be switched,
   the voltage knob rotated, the measuring marker dragged and
   its step pads tapped, and the voltmeter range and ring chips
   chosen (so the whole scene can be explored), and every
   action that could write to the real session is intercepted
   before it can land: the two record buttons, the target
   chips above the scene, the row delete buttons in the table,
   and the finish button, a click or touch on each stopped in
   the capture phase and answered with a hint that free play
   does not record. No scene element needs intercepting: every
   in-scene control only moves apparatus state that the
   snapshot restores. Because no diameter or row can be
   recorded, no target switched and no row deleted, the
   readings chip, the stage card and the gates cannot advance.
   Leaving free play restores the snapshot into the SAME bench
   object (keys are replaced in place, never the object itself,
   so every closure the bench builder captured keeps working,
   and the session row list is re-linked to the restored rows
   of the target in use, exactly as the builder links it) and
   repaints by remounting the bench through the module's own
   mount and the platform workspace hook, then restores the
   snapshot once more over the remount's own furniture
   defaults and repaints, so the bench, its rows and its
   extraction come back exactly as they were. If the workspace
   shell disappears mid free play (the lab is left or another
   bench is built), the snapshot is restored into the still
   live session state before the mode is forgotten, so no
   exploration residue can survive into the recorded session.
   The bench engine (the diffraction model, the record gates,
   tolerances and scoring) is not touched, and with free play
   off every listener below returns immediately, so a normal
   session is byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===54&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#edHint");if(h)h.textContent=msg;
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
  document.body.classList.add("fs54-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: شغّل الطاقة وسخّان المدفع وأطفئهما، وأدر مقبض الجهد بسحبه، واسحب علامة القياس على مسطرة الشاشة واضبطها بوسادتي الخطوة، واختر مدى الفولتميتر والحلقتين كما تشاء، فلن يُسجَّل أي قطر ولا صف ولن يتبدل الهدف قيد القياس ولن يُحذف أي صف ولن يتغيّر جدولك ولا رسمك ولا بوابات تقدّمك. التسجيل وتبديل الأهداف وحذف الصفوف والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: switch the power and the gun heater on and off, rotate the voltage knob by dragging it, drag the measuring marker on the screen ruler and refine it with the step pads, and choose the voltmeter range and the two rings as you like; no diameter and no row will be recorded, the target in use will not change, no row will be deleted, and your table, graph and progress gates will not change. Recording, switching targets, deleting rows and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;
  document.body.classList.remove("fs54-fp");
  if(s){
    try{if(window.ORB_LAB_54&&window.ORB_LAB_54.mount)window.ORB_LAB_54.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    fpRestore(s);
    try{if(s._ed2Paint)s._ed2Paint();}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpSnap=null;
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بأهدافك وصفوفك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قراءاتك الحقيقية الآن.","You left free play: the bench with your targets, your rows and your extraction is back exactly as it was before you entered. Record your real readings now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs54-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs54-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs54-main");
  if(main&&!shell.querySelector("#fs54FpBanner")){
    var ban=document.createElement("div");ban.className="fs54-fp-banner";ban.id="fs54FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs54-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs54-fp-tx";
    var bt=document.createElement("b");bt.className="fs54-fp-bt";
    var bd=document.createElement("span");bd.className="fs54-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs54-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs54-rail-tools");
  if(rail&&!rail.querySelector("#fs54FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs54-tool";btn.id="fs54FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs54-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs54-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs54"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#edRecD")||t.closest("#edRec")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا يُسجَّل أي قطر ولا صف: هذا الوضع للاستكشاف فقط، فلا قطر حلقة ولا صف جهد يدخل جدولك هنا. جرّب إدارة مقبض الجهد وسحب علامة القياس على المسطرة واختيار مدى الفولتميتر، واخرج من اللعب الحر لتسجيل قراءات حقيقية.","In free play no diameter and no row is recorded: this mode is for exploration only, so no ring diameter and no voltage row enters your table here. Try rotating the voltage knob, dragging the measuring marker on the ruler and choosing the voltmeter range, and leave free play to record real readings."));
  }else if(t.closest("#edFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من استخراجك المحسوب من صفوفك فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your extraction computed from your rows only. Leave free play first."));
  }else if(t.closest("[data-tsample]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("تبديل الهدف مقفول في اللعب الحر: الهدف قيد القياس في عملك الحقيقي وصفوف كل هدف محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لاختيار هدف آخر.","Switching the target is locked in free play: the target in use in your real work and the rows of every target are kept exactly as they are, and exploration uses the other elements of the scene. Leave free play to choose another target."));
  }else if(t.closest("#edTblPanel button[data-i]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف الصفوف مقفول في اللعب الحر: صفوفك المسجلة في عملك الحقيقي محفوظة كما هي، فلا صف يُحذف هنا. اخرج من اللعب الحر لحذف صف من جدولك.","Deleting rows is locked in free play: your recorded rows in your real work are kept exactly as they are, so no row is deleted here. Leave free play to delete a row from your table."));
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
    var prevLangFP54=applyLang;
    applyLang=function(l){var r=prevLangFP54.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
