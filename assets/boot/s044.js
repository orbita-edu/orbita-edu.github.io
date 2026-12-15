
"use strict";
/* ================= TEACHER COURSES — HOME ZONE, JOIN BY CODE + PASSWORD, COURSE PATH =================
   THE FLOW (one connected system, explained in the Teacher Space and the owner
   dashboard too):
   1) A teacher builds a private course in the Teacher Space: title + experiments
      from the 85 IN ORDER + an optional course password. Every course gets a
      unique join code (IL-XXXXXX) at creation.
   2) The course lives in ONE place: the "Teacher courses" area on Home —
      visible to every signed-in user — and in the teacher's own list inside
      the Teacher Space. The owner sees every course there too.
   3) The teacher sends the code (and the password, if set) to his students by
      any channel. A student types code (+ password) in the join card in that
      same Home area; a correct password is required before enrolment sticks.
   4) The course then opens on its own screen (scr-course) as an ordered path:
      numbered steps in the teacher's order, each marked done / next / upcoming
      from the student's own completed set, a progress bar, and a Continue
      button that jumps to the first unfinished experiment. Enrolment is kept
      in the student's account progress snapshot (and mirrored to the server
      account metadata), so it survives sign-out and refresh.
   5) The owner closes the loop from his dashboard: each experiment request
      from a teacher carries a "Create a course for this teacher" action that
      builds the course (chosen experiments, in order) straight into that
      teacher's space, with its join code shown to the owner to pass on; the
      teacher then sets the password himself from the course's Manage panel.
   Course passwords are stored only as a salted hash on the course object —
   never in plain text. Server sync stays on the existing courses table
   (teacher_id, title, exp_ids); join code + password hash are pushed
   best-effort if the table carries those columns, and server-loaded courses
   become joinable by code for students as well. */
if(!Array.isArray(S.enrolledCourses))S.enrolledCourses=[];
let CZ_CUR=null,CZ_MANAGE_ID=null,CZ_SEQ=3000000,CZ_MAN_CERT_TPL="orbita-classic";
function czHash(s){let h=5381;for(let i=0;i<s.length;i++){h=((h<<5)+h+s.charCodeAt(i))|0;}return "h"+(h>>>0).toString(36);}
function czAll(){const out=[];Object.keys(ACCOUNTS).forEach(em=>{const a=ACCOUNTS[em];if(a&&Array.isArray(a.courses))a.courses.forEach(c=>{c._by=em;out.push(c);});});return out;}
function czKey(c){return c?(c.sid?("S:"+c.sid):("L:"+c.id)):"";}
function czByKey(k){if(!k)return null;return czAll().find(c=>czKey(c)===k)||null;}
function czByCode(code){if(!code)return null;const n=String(code).trim().toUpperCase();if(!n)return null;return czAll().find(c=>(c.code||"").toUpperCase()===n)||null;}
function czGenCode(){const A="ABCDEFGHJKMNPQRSTUVWXYZ23456789";let code="";do{let r="";for(let i=0;i<6;i++)r+=A[Math.floor(Math.random()*A.length)];code="IL-"+r;}while(czByCode(code));return code;}
function czMine(c){return !!((SESSION.mode==="user"||SESSION.mode==="owner")&&c&&((c.teacherId&&SESSION.uid&&c.teacherId===SESSION.uid)||(SESSION.email&&(c._by===SESSION.email||c.by===SESSION.email))));}
function czHasPassword(c){return !!(c&&(c.hasPassword||c.passH));}
function czEnrolled(key){return (S.enrolledCourses||[]).some(e=>e.key===key);}
function czDoneCount(c){let d=0;(c.exps||[]).forEach(n=>{if(S.done&&S.done.has(n))d++;});return d;}
function czEnsureCodes(){
  /* Only a teacher's own not-yet-synced local course gets a provisional
     code. A joined student's course object must never invent one: the real
     code is server-held and is returned only to the teacher/owner. */
  try{czAll().forEach(c=>{if(!c.code&&!c.sid&&czMine(c))c.code=czGenCode();});}catch(e){}
}
function czPersistEnroll(){
  try{saveCurrentAccount();}catch(e){}
  try{if(typeof sbServerSession==="function"&&sbServerSession()&&typeof SB!=="undefined"&&SB)SB.auth.updateUser({data:{enrolled_courses:S.enrolledCourses||[]}}).catch(()=>{});}catch(e){}
}
async function czSyncServerFields(c){
  if(!c||!c.sid||typeof sbServerSession!=="function"||!sbServerSession()||typeof SB==="undefined"||!SB)return false;
  const patch={
    course_type:c.type||"platform",org_name:c.org||null,description:c.desc||null,
    cert_logo_url:c.certLogo||null,cert_template:c.certTpl||"orbita-classic",
    cert_signatory:c.certSign||null,org_logo_url:c.orgLogo||null
  };
  const secure=await sbSecureRpc("update_course_settings",{p_course:c.sid,p_patch:patch});
  if(secure.error){if(window.console)console.error("[course-settings] update failed:",secure.error);return false;}
  if(secure.data)sbCourseObject(secure.data,c);
  return true;
}
async function czCreateServerCourse(c,password,teacherId){
  if(!c||typeof sbServerSession!=="function"||!sbServerSession())return{ok:false};
  const secure=await sbSecureRpc("create_course",{
    p_title:c.title,p_exp_ids:c.exps||[],p_course_type:c.type||"platform",
    p_org_name:c.org||null,p_description:c.desc||null,
    p_cert_logo_url:c.certLogo||null,p_cert_template:c.certTpl||"orbita-classic",
    p_cert_signatory:c.certSign||null,p_password:password||null,
    p_teacher_id:teacherId||null
  });
  if(secure.error)return{ok:false,error:secure.error};
  if(secure.data)sbCourseObject(secure.data,c);
  c.hasPassword=!!password;if(password){c.passH="";c.passSalt="";}
  return{ok:true};
}
function czStudentsOf(c){
  const key=czKey(c),out=[];
  Object.keys(ACCOUNTS).forEach(em=>{
    const a=ACCOUNTS[em];if(!a)return;
    const lists=[];
    if(a.progress&&Array.isArray(a.progress.enrolledCourses))lists.push(a.progress.enrolledCourses);
    if(Array.isArray(a.enrolled))lists.push(a.enrolled);
    if(em===SESSION.email&&Array.isArray(S.enrolledCourses))lists.push(S.enrolledCourses);
    if(lists.some(l=>l.some(e=>e&&(e.key===key||(c.code&&e.code===c.code)))))out.push({email:(em.indexOf("@")>=0?em:""),name:(LANG==="en"?(a.nameEn||a.name):a.name)||em,pic:(a.profile&&a.profile.pic)||"",nick:(a.profile&&a.profile.nick)||"",frame:(typeof frameOfAccount==="function")?frameOfAccount(a):""});
  });
  return out;
}
/* ---------- the Home zone: one area for teachers' courses, for everyone signed in ---------- */
function czCourseCard(c,showCode){
  const tot=(typeof c.expCount==="number")?c.expCount:(c.exps||[]).length;
  const joined=czEnrolled(czKey(c));
  const custom=c.type==="custom";
  const chip=custom?`<span class="chip l1">${T("كورس متكامل","Integrated course")}</span>`:`<span class="chip l0">${AR(tot)} ${T("تجربة","experiments")}</span>`;
  const byline=c.org?`<b>🏛 ${escHTML(c.org)}</b><br><span class="small">${T("كورس من إعداد:","Course by:")} ${escHTML(c.byName||"")}</span>`:`${T("كورس من إعداد:","Course by:")} ${escHTML(c.byName||"")}`;
  return `<div class="card"><div class="row between"><b>${escHTML(c.title||"")}</b>${chip}</div><p class="small" style="margin-top:4px">${byline}</p><div class="row" style="margin-top:6px;gap:6px;flex-wrap:wrap">${czHasPassword(c)?`<span class="chip l1">🔒 ${T("مقفول بكلمة سر","Password-locked")}</span>`:`<span class="chip l0">${T("بالكود فقط","Code only")}</span>`}${joined?`<span class="chip l0">✓ ${T("منضم","Joined")}</span>`:""}${(typeof econChip==="function")?econChip(c):""}${showCode&&c.code?`<span class="chip" dir="ltr">${escHTML(c.code)}</span>`:""}</div><button class="btn block" data-course="${escHTML(czKey(c))}" style="margin-top:8px">${joined?T("افتح الكورس — كمّل من حيث وقفت","Open the course — continue where you left off"):T("افتح الكورس","Open the course")}</button></div>`;
}
function czMemberCount(c){const l=czStudentsOf(c).length;return Math.max(l,(c&&c._srvMembers)||0);}
function czZone(){
  const box=document.getElementById("homeTeacher");if(!box)return;
  const signed=(SESSION.mode==="user"||SESSION.mode==="owner");
  box.style.display=signed?"block":"none";
  if(!signed)return;
  czEnsureCodes();
  const teacher=canTeacher();
  const set=(id,txt)=>{const el=document.getElementById(id);if(el)el.textContent=txt;};
  set("htTitle",T("كورسات المنظمات","Organization courses"));
  set("htChip",teacher?T("مساحة المنظمات","Organizations workspace"):T("كورسات خاصة","Private courses"));
  set("htDesc",teacher
    ?T("ابنِ كورسًا من تجارب المختبر وابعث كود الانضمام لطلابك.","Build a course from lab experiments and send your students the join code.")
    :T("كورسات يرتّبها لك معلمك من تجارب المختبر.","Courses your teacher arranges for you from lab experiments."));
  const hb=document.getElementById("homeTeacherBtn");
  if(hb){hb.style.display=teacher?"":"none";hb.textContent=T("افتح مساحة المنظمات","Open the organizations workspace");}
  set("jcH",T("البحث عن كورس","Find a course"));
  set("jcDesc",T("اكتب كود الكورس من معلمك واضغط «بحث».","Enter your teacher's course code and press Search."));
  set("jcCodeLbl",T("كود الكورس","Course code"));
  const jcPh=document.getElementById("jcCode");if(jcPh)jcPh.placeholder=T("اكتب كود الكورس","Enter the course code");
  set("jcPassLbl",T("كلمة سر الكورس (لو الكورس مقفول)","Course password (if the course is locked)"));
  set("jcJoin",T("انضم للكورس","Join the course"));
  const list=document.getElementById("homeCourses");
  if(list){
    /* while the server courses fetch is in flight (or failed), an empty
       local list means «not loaded yet» — show loading / retry, never a
       silently blank area that reads as «there are no courses» */
    const listPending=!CZ_LIST.loaded&&(CZ_LIST.failed||czListPending());
    if(teacher){
      const cs=visibleCourses();
      list.innerHTML=cs.length?("<h2 class=\"secttl\">"+T("كورساتي الخاصة","My private courses")+"</h2>"+safeMap(cs,c=>czCourseCard(c,true)).join(""))
        :(listPending?(CZ_LIST.failed
          ?`<div class="card"><p class="small">${T("تعذّر تحميل الكورسات من السيرفر — راجع اتصالك وحاول تاني.","Courses could not be loaded from the server — check your connection and try again.")}</p><button class="btn sm" id="czListRetry" style="margin-top:8px">${T("↻ إعادة تحميل الكورسات","↻ Reload courses")}</button></div>`
          :`<div class="card" aria-busy="true"><div class="skl skl-line" style="width:55%"></div><div class="skl skl-line" style="margin-top:10px"></div><div class="skl skl-line" style="margin-top:8px;width:82%"></div><p class="small" style="margin-top:10px">${T("جارٍ تحميل الكورسات من السيرفر…","Loading courses from the server…")}</p></div>`):"");
      const lrb=document.getElementById("czListRetry");if(lrb)lrb.onclick=()=>czRetryListFetch();
      list.querySelectorAll("[data-course]").forEach(b=>{b.onclick=()=>openCourse(b.dataset.course);});
    }else{
      /* SCOPED LISTING: this area must never enumerate every course to
         every signed-in user. A student sees here only courses that are
         THEIRS (they teach them); the courses they joined live in the
         «Courses you joined» section below, with their progress — so the
         whole area shows joined ∪ taught and nothing else. Every other
         course is discoverable ONLY by entering its code in the search
         above (czByCode still resolves against the full local catalog,
         which is what makes code discovery work without listing). */
      const cs=czAll().filter(c=>czMine(c)&&!czEnrolled(czKey(c)));
      list.innerHTML=cs.length?("<h2 class=\"secttl\">"+T("كورسات المنظمات","Organization courses")+"</h2>"+safeMap(cs,c=>czCourseCard(c,false)).join(""))
        :(listPending?(CZ_LIST.failed
          ?`<div class="card"><p class="small">${T("تعذّر تحميل الكورسات من السيرفر — راجع اتصالك وحاول تاني.","Courses could not be loaded from the server — check your connection and try again.")}</p><button class="btn sm" id="czListRetry" style="margin-top:8px">${T("↻ إعادة تحميل الكورسات","↻ Reload courses")}</button></div>`
          :`<div class="card" aria-busy="true"><div class="skl skl-line" style="width:55%"></div><div class="skl skl-line" style="margin-top:10px"></div><div class="skl skl-line" style="margin-top:8px;width:82%"></div><p class="small" style="margin-top:10px">${T("جارٍ تحميل الكورسات من السيرفر…","Loading courses from the server…")}</p></div>`):"");
      const lrb2=document.getElementById("czListRetry");if(lrb2)lrb2.onclick=()=>czRetryListFetch();
      list.querySelectorAll("[data-course]").forEach(b=>{b.onclick=()=>openCourse(b.dataset.course);});
    }
  }
  const en=document.getElementById("homeEnrolled");
  if(en){
    const es=S.enrolledCourses||[];
    en.innerHTML=es.length?("<h2 class=\"secttl\">"+T("كورسات انضممت إليها","Courses you joined")+"</h2>"+safeMap(es,e=>{
      const c=czByKey(e.key);
      if(!c)return `<div class="card"><b>${escHTML(e.title||"")}</b><p class="small" style="margin-top:4px">${T("الكورس ده لم يعد متاحًا.","This course is no longer available.")}</p><button class="btn sm" data-czleave="${escHTML(e.key)}" style="margin-top:6px">${T("إزالة من قائمتي","Remove from my list")}</button></div>`;
      const tot=(c.exps||[]).length,dn=czDoneCount(c);
      if(c.type==="custom"){
        return `<div class="card"><div class="row between"><b>${escHTML(c.title||"")}</b><span class="chip l1">${T("كورس متكامل","Integrated course")}</span></div><p class="small" style="margin-top:4px">${c.org?`<b>🏛 ${escHTML(c.org)}</b><br>${T("كورس من إعداد:","Course by:")} ${escHTML(c.byName||"")}`:T("كورس:","Course by:")+" "+escHTML(c.byName||"")}</p><p class="small" style="margin-top:6px">${T("محاضرات فيديو ونظريات مكتوبة — تقدّمك بيبان جوه الكورس نفسه.","Video lectures and written theory lessons — your progress shows inside the course itself.")}</p><div class="row" style="margin-top:10px;gap:8px"><button class="btn primary grow" data-course="${escHTML(czKey(c))}">${T("افتح الكورس","Open the course")}</button><button class="btn sm" data-czleave="${escHTML(e.key)}">${T("مغادرة","Leave")}</button></div></div>`;
      }
      return `<div class="card"><div class="row between"><b>${escHTML(c.title||"")}</b><span class="chip l0">${AR(dn)} / ${AR(tot)} ${T("منجزة","done")}</span></div><p class="small" style="margin-top:4px">${c.org?`<b>🏛 ${escHTML(c.org)}</b><br>`:""}${T("كورس:","Course by:")} ${escHTML(c.byName||"")}</p><div class="czbar" style="margin-top:8px"><i style="width:${tot?Math.round(dn/tot*100):0}%"></i></div><div class="row" style="margin-top:10px;gap:8px"><button class="btn primary grow" data-course="${escHTML(czKey(c))}">${T("افتح الكورس","Open the course")}</button><button class="btn sm" data-czleave="${escHTML(e.key)}">${T("مغادرة","Leave")}</button></div></div>`;
    }).join("")):"";
    en.querySelectorAll("[data-course]").forEach(b=>{b.onclick=()=>openCourse(b.dataset.course);});
    en.querySelectorAll("[data-czleave]").forEach(b=>{b.onclick=()=>{const gone=czByKey(b.dataset.czleave);S.enrolledCourses=(S.enrolledCourses||[]).filter(x=>x.key!==b.dataset.czleave);czPersistEnroll();try{if(gone&&gone.sid&&typeof sbServerSession==="function"&&sbServerSession()&&typeof SB!=="undefined"&&SB)SB.from("course_members").delete().eq("course_id",gone.sid).eq("user_id",SESSION.uid).then(r=>{if(r&&r.error)console.error("[course-leave] course_members delete failed:",r.error);},e=>{console.error("[course-leave] course_members delete failed:",e);});}catch(e){}czZone();};});
  }
}
renderTeacherHome=function(){try{czZone();}catch(e){}};
/* ---------- join by code (+ password) ---------- */
(function(){
  const b=document.getElementById("jcJoin");if(!b)return;
  b.onclick=()=>{
    if(b.disabled)return;
    b.disabled=true;
    (async()=>{
    const msg=document.getElementById("jcMsg");
    const say=t=>{if(msg)msg.textContent=t;};
    if(!((SESSION.mode==="user"||SESSION.mode==="owner"))){say(T("الانضمام للكورسات محتاج حساب مسجل — الزائر ما بيتحفظلوش تقدم.","Joining a course needs a registered account — guest progress is not saved."));return;}
    const codeEl=document.getElementById("jcCode");
    const code=((codeEl&&codeEl.value)||"").trim().toUpperCase();
    if(!code){say(T("اكتب كود الكورس الأول.","Enter the course code first."));return;}
    const pwEl=document.getElementById("jcPass");
    const pw=(pwEl&&pwEl.value)||"";
    let c=null;
    try{if(typeof JC_FOUND!=="undefined"&&JC_FOUND&&JC_FOUND._previewCode===code)c=JC_FOUND;}catch(e){}
    if(!c)c=czByCode(code);

    const finishSecure=(data)=>{
      const status=data&&data.status;
      const row=data&&data.course;
      if(status==="course_not_found"){say(T("الكود ده مش موجود — راجعه مع معلمك وحاول تاني.","That code was not found — check it with your teacher and try again."));return true;}
      if(status==="password_required"){say(T("الكورس ده مقفول بكلمة سر — اكتب كلمة السر اللي اداهالك معلمك.","This course is locked with a password — enter the password your teacher gave you."));return true;}
      if(status==="wrong_password"){say(T("كلمة السر غلط — راجعها مع معلمك وحاول تاني.","Wrong password — check it with your teacher and try again."));return true;}
      if((status==="joined"||status==="already_member"||status==="own_course")&&row){
        const merged=sbMergeServerCourse(row)||c;
        const key=czKey(merged);
        if(status!=="own_course"&&!czEnrolled(key)){
          S.enrolledCourses.push({key:key,code:code,title:merged.title||"",byName:merged.byName||""});
          czPersistEnroll();
        }
        if(pwEl)pwEl.value="";
        say(status==="own_course"
          ?T("ده كورسك أنت — فتحته لك.","This is your own course — opening it for you.")
          :status==="already_member"
            ?T("أنت منضم للكورس ده أصلًا — فتحته لك.","You already joined this course — opening it.")
            :T("انضممت للكورس بنجاح — فتحته لك دلوقتي.","You joined the course — opening it now."));
        czZone();openCourse(key);return true;
      }
      return false;
    };

    /* Secure path: the server checks code + password + paid unlock and
       writes the membership. It runs even when the course is not in the
       local catalog, so a student never needs the full course list. */
    if(typeof sbServerSession==="function"&&sbServerSession()){
      say(T("بنثبّت انضمامك على السيرفر…","Recording your membership on the server…"));
      let secure=await sbSecureRpc("join_course",{p_code:code,p_password:pw||null});
      if(secure.error){
          const m=String((secure.error&&secure.error.message)||secure.error||"");
          say(/rate_limited/i.test(m)
            ?T("محاولات كتير غلط في وقت قصير — استنى شوية وحاول تاني.","Too many wrong attempts in a short time — wait a little and try again.")
            :T("ما قدرناش نثبّت انضمامك على السيرفر — راجع اتصالك وحاول تاني.","We could not record your membership on the server — check your connection and try again."));
          return;
        }
        if(secure.data&&secure.data.status==="payment_required"){
          const gateCourse=secure.data.course?sbCourseObject(secure.data.course,c||{}):c;
          if(gateCourse&&typeof econGateJoin==="function"){
            const proceed=await econGateJoin(gateCourse);
            if(!proceed)return;
            secure=await sbSecureRpc("join_course",{p_code:code,p_password:pw||null});
            if(secure.error){say(T("ما قدرناش نثبّت انضمامك على السيرفر — راجع اتصالك وحاول تاني.","We could not record your membership on the server — check your connection and try again."));return;}
          }else{
            say(T("الكورس ده مدفوع — افتحه بالجيمز الأول وبعدين انضم.","This course is paid — unlock it with gems first, then join."));
            return;
          }
        }
      if(finishSecure(secure.data))return;
      say(T("ما قدرناش نثبّت انضمامك على السيرفر — راجع اتصالك وحاول تاني.","We could not record your membership on the server — check your connection and try again."));
      return;
    }

    if(!c){say(T("الكود ده مش موجود — راجعه مع معلمك وحاول تاني.","That code was not found — check it with your teacher and try again."));return;}
    const key=czKey(c);
    if(czMine(c)){say(T("ده كورسك أنت — فتحته لك.","This is your own course — opening it for you."));openCourse(key);return;}
    if(czEnrolled(key)){say(T("أنت منضم للكورس ده أصلًا — فتحته لك.","You already joined this course — opening it."));openCourse(key);return;}
    if(c.passH){
      if(!pw){say(T("الكورس ده مقفول بكلمة سر — اكتب كلمة السر اللي اداهالك معلمك.","This course is locked with a password — enter the password your teacher gave you."));return;}
      if(czHash(pw+"|"+(c.passSalt||c.code||""))!==c.passH){say(T("كلمة السر غلط — راجعها مع معلمك وحاول تاني.","Wrong password — check it with your teacher and try again."));return;}
    }
    if(typeof econGateJoin==="function"){
      const proceed=await econGateJoin(c);
      if(!proceed)return;
    }
    /* Local-only course (no server session): enrolment is local. */
    S.enrolledCourses.push({key:key,code:c.code||code,title:c.title||"",byName:c.byName||""});
    czPersistEnroll();
    if(pwEl)pwEl.value="";
    say(T("انضممت للكورس بنجاح — فتحته لك دلوقتي.","You joined the course — opening it now."));
    czZone();
    openCourse(key);
    })().catch(()=>{}).finally(()=>{b.disabled=false;});
  };
})();
/* ---------- the course screen: an ordered path with the student's own progress ---------- */
openCourse=function(arg){
  let c=null;
  if(typeof arg==="string")c=czByKey(arg);
  if(!c&&arg!=null)c=czAll().find(x=>x.id===+arg)||null;
  if(!c)return;
  CZ_CUR=czKey(c);
  try{sessionStorage.setItem("il_course_key",CZ_CUR);}catch(e){}
  showScreen("scr-course");
  renderCourseScreen();
};
function renderCourseScreen(){
  const body=document.getElementById("csBody");if(!body)return;
  const back=document.getElementById("csBack");if(back)back.textContent=T("→ الرئيسية","← Home");
  if(!CZ_CUR){try{CZ_CUR=sessionStorage.getItem("il_course_key");}catch(e){}}
  const c=CZ_CUR?czByKey(CZ_CUR):null;
  if(!c){
    body.innerHTML=`<div class="card"><h2 style="margin-top:0">${T("الكورس مش متاح","Course unavailable")}</h2><p class="small">${T("الكورس ده مش موجود أو اتحذف. ارجع وافتح كورسًا من قسم «الكورسات».","This course does not exist or was deleted. Go back and open a course from the Courses section.")}</p><button class="btn primary block" id="csGoHome">${T("ارجع للرئيسية","Back to Home")}</button></div>`;
    const g=document.getElementById("csGoHome");if(g)g.onclick=()=>showScreen("scr-home");
    return;
  }
  const key=czKey(c),mine=czMine(c),owner=isOwnerSession(),enrolled=czEnrolled(key);
  if(!mine&&!owner&&!enrolled){
    body.innerHTML=`<div class="card"><h2 style="margin-top:0">${escHTML(c.title||"")}</h2><p class="small">${T("كورس من إعداد:","Course by:")} ${escHTML(c.byName||"")} — ${AR((c.exps||[]).length)} ${T("تجربة","experiments")}</p>${(typeof econGateHTML==="function")?econGateHTML(c):""}<p style="margin-top:10px">${T("الكورس ده خاص بطلاب هذه المنظمة. لو أنت من طلابها، انضم بكود الكورس (وكلمة السر لو مقفول) من قسم «الكورسات»، وبعدها هيفتح لك هنا بمحتواه مرتبًا خطوة بخطوة.","This course is private to this organization's students. If you are one of them, join with the course code (and password if locked) from the Courses section — then it opens here with its content ordered step by step.")}</p><button class="btn primary block" id="csGoHome">${T("ارجع للرئيسية للانضمام","Back to Home to join")}</button></div>`;
    const g=document.getElementById("csGoHome");if(g)g.onclick=()=>showScreen("scr-home");
    return;
  }
  const exps=(c.exps||[]).filter(n=>CATALOG.find(e=>e.n===n));
  const dn=exps.filter(n=>S.done&&S.done.has(n)).length;
  const next=exps.find(n=>!(S.done&&S.done.has(n))&&expVisible(n));
  const students=mine?czStudentsOf(c):[];
  body.innerHTML=
   `<div class="card">
      <div class="row between"><h2 style="margin:0">${escHTML(c.title||"")}</h2><span class="chip l0">${AR(exps.length)} ${T("تجربة","experiments")}</span></div>
      <p class="small" style="margin-top:6px">${T("كورس من إعداد:","Course by:")} ${escHTML(c.byName||"")} ${czHasPassword(c)?`· <span class="chip l1">${T("مقفول بكلمة سر","Password-locked")}</span>`:`· <span class="chip l0">${T("بالكود فقط","Code only")}</span>`}</p>
      ${mine?`<p class="small" style="margin-top:10px">${T("كود الانضمام اللي تبعته لطلابك:","The join code you send your students:")}</p><div class="czcoderow"><div class="czcode">${escHTML(c.code||"—")}</div><button class="btn sm" data-czcopy="${escHTML(c.code||"")}">${T("نسخ الكود","Copy code")}</button></div><p class="small" style="margin-top:6px">${T("انضم لحد دلوقتي:","Joined so far:")} <b>${AR(czMemberCount(c))}</b> ${T("طالب — تغيير كلمة السر أو الكود من «إدارة» الكورس في مساحة المعلم، والطلاب المنضمون أصلًا مش هيتأثروا.","students — change the password or code from the course's Manage panel in the Teacher Space; already-enrolled students are not affected.")}</p><button class="btn block" id="csManage" style="margin-top:8px">${T("إدارة الكورس في مساحة المعلم","Manage the course in the Teacher Space")}</button>`:""}
      <h3 style="margin-top:16px">${T("تقدّمك في الكورس","Your progress in this course")}</h3>
      <div class="czbar"><i style="width:${exps.length?Math.round(dn/exps.length*100):0}%"></i></div>
      <p class="small" style="margin-top:6px">${AR(dn)} ${T("من","of")} ${AR(exps.length)} ${T("تجارب أنجزتها في الكورس ده.","experiments completed in this course.")}</p>
      ${next?`<button class="btn primary block" id="csNext" style="margin-top:8px">${dn?T("كمّل من حيث وقفت: تجربة ","Continue where you left off: experiment "):T("ابدأ الكورس: تجربة ","Start the course: experiment ")}${AR(next)} — ${escHTML(expTitle(next))}</button>`:`<p style="margin-top:10px"><span class="chip l0">${T("أنجزت كل تجارب الكورس — برافو عليك!","You completed every experiment in this course — well done!")}</span></p>`}
    </div>
    <div class="card">
      <h2 style="margin-top:0">${T("مسار الكورس — بالترتيب","Course path — in order")}</h2>
      ${safeMap(exps,(n,i)=>{
        const e=CATALOG.find(x=>x.n===n)||{lvl:0};
        const done=S.done&&S.done.has(n),vis=expVisible(n),isNext=next===n;
        return `<div class="owrow"><span class="czbadge ${done?"done":isNext?"next":""}">${done?"✓":AR(i+1)}</span><span class="grow"><b>${escHTML(expTitle(n))}</b> <span class="chip l${e.lvl}">${LVL[e.lvl]}</span> ${done?`<span class="chip l0">${T("أنجزتها","Completed")}</span>`:isNext?`<span class="chip l1">${T("التالية","Next")}</span>`:vis?"":`<span class="chip l2">${T("مخفية مؤقتًا","Temporarily hidden")}</span>`}</span><button class="btn sm" data-czexp="${n}" ${vis?"":"disabled"}>${T("افتح التجربة","Open experiment")}</button></div>`;
      }).join("")}
    </div>`;
  body.querySelectorAll("[data-czexp]").forEach(b=>{b.onclick=()=>openExp(+b.dataset.czexp);});
  const nx=document.getElementById("csNext");if(nx&&next)nx.onclick=()=>openExp(next);
  const mg=document.getElementById("csManage");if(mg)mg.onclick=()=>{showScreen("scr-teacher");czOpenManage(c.id);};
}
/* ---------- teacher space: labels, my-courses list with codes, manage panel ---------- */
function czTeacherLabels(){
  const set=(id,txt)=>{const el=document.getElementById(id);if(el)el.textContent=txt;};
  set("tcHowH",T("إزاي مساحة المعلم بتشتغل؟","How the Teacher Space works"));
  const hl=document.getElementById("tcHowList");
  if(hl)hl.innerHTML=[
    T("بتعمل كورس خاص: عنوان + تجارب من الـ١٢٠ بالترتيب اللي يعجبك، ولو حابب تحط له كلمة سر.","You build a private course: a title + experiments from the 120 in your order, plus a password if you want one."),
    T("الكورس بيظهر في قسم «الكورسات» — وبيتولّد له كود انضمام خاص بيه.","The course appears in the Courses section — with its own generated join code."),
    T("بتبعت الكود (وكلمة السر لو حطيتها) لطلابك بأي طريقة — واتساب، في الفصل، أي وسيلة.","You send the code (and the password, if set) to your students by any channel — WhatsApp, in class, anything."),
    T("كل طالب بيكتب الكود في نفس القسم، فينضم للكورس ويمشي فيه بالترتيب خطوة بخطوة، وتقدّمه بيتحفظ في حسابه.","Each student enters the code in that same section, joins the course, and follows it in order, step by step — with progress saved to his account.")
  ].map(t=>`<li>${t}</li>`).join("");
  set("tcPassLbl",T("كلمة سر الكورس (اختياري)","Course password (optional)"));
  const ph=document.getElementById("tcPass");if(ph)ph.placeholder=T("اتركها فاضية لو الكورس بالكود بس","Leave empty for a code-only course");
  const np2=document.getElementById("tcNewPass");if(np2)np2.placeholder=T("كلمة سر جديدة","New password");
  set("tcPassHint",T("الانضمام بكود الكورس، وكلمة السر لو حطيتها.","Students join with the course code, plus this password if set."));
  set("tcManH",T("إدارة الكورس","Manage course"));
  set("tcNewPassLbl",T("تعيين / تغيير كلمة السر","Set / change the password"));
  set("tcManSavePass",T("حفظ كلمة السر","Save password"));
  set("tcManClearPass",T("إزالة كلمة السر","Remove password"));
  set("tcManRegen",T("كود انضمام جديد","New join code"));
  set("tcManClose",T("إغلاق الإدارة","Close"));
  set("tcManCertH",T("شهادة الكورس","Course certificate"));
  set("tcManCertD",T("الشعار والتصميم والتوقيع اللي بيظهروا على شهادات طلاب الكورس ده.","The logo, design and signatory printed on this course's student certificates."));
  set("tcManCertLogoLbl",T("رابط شعار المنظمة على الشهادة (اختياري)","Organization logo link on the certificate (optional)"));
  set("tcManCertTplLbl",T("تصميم الشهادة:","Certificate design:"));
  set("tcTplMN1",T("أوربيتا الكلاسيكي","Orbita Classic"));
  set("tcTplMN2",T("المنظمة الملكي","Organization Royal"));
  set("tcTplMN3",T("المنظمة البسيط","Organization Minimal"));
  set("tcManCertSignLbl",T("سطر التوقيع (اختياري)","Signatory line (optional)"));
  set("tcManCertSave",T("حفظ إعدادات الشهادة","Save certificate settings"));
  const mcs=document.getElementById("tcManCertSign");if(mcs)mcs.placeholder=T("مثال: مدير الأكاديمية","Example: Academy director");
}
const _rtsCz=renderTeacherSpace;
renderTeacherSpace=function(openId){_rtsCz(openId);try{czTeacherLabels();}catch(e){}};
renderTcMine=function(){
  const m=document.getElementById("tcMine");if(!m)return;
  czEnsureCodes();
  const cs=myCourses();
  /* loaded-flag discipline: the «no course yet» empty state may render ONLY
     after the server courses fetch has COMPLETED with zero rows for me.
     While it is in flight → loading; if it failed → a retry affordance. */
  if(!cs.length&&(CZ_LIST.failed||czListPending())){
    if(CZ_LIST.failed){
      m.innerHTML=`<p class="small">${T("تعذّر تحميل كورساتك من السيرفر — راجع اتصالك وحاول تاني.","Your courses could not be loaded from the server — check your connection and try again.")}</p><button class="btn sm" id="tcMineRetry" style="margin-top:8px">${T("↻ إعادة تحميل الكورسات","↻ Reload courses")}</button>`;
      const rb=document.getElementById("tcMineRetry");if(rb)rb.onclick=()=>czRetryListFetch();
    }else{
      m.innerHTML=`<p class="small">${T("جارٍ تحميل كورساتك من السيرفر…","Loading your courses from the server…")}</p>`;
    }
    return;
  }
  m.innerHTML=cs.length?safeMap(cs,c=>`<div class="owrow"><span class="grow"><b>${escHTML(c.title||"")}</b> <span class="small">${AR((c.exps||[]).length)} ${T("تجربة","experiments")}</span> ${c.code?`<span class="chip" dir="ltr">${escHTML(c.code)}</span>`:""} ${czHasPassword(c)?`<span class="chip l1">${T("بكلمة سر","Password")}</span>`:`<span class="chip l0">${T("بالكود فقط","Code only")}</span>`} ${(typeof econChip==="function")?econChip(c):""}</span><button class="btn sm" data-tcopen="${c.id}">${T("فتح","Open")}</button><button class="btn sm" data-tcman="${c.id}">${T("إدارة","Manage")}</button><button class="btn sm" data-tcdel="${c.id}">${T("حذف","Delete")}</button></div>`).join("")
    :("<p class=\"small\">"+T("لسه ما أنشأتش أي كورس.","You have not created any course yet.")+"</p>");
  m.querySelectorAll("[data-tcopen]").forEach(b=>{b.onclick=()=>openCourse(+b.dataset.tcopen);});
  m.querySelectorAll("[data-tcman]").forEach(b=>{b.onclick=()=>czOpenManage(+b.dataset.tcman);});
  m.querySelectorAll("[data-tcdel]").forEach(b=>{b.onclick=()=>{const cs2=myCourses();const i=cs2.findIndex(c=>c.id===+b.dataset.tcdel);const gone=i>=0?cs2[i]:null;if(i>=0)cs2.splice(i,1);if(gone&&gone.sid&&typeof sbDeleteServerCourse==="function")sbDeleteServerCourse(gone);const d=document.getElementById("tcDetail");if(d)d.innerHTML="";const mg=document.getElementById("tcManage");if(mg)mg.style.display="none";CZ_MANAGE_ID=null;renderTcMine();czZone();};});
};
/* join-code copy buttons (data-czcopy): one delegated handler covers every
   place the code chip is rendered, including re-renders of those panels */
document.addEventListener("click",e=>{
  const b=e.target&&e.target.closest?e.target.closest("[data-czcopy]"):null;
  if(!b)return;
  const code=b.getAttribute("data-czcopy")||"";
  if(!code)return;
  const done=ok=>{const old=b.textContent;b.textContent=ok?T("تم النسخ ✓","Copied ✓"):T("انسخ الكود يدويًا من فوق","Copy the code manually above");setTimeout(()=>{b.textContent=old;},1900);};
  const legacy=()=>{try{const ta=document.createElement("textarea");ta.value=code;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand("copy");}catch(_){} ta.remove();return ok;}catch(_){return false;}};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(()=>done(true),()=>done(legacy()));
  else done(legacy());
});
function czOpenManage(id){
  const c=myCourses().find(x=>x.id===id);if(!c)return;
  CZ_MANAGE_ID=id;
  if(!c.code&&!c.sid)c.code=czGenCode();
  const mg=document.getElementById("tcManage");if(!mg)return;
  mg.style.display="block";
  const students=czStudentsOf(c);
  const body=document.getElementById("tcManBody");
  if(body)body.innerHTML=`<h3 style="margin:0 0 6px">${escHTML(c.title||"")}</h3>
    <p class="small">${T("كود الانضمام (ابعته لطلابك زي ما هو):","Join code (send it to your students exactly as shown):")}</p>
    <div class="czcoderow"><div class="czcode">${escHTML(c.code||"—")}</div><button class="btn sm" data-czcopy="${escHTML(c.code||"")}">${T("نسخ الكود","Copy code")}</button></div>
    <p class="small" style="margin-top:8px">${czHasPassword(c)?T("الكورس مقفول بكلمة سر دلوقتي — الطالب بيكتب الكود وكلمة السر معًا في الرئيسية.","The course is password-locked — students enter the code and the password together on Home."):T("الكورس مفتوح بكود الانضمام بس — أي طالب معاه الكود يقدر ينضم.","The course is open with the join code only — any student with the code can join.")}</p>
    <p class="small" style="margin-top:10px"><b>${T("الطلاب المنضمون:","Enrolled students:")} ${AR(czMemberCount(c))}</b>${(c._srvMembers||0)>students.length?` <span class="small">(${T("العدد الإجمالي من الخادم — يشمل طلابًا انضموا من أجهزة أخرى","total from the server — includes students who joined from other devices")})</span>`:""}</p>
    ${(()=>{const srv=(Array.isArray(c._srvStudents)?c._srvStudents:[]).filter(sv=>!students.some(s=>s.name===sv.name));const all=students.concat(srv);return all.length?all.map(s=>`<div class="owrow">${(typeof anyAvatarHTML==="function")?anyAvatarHTML(s.nick||s.name||"",s.pic||"",30,s.frame||"",s.fx||""):""}<span class="grow"><b>${escHTML(s.name||"")}</b>${s.email?` <span class="small" dir="ltr">${escHTML(s.email)}</span>`:""}</span></div>`).join(""):`<p class="small">${T("لسه محدش انضم — ابعت الكود (وكلمة السر لو فيه) لطلابك.","No one has joined yet — send the code (and the password, if any) to your students.")}</p>`;})()}`;
  const msg=document.getElementById("tcManMsg");if(msg)msg.textContent="";
  const np=document.getElementById("tcNewPass");if(np)np.value="";
  /* certificate settings block: custom (integrated) courses only — the
     values live on the course object and save through czSyncServerFields,
     the same update path as org_name */
  const certBox=document.getElementById("tcManCert");
  if(certBox){
    if(c.type==="custom"){
      certBox.style.display="block";
      const li=document.getElementById("tcManCertLogo");if(li)li.value=c.certLogo||"";
      const si=document.getElementById("tcManCertSign");if(si)si.value=c.certSign||"";
      CZ_MAN_CERT_TPL=["orbita-classic","org-royal","org-minimal"].indexOf(c.certTpl||"")>=0?c.certTpl:"orbita-classic";
      document.querySelectorAll("#tcManCertTplPick [data-mtpl]").forEach(x=>x.classList.toggle("on",x.dataset.mtpl===CZ_MAN_CERT_TPL));
    }else certBox.style.display="none";
  }
  mg.scrollIntoView({behavior:"smooth",block:"center"});
}
(function(){
  const cur=()=>myCourses().find(x=>x.id===CZ_MANAGE_ID);
  const say=t=>{const m=document.getElementById("tcManMsg");if(m)m.textContent=t;};
  const refresh=()=>{if(CZ_MANAGE_ID!=null)czOpenManage(CZ_MANAGE_ID);renderTcMine();czZone();};
  const sp=document.getElementById("tcManSavePass");
  if(sp)sp.onclick=async()=>{const c=cur();if(!c)return;const v=((document.getElementById("tcNewPass")||{}).value||"").trim();if(!v){say(T("اكتب كلمة السر الجديدة الأول.","Type the new password first."));return;}if(v.length<4){say(T("كلمة سر الكورس لازم تكون ٤ أحرف على الأقل.","The course password must be at least 4 characters."));return;}
    if(c.sid&&sbServerSession()){
      const secure=await sbSecureRpc("set_course_password",{p_course:c.sid,p_password:v});
      if(secure.error){say(T("ما اتحفظتش كلمة السر — راجع اتصالك وحاول تاني.","The password was not saved — check your connection and try again."));return;}
      if(secure.data)sbCourseObject(secure.data,c);c.hasPassword=true;c.passH="";c.passSalt="";
      refresh();say(T("اتحفظت كلمة السر — الطلاب الجدد هيدخلوا بيها من دلوقتي.","Password saved — new students will join with it from now on."));return;
    }
    c.passSalt=c.code||"";c.passH=czHash(v+"|"+c.passSalt);c.hasPassword=true;await czSyncServerFields(c);refresh();say(T("اتحفظت كلمة السر — الطلاب الجدد هيدخلوا بيها من دلوقتي.","Password saved — new students will join with it from now on."));};
  const cp=document.getElementById("tcManClearPass");
  if(cp)cp.onclick=async()=>{const c=cur();if(!c)return;
    if(c.sid&&sbServerSession()){
      const secure=await sbSecureRpc("set_course_password",{p_course:c.sid,p_password:null});
      if(secure.error){say(T("ما اتشالتش كلمة السر — راجع اتصالك وحاول تاني.","The password was not removed — check your connection and try again."));return;}
      if(secure.data)sbCourseObject(secure.data,c);c.hasPassword=false;c.passH="";c.passSalt="";
      refresh();say(T("اتشالت كلمة السر — الكورس بقى بكود الانضمام بس.","Password removed — the course is code-only now."));return;
    }
    c.passH="";c.passSalt="";c.hasPassword=false;await czSyncServerFields(c);refresh();say(T("اتشالت كلمة السر — الكورس بقى بكود الانضمام بس.","Password removed — the course is code-only now."));};
  const rg=document.getElementById("tcManRegen");
  if(rg)rg.onclick=async()=>{const c=cur();if(!c)return;
    if(c.sid&&sbServerSession()){
      const secure=await sbSecureRpc("regenerate_course_join_code",{p_course:c.sid});
      if(secure.error){say(T("ما اتولّدش كود جديد — راجع اتصالك وحاول تاني.","A new code was not generated — check your connection and try again."));return;}
      if(secure.data)sbCourseObject(secure.data,c);
      refresh();say(T("اتولّد كود انضمام جديد — الكود القديم وقف، ابعت الجديد لطلابك. كلمة السر زي ما هي، والمنضمون أصلًا لسه جوه الكورس.","A new join code was generated — the old code stopped working; send the new one to your students. The password is unchanged, and students already enrolled stay in the course."));return;
    }
    c.code=czGenCode();await czSyncServerFields(c);refresh();say(T("اتولّد كود انضمام جديد — الكود القديم وقف، ابعت الجديد لطلابك. كلمة السر زي ما هي، والمنضمون أصلًا لسه جوه الكورس.","A new join code was generated — the old code stopped working; send the new one to your students. The password is unchanged, and students already enrolled stay in the course."));};
  const cl=document.getElementById("tcManClose");
  if(cl)cl.onclick=()=>{const mg=document.getElementById("tcManage");if(mg)mg.style.display="none";CZ_MANAGE_ID=null;};
  document.querySelectorAll("#tcManCertTplPick [data-mtpl]").forEach(b=>{b.onclick=()=>{CZ_MAN_CERT_TPL=b.dataset.mtpl;document.querySelectorAll("#tcManCertTplPick [data-mtpl]").forEach(x=>x.classList.toggle("on",x===b));};});
  const csv=document.getElementById("tcManCertSave");
  if(csv)csv.onclick=async()=>{const c=cur();if(!c)return;c.certLogo=(((document.getElementById("tcManCertLogo")||{}).value)||"").trim();c.certTpl=CZ_MAN_CERT_TPL;c.certSign=(((document.getElementById("tcManCertSign")||{}).value)||"").trim();const ok=await czSyncServerFields(c);if(c.sid&&sbServerSession()&&!ok){say(T("ما اتحفظتش إعدادات الشهادة — راجع اتصالك وحاول تاني.","The certificate settings were not saved — check your connection and try again."));return;}say(T("اتحفظت إعدادات شهادة الكورس. الشهادات اللي بتتصدر من دلوقتي هتطلع بالشعار والتصميم والتوقيع دول.","The course certificate settings were saved. Certificates issued from now on will carry this logo, design and signatory."));};
})();
/* course creation: same flow as before, plus join code + optional password */
(function(){
  const cr=document.getElementById("tcCreate");if(!cr)return;
  cr.onclick=async()=>{
    const msg=document.getElementById("tcMsg");
    const title=((document.getElementById("tcTitle")||{}).value||"").trim();
    if(!title){if(msg)msg.textContent=T("اكتب عنوانًا للكورس أولًا.","Write a course title first.");return;}
    if(!tcDraft.length){if(msg)msg.textContent=T("اختر تجربة واحدة على الأقل للكورس.","Choose at least one experiment for the course.");return;}
    const a=curAccount();if(!a)return;
    const pw=(((document.getElementById("tcPass")||{}).value)||"").trim();
    if(pw&&pw.length<4){if(msg)msg.textContent=T("كلمة سر الكورس لازم تكون ٤ أحرف على الأقل — أو سيبها فاضية لكورس بالكود بس.","The course password must be at least 4 characters — or leave it empty for a code-only course.");return;}
    if(cr.dataset.busy)return;cr.dataset.busy="1";
    const c={id:Date.now(),title:title,exps:tcDraft.slice(),by:a.email,byName:(LANG==="en"?(a.nameEn||a.name):a.name)||a.email,code:czGenCode(),passH:"",passSalt:"",hasPassword:!!pw};
    if(pw){c.passSalt=c.code;c.passH=czHash(pw+"|"+c.passSalt);}
    myCourses().push(c);
    tcDraft=[];document.getElementById("tcTitle").value="";const pe=document.getElementById("tcPass");if(pe)pe.value="";
    renderTcPick();renderTcSel();renderTcMine();czZone();
    if(msg)msg.textContent=T("بنعمل الكورس على السيرفر…","Creating the course on the server…");
    let created={ok:false};
    try{created=await czCreateServerCourse(c,pw||null,null);}catch(e){created={ok:false,error:e};}
    delete cr.dataset.busy;
    if(sbServerSession()&&!created.ok){
      const cs2=myCourses();const i=cs2.indexOf(c);if(i>=0)cs2.splice(i,1);
      renderTcMine();czZone();
      if(msg)msg.textContent=T("ما اتعملش الكورس على السيرفر — راجع اتصالك وحاول تاني.","The course was not created on the server — check your connection and try again.");
      return;
    }
    if(msg)msg.textContent=T("اتعمل الكورس بكود الانضمام ","Course created with join code ")+(c.code||"")+T(" — ابعت الكود"," — send the code")+(pw?T(" وكلمة السر"," and the password"):"")+T(" لطلابك، وهيظهر لهم في قسم «الكورسات» ويمشوا فيه بالترتيب."," to your students; it appears for them in the Courses section and they follow it in order.");
    renderTcMine();czZone();
  };
})();
/* ---------- owner: turn a teacher's experiment request into his private course ---------- */
let CZ_OWREQ=-1,CZ_OWDRAFT=[],CZ_OWTITLE=null;
function czOwRender(){
  const w=document.getElementById("owCourseBuilder");if(!w)return;
  if(CZ_OWREQ<0||!(typeof EXP_REQUESTS!=="undefined"&&EXP_REQUESTS[CZ_OWREQ])){w.innerHTML="";return;}
  const r=EXP_REQUESTS[CZ_OWREQ];
  w.innerHTML=`<div style="border:1px solid var(--amber);border-radius:12px;padding:12px;margin-top:10px">
    <h4 style="margin:0 0 6px">${T("إنشاء كورس خاص للمعلم","Create a private course for the teacher")}: ${escHTML(r.byName||"")} — ${T("بناءً على طلبه:","based on the request:")} «${escHTML(r.topic||"")}»</h4>
    <label class="fldlbl" for="owCrTitle">${T("عنوان الكورس","Course title")}</label>
    <input class="fld" id="owCrTitle" type="text" maxlength="60" value="${escHTML(CZ_OWTITLE!=null?CZ_OWTITLE:(r.topic||""))}">
    <p class="small" style="margin-top:8px">${T("اختر التجارب اللي هتتحط في الكورس، بالترتيب اللي هيمشي بيه الطلاب:","Choose the experiments that go into the course, in the order students will follow:")}</p>
    <div>${CZ_OWDRAFT.length?CZ_OWDRAFT.map((n,i)=>`<div class="owrow"><span class="grow"><b>${AR(i+1)}.</b> ${escHTML(expTitle(n))}</span><button class="btn sm" data-owcrm="${i}">✕</button></div>`).join(""):`<span class="small">${T("لسه ما اخترتش تجارب.","No experiments chosen yet.")}</span>`}</div>
    <div style="max-height:220px;overflow-y:auto;margin-top:6px">${CATALOG.filter(e=>expVisible(e.n)).map(e=>`<div class="owrow"><span class="grow"><b>${AR(e.n)}.</b> ${escHTML(expTitle(e.n))}</span><button class="btn sm" data-owcadd="${e.n}">${CZ_OWDRAFT.indexOf(e.n)>=0?T("إزالة","Remove"):T("إضافة","Add")}</button></div>`).join("")}</div>
    <button class="btn primary block" id="owCrCreate" style="margin-top:10px">${T("إنشاء الكورس للمعلم","Create the course for the teacher")}</button>
    <p class="small" id="owCrMsg" style="margin-top:6px"></p>
  </div>`;
  w.querySelectorAll("[data-owcadd]").forEach(b=>{b.onclick=()=>{const ti=document.getElementById("owCrTitle");if(ti)CZ_OWTITLE=ti.value;const n=+b.dataset.owcadd;const i=CZ_OWDRAFT.indexOf(n);if(i>=0)CZ_OWDRAFT.splice(i,1);else CZ_OWDRAFT.push(n);czOwRender();};});
  w.querySelectorAll("[data-owcrm]").forEach(b=>{b.onclick=()=>{const ti=document.getElementById("owCrTitle");if(ti)CZ_OWTITLE=ti.value;CZ_OWDRAFT.splice(+b.dataset.owcrm,1);czOwRender();};});
  const cb=document.getElementById("owCrCreate");
  if(cb)cb.onclick=()=>{
    const msg=document.getElementById("owCrMsg");const say=t=>{if(msg)msg.textContent=t;};
    const title=((document.getElementById("owCrTitle")||{}).value||"").trim();
    if(!title){say(T("اكتب عنوان الكورس.","Write the course title."));return;}
    if(!CZ_OWDRAFT.length){say(T("اختر تجربة واحدة على الأقل.","Choose at least one experiment."));return;}
    const acc=ACCOUNTS[r.by]||Object.values(ACCOUNTS).find(a=>a&&((r.byUid&&a._uid===r.byUid)||a.email===r.by));
    if(!acc){say(T("حساب المعلم مش ظاهر في الجلسة دي — الكورس ما اتعملش.","The teacher's account is not visible in this session — the course was not created."));return;}
    if(!Array.isArray(acc.courses))acc.courses=[];
    const teacherId=acc._uid||r.byUid||null;
    const c={id:Date.now(),title:title,exps:CZ_OWDRAFT.slice(),by:r.by,teacherId:teacherId,byName:r.byName||acc.name||r.by,code:czGenCode(),passH:"",hasPassword:false};
    acc.courses.push(c);
    say(T("بنعمل الكورس على السيرفر…","Creating the course on the server…"));
    (async()=>{
      let created={ok:false};
      if(typeof sbServerSession==="function"&&sbServerSession()&&teacherId){
        try{created=await czCreateServerCourse(c,null,teacherId);}catch(e){created={ok:false,error:e};}
        if(!created.ok){
          const i=acc.courses.indexOf(c);if(i>=0)acc.courses.splice(i,1);
          say(T("ما اتعملش الكورس على السيرفر — راجع اتصالك وحاول تاني.","The course was not created on the server — check your connection and try again."));
          czZone();return;
        }
      }
      CZ_OWDRAFT=[];
      say(T("اتعمل الكورس واتضاف لمساحة المعلم بكود الانضمام ","The course was created and added to the teacher's space with join code ")+(c.code||"")+T(" — بلّغ المعلم بالكود، وهو يقدر يحط كلمة سر للكورس من «إدارة» الكورس في مساحته، وطلابه هينضموا من منطقة «كورسات المنظمات» في الرئيسية."," — tell the teacher the code; he can set a course password from the course's Manage panel in his space, and his students join from the Organization courses area on Home."));
      czZone();
    })();
  };
}
const _fopCz=fillOwnerPanel;
fillOwnerPanel=function(){
  _fopCz();
  try{
    const p=document.getElementById("owCourseFlowP");
    if(p)p.textContent=T("كده بيتم الربط: المعلم يبعت طلب تجربة من مساحته ← أنت تنشئ له كورسًا خاصًا من الطلب ده بالتجارب اللي تختارها ← الكورس بيظهر في مساحة المعلم وفي منطقة «كورسات المنظمات» بالرئيسية ← المعلم يبعت كود الانضمام (ويحط كلمة سر لو حابب من «إدارة» الكورس) ← طلابه بينضموا بالكود ويمشوا في التجارب بالترتيب.","How it connects: the teacher sends an experiment request from his space → you create a private course for him from that request with the experiments you pick → the course appears in his Teacher Space and in the Organization courses area on Home → the teacher sends the join code (and can set a password from the course's Manage panel) → his students join with the code and follow the experiments in order.");
    const rq=document.getElementById("owReqList");
    if(rq)rq.querySelectorAll(".owrow").forEach((row,i)=>{
      const b=document.createElement("button");
      b.className="btn sm";b.style.marginTop="6px";
      b.textContent=T("إنشاء كورس لهذا المعلم","Create a course for this teacher");
      b.onclick=()=>{CZ_OWREQ=i;CZ_OWDRAFT=[];CZ_OWTITLE=null;czOwRender();const w=document.getElementById("owCourseBuilder");if(w)w.scrollIntoView({behavior:"smooth",block:"center"});};
      row.appendChild(b);
    });
  }catch(e){}
};
/* ---------- persistence: enrolments ride the account progress snapshot ---------- */
const _snapCz=snapProgress;
snapProgress=function(){const p=_snapCz();try{p.enrolledCourses=JSON.parse(JSON.stringify(S.enrolledCourses||[]));}catch(e){p.enrolledCourses=[];}return p;};
const _loadCz=loadProgress;
loadProgress=function(p){_loadCz(p);S.enrolledCourses=(p&&Array.isArray(p.enrolledCourses))?p.enrolledCourses.filter(x=>x&&x.key):[];};
/* ---------- server extras: students can discover courses by code; enrolments restored ---------- */
let CZ_EXTRAS_RUN=false;
/* Courses-list fetch state — the SAME loaded-flag discipline as
   lsFetch/qzFetch/certEligibility: CZ_LIST.loaded turns true ONLY when the
   server courses query has COMPLETED (its rows are merged into ACCOUNTS);
   CZ_LIST.failed marks a completed-but-failed fetch. While a server
   session's fetch is still in flight (or has failed), list renders must
   show a loading / retry state — NEVER the «no courses yet» empty state,
   which is reserved for a completed fetch that returned zero rows. In
   local/guest mode there is no server fetch at all: lists are complete
   the moment they render, so the empty state stays honest there. */
let CZ_LIST={loaded:false,failed:false};
function czListPending(){try{return (typeof sbServerSession==="function")&&sbServerSession()&&!CZ_LIST.loaded;}catch(e){return false;}}
/* test hook (harness): the courses-list fetch state, so a cold-render
   simulation can assert loading-vs-empty discipline directly. */
window.__czTest={listState:()=>({loaded:CZ_LIST.loaded,failed:CZ_LIST.failed,pending:czListPending()})};
async function czRetryListFetch(){
  CZ_LIST.failed=false;CZ_LIST.loaded=false;
  try{renderTcMine();}catch(e){}
  try{czZone();}catch(e){}
  try{await czServerExtras(SESSION.uid,isOwnerSession()?"owner":(isTeacherSession()?"teacher":"student"));}
  catch(e){CZ_LIST.failed=true;}
  try{renderTcMine();}catch(e){}
  try{czZone();}catch(e){}
  try{if(currentScreen==="scr-course")renderCourseScreen();}catch(e){}
}
async function czServerExtras(uid,role){
  if(typeof SB==="undefined"||!SB||typeof sbCall!=="function")return;
  try{
    const gu=await sbCall(SB.auth.getUser());
    const md=gu&&gu.data&&gu.data.user&&gu.data.user.user_metadata;
    if(md&&Array.isArray(md.enrolled_courses))md.enrolled_courses.forEach(e=>{if(e&&e.key&&!czEnrolled(e.key))S.enrolledCourses.push(e);});
    if(md&&md.book_pass&&typeof md.book_pass==="object"){if(!S.bookPass||typeof S.bookPass!=="object")S.bookPass={};Object.keys(md.book_pass).forEach(k=>{if(md.book_pass[k]===true)S.bookPass[k]=true;});window.__ORB_BOOK_PASS=S.bookPass;if(window.__ORB_BOOK_GATE_REFRESH)window.__ORB_BOOK_GATE_REFRESH();}if(md&&md.book_unlocks&&typeof md.book_unlocks==="object"){if(!S.bookUnlocks||typeof S.bookUnlocks!=="object")S.bookUnlocks={};["serway","floyd","arduino","hecht","cengel"].forEach(k=>{if(md.book_unlocks[k]===true)S.bookUnlocks[k]=true;});}if(md&&md.book_custom&&typeof md.book_custom==="object"){if(!S.bookCustom||typeof S.bookCustom!=="object")S.bookCustom={};Object.keys(md.book_custom).forEach(k=>{if(Array.isArray(md.book_custom[k]))S.bookCustom[k]=md.book_custom[k];});}
    if(md&&md.book_bench&&typeof md.book_bench==="object"){const srv=(typeof sanitizeBookBench==="function")?sanitizeBookBench(md.book_bench):{};
      if(!S.bookBench||typeof S.bookBench!=="object")S.bookBench={};
      Object.keys(srv).forEach(k=>{const a=S.bookBench[k],b=srv[k];
        if(!a){S.bookBench[k]=b;return;}
        /* merge, never regress: best grade is the max; the table kept
           is the newer one (by timestamp), so work done on either
           device survives */
        const newer=(b.t||0)>=(a.t||0)?b:a;
        S.bookBench[k]={v:newer.v,rows:newer.rows,best:Math.max(a.best||0,b.best||0)||null,
          done:!!(a.done||b.done),t:Math.max(a.t||0,b.t||0),
          att:Math.max(a.att||0,b.att||0),last:(newer.last!=null?newer.last:null)};});
      if(srv._checks){if(!S.bookBench._checks)S.bookBench._checks={};
        Object.keys(srv._checks).forEach(k=>{S.bookBench._checks[k]=true;});}
      window.__ORB_BOOK_BENCH_STATE=S.bookBench;
      if(md.book_quiz&&typeof md.book_quiz==="object"&&typeof sanitizeBookQuiz==="function"){
        const q=sanitizeBookQuiz(md.book_quiz);
        if(!S.bookQuiz||typeof S.bookQuiz!=="object")S.bookQuiz={};
        Object.keys(q).forEach(k=>{const a=S.bookQuiz[k],b=q[k];
          if(!a){S.bookQuiz[k]=b;return;}
          const aPct=a.bestTotal?a.best/a.bestTotal:0,bPct=b.bestTotal?b.best/b.bestTotal:0;
          const newer=(b.t||0)>=(a.t||0)?b:a;
          S.bookQuiz[k]={score:newer.score,total:newer.total,
            best:bPct>=aPct?b.best:a.best,bestTotal:bPct>=aPct?b.bestTotal:a.bestTotal,
            passed:!!(a.passed||b.passed),t:Math.max(a.t||0,b.t||0)};});
        window.__ORB_BOOK_QUIZ=S.bookQuiz;}
      try{saveCurrentAccount();}catch(e){}
      if(window.__ORB_BOOK_GATE_REFRESH)window.__ORB_BOOK_GATE_REFRESH();}
  }catch(e){}
  try{
    const secure=await sbSecureRpc("list_my_courses",{});
    if(secure.error||!Array.isArray(secure.data)){CZ_LIST.failed=true;}
    else{
      CZ_LIST.loaded=true;CZ_LIST.failed=false;
      const srvIds=new Set(secure.data.map(r=>String(r.id)));
      secure.data.forEach(row=>{sbMergeServerCourse(row);});
      /* Accessible-course list is authoritative: a server course absent
         here is deleted or no longer accessible to this account, so it
         leaves local lists. Enrolment entries are kept for the
         membership self-heal below (join by the stored code). */
      Object.keys(ACCOUNTS).forEach(k=>{const a=ACCOUNTS[k];if(a&&Array.isArray(a.courses))a.courses=a.courses.filter(c=>!c.sid||srvIds.has(String(c.sid)));});
    }
  }catch(e){if(!CZ_LIST.loaded)CZ_LIST.failed=true;}
  /* memberships from the server (course_members): restore MY enrolments even
     on a fresh device, and give teachers/owner the true member count of each
     of their courses. Best-effort — local state already covers this device. */
  try{
    const mem=await sbCall(SB.from("course_members").select("course_id").eq("user_id",uid).limit(500));
    const srvIds=new Set();
    if(mem.error)console.error("[course-hydrate] course_members load failed:",mem.error);
    if(!mem.error&&mem.data)mem.data.forEach(row=>{
      srvIds.add(row.course_id);
      const c=czAll().find(x=>x.sid===row.course_id);
      if(c&&!czEnrolled(czKey(c)))S.enrolledCourses.push({key:czKey(c),code:c.code||"",title:c.title||"",byName:c.byName||""});
    });
    /* Self-heal: a course joined locally whose server membership row is
       missing is rejoined through join_course with the code the student
       originally entered. Code-only courses heal silently; a password or
       paid course honestly waits for the student to rejoin with the
       password / unlock. */
    for(const e of (S.enrolledCourses||[])){
      const c=czByKey(e.key);
      const sid=c&&c.sid?c.sid:(e&&typeof e.key==="string"&&e.key.indexOf("S:")===0?e.key.slice(2):null);
      if(sid&&!srvIds.has(sid)){
        const code=(e&&e.code)||(c&&c.code)||"";
        let healed=false;
        if(code){
          const secure=await sbSecureRpc("join_course",{p_code:code,p_password:null});
          if(!secure.error&&secure.data&&(secure.data.status==="joined"||secure.data.status==="already_member")){
            if(secure.data.course)sbMergeServerCourse(secure.data.course);
            healed=true;
          }else if(secure.error)console.error("[course-hydrate] membership self-heal failed:",secure.error);
        }
        if(healed)srvIds.add(sid);
      }
    }
  }catch(e){}
  try{
    if(role==="teacher"||role==="owner"){
      const mine=czAll().filter(c=>c.sid&&(role==="owner"||czMine(c)));
      if(mine.length){
        const rows=await sbCall(SB.from("course_members").select("course_id,user_id").in("course_id",mine.map(c=>c.sid)).limit(2000));
        if(!rows.error&&rows.data){const cnt={};rows.data.forEach(r=>{cnt[r.course_id]=(cnt[r.course_id]||0)+1;});mine.forEach(c=>{c._srvMembers=cnt[c.sid]||0;});
          /* member identities for the teacher's member list: names + profile
             pictures from the profiles table, so a teacher sees WHO joined —
             with a face where the student set one. Best-effort only. */
          try{
            const uids=[...new Set(rows.data.map(r=>r.user_id).filter(Boolean))];
            if(uids.length){
              const pr=await sbCall(SB.from("profiles").select("id,display_name,nickname,avatar_url,frame,role,avatar_fx").in("id",uids.slice(0,500)));
              if(!pr.error&&pr.data){const pmap={};pr.data.forEach(p=>{pmap[p.id]=p;});
                mine.forEach(c=>{c._srvStudents=rows.data.filter(r=>r.course_id===c.sid).map(r=>{const p=pmap[r.user_id];return p?{name:((p.nickname||"").trim())||((p.display_name||"").trim())||"",pic:p.avatar_url||"",nick:(p.nickname||"").trim(),frame:(typeof frameResolve==="function")?frameResolve(p.frame,p.role):(p.frame||""),fx:p.avatar_fx||""}:null;}).filter(Boolean);});}
            }
          }catch(e){}
        }
      }
    }
  }catch(e){}
}
if(typeof sbLoadExtras==="function"){
  const _leCz=sbLoadExtras;
  sbLoadExtras=async function(uid,role){
    await _leCz(uid,role);
    try{await czServerExtras(uid,role);}catch(e){}
    CZ_EXTRAS_RUN=true;
    try{czZone();if(currentScreen==="scr-course")renderCourseScreen();}catch(e){}
    try{if(typeof renderTcMine==="function")renderTcMine();}catch(e){}
  };
}
/* ---------- navigation & language hooks ---------- */
const _ssCz=showScreen;
showScreen=function(id){
  _ssCz(id);
  try{
    if(id==="scr-course"){if(!CZ_CUR)CZ_CUR=sessionStorage.getItem("il_course_key");renderCourseScreen();}
    if(id==="scr-home")czZone();
  }catch(e){}
};
const _rhCz=renderHome;
renderHome=function(){_rhCz();try{czZone();}catch(e){}};
const _alCz=applyLang;
applyLang=function(l){_alCz(l);try{czZone();czTeacherLabels();if(currentScreen==="scr-course")renderCourseScreen();if(currentScreen==="scr-teacher"&&CZ_MANAGE_ID!=null)czOpenManage(CZ_MANAGE_ID);}catch(e){}};
try{czEnsureCodes();czZone();czTeacherLabels();}catch(e){}
