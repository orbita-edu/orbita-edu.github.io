
"use strict";
/* ================= EXPERIMENT EXAM (امتحان التجربة) =================
   A user-facing timed exam for any experiment: 30 minutes on a
   visible countdown, the room's exam lock armed for the whole
   attempt (Orbi gives no help, free play locked, sample fixed,
   leaving ends the attempt), finish from inside the graph and
   extraction drawer as usual. The bench, its gates, scoring and
   server progress sync are untouched: this layer only adds the
   entry on the prep step, the rules confirmation, the timer HUD,
   the Orbi/FAB block during the attempt, and the end-of-attempt
   bookkeeping (finished in time, time up, or left early). */
(function(){
var DUR_MS=30*60*1000;
var exam=null; /* {n,deadline,startedAt,timer,finishing} */
function EN(){return (typeof LANG!=="undefined"&&LANG==="en");}
function L(ar,en){return EN()?en:ar;}
function fmt(ms){
  var s=Math.max(0,Math.ceil(ms/1000));
  return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
}
function timerEl(){
  var el=document.getElementById("orbExamTimer");
  if(el)return el;
  el=document.createElement("div");
  el.id="orbExamTimer";
  el.setAttribute("role","timer");
  el.style.cssText="position:fixed;z-index:110;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);left:50%;transform:translateX(-50%);display:none;align-items:center;gap:8px;background:#7a1f1f;color:#fff;border-radius:999px;padding:7px 16px;font-weight:800;font-variant-numeric:tabular-nums;box-shadow:0 8px 24px rgba(0,0,0,.35);font-size:.95rem";
  document.body.appendChild(el);
  return el;
}
function toast(text){
  var t=document.getElementById("orbExamToast");
  if(!t){
    t=document.createElement("div");t.id="orbExamToast";
    t.setAttribute("role","status");
    t.style.cssText="position:fixed;z-index:115;inset-inline:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 92px);display:none;background:var(--ink);color:var(--bg);border-radius:14px;padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.35);font-weight:600;text-align:center";
    document.body.appendChild(t);
  }
  t.textContent=text;t.style.display="block";
  clearTimeout(t._h);t._h=setTimeout(function(){t.style.display="none";},5200);
}
function confirmSheet(){
  var m=document.getElementById("orbExamConfirm");
  if(m)return m;
  m=document.createElement("div");m.id="orbExamConfirm";
  m.style.cssText="position:fixed;inset:0;z-index:118;display:none;align-items:center;justify-content:center;background:rgba(3,18,9,.45);padding:16px";
  m.innerHTML='<div role="alertdialog" aria-modal="true" style="background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:18px;max-width:480px;width:100%;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.4)">'
    +'<h2 id="orbExamConfirmH" style="margin-top:0"></h2><p id="orbExamConfirmP" class="small"></p>'
    +'<div class="row" style="gap:8px;margin-top:14px"><button type="button" class="btn grow" id="orbExamCancel"></button>'
    +'<button type="button" class="btn primary grow" id="orbExamStart"></button></div></div>';
  document.body.appendChild(m);
  m.querySelector("#orbExamCancel").addEventListener("click",function(){m.style.display="none";});
  m.querySelector("#orbExamStart").addEventListener("click",function(){m.style.display="none";startExam();});
  return m;
}
function askExam(){
  if(exam)return;
  var enter0=document.getElementById("enterLabBtn");
  if(enter0&&enter0.disabled){
    toast(L("اختر توقعك الأول من اختيارات التوقع فوق، وبعدها زر الامتحان هيفتح. التوقع للتأمل بس ومش داخل في درجتك.",
            "Choose your prediction first from the prediction options above, then the exam button opens. The prediction is for reflection only and is not part of your score."));
    var pred=document.querySelector("[data-pred45],[data-pred],[class*='-opt']");
    if(pred)try{pred.scrollIntoView({behavior:"smooth",block:"center"});}catch(e){}
    return;
  }
  var m=confirmSheet();
  m.querySelector("#orbExamConfirmH").textContent=L("امتحان التجربة — ٣٠ دقيقة","Experiment exam — 30 minutes");
  m.querySelector("#orbExamConfirmP").textContent=L(
    "هتدخل المعمل في وضع امتحان مؤقت ٣٠ دقيقة بعدّاد ظاهر طول المحاولة. أوربي مقفول ومش هيساعد، اللعب الحر مقفول، العينة ثابتة، والمغادرة بتنهي المحاولة. بتخلص من جوه درج الرسم والاستخراج بزر الإنهاء قبل ما الوقت يخلص، ونتيجتك بتتحفظ على حسابك.",
    "You enter the lab in a timed 30-minute exam with a countdown visible throughout. Orbi is locked and will not help, free play is locked, the sample is fixed, and leaving ends the attempt. Finish from inside the graph and extraction drawer before time runs out; your result is saved to your account.");
  m.querySelector("#orbExamCancel").textContent=L("إلغاء","Cancel");
  m.querySelector("#orbExamStart").textContent=L("ابدأ الامتحان","Start the exam");
  m.style.display="flex";
}
function startExam(){
  var n=null;
  try{if(typeof curExp!=="undefined"&&curExp)n=curExp.n;}catch(e){}
  var enter=document.getElementById("enterLabBtn");
  if(!enter)return;
  exam={n:n,startedAt:Date.now(),deadline:Date.now()+DUR_MS,timer:null,finishing:false,leftLabAt:0};
  window.ORB_EXAM_STATE=exam;
  enter.click();
  /* arm the room lock once the room exists; re-arm on the tick in
     case the shell builds a beat later */
  try{if(window.ORB_SET_EXAM_LOCK)window.ORB_SET_EXAM_LOCK(true);}catch(e){}
  var el=timerEl();el.style.display="flex";
  tick();
  exam.timer=setInterval(tick,400);
  toast(L("بدأ امتحان التجربة: ٣٠ دقيقة. أوربي مقفول، وخلص من درج الرسم والاستخراج قبل ما الوقت يخلص.",
          "Experiment exam started: 30 minutes. Orbi is locked; finish from the graph and extraction drawer before time runs out."));
}
function endExam(kind){
  if(!exam)return;
  var used=Date.now()-exam.startedAt;
  clearInterval(exam.timer);
  exam=null;window.ORB_EXAM_STATE=null;
  try{if(window.ORB_SET_EXAM_LOCK)window.ORB_SET_EXAM_LOCK(false);}catch(e){}
  var el=timerEl();el.style.display="none";
  if(kind==="finished"){
    toast(L("خلصت امتحان التجربة في ","You finished the experiment exam in ")+fmt(used)+
      L(" من ٣٠ دقيقة. نتيجتك اتثبتت واتحفظت على حسابك."," of 30 minutes. Your result is fixed and saved to your account."));
  }else if(kind==="timeout"){
    toast(L("انتهى وقت الامتحان (٣٠ دقيقة) وانتهت المحاولة. نتيجتك لو أنهيت اتحفظت، وتقدر تعيد الامتحان من خطوة النظرية.",
            "Exam time is up (30 minutes) and the attempt has ended. A finished result is saved; you can retake the exam from the theory step."));
  }else{
    toast(L("غادرت الامتحان فانتهت المحاولة بعد ","You left the exam, so the attempt ended after ")+fmt(used)+
      L(". تقدر تبدأ امتحان جديد من خطوة النظرية.",". You can start a new exam from the theory step."));
  }
}
function tick(){
  if(!exam)return;
  try{if(window.ORB_SET_EXAM_LOCK&&window.ORB_EXAM_LOCKED&&!window.ORB_EXAM_LOCKED())window.ORB_SET_EXAM_LOCK(true);}catch(e){}
  var left=exam.deadline-Date.now();
  var el=timerEl();
  el.textContent="⏱ "+L("امتحان التجربة ","Experiment exam ")+fmt(left);
  el.style.background=(left<=60000)?"#b00020":"#7a1f1f";
  /* leaving the lab screen ends the attempt (the room's own exit
     confirmation already warned the learner) */
  var scr="";try{scr=(typeof currentScreen!=="undefined")?currentScreen:"";}catch(e){}
  var inLabNow=false;try{inLabNow=(typeof inLab!=="undefined")?!!inLab:false;}catch(e){}
  if(scr!=="scr-exp"||!inLabNow){
    if(!exam.leftLabAt)exam.leftLabAt=Date.now();
    else if(Date.now()-exam.leftLabAt>2500&&!exam.finishing){endExam("left");return;}
  }else exam.leftLabAt=0;
  if(left<=0){
    /* time up: give the bench's own finish one chance if it is
       already reachable and enabled, then end the attempt */
    var fb=findFinish();
    if(fb&&!fb.disabled){exam.finishing=true;try{fb.click();}catch(e){}}
    setTimeout(function(){endExam("timeout");},900);
    clearInterval(exam.timer);
  }
}
function findFinish(){
  var stage=document.getElementById("expStage");if(!stage)return null;
  var btns=stage.querySelectorAll("button");
  for(var i=0;i<btns.length;i++){
    var b=btns[i],id=b.id||"",t=(b.textContent||"").trim();
    if(/Finish$|Verdict$/.test(id))return b;
    if(/^(إنهاء|انهاء|Finish|Verdict)\b/.test(t)&&!/اللعب الحر|free play/i.test(t))return b;
  }
  return null;
}
/* finish detection: a finish click inside the room during the
   attempt completes the exam once the bench has scored it */
document.addEventListener("click",function(ev){
  if(!exam||exam.finishing)return;
  var b=ev.target&&ev.target.closest?ev.target.closest("button"):null;
  if(!b)return;
  var stage=document.getElementById("expStage");
  if(!stage||!stage.contains(b))return;
  var id=b.id||"",t=(b.textContent||"").trim();
  var isFinish=/Finish$|Verdict$/.test(id)||(/^(إنهاء|انهاء|Finish|Verdict)\b/.test(t)&&!/اللعب الحر|free play/i.test(t));
  if(!isFinish)return;
  exam.finishing=true;
  setTimeout(function(){
    var done=false;
    try{done=!!(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&LAB_SESSION.finished);}catch(e){}
    if(!done){try{var fb=document.getElementById("expFeedback");
      if(fb&&/(درجتك|نتيجتك|score|من\s*١٠٠|\/\s*100)/i.test(fb.textContent||"")&&
         !/(ناقص|لازم|أقل|missing|at least)/i.test(fb.textContent||""))done=true;}catch(e){}}
    if(done)endExam("finished");
    else if(exam){exam.finishing=false;
      toast(L("لسه ما خلصتش: الإنهاء قالك إيه الناقص. كمّل قراءاتك واخلص قبل ما الوقت يخلص، الوقت الباقي ",
              "Not finished yet: the finish step named what is missing. Complete your readings and finish before time runs out; time left ")+
        fmt(exam.deadline-Date.now())+".");}
  },1800);
},true);
/* Orbi surfaces stay closed during the attempt: the floating
   button and the bottom-bar Orbi slot explain the lock instead */
document.addEventListener("click",function(ev){
  if(!exam)return;
  var t=ev.target;
  if(!t||!t.closest)return;
  if(t.closest("#orbiFab")||t.closest('[data-nav="scr-orbi"]')){
    ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
    toast(L("الامتحان مقفل: أوربي لا يساعد أثناء المحاولة. الوقت الباقي ","Exam locked: Orbi cannot help during the attempt. Time left ")+
      fmt(exam.deadline-Date.now())+".");
  }
},true);
/* prep-step entry, injected beside the enter-lab button and kept
   in the current language */
function injectEntry(){
  var enter=document.getElementById("enterLabBtn");
  if(!enter)return;
  var b=document.getElementById("orbExamBtn");
  if(!b){
    b=document.createElement("button");
    b.type="button";b.id="orbExamBtn";b.className="btn block";
    b.style.marginTop="10px";
    b.addEventListener("click",askExam);
    var cta=enter.closest(".prep-cta")||enter.parentNode;
    if(cta&&cta.parentNode)cta.parentNode.insertBefore(b,cta.nextSibling);
    else enter.parentNode.insertBefore(b,enter.nextSibling);
    var note=document.createElement("p");
    note.className="small";note.id="orbExamNote";note.style.marginTop="6px";
    b.parentNode.insertBefore(note,b.nextSibling);
  }
  b.textContent=L("امتحان التجربة — ٣٠ دقيقة بعدّاد وقفل أوربي","Experiment exam — 30 minutes, countdown, Orbi locked");
  var note2=document.getElementById("orbExamNote");
  if(note2)note2.textContent=L(
    "وضع امتحان لنفس التجربة: ٣٠ دقيقة، أوربي واللعب الحر مقفولين، العينة ثابتة، والمغادرة بتنهي المحاولة.",
    "Exam mode for this same experiment: 30 minutes, Orbi and free play locked, sample fixed, leaving ends the attempt.");
}
injectEntry();
setInterval(injectEntry,1500);
window.__orbExamAsk=askExam;
})();
