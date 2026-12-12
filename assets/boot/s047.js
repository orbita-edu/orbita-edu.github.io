
"use strict";
/* ================= COURSE QUIZZES — teacher-built MCQ quizzes on the server =================
   Online-only feature on the server tables course_quizzes / course_quiz_results
   (the client writes/reads them through the same Supabase layer as courses):
   - Teacher Space: each of my courses gets a «اختبارات الكورس» panel — quiz
     list (final-exam badge, question count, results count), a builder (title,
     final toggle, optional teacher-set duration in minutes, dynamic MCQ
     questions with 2–6 choices and one marked correct), delete with an
     in-page confirm, and a per-quiz student-results view fetched FRESH.
   - Course screen: enrolled students see the course's quizzes as cards with
     their latest result; «ابدأ الاختبار» opens a focused one-question-at-a-time
     taking view (progress, back/next, تسليم on the last question only). When
     the teacher set duration_min, a visible countdown runs and reaching zero
     auto-submits with the answers given so far. Submitting INSERTs one
     course_quiz_results row, then shows the score and a per-question review.
     Retakes are allowed — every attempt is its own row.
   - Quizzes award NO XP/gems. In local/guest mode (no server session) the
     sections show a clean "online account required" note — no fake data. */
let QZ_TC_KEY=null,QZ_TC_VIEW="list",QZ_TC_QUIZID=null,QZ_DEL_ARM=null;
let QZ_TAKE=null,QZ_TAKE_TIMER=null,QZ_QSEQ=0,QZ_DUR_TOUCHED=false;
let QZ_DATA={}; /* sid -> {quizzes, results (newest first), profiles, t} */
function qzOnline(){try{return (typeof sbServerSession==="function")&&sbServerSession()&&(typeof SB!=="undefined")&&!!SB;}catch(e){return false;}}
function qzFinalBadge(q){return (q&&q.is_final)?` <span class="chip l1">${T("اختبار نهاية الكورس","End-of-course exam")}</span>`:"";}
function qzDurChip(q){return (q&&q.duration_min)?` <span class="chip l0">⏱ ${AR(q.duration_min)} ${T("دقيقة","min")}</span>`:"";}
function qzQCount(q){return (q&&Array.isArray(q.questions))?q.questions.length:0;}
async function qzFetch(sid,force){
  const now=Date.now();
  if(!force&&QZ_DATA[sid]&&(now-QZ_DATA[sid].t)<20000)return QZ_DATA[sid];
  const d={quizzes:[],results:[],profiles:{},t:now,loaded:false};
  QZ_DATA[sid]=d;
  /* Secure fetch: questions arrive WITHOUT correct answers; results are
     own-only for a student and full for the course teacher/owner. */
  const qSecure=await sbSecureRpc("get_course_quizzes",{p_course:sid});
  const rSecure=await sbSecureRpc("get_course_quiz_results",{p_course:sid});
  if(!qSecure.error&&Array.isArray(qSecure.data)){d.quizzes=qSecure.data;d.loaded=true;}
  else if(qSecure.error)console.error("[quiz-fetch] get_course_quizzes failed:",qSecure.error);
  if(!rSecure.error&&Array.isArray(rSecure.data))d.results=rSecure.data;
  else if(rSecure.error)console.error("[quiz-fetch] get_course_quiz_results failed:",rSecure.error);
  try{
    const uids=[...new Set(d.results.map(r=>r.user_id).filter(u=>u&&u!==SESSION.uid))];
    if(uids.length){
      const pr=await sbCall(SB.from("profiles").select("id,display_name,nickname,avatar_url,frame,role,avatar_fx").in("id",uids.slice(0,500)));
      if(!pr.error&&pr.data)pr.data.forEach(p=>{d.profiles[p.id]=p;});
    }
  }catch(e){}
  d.t=Date.now();
  return d;
}
function qzName(d,uid){
  if(uid===SESSION.uid){const a=(typeof curAccount==="function")?curAccount():null;return (a&&((LANG==="en"?(a.nameEn||a.name):a.name)))||T("أنت","You");}
  const p=d.profiles[uid];
  if(p)return ((p.nickname||"").trim())||((p.display_name||"").trim())||T("طالب","Student");
  return T("طالب","Student");
}
function qzMyLatest(d,qid){return d.results.find(r=>r.quiz_id===qid&&r.user_id===SESSION.uid)||null;}
function qzMyAttempts(d,qid){return d.results.filter(r=>r.quiz_id===qid&&r.user_id===SESSION.uid).length;}
function qzQuizStats(d,qid){const rs=d.results.filter(r=>r.quiz_id===qid);return{attempts:rs.length,students:new Set(rs.map(r=>r.user_id)).size};}
function qzDateStr(ts){
  const dt=new Date(ts);if(isNaN(dt))return "";
  return dt.toLocaleDateString(LANG==="en"?"en-GB":"ar-EG",{year:"numeric",month:"short",day:"numeric"})+" · "+dt.toLocaleTimeString(LANG==="en"?"en-GB":"ar-EG",{hour:"2-digit",minute:"2-digit"});
}
/* ---------------- teacher space panel ---------------- */
function qzOpenTcPanel(key,view,quizId){
  QZ_TC_KEY=key;QZ_TC_VIEW=view||"list";QZ_TC_QUIZID=quizId||null;QZ_DEL_ARM=null;
  const c=key?czByKey(key):null;
  if(c&&c.sid)delete QZ_DATA[c.sid];
  const card=document.getElementById("tcQuizCard");
  if(card)card.style.display="block";
  qzRenderTcPanel();
  if(card)setTimeout(()=>{try{card.scrollIntoView({behavior:"smooth",block:"start"});}catch(e){}},60);
}
function qzRenderTcPanel(){
  const body=document.getElementById("tcQuizBody");if(!body)return;
  const setT=(id,txt)=>{const el=document.getElementById(id);if(el)el.textContent=txt;};
  setT("qzTcH",T("اختبارات الكورس","Course quizzes"));
  setT("qzTcClose",T("إغلاق","Close"));
  setT("qzTcIntro",T("هنا اختبارات هذا الكورس ونتائج طلابك: أنشئ اختبارًا (أو اختبار نهاية الكورس) بأسئلة اختيار من متعدد، وطلاب الكورس هيحلّوه من صفحة الكورس، ونتائجهم هتوصلك هنا من السيرفر.","Here are this course's quizzes and your students' results: create a quiz (or an end-of-course exam) with multiple-choice questions; your course students take it from the course page, and their results reach you here from the server."));
  const c=QZ_TC_KEY?czByKey(QZ_TC_KEY):null;
  setT("qzTcCourse",c?((LANG==="en"?"Course: ":"كورس: ")+(c.title||"")):"");
  if(!qzOnline()){
    body.innerHTML=`<p class="small">${T("اختبارات الكورسات ميزة أونلاين — محتاجة حسابًا مسجلًا متصلًا بالسيرفر، عشان الاختبار يتحفظ على السيرفر ويوصل لطلابك ونتائجهم ترجع لك. وضع الزائر أو الحساب المحلي ما بيحفظش اختبارات.","Course quizzes are an online feature — they need a registered account connected to the server, so the quiz is stored on the server, reaches your students, and their results come back to you. Guest mode or a local account does not save quizzes.")}</p>`;
    return;
  }
  if(!c||!c.sid){
    body.innerHTML=`<p class="small">${T("هذا الكورس غير محفوظ على السيرفر بعد، والاختبارات بتتخزن على السيرفر — أعد تحميل الصفحة وافتح الكورس من جديد بعد ما يتزامن مع حسابك الأونلاين.","This course is not saved on the server yet, and quizzes are stored on the server — reload the page and reopen the course once it has synced with your online account.")}</p>`;
    return;
  }
  if(QZ_TC_VIEW==="build"){qzRenderBuilder(body,c);return;}
  if(QZ_TC_VIEW==="results"){qzRenderTcResults(body,c);return;}
  body.innerHTML=`<p class="small">${T("جارٍ التحميل من السيرفر…","Loading from the server…")}</p>`;
  qzFetch(c.sid,false).then(async d=>{
    /* loaded-flag discipline: never render the «no quizzes yet» list from
       an in-flight placeholder — force one real fetch first; a failed
       fetch shows a retry affordance instead of the empty state. */
    if(!d.loaded){try{d=await qzFetch(c.sid,true);}catch(e){}}
    if(QZ_TC_VIEW!=="list")return;
    const cc=QZ_TC_KEY?czByKey(QZ_TC_KEY):null;
    if(!cc||cc.sid!==c.sid)return;
    if(!d.loaded){
      body.innerHTML=`<p class="small">${T("تعذّر تحميل اختبارات الكورس من السيرفر — راجع اتصالك وحاول تاني.","The course quizzes could not be loaded from the server — check your connection and try again.")}</p><button class="btn sm" id="qzTcRetry" style="margin-top:8px">${T("↻ إعادة تحميل الاختبارات","↻ Reload quizzes")}</button>`;
      const rb=document.getElementById("qzTcRetry");
      if(rb)rb.onclick=()=>{delete QZ_DATA[c.sid];qzRenderTcPanel();};
      return;
    }
    qzRenderTcList(body,c,d);
  }).catch(()=>{});
}
function qzRenderTcList(body,c,d){
  const rows=d.quizzes.map(q=>{
    const st=qzQuizStats(d,q.id);
    if(QZ_DEL_ARM===q.id){
      return `<div class="owrow"><span class="grow"><b>${escHTML(q.title||"")}</b><br><span class="small" style="color:var(--red);font-weight:700">${T("متأكد من حذف هذا الاختبار؟ نتائج الطلاب المسجلة عليه هتفضل محفوظة في السيرفر.","Delete this quiz? Students' recorded results stay saved on the server.")}</span></span><button class="btn sm primary" data-qzdelok="${q.id}">${T("نعم، احذف","Yes, delete")}</button><button class="btn sm" data-qzdelno="1">${T("إلغاء","Cancel")}</button></div>`;
    }
    return `<div class="owrow"><span class="grow"><b>${escHTML(q.title||"")}</b>${qzFinalBadge(q)}${qzDurChip(q)}<br><span class="small">${AR(qzQCount(q))} ${T("سؤال","questions")} · ${AR(st.students)} ${T("طالب أجاب","students answered")} · ${AR(st.attempts)} ${T("محاولة","attempts")}</span></span><button class="btn sm primary" data-qzres="${q.id}">${T("نتائج الطلاب","Student results")}</button><button class="btn sm" data-qzdel="${q.id}">${T("حذف","Delete")}</button></div>`;
  }).join("");
  body.innerHTML=(rows||`<p class="small">${T("لسه ما فيش اختبارات في الكورس ده — اعمل أول اختبار لطلابك من الزر اللي تحت.","No quizzes in this course yet — create your students' first quiz with the button below.")}</p>`)
    +`<button class="btn primary block" id="qzNewBtn" style="margin-top:12px">${T("+ اختبار جديد","+ New quiz")}</button>
      <p class="small" id="qzTcMsg" style="margin-top:6px"></p>`;
  const nb=document.getElementById("qzNewBtn");
  if(nb)nb.onclick=()=>{QZ_TC_VIEW="build";QZ_DEL_ARM=null;QZ_DUR_TOUCHED=false;qzRenderTcPanel();};
  body.querySelectorAll("[data-qzres]").forEach(b=>{b.onclick=()=>{QZ_TC_VIEW="results";QZ_TC_QUIZID=b.dataset.qzres;QZ_DEL_ARM=null;qzRenderTcPanel();};});
  body.querySelectorAll("[data-qzdel]").forEach(b=>{b.onclick=()=>{QZ_DEL_ARM=b.dataset.qzdel;qzRenderTcList(body,c,d);};});
  body.querySelectorAll("[data-qzdelno]").forEach(b=>{b.onclick=()=>{QZ_DEL_ARM=null;qzRenderTcList(body,c,d);};});
  body.querySelectorAll("[data-qzdelok]").forEach(b=>{b.onclick=async()=>{
    const msg=document.getElementById("qzTcMsg");
    try{
      const secure=await sbSecureRpc("delete_course_quiz",{p_quiz:b.dataset.qzdelok});
      if(secure.error){if(msg)msg.textContent=sbErrText(secure.error);return;}
    }catch(e){if(msg)msg.textContent=sbErrText(e);return;}
    QZ_DEL_ARM=null;delete QZ_DATA[c.sid];qzRenderTcPanel();
  };});
}
/* ---------------- quiz builder ---------------- */
function qzRenderBuilder(body,c){
  body.innerHTML=`
    <button class="btn sm" id="qzBackList">${T("→ كل الاختبارات","← All quizzes")}</button>
    <label class="fldlbl" for="qzBTitle">${T("عنوان الاختبار","Quiz title")}</label>
    <input class="fld" id="qzBTitle" type="text" maxlength="80" placeholder="${T("مثال: اختبار قصير — قوانين كيرشوف","Example: Short quiz — Kirchhoff's laws")}">
    <label class="qzswitch"><input type="checkbox" id="qzBFinal"><span>${T("اختبار نهاية الكورس","End-of-course exam")}</span></label>
    <label class="fldlbl" for="qzBDur">${T("مدة الاختبار (بالدقائق)","Quiz duration (in minutes)")}</label>
    <input class="fld" id="qzBDur" type="number" min="1" max="600" inputmode="numeric">
    <p class="small" id="qzBDurHint" style="margin-top:4px"></p>
    <div id="qzBQs"></div>
    <button class="btn block" id="qzBAddQ" style="margin-top:12px">${T("+ سؤال جديد","+ Add question")}</button>
    <p class="small" id="qzBErr" style="margin-top:10px;color:var(--red);font-weight:700"></p>
    <button class="btn primary block" id="qzBSave" style="margin-top:6px">${T("حفظ الاختبار","Save the quiz")}</button>`;
  const back=document.getElementById("qzBackList");
  if(back)back.onclick=()=>{QZ_TC_VIEW="list";qzRenderTcPanel();};
  const dur=document.getElementById("qzBDur");
  if(dur)dur.addEventListener("input",()=>{QZ_DUR_TOUCHED=true;});
  const addQ=document.getElementById("qzBAddQ");
  if(addQ)addQ.onclick=()=>qzAddQuestion(body);
  const sv=document.getElementById("qzBSave");
  if(sv)sv.onclick=()=>qzSaveBuilder(body,c);
  /* the builder's error line re-validates live once it is showing: fixing the
     named problem clears it (or updates it to the next problem) with no Save */
  const qzLiveReval=()=>{const e2=document.getElementById("qzBErr");if(e2&&e2.textContent)e2.textContent=qzBuilderValidate(body).err||"";};
  if(!body.dataset.qzLiveWired){body.dataset.qzLiveWired="1";body.addEventListener("input",qzLiveReval);body.addEventListener("change",qzLiveReval);}
  qzAddQuestion(body);
}
function qzDurSuggest(body){
  const dur=document.getElementById("qzBDur"),hint=document.getElementById("qzBDurHint");
  const n=body.querySelectorAll(".qzqb").length;
  const sug=Math.max(1,n*2);
  if(dur&&!QZ_DUR_TOUCHED)dur.value=sug;
  if(hint)hint.textContent=T("المقترح: دقيقتان لكل سؤال = "+AR(sug)+" دقيقة لعدد أسئلتك الحالي. غيّر الرقم براحتك أو امسحه خالص لو مش عايز مؤقّت — من غير مدة، الطالب بيحل من غير عدّاد.","Suggestion: 2 minutes per question = "+sug+" minutes for your current question count. Change the number freely, or clear it for no timer at all — with no duration, students answer with no countdown.");
}
function qzRenumber(body){
  body.querySelectorAll(".qzqb").forEach((qb,i)=>{const n=qb.querySelector(".qzqnum");if(n)n.textContent=T("سؤال ","Question ")+AR(i+1);});
  qzDurSuggest(body);
}
function qzAddChoice(qb){
  const box=qb.querySelector("[data-qchoices]");if(!box||box.children.length>=6)return;
  const row=document.createElement("div");row.className="qzcrow";
  row.innerHTML=`<input type="radio" name="${qb.dataset.qname}"><input class="fld" data-ctext type="text" maxlength="200" placeholder="${T("نص الاختيار","Choice text")}"><button class="btn sm" data-cdel aria-label="✕">✕</button>`;
  const del=row.querySelector("[data-cdel]");
  if(del)del.onclick=()=>{if(box.children.length<=2)return;row.remove();};
  box.appendChild(row);
  const add=qb.querySelector("[data-qaddc]");if(add)add.disabled=box.children.length>=6;
}
function qzAddQuestion(body){
  const box=document.getElementById("qzBQs");if(!box)return;
  const qb=document.createElement("div");qb.className="qzqb";qb.dataset.qname="qzq"+(++QZ_QSEQ);
  qb.innerHTML=`<div class="row between"><b class="qzqnum"></b><button class="btn sm" data-qdel>${T("حذف السؤال","Delete question")}</button></div>
    <label class="fldlbl">${T("نص السؤال","Question text")}</label>
    <textarea class="fld" data-qtext rows="2" maxlength="500" placeholder="${T("اكتب السؤال هنا","Write the question here")}"></textarea>
    <p class="small" style="margin-top:10px">${T("الاختيارات (من ٢ إلى ٦) — علّم الدائرة جنب الإجابة الصحيحة الوحيدة:","Choices (2 to 6) — mark the circle next to the single correct answer:")}</p>
    <div data-qchoices></div>
    <button class="btn sm" data-qaddc style="margin-top:8px">${T("+ اختيار","+ Choice")}</button>`;
  box.appendChild(qb);
  qzAddChoice(qb);qzAddChoice(qb);qzAddChoice(qb);qzAddChoice(qb);
  const add=qb.querySelector("[data-qaddc]");if(add)add.onclick=()=>qzAddChoice(qb);
  const del=qb.querySelector("[data-qdel]");if(del)del.onclick=()=>{qb.remove();qzRenumber(body);};
  qzRenumber(body);
}
/* The quiz builder's ONE validation, shared by Save and by the live
   re-validation listener: returns {err} with the first problem found, or the
   collected {title,questions,dur,isFinal} when everything is valid. */
function qzBuilderValidate(body){
  const title=((document.getElementById("qzBTitle")||{}).value||"").trim();
  if(!title)return{err:T("اكتب عنوان الاختبار أولًا.","Write the quiz title first.")};
  const qblocks=[...body.querySelectorAll(".qzqb")];
  if(!qblocks.length)return{err:T("أضف سؤالًا واحدًا على الأقل.","Add at least one question.")};
  const questions=[];let bad=0;
  qblocks.forEach((qb,qi)=>{
    qb.classList.remove("qzbad");
    const qtext=((qb.querySelector("[data-qtext]")||{}).value||"").trim();
    const rows=[...qb.querySelectorAll(".qzcrow")].map(r=>({t:((r.querySelector("[data-ctext]")||{}).value||"").trim(),ok:!!(r.querySelector("input[type=radio]")||{}).checked}));
    const nonEmpty=rows.filter(x=>x.t);
    const marked=rows.findIndex(x=>x.ok);
    const seenC=new Set();let dupC=false;nonEmpty.forEach(x=>{const k=x.t.toLowerCase();if(seenC.has(k))dupC=true;seenC.add(k);});
    if(!qtext||nonEmpty.length<2||marked<0||!rows[marked].t||dupC){bad=qi+1;qb.classList.add("qzbad");return;}
    questions.push({q:qtext,choices:nonEmpty.map(x=>x.t),correct:nonEmpty.findIndex(x=>x.ok)});
  });
  if(bad)return{err:T("السؤال رقم ","Question ")+AR(bad)+T(" ناقص: لازم نص للسؤال، واختيارين مكتوبين على الأقل ومن غير تكرار، وإجابة صحيحة واحدة معلّمة."," is incomplete: it needs question text, at least two written choices with no duplicates, and exactly one marked correct answer.")};
  const durRaw=(((document.getElementById("qzBDur")||{}).value)||"").trim();
  let dur=null;
  if(durRaw!==""){dur=parseInt(durRaw,10);if(!(dur>=1&&dur<=600))return{err:T("مدة الاختبار لازم تكون رقمًا من ١ إلى ٦٠٠ دقيقة — أو امسحها لو مش عايز مدة.","The duration must be a number from 1 to 600 minutes — or clear it for no time limit.")};}
  const isFinal=!!(document.getElementById("qzBFinal")||{}).checked;
  return{title,questions,dur,isFinal};
}
async function qzSaveBuilder(body,c){
  const err=document.getElementById("qzBErr");const say=t=>{if(err)err.textContent=t;};
  const v=qzBuilderValidate(body);
  if(v.err){say(v.err);return;}
  sbBusy("qzBSave",true);
  try{
    /* The server splits the answer key out of the questions before storing;
       students only ever receive the sanitized question list. */
    const secure=await sbSecureRpc("create_course_quiz",{
      p_course:c.sid,p_title:v.title,p_is_final:v.isFinal,
      p_questions:v.questions,p_duration_min:v.dur,p_max_attempts:null
    });
    if(secure.error){say(sbErrText(secure.error));return;}
    delete QZ_DATA[c.sid];
    QZ_TC_VIEW="list";
    qzRenderTcPanel();
  }catch(e){say(sbErrText(e));}
  finally{sbBusy("qzBSave",false);}
}
/* ---------------- teacher: per-quiz student results (always fresh) ---------------- */
function qzRenderTcResults(body,c){
  body.innerHTML=`<button class="btn sm" id="qzBackList2">${T("→ كل الاختبارات","← All quizzes")}</button><p class="small" style="margin-top:10px">${T("جارٍ جلب النتائج من السيرفر…","Fetching results from the server…")}</p>`;
  const back=document.getElementById("qzBackList2");
  if(back)back.onclick=()=>{QZ_TC_VIEW="list";qzRenderTcPanel();};
  qzFetch(c.sid,true).then(d=>{
    if(QZ_TC_VIEW!=="results")return;
    const cc=QZ_TC_KEY?czByKey(QZ_TC_KEY):null;
    if(!cc||cc.sid!==c.sid)return;
    const q=d.quizzes.find(x=>x.id===QZ_TC_QUIZID);
    if(!q){QZ_TC_VIEW="list";qzRenderTcPanel();return;}
    const rs=d.results.filter(r=>r.quiz_id===q.id);
    const byUser={},order=[];
    rs.forEach(r=>{if(!byUser[r.user_id]){byUser[r.user_id]={latest:r,count:0};order.push(r.user_id);}byUser[r.user_id].count++;});
    const avg=order.length?Math.round(order.reduce((s,u)=>{const l=byUser[u].latest;return s+(l.total?l.score/l.total:0);},0)/order.length*100):0;
    const rows=order.map(uid=>{
      const g=byUser[uid],r=g.latest;
      const av=(typeof anyAvatarHTML==="function")?anyAvatarHTML(((d.profiles[uid]||{}).nickname||"")||qzName(d,uid),(d.profiles[uid]||{}).avatar_url||"",30,(typeof frameResolve==="function")?frameResolve((d.profiles[uid]||{}).frame,(d.profiles[uid]||{}).role):"",(d.profiles[uid]||{}).avatar_fx||""):"";
      return `<div class="owrow">${av}<span class="grow"><b>${escHTML(qzName(d,uid))}</b>${g.count>1?` <span class="small">(${AR(g.count)} ${T("محاولات — المعروضة هي الأحدث","attempts — showing the latest")})</span>`:""}<br><span class="small">${qzDateStr(r.created_at)}</span></span><span class="chip l0"><b>${AR(r.score)} / ${AR(r.total)}</b></span></div>`;
    }).join("");
    body.innerHTML=`<button class="btn sm" id="qzBackList2">${T("→ كل الاختبارات","← All quizzes")}</button>
      <h3 style="margin:12px 0 2px">${escHTML(q.title||"")}${qzFinalBadge(q)}${qzDurChip(q)}</h3>
      <p class="small">${AR(qzQCount(q))} ${T("سؤال","questions")} · ${AR(order.length)} ${T("طالب أجاب","students answered")} · ${AR(rs.length)} ${T("محاولة","attempts")}${order.length?` · ${T("متوسط أحدث الدرجات:","Average of latest scores:")} ${AR(avg)}${LANG==="en"?"%":"٪"}`:""}</p>
      <div style="margin-top:8px">${rows||`<p class="small">${T("لسه محدش من طلابك حلّ الاختبار ده — أول ما طالب يسلّم، نتيجته هتظهر هنا باسمه ودرجته.","None of your students has taken this quiz yet — as soon as a student submits, their result appears here with their name and score.")}</p>`}</div>`;
    const b2=document.getElementById("qzBackList2");
    if(b2)b2.onclick=()=>{QZ_TC_VIEW="list";qzRenderTcPanel();};
  }).catch(()=>{});
}
/* ---------------- course screen: quiz cards, taking view, result ---------------- */
function qzRenderCourseSection(){
  const body=document.getElementById("csBody");if(!body)return;
  const old=document.getElementById("csQuizzes");if(old)old.remove();
  if(QZ_TAKE)return;
  const c=CZ_CUR?czByKey(CZ_CUR):null;if(!c)return;
  const mine=czMine(c),owner=isOwnerSession(),enrolled=czEnrolled(czKey(c));
  if(!mine&&!owner&&!enrolled)return;
  const sec=document.createElement("div");
  sec.id="csQuizzes";sec.className="card";sec.style.marginTop="12px";
  body.appendChild(sec);
  if(!qzOnline()){
    sec.innerHTML=`<h2 style="margin-top:0">${T("اختبارات الكورس","Course quizzes")}</h2><p class="small">${T("اختبارات الكورسات ميزة أونلاين — محتاجة حسابًا مسجلًا متصلًا بالسيرفر؛ نتائجها بتتخزن على السيرفر وبتوصل لمعلمك. وضع الزائر أو الحساب المحلي ما بيحفظش اختبارات ولا نتائج.","Course quizzes are an online feature — they need a registered account connected to the server; results are stored on the server and reach your teacher. Guest mode or a local account saves neither quizzes nor results.")}</p>`;
    return;
  }
  if(!c.sid){
    sec.innerHTML=`<h2 style="margin-top:0">${T("اختبارات الكورس","Course quizzes")}</h2><p class="small">${T("هذا الكورس غير محفوظ على السيرفر بعد، والاختبارات بتتخزن على السيرفر — أعد تحميل الصفحة وافتح الكورس من جديد.","This course is not saved on the server yet, and quizzes are stored on the server — reload the page and reopen the course.")}</p>`;
    return;
  }
  sec.innerHTML=`<h2 style="margin-top:0">${T("اختبارات الكورس","Course quizzes")}</h2><p class="small">${T("جارٍ التحميل من السيرفر…","Loading from the server…")}</p>`;
  qzFetch(c.sid,false).then(async d=>{
    /* loaded-flag discipline: an in-flight placeholder (quizzes:[] ,
       loaded:false) must never render as «no quizzes added yet» — force
       one real fetch, and if the data still is not loaded show only a
       failure + retry state. */
    if(!d.loaded){try{d=await qzFetch(c.sid,true);}catch(e){}}
    const cur=document.getElementById("csQuizzes");
    if(!cur||CZ_CUR!==czKey(c)||QZ_TAKE)return;
    if(!d.loaded){
      cur.innerHTML=`<h2 style="margin-top:0">${T("اختبارات الكورس","Course quizzes")}</h2><p class="small" style="margin-top:6px">${T("تعذّر تحميل اختبارات الكورس من السيرفر — راجع اتصالك وحاول تاني.","The course quizzes could not be loaded from the server — check your connection and try again.")}</p><button class="btn sm" id="qzSecRetry" style="margin-top:8px">${T("↻ إعادة تحميل الاختبارات","↻ Reload quizzes")}</button>`;
      const rb=document.getElementById("qzSecRetry");
      if(rb)rb.onclick=()=>{delete QZ_DATA[c.sid];qzRenderCourseSection();};
      return;
    }
    if(mine){
      cur.innerHTML=`<h2 style="margin-top:0">${T("اختبارات الكورس","Course quizzes")}</h2>
        <p class="small">${T("اختباراتك في الكورس ده ونتائج طلابك — التفاصيل الكاملة وإنشاء اختبار جديد من «مساحة المعلم».","Your quizzes in this course and your students' results — full details and new-quiz creation live in the Teacher Space.")}</p>`
        +(d.quizzes.length?d.quizzes.map(q=>{const st=qzQuizStats(d,q.id);
          return `<div class="qzcard"><div class="row between"><b>${escHTML(q.title||"")}</b><span>${qzFinalBadge(q)}</span></div>
            <p class="small" style="margin-top:4px">${AR(qzQCount(q))} ${T("سؤال","questions")}${q.duration_min?` · ⏱ ${AR(q.duration_min)} ${T("دقيقة","minutes")}`:""} · ${AR(st.students)} ${T("طالب أجاب","students answered")} · ${AR(st.attempts)} ${T("محاولة","attempts")}</p>
            <button class="btn primary block" data-qzsee="${q.id}" style="margin-top:8px">${T("عرض نتائج الطلاب","View student results")}</button></div>`;}).join("")
          :`<p class="small" style="margin-top:6px">${T("لسه ما ضفتش اختبارات للكورس ده.","You have not added quizzes to this course yet.")}</p>`)
        +`<button class="btn block" id="qzGotoBuilder" style="margin-top:10px">${T("+ اختبار جديد من مساحة المعلم","+ New quiz from the Teacher Space")}</button>`;
      cur.querySelectorAll("[data-qzsee]").forEach(b=>{b.onclick=()=>{showScreen("scr-teacher");qzOpenTcPanel(czKey(c),"results",b.dataset.qzsee);};});
      const gb=document.getElementById("qzGotoBuilder");
      if(gb)gb.onclick=()=>{showScreen("scr-teacher");qzOpenTcPanel(czKey(c),"build");};
    }else{
      cur.innerHTML=`<h2 style="margin-top:0">${T("اختبارات الكورس","Course quizzes")}</h2>`
        +(d.quizzes.length?d.quizzes.map(q=>{
          const latest=qzMyLatest(d,q.id),att=qzMyAttempts(d,q.id);
          return `<div class="qzcard"><div class="row between"><b>${escHTML(q.title||"")}</b><span>${qzFinalBadge(q)}</span></div>
            <p class="small" style="margin-top:4px">${AR(qzQCount(q))} ${T("سؤال","questions")}${q.duration_min?` · ⏱ ${AR(q.duration_min)} ${T("دقيقة","minutes")}`:""}${latest?` · ${T("آخر نتيجة:","Latest result:")} <b>${AR(latest.score)} / ${AR(latest.total)}</b>${att>1?` (${AR(att)} ${T("محاولات","attempts")})`:""}`:""}</p>
            <button class="btn primary block" data-qztake="${q.id}" style="margin-top:8px">${att?T("إعادة الاختبار","Retake the quiz"):T("ابدأ الاختبار","Start the quiz")}</button></div>`;}).join("")
          :`<p class="small">${T("معلمك لسه ما ضافش اختبارات للكورس ده.","Your teacher has not added quizzes to this course yet.")}</p>`);
      cur.querySelectorAll("[data-qztake]").forEach(b=>{b.onclick=()=>{const q=d.quizzes.find(x=>x.id===b.dataset.qztake);if(q)qzStartTake(c,q);};});
    }
  }).catch(()=>{});
}
function qzStopTimer(){if(QZ_TAKE_TIMER){clearInterval(QZ_TAKE_TIMER);QZ_TAKE_TIMER=null;}}
function qzTick(){
  if(!QZ_TAKE||QZ_TAKE.submitted||!QZ_TAKE.deadline)return;
  const left=QZ_TAKE.deadline-Date.now();
  if(left<=0){qzStopTimer();QZ_TAKE.auto=true;qzSubmitTake();return;}
  const el=document.getElementById("qzTimer");
  if(el){const s=Math.ceil(left/1000);el.textContent="⏱ "+Math.floor(s/60)+":"+String(s%60).padStart(2,"0");el.style.color=(s<=60)?"var(--red)":"";el.style.fontWeight="800";}
}
function qzStartTake(c,q){
  if(!q||!Array.isArray(q.questions)||!q.questions.length)return;
  qzStopTimer();
  QZ_TAKE={key:czKey(c),sid:c.sid,quiz:q,idx:0,answers:new Array(q.questions.length).fill(null),auto:false,submitted:false,armSubmit:false,attemptId:(typeof sbEventId==="function"?sbEventId():"qz-"+Date.now()+"-"+Math.random().toString(36).slice(2)),deadline:q.duration_min?Date.now()+(+q.duration_min)*60000:0};
  qzRenderTake();
  const b=document.getElementById("csBody");
  if(b)try{b.scrollIntoView({behavior:"smooth",block:"start"});}catch(e){}
  if(QZ_TAKE.deadline){qzTick();QZ_TAKE_TIMER=setInterval(qzTick,400);}
}
function qzRenderTake(){
  const body=document.getElementById("csBody");if(!body||!QZ_TAKE)return;
  const back=document.getElementById("csBack");if(back)back.textContent=T("→ الرئيسية","← Home");
  const tk=QZ_TAKE,q=tk.quiz,total=q.questions.length,cur=q.questions[tk.idx];
  if(!cur){QZ_TAKE=null;qzStopTimer();renderCourseScreen();return;}
  body.innerHTML=`<div class="card">
    <div class="row between"><b>${escHTML(q.title||"")}</b><span>${qzFinalBadge(q)}${tk.deadline?`<span class="chip l1" id="qzTimer" dir="ltr">⏱ --:--</span>`:""}</span></div>
    <p class="small" style="margin-top:8px">${T("سؤال","Question")} ${AR(tk.idx+1)} ${T("من","of")} ${AR(total)}</p>
    <div class="czbar" style="margin-top:6px"><i style="width:${Math.round(tk.idx/total*100)}%"></i></div>
    <h3 style="margin-top:16px">${escHTML(cur.q||"")}</h3>
    <div>${(cur.choices||[]).map((ch,i)=>`<button class="qzopt ${tk.answers[tk.idx]===i?"sel":""}" data-qzchoice="${i}">${escHTML(ch)}</button>`).join("")}</div>
    <p class="small" id="qzTakeMsg" style="margin-top:10px;color:var(--red);font-weight:700"></p>
    <div class="row" style="margin-top:10px;gap:8px">
      <button class="btn grow" id="qzPrev" ${tk.idx===0?"disabled":""}>${T("السابق","Previous")}</button>
      ${tk.idx<total-1?`<button class="btn primary grow" id="qzNext">${T("التالي","Next")}</button>`:`<button class="btn primary grow" id="qzSubmit">${T("تسليم","Submit")}</button>`}
    </div>
    <button class="btn sm" id="qzQuit" style="margin-top:12px">${T("إلغاء المحاولة والرجوع للكورس","Cancel this attempt and back to the course")}</button>
  </div>`;
  body.querySelectorAll("[data-qzchoice]").forEach(b=>{b.onclick=()=>{tk.answers[tk.idx]=+b.dataset.qzchoice;tk.armSubmit=false;qzRenderTake();qzTick();};});
  const pv=document.getElementById("qzPrev");if(pv)pv.onclick=()=>{if(tk.idx>0){tk.idx--;tk.armSubmit=false;qzRenderTake();qzTick();}};
  const nx=document.getElementById("qzNext");if(nx)nx.onclick=()=>{if(tk.idx<total-1){tk.idx++;tk.armSubmit=false;qzRenderTake();qzTick();}};
  const sb=document.getElementById("qzSubmit");
  if(sb)sb.onclick=()=>{
    const un=tk.answers.filter(a=>a===null).length;
    if(un>0&&!tk.armSubmit){
      tk.armSubmit=true;
      const m=document.getElementById("qzTakeMsg");
      if(m)m.textContent=T("فيه ","There are ")+AR(un)+T(" سؤال من غير إجابة — هتتحسب غلط. دوس «تسليم» مرة كمان لو متأكد."," unanswered questions — they will count as wrong. Press Submit again if you are sure.");
      sb.textContent=T("تسليم رغم الأسئلة الفاضية","Submit anyway");
      return;
    }
    qzSubmitTake();
  };
  const qt=document.getElementById("qzQuit");
  if(qt)qt.onclick=()=>{qzStopTimer();QZ_TAKE=null;renderCourseScreen();};
}
async function qzSubmitTake(){
  const tk=QZ_TAKE;if(!tk||tk.submitted)return;
  tk.submitted=true;qzStopTimer();
  const q=tk.quiz;let score=null,saved=false,saveErr=null;
  /* Server scoring: answers go up, the score and the correct answers come
     back only after the attempt row is recorded. The attempt id makes a
     retry idempotent instead of a second result. */
  const secure=await sbSecureRpc("submit_course_quiz",{
    p_quiz:q.id,p_answers:tk.answers,p_attempt_id:tk.attemptId||null
  });
  if(!secure.error&&secure.data&&typeof secure.data.score==="number"){
    score=secure.data.score;saved=true;
    const key=Array.isArray(secure.data.correct_answers)?secure.data.correct_answers:[];
    q.questions.forEach((qq,i)=>{if(typeof key[i]==="number")qq.correct=key[i];});
  }else{
    saveErr=secure.error||new Error("quiz_submit_failed");
    console.error("[quiz-result] submit_course_quiz failed:",saveErr);
  }
  if(saved)delete QZ_DATA[tk.sid];
  if(QZ_TAKE!==tk)return;
  qzRenderTakeResult(score,saved,saveErr);
}
function qzRenderTakeResult(score,saved,saveErr){
  const body=document.getElementById("csBody");if(!body||!QZ_TAKE)return;
  const tk=QZ_TAKE,q=tk.quiz;
  body.innerHTML=`<div class="card">
    <h2 style="margin-top:0">${T("نتيجة الاختبار","Quiz result")}</h2>
    ${tk.auto?`<p><span class="chip l1">${T("انتهى الوقت — اتسلّم الاختبار تلقائيًا بإجاباتك الحالية","Time is up — the quiz was submitted automatically with your current answers")}</span></p>`:""}
    <div class="qzscore"><b>${score==null?"—":AR(score)} / ${AR(q.questions.length)}</b><span class="small">${T("درجتك","Your score")}</span></div>
    ${saved?`<p class="small" style="text-align:center">${T("اتحفظت نتيجتك على السيرفر ووصلت لمعلمك.","Your result was saved on the server and sent to your teacher.")}</p>`:`<p class="small" style="text-align:center;color:var(--red);font-weight:700">${T("تعذّر حفظ النتيجة على السيرفر: ","Could not save the result on the server: ")}${escHTML(sbErrText(saveErr))}</p>`}
    ${q.questions.some(qq=>typeof qq.correct==="number")?`<h3 style="margin-top:16px">${T("مراجعة إجاباتك","Review your answers")}</h3>`:""}
    ${safeMap(q.questions,(qq,i)=>{
      if(typeof qq.correct!=="number")return "";
      const mine=tk.answers[i];
      return `<div class="qzrev"><p style="margin:0"><b>${AR(i+1)}. ${escHTML(qq.q||"")}</b></p>
        ${(qq.choices||[]).map((ch,j)=>{
          const isC=j===qq.correct,isM=j===mine;
          return `<div class="qzrevrow ${isC?"ok":isM?"bad":""}">${escHTML(ch)}${isC?` <span class="chip l0">${T("الإجابة الصحيحة","Correct answer")}</span>`:""}${isM&&!isC?` <span class="chip l2">${T("إجابتك","Your answer")}</span>`:""}${isM&&isC?` <span class="chip l0">${T("إجابتك ✓","Your answer ✓")}</span>`:""}</div>`;
        }).join("")}
        ${mine===null?`<p class="small" style="margin-top:6px">${T("ما جاوبتش على السؤال ده.","You did not answer this question.")}</p>`:""}
      </div>`;
    }).join("")}
    <div class="row" style="margin-top:14px;gap:8px">
      <button class="btn grow" id="qzBackCourse">${T("ارجع للكورس","Back to the course")}</button>
      <button class="btn primary grow" id="qzAgain">${T("إعادة الاختبار","Retake the quiz")}</button>
    </div>
  </div>`;
  const bc=document.getElementById("qzBackCourse");
  if(bc)bc.onclick=()=>{QZ_TAKE=null;renderCourseScreen();};
  const ag=document.getElementById("qzAgain");
  if(ag)ag.onclick=()=>{const c=czByKey(tk.key);if(c)qzStartTake(c,q);};
}
/* ---------------- wiring into the existing flows (wrappers only — no existing flow changes) ---------------- */
const _rcsQz=renderCourseScreen;
renderCourseScreen=function(){
  if(QZ_TAKE){qzRenderTake();qzTick();return;}
  _rcsQz();
  try{qzRenderCourseSection();}catch(e){}
};
const _rtmQz=renderTcMine;
renderTcMine=function(){
  _rtmQz();
  try{
    if(QZ_TC_KEY&&!czByKey(QZ_TC_KEY)){QZ_TC_KEY=null;const card=document.getElementById("tcQuizCard");if(card)card.style.display="none";}
    const m=document.getElementById("tcMine");if(!m)return;
    m.querySelectorAll("[data-tcdel]").forEach(b=>{
      const row=b.parentElement;if(!row||row.querySelector("[data-qzopen]"))return;
      const btn=document.createElement("button");
      btn.className="btn sm";btn.dataset.qzopen=b.dataset.tcdel;
      btn.textContent=T("الاختبارات","Quizzes");
      row.insertBefore(btn,b);
      btn.onclick=()=>{const c=myCourses().find(x=>x.id===+btn.dataset.qzopen);if(c)qzOpenTcPanel(czKey(c));};
    });
  }catch(e){}
};
const _comQz=czOpenManage;
czOpenManage=function(id){
  _comQz(id);
  try{
    const body=document.getElementById("tcManBody");if(!body)return;
    const c=myCourses().find(x=>x.id===id);if(!c)return;
    const btn=document.createElement("button");
    btn.className="btn primary block";btn.style.marginTop="12px";
    btn.textContent=T("اختبارات الكورس ونتائج الطلاب","Course quizzes & student results");
    btn.onclick=()=>qzOpenTcPanel(czKey(c));
    body.appendChild(btn);
  }catch(e){}
};
const _ssQz=showScreen;
showScreen=function(id){
  _ssQz(id);
  try{
    if(id!=="scr-course"&&QZ_TAKE&&!QZ_TAKE.submitted){qzStopTimer();QZ_TAKE=null;}
    if(id==="scr-teacher"&&QZ_TC_KEY){const card=document.getElementById("tcQuizCard");if(card&&card.style.display!=="none")qzRenderTcPanel();}
  }catch(e){}
};
const _alQz=applyLang;
applyLang=function(l){
  _alQz(l);
  try{
    if(currentScreen==="scr-teacher"&&QZ_TC_KEY){const card=document.getElementById("tcQuizCard");if(card&&card.style.display!=="none")qzRenderTcPanel();}
  }catch(e){}
};
(function(){
  const cl=document.getElementById("qzTcClose");
  if(cl)cl.onclick=()=>{const card=document.getElementById("tcQuizCard");if(card)card.style.display="none";QZ_TC_KEY=null;};
})();
