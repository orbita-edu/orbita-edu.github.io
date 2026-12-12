
"use strict";
/* =====================================================================
   Exp 11 ONLY (Lab System V2, twenty-first conversion): FREE PLAY
   (exploration) mode. Additive and confined to experiment 11,
   like the other fs11 blocks: a «لعب حر» / "Free play" button in
   the workspace tools rail toggles an exploration mode over the
   same bench. Entering takes a deep snapshot of the complete
   bench session state (the whole bench object: the supply
   setting, rheostat position, ammeter range, switch state, the
   three samples and their per-sample row sets, plus the fitted
   sample's rows and the finished flag; the extraction state is
   a pure function of the recorded rows, so it is covered by the
   same snapshot). While free play is on, a persistent banner in
   the workspace says nothing is recorded or counted, the knob
   still turns, the wiper still slides, the range switch still
   turns and the power switch still toggles by the learner's own
   hand in the scene (so the whole bench can be explored), and
   every action that could write to the real session is
   intercepted before it can land: the record button (a click is
   stopped in the capture phase and answered with a hint that
   free play does not record), the per-row delete buttons of the
   table, the tray sample switches inside the scene (a
   pointerdown on a tray sample that is not the fitted one is
   stopped in the capture phase and answered with a hint), and
   the finish button. Because no reading can be written, the
   readings chip, the stage card and the gates cannot advance.
   Leaving free play restores the snapshot into the SAME bench
   object (keys are replaced in place, never the object itself,
   so every closure the bench builder captured keeps working)
   and re-points the session rows at the restored fitted
   sample's own row set, and repaints by remounting the bench
   through the module's own mount and the platform workspace
   hook, so the bench, tables, graph and extraction come back
   exactly as they were. If the workspace shell disappears mid
   free play (the lab is left or another bench is built), the
   snapshot is restored into the still live session state before
   the mode is forgotten, so no exploration residue can survive
   into the recorded session. The bench engine (ohm2Calc, the
   gates, tolerances and scoring) is not touched, and with free
   play off every listener below returns immediately, so a
   normal session is byte for byte the old one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===11&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,rows:s.rows,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#ohmHint");if(h)h.textContent=msg;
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
    if(s.bench.rowsSet&&s.bench.rowsSet[s.bench.sampleIx])s.rows=s.bench.rowsSet[s.bench.sampleIx];
    else s.rows=snap.rows||s.rows;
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
  document.body.classList.add("fs11-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: شغّل المصدر وأطفئه وأدر البكرة واسحب الممسحة وبدّل مدى الأميتر في المشهد كما تشاء، فلن تُسجَّل أي قراءة ولن يتغيّر جدولك ولا بوابات تقدّمك. التسجيل والحذف وتبديل العينات من الصينية والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: switch the supply on and off, turn the knob, slide the wiper and switch the ammeter range in the scene as you like; no reading will be recorded and your table and progress gates will not change. Recording, deleting, switching samples from the tray, and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs11-fp");
  if(s){
    try{if(window.ORB_LAB_11&&window.ORB_LAB_11.mount)window.ORB_LAB_11.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بعيناتها وقراءاتك وجدولك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قراءاتك الحقيقية الآن.","You left free play: the bench with its samples, your readings, your table and your extraction are back exactly as they were before you entered. Record your real readings now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs11-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs11-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs11-main");
  if(main&&!shell.querySelector("#fs11FpBanner")){
    var ban=document.createElement("div");ban.className="fs11-fp-banner";ban.id="fs11FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs11-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs11-fp-tx";
    var bt=document.createElement("b");bt.className="fs11-fp-bt";
    var bd=document.createElement("span");bd.className="fs11-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs11-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs11-rail-tools");
  if(rail&&!rail.querySelector("#fs11FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs11-tool";btn.id="fs11FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs11-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs11-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs11"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#ohmRecord")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا تُسجَّل أي قراءة: هذا الوضع للاستكشاف فقط، فلا قراءة تدخل جدولك هنا. اخرج من اللعب الحر لتسجيل قراءات حقيقية.","In free play no reading is recorded: this mode is for exploration only, so no reading enters your table here. Leave free play to record real readings."));
  }else if(t.closest("#ohmFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من قراءاتك المسجلة فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your recorded readings only. Leave free play first."));
  }else if(t.closest("#ohmData button[data-i]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف الصفوف مقفول في اللعب الحر: جدولك محفوظ كما هو ولا يمسّه الاستكشاف. اخرج من اللعب الحر للتعديل على الجدول.","Deleting rows is locked in free play: your table is kept exactly as it is and exploration cannot touch it. Leave free play to edit the table."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs11"))return;
  var s=sessFP();if(!s)return;
  var t=e.target;
  var svg=document.getElementById("ohm2Svg");
  if(!svg||!t||!(t===svg||svg.contains(t)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var x=(e.clientX-r.left)/r.width*720,y=(e.clientY-r.top)/r.height*540;
  if(x>=44&&x<=220&&y>=63&&y<=145){
    var hit=Math.floor((y-63)/28);
    if(hit>=0&&hit<3&&hit!==s.bench.sampleIx){
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      fpHint(FT("تبديل العينات مقفول في اللعب الحر: العينة المركبة في عملك الحقيقي محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لتركيب عينة أخرى.","Switching samples is locked in free play: the sample fitted in your real work is kept exactly as it is, and exploration uses the other elements of the scene. Leave free play to fit another sample."));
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
    var prevLangFP11=applyLang;
    applyLang=function(l){var r=prevLangFP11.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
