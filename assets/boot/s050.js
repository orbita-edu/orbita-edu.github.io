
"use strict";
/* ================= ORGANIZATIONS PLATFORM — integrated courses, lessons, certificates =================
   Extends the teacher-courses system WITHOUT touching the 60 experiments:
   - A course is either type "platform" (experiments from the 86 — the flow
     that already existed) or type "custom": an integrated course built
     lecture by lecture (course_lessons: video via a YouTube/MP4 link, or a
     written theory lesson), with per-student watch progress
     (lesson_progress), the existing course quizzes (a final-flagged quiz is
     the end-of-course exam), and platform certificates (certificates +
     issue_certificate RPC) once every lesson is complete and the final
     exam is passed at 50%+.
   - Navigation tidy: the bottom nav is 5 items; the theory index lives
     inside the Experiments screen under a segmented toggle; the courses
     zone lives on its own screen (scr-courses).
   Everything server-backed goes through the same sbCall/SB layer as the
   quizzes; in guest/local mode the new sections show the same honest
   "online account required" notes as the quiz sections — nothing is faked. */
let LS_TC_KEY=null,LS_EDIT_ID=null,LS_DEL_ARM=null,LS_KIND="video";
let LS_DATA={};            /* sid -> {lessons, prog:{lessonId:row}, cert, t} */
let LS_VIEW=null;          /* {lessonId} while a lesson sub-view is open */
let CERT_VIEW=null;        /* {cert, course|null} while the certificate view is open */
let LS_VID=null;           /* the live video-watch session, or null */
let EXPS_PANE="exps";
function lsOnline(){try{return (typeof sbServerSession==="function")&&sbServerSession()&&(typeof SB!=="undefined")&&!!SB;}catch(e){return false;}}
function ytIdOf(url){
  if(!url)return null;
  const m=String(url).trim().match(/(?:youtube\.com\/watch\?[^#]*v=|youtu\.be\/|youtube\.com\/shorts\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/);
  return m?m[1]:null;
}
function lsVideoKind(url){
  if(!url)return null;
  const s=String(url).trim(),id=ytIdOf(s);
  if(id)return{type:"yt",id:id};
  if(/^https?:\/\/\S+\.mp4(\?\S*)?$/i.test(s))return{type:"mp4"};
  return null;
}
async function lsFetch(sid,force){
  if(!sid)return{lessons:[],prog:{},cert:null,t:Date.now()};
  const now=Date.now();
  if(!force&&LS_DATA[sid]&&(now-LS_DATA[sid].t)<20000)return LS_DATA[sid];
  const d={lessons:[],prog:{},cert:null,t:now,loaded:false};
  LS_DATA[sid]=d;
  if(lsOnline()){
    try{const r=await sbCall(SB.from("course_lessons").select("*").eq("course_id",sid).order("sort",{ascending:true}).limit(500));if(!r.error&&r.data){d.lessons=r.data;d.loaded=true;}}catch(e){}
    try{
      const ids=d.lessons.map(l=>l.id);
      if(ids.length){const r=await sbCall(SB.from("lesson_progress").select("*").in("lesson_id",ids).limit(1000));if(!r.error&&r.data)r.data.forEach(p=>{if(p.user_id===SESSION.uid)d.prog[p.lesson_id]=p;});}
    }catch(e){}
    try{const r=await sbCall(SB.from("certificates").select("*").eq("course_id",sid).limit(10));if(!r.error&&r.data){const mine=r.data.find(x=>x.user_id===SESSION.uid);if(mine)d.cert=mine;}}catch(e){}
  }
  d.t=Date.now();
  return d;
}
async function lsSaveProgress(lessonId,pct,completed){
  if(!lsOnline())return false;
  const row={user_id:SESSION.uid,lesson_id:lessonId,watched_pct:Math.max(0,Math.min(100,Math.floor(pct))),completed:!!completed,updated_at:new Date().toISOString()};
  try{
    const r=await sbCall(SB.from("lesson_progress").upsert(row,{onConflict:"user_id,lesson_id"}));
    if(r&&r.error){console.error("[lesson-progress] upsert failed:",r.error);return false;}
    return true;
  }catch(e){console.error("[lesson-progress] upsert failed:",e);return false;}
}
/* ---------------- experiments screen: «التجارب | النظريات» segmented toggle ---------------- */
function setExpsPane(p){
  EXPS_PANE=p;
  const e=document.getElementById("expsPane"),t=document.getElementById("thPane");
  const be=document.getElementById("expTabExps"),bt=document.getElementById("expTabTh");
  if(e)e.style.display=p==="exps"?"block":"none";
  if(t)t.style.display=p==="th"?"block":"none";
  if(be){be.classList.toggle("on",p==="exps");be.textContent=T("التجارب","Experiments");}
  if(bt){bt.classList.toggle("on",p==="th");bt.textContent=T("النظريات","Theories");}
  if(p==="th"&&typeof renderTheory==="function"){
    try{const q=document.getElementById("thSearch");renderTheory(q?q.value.trim():"");}catch(e){}
  }
}
/* ---------------- courses screen chrome (heading + guest note) ---------------- */
function coursesChrome(){
  const signed=(typeof SESSION!=="undefined")&&(SESSION.mode==="user"||SESSION.mode==="owner");
  const gn=document.getElementById("coursesGuestNote");if(gn)gn.style.display=signed?"none":"block";
  const hc=document.getElementById("coursesHowCard");if(hc)hc.style.display=signed?"none":"block";
  const set=(id,txt)=>{const el=document.getElementById(id);if(el)el.textContent=txt;};
  set("coursesH",T("الكورسات","Courses"));
  set("coursesHowH",T("إزاي تنضم لكورس؟","How joining a course works"));
  set("coursesHow1",T("أنشئ حسابًا وسجّل الدخول","Create an account and sign in"));
  set("coursesHow2",T("احصل على كود الكورس من معلمك أو منظمتك","Get the course code from your teacher or organization"));
  set("coursesHow3",T("أدخل الكود وانضم وابدأ التعلم العملي","Enter the code, join, and start learning hands-on"));
  set("coursesGuestTxt",T("الكورسات وشهاداتها محتاجة حسابًا مسجلًا — الزائر ما بيتحفظلوش تقدم. سجّل دخولك أو أنشئ حسابًا عشان تنضم لكورسات المنظمات وتكمل محاضراتها وتستلم شهادتك.","Courses and their certificates need a registered account — guest progress is not saved. Sign in or create an account to join organization courses, complete their lectures and receive your certificate."));
  set("coursesGuestBtn",T("تسجيل الدخول","Sign in"));
}
const _czoneLs=czZone;
czZone=function(){_czoneLs();try{coursesChrome();}catch(e){}};
/* ---------------- teacher workspace: labels for the chooser + custom form ---------------- */
function orgLabels(){
  const set=(id,txt)=>{const el=document.getElementById(id);if(el)el.textContent=txt;};
  const sph=(id,txt)=>{const el=document.getElementById(id);if(el)el.placeholder=txt;};
  set("tcChooseLbl",T("اختر نوع الكورس اللي عايز تبنيه:","Choose the kind of course you want to build:"));
  set("tcModePlatformT",T("🧪 كورس من تجارب المنصة","🧪 A course from the platform's experiments"));
  set("tcModePlatformD",T("رتّب تجارب من تجارب المختبر الافتراضي الـ١٢٠ في كورس لطلابك — زي ما هو دلوقتي بالظبط.","Arrange experiments from the virtual laboratory's 120 in a course for your students — exactly as it works today."));
  set("tcModeCustomT",T("🎓 كورس متكامل جديد","🎓 A new integrated course"));
  set("tcModeCustomD",T("كورس باسم منظمتك، بتبنيه محاضرة محاضرة: فيديوهات شرح ونظريات مكتوبة واختبار نهاية الكورس وشهادة من المنصة.","A course under your organization's name, built lecture by lecture: video lessons, written theory, an end-of-course exam and a platform certificate."));
  set("tcOrgLbl",T("اسم المنظمة","Organization name"));
  set("tcCTitleLbl",T("عنوان الكورس","Course title"));
  set("tcCDescLbl",T("وصف الكورس (اختياري)","Course description (optional)"));
  set("tcCPassLbl",T("كلمة سر الكورس (اختياري)","Course password (optional)"));
  set("tcCPassHint",T("بعد إنشاء الكورس هيتفتح لك منشئ المحاضرات على طول: ضيف محاضرات فيديو ونظريات مكتوبة بالترتيب، واعمل اختبار نهاية الكورس من «اختبارات الكورس».","Once the course is created, the lesson builder opens for you right away: add video lectures and written theory lessons in order, and create the end-of-course exam from “Course quizzes”."));
  set("tcCertH",T("شهادة الكورس","Course certificate"));
  set("tcCertD",T("الشعار والتصميم والتوقيع اللي بيظهروا على شهادات طلاب الكورس ده. تقدر تعدّلهم في أي وقت من «إدارة» الكورس.","The logo, design and signatory printed on this course's student certificates. You can change them any time from the course's Manage panel."));
  set("tcCertLogoLbl",T("رابط شعار المنظمة على الشهادة (اختياري)","Organization logo link on the certificate (optional)"));
  set("tcCertTplLbl",T("تصميم الشهادة:","Certificate design:"));
  set("tcTplN1",T("أوربيتا الكلاسيكي","Orbita Classic"));
  set("tcTplN2",T("المنظمة الملكي","Organization Royal"));
  set("tcTplN3",T("المنظمة البسيط","Organization Minimal"));
  set("tcCertSignLbl",T("سطر التوقيع (اختياري)","Signatory line (optional)"));
  sph("tcCertSign",T("مثال: مدير الأكاديمية","Example: Academy director"));
  set("tcCCreate",T("إنشاء الكورس المتكامل","Create the integrated course"));
  sph("tcOrg",T("مثال: أكاديمية النور لتدريس الفيزياء","Example: Al-Noor Academy for Physics"));
  sph("tcCTitle",T("مثال: فيزياء الصف الثالث الثانوي، الترم الأول","Example: Physics, Grade 12, first term"));
  sph("tcCDesc",T("الكورس ده هيعلّم الطالب إيه؟ ومين الطلاب المستهدفين؟","What will this course teach, and who is it for?"));
  sph("tcCPass",T("اتركها فاضية لو الكورس بالكود بس","Leave empty for a code-only course"));
  coursesChrome();
  setExpsPane(EXPS_PANE);
}
/* ---------------- creation chooser + integrated-course creation ---------------- */
function tcShowMode(mode){
  const pf=document.getElementById("tcPlatformForm"),cf=document.getElementById("tcCustomForm");
  const bp=document.getElementById("tcModePlatform"),bc=document.getElementById("tcModeCustom");
  if(pf)pf.style.display=mode==="platform"?"block":"none";
  if(cf)cf.style.display=mode==="custom"?"block":"none";
  if(bp)bp.classList.toggle("on",mode==="platform");
  if(bc)bc.classList.toggle("on",mode==="custom");
}
(function wireOrgCreate(){
  const bp=document.getElementById("tcModePlatform"),bc=document.getElementById("tcModeCustom");
  if(bp)bp.onclick=()=>tcShowMode("platform");
  if(bc)bc.onclick=()=>tcShowMode("custom");
  /* certificate design picker (creation form): stores one of the three
     existing design keys on the new course; the design itself is rendered
     by certCardHTML from that key */
  let tcCertTplSel="orbita-classic";
  const tplBtns=()=>Array.prototype.slice.call(document.querySelectorAll("#tcCertTplPick [data-tcpl]"));
  tplBtns().forEach(b=>{b.onclick=()=>{tcCertTplSel=b.dataset.tcpl;tplBtns().forEach(x=>x.classList.toggle("on",x===b));};});
  const cc=document.getElementById("tcCCreate");
  if(cc)cc.onclick=async()=>{
    const msg=document.getElementById("tcCMsg");const say=t=>{if(msg)msg.textContent=t;};
    const org=(((document.getElementById("tcOrg")||{}).value)||"").trim();
    const title=(((document.getElementById("tcCTitle")||{}).value)||"").trim();
    const desc=(((document.getElementById("tcCDesc")||{}).value)||"").trim();
    const pw=(((document.getElementById("tcCPass")||{}).value)||"").trim();
    const certLogo=(((document.getElementById("tcCertLogo")||{}).value)||"").trim();
    const certSign=(((document.getElementById("tcCertSign")||{}).value)||"").trim();
    if(!org){say(T("اكتب اسم المنظمة أولًا.","Write the organization name first."));return;}
    if(!title){say(T("اكتب عنوان الكورس أولًا.","Write the course title first."));return;}
    if(pw&&pw.length<4){say(T("كلمة سر الكورس لازم تكون ٤ أحرف على الأقل — أو سيبها فاضية لكورس بالكود بس.","The course password must be at least 4 characters — or leave it empty for a code-only course."));return;}
    const a=curAccount();if(!a)return;
    if(cc.dataset.busy)return;cc.dataset.busy="1";
    const c={id:Date.now(),title:title,exps:[],by:a.email,byName:(LANG==="en"?(a.nameEn||a.name):a.name)||a.email,code:czGenCode(),passH:"",passSalt:"",hasPassword:!!pw,type:"custom",org:org,desc:desc,certLogo:certLogo,certTpl:tcCertTplSel,certSign:certSign};
    if(pw){c.passSalt=c.code;c.passH=czHash(pw+"|"+c.passSalt);}
    myCourses().push(c);
    ["tcOrg","tcCTitle","tcCDesc","tcCPass","tcCertLogo","tcCertSign"].forEach(id=>{const el=document.getElementById(id);if(el)el.value="";});
    tcCertTplSel="orbita-classic";tplBtns().forEach(x=>x.classList.toggle("on",x.dataset.tcpl==="orbita-classic"));
    try{renderTcMine();}catch(e){}
    try{czZone();}catch(e){}
    say(T("بنعمل الكورس المتكامل على السيرفر…","Creating the integrated course on the server…"));
    if(lsOnline()){
      let created={ok:false};
      try{created=await czCreateServerCourse(c,pw||null,null);}catch(e){created={ok:false,error:e};}
      if(!created.ok){
        const cs2=myCourses();const i=cs2.indexOf(c);if(i>=0)cs2.splice(i,1);
        delete cc.dataset.busy;
        try{renderTcMine();czZone();}catch(e){}
        say(T("ما اتعملش الكورس على السيرفر — راجع اتصالك وحاول تاني.","The course was not created on the server — check your connection and try again."));
        return;
      }
    }
    delete cc.dataset.busy;
    say(T("اتعمل الكورس المتكامل بكود الانضمام ","Integrated course created with join code ")+(c.code||"")+T(" — منشئ المحاضرات مفتوح لك تحت على طول."," — the lesson builder is open for you below."));
    try{renderTcMine();czZone();}catch(e){}
    lsOpenPanel(czKey(c));
  };
})();
/* ---------------- lesson builder (teacher, custom courses) ---------------- */
function lsOpenPanel(key){
  LS_TC_KEY=key;LS_EDIT_ID=null;LS_DEL_ARM=null;LS_KIND="video";
  const c=key?czByKey(key):null;
  if(c&&c.sid)delete LS_DATA[c.sid];
  /* course switch: clear the student-progress panel's context
     SYNCHRONOUSLY — the previous course's progress rows must never sit
     under the new course's heading while its data is still loading. */
  const pb0=document.getElementById("tcProgBody");
  if(pb0)pb0.innerHTML=`<p class="small">${T("جارٍ تحميل تقدم الطلاب من السيرفر…","Loading student progress from the server…")}</p>`;
  const card=document.getElementById("tcLessonCard");
  if(card)card.style.display="block";
  lsRenderPanel();
  if(card)setTimeout(()=>{try{card.scrollIntoView({behavior:"smooth",block:"start"});}catch(e){}},60);
}
function lsRenderPanel(){
  const body=document.getElementById("tcLessonBody");if(!body)return;
  const setT=(id,txt)=>{const el=document.getElementById(id);if(el)el.textContent=txt;};
  setT("lsTcH",T("محاضرات الكورس","Course lectures"));
  setT("lsTcClose",T("إغلاق","Close"));
  setT("lsTcIntro",T("ابنِ الكورس محاضرة محاضرة: محاضرة فيديو برابط يوتيوب أو ملف MP4 مباشر، أو محاضرة نظرية مكتوبة. رتّب المحاضرات بالأسهم، وتابع تقدم طلابك من الجدول اللي تحت.","Build the course lecture by lecture: a video lecture from a YouTube link or a direct MP4 file, or a written theory lecture. Order the lectures with the arrows, and follow your students' progress in the table below."));
  setT("lsProgH",T("تقدم الطلاب في الكورس","Students' progress in this course"));
  const c=LS_TC_KEY?czByKey(LS_TC_KEY):null;
  setT("lsTcCourse",c?((LANG==="en"?"Course: ":"كورس: ")+(c.title||"")):"");
  const pb=document.getElementById("tcProgBody");
  /* same synchronous context reset on every panel render (language switch,
     post-edit refresh…): the progress table belongs to THIS course only —
     until lsRenderProgress fills it, it shows this course's loading state,
     never the rows of whichever course was open before. */
  if(pb&&c&&c.sid&&lsOnline())pb.innerHTML=`<p class="small">${T("جارٍ تحميل تقدم الطلاب من السيرفر…","Loading student progress from the server…")}</p>`;
  if(!lsOnline()){
    body.innerHTML=`<p class="small">${T("محاضرات الكورسات المتكاملة ميزة أونلاين — محتاجة حسابًا مسجلًا متصلًا بالسيرفر، عشان المحاضرات وتقدم طلابك يتحفظوا على السيرفر.","Integrated-course lectures are an online feature — they need a registered account connected to the server, so the lectures and your students' progress are stored on the server.")}</p>`;
    if(pb)pb.innerHTML="";
    return;
  }
  if(!c||!c.sid){
    body.innerHTML=`<p class="small">${T("هذا الكورس غير محفوظ على السيرفر بعد — أعد تحميل الصفحة وافتح الكورس من جديد بعد ما يتزامن مع حسابك الأونلاين.","This course is not saved on the server yet — reload the page and reopen the course once it has synced with your online account.")}</p>`;
    if(pb)pb.innerHTML="";
    return;
  }
  body.innerHTML=`<p class="small">${T("جارٍ التحميل من السيرفر…","Loading from the server…")}</p>`;
  lsFetch(c.sid,true).then(d=>{
    const cc=LS_TC_KEY?czByKey(LS_TC_KEY):null;
    if(!cc||cc.sid!==c.sid)return;
    /* loaded-flag discipline: a failed lessons fetch (loaded:false) must
       not render the builder's «no lectures yet» empty state — show a
       retry affordance, and keep the progress panel in its loading state
       for this course instead of filling it from a failed fetch. */
    if(!d.loaded){
      body.innerHTML=`<p class="small">${T("تعذّر تحميل محاضرات الكورس من السيرفر — راجع اتصالك وحاول تاني.","The course lectures could not be loaded from the server — check your connection and try again.")}</p><button class="btn sm" id="lsTcRetry" style="margin-top:8px">${T("↻ إعادة تحميل المحاضرات","↻ Reload lectures")}</button>`;
      const rb=document.getElementById("lsTcRetry");
      if(rb)rb.onclick=()=>lsRenderPanel();
      return;
    }
    lsRenderBuilder(body,c,d.lessons);
    lsRenderProgress(c);
  }).catch(()=>{});
}
function lsRenderBuilder(body,c,lessons){
  const edit=LS_EDIT_ID?lessons.find(l=>l.id===LS_EDIT_ID):null;
  if(edit)LS_KIND=edit.kind;
  const rows=lessons.map((l,i)=>{
    if(LS_DEL_ARM===l.id){
      return `<div class="owrow"><span class="grow"><b>${escHTML(l.title||"")}</b><br><span class="small" style="color:var(--red);font-weight:700">${T("متأكد من حذف هذه المحاضرة؟","Delete this lecture?")}</span></span><button class="btn sm primary" data-lsdelok="${l.id}">${T("نعم، احذف","Yes, delete")}</button><button class="btn sm" data-lsdelno="1">${T("إلغاء","Cancel")}</button></div>`;
    }
    return `<div class="owrow"><span class="czbadge">${AR(i+1)}</span><span class="grow"><b>${l.kind==="video"?"🎥":"📖"} ${escHTML(l.title||"")}</b></span><span class="lsrowbtns"><button class="btn sm" data-lsup="${l.id}" ${i===0?"disabled":""} aria-label="up">↑</button><button class="btn sm" data-lsdn="${l.id}" ${i===lessons.length-1?"disabled":""} aria-label="down">↓</button><button class="btn sm" data-lsedit="${l.id}">${T("تعديل","Edit")}</button><button class="btn sm" data-lsdel="${l.id}">${T("حذف","Delete")}</button></span></div>`;
  }).join("");
  body.innerHTML=(rows||`<p class="small">${T("لسه ما فيش محاضرات — ضيف أول محاضرة من النموذج اللي تحت.","No lectures yet — add the first one from the form below.")}</p>`)+`
   <div style="border-top:2px solid var(--surface2);margin-top:14px;padding-top:12px">
    <h3 style="margin:0 0 4px">${edit?T("تعديل المحاضرة","Edit lecture"):T("＋ إضافة محاضرة","+ Add a lecture")}</h3>
    <label class="fldlbl" for="lsTitle">${T("عنوان المحاضرة","Lecture title")}</label>
    <input class="fld" id="lsTitle" type="text" maxlength="120" value="${edit?escHTML(edit.title||""):""}" placeholder="${T("مثال: مقدمة في التيار الكهربائي","Example: Introduction to electric current")}">
    <p class="small" style="margin-top:10px">${T("نوع المحاضرة:","Lecture type:")}</p>
    <div class="ctlrow" style="margin-top:6px">
      <button type="button" class="fchip ${LS_KIND==="video"?"on":""}" id="lsKindVideo">🎥 ${T("فيديو","Video")}</button>
      <button type="button" class="fchip ${LS_KIND==="theory"?"on":""}" id="lsKindTheory">📖 ${T("نظرية مكتوبة","Written theory")}</button>
    </div>
    <div id="lsVideoFields" style="display:${LS_KIND==="video"?"block":"none"}">
      <label class="fldlbl" for="lsUrl">${T("رابط الفيديو","Video URL")}</label>
      <input class="fld" id="lsUrl" type="url" dir="ltr" value="${edit&&edit.kind==="video"?escHTML(edit.video_url||""):""}" placeholder="https://www.youtube.com/watch?v=…">
      <p class="small" style="margin-top:4px">${T("روابط مقبولة: فيديو يوتيوب (watch أو youtu.be أو Shorts) أو رابط مباشر لملف MP4.","Accepted links: a YouTube video (watch, youtu.be or Shorts) or a direct MP4 file link.")}</p>
      <label class="fldlbl" for="lsVideoText">${T("نص الشرح تحت الفيديو","Explanation text under the video")}</label>
      <textarea class="fld" id="lsVideoText" rows="6" maxlength="20000" placeholder="${T("اختياري — اكتب شرح المحاضرة أو نصها هنا، وهيظهر تحت الفيديو زي ما كتبته بالظبط، معادلاته وكل حاجة. سطر فاضي بين كل فقرة والتانية.","Optional — write the lecture explanation or transcript here; it appears under the video exactly as written, equations included. Leave a blank line between paragraphs.")}">${edit&&edit.kind==="video"?escHTML(edit.theory_text||""):""}</textarea>
    </div>
    <div id="lsTheoryFields" style="display:${LS_KIND==="theory"?"block":"none"}">
      <label class="fldlbl" for="lsText">${T("نص النظرية","Theory text")}</label>
      <textarea class="fld" id="lsText" rows="8" maxlength="20000" placeholder="${T("اكتب شرح المحاضرة هنا — سطر فاضي بين كل فقرة والتانية.","Write the lecture explanation here — leave a blank line between paragraphs.")}">${edit&&edit.kind==="theory"?escHTML(edit.theory_text||""):""}</textarea>
    </div>
    <p class="small" id="lsErr" style="margin-top:8px;color:var(--red);font-weight:700"></p>
    <div class="row" style="gap:8px;margin-top:6px">
      <button class="btn primary grow" id="lsSave">${edit?T("حفظ التعديلات","Save changes"):T("إضافة المحاضرة","Add the lecture")}</button>
      ${edit?`<button class="btn" id="lsCancelEdit">${T("إلغاء التعديل","Cancel editing")}</button>`:""}
    </div>
   </div>`;
  body.querySelectorAll("[data-lsup]").forEach(b=>{b.onclick=()=>lsMove(c,lessons,b.dataset.lsup,-1);});
  body.querySelectorAll("[data-lsdn]").forEach(b=>{b.onclick=()=>lsMove(c,lessons,b.dataset.lsdn,1);});
  body.querySelectorAll("[data-lsedit]").forEach(b=>{b.onclick=()=>{LS_EDIT_ID=b.dataset.lsedit;LS_DEL_ARM=null;lsRenderBuilder(body,c,lessons);const t=document.getElementById("lsTitle");if(t)try{t.scrollIntoView({behavior:"smooth",block:"center"});}catch(e){}};});
  body.querySelectorAll("[data-lsdel]").forEach(b=>{b.onclick=()=>{LS_DEL_ARM=b.dataset.lsdel;lsRenderBuilder(body,c,lessons);};});
  body.querySelectorAll("[data-lsdelno]").forEach(b=>{b.onclick=()=>{LS_DEL_ARM=null;lsRenderBuilder(body,c,lessons);};});
  body.querySelectorAll("[data-lsdelok]").forEach(b=>{b.onclick=()=>lsDelete(c,b.dataset.lsdelok);});
  const kv=document.getElementById("lsKindVideo"),kt=document.getElementById("lsKindTheory");
  const vf=document.getElementById("lsVideoFields"),tf=document.getElementById("lsTheoryFields");
  if(kv)kv.onclick=()=>{LS_KIND="video";kv.classList.add("on");if(kt)kt.classList.remove("on");if(vf)vf.style.display="block";if(tf)tf.style.display="none";};
  if(kt)kt.onclick=()=>{LS_KIND="theory";kt.classList.add("on");if(kv)kv.classList.remove("on");if(tf)tf.style.display="block";if(vf)vf.style.display="none";};
  const sv=document.getElementById("lsSave");
  if(sv)sv.onclick=()=>lsSaveLesson(c,lessons);
  const ce=document.getElementById("lsCancelEdit");
  if(ce)ce.onclick=()=>{LS_EDIT_ID=null;lsRenderBuilder(body,c,lessons);};
}
async function lsSaveLesson(c,lessons){
  const err=document.getElementById("lsErr");const say=t=>{if(err)err.textContent=t;};
  const title=(((document.getElementById("lsTitle")||{}).value)||"").trim();
  if(!title){say(T("اكتب عنوان المحاضرة أولًا.","Write the lecture title first."));return;}
  const row={course_id:c.sid,title:title,kind:LS_KIND};
  if(LS_KIND==="video"){
    const url=(((document.getElementById("lsUrl")||{}).value)||"").trim();
    if(!lsVideoKind(url)){say(T("الرابط ده مش مقبول — حط رابط فيديو يوتيوب (watch أو youtu.be أو Shorts) أو رابط مباشر بينتهي بـ .mp4","This link is not accepted — use a YouTube video link (watch, youtu.be or Shorts) or a direct link ending in .mp4"));return;}
    const vtxt=(((document.getElementById("lsVideoText")||{}).value)||"").trim();
    row.video_url=url;row.theory_text=vtxt?vtxt:null;
  }else{
    const txt=(((document.getElementById("lsText")||{}).value)||"").trim();
    if(!txt){say(T("اكتب نص النظرية أولًا.","Write the theory text first."));return;}
    row.theory_text=txt;row.video_url=null;
  }
  const btn=document.getElementById("lsSave");if(btn){btn.disabled=true;btn.style.opacity=.6;}
  try{
    let r;
    if(LS_EDIT_ID){r=await sbCall(SB.from("course_lessons").update(row).eq("id",LS_EDIT_ID));}
    else{row.sort=lessons.length?Math.max.apply(null,lessons.map(l=>l.sort||0))+1:0;r=await sbCall(SB.from("course_lessons").insert(row));}
    if(r.error){say(sbErrText(r.error));return;}
  }catch(e){say(sbErrText(e));return;}
  finally{if(btn){btn.disabled=false;btn.style.opacity=1;}}
  LS_EDIT_ID=null;LS_DEL_ARM=null;
  delete LS_DATA[c.sid];
  lsRenderPanel();
}
async function lsMove(c,lessons,id,dir){
  const i=lessons.findIndex(l=>l.id===id),j=i+dir;
  if(i<0||j<0||j>=lessons.length)return;
  try{
    if((lessons[i].sort||0)===(lessons[j].sort||0)){
      for(let k=0;k<lessons.length;k++)await sbCall(SB.from("course_lessons").update({sort:k}).eq("id",lessons[k].id));
      await sbCall(SB.from("course_lessons").update({sort:j}).eq("id",lessons[i].id));
      await sbCall(SB.from("course_lessons").update({sort:i}).eq("id",lessons[j].id));
    }else{
      await sbCall(SB.from("course_lessons").update({sort:lessons[j].sort}).eq("id",lessons[i].id));
      await sbCall(SB.from("course_lessons").update({sort:lessons[i].sort}).eq("id",lessons[j].id));
    }
  }catch(e){}
  delete LS_DATA[c.sid];
  lsRenderPanel();
}
async function lsDelete(c,id){
  try{
    const r=await sbCall(SB.from("course_lessons").delete().eq("id",id));
    if(r.error)console.error("[lesson-delete] failed:",r.error);
  }catch(e){console.error("[lesson-delete] failed:",e);}
  LS_DEL_ARM=null;
  if(LS_EDIT_ID===id)LS_EDIT_ID=null;
  delete LS_DATA[c.sid];
  lsRenderPanel();
}
/* ---------------- teacher: per-course student progress ----------------
   Read and presentation only. The roster comes from the existing
   course_members rows for this course (read with one retry), names from
   profiles, and the per-lesson states from the existing lesson_progress
   rows for this course's lessons (the same rows students write while
   learning, with watched_pct holding the best watched fraction for
   video lessons). The progress read is deliberately NOT gated on the
   membership read: any student with progress rows in this course is
   listed even if the membership read missed them. If every live read
   comes back empty, the roster falls back to the hydrated member list
   (c._srvStudents — the same course_members rows the course management
   view lists), so this panel never calls a course empty while the
   management view shows its students. The course_progress RPC still
   supplies the exam best score and the certificate flag, matched to a
   student by display name when the RPC row lines up. No new tracking
   is written here. */
let LS_TPROG_OPEN={};
async function lsRenderProgress(c){
  const pb=document.getElementById("tcProgBody");if(!pb)return;
  if(!lsOnline()||!c.sid){pb.innerHTML="";return;}
  pb.innerHTML=`<button class="btn sm" id="lsProgRefresh">${T("↻ تحديث تقدم الطلاب","↻ Refresh student progress")}</button><p class="small" style="margin-top:8px">${T("جارٍ التحميل من السيرفر…","Loading from the server…")}</p>`;
  const rb0=document.getElementById("lsProgRefresh");if(rb0)rb0.onclick=()=>lsRenderProgress(c);
  let lessons=[];
  try{const d=await lsFetch(c.sid,true);if(d&&d.loaded)lessons=d.lessons||[];}catch(e){}
  let memberIds=[];
  const lsLoadMembers=async()=>{
    const r=await sbCall(SB.from("course_members").select("user_id").eq("course_id",c.sid).limit(2000));
    if(r.error)throw r.error;
    return (r.data||[]).map(x=>x.user_id).filter(Boolean);
  };
  try{memberIds=await lsLoadMembers();}
  catch(e1){
    /* one retry before trusting an empty roster: a single failed or
       raced read of course_members must not make this panel report an
       empty course — the course management view reads these same rows
       and keeps listing the students who joined. */
    try{memberIds=await lsLoadMembers();}
    catch(e2){console.error("[teacher-progress] course_members load failed:",e2);}
  }
  let rpcRows=[];
  try{
    const r=await sbCall(SB.rpc("course_progress",{p_course:c.sid}));
    if(!r.error&&r.data)rpcRows=r.data;
    else if(r.error)console.error("[course-progress] rpc failed:",r.error);
  }catch(e){console.error("[course-progress] rpc failed:",e);}
  /* this course's certificate rows, per student: drives the teacher
     issue / revoke / reactivate actions below (the RPCs re-check
     everything server-side; this map only decides what to offer) */
  const certByUser={};
  try{
    const r=await sbCall(SB.from("certificates").select("id,user_id,code,issued_at,revoked_at").eq("course_id",c.sid).limit(2000));
    if(!r.error&&r.data)r.data.forEach(x=>{if(x.user_id)certByUser[x.user_id]=x;});
    else if(r.error)console.error("[teacher-progress] certificates load failed:",r.error);
  }catch(e){console.error("[teacher-progress] certificates load failed:",e);}
  /* lesson_progress rows for this course's lessons. This read runs
     whenever the course has lessons — NOT only when the membership read
     above returned rows. Gating it on memberIds made the rescue below
     dead code exactly when it was needed: a joined student whose
     membership row the read missed still has progress rows here, and
     those rows alone identify them and carry their per-lesson states. */
  const progByUser={};
  const lessonIds=lessons.map(l=>l.id);
  if(lessonIds.length){
    try{
      const r=await sbCall(SB.from("lesson_progress").select("*").in("lesson_id",lessonIds).limit(5000));
      if(!r.error&&r.data)r.data.forEach(p=>{if(p.user_id){(progByUser[p.user_id]=progByUser[p.user_id]||{})[p.lesson_id]=p;}});
      else if(r.error)console.error("[teacher-progress] lesson_progress load failed:",r.error);
    }catch(e){console.error("[teacher-progress] lesson_progress load failed:",e);}
  }
  /* a student who recorded progress but whose membership row is missing
     from the read above still belongs in the list (the teacher's own uid
     is skipped — previewing a lesson is not enrolment) */
  const myUid=(typeof SESSION!=="undefined"&&SESSION)?SESSION.uid:null;
  Object.keys(progByUser).forEach(uid=>{if(uid!==myUid&&memberIds.indexOf(uid)<0)memberIds.push(uid);});
  const pmap={};
  if(memberIds.length){
    try{
      const pr=await sbCall(SB.from("profiles").select("id,display_name,nickname").in("id",memberIds.slice(0,500)));
      if(!pr.error&&pr.data)pr.data.forEach(p=>{pmap[p.id]=((p.nickname||"").trim())||((p.display_name||"").trim())||"";});
    }catch(e){}
  }
  const cur=document.getElementById("tcProgBody");if(!cur)return;
  const cc=LS_TC_KEY?czByKey(LS_TC_KEY):null;
  if(!cc||cc.sid!==c.sid)return;
  const total=lessons.length;
  const rpcByName={};
  rpcRows.forEach(r=>{if(r.display_name)rpcByName[String(r.display_name).trim()]=r;});
  let students=memberIds.map(uid=>{
    const name=pmap[uid]||T("طالب","Student");
    const prog=progByUser[uid]||{};
    const doneN=lessons.filter(l=>prog[l.id]&&prog[l.id].completed).length;
    const pct=total?Math.round(doneN/total*100):0;
    const rpc=rpcByName[String(name).trim()]||null;
    return{uid:uid,name:name,prog:prog,doneN:doneN,pct:pct,rpc:rpc,cert:certByUser[uid]||null};
  });
  /* fallback: if the membership read returned nobody but the RPC knows
     students (older rows), show the RPC summary so the teacher is never
     told the course is empty when it is not */
  if(!students.length&&rpcRows.length){
    students=rpcRows.map(r=>{
      const doneN=r.lessons_done||0,tt=r.lessons_total||total;
      return{uid:null,name:r.display_name||T("طالب","Student"),prog:{},doneN:doneN,pct:tt?Math.round(doneN/tt*100):0,rpc:r,summaryOnly:true};
    });
  }
  /* final consistency net: the course management view lists this
     course's students from the roster hydrated at sign-in
     (c._srvStudents — read from the same course_members rows). If every
     live read above still came back empty but that roster knows
     students, list them by name instead of telling the teacher the
     course is empty when the management view shows it is not. No
     progress numbers are invented for these cards (rosterOnly). */
  if(!students.length&&Array.isArray(c._srvStudents)&&c._srvStudents.length){
    const seen={};
    c._srvStudents.forEach(sv=>{
      const nm=((sv&&sv.name)||"").trim();
      if(nm&&!seen[nm]){seen[nm]=1;students.push({uid:null,name:nm,prog:{},doneN:0,pct:0,rpc:null,summaryOnly:true,rosterOnly:true});}
    });
  }
  const pctSuffix=LANG==="en"?"%":"٪";
  const stateFor=(l,p)=>{
    if(p&&p.completed)return`<span class="chip l0">${T("مكتملة ✓","Completed ✓")}</span>${l.kind==="video"?` <span class="chip l1">${T("شاهد ","Watched ")}${AR(p.watched_pct||0)}${pctSuffix}</span>`:""}`;
    if(l.kind==="video"&&(p&&((p.watched_pct||0)>0)))return`<span class="chip l1">${T("شاهد ","Watched ")}${AR(p.watched_pct)}${pctSuffix}</span>`;
    if(p&&(p.watched_pct||0)>0)return`<span class="chip l1">${T("بدأها","Started")}</span>`;
    return`<span class="chip">${T("لم يبدأها","Not started")}</span>`;
  };
  cur.innerHTML=`<button class="btn sm" id="lsProgRefresh">${T("↻ تحديث تقدم الطلاب","↻ Refresh student progress")}</button>`
    +(students.length?`<div class="ls-tprog-list">${students.map(st=>{
      const key=st.uid||("n:"+st.name);
      const open=!!LS_TPROG_OPEN[key];
      const breakdown=st.summaryOnly
        ?`<p class="small" style="margin-top:10px">${T("تفاصيل كل محاضرة على حدة غير متاحة لهذا الطالب من السجلات الحالية.","The per-lesson breakdown is not available for this student from the current records.")}</p>`
        :(total?`<div class="ls-tprog-break" data-tprog-break="${escHTML(key)}" style="display:${open?"grid":"none"}">${lessons.map((l,i)=>`<div class="ls-tprog-row"><span class="czbadge">${AR(i+1)}</span><span class="grow"><b>${l.kind==="video"?"🎥":"📖"} ${escHTML(l.title||"")}</b></span>${stateFor(l,st.prog[l.id])}</div>`).join("")}</div>`
          :`<p class="small" data-tprog-break="${escHTML(key)}" style="display:${open?"block":"none"};margin-top:10px">${T("الكورس لسه مفيهوش محاضرات.","This course has no lessons yet.")}</p>`);
      const metaLine=st.rosterOnly
        ?T("انضم للكورس بالكود — تفاصيل تقدمه ما اتقرتش في المحاولة دي، جرّب زر تحديث تقدم الطلاب اللي فوق","Joined the course with the code — their progress details could not be read this time, try the Refresh student progress button above")
        :`${AR(st.doneN)} ${T("من","of")} ${AR(st.summaryOnly?((st.rpc&&st.rpc.lessons_total)||total):total)} ${T("محاضرات مكتملة","lessons completed")}`;
      /* certificate state + teacher action for this student. The state
         chip stays the «حاصل على الشهادة» label; the action under it is
         issue (eligible + uncertified), code + revoke (certified), or
         reactivate (revoked). Eligibility here only decides whether the
         button is offered: teacher_issue_certificate re-checks it all
         on the server and its real error is surfaced in the card. */
      const certActive=!!(st.cert&&!st.cert.revoked_at);
      const certRevoked=!!(st.cert&&st.cert.revoked_at);
      const certChip=certRevoked
        ?`<span class="chip l2">${T("شهادة ملغاة","Certificate revoked")}</span>`
        :(certActive||(st.rpc&&st.rpc.certified))?`<span class="chip l1">🎓 ${T("حاصل على الشهادة","Certified")}</span>`:"";
      const certEligible=!!(st.uid&&!st.summaryOnly&&total>0&&st.doneN>=total&&!(st.rpc&&st.rpc.exam_best!=null&&st.rpc.exam_best<50));
      const certAction=!st.uid||st.summaryOnly||st.rosterOnly?""
        :certActive?`<span class="chip" dir="ltr">${escHTML(st.cert.code||"")}</span><button class="btn sm" data-certrevoke="${escHTML(st.cert.id||"")}">${T("إلغاء","Revoke")}</button>`
        :certRevoked?`<button class="btn sm" data-certrevoke="${escHTML(st.cert.id||"")}" data-reactivate="1">${T("إعادة تفعيل","Reactivate")}</button>`
        :certEligible?`<button class="btn sm primary" data-certissue="${escHTML(st.uid)}">${T("إصدار الشهادة","Issue certificate")}</button>`
        :"";
      const certUI=(certAction||certRevoked||certActive)&&st.uid&&!st.summaryOnly
        ?`<div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap;align-items:center">${certAction}</div><p class="small" data-certmsg="${escHTML(st.uid)}" style="margin:4px 0 0;color:var(--red);font-weight:700"></p>`:"";
      return`<div class="ls-tprog-card">
        <div class="ls-tprog-head"><div><div class="ls-tprog-name">${escHTML(st.name)}</div><div class="ls-tprog-meta">${metaLine}</div></div>
        ${st.rosterOnly?"":`<span class="chip ${st.pct>=100?"l0":"l1"}">${AR(st.pct)}${pctSuffix}</span>`}</div>
        ${st.rosterOnly?"":`<div class="ls-tprog-bar"><i style="width:${st.pct}%"></i></div>`}
        <div class="row" style="gap:6px;margin-top:10px;flex-wrap:wrap">${st.rpc&&st.rpc.exam_best!=null?`<span class="chip l0">${T("أفضل نتيجة اختبار نهائي: ","Best final exam: ")}${AR(st.rpc.exam_best)}${pctSuffix}</span>`:""}${certChip}</div>
        ${certUI}
        ${st.summaryOnly?breakdown:`<button class="btn sm ls-tprog-toggle" data-tprog-toggle="${escHTML(key)}">${open?T("إخفاء تفاصيل المحاضرات","Hide lesson details"):T("تفاصيل كل محاضرة","Per-lesson details")}</button>
        ${breakdown}`}
      </div>`;}).join("")}</div>`
    :`<div class="ls-tprog-empty"><b>${T("لسه مفيش طلاب في الكورس ده","No students in this course yet")}</b><p class="small" style="margin:0">${T("أول ما طالب ينضم بالكود ويبدأ المحاضرات، هيظهر هنا اسمه وتقدمه محاضرة محاضرة.","As soon as a student joins with the code and starts the lessons, their name and lesson by lesson progress will appear here.")}</p></div>`);
  const rb=document.getElementById("lsProgRefresh");if(rb)rb.onclick=()=>lsRenderProgress(c);
  cur.querySelectorAll("[data-tprog-toggle]").forEach(b=>{
    b.onclick=()=>{
      const k=b.dataset.tprogToggle;
      LS_TPROG_OPEN[k]=!LS_TPROG_OPEN[k];
      let br=null;
      cur.querySelectorAll("[data-tprog-break]").forEach(el=>{if(el.dataset.tprogBreak===k)br=el;});
      if(br)br.style.display=LS_TPROG_OPEN[k]?(br.classList.contains("ls-tprog-break")?"grid":"block"):"none";
      b.textContent=LS_TPROG_OPEN[k]?T("إخفاء تفاصيل المحاضرات","Hide lesson details"):T("تفاصيل كل محاضرة","Per-lesson details");
    };
  });
  /* teacher certificate actions: the RPC's own eligibility/permission
     errors are shown verbatim in the student's card, never swallowed
     and never replaced with a generic message */
  const certErrText=e=>{
    const m=String((e&&e.message)||e||"");
    if(/lessons_incomplete/i.test(m))return T("الطالب لسه ما كمّلش كل محاضرات الكورس، فالشهادة لسه مش مستحقة.","The student has not completed all the course lectures yet, so the certificate is not due yet.");
    if(/final_not_passed/i.test(m))return T("الطالب لسه ما نجحش في اختبار نهاية الكورس (محتاج ٥٠٪ على الأقل).","The student has not passed the end-of-course exam yet (at least 50% is required).");
    if(/not_enrolled/i.test(m))return T("الطالب ده مش منضم للكورس على السيرفر.","This student is not enrolled in this course on the server.");
    if(/not_course_teacher/i.test(m))return T("إصدار الشهادات وإلغاؤها متاح لمعلم الكورس أو مالك المنصة بس.","Issuing and revoking certificates is available to the course teacher or the platform owner only.");
    return (typeof sbErrText==="function")?sbErrText(e):T("السيرفر رد بخطأ غير متوقع.","The server returned an unexpected error.");
  };
  cur.querySelectorAll("[data-certissue]").forEach(b=>{
    b.onclick=async()=>{
      const uid=b.dataset.certissue;
      const msg=cur.querySelector('[data-certmsg="'+uid+'"]');
      const say=t=>{if(msg)msg.textContent=t;};
      b.disabled=true;say("");
      try{
        const r=await sbCall(SB.rpc("teacher_issue_certificate",{p_course:c.sid,p_user:uid}));
        if(r&&r.error){say(certErrText(r.error));b.disabled=false;return;}
        lsRenderProgress(c);
      }catch(e){say(certErrText(e));b.disabled=false;}
    };
  });
  cur.querySelectorAll("[data-certrevoke]").forEach(b=>{
    b.onclick=async()=>{
      const certId=b.dataset.certrevoke,react=b.dataset.reactivate==="1";
      const card=b.closest(".ls-tprog-card");
      const msg=card?card.querySelector("[data-certmsg]"):null;
      const say=t=>{if(msg)msg.textContent=t;};
      b.disabled=true;say("");
      try{
        const r=await sbCall(SB.rpc("teacher_set_certificate_revoked",{p_cert:certId,p_revoked:!react,p_reason:null}));
        if(r&&r.error){say(certErrText(r.error));b.disabled=false;return;}
        lsRenderProgress(c);
      }catch(e){say(certErrText(e));b.disabled=false;}
    };
  });
}
(function(){
  const cl=document.getElementById("lsTcClose");
  if(cl)cl.onclick=()=>{const card=document.getElementById("tcLessonCard");if(card)card.style.display="none";LS_TC_KEY=null;};
})();
/* «المحاضرات» button on each custom course in the teacher's own list */
const _rtmLs=renderTcMine;
renderTcMine=function(){
  _rtmLs();
  try{
    const m=document.getElementById("tcMine");if(!m)return;
    m.querySelectorAll("[data-tcdel]").forEach(b=>{
      const row=b.parentElement;if(!row||row.querySelector("[data-lsopen]"))return;
      const c=myCourses().find(x=>x.id===+b.dataset.tcdel);
      if(!c||c.type!=="custom")return;
      const btn=document.createElement("button");
      btn.className="btn sm primary";btn.dataset.lsopen=b.dataset.tcdel;
      btn.textContent=T("المحاضرات","Lectures");
      row.insertBefore(btn,b);
      btn.onclick=()=>{const cc=myCourses().find(x=>x.id===+btn.dataset.lsopen);if(cc)lsOpenPanel(czKey(cc));};
    });
  }catch(e){}
};
