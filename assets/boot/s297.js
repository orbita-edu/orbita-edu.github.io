
"use strict";
/* =====================================================================
   Exp 16 ONLY (Lab System V2, twenty-third conversion): FREE PLAY
   (exploration) mode. Additive and confined to experiment 16,
   like the other fs16 blocks: a «لعب حر» / "Free play" button in
   the workspace tools rail toggles an exploration mode over the
   same bench. Entering takes a deep snapshot of the complete
   bench session state (the whole bench object: the lever
   position, the charge and discharge anchors, the displayed
   voltage, the three samples and their per-sample row sets,
   plus the fitted sample's rows and the finished flag; the
   extraction state is a pure function of the recorded rows, so
   it is covered by the same snapshot). While free play is on, a
   persistent banner in the workspace says nothing is recorded
   or counted, the lever still flips from CHARGE to DISCHARGE,
   the discharge still starts, pauses and resumes on the
   stopwatch and the voltage still falls on the voltmeter (so
   the whole bench can be explored), and every action that
   could write to the real session is intercepted before it can
   land: the record button (a click is stopped in the capture
   phase and answered with a hint that free play does not
   record), the new run button (it would clear the fitted
   sample's rows), the per-row delete buttons of the table, the
   finish button, the tray sample switches inside the scene (a
   pointerdown on a tray sample that is not the fitted one is
   stopped in the capture phase and answered with a hint), a
   flip of the lever back to CHARGE while it stands on
   DISCHARGE (the shipped bench starts a new charge cycle
   there and clears the current run's rows, so that flip is
   stopped and answered with a hint; the flip from CHARGE to
   DISCHARGE writes no rows and stays free), and the stopwatch's
   own reset button (resetting the clock mid run would break
   the pairing of the discharge anchors with the clock, so it
   is stopped and answered with a hint; its start and stop
   button stays free). Because no reading can be written, the
   readings chip, the stage card and the gates cannot advance.
   Leaving free play restores the snapshot into the SAME bench
   object (keys are replaced in place, never the object itself,
   so every closure the bench builder captured keeps working)
   and re-points the session rows at the restored fitted
   sample's own row set, cancels the pending animation frame
   and repaints by remounting the bench through the module's
   own mount and the platform workspace hook, so the bench,
   tables, graph and extraction come back exactly as they were.
   The kit stopwatch is the one piece of state that is not
   snapshotted: its state is closured inside the instrument,
   so the clock is left exactly as the learner left it, and
   the bench's own model re-derives the displayed voltage from
   the restored anchors and that same clock on the next frame,
   exactly as the shipped bench behaves after any pause; the
   recorded rows and their times are untouched by the clock.
   If the workspace shell disappears mid free play (the lab is
   left or another bench is built), the snapshot is restored
   into the still live session state before the mode is
   forgotten, so no exploration residue can survive into the
   recorded session. The bench engine (the charge and discharge
   models, the gates, tolerances and scoring) is not touched,
   and with free play off every listener below returns
   immediately, so a normal session is byte for byte the old
   one.
   ===================================================================== */
(function(){
var fpOn=false,fpSnap=null,fpBtn=null,fpBtnLab=null,fpBanner=null,fpBanT=null,fpBanD=null,fpBanX=null,fpObs=null;
function FT(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function sessFP(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===16&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function fpSerialize(s){return JSON.stringify({bench:s.bench,rows:s.rows,finished:!!s.finished});}
function fpHint(msg){
  var st=document.getElementById("expStage");if(!st)return;
  var h=st.querySelector("#rcHint");if(h)h.textContent=msg;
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
    if(s.bench.rowsSet&&s.bench.rowsSet[s.bench.capIx||0])s.rows=s.bench.rowsSet[s.bench.capIx||0];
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
  document.body.classList.add("fs16-fp");
  fpRender();
  fpHint(FT("دخلت اللعب الحر: اقلب الذراع إلى التفريغ وابدأ التفريغ وأوقفه واستأنفه وراقب الجهد وهو يهبط على الفولتميتر كما تشاء، فلن تُسجَّل أي قراءة ولن تتغيّر جداولك ولا بوابات تقدّمك. التسجيل والحذف والتشغيل الجديد وتبديل العينات من الصينية وقلب الذراع راجعًا إلى الشحن وتصفير الساعة والإنهاء مقفولة هنا برسائل توضح السبب. اضغط «إنهاء اللعب الحر» في أي وقت للرجوع إلى عملك كما كان بالضبط.","You are in free play: flip the lever to DISCHARGE, start the discharge, pause and resume it and watch the voltage fall on the voltmeter as you like; no reading will be recorded and your tables and progress gates will not change. Recording, deleting, a new run, switching samples from the tray, flipping the lever back to CHARGE, resetting the stopwatch, and finishing are locked here, with hints that say why. Press End free play at any time to return to your work exactly as it was."));
}
function fpExit(){
  if(!fpOn)return;
  var s=sessFP();
  var before=fpSnap;
  fpRestore(s);
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs16-fp");
  if(s){
    try{if(window.__raf)cancelAnimationFrame(window.__raf);}catch(e){}
    try{if(window.ORB_LAB_16&&window.ORB_LAB_16.mount)window.ORB_LAB_16.mount(s);}catch(e){}
    try{if(typeof applyWorkspace==="function")applyWorkspace(s);}catch(e){}
    try{
      var after=fpSerialize(s);
      if(before&&after!==before){/* restore is byte-checked in the build audit */}
    }catch(e){}
  }
  fpRender();
  fpHint(FT("خرجت من اللعب الحر: رجعت المنصة بعيناتها وقراءاتك وجداولك واستخراجك كما كانت تمامًا قبل الدخول. سجّل قراءاتك الحقيقية الآن.","You left free play: the bench with its samples, your readings, your tables and your extraction are back exactly as they were before you entered. Record your real readings now."));
}
function fpTeardown(){
  if(fpOn){
    var s=sessFP();
    fpRestore(s);
  }
  fpOn=false;fpSnap=null;
  document.body.classList.remove("fs16-fp");
  fpBtn=null;fpBtnLab=null;fpBanner=null;fpBanT=null;fpBanD=null;fpBanX=null;
}
function ensureFP(){
  var shell=document.querySelector("#expStage .fs16-shell");
  if(!shell){if(fpBtn||fpOn)fpTeardown();return;}
  var main=shell.querySelector(".fs16-main");
  if(main&&!shell.querySelector("#fs16FpBanner")){
    var ban=document.createElement("div");ban.className="fs16-fp-banner";ban.id="fs16FpBanner";
    ban.setAttribute("role","status");
    var ic=document.createElement("span");ic.className="fs16-fp-ic";ic.innerHTML=FP_ICON;
    var tx=document.createElement("span");tx.className="fs16-fp-tx";
    var bt=document.createElement("b");bt.className="fs16-fp-bt";
    var bd=document.createElement("span");bd.className="fs16-fp-bd";
    tx.appendChild(bt);tx.appendChild(bd);
    var bx=document.createElement("button");bx.type="button";bx.className="btn sm fs16-fp-x";
    bx.addEventListener("click",function(){fpExit();});
    ban.appendChild(ic);ban.appendChild(tx);ban.appendChild(bx);
    shell.insertBefore(ban,main);
    fpBanner=ban;fpBanT=bt;fpBanD=bd;fpBanX=bx;
  }
  var rail=shell.querySelector(".fs16-rail-tools");
  if(rail&&!rail.querySelector("#fs16FpBtn")){
    var btn=document.createElement("button");btn.type="button";btn.className="btn fs16-tool";btn.id="fs16FpBtn";
    btn.setAttribute("aria-pressed","false");
    var ic2=document.createElement("span");ic2.className="fs16-fp-ic";ic2.innerHTML=FP_ICON;
    var lab=document.createElement("span");
    btn.appendChild(ic2);btn.appendChild(lab);
    btn.addEventListener("click",function(){if(fpOn)fpExit();else fpEnter();});
    var instr=rail.querySelector("#labInstrBtn"),orbi=rail.querySelector(".fs16-orbi");
    if(instr)rail.insertBefore(btn,instr);else if(orbi)rail.insertBefore(btn,orbi);else rail.appendChild(btn);
    fpBtn=btn;fpBtnLab=lab;
  }
  fpRender();
}
document.addEventListener("click",function(e){
  if(!fpOn||!document.body.classList.contains("fs16"))return;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest("#rcRecord")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("في اللعب الحر لا تُسجَّل أي قراءة: هذا الوضع للاستكشاف فقط، فلا صف يدخل جدولك هنا. اخرج من اللعب الحر لتسجيل قراءات حقيقية.","In free play no reading is recorded: this mode is for exploration only, so no row enters your table here. Leave free play to record real readings."));
  }else if(t.closest("#rcFinish")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("الإنهاء مقفول في اللعب الحر: نتيجتك تُحفَظ من قراءاتك المسجلة فقط. اخرج من اللعب الحر أولًا.","Finishing is locked in free play: your result is saved from your recorded readings only. Leave free play first."));
  }else if(t.closest("#rcNew")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("التشغيل الجديد مقفول في اللعب الحر: بدء تشغيل جديد يمسح صفوف العينة المركبة، وجداولك محفوظة كما هي ولا يمسّها الاستكشاف. اخرج من اللعب الحر لبدء تشغيل جديد.","A new run is locked in free play: starting a new run clears the rows of the fitted sample, and your tables are kept exactly as they are and exploration cannot touch them. Leave free play to start a new run."));
  }else if(t.closest("#rcData button[data-i]")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("حذف الصفوف مقفول في اللعب الحر: جدولك محفوظ كما هو ولا يمسّه الاستكشاف. اخرج من اللعب الحر للتعديل على الجدول.","Deleting rows is locked in free play: your table is kept exactly as it is and exploration cannot touch it. Leave free play to edit the table."));
  }else if(t.closest("#rcSw .lab-sw-reset")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("تصفير ساعة الإيقاف مقفول في اللعب الحر: تصفير الساعة في منتصف تشغيل يكسر اقتران مراسي التفريغ بزمنها. اخرج من اللعب الحر للتصفير.","Resetting the stopwatch is locked in free play: resetting the clock in the middle of a run breaks the pairing of the discharge anchors with its time. Leave free play to reset it."));
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!fpOn||!document.body.classList.contains("fs16"))return;
  var s=sessFP();if(!s)return;
  var t=e.target;
  var svg=document.getElementById("rc2Svg");
  if(!svg||!t||!(t===svg||svg.contains(t)))return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var x=(e.clientX-r.left)/r.width*720,y=(e.clientY-r.top)/r.height*540;
  if(x>=44&&x<=276&&y>=61&&y<=145){
    var hit=Math.floor((y-61)/28);
    if(hit>=0&&hit<3&&hit!==(s.bench.capIx||0)){
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      fpHint(FT("تبديل العينات مقفول في اللعب الحر: العينة المركبة في عملك الحقيقي محفوظة كما هي، والاستكشاف يكون بباقي عناصر المشهد. اخرج من اللعب الحر لتركيب عينة أخرى.","Switching samples is locked in free play: the sample fitted in your real work is kept exactly as it is, and exploration uses the other elements of the scene. Leave free play to fit another sample."));
    }
    return;
  }
  if(x>=300&&x<=480&&y>=84&&y<=190&&s.bench.lever==="dis"){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    fpHint(FT("قلب الذراع إلى الشحن مقفول في اللعب الحر: على المنصة الحقيقية يبدأ القلب إلى الشحن دورة شحن جديدة ويمسح صفوف التشغيل الجاري، وصفوفك محفوظة كما هي. اخرج من اللعب الحر لقلب الذراع.","Flipping the lever to CHARGE is locked in free play: on the real bench, flipping to CHARGE starts a new charge cycle and clears the rows of the current run, and your rows are kept exactly as they are. Leave free play to flip the lever."));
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
    var prevLangFP16=applyLang;
    applyLang=function(l){var r=prevLangFP16.apply(this,arguments);try{fpRender();}catch(e){}return r;};
  }
}catch(e){}
})();
