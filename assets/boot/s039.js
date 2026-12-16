
"use strict";
/* ================= TEACHER ROLE & TEACHER SPACE =================
   The owner alone grants the "teacher" role (owner dashboard → session accounts
   → Make teacher). A teacher account gets a Teacher Space: build a custom course
   (own title + chosen experiments from the 86, in chosen order) that appears as
   its own entry on Home (in this build: visible to the teacher who made it and
   to the owner), and send new-experiment requests that land in the owner's
   "Experiment requests" list. Courses live on the teacher's session account,
   alongside its other session data. */
var EXP_REQUESTS=[];
function isTeacherSession(){try{return !!((SESSION.mode==="user"||SESSION.mode==="owner")&&SESSION.email&&ACCOUNTS[SESSION.email]&&ACCOUNTS[SESSION.email].role==="teacher");}catch(e){return false;}}
function canTeacher(){return isTeacherSession()||isOwnerSession();}
function curAccount(){try{return (SESSION.email&&ACCOUNTS[SESSION.email])||null;}catch(e){return null;}}
function myCourses(create){
  const a=curAccount();if(!a)return [];
  if(!Array.isArray(a.courses))a.courses=[];
  return a.courses;
}
function visibleCourses(){
  if(isOwnerSession()){const out=[];Object.values(ACCOUNTS).forEach(a=>{if(Array.isArray(a.courses))a.courses.forEach(c=>out.push(c));});return out;}
  if(isTeacherSession())return myCourses();
  return [];
}
function expTitle(n){const e=CATALOG.find(x=>x.n===n);if(!e)return "#"+n;return LANG==="en"?(EN_T[e.n]||e.t):e.t;}
let tcDraft=[]; // experiment numbers chosen for the course being built, in order
function renderTeacherHome(){
  const box=document.getElementById("homeTeacher");if(!box)return;
  const show=canTeacher();
  box.style.display=show?"block":"none";
  if(!show)return;
  const set=(id,txt)=>{const el=document.getElementById(id);if(el)el.textContent=txt;};
  set("htTitle",T("كورسات المنظمات","Organization courses"));
  set("htChip",isOwnerSession()&&!isTeacherSession()?T("للمالك والمعلمين","Owner & teachers"):T("للمعلم","For the teacher"));
  set("htDesc",T("ابنِ كورسات مخصصة من تجارب المختبر الافتراضي لطلابك، واطلب تجارب جديدة من المالك.","Build custom courses from the virtual laboratory's experiments for your students, and request new experiments from the owner."));
  set("homeTeacherBtn",T("افتح مساحة المنظمات","Open the organizations workspace"));
  const list=document.getElementById("homeCourses");if(!list)return;
  const cs=visibleCourses();
  list.innerHTML=cs.length?("<h2 class=\"secttl\">"+T("كورسات مخصصة","Custom courses")+"</h2>"+cs.map(c=>`<div class="card"><div class="row between"><b>${escHTML(c.title||"")}</b><span class="chip l0">${AR((c.exps||[]).length)} ${T("تجربة","experiments")}</span></div><p class="small" style="margin-top:4px">${T("كورس من إعداد:","Course by:")} ${escHTML(c.byName||"")}</p><button class="btn block" data-course="${c.id}" style="margin-top:8px">${T("افتح الكورس","Open the course")}</button></div>`).join("")):"";
  list.querySelectorAll("[data-course]").forEach(b=>{b.onclick=()=>{showScreen("scr-teacher");renderTeacherSpace(+b.dataset.course);};});
}
function renderTeacherSpace(openId){
  const gate=document.getElementById("teacherGate"),body=document.getElementById("teacherBody");
  const ok=canTeacher();
  if(gate)gate.style.display=ok?"none":"block";
  if(body)body.style.display=ok?"block":"none";
  if(!ok)return;
  const set=(id,txt)=>{const el=document.getElementById(id);if(el)el.textContent=txt;};
  set("tcH",T("مساحة المنظمات","Organizations workspace"));
  set("tcBack",T("→ الرئيسية","← Home"));
  set("tcNewH",T("إنشاء كورس جديد","Create a new course"));
  set("tcTitleLbl",T("عنوان الكورس","Course title"));
  set("tcPickLbl",T("اختر تجارب الكورس من تجارب المختبر، اضغط «إضافة» لكل تجربة، والترتيب اللي تختار بيه هو ترتيب الكورس:","Choose the course's experiments from the laboratory, tap Add for each one; the order you pick them in is the course order:"));
  set("tcCreate",T("إنشاء الكورس","Create the course"));
  set("tcMineH",T("كورساتي","My courses"));
  set("trH",T("طلب تجربة جديدة","Request a new experiment"));
  set("trTopicLbl",T("موضوع التجربة المطلوبة","Requested experiment topic"));
  set("trLevelLbl",T("المستوى المقترح","Suggested level"));
  set("trNotesLbl",T("ملاحظات","Notes"));
  set("trSend",T("إرسال الطلب للمالك","Send the request to the owner"));
  const sph=(id,txt)=>{const el=document.getElementById(id);if(el)el.placeholder=txt;};
  sph("tcTitle",T("مثال: مراجعة الكهرباء قبل الامتحان","Example: Electricity revision before the exam"));
  sph("trTopic",T("مثال: قياس سرعة الصوت بالرنين","Example: Measuring the speed of sound by resonance"));
  sph("trNotes",T("أي تفاصيل تساعد المالك: الهدف التعليمي، الجهاز المتاح، ملاحظات للطلاب…","Any details that help the owner: the learning goal, the available apparatus, notes for students…"));
  const lv=document.getElementById("trLevel");
  if(lv&&lv.options){const vals=[T("سهل","Easy"),T("متوسط","Medium"),T("متقدم","Advanced")];for(let i=0;i<3&&i<lv.options.length;i++)if(lv.options[i])lv.options[i].textContent=vals[i];}
  renderTcPick();renderTcSel();renderTcMine();renderTrMine();
  if(openId)openCourse(openId);
}
function renderTcPick(){
  const p=document.getElementById("tcPick");if(!p)return;
  p.innerHTML=safeMap(CATALOG.filter(e=>expVisible(e.n)),e=>{const inD=tcDraft.indexOf(e.n)>=0;
    return `<div class="owrow"><span class="grow"><b>${AR(e.n)}.</b> ${escHTML(expTitle(e.n))} <span class="chip l${e.lvl}">${LVL[e.lvl]}</span></span><button class="btn sm" data-tcpick="${e.n}">${inD?T("إزالة","Remove"):T("إضافة","Add")}</button></div>`;}).join("");
  p.querySelectorAll("[data-tcpick]").forEach(b=>{b.onclick=()=>{const n=+b.dataset.tcpick;const i=tcDraft.indexOf(n);
    if(i>=0)tcDraft.splice(i,1);else tcDraft.push(n);
    renderTcPick();renderTcSel();};});
}
function renderTcSel(){
  const s=document.getElementById("tcSel");if(!s)return;
  s.innerHTML=tcDraft.length?("<b>"+T("ترتيب الكورس:","Course order:")+"</b>"+safeMap(tcDraft,(n,i)=>`<div class="owrow"><span class="grow"><b>${AR(i+1)}.</b> ${escHTML(expTitle(n))}</span><button class="btn sm" data-tcup="${i}" ${i===0?"disabled":""}>↑</button><button class="btn sm" data-tcdn="${i}" ${i===tcDraft.length-1?"disabled":""}>↓</button><button class="btn sm" data-tcrm="${i}">✕</button></div>`).join(""))
    :("<span class=\"small\">"+T("لسه ما اخترتش تجارب: اختر من القائمة تحت.","No experiments chosen yet: pick from the list below.")+"</span>");
  s.querySelectorAll("[data-tcup]").forEach(b=>{b.onclick=()=>{const i=+b.dataset.tcup;const t=tcDraft[i-1];tcDraft[i-1]=tcDraft[i];tcDraft[i]=t;renderTcSel();};});
  s.querySelectorAll("[data-tcdn]").forEach(b=>{b.onclick=()=>{const i=+b.dataset.tcdn;const t=tcDraft[i+1];tcDraft[i+1]=tcDraft[i];tcDraft[i]=t;renderTcSel();};});
  s.querySelectorAll("[data-tcrm]").forEach(b=>{b.onclick=()=>{tcDraft.splice(+b.dataset.tcrm,1);renderTcPick();renderTcSel();};});
}
function renderTcMine(){
  const m=document.getElementById("tcMine");if(!m)return;
  const cs=myCourses();
  m.innerHTML=cs.length?safeMap(cs,c=>`<div class="owrow"><span class="grow"><b>${escHTML(c.title||"")}</b> <span class="small">${AR((c.exps||[]).length)} ${T("تجربة","experiments")}</span></span><button class="btn sm" data-tcopen="${c.id}">${T("فتح","Open")}</button><button class="btn sm" data-tcdel="${c.id}">${T("حذف","Delete")}</button></div>`).join("")
    :("<p class=\"small\">"+T("لسه ما أنشأتش أي كورس.","You have not created any course yet.")+"</p>");
  m.querySelectorAll("[data-tcopen]").forEach(b=>{b.onclick=()=>openCourse(+b.dataset.tcopen);});
  m.querySelectorAll("[data-tcdel]").forEach(b=>{b.onclick=()=>{const cs2=myCourses();const i=cs2.findIndex(c=>c.id===+b.dataset.tcdel);const gone=i>=0?cs2[i]:null;if(i>=0)cs2.splice(i,1);if(gone&&gone.sid&&typeof sbDeleteServerCourse==="function")sbDeleteServerCourse(gone);const d=document.getElementById("tcDetail");if(d)d.innerHTML="";renderTcMine();renderTeacherHome();};});
}
function openCourse(id){
  const d=document.getElementById("tcDetail");if(!d)return;
  const c=visibleCourses().find(x=>x.id===id)||myCourses().find(x=>x.id===id);
  if(!c){d.innerHTML="";return;}
  d.innerHTML=`<div class="card" style="box-shadow:none;margin:0"><h3 style="margin-top:0">${escHTML(c.title||"")}</h3><p class="small">${T("كورس من إعداد:","Course by:")} ${escHTML(c.byName||"")} - ${AR((c.exps||[]).length)} ${T("تجربة بالترتيب ده:","experiments, in this order:")}</p>${(c.exps||[]).map((n,i)=>`<div class="owrow"><span class="grow"><b>${AR(i+1)}.</b> ${escHTML(expTitle(n))}</span><button class="btn sm" data-tcexp="${n}">${T("افتح التجربة","Open experiment")}</button></div>`).join("")}</div>`;
  d.querySelectorAll("[data-tcexp]").forEach(b=>{b.onclick=()=>openExp(+b.dataset.tcexp);});
  d.scrollIntoView({behavior:"smooth",block:"center"});
}
function renderTrMine(){
  const m=document.getElementById("trMine");if(!m)return;
  const mine=EXP_REQUESTS.filter(r=>r.by===SESSION.email);
  m.innerHTML=mine.length?("<b>"+T("طلباتي المرسلة:","My sent requests:")+"</b>"+mine.map(r=>`<div class="owrow"><span class="grow"><b>${escHTML(r.topic||"")}</b> <span class="small">${escHTML(r.level||"")}</span></span><span class="chip l0">${T("وصل للمالك","With the owner")}</span></div>`).join("")):"";
}
(function wireTeacher(){
  const hb=document.getElementById("homeTeacherBtn");
  if(hb)hb.onclick=()=>{showScreen("scr-teacher");renderTeacherSpace();};
  const cr=document.getElementById("tcCreate");
  if(cr)cr.onclick=()=>{
    const msg=document.getElementById("tcMsg");
    const title=(document.getElementById("tcTitle").value||"").trim();
    if(!title){if(msg)msg.textContent=T("اكتب عنوانًا للكورس أولًا.","Write a course title first.");return;}
    if(!tcDraft.length){if(msg)msg.textContent=T("اختر تجربة واحدة على الأقل للكورس.","Choose at least one experiment for the course.");return;}
    const a=curAccount();if(!a)return;
    myCourses().push({id:Date.now(),title:title,exps:tcDraft.slice(),by:a.email,byName:(LANG==="en"?(a.nameEn||a.name):a.name)||a.email});
    tcDraft=[];document.getElementById("tcTitle").value="";
    if(msg)msg.textContent=T("تم إنشاء الكورس: ظهر دلوقتي في «كورساتي» وكمدخل مستقل في الرئيسية.","Course created: it now appears under My courses and as its own entry on Home.");
    renderTcPick();renderTcSel();renderTcMine();renderTeacherHome();
  };
  const sd=document.getElementById("trSend");
  if(sd)sd.onclick=()=>{
    const msg=document.getElementById("trMsg");
    const topic=(document.getElementById("trTopic").value||"").trim();
    if(!topic){if(msg)msg.textContent=T("اكتب موضوع التجربة المطلوبة أولًا.","Write the requested experiment's topic first.");return;}
    const notes=(document.getElementById("trNotes").value||"").trim();
    if(!notes){if(msg)msg.textContent=T("اكتب تفاصيل الطلب في الملاحظات، الهدف التعليمي أو الجهاز المتاح، عشان المالك يقدر ينفّذه صح.","Write the request details in the notes, the learning goal or the available apparatus, so the owner can build it properly.");return;}
    if(sd.dataset.busy)return;sd.dataset.busy="1";setTimeout(()=>{delete sd.dataset.busy;},1500);
    const lvSel=document.getElementById("trLevel");
    const a=curAccount();
    EXP_REQUESTS.push({topic:topic,level:lvSel?lvSel.options[lvSel.selectedIndex].textContent:"",notes:notes,by:SESSION.email,byName:a?((LANG==="en"?(a.nameEn||a.name):a.name)||a.email):"",at:Date.now()});
    document.getElementById("trTopic").value="";document.getElementById("trNotes").value="";
    if(msg)msg.textContent=T("تم إرسال الطلب: وصل لقائمة «طلبات التجارب» في لوحة المالك.","Request sent: it is now in the owner's Experiment requests list.");
    renderTrMine();
  };
  const _rhT=renderHome;renderHome=function(){_rhT();try{renderTeacherHome();}catch(e){}};
  const _ssT=showScreen;showScreen=function(id){_ssT(id);try{if(id==="scr-home")renderTeacherHome();if(id==="scr-teacher")renderTeacherSpace();}catch(e){}};
  const _alT=applyLang;applyLang=function(l){_alT(l);try{renderTeacherHome();if(currentScreen==="scr-teacher")renderTeacherSpace();}catch(e){}};
  renderTeacherHome();
})();
