"use strict";
/* =====================================================================
   ARENA PASS: EXAM PAGES + ORGANISATION COURSES (2026-12-15,
   Mohamed: course exam page formatting, comfortable chapter and
   book access, questions in English with LaTeX, develop the server
   check, visually and artistically impressive, simple, academic,
   global; small animated experiment images not excessive; code
   organised, delete nothing important; experiments rotate between
   mobile and computer with performance; test exams, organisation
   courses, video and points).
   Winner: one academic exam surface everywhere a question lives
   (book unit exams, theory checks, organisation course exams):
   numbered square, calm question card, coordinated option tiles,
   explanation box, honest score banner. Equations typeset with
   the platform KaTeX whenever a quiz appears, English questions
   read left to right. Organisation course video sits in a clean
   16:9 frame, points read as coordinated chips. A quiet server
   status line on Courses reports the real session state, never
   invented. Rotation: the bench reflows by orientation and
   thumbnail animation pauses while the tab is hidden.
   No quiz, grading, enrolment, video, points or server code is
   touched: presentation and honest status only.
   ===================================================================== */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}

var css=""
/* ---- academic exam surface ---- */
+".quiz,.quizq{border-radius:18px}"
+".quiz{padding:18px;margin-top:16px;background:var(--surface);border:1px solid var(--line)}"
+".quiz h4{margin:0 0 14px;font-size:1.12rem;line-height:1.6;color:var(--teal-d)}"
+".quiz .q{border:1px solid var(--line);border-radius:16px;padding:16px;margin:0 0 12px;background:var(--surface2,var(--surface))}"
+".quiz .q p{margin:0 0 12px;font-weight:700;line-height:1.85;font-size:1rem}"
+"html[lang=en] .quiz .q p,html[lang=en] .quizq h3{direction:ltr;text-align:left;line-height:1.7}"
+".quiz .q label{display:flex;align-items:center;gap:10px;min-height:54px;padding:10px 14px;margin:0 0 8px;border:1.5px solid var(--line);border-radius:13px;background:var(--surface);cursor:pointer;line-height:1.7;transition:border-color .14s ease,background-color .14s ease}"
+".quiz .q label:hover{border-color:var(--teal)}"
+".quiz .q label:has(input:checked){border-color:var(--teal);background:var(--chip);font-weight:700}"
+".quiz .q label.ok{border-color:var(--good,#1d9e57);background:rgba(29,158,87,.10);font-weight:800}"
+".quiz .q label.no{border-color:#c0392b;background:rgba(192,57,43,.08)}"
+".quiz .q input[type=radio]{width:20px;height:20px;flex:0 0 auto;accent-color:var(--teal)}"
+"@media(min-width:900px){.quiz .q{display:grid;grid-template-columns:1fr 1fr;gap:10px}"
+".quiz .q p,.quiz .q .why{grid-column:1/-1}.quiz .q label{margin:0}}"
+".quiz .why{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;background:var(--chip);border:1px solid var(--line);line-height:1.85}"
+".quiz .why.show{display:block}"
+".quiz [data-checkquiz]{min-height:56px;width:100%;border-radius:14px;font-weight:800;font-size:1rem}"
+".quiz [data-quizscore]{display:block;margin-top:12px;line-height:1.9}"
+".quizq{padding:16px;margin-bottom:12px}"
+".quizq .opt{min-height:54px;border-radius:13px;line-height:1.7}"
/* LaTeX inside questions stays readable, never overflowing */
+".quiz .katex,.quizq .katex{font-size:1.04em}"
+".quiz .katex-display,.quizq .katex-display{overflow-x:auto;overflow-y:hidden;padding:6px 2px;margin:8px 0}"
/* ---- organisation courses: video and points ---- */
+"#scr-course iframe,#scr-course video,.course-video iframe,.course-video video{width:100%;aspect-ratio:16/9;height:auto;border:0;border-radius:16px;display:block;background:#0d171f}"
+"#scr-course .points,#scr-course [data-points]{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:4px 12px;border-radius:999px;background:var(--chip);border:1px solid var(--line);font-weight:800;color:var(--teal-d);font-variant-numeric:tabular-nums}"
/* ---- honest server status ---- */
+".sv-status{display:flex;align-items:center;gap:9px;margin:0 0 12px;padding:10px 14px;border:1px solid var(--line);border-radius:13px;background:var(--surface);line-height:1.7;font-weight:700;font-size:.92rem}"
+".sv-dot{flex:0 0 auto;width:11px;height:11px;border-radius:50%;background:#c9a227}"
+".sv-status.sv-on .sv-dot{background:#1d9e57}"
+".sv-status.sv-off .sv-dot{background:#c0392b}"
/* ---- rotation: bench reflows, animation rests when hidden ---- */
+"html[data-orient=landscape] #scr-exp .wrap{max-width:1180px}"
+"@media(orientation:landscape) and (max-height:560px){#expStage svg{max-height:72vh;width:auto;margin-inline:auto;display:block}}"
+"html[data-hidden=1] .lx-thumb *{animation-play-state:paused!important}"
+"@media(prefers-reduced-motion:reduce){.quiz .q label{transition:none}}";
var st=document.createElement("style");st.id="orbExamCss";st.textContent=css;
document.head.appendChild(st);

/* equations typeset whenever a quiz surface appears */
var typesetQueued=false;
function typeset(){
 if(typesetQueued)return;typesetQueued=true;
 setTimeout(function(){
  typesetQueued=false;
  try{if(typeof typesetMath==="function")typesetMath(document);}catch(e){}
 },120);
}
try{
 new MutationObserver(function(muts){
  for(var i=0;i<muts.length;i++){
   var t=muts[i].target;
   if(t&&t.closest&&t.closest(".quiz,.quizq,.book-world,#scr-course")){typeset();return;}
  }
 }).observe(document.body,{childList:true,subtree:true});
}catch(e){}
typeset();

/* honest server status on Courses */
function serverState(){
 var online=navigator.onLine!==false;
 var session=false;
 try{session=typeof sbServerSession==="function"&&!!sbServerSession();}catch(e){}
 return {online:online,session:session};
}
function paintStatus(){
 var scr=document.getElementById("scr-courses");
 if(!scr)return;
 var wrap=scr.querySelector(".wrap");if(!wrap)return;
 var el=wrap.querySelector(":scope > .sv-status");
 if(!el){
  el=document.createElement("div");el.className="sv-status";el.setAttribute("role","status");
  el.innerHTML='<span class="sv-dot" aria-hidden="true"></span><span class="sv-txt"></span>';
  var h=wrap.querySelector("h1");
  if(h)h.insertAdjacentElement("afterend",el);else wrap.insertBefore(el,wrap.firstChild);
 }
 var s=serverState();
 el.classList.toggle("sv-on",s.online&&s.session);
 el.classList.toggle("sv-off",!s.online);
 var txt=!s.online?L("لا يوجد اتصال بالإنترنت دلوقتي، شغلك المحفوظ على الجهاز زي ما هو.",
      "No internet connection right now; your saved work on this device is untouched.")
  :s.session?L("متصل بالسيرفر، تقدمك ودرجاتك بيتحفظوا على حسابك.",
      "Connected to the server; your progress and grades save to your account.")
  :L("وضع محلي: سجّل الدخول بحسابك عشان تقدمك يتحفظ على السيرفر.",
      "Local mode: sign in so your progress saves on the server.");
 var t=el.querySelector(".sv-txt");
 if(t.textContent!==txt)t.textContent=txt;
}
paintStatus();
setInterval(paintStatus,4000);
window.addEventListener("online",paintStatus);
window.addEventListener("offline",paintStatus);
try{
 new MutationObserver(paintStatus).observe(document.documentElement,
  {attributes:true,attributeFilter:["lang","dir"]});
}catch(e){}

/* rotation + visibility performance */
function orient(){
 var land=window.innerWidth>window.innerHeight;
 document.documentElement.dataset.orient=land?"landscape":"portrait";
}
orient();
window.addEventListener("resize",orient);
window.addEventListener("orientationchange",function(){setTimeout(orient,80);});
document.addEventListener("visibilitychange",function(){
 document.documentElement.dataset.hidden=document.hidden?"1":"0";
});
window.__orbExam={paintStatus:paintStatus,serverState:serverState};
})();
