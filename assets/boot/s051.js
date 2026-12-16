
"use strict";
/* ================= ORGANIZATIONS PLATFORM - student side: course path, lesson views, certificates ================= */
/* ---------------- custom course screen (student path) ---------------- */
function lsRenderCustomCourse(c){
  const body=document.getElementById("csBody");if(!body)return;
  const back=document.getElementById("csBack");if(back)back.textContent=T("→ الرئيسية","← Home");
  const mine=czMine(c);
  body.innerHTML=`
   <div class="card">
     <div class="row between"><h2 style="margin:0">${escHTML(c.title||"")}</h2><span class="chip l1">${T("كورس متكامل","Integrated course")}</span></div>
     ${c.org?`<p style="margin-top:6px"><b>${T("تقديم:","Presented by:")} ${escHTML(c.org)}</b></p>`:`<p class="small" style="margin-top:6px">${T("كورس من إعداد:","Course by:")} ${escHTML(c.byName||"")}</p>`}
     ${c.desc?`<p style="margin-top:6px;line-height:1.85">${escHTML(c.desc)}</p>`:""}
     <p class="small" style="margin-top:6px">${czHasPassword(c)?`<span class="chip l1">${T("مقفول بكلمة سر","Password-locked")}</span>`:`<span class="chip l0">${T("بالكود فقط","Code only")}</span>`}</p>
     ${mine?`<p class="small" style="margin-top:10px">${T("كود الانضمام اللي تبعته لطلابك:","The join code you send your students:")}</p><div class="czcoderow"><div class="czcode">${escHTML(c.code||"-")}</div><button class="btn sm" data-czcopy="${escHTML(c.code||"")}">${T("نسخ الكود","Copy code")}</button></div><button class="btn block" id="csManage2" style="margin-top:8px">${T("إدارة الكورس في مساحة المنظمات","Manage the course in the Organizations workspace")}</button><button class="btn block" id="csLessons2" style="margin-top:8px">${T("محاضرات الكورس وتقدم الطلاب","Course lectures & student progress")}</button>`:""}
     <div id="csCustomMain" style="margin-top:14px"><p class="small">${T("جارٍ تحميل محاضرات الكورس…","Loading the course lectures…")}</p></div>
   </div>`;
  const mg=document.getElementById("csManage2");if(mg)mg.onclick=()=>{showScreen("scr-teacher");czOpenManage(c.id);};
  const lb=document.getElementById("csLessons2");if(lb)lb.onclick=()=>{showScreen("scr-teacher");lsOpenPanel(czKey(c));};
  lsFillCustomCourse(c);
}
async function lsFillCustomCourse(c){
  const main0=document.getElementById("csCustomMain");
  if(!c.sid){
    if(main0)main0.innerHTML=`<p class="small">${T("هذا الكورس غير محفوظ على السيرفر بعد، محاضراته وتقدمك بيتحفظوا على السيرفر، فاستنى لما يتزامن وافتحه من جديد.","This course is not saved on the server yet, its lectures and your progress live on the server, so wait until it syncs and open it again.")}</p>`;
    return;
  }
  let d=await lsFetch(c.sid,false);
  /* loaded-flag discipline (same as certRenderSection): lsFetch can hand
     back its in-flight placeholder (lessons:[] , loaded:false): trusting
     it once rendered a false «0 of 0 lectures, 0%» header and a false
     «no lectures added yet» text on a course that HAS lectures. Force one
     real fetch; if the data STILL is not loaded, render only a loading /
     retry state: progress numbers and the empty text wait for a
     completed fetch. */
  if(!d.loaded)d=await lsFetch(c.sid,true);
  const main=document.getElementById("csCustomMain");
  if(!main||CZ_CUR!==czKey(c)||LS_VIEW||QZ_TAKE||CERT_VIEW)return;
  if(!d.loaded){
    main.innerHTML=`<p class="small">${T("تعذّر تحميل محاضرات الكورس من السيرفر، راجع اتصالك وحاول تاني.","The course lectures could not be loaded from the server, check your connection and try again.")}</p><button class="btn sm" id="csLsRetry" style="margin-top:8px">${T("↻ إعادة تحميل المحاضرات","↻ Reload lectures")}</button>`;
    const rb=document.getElementById("csLsRetry");
    if(rb)rb.onclick=()=>{delete LS_DATA[c.sid];if(CZ_CUR===czKey(c))lsFillCustomCourse(c);};
    return;
  }
  const total=d.lessons.length;
  const doneN=d.lessons.filter(l=>d.prog[l.id]&&d.prog[l.id].completed).length;
  const pct=total?Math.round(doneN/total*100):0;
  const nextL=d.lessons.find(l=>!(d.prog[l.id]&&d.prog[l.id].completed));
  main.innerHTML=`
    <h3 style="margin:0">${T("تقدّمك في الكورس","Your progress in this course")}</h3>
    <div class="czbar" style="margin-top:8px"><i style="width:${pct}%"></i></div>
    <p class="small" style="margin-top:6px">${AR(doneN)} ${T("من","of")} ${AR(total)} ${T("محاضرات أكملتها, ","lectures completed, ")}${AR(pct)}${LANG==="en"?"%":"٪"}</p>
    ${total?`<h3 style="margin-top:14px">${T("مسار المحاضرات: بالترتيب","Lecture path: in order")}</h3>
    ${safeMap(d.lessons,(l,i)=>{
      const p=d.prog[l.id]||{};const done=!!p.completed;const isNext=nextL&&nextL.id===l.id;
      const state=done?`<span class="chip l0">${T("أكملتها ✓","Completed ✓")}</span>`:isNext?`<span class="chip l1">${T("التالية","Next")}</span>`:(l.kind==="video"&&(p.watched_pct||0)>0?`<span class="chip l0">${T("شاهدت ","Watched ")}${AR(p.watched_pct)}${LANG==="en"?"%":"٪"}</span>`:"");
      return `<div class="owrow"><span class="czbadge ${done?"done":isNext?"next":""}">${done?"✓":AR(i+1)}</span><span class="grow"><b>${l.kind==="video"?"🎥":"📖"} ${escHTML(l.title||"")}</b> ${state}</span><button class="btn sm" data-lsopen2="${l.id}">${l.kind==="video"?T("شاهد المحاضرة","Watch the lecture"):T("اقرأ المحاضرة","Read the lecture")}</button></div>`;
    }).join("")}`:`<p class="small" style="margin-top:8px">${T("المنظمة لسه ما ضافتش محاضرات للكورس ده.","The organization has not added lectures to this course yet.")}</p>`}`;
  main.querySelectorAll("[data-lsopen2]").forEach(b=>{b.onclick=()=>{LS_VIEW={lessonId:b.dataset.lsopen2};lsRenderLessonView();window.scrollTo(0,0);};});
}
/* ---------------- lesson sub-views ---------------- */
function lsCurrentLesson(){
  const c=CZ_CUR?czByKey(CZ_CUR):null;
  if(!c||!LS_VIEW||!c.sid)return null;
  const d=LS_DATA[c.sid];
  if(!d)return null;
  const l=d.lessons.find(x=>x.id===LS_VIEW.lessonId);
  return l?{c:c,l:l,d:d}:null;
}
function lsRenderLessonView(){
  const body=document.getElementById("csBody");if(!body)return;
  const ctx=lsCurrentLesson();
  if(!ctx){
    const c=CZ_CUR?czByKey(CZ_CUR):null;
    if(c&&c.sid&&LS_VIEW){lsFetch(c.sid,false).then(()=>{if(LS_VIEW)lsRenderLessonView();}).catch(()=>{});body.innerHTML=`<div class="card"><p class="small">${T("جارٍ تحميل المحاضرة…","Loading the lecture…")}</p></div>`;return;}
    LS_VIEW=null;renderCourseScreen();return;
  }
  if(ctx.l.kind==="video")lsRenderVideoView(ctx);
  else lsRenderTheoryView(ctx);
}
function lsBackToPath(){
  lsCleanupVideo(true);
  LS_VIEW=null;
  renderCourseScreen();
  window.scrollTo(0,0);
}
/* ---- video lesson: YouTube IFrame API or a direct MP4, with real watch progress ---- */
let LS_YT_API=null;
function lsYtApiReady(){
  if(window.YT&&YT.Player)return Promise.resolve();
  if(LS_YT_API)return LS_YT_API;
  LS_YT_API=new Promise(res=>{
    let done=false;const fin=()=>{if(!done){done=true;res();}};
    const prev=window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady=function(){try{if(typeof prev==="function")prev();}catch(e){}fin();};
    if(!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){
      const s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";document.head.appendChild(s);
    }
    setTimeout(fin,6000); /* API blocked: resolve anyway; the plain embed still shows, watch tracking simply waits for the API */
  });
  return LS_YT_API;
}
/* Real watch tracking, interval union method.
   How the watched fraction is stored: the fraction lives in the EXISTING
   lesson_progress.watched_pct integer column (0 to 100), written through
   the existing lsSaveProgress upsert on (user_id, lesson_id), alongside
   the existing completed flag. No new server field was needed.
   How it is measured: only spans that actually played are accumulated.
   Each observation while the player is playing contributes the interval
   from the previous observed position to the current one, and only when
   the step is a plausible continuous-play step. A seek jumps the position
   without a plausible step, so the skipped span is never added. The
   watched seconds are the size of the UNION of all played intervals, so
   replaying a span never double counts. Completion needs union/duration
   at 90 percent or more, and fires once (the completed flag is only set
   on the transition and persisted saves are idempotent upserts).
   Resuming: the stored watched_pct seeds a base interval from the start
   of the video (the honest best reconstruction from a single stored
   fraction), so a returning student keeps their accumulated fraction and
   continues from it instead of restarting at zero. */
function lsUnionSeconds(intervals){
  if(!intervals||!intervals.length)return 0;
  const sorted=intervals.filter(iv=>iv&&isFinite(iv[0])&&isFinite(iv[1])&&iv[1]>iv[0]).slice().sort((a,b)=>a[0]-b[0]);
  if(!sorted.length)return 0;
  let total=0,cs=sorted[0][0],ce=sorted[0][1];
  for(let i=1;i<sorted.length;i++){
    if(sorted[i][0]<=ce){if(sorted[i][1]>ce)ce=sorted[i][1];}
    else{total+=ce-cs;cs=sorted[i][0];ce=sorted[i][1];}
  }
  return total+(ce-cs);
}
function lsVidEnsureBase(){
  const v=LS_VID;if(!v||v.baseInit||!(v.duration>0))return;
  v.baseInit=true;
  if(v.basePct>0)v.intervals.push([0,v.duration*v.basePct/100]);
}
function lsVidObserve(cur,dur,isPlaying,maxStep){
  const v=LS_VID;if(!v)return;
  if(typeof dur==="number"&&isFinite(dur)&&dur>0&&v.duration!==dur){v.duration=dur;lsVidEnsureBase();}
  if(typeof cur!=="number"||!isFinite(cur)||cur<0)return;
  if(v.duration>0&&cur>v.duration)cur=v.duration;
  if(!isPlaying){v.lastT=null;return;}
  if(v.lastT!=null){
    const delta=cur-v.lastT;
    const stepLimit=(typeof maxStep==="number"&&maxStep>0)?maxStep:2.5;
    if(delta>0&&delta<=stepLimit)v.intervals.push([v.lastT,cur]);
  }
  v.lastT=cur;
  lsVidRecalc();
}
function lsVidRecalc(){
  const v=LS_VID;if(!v)return;
  if(!(v.duration>0))return;
  lsVidEnsureBase();
  const union=lsUnionSeconds(v.intervals);
  let pct=Math.floor(100*union/v.duration);
  pct=Math.max(0,Math.min(100,pct));
  if(pct>v.max)v.max=pct;
  const was=v.completed;
  if(v.max>=90&&!v.completed)v.completed=true;
  const p=document.getElementById("lsWatchPct");if(p)p.textContent=AR(v.max)+(LANG==="en"?"%":"٪");
  const b=document.getElementById("lsWatchBar");if(b)b.style.width=v.max+"%";
  const bar=document.getElementById("lsWatchProg");if(bar)bar.classList.toggle("done",!!v.completed);
  const st=document.getElementById("lsWatchState");
  if(st){st.textContent=v.completed?T("تمت المشاهدة ✓","Watched ✓"):T("جارية المشاهدة","Watching");st.classList.toggle("done",!!v.completed);}
  const d=LS_DATA[v.sid];
  if(d){const ex=d.prog[v.lessonId]||{};ex.watched_pct=Math.max(ex.watched_pct||0,v.max);if(v.completed)ex.completed=true;d.prog[v.lessonId]=ex;}
  if(v.completed&&!was){
    const dl=document.getElementById("lsDoneLbl");if(dl)dl.textContent=T("أكملت هذه المحاضرة ✓","You completed this lecture ✓");
    if(!v.doneToast){v.doneToast=true;if(typeof toast==="function")toast(T("أكملت المحاضرة ✓","Lecture completed ✓"));}
    lsVidPersist();
  }else if(v.max-v.lastSaved>=2){
    lsVidPersist();
  }
}
/* kept as a thin alias: older call sites ticked with a position percent,
   which is exactly what must NOT be trusted on its own anymore */
function lsRenderVideoView(ctx){
  const c=ctx.c,l=ctx.l,d=ctx.d;
  const body=document.getElementById("csBody");if(!body)return;
  lsCleanupVideo(false);
  const prog=d.prog[l.id]||{};
  const kind=lsVideoKind(l.video_url);
  const basePct=Math.max(0,Math.min(100,Math.floor(prog.watched_pct||0)));
  LS_VID={sid:c.sid,lessonId:l.id,max:basePct,basePct:basePct,baseInit:false,intervals:[],duration:0,lastT:null,lastSaved:basePct,savedCompleted:!!prog.completed,completed:!!prog.completed,doneToast:!!prog.completed,player:null,timer:null,videoEl:null,kind:kind?kind.type:null};
  const written=String(l.theory_text||l.description||l.desc||"").trim();
  const writtenHTML=written?`<div class="ls-lesson-body ls-video-text">${written.split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean).map(x=>`<p>${escHTML(x).replace(/\n/g,"<br>")}</p>`).join("")}</div>`:"";
  body.innerHTML=`<div class="card ls-lesson-card">
    <div class="ls-video-shell" id="lsVideoShell"><div class="lsframe" id="lsFrame"></div></div>
    <div class="ls-lesson-text">
      <h2>🎥 ${escHTML(l.title||"")}</h2>
      <p class="small ls-kindline"><span class="chip l1">${T("محاضرة فيديو","Video lesson")}</span></p>
      <div class="ls-watch-box">
        <div class="ls-watch-head"><span class="small" style="margin:0">${T("شاهدت ","You watched ")}<b id="lsWatchPct">${AR(LS_VID.max)}${LANG==="en"?"%":"٪"}</b>${T(" من المحاضرة"," of the lecture")}</span><span class="ls-watch-state ${LS_VID.completed?"done":""}" id="lsWatchState">${LS_VID.completed?T("تمت المشاهدة ✓","Watched ✓"):T("جارية المشاهدة","Watching")}</span></div>
        <div class="lsprog ${LS_VID.completed?"done":""}" id="lsWatchProg"><i id="lsWatchBar" style="width:${LS_VID.max}%"></i></div>
        <p class="small ls-watch-note" id="lsDoneLbl">${LS_VID.completed?T("أكملت هذه المحاضرة ✓","You completed this lecture ✓"):T("المحاضرة بتتعلم مكتملة لما تشاهد ٩٠٪ منها على الأقل فعليًا. التقديم السريع فوق أجزاء لم تشاهدها لا يحتسب من المشاهدة.","The lecture is marked complete once you have actually watched at least 90 percent of it. Skipping ahead over parts you have not watched does not count toward your watched time.")}</p>
      </div>
      ${writtenHTML}
      <button class="btn sm" id="lsBackPath" style="margin-top:18px">→ ${T("ارجع لمسار الكورس","Back to the course path")}</button>
    </div>
  </div>`;
  const bk=document.getElementById("lsBackPath");if(bk)bk.onclick=lsBackToPath;
  const frame=document.getElementById("lsFrame");if(!frame)return;
  if(kind&&kind.type==="mp4"){
    frame.innerHTML=`<video id="lsVideoEl" controls playsinline src="${escHTML(l.video_url||"")}"></video>`;
    const v=document.getElementById("lsVideoEl");
    if(v){
      LS_VID.videoEl=v;
      v.addEventListener("loadedmetadata",()=>{if(LS_VID&&v.duration&&isFinite(v.duration)&&v.duration>0){LS_VID.duration=v.duration;lsVidEnsureBase();lsVidRecalc();}});
      v.addEventListener("play",()=>{if(LS_VID)LS_VID.lastT=v.currentTime;});
      v.addEventListener("pause",()=>{if(!LS_VID)return;if(LS_VID.lastT!=null&&v.duration>0)lsVidObserve(v.currentTime,v.duration,true,1.5);if(LS_VID)LS_VID.lastT=null;});
      v.addEventListener("seeking",()=>{if(LS_VID)LS_VID.lastT=null;});
      v.addEventListener("seeked",()=>{if(LS_VID)LS_VID.lastT=v.currentTime;});
      v.addEventListener("timeupdate",()=>{if(v.duration&&isFinite(v.duration)&&v.duration>0)lsVidObserve(v.currentTime,v.duration,!v.paused&&!v.ended,1.5);});
      v.addEventListener("ended",()=>{if(v.duration&&isFinite(v.duration)&&v.duration>0){lsVidObserve(v.duration,v.duration,true,1.5);if(LS_VID)LS_VID.lastT=null;lsVidPersist();}});
    }
  }else if(kind&&kind.type==="yt"){
    frame.innerHTML=`<iframe id="lsYtFrame" src="https://www.youtube-nocookie.com/embed/${kind.id}?enablejsapi=1&rel=0" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${escHTML(l.title||"")}"></iframe>`;
    lsYtSetup();
  }else{
    frame.innerHTML=`<p class="small" style="color:#fff;padding:16px;line-height:1.8">${T("رابط الفيديو ده مش قابل للتشغيل هنا.","This video link cannot be played here.")}</p>`;
  }
}
function lsYtSetup(){
  lsYtApiReady().then(()=>{
    if(!LS_VID||LS_VID.kind!=="yt")return;
    if(!document.getElementById("lsYtFrame"))return;
    if(window.YT&&YT.Player&&!LS_VID.player){
      try{
        LS_VID.player=new YT.Player("lsYtFrame",{events:{
          onReady:()=>lsYtStartPoll(),
          onStateChange:(e)=>{try{
            if(!LS_VID)return;
            if(e.data===YT.PlayerState.ENDED){const p=LS_VID.player;if(p&&typeof p.getDuration==="function"){const dur=p.getDuration();if(dur>0)lsVidObserve(dur,dur,true,2.5);}if(LS_VID)LS_VID.lastT=null;lsVidPersist();}
            else if(e.data===YT.PlayerState.PAUSED){const p2=LS_VID.player;if(p2&&typeof p2.getCurrentTime==="function"&&typeof p2.getDuration==="function")lsVidObserve(p2.getCurrentTime(),p2.getDuration(),true,2.5);if(LS_VID)LS_VID.lastT=null;}
            else if(e.data===YT.PlayerState.PLAYING){const p3=LS_VID.player;if(p3&&typeof p3.getCurrentTime==="function"&&LS_VID)LS_VID.lastT=p3.getCurrentTime();}
          }catch(_){}}
        }});
      }catch(e){}
    }
    lsYtStartPoll();
  }).catch(()=>{});
}
function lsYtStartPoll(){
  const v=LS_VID;if(!v||v.timer)return;
  v.timer=setInterval(()=>{
    const p=LS_VID&&LS_VID.player;
    if(!p||typeof p.getCurrentTime!=="function"||typeof p.getDuration!=="function")return;
    try{
      const dur=p.getDuration(),t=p.getCurrentTime();
      let playing=false;
      if(typeof p.getPlayerState==="function"&&window.YT&&YT.PlayerState)playing=(p.getPlayerState()===YT.PlayerState.PLAYING);
      else playing=LS_VID.lastT!=null;
      if(dur>0)lsVidObserve(t,dur,playing,2.5);
    }catch(e){}
  },1000);
}
function lsVidPersist(){
  const v=LS_VID;if(!v)return;
  if(v.max<=(v.lastSaved||0)&&v.completed===v.savedCompleted)return;
  v.lastSaved=v.max;v.savedCompleted=v.completed;
  lsSaveProgress(v.lessonId,v.max,v.completed);
}
function lsCleanupVideo(save){
  const v=LS_VID;if(!v)return;
  if(v.timer){clearInterval(v.timer);v.timer=null;}
  if(save)lsVidPersist();
  if(v.player&&typeof v.player.destroy==="function"){try{v.player.destroy();}catch(e){}}
  if(v.videoEl){try{v.videoEl.pause();}catch(e){}}
  LS_VID=null;
}
window.__lsWatchTest={unionSeconds:lsUnionSeconds,observeNote:"watched_pct in lesson_progress via lsSaveProgress; union of played intervals; completion at 90"};
/* ---- theory lesson ---- */
function lsRenderTheoryView(ctx){
  const c=ctx.c,l=ctx.l,d=ctx.d;
  const body=document.getElementById("csBody");if(!body)return;
  const done=!!(d.prog[l.id]&&d.prog[l.id].completed);
  const paras=String(l.theory_text||"").split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean).map(x=>`<p style="line-height:1.95;margin:0 0 12px">${escHTML(x).replace(/\n/g,"<br>")}</p>`).join("");
  body.innerHTML=`<div class="card ls-lesson-card">
    <button class="btn sm" id="lsBackPath">→ ${T("ارجع لمسار الكورس","Back to the course path")}</button>
    <div class="ls-lesson-text" style="padding-top:12px">
      <h2>📖 ${escHTML(l.title||"")}</h2>
      <p class="small ls-kindline"><span class="chip l0">${T("محاضرة مكتوبة","Written lesson")}</span>${done?` <span class="chip l0">${T("مكتملة ✓","Completed ✓")}</span>`:""}</p>
      <div class="ls-lesson-body">${paras||`<p class="small">${T("المحاضرة دي من غير نص مكتوب.","This lecture has no written text.")}</p>`}</div>
      <button class="btn primary block" id="lsTheoryDone" style="margin-top:16px">${done?T("قرأتها، مكتملة ✓","Read, completed ✓"):T("قرأت المحاضرة، إتمام الدرس ✓","I read the lecture, complete the lesson ✓")}</button>
    </div>
  </div>`;
  const bk=document.getElementById("lsBackPath");if(bk)bk.onclick=lsBackToPath;
  const dn=document.getElementById("lsTheoryDone");
  if(dn)dn.onclick=async()=>{
    dn.disabled=true;
    await lsSaveProgress(l.id,100,true);
    const dd=LS_DATA[c.sid];if(dd)dd.prog[l.id]={user_id:SESSION.uid,lesson_id:l.id,watched_pct:100,completed:true};
    if(typeof toast==="function")toast(T("أكملت المحاضرة ✓","Lecture completed ✓"));
    lsBackToPath();
  };
}
/* ---------------- certificate: eligibility card, issue, view, PDF, «شهاداتي» ---------------- */
/* Eligibility is computed ONLY from fully loaded data: d is an lsFetch
   result ({lessons, prog, cert, loaded}) and qd a qzFetch result
   ({quizzes, results, loaded}). lsFetch/qzFetch cache a placeholder object
   before their queries finish, so a caller can be handed lessons:[] while
   the real list is still in flight, trusting that placeholder once made
   this card claim «شهادتك جاهزة» at 0% progress. Until BOTH datasets carry
   loaded=true the answer is {loaded:false} and the card shows a neutral
   checking state: never the ready state, never the claim button.
   ready requires: at least one lecture, every lecture completed, AND
   (no final quiz OR the student's best final-quiz score >= 50%). */
function certEligibility(d,qd){
  if(!d||!d.loaded||!qd||!qd.loaded)return{loaded:false,ready:false,missing:[]};
  const total=d.lessons.length;
  const doneN=d.lessons.filter(l=>d.prog[l.id]&&d.prog[l.id].completed).length;
  const missing=[];
  if(total===0)missing.push(T("الكورس لسه مفيهوش محاضرات منشورة، الشهادة بتتفتح بعد ما المنظمة تضيف محاضرات وتكملها كلها","The course has no published lectures yet, the certificate unlocks once the organization adds lectures and you complete them all"));
  else if(doneN<total)missing.push(T("باقي ","Still remaining: ")+AR(total-doneN)+T(" محاضرة"," lectures"));
  const finals=qd.quizzes.filter(q=>q.is_final);
  const hasFinal=finals.length>0;
  let finalPassed=false;
  if(hasFinal)finalPassed=finals.some(q=>qd.results.some(r=>r.quiz_id===q.id&&r.user_id===SESSION.uid&&r.total&&Math.round(r.score*100/r.total)>=50));
  if(hasFinal&&!finalPassed)missing.push(T("لسه مخلصتش اختبار نهاية الكورس بنجاح (٥٠٪ على الأقل)","You have not passed the end-of-course exam yet (at least 50%)"));
  return{loaded:true,ready:total>0&&doneN>=total&&(!hasFinal||finalPassed),hasFinal:hasFinal,finalPassed:finalPassed,total:total,doneN:doneN,missing:missing};
}
/* test hook (harness): feed synthetic loaded datasets for a student at 0%,
   at partial progress, and at full progress without a passing final, ready must be false and missing must name the real gaps in all three. */
window.__certTest={eligibility:certEligibility};
async function certRenderSection(c){
  const body=document.getElementById("csBody");if(!body)return;
  const old=document.getElementById("csCert");if(old)old.remove();
  if(QZ_TAKE||LS_VIEW||CERT_VIEW)return;
  if(czMine(c)||isOwnerSession()||!czEnrolled(czKey(c)))return;
  const sec=document.createElement("div");
  sec.id="csCert";sec.className="card";sec.style.marginTop="12px";
  if(!c.sid){
    sec.innerHTML=`<h2 style="margin-top:0">🎓 ${T("شهادة إتمام الكورس","Course completion certificate")}</h2><p class="small">${T("شهادات الكورسات المتكاملة بتتصدر من السيرفر، الكورس ده لسه مش متزامن مع السيرفر.","Integrated-course certificates are issued by the server, this course has not synced with the server yet.")}</p>`;
    body.appendChild(sec);
    return;
  }
  sec.innerHTML=`<h2 style="margin-top:0">🎓 ${T("شهادة إتمام الكورس","Course completion certificate")}</h2><p class="small">${T("جارٍ التحميل…","Loading…")}</p>`;
  body.appendChild(sec);
  let d=await lsFetch(c.sid,false);
  if(!d.loaded)d=await lsFetch(c.sid,true);
  const cur=document.getElementById("csCert");
  if(!cur||CZ_CUR!==czKey(c)||QZ_TAKE||LS_VIEW||CERT_VIEW)return;
  if(!d.loaded){
    cur.innerHTML=`<h2 style="margin-top:0">🎓 ${T("شهادة إتمام الكورس","Course completion certificate")}</h2><p class="small" style="margin-top:6px">${T("جارٍ التحقق من بيانات الكورس وتقدمك من السيرفر، حالة الشهادة هتظهر هنا أول ما التحميل يخلص.","Checking the course data and your progress with the server, the certificate status will appear here as soon as loading finishes.")}</p>`;
    return;
  }
  if(d.cert){
    cur.innerHTML=`<h2 style="margin-top:0">🎓 ${T("شهادة إتمام الكورس","Course completion certificate")}</h2>
      <p style="margin-top:6px">${T("مبروك: أنت حاصل على شهادة إتمام الكورس ده من المنصة.","Congratulations: you hold this course's platform certificate of completion.")}</p>
      <p class="small" style="margin-top:4px">${T("كود التحقق:","Verification code:")} <b dir="ltr">${escHTML(d.cert.code||"")}</b>${d.cert.score!=null?` · ${T("النتيجة:","Score:")} ${AR(d.cert.score)}${LANG==="en"?"%":"٪"}`:""}</p>
      <button class="btn primary block" id="certViewBtn" style="margin-top:10px">${T("عرض الشهادة","View the certificate")}</button>`;
    const vb=document.getElementById("certViewBtn");
    if(vb)vb.onclick=()=>{CERT_VIEW={cert:d.cert,course:c};lsRenderCertView();window.scrollTo(0,0);};
    return;
  }
  let qd=null;
  try{qd=await qzFetch(c.sid,false);if(qd&&!qd.loaded)qd=await qzFetch(c.sid,true);}catch(e){}
  const curEl=document.getElementById("csCert");
  if(!curEl||CZ_CUR!==czKey(c)||QZ_TAKE||LS_VIEW||CERT_VIEW)return;
  const el=certEligibility(d,qd);
  if(!el.loaded){
    curEl.innerHTML=`<h2 style="margin-top:0">🎓 ${T("شهادة إتمام الكورس","Course completion certificate")}</h2><p class="small" style="margin-top:6px">${T("جارٍ التحقق من بيانات الكورس وتقدمك من السيرفر، حالة الشهادة هتظهر هنا أول ما التحميل يخلص.","Checking the course data and your progress with the server, the certificate status will appear here as soon as loading finishes.")}</p>`;
    return;
  }
  if(el.missing.length){
    curEl.innerHTML=`<h2 style="margin-top:0">🎓 ${T("شهادة إتمام الكورس","Course completion certificate")}</h2>
      <p style="margin-top:6px">${T("الشهادة بتتفتح لما تخلّص شروط الكورس، اللي ناقصك دلوقتي:","The certificate unlocks once you meet the course requirements, what is still missing:")}</p>
      <ul class="thtopics" style="margin-top:6px">${el.missing.map(m=>`<li>${escHTML(m)}</li>`).join("")}</ul>`;
    return;
  }
  if(!el.ready){
    curEl.innerHTML=`<h2 style="margin-top:0">🎓 ${T("شهادة إتمام الكورس","Course completion certificate")}</h2><p class="small" style="margin-top:6px">${T("جارٍ التحقق من بيانات الكورس وتقدمك من السيرفر، حالة الشهادة هتظهر هنا أول ما التحميل يخلص.","Checking the course data and your progress with the server, the certificate status will appear here as soon as loading finishes.")}</p>`;
    return;
  }
  curEl.innerHTML=`<h2 style="margin-top:0">🎓 ${T("شهادة إتمام الكورس","Course completion certificate")}</h2>
    <p style="margin-top:6px">${T("أكملت كل محاضرات الكورس","You completed every lecture in this course")}${el.hasFinal?T(" ونجحت في اختبار نهاية الكورس"," and passed the end-of-course exam"):""}${T("، شهادتك جاهزة.",", your certificate is ready.")}</p>
    <button class="btn primary block" id="certIssueBtn" style="margin-top:10px">${T("احصل على شهادتك 🎓","Get your certificate 🎓")}</button>
    <p class="small" id="certMsg" style="margin-top:6px;color:var(--red);font-weight:700"></p>`;
  const ib=document.getElementById("certIssueBtn");
  if(ib)ib.onclick=()=>certIssue(c,ib);
}
async function certIssue(c,btn){
  const msg=document.getElementById("certMsg");const say=t=>{if(msg)msg.textContent=t;};
  if(btn)btn.disabled=true;
  try{
    const r=await sbCall(SB.rpc("issue_certificate",{p_course:c.sid}));
    if(r.error){
      const m=String((r.error&&r.error.message)||r.error);
      if(/lessons_incomplete/i.test(m))say(T("لسه ما خلصتش كل محاضرات الكورس، كمّل المحاضرات الباقية الأول.","You have not completed all the course lectures yet, finish the remaining lectures first."));
      else if(/final_not_passed/i.test(m))say(T("لسه ما نجحتش في اختبار نهاية الكورس (محتاج ٥٠٪ على الأقل): حلّ الاختبار النهائي وعدّيه الأول.","You have not passed the end-of-course exam yet (you need at least 50%), take the final exam and pass it first."));
      else say(sbErrText(r.error));
      return;
    }
    const row=Array.isArray(r.data)?r.data[0]:r.data;
    delete LS_DATA[c.sid];
    const d=await lsFetch(c.sid,true);
    if(d.cert){CERT_VIEW={cert:d.cert,course:c};lsRenderCertView();window.scrollTo(0,0);return;}
    if(row&&(row.code||row.score!=null)){
      CERT_VIEW={cert:{user_id:SESSION.uid,course_id:c.sid,code:row.code||"",score:row.score!=null?row.score:null,issued_at:new Date().toISOString()},course:c};
      lsRenderCertView();window.scrollTo(0,0);return;
    }
    say(T("اتعملت الشهادة: ارجع افتح الكورس من جديد عشان تعرضها.","The certificate was issued: reopen the course to view it."));
  }catch(e){
    const m=String((e&&e.message)||e);
    if(/lessons_incomplete/i.test(m))say(T("لسه ما خلصتش كل محاضرات الكورس، كمّل المحاضرات الباقية الأول.","You have not completed all the course lectures yet, finish the remaining lectures first."));
    else if(/final_not_passed/i.test(m))say(T("لسه ما نجحتش في اختبار نهاية الكورس (محتاج ٥٠٪ على الأقل): حلّ الاختبار النهائي وعدّيه الأول.","You have not passed the end-of-course exam yet (you need at least 50%), take the final exam and pass it first."));
    else say(sbErrText(e));
  }
  finally{if(btn)btn.disabled=false;}
}
function certCardHTML(cert,course){
  const a=(typeof curAccount==="function")?curAccount():null;
  /* the holder_name snapshot taken at issuance wins; the viewer's own
     account name is only the legacy fallback for older rows */
  const snapName=(cert&&cert.holder_name)?String(cert.holder_name).trim():"";
  const myName=snapName||(cert.user_id===SESSION.uid?(((a&&((LANG==="en"?(a.nameEn||a.name):a.name)))||"")):"");
  const title=course?(course.title||""):(cert._courseTitle||"");
  const org=course?(course.org||""):(cert._courseOrg||"");
  const certLogo=course?(course.certLogo||""):(cert._courseLogo||"");
  const tplIn=course?(course.certTpl||""):(cert._courseTpl||"");
  const tpl=["orbita-classic","org-royal","org-minimal"].indexOf(tplIn)>=0?tplIn:"orbita-classic";
  const sign=course?(course.certSign||""):(cert._courseSign||"");
  const dateStr=cert.issued_at?qzDateStr(cert.issued_at):"";
  const revoked=!!cert.revoked_at;
  return `<div class="certcard cert-tpl-${tpl}${revoked?" cert-isrevoked":""}" id="certCardEl">
    ${certLogo?`<img class="certorglogo" src="${escHTML(certLogo)}" crossorigin="anonymous" data-orgname="${escHTML(org)}" alt="">
    ${org?`<p style="margin:2px 0 0;font-weight:800">${escHTML(org)}</p>`:""}
    <p class="small certcobrand">${T("موثّقة عبر منصة أوربيتا","Verified through the Orbita platform")}</p>`
    :`<img class="certlogo lg-l" src="${ORB_LOGO_L}" alt=""><img class="certlogo lg-d" src="${ORB_LOGO_D}" alt="">
    <p style="margin:2px 0 0;font-weight:700">${T("أوربيتا","Orbita")}</p>`}
    <h2 style="margin:10px 0 2px">${T("شهادة إتمام","Certificate of Completion")}</h2>
    <p class="small">${T("نشهد بأن","This is to certify that")}</p>
    <div class="certname">${escHTML(myName||T("الطالب","The student"))}</div>
    <p>${T("أتمّ بنجاح كورس","has successfully completed the course")}</p>
    <p style="font-weight:800;font-size:1.14rem">${escHTML(title)}</p>
    ${org&&!certLogo?`<p class="small">${T("تقديم:","Presented by:")} ${escHTML(org)}</p>`:""}
    ${cert.score!=null?`<p>${T("النتيجة:","Score:")} <b>${AR(cert.score)}${LANG==="en"?"%":"٪"}</b></p>`:""}
    <p class="small">${T("تاريخ الإصدار:","Issue date:")} ${escHTML(dateStr)}</p>
    ${sign?`<p class="certsignline"><span class="small">${T("التوقيع:","Signature:")}</span> <b>${escHTML(sign)}</b></p>`:""}
    <p class="small">${T("كود التحقق:","Verification code:")} <b dir="ltr">${escHTML(cert.code||"")}</b></p>
    <p class="small">${T("تحقق من صحة الشهادة من صفحة «شهاداتي» في منصة أوربيتا باستخدام كود التحقق.","Verify this certificate from the My Certificates page on the Orbita platform using the verification code.")}</p>
    ${revoked?`<div class="certstamp">${T("ملغاة","Revoked")}</div>`:""}
  </div>`;
}
function lsRenderCertView(){
  const body=document.getElementById("csBody");if(!body||!CERT_VIEW)return;
  const back=document.getElementById("csBack");if(back)back.textContent=T("→ الرئيسية","← Home");
  const certRevoked=!!(CERT_VIEW.cert&&CERT_VIEW.cert.revoked_at);
  body.innerHTML=certCardHTML(CERT_VIEW.cert,CERT_VIEW.course)
    +`<div class="row" style="gap:8px;margin-top:12px"><button class="btn grow" id="certBack">${T("رجوع","Back")}</button><button class="btn primary grow" id="certPdf" ${certRevoked?"disabled":""}>${T("تحميل الشهادة PDF","Download the certificate (PDF)")}</button></div>`
    +(certRevoked?`<p class="small" style="margin-top:8px;color:var(--red);font-weight:700">${T("الشهادة دي ملغاة من معلم الكورس، فمش متاح تنزيلها.","This certificate was revoked by the course teacher, so it cannot be downloaded.")}</p>`:"");
  const bk=document.getElementById("certBack");
  if(bk)bk.onclick=()=>{
    const course=CERT_VIEW.course;const key=course?czKey(course):null;
    CERT_VIEW=null;
    if(key){CZ_CUR=key;try{sessionStorage.setItem("il_course_key",key);}catch(e){}if(currentScreen!=="scr-course")showScreen("scr-course");else renderCourseScreen();}
    else showScreen("scr-courses");
  };
  const pf=document.getElementById("certPdf");
  if(pf&&!certRevoked)pf.onclick=()=>certDownloadPdf();
}
/* certificate PDF: the same stage + html2canvas + jsPDF mechanism as the theory PDFs */
async function certDownloadPdf(){
  const el=document.getElementById("certCardEl");if(!el)return;
  /* the global toast() lives in a lazy bench pack and may not exist on
     this screen: fall back to the boot XP toast so the preparing and
     failure states are never silent */
  const say=(m,sticky)=>{try{if(typeof toast==="function"){toast(m,sticky);return;}}catch(e){}
    try{if(typeof showXpToast==="function")showXpToast(m);}catch(e){}};
  say(T("جارٍ تجهيز ملف PDF…","Preparing your PDF…"),true);
  try{
    if(!(window.html2canvas&&window.jspdf&&window.jspdf.jsPDF)){
      await new Promise(res=>{
        let n=0;const done=()=>{if(++n>=2)res();};
        const s1=document.createElement("script");s1.src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";s1.onload=done;s1.onerror=done;document.head.appendChild(s1);
        const s2=document.createElement("script");s2.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";s2.onload=done;s2.onerror=done;document.head.appendChild(s2);
        setTimeout(res,8000);
      });
    }
    if(!(window.html2canvas&&window.jspdf&&window.jspdf.jsPDF)){
      say(T("تعذّر تجهيز مكوّنات إنشاء ملف PDF دلوقتي، راجع اتصالك وحاول مرة أخرى.","The PDF components could not be prepared right now, check your connection and try again."));
      return;
    }
    say(T("جارٍ تجهيز ملف PDF…","Preparing your PDF…"),true);
    let st=document.getElementById("pdfStage");
    if(!st){st=document.createElement("div");st.id="pdfStage";document.body.appendChild(st);}
    st.setAttribute("dir",LANG==="en"?"ltr":"rtl");
    st.innerHTML=`<section class="pdf-exp">${el.outerHTML}</section>`;
    const sec=st.querySelector(".pdf-exp");
    /* organisation logo: it must load with CORS for the canvas capture;
       if it fails (a pasted third-party URL without CORS headers), swap
       in the text organisation name and carry on, the PDF is never
       blocked by a logo */
    const limgs=sec.querySelectorAll("img.certorglogo,img.orgcertlogo");
    for(const limg of limgs){
      limg.setAttribute("crossorigin","anonymous");
      const lok=await new Promise(res=>{
        if(limg.complete){res(limg.naturalWidth>0);return;}
        const to=setTimeout(()=>res(false),5000);
        limg.addEventListener("load",()=>{clearTimeout(to);res(true);},{once:true});
        limg.addEventListener("error",()=>{clearTimeout(to);res(false);},{once:true});
      });
      if(!lok){
        const fb=document.createElement("p");
        fb.style.cssText="font-weight:800;font-size:1.15rem;margin:0 0 6px;text-align:center";
        fb.textContent=limg.getAttribute("data-orgname")||((typeof CERT_VIEW!=="undefined"&&CERT_VIEW&&CERT_VIEW.course&&CERT_VIEW.course.org)||"");
        limg.replaceWith(fb);
      }
    }
    const canvas=await html2canvas(sec,{scale:2,backgroundColor:"#ffffff",useCORS:true,logging:false});
    const doc=new window.jspdf.jsPDF({unit:"mm",format:"a4",orientation:"landscape",compress:true});
    const M=12,PW=297-2*M,PH=210-2*M;
    const w=Math.min(PW,canvas.width*PH/canvas.height),h=w*canvas.height/canvas.width;
    doc.addImage(canvas.toDataURL("image/jpeg",0.96),"JPEG",(297-w)/2,(210-h)/2,w,h);
    doc.save((typeof CERT_VIEW!=="undefined"&&CERT_VIEW&&CERT_VIEW.cert&&CERT_VIEW.cert.code)?("orbita-certificate-"+CERT_VIEW.cert.code+".pdf"):"orbita-certificate.pdf");
    st.innerHTML="";
    say(T("تم تنزيل الشهادة PDF ✓","Your certificate PDF has been downloaded ✓"));
  }catch(e){
    say(T("حدثت مشكلة أثناء توليد ملف PDF، حاول مرة أخرى.","Something went wrong while generating the PDF, please try again."));
  }
}
/* «شهاداتي» in the courses home area */
async function certsRenderMine(){
  const box=document.getElementById("myCerts");if(!box)return;
  const signed=(typeof SESSION!=="undefined")&&(SESSION.mode==="user"||SESSION.mode==="owner");
  if(!signed||!lsOnline()){box.innerHTML="";return;}
  let rows=[];
  try{
    const r=await sbCall(SB.from("certificates").select("*").eq("user_id",SESSION.uid).order("issued_at",{ascending:false}).limit(100));
    if(!r.error&&r.data)rows=r.data;
  }catch(e){}
  if(!rows.length){box.innerHTML="";return;}
  box.innerHTML=`<h2 class="secttl">🎓 ${T("شهاداتي","My certificates")}</h2>`+rows.map((ct,i)=>{
    const c=czByKey("S:"+ct.course_id);
    const title=c?(c.title||""):T("كورس","Course");
    const org=c?(c.org||""):"";
    const logo=c?(c.certLogo||""):"";
    const revoked=!!ct.revoked_at;
    return `<div class="card"><div class="row between"><b>${escHTML(title)}</b><span class="chip" dir="ltr">${escHTML(ct.code||"")}</span></div>${logo?`<img class="certthumb" src="${escHTML(logo)}" alt="">`:""}${org?`<p class="small" style="margin-top:2px">${T("تقديم:","Presented by:")} ${escHTML(org)}</p>`:""}<p class="small" style="margin-top:4px">${escHTML(qzDateStr(ct.issued_at))}${ct.score!=null?` · ${T("النتيجة:","Score:")} ${AR(ct.score)}${LANG==="en"?"%":"٪"}`:""}</p>${revoked?`<p style="margin-top:4px"><span class="chip l2">${T("ملغاة","Revoked")}</span></p>`:""}<button class="btn block" data-certview="${i}" style="margin-top:8px" ${revoked?"disabled":""}>${T("عرض الشهادة","View the certificate")}</button></div>`;
  }).join("");
  box.querySelectorAll("[data-certview]").forEach(b=>{b.onclick=()=>{
    const ct=rows[+b.dataset.certview];
    const c=czByKey("S:"+ct.course_id);
    CERT_VIEW={cert:ct,course:c||null};
    if(c){CZ_CUR=czKey(c);try{sessionStorage.setItem("il_course_key",CZ_CUR);}catch(e){}}
    showScreen("scr-course");
    lsRenderCertView();
  };});
}
/* ---------------- wiring into the existing flows (wrappers only) ---------------- */
const _rcsLs=renderCourseScreen;
renderCourseScreen=function(){
  if(CERT_VIEW){lsRenderCertView();return;}
  if(LS_VIEW){lsRenderLessonView();return;}
  const c=CZ_CUR?czByKey(CZ_CUR):null;
  if(c&&c.type==="custom"&&!QZ_TAKE&&(czMine(c)||isOwnerSession()||czEnrolled(czKey(c)))){
    lsRenderCustomCourse(c);
    try{qzRenderCourseSection();}catch(e){}
    try{certRenderSection(c);}catch(e){}
    return;
  }
  _rcsLs();
};
const _ocLs=openCourse;
openCourse=function(arg){
  try{lsCleanupVideo(false);}catch(e){}
  LS_VIEW=null;CERT_VIEW=null;
  _ocLs(arg);
};
const _ssLs=showScreen;
showScreen=function(id){
  if(id==="scr-theory"){ /* the theory index now lives inside the experiments screen */
    _ssLs("scr-exps");
    try{setExpsPane("th");}catch(e){}
    return;
  }
  if(id!=="scr-course"){
    try{lsCleanupVideo(true);}catch(e){}
    LS_VIEW=null;CERT_VIEW=null;
  }
  _ssLs(id);
  try{
    if(id==="scr-courses"){czZone();certsRenderMine();}
    if(id==="scr-exps")setExpsPane(EXPS_PANE);
  }catch(e){}
};
const _rtsLs=renderTeacherSpace;
renderTeacherSpace=function(openId){
  /* cold-render guard: entering the workspace right after a reload, while
     hydration (profile/role, courses list, server extras) is still in
     flight: must NEVER throw out of this render. The chain below reads
     session/account state that may simply not exist yet; any failure is
     contained here and logged, the static workspace chrome stays up, and
     the post-hydration re-render fills the data in. */
  try{_rtsLs(openId);}catch(e){try{console.error("[teacher-space] render failed (contained):",e);}catch(_){}}
  try{orgLabels();}catch(e){}
};
const _alLs=applyLang;
applyLang=function(l){
  _alLs(l);
  try{
    orgLabels();
    if(currentScreen==="scr-teacher"&&LS_TC_KEY){const card=document.getElementById("tcLessonCard");if(card&&card.style.display!=="none")lsRenderPanel();}
    if(currentScreen==="scr-courses")certsRenderMine();
  }catch(e){}
};
(function wireOrgNav(){
  const be=document.getElementById("expTabExps"),bt=document.getElementById("expTabTh");
  if(be)be.onclick=()=>setExpsPane("exps");
  if(bt)bt.onclick=()=>setExpsPane("th");
  document.querySelectorAll("[data-thpane]").forEach(b=>b.addEventListener("click",()=>setExpsPane("th")));
  try{orgLabels();coursesChrome();}catch(e){}
})();
