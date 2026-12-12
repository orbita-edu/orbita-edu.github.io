
"use strict";
/* ================= ORGANIZATIONS SYSTEM V2 =================
   One systematic layer on top of the existing organizations platform.
   Nothing below replaces a working flow; it extends the same server
   tables the platform already uses (course_lessons, course_quizzes,
   course_quiz_results, lesson_progress, exp_requests, certificates).

   1) THE UNIFIED LECTURE. A lecture is ONE course_lessons row whose
      theory_text carries a JSON step list (written as kind "lecture",
      falling back to kind "theory" when the server's original kind check
      rejects it — readers detect lectures by the step JSON, not the kind).
      The student
      walks the steps IN ORDER, exactly as the organization built them:
        theory  — written explanation (with rendered equations)
        video   — a video that plays inside the platform
        quiz    — a quiz on THIS lecture (instant per-question review,
                  wrong-count summary, attempt limit set by the org)
        sim     — a platform experiment, opened in the lab
        simreq  — an experiment the platform does not have yet: saving
                  the lecture sends a build request to the owner
        sheet   — a worksheet (text + optional file link)
      A step the teacher does not add is simply skipped — the lecture
      is exactly the steps it contains. Lesson completion is written
      through the existing lesson_progress upsert, so the teacher's
      per-student progress table and certificate eligibility keep
      working unchanged.
   2) ANY-PLAYER VIDEO. lsVideoKind now also accepts Vimeo, Google
      Drive file links and any other https watch/embed link, on top of
      YouTube and direct MP4.
   3) PLAIN TEXT -> LATEX. eqToTex converts an equation typed in plain
      text (x^2, sqrt(x), a/b, alpha, <=) into LaTeX live, the teacher
      sees it rendered by the platform's own KaTeX while typing, and one
      tap inserts it into the text. Student screens render $...$ and
      $$...$$ segments typeset.
   4) COURSE QUIZZES. The builder gains a per-student attempt limit
      (set by the organization: unlimited / 1 / 2 / 3). It is saved to
      course_quizzes.max_attempts when the server supports the column
      and enforced at qzStartTake; the result screen opens with an
      explicit «you got N questions wrong» summary above the existing
      per-question review.
   5) CERTIFICATES. The integrated-course creation form gains the
      organization's logo link; the certificate card prints that logo,
      the student name and a per-student Certificate ID (the existing
      unique verification code), verifiable by anyone from
      «شهاداتي» through the existing verify_certificate check, and
      downloadable as PDF by the student as before.
   6) LAB WORKSPACE. The lab step shows the bench, its table and its
      graph only: the mission/aim box is never shown inside the lab —
      aim and instructions live on the pre-entry screen, as specified. */
(function(){
if(window.__orgV2)return;window.__orgV2=true;
const $id=function(id){return document.getElementById(id);};
const onServer=function(){try{return (typeof lsOnline==="function")&&lsOnline();}catch(e){return false;}};

/* ================= 1) plain text -> LaTeX ================= */
const ORG_GREEK={alpha:"\\alpha",beta:"\\beta",gamma:"\\gamma",delta:"\\delta",epsilon:"\\epsilon",zeta:"\\zeta",eta:"\\eta",theta:"\\theta",lambda:"\\lambda",mu:"\\mu",nu:"\\nu",xi:"\\xi",pi:"\\pi",rho:"\\rho",sigma:"\\sigma",tau:"\\tau",phi:"\\phi",chi:"\\chi",psi:"\\psi",omega:"\\omega",Delta:"\\Delta",Omega:"\\Omega",infty:"\\infty",inf:"\\infty"};
function orgConvSqrt(s){
  let out="",i=0;
  while(i<s.length){
    if(s.substr(i,4)==="sqrt"){
      let j=i+4;while(j<s.length&&s[j]===" ")j++;
      if(s[j]==="("){
        let depth=0,k=j;
        for(;k<s.length;k++){if(s[k]==="(")depth++;else if(s[k]===")"){depth--;if(!depth)break;}}
        if(k<s.length){out+="\\sqrt{"+orgConvSqrt(s.slice(j+1,k))+"}";i=k+1;continue;}
      }
    }
    out+=s[i];i++;
  }
  return out;
}
function eqToTex(src){
  let s=String(src==null?"":src).trim();
  if(!s)return "";
  s=orgConvSqrt(s);
  /* simple fractions: token/token -> \frac{token}{token} */
  const tok="\\(\\s*[^(){}]+\\s*\\)|[A-Za-z0-9]+(?:\\.[0-9]+)?";
  s=s.replace(new RegExp("("+tok+")\\s*/\\s*("+tok+")","g"),function(m,a,b){
    const un=function(x){x=x.trim();return (x[0]==="("&&x[x.length-1]===")")?x.slice(1,-1).trim():x;};
    return "\\frac{"+un(a)+"}{"+un(b)+"}";
  });
  /* Greek names and infinity, whole words only */
  s=s.replace(/\b(Delta|Omega|alpha|beta|gamma|delta|epsilon|zeta|eta|theta|lambda|mu|nu|xi|pi|rho|sigma|tau|phi|chi|psi|omega|infty|inf)\b/g,function(m){return ORG_GREEK[m]||m;});
  /* superscripts and subscripts */
  s=s.replace(/\^\(([^()]*)\)/g,"^{$1}").replace(/\^([A-Za-z0-9]+)/g,"^{$1}");
  s=s.replace(/_\(([^()]*)\)/g,"_{$1}").replace(/_([A-Za-z0-9]+)/g,"_{$1}");
  /* relations and operators */
  s=s.replace(/<=/g,"\\le ").replace(/>=/g,"\\ge ").replace(/!=/g,"\\ne ")
     .replace(/\+-/g,"\\pm ").replace(/->/g,"\\rightarrow ").replace(/=>/g,"\\Rightarrow ")
     .replace(/\*/g,"\\cdot ");
  return s;
}
window.__orgEqTest={eqToTex:eqToTex};
function orgRenderTex(tex,display){
  if(window.katex&&typeof katex.renderToString==="function"){
    try{return katex.renderToString(String(tex),{displayMode:!!display,throwOnError:false,strict:false});}catch(e){}
  }
  return escHTML(String(tex));
}
/* text with $...$ (inline) and $$...$$ (display) segments, typeset */
function orgRichHTML(text){
  const t=String(text==null?"":text);
  if(!t.trim())return "";
  const renderPart=function(p){
    const parts=p.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
    return parts.map(function(seg){
      if(seg.substr(0,2)==="$$"&&seg.substr(seg.length-2)==="$$")return orgRenderTex(seg.slice(2,-2),true);
      if(seg[0]==="$"&&seg[seg.length-1]==="$"&&seg.length>2)return orgRenderTex(seg.slice(1,-1),false);
      return escHTML(seg).replace(/\n/g,"<br>");
    }).join("");
  };
  return t.split(/\n\s*\n/).map(function(p){return p.trim();}).filter(Boolean)
    .map(function(p){return "<p>"+renderPart(p)+"</p>";}).join("");
}
/* inline variant (no wrapping <p>) for questions and choices */
function orgRichInline(text){
  const t=String(text==null?"":text);
  if(!t.trim())return "";
  const parts=t.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
  return parts.map(function(seg){
    if(seg.substr(0,2)==="$$"&&seg.substr(seg.length-2)==="$$")return orgRenderTex(seg.slice(2,-2),false);
    if(seg[0]==="$"&&seg[seg.length-1]==="$"&&seg.length>2)return orgRenderTex(seg.slice(1,-1),false);
    return escHTML(seg).replace(/\n/g,"<br>");
  }).join("");
}
/* the equation helper attached under a textarea: type plain, see it
   rendered live, insert it into the text as LaTeX */
function orgEqHelper(textarea){
  if(!textarea||textarea.dataset.orgEq)return;
  textarea.dataset.orgEq="1";
  const wrap=document.createElement("div");wrap.className="orgeq";
  wrap.innerHTML="<div class=\"orgeq-row\"><input class=\"fld grow\" type=\"text\" dir=\"ltr\" autocomplete=\"off\" placeholder=\"x^2 + y^2 = r^2 , sqrt(2) , a/b , alpha <= pi\">"
    +"<button class=\"btn sm\" type=\"button\">"+T("أدخلها في النص","Insert into the text")+"</button></div>"
    +"<div class=\"orgeq-prev\" dir=\"ltr\"></div>"
    +"<p class=\"small\" style=\"margin-top:4px\">"+T("اكتب أي معادلة بنص عادي (x^2 أو sqrt(x) أو a/b أو alpha) وهتتحول قدامك لصيغة LaTeX وتدخل النص جاهزة للطالب.","Type any equation in plain text (x^2, sqrt(x), a/b, alpha) and it converts to LaTeX in front of you, ready to insert for the student.")+"</p>"
    +"<div class=\"orgeq-live\"></div>";
  textarea.after(wrap);
  const inp=wrap.querySelector("input"),prev=wrap.querySelector(".orgeq-prev"),
        btn=wrap.querySelector("button"),live=wrap.querySelector(".orgeq-live");
  const updPrev=function(){const v=inp.value.trim();prev.innerHTML=v?orgRenderTex(eqToTex(v),true):"";};
  const updLive=function(){const v=textarea.value;live.innerHTML=v.trim()?("<p class=\"small\" style=\"margin:0 0 2px\">"+T("معاينة النص زي ما الطالب هيشوفه:","Preview — exactly as the student sees it:")+"</p>"+orgRichHTML(v)):"";};
  inp.addEventListener("input",updPrev);
  textarea.addEventListener("input",updLive);
  btn.onclick=function(){
    const v=inp.value.trim();if(!v)return;
    const ins=" $$"+eqToTex(v)+"$$ ";
    const st=(typeof textarea.selectionStart==="number")?textarea.selectionStart:textarea.value.length;
    textarea.value=textarea.value.slice(0,st)+ins+textarea.value.slice(st);
    inp.value="";prev.innerHTML="";updLive();textarea.focus();
  };
  updLive();
}

/* ================= 2) any-player video ================= */
const _orgLsVK=lsVideoKind;
lsVideoKind=function(url){
  const base=_orgLsVK(url);
  if(base)return base;
  if(!url)return null;
  const s=String(url).trim();
  const vm=s.match(/vimeo\.com\/(?:video\/)?(\d+)/);if(vm)return{type:"vimeo",id:vm[1]};
  const dv=s.match(/drive\.google\.com\/file\/d\/([\w-]+)/);if(dv)return{type:"drive",id:dv[1]};
  if(/^https?:\/\/\S+$/i.test(s))return{type:"embed",url:s};
  return null;
};
function orgEmbedHTML(kind,url,title){
  if(!kind)return "";
  if(kind.type==="yt")return "<iframe src=\"https://www.youtube-nocookie.com/embed/"+kind.id+"?rel=0\" allow=\"accelerometer; autoplay; encrypted-media; picture-in-picture\" allowfullscreen title=\""+escHTML(title||"")+"\"></iframe>";
  if(kind.type==="mp4")return "<video controls playsinline src=\""+escHTML(url||"")+"\"></video>";
  if(kind.type==="vimeo")return "<iframe src=\"https://player.vimeo.com/video/"+kind.id+"\" allow=\"autoplay; fullscreen; picture-in-picture\" allowfullscreen title=\""+escHTML(title||"")+"\"></iframe>";
  if(kind.type==="drive")return "<iframe src=\"https://drive.google.com/file/d/"+kind.id+"/preview\" allow=\"autoplay; fullscreen\" allowfullscreen title=\""+escHTML(title||"")+"\"></iframe>";
  if(kind.type==="embed")return "<iframe src=\""+escHTML(kind.url||url||"")+"\" allow=\"autoplay; fullscreen; encrypted-media; picture-in-picture\" allowfullscreen title=\""+escHTML(title||"")+"\"></iframe>";
  return "";
}
/* classic video view: give the new kinds a real player + completion */
const _orgLsVV=lsRenderVideoView;
lsRenderVideoView=function(ctx){
  _orgLsVV(ctx);
  try{
    const kind=lsVideoKind(ctx.l.video_url);
    if(!kind||(kind.type!=="vimeo"&&kind.type!=="drive"&&kind.type!=="embed"))return;
    const frame=$id("lsFrame");if(!frame)return;
    frame.innerHTML=orgEmbedHTML(kind,ctx.l.video_url,ctx.l.title);
    const note=$id("lsDoneLbl");
    if(note&&!(ctx.d.prog[ctx.l.id]&&ctx.d.prog[ctx.l.id].completed))
      note.textContent=T("المشغّل ده خارجي، فالمنصة ما بتقيسش وقت مشاهدته تلقائيًا — لما تخلّص الفيديو كله دوس الزر اللي تحت عشان المحاضرة تتعلم مكتملة.","This player is external, so the platform cannot measure its watch time automatically — when you finish the whole video, press the button below to mark the lecture complete.");
    const host=document.querySelector(".ls-lesson-text");if(!host||$id("orgVidDone"))return;
    const b=document.createElement("button");
    b.className="btn primary block";b.id="orgVidDone";b.style.marginTop="14px";
    b.textContent=T("شاهدت الفيديو كاملًا — إتمام المحاضرة ✓","I watched the whole video — complete the lecture ✓");
    b.onclick=async function(){
      b.disabled=true;
      await lsSaveProgress(ctx.l.id,100,true);
      const d=LS_DATA[ctx.c.sid];if(d)d.prog[ctx.l.id]={user_id:SESSION.uid,lesson_id:ctx.l.id,watched_pct:100,completed:true};
      if(typeof toast==="function")toast(T("أكملت المحاضرة ✓","Lecture completed ✓"));
      lsBackToPath();
    };
    host.appendChild(b);
  }catch(e){}
};

/* ================= 3) lab workspace: bench + table + graph only ================= */
fillMission=function(){
  const b=$id("labMission");if(b)b.style.display="none";
};

/* ================= 4) course quizzes: attempts, equations, summary ================= */
let ORG_QZ_MAXATT=null;
const _orgQzRB=qzRenderBuilder;
qzRenderBuilder=function(body,c){
  _orgQzRB(body,c);
  try{
    const hint=$id("qzBDurHint");if(!hint||$id("qzBMaxAtt"))return;
    const lab=document.createElement("label");lab.className="fldlbl";lab.setAttribute("for","qzBMaxAtt");
    lab.textContent=T("أقصى عدد محاولات للطالب (تحدده المنظمة)","Maximum attempts per student (set by the organization)");
    const sel=document.createElement("select");sel.className="fld";sel.id="qzBMaxAtt";
    sel.innerHTML="<option value=\"\">"+T("غير محدود — يعيد براحته","Unlimited — retakes allowed freely")+"</option>"
      +"<option value=\"1\">"+T("محاولة واحدة بس","One attempt only")+"</option>"
      +"<option value=\"2\">"+T("محاولتان","Two attempts")+"</option>"
      +"<option value=\"3\">"+T("٣ محاولات","Three attempts")+"</option>";
    sel.onchange=function(){ORG_QZ_MAXATT=sel.value?parseInt(sel.value,10):null;};
    hint.after(lab,sel);
  }catch(e){}
};
const _orgQzAQ=qzAddQuestion;
qzAddQuestion=function(body){
  _orgQzAQ(body);
  try{
    const blocks=body.querySelectorAll(".qzqb");const last=blocks[blocks.length-1];
    if(last)orgEqHelper(last.querySelector("[data-qtext]"));
  }catch(e){}
};
const _orgQzSB=qzSaveBuilder;
qzSaveBuilder=async function(body,c){
  const title=((( $id("qzBTitle")||{}).value)||"").trim();
  const att=ORG_QZ_MAXATT;
  let before={};
  try{const d0=await qzFetch(c.sid,false);(d0.quizzes||[]).forEach(function(q){before[q.id]=1;});}catch(e){}
  await _orgQzSB(body,c);
  ORG_QZ_MAXATT=null;
  if(!att||!title)return;
  try{
    const d=await qzFetch(c.sid,true);
    const fresh=(d.quizzes||[]).filter(function(q){return !before[q.id]&&q.title===title;});
    const q=fresh[fresh.length-1];
    if(!q)return;
    const secure=await sbSecureRpc("set_course_quiz_max_attempts",{p_quiz:q.id,p_max_attempts:att});
    const failed=!!secure.error;
    if(failed){console.error("[org-quiz] max_attempts save failed");if(typeof toast==="function")toast(T("اتحفظ الاختبار، بس حد المحاولات ما اتحفظش على السيرفر.","The quiz was saved, but the attempt limit was not stored on the server."));}
    else{delete QZ_DATA[c.sid];if(typeof toast==="function")toast(T("اتحفظ الاختبار بحد محاولات: ","Quiz saved with an attempt limit of ")+AR(att));}
  }catch(e){console.error("[org-quiz] max_attempts save failed:",e);}
};
const _orgQzRTL=qzRenderTcList;
qzRenderTcList=function(body,c,d){
  _orgQzRTL(body,c,d);
  try{
    body.querySelectorAll("[data-qzres]").forEach(function(b){
      const q=(d.quizzes||[]).find(function(x){return x.id===b.dataset.qzres;});
      if(!q||!q.max_attempts)return;
      const row=b.closest(".owrow"),sm=row?row.querySelector(".small"):null;
      if(sm&&!sm.dataset.orgAtt){sm.dataset.orgAtt="1";sm.textContent+=" · "+T("أقصى محاولات للطالب: ","Max attempts per student: ")+AR(q.max_attempts);}
    });
  }catch(e){}
};
const _orgQzStart=qzStartTake;
qzStartTake=function(c,q){
  if(q&&q.max_attempts&&typeof SESSION!=="undefined"&&SESSION.uid){
    const gate=function(d){
      const att=(d&&d.results?d.results:[]).filter(function(r){return r.quiz_id===q.id&&r.user_id===SESSION.uid;}).length;
      if(att>=q.max_attempts){
        if(typeof toast==="function")toast(T("استنفدت محاولاتك في الاختبار ده (","You have used all your attempts for this quiz (")+AR(q.max_attempts)+T(") — الحد ده حطته المنظمة."," attempts) — this limit was set by the organization."));
        return true;
      }
      return false;
    };
    const cached=QZ_DATA[c.sid];
    if(cached&&cached.loaded){if(gate(cached))return;}
    else{qzFetch(c.sid,true).then(function(d){if(!gate(d))_orgQzStart(c,q);}).catch(function(){_orgQzStart(c,q);});return;}
  }
  _orgQzStart(c,q);
};
const _orgQzRTR=qzRenderTakeResult;
qzRenderTakeResult=function(score,saved,saveErr){
  _orgQzRTR(score,saved,saveErr);
  try{
    const tk=QZ_TAKE;if(!tk)return;
    const q=tk.quiz,total=q.questions.length,wrong=[];
    if(score==null||!q.questions.every(function(qq){return typeof qq.correct==="number";}))return;
    q.questions.forEach(function(qq,i){if(tk.answers[i]!==qq.correct)wrong.push(i+1);});
    const sc=document.querySelector("#csBody .qzscore");if(!sc||$id("orgQzSummary"))return;
    const div=document.createElement("div");div.id="orgQzSummary";div.className="orgqzsum";
    div.innerHTML=wrong.length
      ?("<b>"+T("أخطأت في ","You got ")+AR(wrong.length)+T(" سؤال من "," questions wrong out of ")+AR(total)+"</b><span class=\"small\">"+T(" — الأسئلة الغلط أرقام: "," — the wrong questions are numbers: ")+wrong.map(function(n){return AR(n);}).join("، ")+T(" — راجعها في المراجعة اللي تحت."," — review them in the review below.")+"</span>")
      :("<b>"+T("كل إجاباتك صحيحة — ولا غلطة واحدة.","Every answer is correct — not a single mistake.")+"</b>");
    sc.after(div);
  }catch(e){}
};
/* student quiz cards: show the attempts left, disable when exhausted */
const _orgQzRCS=qzRenderCourseSection;
qzRenderCourseSection=function(){
  _orgQzRCS();
  let tries=0;
  const iv=setInterval(function(){
    tries++;
    const sec=$id("csQuizzes");
    if(!sec||tries>15){clearInterval(iv);return;}
    const btns=sec.querySelectorAll("[data-qztake]");
    if(!btns.length)return;
    clearInterval(iv);
    try{
      const c=(typeof CZ_CUR!=="undefined"&&CZ_CUR)?czByKey(CZ_CUR):null;if(!c||!c.sid)return;
      const d=QZ_DATA[c.sid];if(!d||!d.loaded)return;
      btns.forEach(function(b){
        const q=d.quizzes.find(function(x){return x.id===b.dataset.qztake;});
        if(!q||!q.max_attempts)return;
        const att=d.results.filter(function(r){return r.quiz_id===q.id&&r.user_id===SESSION.uid;}).length;
        const left=q.max_attempts-att;
        const card=b.closest(".qzcard"),p=card?card.querySelector(".small"):null;
        if(p&&!p.dataset.orgAtt){p.dataset.orgAtt="1";p.innerHTML+=" · "+T("المحاولات المتبقية: ","Attempts left: ")+AR(Math.max(0,left))+" / "+AR(q.max_attempts);}
        if(left<=0){b.disabled=true;b.textContent=T("استنفدت محاولاتك في هذا الاختبار","You have used all your attempts for this quiz");}
      });
    }catch(e){}
  },400);
};

/* ================= 5) the unified lecture: model ================= */
const ORG_STEP_META={
  theory:{icon:"📖",ar:"شرح نظري مكتوب",en:"Written theory"},
  video:{icon:"🎥",ar:"فيديو",en:"Video"},
  quiz:{icon:"📝",ar:"اختبار على المحاضرة",en:"Quiz on this lecture"},
  sim:{icon:"🧪",ar:"محاكاة من المنصة",en:"Platform simulation"},
  simreq:{icon:"🛠",ar:"محاكاة مطلوبة — تُبنى لك",en:"Requested simulation — built for you"},
  sheet:{icon:"📄",ar:"شيت / ورقة عمل",en:"Worksheet / sheet"}
};
function orgStepName(t){const m=ORG_STEP_META[t];return m?(LANG==="en"?m.en:m.ar):t;}
function orgParseSteps(lesson){
  /* A unified lecture is recognised by its step JSON, NOT by the kind
     column: the server's course_lessons table was created for the original
     kinds only ("video"/"theory") and rejects kind "lecture" with a check
     violation (23514), so orgSaveLecture falls back to storing unified
     lectures under kind "theory" with the JSON in theory_text. Detection
     by content keeps both storage forms working. */
  if(!lesson)return null;
  try{const j=JSON.parse(lesson.theory_text||"");if(j&&Array.isArray(j.steps))return j.steps;}catch(e){}
  return null;
}
function orgDefaultStep(t){
  if(t==="theory")return{t:"theory",text:""};
  if(t==="video")return{t:"video",url:"",text:""};
  if(t==="quiz")return{t:"quiz",title:"",maxAttempts:0,passPct:50,questions:[{q:"",choices:["","","",""],correct:0}]};
  if(t==="sim")return{t:"sim",exp:(CATALOG&&CATALOG.length?CATALOG[0].n:1)};
  if(t==="simreq")return{t:"simreq",topic:""};
  return{t:"sheet",title:"",text:"",url:""};
}

/* ================= 6) teacher: unified lecture builder ================= */
let ORG_ED=null;        /* {id|null, title, steps[]} while the v2 editor is open */
let ORG_LEGACY=null;    /* lesson id (or "new") while the legacy single-kind editor is delegated */
const _orgLsRB=lsRenderBuilder;
function orgStepSummary(steps){
  if(!steps||!steps.length)return "<span class=\"chip\">"+T("من غير خطوات","No steps")+"</span>";
  return steps.map(function(s){const m=ORG_STEP_META[s.t]||{icon:"•"};return "<span class=\"chip l0\">"+m.icon+" "+orgStepName(s.t)+"</span>";}).join(" ");
}
lsRenderBuilder=function(body,c,lessons){
  if(ORG_LEGACY){_orgLsRB(body,c,lessons);orgPatchLegacyList(body,lessons);return;}
  if(ORG_ED){orgRenderEditor(body,c,lessons);return;}
  const rows=lessons.map(function(l,i){
    const steps=orgParseSteps(l);
    if(LS_DEL_ARM===l.id){
      return "<div class=\"owrow\"><span class=\"grow\"><b>"+escHTML(l.title||"")+"</b><br><span class=\"small\" style=\"color:var(--red);font-weight:700\">"+T("متأكد من حذف هذه المحاضرة؟","Delete this lecture?")+"</span></span><button class=\"btn sm primary\" data-lsdelok=\""+l.id+"\">"+T("نعم، احذف","Yes, delete")+"</button><button class=\"btn sm\" data-lsdelno=\"1\">"+T("إلغاء","Cancel")+"</button></div>";
    }
    const badge=steps?"🧩":(l.kind==="video"?"🎥":"📖");
    const sub=steps?("<br><span class=\"orgchips\">"+orgStepSummary(steps)+"</span>"):"";
    return "<div class=\"owrow\"><span class=\"czbadge\">"+AR(i+1)+"</span><span class=\"grow\"><b>"+badge+" "+escHTML(l.title||"")+"</b>"+sub+"</span><span class=\"lsrowbtns\"><button class=\"btn sm\" data-lsup=\""+l.id+"\" "+(i===0?"disabled":"")+" aria-label=\"up\">↑</button><button class=\"btn sm\" data-lsdn=\""+l.id+"\" "+(i===lessons.length-1?"disabled":"")+" aria-label=\"down\">↓</button><button class=\"btn sm\" data-orgedit=\""+l.id+"\">"+T("تعديل","Edit")+"</button><button class=\"btn sm\" data-lsdel=\""+l.id+"\">"+T("حذف","Delete")+"</button></span></div>";
  }).join("");
  body.innerHTML=(rows||"<p class=\"small\">"+T("لسه ما فيش محاضرات — ضيف أول محاضرة موحّدة من الزر اللي تحت.","No lectures yet — add the first unified lecture with the button below.")+"</p>")
    +"<div style=\"border-top:2px solid var(--surface2);margin-top:14px;padding-top:12px\">"
    +"<button class=\"btn primary block\" id=\"orgNewLecture\">"+T("＋ محاضرة موحّدة جديدة — نظرية ثم فيديو ثم اختبار ثم محاكاة أو شيت","＋ New unified lecture — theory, then video, then quiz, then a simulation or a sheet")+"</button>"
    +"<button class=\"btn block\" id=\"orgNewLegacy\" style=\"margin-top:8px\">"+T("محاضرة مفردة بالنظام السابق (فيديو فقط أو نظرية فقط)","Single lecture in the previous style (video only or theory only)")+"</button>"
    +"<p class=\"small\" style=\"margin-top:8px\">"+T("المحاضرة الموحّدة هي النظام: الطالب يمشي في خطواتها بالترتيب — شرح نظري مكتوب، فيديو بيشتغل جوه المنصة من أي رابط، اختبار على المحاضرة نفسها، وبعدين محاكاة من تجارب المنصة أو شيت — وكل خطوة مش محتاجها المنظمة بتتخطاها.","The unified lecture is the system: the student walks its steps in order — written theory, a video that plays inside the platform from any link, a quiz on the lecture itself, then a platform simulation or a worksheet — and any step the organization does not need is simply skipped.")+"</p></div>";
  body.querySelectorAll("[data-lsup]").forEach(function(b){b.onclick=function(){lsMove(c,lessons,b.dataset.lsup,-1);};});
  body.querySelectorAll("[data-lsdn]").forEach(function(b){b.onclick=function(){lsMove(c,lessons,b.dataset.lsdn,1);};});
  body.querySelectorAll("[data-lsdel]").forEach(function(b){b.onclick=function(){LS_DEL_ARM=b.dataset.lsdel;lsRenderBuilder(body,c,lessons);};});
  body.querySelectorAll("[data-lsdelno]").forEach(function(b){b.onclick=function(){LS_DEL_ARM=null;lsRenderBuilder(body,c,lessons);};});
  body.querySelectorAll("[data-lsdelok]").forEach(function(b){b.onclick=function(){lsDelete(c,b.dataset.lsdelok);};});
  body.querySelectorAll("[data-orgedit]").forEach(function(b){
    b.onclick=function(){
      const l=lessons.find(function(x){return x.id===b.dataset.orgedit;});if(!l)return;
      if(orgParseSteps(l)){
        const steps=orgParseSteps(l)||[];
        ORG_ED={id:l.id,title:l.title||"",steps:JSON.parse(JSON.stringify(steps))};
        lsRenderBuilder(body,c,lessons);
      }else{
        ORG_LEGACY=l.id;LS_EDIT_ID=l.id;LS_DEL_ARM=null;
        lsRenderBuilder(body,c,lessons);
      }
      const t=$id("lsTitle")||$id("orgEdTitle");if(t)try{t.scrollIntoView({behavior:"smooth",block:"center"});}catch(e){}
    };
  });
  const nb=$id("orgNewLecture");
  if(nb)nb.onclick=function(){ORG_ED={id:null,title:"",steps:[orgDefaultStep("theory"),orgDefaultStep("video")]};lsRenderBuilder(body,c,lessons);const t=$id("orgEdTitle");if(t)try{t.scrollIntoView({behavior:"smooth",block:"center"});}catch(e){}};
  const lb=$id("orgNewLegacy");
  if(lb)lb.onclick=function(){ORG_LEGACY="new";LS_EDIT_ID=null;LS_KIND="video";lsRenderBuilder(body,c,lessons);};
};
function orgPatchLegacyList(body,lessons){
  try{
    body.querySelectorAll("[data-lsedit]").forEach(function(b){
      const l=lessons.find(function(x){return x.id===b.dataset.lsedit;});
      if(l&&orgParseSteps(l)){b.disabled=true;b.title=T("المحاضرات الموحّدة بتتعدل من قائمة المحاضرات","Unified lectures are edited from the lecture list");}
    });
    const back=document.createElement("button");
    back.className="btn block";back.style.marginTop="10px";
    back.textContent=T("→ ارجع لقائمة المحاضرات الموحّدة","→ Back to the unified lecture list");
    back.onclick=function(){ORG_LEGACY=null;LS_EDIT_ID=null;lsRenderPanel();};
    body.appendChild(back);
    const url=document.getElementById("lsUrl");
    if(url){const p=url.parentElement?url.parentElement.querySelector("p.small"):null;
      if(p)p.textContent=T("روابط مقبولة: يوتيوب (watch أو youtu.be أو Shorts)، Vimeo، ملف Google Drive، أي رابط مشغّل مباشر، أو ملف MP4 مباشر.","Accepted links: YouTube (watch, youtu.be or Shorts), Vimeo, a Google Drive file, any direct player link, or a direct MP4 file.");}
    ["lsText","lsVideoText"].forEach(function(id2){orgEqHelper($id(id2));});
  }catch(e){}
}
/* ----- the v2 editor ----- */
function orgEdCollect(){
  if(!ORG_ED)return;
  const t=$id("orgEdTitle");if(t)ORG_ED.title=t.value;
  document.querySelectorAll("#orgEdSteps [data-orgstep]").forEach(function(card){
    const i=+card.dataset.orgstep,st=ORG_ED.steps[i];if(!st)return;
    const v=function(sel){const el=card.querySelector(sel);return el?el.value:"";};
    if(st.t==="theory")st.text=v("[data-f='text']");
    else if(st.t==="video"){st.url=v("[data-f='url']");st.text=v("[data-f='text']");}
    else if(st.t==="sim")st.exp=+v("[data-f='exp']")||st.exp;
    else if(st.t==="simreq")st.topic=v("[data-f='topic']");
    else if(st.t==="sheet"){st.title=v("[data-f='title']");st.text=v("[data-f='text']");st.url=v("[data-f='url']");}
    else if(st.t==="quiz"){
      st.title=v("[data-f='title']");
      st.maxAttempts=+v("[data-f='att']")||0;
      st.passPct=Math.max(1,Math.min(100,+v("[data-f='pass']")||50));
      st.questions=[];
      card.querySelectorAll("[data-orgq]").forEach(function(qb){
        const q={q:(qb.querySelector("[data-f='q']")||{}).value||"",choices:[],correct:0};
        qb.querySelectorAll("[data-orgcrow]").forEach(function(r,ci){
          const txt=((r.querySelector("[data-f='c']")||{}).value||"").trim();
          const ok=!!(r.querySelector("input[type=radio]")||{}).checked;
          if(txt){q.choices.push(txt);if(ok)q.correct=q.choices.length-1;}
        });
        st.questions.push(q);
      });
    }
  });
}
function orgStepEditorHTML(st,i){
  const head="<div class=\"row between\"><b>"+(ORG_STEP_META[st.t]?ORG_STEP_META[st.t].icon:"")+" "+orgStepName(st.t)+"</b><span class=\"lsrowbtns\">"
    +"<button class=\"btn sm\" data-orgup=\""+i+"\" "+(i===0?"disabled":"")+">↑</button>"
    +"<button class=\"btn sm\" data-orgdn=\""+i+"\">↓</button>"
    +"<button class=\"btn sm\" data-orgsdel=\""+i+"\">"+T("حذف الخطوة","Remove step")+"</button></span></div>";
  let inner="";
  if(st.t==="theory"){
    inner="<label class=\"fldlbl\">"+T("نص الشرح النظري","Theory text")+"</label><textarea class=\"fld\" data-f=\"text\" rows=\"7\" maxlength=\"20000\" placeholder=\""+T("اكتب الشرح هنا — سطر فاضي بين كل فقرة والتانية، والمعادلات من مساعد المعادلات اللي تحت.","Write the explanation here — a blank line between paragraphs, and equations from the equation helper below.")+"\">"+escHTML(st.text||"")+"</textarea>";
  }else if(st.t==="video"){
    inner="<label class=\"fldlbl\">"+T("رابط الفيديو — يوتيوب أو Vimeo أو Drive أو أي مشغّل","Video link — YouTube, Vimeo, Drive or any player")+"</label><input class=\"fld\" data-f=\"url\" type=\"url\" dir=\"ltr\" value=\""+escHTML(st.url||"")+"\" placeholder=\"https://www.youtube.com/watch?v=…\">"
      +"<p class=\"small\" style=\"margin-top:4px\">"+T("الرابط بيشتغل جوه المنصة على طول — الطالب بيتفرج من غير ما يخرج منها.","The link plays inside the platform right away — the student watches without leaving it.")+"</p>"
      +"<label class=\"fldlbl\">"+T("نص الشرح تحت الفيديو (اختياري)","Explanation text under the video (optional)")+"</label><textarea class=\"fld\" data-f=\"text\" rows=\"5\" maxlength=\"20000\">"+escHTML(st.text||"")+"</textarea>";
  }else if(st.t==="quiz"){
    inner="<label class=\"fldlbl\">"+T("عنوان الاختبار","Quiz title")+"</label><input class=\"fld\" data-f=\"title\" type=\"text\" maxlength=\"80\" value=\""+escHTML(st.title||"")+"\" placeholder=\""+T("مثال: اختبار المحاضرة — قانون أوم","Example: Lecture quiz — Ohm's law")+"\">"
      +"<div class=\"row\" style=\"gap:8px;flex-wrap:wrap\"><span class=\"grow\"><label class=\"fldlbl\">"+T("أقصى محاولات للطالب","Max attempts per student")+"</label><select class=\"fld\" data-f=\"att\">"
      +[0,1,2,3].map(function(n){return "<option value=\""+n+"\" "+(st.maxAttempts===n?"selected":"")+">"+(n===0?T("غير محدود","Unlimited"):AR(n))+"</option>";}).join("")+"</select></span>"
      +"<span class=\"grow\"><label class=\"fldlbl\">"+T("نسبة النجاح ٪","Pass mark %")+"</label><input class=\"fld\" data-f=\"pass\" type=\"number\" min=\"1\" max=\"100\" value=\""+(st.passPct||50)+"\"></span></div>"
      +"<div data-orgqs>"+st.questions.map(function(q,qi){return orgQuestionEditorHTML(q,qi,i);}).join("")+"</div>"
      +"<button class=\"btn block\" data-orgaddq=\""+i+"\" style=\"margin-top:10px\">"+T("＋ سؤال جديد","＋ Add question")+"</button>";
  }else if(st.t==="sim"){
    const opts=(typeof CATALOG!=="undefined"?CATALOG:[]).filter(function(e){try{return expVisible(e.n);}catch(_){return true;}})
      .map(function(e){return "<option value=\""+e.n+"\" "+(st.exp===e.n?"selected":"")+">"+AR(e.n)+". "+escHTML(expTitle(e.n))+"</option>";}).join("");
    inner="<label class=\"fldlbl\">"+T("اختر التجربة من تجارب المنصة الـ١٢٠","Choose the experiment from the platform's 120")+"</label><select class=\"fld\" data-f=\"exp\">"+opts+"</select>"
      +"<p class=\"small\" style=\"margin-top:4px\">"+T("الطالب هيفتح التجربة من المحاضرة وينفّذها في المعمل التفاعلي — والهدف والتعليمات بيظهروا له في شاشة ما قبل المعمل، والمعمل نفسه تجربة وجدول ورسم بس.","The student opens the experiment from the lecture and runs it in the interactive lab — aim and instructions appear on the pre-lab screen, and the lab itself is bench, table and graph only.")+"</p>";
  }else if(st.t==="simreq"){
    inner="<label class=\"fldlbl\">"+T("موضوع التجربة المطلوبة","Topic of the requested experiment")+"</label><input class=\"fld\" data-f=\"topic\" type=\"text\" maxlength=\"120\" value=\""+escHTML(st.topic||"")+"\" placeholder=\""+T("مثال: قياس سرعة الصوت بأنبوبة الرنين","Example: Measuring the speed of sound with a resonance tube")+"\">"
      +"<p class=\"small\" style=\"margin-top:4px\">"+T("التجربة دي مش موجودة في المنصة — أول ما تحفظ المحاضرة، الطلب بيتبعت لمالك المنصة عشان يبنيهالك، والخطوة بتظهر للطالب «قيد الإنشاء» لحد ما تجهز.","This experiment is not on the platform yet — the moment you save the lecture, the request goes to the platform owner to build it for you, and the step shows to the student as under construction until it is ready.")+"</p>";
  }else if(st.t==="sheet"){
    inner="<label class=\"fldlbl\">"+T("عنوان الشيت","Worksheet title")+"</label><input class=\"fld\" data-f=\"title\" type=\"text\" maxlength=\"80\" value=\""+escHTML(st.title||"")+"\">"
      +"<label class=\"fldlbl\">"+T("نص الشيت / الأسئلة","Worksheet text / questions")+"</label><textarea class=\"fld\" data-f=\"text\" rows=\"6\" maxlength=\"20000\">"+escHTML(st.text||"")+"</textarea>"
      +"<label class=\"fldlbl\">"+T("رابط ملف الشيت (اختياري)","Worksheet file link (optional)")+"</label><input class=\"fld\" data-f=\"url\" type=\"url\" dir=\"ltr\" value=\""+escHTML(st.url||"")+"\" placeholder=\"https://…\">";
  }
  return "<div class=\"orgstep\" data-orgstep=\""+i+"\">"+head+inner+"</div>";
}
function orgQuestionEditorHTML(q,qi,si){
  const name="orgq"+si+"_"+qi;
  const rows=q.choices.map(function(ch,ci){
    return "<div class=\"qzcrow\" data-orgcrow><input type=\"radio\" name=\""+name+"\" "+(q.correct===ci?"checked":"")+"><input class=\"fld\" data-f=\"c\" type=\"text\" maxlength=\"200\" value=\""+escHTML(ch||"")+"\" placeholder=\""+T("نص الاختيار","Choice text")+"\"><button class=\"btn sm\" data-orgcdel aria-label=\"✕\">✕</button></div>";
  }).join("");
  return "<div class=\"qzqb\" data-orgq><div class=\"row between\"><b>"+T("سؤال ","Question ")+AR(qi+1)+"</b><button class=\"btn sm\" data-orgqdel>"+T("حذف السؤال","Delete question")+"</button></div>"
    +"<label class=\"fldlbl\">"+T("نص السؤال","Question text")+"</label><textarea class=\"fld\" data-f=\"q\" rows=\"2\" maxlength=\"500\">"+escHTML(q.q||"")+"</textarea>"
    +"<p class=\"small\" style=\"margin-top:8px\">"+T("الاختيارات — علّم الدائرة جنب الإجابة الصحيحة:","Choices — mark the circle next to the correct answer:")+"</p><div data-orgchoices>"+rows+"</div>"
    +"<button class=\"btn sm\" data-orgaddc style=\"margin-top:8px\">"+T("＋ اختيار","＋ Choice")+"</button></div>";
}
function orgRenderEditor(body,c,lessons){
  const ed=ORG_ED;if(!ed)return;
  /* NO orgEdCollect() here: every structural handler (add/delete question,
     add/delete choice, add/move/delete step) already collects from the DOM
     BEFORE mutating ORG_ED and then calls this render. Collecting again at
     render entry would re-read the pre-mutation DOM and silently revert the
     mutation — that double-collect is exactly why «+ سؤال جديد» appeared to
     do nothing: the pushed question was wiped by the second collect. */
  body.innerHTML="<button class=\"btn sm\" id=\"orgEdBack\">"+T("→ كل المحاضرات","← All lectures")+"</button>"
    +"<h3 style=\"margin:12px 0 2px\">"+(ed.id?T("تعديل المحاضرة الموحّدة","Edit the unified lecture"):T("محاضرة موحّدة جديدة","New unified lecture"))+"</h3>"
    +"<p class=\"small\">"+T("ابنِ المحاضرة خطوة خطوة بالترتيب اللي الطالب هيمشي بيه. كل خطوة تضيفها بتظهر له، وكل خطوة ما تضيفهاش بتتخطى.","Build the lecture step by step, in the order the student will walk. Every step you add appears to them; every step you skip is skipped.")+"</p>"
    +"<label class=\"fldlbl\" for=\"orgEdTitle\">"+T("عنوان المحاضرة","Lecture title")+"</label>"
    +"<input class=\"fld\" id=\"orgEdTitle\" type=\"text\" maxlength=\"120\" value=\""+escHTML(ed.title||"")+"\" placeholder=\""+T("مثال: المحاضرة الأولى — التيار الكهربائي وقانون أوم","Example: Lecture 1 — Electric current and Ohm's law")+"\">"
    +"<div id=\"orgEdSteps\">"+ed.steps.map(function(st,i){return orgStepEditorHTML(st,i);}).join("")+"</div>"
    +"<p class=\"small\" style=\"margin-top:12px\">"+T("ضيف خطوة:","Add a step:")+"</p>"
    +"<div class=\"ctlrow\" style=\"margin-top:6px\">"+Object.keys(ORG_STEP_META).map(function(t){return "<button type=\"button\" class=\"fchip\" data-orgaddstep=\""+t+"\">"+ORG_STEP_META[t].icon+" "+orgStepName(t)+"</button>";}).join("")+"</div>"
    +"<p class=\"small\" id=\"orgEdErr\" style=\"margin-top:10px;color:var(--red);font-weight:700\"></p>"
    +"<button class=\"btn primary block\" id=\"orgEdSave\" style=\"margin-top:6px\">"+(ed.id?T("حفظ المحاضرة","Save the lecture"):T("إضافة المحاضرة للكورس","Add the lecture to the course"))+"</button>";
  const back=$id("orgEdBack");if(back)back.onclick=function(){ORG_ED=null;lsRenderBuilder(body,c,lessons);};
  body.querySelectorAll("[data-orgaddstep]").forEach(function(b){b.onclick=function(){orgEdCollect();ORG_ED.steps.push(orgDefaultStep(b.dataset.orgaddstep));orgRenderEditor(body,c,lessons);};});
  body.querySelectorAll("[data-orgstep]").forEach(function(card){
    const i=+card.dataset.orgstep;
    const up=card.querySelector("[data-orgup]"),dn=card.querySelector("[data-orgdn]"),del=card.querySelector("[data-orgsdel]");
    if(up)up.onclick=function(){orgEdCollect();const t=ORG_ED.steps[i];ORG_ED.steps[i]=ORG_ED.steps[i-1];ORG_ED.steps[i-1]=t;orgRenderEditor(body,c,lessons);};
    if(dn)dn.onclick=function(){orgEdCollect();if(i>=ORG_ED.steps.length-1)return;const t=ORG_ED.steps[i];ORG_ED.steps[i]=ORG_ED.steps[i+1];ORG_ED.steps[i+1]=t;orgRenderEditor(body,c,lessons);};
    if(del)del.onclick=function(){orgEdCollect();ORG_ED.steps.splice(i,1);orgRenderEditor(body,c,lessons);};
    const ta=card.querySelector("[data-f='text']");if(ta)orgEqHelper(ta);
    card.querySelectorAll("[data-orgq]").forEach(function(qb){
      orgEqHelper(qb.querySelector("[data-f='q']"));
      const addc=qb.querySelector("[data-orgaddc]");
      if(addc)addc.onclick=function(){orgEdCollect();const st=ORG_ED.steps[i],qi2=[].indexOf.call(card.querySelectorAll("[data-orgq]"),qb);if(st.questions[qi2]&&st.questions[qi2].choices.length<6)st.questions[qi2].choices.push("");orgRenderEditor(body,c,lessons);};
      const delq=qb.querySelector("[data-orgqdel]");
      if(delq)delq.onclick=function(){orgEdCollect();const qi2=[].indexOf.call(card.querySelectorAll("[data-orgq]"),qb);ORG_ED.steps[i].questions.splice(qi2,1);orgRenderEditor(body,c,lessons);};
      qb.querySelectorAll("[data-orgcdel]").forEach(function(cd){
        cd.onclick=function(){orgEdCollect();const st=ORG_ED.steps[i],qi2=[].indexOf.call(card.querySelectorAll("[data-orgq]"),qb),crow=cd.closest("[data-orgcrow]"),ci2=[].indexOf.call(qb.querySelectorAll("[data-orgcrow]"),crow);if(st.questions[qi2]&&st.questions[qi2].choices.length>2)st.questions[qi2].choices.splice(ci2,1);orgRenderEditor(body,c,lessons);};
      });
    });
    const addq=card.querySelector("[data-orgaddq]");
    if(addq)addq.onclick=function(){orgEdCollect();ORG_ED.steps[i].questions.push({q:"",choices:["","","",""],correct:0});orgRenderEditor(body,c,lessons);};
  });
  const sv=$id("orgEdSave");if(sv)sv.onclick=function(){orgSaveLecture(c,lessons);};
}
function orgValidateSteps(steps){
  for(let i=0;i<steps.length;i++){
    const st=steps[i],n=AR(i+1);
    if(st.t==="theory"&&!String(st.text||"").trim())return T("الخطوة ","Step ")+n+T(": اكتب نص الشرح النظري."," — write the theory text.");
    if(st.t==="video"&&!lsVideoKind(st.url))return T("الخطوة ","Step ")+n+T(": رابط الفيديو مش مقبول — حط رابط يوتيوب أو Vimeo أو Drive أو أي مشغّل أو ملف MP4."," — the video link is not accepted: use a YouTube, Vimeo, Drive, any-player or direct MP4 link.");
    if(st.t==="simreq"&&!String(st.topic||"").trim())return T("الخطوة ","Step ")+n+T(": اكتب موضوع التجربة المطلوبة."," — write the requested experiment's topic.");
    if(st.t==="sheet"&&!String(st.text||"").trim()&&!String(st.url||"").trim())return T("الخطوة ","Step ")+n+T(": الشيت محتاج نص أو رابط ملف."," — the worksheet needs text or a file link.");
    if(st.t==="quiz"){
      if(!st.questions.length)return T("الخطوة ","Step ")+n+T(": الاختبار محتاج سؤال واحد على الأقل."," — the quiz needs at least one question.");
      for(let qi=0;qi<st.questions.length;qi++){
        const q=st.questions[qi];
        if(!String(q.q||"").trim()||q.choices.filter(function(x){return String(x).trim();}).length<2)
          return T("الخطوة ","Step ")+n+T("، السؤال "," , question ")+AR(qi+1)+T(" ناقص: نص واختيارين على الأقل."," is incomplete: it needs text and at least two choices.");
      }
    }
  }
  return "";
}
async function orgSaveLecture(c,lessons){
  orgEdCollect();
  const err=$id("orgEdErr");const say=function(t){if(err)err.textContent=t;};
  const ed=ORG_ED;if(!ed)return;
  if(!String(ed.title||"").trim()){say(T("اكتب عنوان المحاضرة أولًا.","Write the lecture title first."));return;}
  if(!ed.steps.length){say(T("ضيف خطوة واحدة على الأقل للمحاضرة.","Add at least one step to the lecture."));return;}
  const bad=orgValidateSteps(ed.steps);if(bad){say(bad);return;}
  const row={course_id:c.sid,title:ed.title.trim(),kind:"lecture",video_url:null,theory_text:JSON.stringify({v:2,steps:ed.steps})};
  const btn=$id("orgEdSave");if(btn){btn.disabled=true;btn.style.opacity=.6;}
  try{
    if(!ed.id)row.sort=lessons.length?Math.max.apply(null,lessons.map(function(l){return l.sort||0;}))+1:0;
    const writeRow=async function(rw){
      if(ed.id)return sbCall(SB.from("course_lessons").update(rw).eq("id",ed.id));
      return sbCall(SB.from("course_lessons").insert(rw));
    };
    let r=await writeRow(row);
    if(r&&r.error){
      /* capture the REAL PostgREST error (code/message/details/hint) in the
         console instead of letting sbErrText swallow it behind the generic
         «server error» line — this is the diagnostic trail for any future
         save failure. */
      console.error("[org-lecture] course_lessons save failed:",r.error);
      /* The live server's course_lessons kind check predates the unified
         lecture and accepts only the original kinds ("video"/"theory"):
         kind "lecture" is rejected with 23514 (check_violation). Retry the
         same row ONCE under kind "theory" — the step JSON in theory_text is
         what every reader detects (orgParseSteps), so the lecture behaves
         identically, and if the server's check is ever extended the primary
         "lecture" write simply succeeds first. */
      const em=String((r.error.code||"")+" "+(r.error.message||"")+" "+(r.error.details||"")+" "+(r.error.hint||""));
      if(/23514|check/i.test(em)){
        const retry=Object.assign({},row,{kind:"theory"});
        const r2=await writeRow(retry);
        if(r2&&r2.error){console.error("[org-lecture] fallback save (kind=theory) also failed:",r2.error);say(sbErrText(r2.error));return;}
        r=r2;
      }else{say(sbErrText(r.error));return;}
    }
  }catch(e){console.error("[org-lecture] course_lessons save threw:",e);say(sbErrText(e));return;}
  finally{if(btn){btn.disabled=false;btn.style.opacity=1;}}
  /* requested simulations go to the owner as build requests */
  try{
    ed.steps.filter(function(s){return s.t==="simreq";}).forEach(function(s){
      if(typeof EXP_REQUESTS!=="undefined")EXP_REQUESTS.push({topic:s.topic,level:"",notes:T("طلب من منشئ المحاضرات الموحّدة — كورس: ","Request from the unified lecture builder — course: ")+(c.title||""),by:SESSION.email,byName:(typeof curAccount==="function"&&curAccount())?curAccount().name:"",at:Date.now()});
      if(onServer()&&SESSION.uid)sbCall(SB.from("exp_requests").insert({teacher_id:SESSION.uid,topic:s.topic,level:"متوسط",notes:T("من محاضرة «","From the lecture «")+(ed.title||"")+T("» في كورس «","» in the course «")+(c.title||"")+T("»","»"),status:"pending"})).catch(function(){});
    });
  }catch(e){}
  ORG_ED=null;
  delete LS_DATA[c.sid];
  if(typeof toast==="function")toast(T("اتحفظت المحاضرة ✓","Lecture saved ✓"));
  lsRenderPanel();
}
const _orgLsSave=lsSaveLesson;
lsSaveLesson=async function(c,lessons){await _orgLsSave(c,lessons);ORG_LEGACY=null;};
const _orgLsPanel=lsRenderPanel;
lsRenderPanel=function(){
  _orgLsPanel();
  try{const el=$id("lsTcIntro");if(el)el.textContent=T("ابنِ الكورس محاضرة موحّدة خطوة خطوة: شرح نظري مكتوب، فيديو من أي مشغّل بيشتغل جوه المنصة، اختبار على المحاضرة، ومحاكاة من المنصة أو شيت — أو اطلب تجربة مش موجودة وهنبنيهالك. رتّب المحاضرات بالأسهم، وتابع تقدم طلابك من الجدول اللي تحت.","Build the course as unified lectures, step by step: written theory, a video from any player that plays inside the platform, a quiz on the lecture, and a platform simulation or a worksheet — or request an experiment that does not exist and we will build it for you. Order the lectures with the arrows, and follow your students' progress in the table below.");}catch(e){}
};

/* ================= 7) student: unified lecture player ================= */
let ORG_PLAY=null;
const _orgLsLV=lsRenderLessonView;
lsRenderLessonView=function(){
  const ctx=(typeof lsCurrentLesson==="function")?lsCurrentLesson():null;
  if(ctx&&ctx.l&&orgParseSteps(ctx.l)){orgOpenPlay(ctx);return;}
  _orgLsLV();
};
function orgParsePlayDetail(raw){
  /* the stored detail comes back as an object when the server's detail
     column is jsonb and as JSON text when it is a text column — accept
     both, and treat anything else as "no detail stored". */
  if(!raw)return null;
  try{const d=(typeof raw==="string")?JSON.parse(raw):raw;if(d&&typeof d==="object"&&!Array.isArray(d))return d;}catch(e){}
  return null;
}
function orgPlayDetail(steps){
  /* the per-step detail the unified player persists into its
     lesson_progress row: which steps are done, and for each quiz step
     the attempts used, the best score, the pass state, the last
     attempt's score and its answers (so the review screen can be
     rebuilt exactly as the student left it). */
  const P=ORG_PLAY;if(!P)return null;
  const det={v:1,done:{},quiz:{}};
  steps.forEach(function(st,i){
    if(P.done[i])det.done[i]=1;
    if(st.t==="quiz"&&P.quiz[i]){
      const q=P.quiz[i];
      if((q.attempts||0)>0||q.passed||(q.best||0)>0)det.quiz[i]={attempts:q.attempts||0,best:q.best||0,passed:!!q.passed,last:q.score||0,sel:(q.submitted&&Array.isArray(q.sel))?q.sel.slice():null};
    }
  });
  return det;
}
function orgOpenPlay(ctx){
  const steps=orgParseSteps(ctx.l);
  const body=$id("csBody");if(!body)return;
  if(!steps){
    body.innerHTML="<div class=\"card\"><h2 style=\"margin-top:0\">"+escHTML(ctx.l.title||"")+"</h2><p class=\"small\">"+T("تعذّر قراءة خطوات المحاضرة دي — بلغ منظمتك أو معلمك.","This lecture's steps could not be read — tell your organization or teacher.")+"</p><button class=\"btn sm\" id=\"orgPlayBack\">→ "+T("ارجع لمسار الكورس","Back to the course path")+"</button></div>";
    const b=$id("orgPlayBack");if(b)b.onclick=lsBackToPath;return;
  }
  const prog=ctx.d.prog[ctx.l.id]||{};
  const allDone=!!prog.completed;
  /* Restore the per-step detail the player itself persisted into the
     lesson_progress row (orgPersistPlay): which steps are done and, for
     each quiz step, the attempts used, the best score and the pass
     state. Without this the player restarted every lecture at step
     zero even though the server row already held the right percent —
     the defect found by the 2026-12-10 end-to-end test (75% on the
     server, yet 0 of 4 steps done and quiz attempts back at 0 of 2 on
     return). A row written before this detail existed carries none:
     only its completed flag and the sim derivation below can be
     honoured for it, and nothing is written back on open for such a
     row, so its stored percent is never regressed by a partial
     reconstruction. */
  const det=orgParsePlayDetail(prog.detail);
  ORG_PLAY={lessonId:ctx.l.id,idx:0,done:{},quiz:{}};
  steps.forEach(function(st,i){
    if(allDone)ORG_PLAY.done[i]=true;
    else if(st.t==="sim"){
      /* the sim step's completion is ALWAYS the experiment's real
         completion state, never a stored flag */
      if(typeof S!=="undefined"&&S.done&&S.done.has(st.exp))ORG_PLAY.done[i]=true;
    }
    else if(det&&det.done&&det.done[i])ORG_PLAY.done[i]=true;
    if(st.t==="quiz"&&det&&det.quiz&&det.quiz[i]){
      const qd=det.quiz[i];
      const sel=(Array.isArray(qd.sel)&&qd.sel.length===st.questions.length)?qd.sel.slice():null;
      ORG_PLAY.quiz[i]={sel:sel||st.questions.map(function(){return null;}),attempts:qd.attempts||0,submitted:!!sel,score:qd.last||0,passed:!!qd.passed,best:qd.best||0};
      if(qd.passed)ORG_PLAY.done[i]=true;
    }
  });
  const firstOpen=steps.findIndex(function(st,i){return !ORG_PLAY.done[i];});
  ORG_PLAY.idx=firstOpen<0?0:firstOpen;
  /* the sim step may have been completed in the lab since the last
     persist: when the restored state now implies a different percent
     or completion than the stored row, sync the row so the lecture
     (and certificate eligibility) completes without the student having
     to redo anything. Detail rows only — see the note above. */
  if(det){
    const dn=steps.filter(function(_,i){return ORG_PLAY.done[i];}).length;
    const pc=steps.length?Math.round(dn/steps.length*100):0,al=steps.length>0&&dn>=steps.length;
    if(pc!==(prog.watched_pct||0)||al!==!!prog.completed)orgPersistPlay(ctx,steps);
  }
  orgRenderPlay(ctx,steps);
}
async function orgPersistPlay(ctx,steps){
  const total=steps.length,doneN=steps.filter(function(_,i){return ORG_PLAY.done[i];}).length;
  const pct=total?Math.round(doneN/total*100):0,all=total>0&&doneN>=total;
  /* The percent and the completed flag stay exactly as they always
     were (the teacher's progress table and certificate eligibility
     read them), and the SAME lesson_progress upsert now also carries
     the player's per-step detail — steps done, and each quiz step's
     attempts used, best score and pass state — in the row's detail
     field, so leaving and returning restores the lecture exactly
     where the student stopped. The detail is sent as JSON text, which
     the server stores whether the column is jsonb or text; if the
     server rejects the extended row (a schema without the detail
     column), the plain percent upsert still runs so progress itself
     is never lost, and the real error is logged, never swallowed. */
  const det=orgPlayDetail(steps);
  const d=LS_DATA[ctx.c.sid];
  if(d){const prev=d.prog[ctx.l.id]||{};d.prog[ctx.l.id]=Object.assign({},prev,{user_id:SESSION.uid,lesson_id:ctx.l.id,watched_pct:pct,completed:all,detail:det});}
  if(det&&onServer()){
    try{
      const row={user_id:SESSION.uid,lesson_id:ctx.l.id,watched_pct:pct,completed:all,updated_at:new Date().toISOString(),detail:JSON.stringify(det)};
      const r=await sbCall(SB.from("lesson_progress").upsert(row,{onConflict:"user_id,lesson_id"}));
      if(r&&r.error){console.error("[org-play] lesson_progress detail upsert failed — saving percent only:",r.error);await lsSaveProgress(ctx.l.id,pct,all);}
    }catch(e){console.error("[org-play] lesson_progress detail upsert failed — saving percent only:",e);await lsSaveProgress(ctx.l.id,pct,all);}
  }else{
    await lsSaveProgress(ctx.l.id,pct,all);
  }
  return all;
}
function orgRenderPlay(ctx,steps){
  const body=$id("csBody");if(!body||!ORG_PLAY)return;
  const l=ctx.l,P=ORG_PLAY;
  const doneN=steps.filter(function(_,i){return P.done[i];}).length;
  const pct=steps.length?Math.round(doneN/steps.length*100):0;
  const firstOpen=steps.findIndex(function(_,i){return !P.done[i];});
  const chips=steps.map(function(st,i){
    const cls=P.done[i]?"done":(i===P.idx?"next":"");
    const locked=!(P.done[i]||i===P.idx||(firstOpen>=0&&i<=firstOpen));
    return "<button class=\"orgpchip "+cls+"\" data-orggo=\""+i+"\" "+(locked?"disabled":"")+">"+(P.done[i]?"✓ ":(ORG_STEP_META[st.t]?ORG_STEP_META[st.t].icon+" ":""))+AR(i+1)+". "+orgStepName(st.t)+"</button>";
  }).join("");
  body.innerHTML="<div class=\"card ls-lesson-card\"><div class=\"ls-lesson-text\" style=\"padding-top:2px\">"
    +"<button class=\"btn sm\" id=\"orgPlayBack\">→ "+T("ارجع لمسار الكورس","Back to the course path")+"</button>"
    +"<h2 style=\"margin-top:12px\">🧩 "+escHTML(l.title||"")+"</h2>"
    +"<p class=\"small ls-kindline\"><span class=\"chip l1\">"+T("محاضرة موحّدة","Unified lecture")+"</span> <span class=\"chip "+(doneN>=steps.length?"l0":"")+"\">"+AR(doneN)+" / "+AR(steps.length)+" "+T("خطوات","steps")+"</span></p>"
    +"<div class=\"lsprog "+(doneN>=steps.length?"done":"")+"\"><i style=\"width:"+pct+"%\"></i></div>"
    +"<div class=\"orgpnav\">"+chips+"</div>"
    +"<div id=\"orgStepBody\" style=\"margin-top:14px\"></div>"
    +"<div class=\"row\" style=\"gap:8px;margin-top:16px\"><button class=\"btn grow\" id=\"orgPrev\" "+(P.idx===0?"disabled":"")+">"+T("الخطوة السابقة","Previous step")+"</button>"
    +(P.idx<steps.length-1?"<button class=\"btn primary grow\" id=\"orgNext\" "+(P.done[P.idx]?"":"disabled")+">"+T("الخطوة التالية","Next step")+"</button>":"<button class=\"btn primary grow\" id=\"orgFinish\" "+(doneN>=steps.length?"":"disabled")+">"+T("إنهاء المحاضرة والرجوع للمسار","Finish the lecture and back to the path")+"</button>")
    +"</div>"
    +(P.idx<steps.length-1&&!P.done[P.idx]?"<p class=\"small\" style=\"margin-top:8px\">"+T("كمّل الخطوة دي الأول عشان تفتح اللي بعدها.","Complete this step first to unlock the next one.")+"</p>":"")
    +"</div></div>";
  const bk=$id("orgPlayBack");if(bk)bk.onclick=lsBackToPath;
  body.querySelectorAll("[data-orggo]").forEach(function(b){b.onclick=function(){P.idx=+b.dataset.orggo;orgRenderPlay(ctx,steps);window.scrollTo(0,0);};});
  const pv=$id("orgPrev");if(pv)pv.onclick=function(){if(P.idx>0){P.idx--;orgRenderPlay(ctx,steps);window.scrollTo(0,0);}};
  const nx=$id("orgNext");if(nx)nx.onclick=function(){if(P.idx<steps.length-1){P.idx++;orgRenderPlay(ctx,steps);window.scrollTo(0,0);}};
  const fn=$id("orgFinish");if(fn)fn.onclick=function(){lsBackToPath();};
  orgRenderStep(ctx,steps,P.idx);
}
function orgDoneBtnHTML(label){
  return "<button class=\"btn primary block\" id=\"orgStepDone\" style=\"margin-top:14px\">"+label+"</button>";
}
function orgWireDone(ctx,steps,i){
  const b=$id("orgStepDone");if(!b)return;
  b.onclick=async function(){
    ORG_PLAY.done[i]=true;
    const all=await orgPersistPlay(ctx,steps);
    if(all&&typeof toast==="function")toast(T("أكملت المحاضرة ✓","Lecture completed ✓"));
    if(ORG_PLAY.idx<steps.length-1)ORG_PLAY.idx++;
    orgRenderPlay(ctx,steps);window.scrollTo(0,0);
  };
}
function orgExpGoal(exp){
  /* The experiment's goal text, read exactly the way openExp paints it on
     the experiment screen (EN_G in English, exp.goal otherwise). There is
     NO global expGoal(): the only function of that name lives inside the
     Orbi assistant's IIFE, so the sim step calling expGoal(exp) threw a
     ReferenceError while its HTML string was being built — the
     #orgStepBody assignment never ran and the step rendered as a blank
     white area with no open/complete controls, locking the whole lecture
     (defect 1 of the 2026-12-10 organisations re-test). Read the goal
     directly here instead, and never let a lookup throw into the render. */
  try{
    if(LANG==="en")return (typeof EN_G!=="undefined"&&EN_G[exp.n])||exp.goal||"";
    return exp.goal||"";
  }catch(e){return (exp&&exp.goal)||"";}
}
function orgRenderStep(ctx,steps,i){
  const host=$id("orgStepBody");if(!host||!ORG_PLAY)return;
  const st=steps[i],P=ORG_PLAY,done=!!P.done[i];
  const head="<p class=\"small\" style=\"margin:0 0 8px\"><span class=\"chip "+(done?"l0":"l1")+"\">"+(ORG_STEP_META[st.t]?ORG_STEP_META[st.t].icon+" ":"")+orgStepName(st.t)+(done?" ✓":"")+"</span></p>";
  if(st.t==="theory"){
    host.innerHTML=head+"<div class=\"ls-lesson-body orgbody\">"+(orgRichHTML(st.text)||"<p class=\"small\">"+T("الخطوة دي من غير نص.","This step has no text.")+"</p>")+"</div>"
      +(done?"":orgDoneBtnHTML(T("قرأت الشرح وفهمته ✓","I read and understood the explanation ✓")));
    orgWireDone(ctx,steps,i);return;
  }
  if(st.t==="video"){
    const kind=lsVideoKind(st.url);
    host.innerHTML=head+"<div class=\"lsframe\">"+(kind?orgEmbedHTML(kind,st.url,st.title||ctx.l.title):"<p class=\"small\" style=\"color:#fff;padding:16px\">"+T("رابط الفيديو مش قابل للتشغيل هنا.","This video link cannot be played here.")+"</p>")+"</div>"
      +(st.text?"<div class=\"ls-lesson-body orgbody\" style=\"margin-top:12px\">"+orgRichHTML(st.text)+"</div>":"")
      +(done?"":orgDoneBtnHTML(T("شاهدت الفيديو كاملًا ✓","I watched the whole video ✓")));
    orgWireDone(ctx,steps,i);return;
  }
  if(st.t==="sim"){
    const exp=(typeof CATALOG!=="undefined")?CATALOG.find(function(e){return e.n===st.exp;}):null;
    const isDone=exp&&typeof S!=="undefined"&&S.done&&S.done.has(exp.n);
    host.innerHTML=head+(exp
      ?"<h3 style=\"margin:0\">🧪 "+escHTML(expTitle(exp.n))+"</h3><p style=\"margin-top:8px;line-height:1.9\">"+escHTML(orgExpGoal(exp))+"</p>"
        +"<button class=\"btn primary block\" id=\"orgSimOpen\" style=\"margin-top:10px\">"+T("افتح التجربة — الهدف والتعليمات أولًا، وبعدها المعمل","Open the experiment — aim and instructions first, then the lab")+"</button>"
        +(isDone?"<p style=\"margin-top:10px\"><span class=\"chip l0\">"+T("أنجزت التجربة دي في المعمل ✓","You completed this experiment in the lab ✓")+"</span></p>"
                 :"<p class=\"small\" style=\"margin-top:10px\">"+T("الخطوة بتتعلم مكتملة تلقائيًا أول ما تنجز التجربة في المعمل. نفّذتها ولسه مش متعلمة؟ دوس تحديث الحالة.","This step completes automatically once you finish the experiment in the lab. Already did it? Press refresh status.")+"</p><button class=\"btn sm\" id=\"orgSimRefresh\">"+T("↻ تحديث الحالة","↻ Refresh status")+"</button>")
      :"<p class=\"small\">"+T("التجربة دي مش متاحة دلوقتي.","This experiment is not available right now.")+"</p>");
    const ob=$id("orgSimOpen");if(ob&&exp)ob.onclick=function(){openExp(exp.n);};
    const rb=$id("orgSimRefresh");if(rb)rb.onclick=function(){
      if(exp&&typeof S!=="undefined"&&S.done&&S.done.has(exp.n)){ORG_PLAY.done[i]=true;orgPersistPlay(ctx,steps);}
      orgRenderPlay(ctx,steps);
    };
    return;
  }
  if(st.t==="simreq"){
    host.innerHTML=head+"<h3 style=\"margin:0\">🛠 "+escHTML(st.topic||"")+"</h3>"
      +"<p style=\"margin-top:8px;line-height:1.9\">"+T("التجربة دي المنصة لسه بتبنيهالك مخصوص — طلبها وصل مالك المنصة من منظمتك، وأول ما تجهز هتظهر هنا مكان الرسالة دي وتنفّذها في المعمل زي أي تجربة.","The platform is still building this experiment for you — your organization's request reached the platform owner, and the moment it is ready it will appear here in place of this message, ready to run in the lab like any experiment.")+"</p>"
      +(done?"":orgDoneBtnHTML(T("فهمت ✓","Understood ✓")));
    orgWireDone(ctx,steps,i);return;
  }
  if(st.t==="sheet"){
    host.innerHTML=head+"<h3 style=\"margin:0\">📄 "+escHTML(st.title||T("شيت","Worksheet"))+"</h3>"
      +(st.text?"<div class=\"ls-lesson-body orgbody\" style=\"margin-top:8px\">"+orgRichHTML(st.text)+"</div>":"")
      +(st.url?"<a class=\"btn block\" href=\""+escHTML(st.url)+"\" target=\"_blank\" rel=\"noopener\" style=\"margin-top:10px\">"+T("افتح ملف الشيت","Open the worksheet file")+"</a>":"")
      +(done?"":orgDoneBtnHTML(T("اطّلعت على الشيت وحلّيته ✓","I read and solved the worksheet ✓")));
    orgWireDone(ctx,steps,i);return;
  }
  if(st.t==="quiz"){orgRenderQuizStep(ctx,steps,i,host,head);return;}
  host.innerHTML=head+"<p class=\"small\">"+T("خطوة غير معروفة.","Unknown step.")+"</p>";
}
function orgRenderQuizStep(ctx,steps,i,host,head){
  const st=steps[i],P=ORG_PLAY;
  if(!P.quiz[i])P.quiz[i]={sel:st.questions.map(function(){return null;}),attempts:0,submitted:false,score:0,passed:false,best:0};
  const qz=P.quiz[i];
  const maxA=st.maxAttempts||0,left=maxA?maxA-qz.attempts:Infinity;
  const attLine="<p class=\"small\" style=\"margin-top:4px\">"+(maxA?(T("المحاولات: ","Attempts: ")+AR(qz.attempts)+" / "+AR(maxA)+(left<=0&&!qz.passed?" — "+T("استنفدتها","you have used them all"):"")):T("المحاولات: غير محدودة","Attempts: unlimited"))+" · "+T("النجاح من ","Pass mark: ")+AR(st.passPct||50)+(LANG==="en"?"%":"٪")+"</p>";
  if(qz.submitted){
    const total=st.questions.length,wrong=[];
    st.questions.forEach(function(qq,qi){if(qz.sel[qi]!==qq.correct)wrong.push(qi+1);});
    host.innerHTML=head+"<h3 style=\"margin:0\">📝 "+escHTML(st.title||T("اختبار المحاضرة","Lecture quiz"))+"</h3>"+attLine
      +"<div class=\"qzscore\"><b>"+AR(qz.score)+" / "+AR(total)+"</b><span class=\"small\">"+T("درجتك","Your score")+"</span></div>"
      +(((qz.best||0)>qz.score)?"<p class=\"small\" style=\"margin-top:6px\">"+T("أفضل نتيجة مسجّلة لك في الاختبار ده: ","Your best recorded score in this quiz: ")+"<b>"+AR(qz.best)+" / "+AR(total)+"</b>"+T(" — هي دي النتيجة اللي بتتحسب لك."," — that is the result that counts for you.")+"</p>":"")
      +"<div class=\"orgqzsum\">"+(wrong.length?("<b>"+T("أخطأت في ","You got ")+AR(wrong.length)+T(" سؤال: "," questions wrong: ")+"</b><span class=\"small\">"+wrong.map(function(n){return AR(n);}).join("، ")+"</span>"):("<b>"+T("كل إجاباتك صحيحة.","Every answer is correct.")+"</b>"))+"</div>"
      +(qz.passed?"<p style=\"margin-top:10px\"><span class=\"chip l0\">"+T("نجحت في اختبار المحاضرة ✓ — الخطوة اكتملت","You passed the lecture quiz ✓ — the step is complete")+"</span></p>":"<p style=\"margin-top:10px\"><span class=\"chip l2\">"+T("لسه ما وصلتش لدرجة النجاح","You have not reached the pass mark yet")+"</span></p>")
      +st.questions.map(function(qq,qi){
        return "<div class=\"qzrev\"><p style=\"margin:0\"><b>"+AR(qi+1)+". </b>"+orgRichInline(qq.q||"")+"</p>"
          +(qq.choices||[]).map(function(ch,j){
            const isC=j===qq.correct,isM=j===qz.sel[qi];
            return "<div class=\"qzrevrow "+(isC?"ok":isM?"bad":"")+"\">"+orgRichInline(ch)+(isC?" <span class=\"chip l0\">"+T("الإجابة الصحيحة","Correct answer")+"</span>":"")+(isM&&!isC?" <span class=\"chip l2\">"+T("إجابتك","Your answer")+"</span>":"")+(isM&&isC?" <span class=\"chip l0\">"+T("إجابتك ✓","Your answer ✓")+"</span>":"")+"</div>";
          }).join("")+(qz.sel[qi]===null?"<p class=\"small\" style=\"margin-top:6px\">"+T("ما جاوبتش على السؤال ده.","You did not answer this question.")+"</p>":"")+"</div>";
      }).join("")
      +((left>0)?"<button class=\"btn primary block\" id=\"orgQzRetry\" style=\"margin-top:12px\">"+T("إعادة الاختبار","Retake the quiz")+"</button>":"")
      +((!qz.passed&&left<=0)?"<p class=\"small\" style=\"margin-top:10px;color:var(--red);font-weight:700\">"+T("استنفدت محاولات الاختبار ده — الحد ده حطته المنظمة. تواصل مع معلمك لو محتاج محاولة إضافية.","You have used all attempts for this quiz — this limit was set by the organization. Contact your teacher if you need another attempt.")+"</p>":"");
    const rt=$id("orgQzRetry");
    if(rt)rt.onclick=function(){qz.sel=st.questions.map(function(){return null;});qz.submitted=false;orgRenderPlay(ctx,steps);};
    return;
  }
  host.innerHTML=head+"<h3 style=\"margin:0\">📝 "+escHTML(st.title||T("اختبار المحاضرة","Lecture quiz"))+"</h3>"+attLine
    +st.questions.map(function(qq,qi){
      return "<div class=\"qzrev\" style=\"margin-top:12px\"><p style=\"margin:0 0 8px\"><b>"+AR(qi+1)+". </b>"+orgRichInline(qq.q||"")+"</p>"
        +(qq.choices||[]).map(function(ch,j){return "<button class=\"qzopt "+(qz.sel[qi]===j?"sel":"")+"\" data-orgqz=\""+qi+":"+j+"\">"+orgRichInline(ch)+"</button>";}).join("")+"</div>";
    }).join("")
    +"<button class=\"btn primary block\" id=\"orgQzSubmit\" style=\"margin-top:14px\">"+T("تسليم الاختبار","Submit the quiz")+"</button>";
  host.querySelectorAll("[data-orgqz]").forEach(function(b){
    b.onclick=function(){const pr=b.dataset.orgqz.split(":");qz.sel[+pr[0]]=+pr[1];orgRenderStep(ctx,steps,i);};
  });
  const sb=$id("orgQzSubmit");
  if(sb)sb.onclick=function(){
    let score=0;st.questions.forEach(function(qq,qi){if(qz.sel[qi]===qq.correct)score++;});
    qz.score=score;qz.attempts++;qz.submitted=true;
    /* the recorded result is the BEST attempt: a retake can only improve
       it, never lower it — and once any attempt has passed, the step
       stays passed (it is already persisted complete), so a weaker
       retake must not un-pass it (defect 2 of the 2026-12-10 re-test:
       the retake button itself was missing after a pass). */
    if(score>(qz.best||0))qz.best=score;
    const passedNow=st.questions.length?Math.round(score*100/st.questions.length)>=(st.passPct||50):false;
    qz.passed=passedNow||!!qz.passed;
    if(qz.passed)ORG_PLAY.done[i]=true;
    /* EVERY finished attempt persists — passed or not — so the
       attempts used and the best score live in the lesson_progress
       detail on the server, not only in this page session (previously
       a failed attempt, and even a passed one's attempt count, were
       lost the moment the student left the lecture). */
    orgPersistPlay(ctx,steps);
    orgRenderPlay(ctx,steps);
  };
}
/* course path: lecture rows open the unified player with the right label */
const _orgLsFill=lsFillCustomCourse;
lsFillCustomCourse=async function(c){
  await _orgLsFill(c);
  try{
    const main=$id("csCustomMain");if(!main)return;
    const d=LS_DATA[c.sid];if(!d)return;
    main.querySelectorAll("[data-lsopen2]").forEach(function(b){
      const l=d.lessons.find(function(x){return x.id===b.dataset.lsopen2;});
      if(l&&orgParseSteps(l)){
        b.textContent=T("افتح المحاضرة","Open the lecture");
        const row=b.closest(".owrow"),bold=row?row.querySelector("b"):null;
        if(bold&&bold.textContent.indexOf("🧩")<0)bold.textContent="🧩 "+(l.title||"");
      }
    });
  }catch(e){}
};

/* ================= 8) certificates: organization logo + certificate ID ================= */
let ORG_PENDING_LOGO="";
(function orgLogoField(){
  const org=$id("tcOrg");if(!org||$id("tcOrgLogo"))return;
  const html="<label class=\"fldlbl\" for=\"tcOrgLogo\" id=\"tcOrgLogoLbl\">"+T("رابط شعار المنظمة (اختياري) — بيظهر على شهادات طلابك","Organization logo link (optional) — it appears on your students' certificates")+"</label>"
    +"<input class=\"fld\" id=\"tcOrgLogo\" type=\"url\" dir=\"ltr\" maxlength=\"500\" placeholder=\"https://…/logo.png\">";
  org.insertAdjacentHTML("afterend",html);
  const cc=$id("tcCCreate");
  if(cc)cc.addEventListener("click",function(){const v=($id("tcOrgLogo")||{}).value||"";ORG_PENDING_LOGO=String(v).trim();});
})();
const _orgLsOpen=lsOpenPanel;
lsOpenPanel=function(key){
  _orgLsOpen(key);
  try{
    if(!ORG_PENDING_LOGO)return;
    const c=key?czByKey(key):null;
    if(c&&c.type==="custom"&&Math.abs(Date.now()-(+c.id||0))<20000){
      c.orgLogo=ORG_PENDING_LOGO;
      if(onServer()&&c.sid&&typeof czSyncServerFields==="function")czSyncServerFields(c);
    }
    ORG_PENDING_LOGO="";
  }catch(e){}
};
const _orgCertCard=certCardHTML;
certCardHTML=function(cert,course){
  let h=_orgCertCard(cert,course);
  try{
    const logo=(course&&course.orgLogo)||"";
    if(logo)h=h.replace(/(<div class="certcard[^"]*"[^>]*>)/,"$1<img class=\"orgcertlogo\" src=\""+escHTML(logo)+"\" alt=\"\">");
    if(cert&&cert.code){
      h=h.replace(/<\/div>\s*$/,"<p class=\"small\" style=\"margin-top:6px\">"+T("معرّف الشهادة (Certificate ID): ","Certificate ID: ")+"<b dir=\"ltr\">"+escHTML(cert.code)+"</b>"+T(" — يتحقق منه أي شخص من صفحة «شهاداتي»"," — anyone can verify it from the My Certificates page")+"</p></div>");
    }
  }catch(e){}
  return h;
};
const _orgLsCustom=lsRenderCustomCourse;
lsRenderCustomCourse=function(c){
  _orgLsCustom(c);
  try{
    if(!c.orgLogo)return;
    const body=$id("csBody");if(!body||body.querySelector(".orglogo"))return;
    const h2=body.querySelector("h2");if(!h2)return;
    const img=document.createElement("img");
    img.className="orglogo";img.src=c.orgLogo;img.alt="";
    img.style.cssText="height:44px;max-width:150px;object-fit:contain;display:block;margin-bottom:8px";
    h2.before(img);
  }catch(e){}
};
})();
