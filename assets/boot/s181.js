
"use strict";
/* ================= DAILY TASKS (مهام يومية) =================
   Client for the live server system: table daily_task_claims (read-own
   RLS, no client writes) and RPC claim_daily_task(p_task), which computes
   the Africa/Cairo day itself and verifies the student's real activity
   today (xp_ledger, progress, lesson_progress, course_quiz_results,
   orbi_questions_log) before paying. This block is purely additive: it
   builds its home card and its scr-tasks screen in the DOM, chains the
   platform's existing renderHome / showScreen / applyLang /
   sbEnterWithSession hooks, and changes nothing else. Guests never see
   any of it. Boot probe: the card and the screen show only when the
   claim_daily_task RPC answers: a returned jsonb status or the
   unknown_task error it raises for a bad key both prove the server
   system exists; only a missing-function answer hides them, and the
   claims-table read is display data only, never the gate. Either way
   the rest of the home screen is untouched.
   Today's set is deterministic and identical for every student: the
   anchor task exp_1 plus 3 tasks drawn from the pool by localDayNum()
   and dailyHash(), avoiding yesterday's draw. Claiming all 4 unlocks
   all_bonus (20 XP + 10 gems), claimed through the same RPC.
   A task displays as claimed ONLY from the server's own claim rows or
   from the RPC's claimed / already_claimed answers: a claim the server
   rejects never displays as claimed. */
(function(){
if(window.__dtInit)return;window.__dtInit=true;
var DT={on:false,booted:false,booting:false,tryAt:0,rows:[],claims:{},lessonsToday:0,testsToday:0,orbiSession:0,busy:{},sessBest:0,histSeen:-1,countsAt:0};
var DT_POOL=["login_today","theory_1","theory_2","exp_2","accuracy_80","xp_100","xp_250","orbi_1","orbi_3","course_1","test_1"];
var DT_DEFS={
 login_today:{xp:5,gems:0,target:1},
 theory_1:{xp:10,gems:0,target:1},
 theory_2:{xp:15,gems:0,target:2},
 exp_1:{xp:15,gems:0,target:1},
 exp_2:{xp:20,gems:0,target:2},
 accuracy_80:{xp:20,gems:0,target:80},
 xp_100:{xp:10,gems:0,target:100},
 xp_250:{xp:15,gems:0,target:250},
 orbi_1:{xp:10,gems:0,target:1},
 orbi_3:{xp:15,gems:0,target:3},
 course_1:{xp:15,gems:0,target:1},
 test_1:{xp:10,gems:0,target:1},
 all_bonus:{xp:20,gems:10,target:1}
};
function dtName(k){switch(k){
 case "login_today":return T("تسجيل الدخول اليوم","Sign in today");
 case "theory_1":return T("قراءة نظرية واحدة","Read one theory");
 case "theory_2":return T("قراءة نظريتين","Read two theories");
 case "exp_1":return T("إكمال تجربة واحدة","Complete one experiment");
 case "exp_2":return T("إكمال تجربتين","Complete two experiments");
 case "accuracy_80":return T("دقة ٨٠٪ أو أعلى","Accuracy of 80% or more");
 case "xp_100":return T("اكسب ١٠٠ XP اليوم","Earn 100 XP today");
 case "xp_250":return T("اكسب ٢٥٠ XP اليوم","Earn 250 XP today");
 case "orbi_1":return T("اسأل أوربي سؤالًا واحدًا","Ask Orbi one question");
 case "orbi_3":return T("اسأل أوربي ٣ أسئلة","Ask Orbi three questions");
 case "course_1":return T("إكمال درس في كورس","Complete a course lesson");
 case "test_1":return T("خوض اختبار كورس","Take a course test");
 case "all_bonus":return T("مكافأة إكمال كل مهام اليوم","All tasks bonus");
 }return k;}
function dtDesc(k){switch(k){
 case "login_today":return T("ادخل المنصة بحسابك المسجل النهاردة.","Sign in to the platform with your registered account today.");
 case "theory_1":return T("اقرأ نظرية أي تجربة كاملة وافتح معملها التفاعلي.","Read any experiment's full theory and open its interactive lab.");
 case "theory_2":return T("اقرأ نظريتي تجربتين كاملتين وافتح معمليهما.","Read two experiments' full theories and open their labs.");
 case "exp_1":return T("أنهِ أي تجربة في المختبر الافتراضي واحصل على نتيجتها.","Finish any experiment in the virtual lab and get its result.");
 case "exp_2":return T("أنهِ تجربتين في المختبر الافتراضي النهاردة.","Finish two experiments in the virtual lab today.");
 case "accuracy_80":return T("حقق دقة قياس ٨٠٪ أو أعلى في أي تجربة تنهيها النهاردة.","Reach a measurement accuracy of 80% or more in any experiment you finish today.");
 case "xp_100":return T("اجمع ١٠٠ نقطة XP من أي نشاط على المنصة النهاردة.","Collect 100 XP from any platform activity today.");
 case "xp_250":return T("اجمع ٢٥٠ نقطة XP من أي نشاط على المنصة النهاردة.","Collect 250 XP from any platform activity today.");
 case "orbi_1":return T("اسأل أوربي أي سؤال من صفحة أوربي أو من زراره العائم.","Ask Orbi any question from the Orbi page or its floating button.");
 case "orbi_3":return T("اسأل أوربي ثلاثة أسئلة النهاردة.","Ask Orbi three questions today.");
 case "course_1":return T("أكمل درسًا واحدًا في أي كورس أنت مسجل فيه.","Complete one lesson in any course you are enrolled in.");
 case "test_1":return T("جرّب أي اختبار في كورساتك وسجّل نتيجته.","Take any test in your courses and record its result.");
 case "all_bonus":return T("تفتح بعد استلام مهام اليوم الأربع كلها، وتدفع ٢٠ XP و١٠ جواهر.","Unlocks after you claim all four of today's tasks, and pays 20 XP and 10 gems.");
 }return "";}
function dtRegistered(){return (typeof SESSION!=="undefined"&&SESSION&&(SESSION.mode==="user"||SESSION.mode==="owner"));}
function dtServer(){return dtRegistered()&&(typeof sbServerSession==="function")&&sbServerSession();}
function dtToast(m){try{if(typeof toast==="function"){toast(m);return;}}catch(e){}try{if(typeof showXpToast==="function")showXpToast(m);}catch(e){}}
/* ----- deterministic daily set: anchor exp_1 + 3 drawn from the pool ----- */
function dtBasePicks(day){
  var pool=DT_POOL.slice(),picks=[];
  for(var i=0;i<3&&pool.length;i++){var idx=dailyHash(day*131+i*17+5)%pool.length;picks.push(pool.splice(idx,1)[0]);}
  return picks;
}
var DT_EPOCH=20700; /* fixed day number the rotation counts from */
var DT_SET_CACHE={};
function dtDraw(day,avoid){
  var cand=DT_POOL.filter(function(k){return avoid.indexOf(k)<0;});
  var picks=[];
  for(var i=0;i<3&&cand.length;i++){var idx=dailyHash(day*131+i*17+5)%cand.length;picks.push(cand.splice(idx,1)[0]);}
  return picks;
}
function dtSetFor(day){
  if(DT_SET_CACHE[day])return DT_SET_CACHE[day];
  var picks;
  if(day<=DT_EPOCH){picks=dtBasePicks(day);}
  else{
    /* walk the rotation forward from the epoch: each day's draw avoids
       the PREVIOUS day's actual draw, so no drawn task repeats on two
       consecutive days, and the result depends only on the day number */
    var prev=dtBasePicks(DT_EPOCH);picks=prev;
    for(var d=DT_EPOCH+1;d<=day;d++){picks=dtDraw(d,prev);prev=picks;}
  }
  var set=["exp_1"].concat(picks);
  DT_SET_CACHE[day]=set;
  return set;
}
/* ----- today's progress from the student's own client-visible activity ----- */
function dtTodayEntries(){var t=localDayNum();return (Array.isArray(S.xpLog)?S.xpLog:[]).filter(function(e){return e&&e.t&&localDayNum(e.t)===t;});}
function dtFoldSession(){
  if(!Array.isArray(S.hist))return;
  if(DT.histSeen<0){DT.histSeen=S.hist.length;return;}
  while(DT.histSeen<S.hist.length){var h=S.hist[DT.histSeen++];if(h&&typeof h.sc==="number"&&h.sc>DT.sessBest)DT.sessBest=h.sc;}
}
function dtProgress(k){
  var def=DT_DEFS[k],today=localDayNum(),cur=0,ent=dtTodayEntries();
  function cnt(why){var n=0;ent.forEach(function(e){if(e.why===why)n++;});return n;}
  function sum(){var n=0;ent.forEach(function(e){n+=e.amt||0;});return n;}
  switch(k){
    case "login_today":cur=dtRegistered()?1:0;break;
    case "theory_1":case "theory_2":cur=cnt("theory");break;
    case "exp_1":case "exp_2":cur=cnt("lab");break;
    case "accuracy_80":{
      cur=DT.sessBest;
      try{if(S.reports)for(var key in S.reports){var r=S.reports[key];if(r&&r.t&&localDayNum(r.t)===today&&typeof r.sc==="number"&&r.sc>cur)cur=r.sc;}}catch(e){}
      try{if(S.dailyBest&&S.dailyBest.day===today&&(S.dailyBest.acc||0)>cur)cur=S.dailyBest.acc;}catch(e){}
      break;}
    case "xp_100":case "xp_250":cur=sum();break;
    case "orbi_1":case "orbi_3":cur=DT.orbiSession;break;
    case "course_1":cur=DT.lessonsToday;break;
    case "test_1":cur=DT.testsToday;break;
    case "all_bonus":cur=dtSetFor(today).every(function(x){return !!DT.claims[x];})?1:0;break;
  }
  return {cur:cur,target:def.target,done:cur>=def.target};
}
/* ----- server reads: claims (own rows only) + today's course activity ----- */
function dtRowDay(r){
  if(!r)return -1;
  if(typeof r.day==="number")return r.day;
  if(typeof r.day==="string"){var p=Date.parse(r.day);if(!isNaN(p))return localDayNum(p);}
  if(r.created_at){var t=new Date(r.created_at).getTime();if(!isNaN(t))return localDayNum(t);}
  return -1;
}
function dtRowTask(r){return r?(r.task||r.task_key||""):"";}
function dtApplyRows(rows){
  DT.rows=Array.isArray(rows)?rows:[];
  var today=localDayNum();DT.claims={};
  DT.rows.forEach(function(r){if(dtRowDay(r)===today){var k=dtRowTask(r);if(k)DT.claims[k]=true;}});
}
async function dtLoadClaims(){
  var r=await sbCall(SB.from("daily_task_claims").select("*").eq("user_id",SESSION.uid).order("claimed_at",{ascending:false}).limit(100));
  if(r&&r.error)throw r.error;
  dtApplyRows(r?r.data:null);
}
async function dtLoadCounts(){
  var today=localDayNum();
  try{
    var r=await sbCall(SB.from("lesson_progress").select("updated_at").eq("user_id",SESSION.uid).eq("completed",true).limit(1000));
    if(r&&!r.error&&Array.isArray(r.data)){var n=0;r.data.forEach(function(x){if(x.updated_at&&localDayNum(new Date(x.updated_at).getTime())===today)n++;});DT.lessonsToday=n;}
  }catch(e){}
  try{
    var rows=null;
    var secure=await sbSecureRpc("my_course_quiz_result_dates",{});
    if(!secure.error&&Array.isArray(secure.data))rows=secure.data;
    if(rows){var m=0;rows.forEach(function(x){var ts=(x&&x.created_at)||x;if(ts&&localDayNum(new Date(ts).getTime())===today)m++;});DT.testsToday=m;}
  }catch(e){}
  DT.countsAt=Date.now();
}
/* Boot probe: the claim RPC is the probe, never the claims-table read.
   The probe calls claim_daily_task with a key that is not a real task,
   so it can never pay anything; the function answering AT ALL proves the
   server system exists: a returned jsonb status, or the unknown_task
   error it raises for a bad key. Only a missing-function answer
   (PGRST202 / could not find the function / 42883) turns the system off
   for good. A not_signed_in answer, or a role that cannot execute the
   function yet (42501), means the session has not landed: nothing
   latches off, and the session-ready chain (sbEnterWithSession resets
   the throttle and re-boots) plus the next renderHome probe again. The
   claims-table read is display data only (claimed flags + history): if
   it fails, the card still renders, and the RPC stays the word of truth
   at claim time. A transient failure just retries later, throttled. */
async function dtProbe(){
  var r;
  try{r=await sbCall(SB.rpc("claim_daily_task",{p_task:"__dt_probe__"}));}
  catch(e){return "retry";} /* sb-timeout and friends: transient */
  if(r&&r.error){
    var m=((r.error.message)?String(r.error.message):"")+" "+((r.error.code)?String(r.error.code):"");
    if(/could not find the function|PGRST202|42883/i.test(m))return "missing";
    if(/unknown_task/i.test(m))return "ok";
    if(/not_signed_in/i.test(m))return "defer";
    if(/permission denied|42501/i.test(m))return "defer";
    return "retry";
  }
  var d=r?r.data:null;
  if(d&&typeof d==="object"&&d.status==="not_signed_in")return "defer";
  return "ok";
}
async function dtBoot(){
  if(DT.booted||DT.booting)return;
  if(!dtServer())return;
  if(DT.tryAt&&Date.now()-DT.tryAt<15000)return;
  DT.tryAt=Date.now();DT.booting=true;
  try{
    var v=await dtProbe();
    if(v==="missing"){DT.on=false;DT.booted=true;}
    else if(v==="ok"){
      DT.on=true;DT.booted=true;
      try{await dtLoadClaims();}catch(e){/* display-only: a failed claims read never hides the card */}
      dtLoadCounts().then(function(){dtRender();});
    }
    /* "defer" / "retry": DT.booted stays false, so the session-ready
       chain and the next renderHome probe again once the session lands. */
  }catch(e){/* transient: a later renderHome retries */}
  DT.booting=false;dtRender();
}
/* ----- DOM: home card under the daily-challenge card + scr-tasks ----- */
function dtBuild(){
  if(!document.getElementById("dtCard")){
    var db=document.getElementById("dailyBtn");
    var card=db?db.closest(".card"):null;
    if(card&&card.parentNode){
      var el=document.createElement("div");
      el.className="card";el.id="dtCard";el.style.display="none";
      el.innerHTML='<div class="row between"><h2 style="margin:0" id="dtCardT"></h2><span class="chip l1" id="dtCardChip"></span></div>'
        +'<div id="dtCardList" style="margin-top:6px"></div>'
        +'<div id="dtCardBonus"></div>'
        +'<button class="btn block" id="dtAllBtn" style="margin-top:10px"></button>';
      card.parentNode.insertBefore(el,card.nextSibling);
      el.querySelector("#dtAllBtn").onclick=function(){showScreen("scr-tasks");};
    }
  }
  if(!document.getElementById("scr-tasks")){
    var sec=document.createElement("section");
    sec.className="screen";sec.id="scr-tasks";
    sec.innerHTML='<div class="wrap"><div class="subhead"><button class="btn sm" id="dtBack"></button><h1 id="dtScrT"></h1></div>'
      +'<p class="small" id="dtScrSub"></p>'
      +'<div class="card"><div id="dtFullList"></div><div id="dtFullBonus"></div></div>'
      +'<div class="card"><h2 style="margin-top:0" id="dtHistT"></h2><div id="dtHist"></div></div>'
      +'</div>';
    document.body.appendChild(sec);
    sec.querySelector("#dtBack").onclick=function(){showScreen("scr-home");};
  }
}
function dtRowHTML(k,full){
  var def=DT_DEFS[k],p=dtProgress(k),claimed=!!DT.claims[k];
  var pct=Math.max(0,Math.min(100,Math.round(p.cur/p.target*100)));
  var lbl=(k==="accuracy_80")?(AR(p.cur)+(LANG==="en"?"%":"٪")):(AR(Math.min(p.cur,p.target))+" / "+AR(p.target));
  var act;
  if(claimed)act='<span class="dt-done">'+T("تم الاستلام ✓","Claimed ✓")+'</span>';
  else if(DT.busy[k])act='<button class="btn primary sm" disabled>'+T("جارٍ الاستلام...","Claiming...")+'</button>';
  else if(p.done)act='<button class="btn primary sm" data-dtclaim="'+k+'">'+T("استلم","Claim")+'</button>';
  else act='<span class="small" style="color:var(--muted)">'+T("لسه ما اكتملتش","Not yet")+'</span>';
  var reward='+'+AR(def.xp)+' XP'+(def.gems?(' + '+AR(def.gems)+' '+T("جوهرة","gems")):'');
  return '<div class="dt-row"><div class="dt-main"><div class="dt-name">'+dtName(k)+' <span class="chip">'+reward+'</span></div>'
    +(full?'<div class="dt-desc">'+dtDesc(k)+'</div>':'')
    +'<div class="dt-prog"><span class="dt-bar"><i style="width:'+pct+'%"></i></span><span class="small">'+lbl+'</span></div></div>'
    +'<div>'+act+'</div></div>';
}
function dtBonusHTML(full){
  var set=dtSetFor(localDayNum());
  var all=set.every(function(k){return !!DT.claims[k];});
  if(!all&&!full)return "";
  var def=DT_DEFS.all_bonus,claimed=!!DT.claims.all_bonus;
  var act;
  if(claimed)act='<span class="dt-done">'+T("تم الاستلام ✓","Claimed ✓")+'</span>';
  else if(DT.busy.all_bonus)act='<button class="btn primary sm" disabled>'+T("جارٍ الاستلام...","Claiming...")+'</button>';
  else if(all)act='<button class="btn amber sm" data-dtclaim="all_bonus">'+T("استلم المكافأة","Claim the bonus")+'</button>';
  else act='<span class="small" style="color:var(--muted)">'+T("أكمل المهام الأربع أولًا","Complete all four tasks first")+'</span>';
  return '<div class="dt-bonus"><div class="dt-main"><b>'+dtName("all_bonus")+'</b> <span class="chip l1">+'+AR(def.xp)+' XP + '+AR(def.gems)+' '+T("جوهرة","gems")+'</span>'
    +(full?'<div class="dt-desc">'+dtDesc("all_bonus")+'</div>':'')
    +'</div><div>'+act+'</div></div>';
}
function dtWireClaimBtns(root){
  if(!root)return;
  root.querySelectorAll("[data-dtclaim]").forEach(function(b){b.onclick=function(){dtClaim(b.getAttribute("data-dtclaim"));};});
}
function dtHistHTML(){
  if(!DT.rows.length)return '<p class="small">'+T("لا توجد مطالبات سابقة بعد. أول مكافأة تستلمها هتظهر هنا.","No claims yet. The first reward you claim will appear here.")+'</p>';
  var today=localDayNum(),byDay={};
  DT.rows.forEach(function(r){var d=dtRowDay(r);if(d<today-6||d>today)return;var k=dtRowTask(r);if(!k)return;(byDay[d]=byDay[d]||[]).push(r);});
  var days=Object.keys(byDay).map(Number).sort(function(a,b){return b-a;});
  if(!days.length)return '<p class="small">'+T("لا توجد مطالبات في آخر ٧ أيام.","No claims in the last 7 days.")+'</p>';
  return days.map(function(d){
    var rows=byDay[d],xp=0,gems=0;
    rows.forEach(function(r){if(typeof r.xp==="number")xp+=r.xp;if(typeof r.gems==="number")gems+=r.gems;});
    var date=new Date(d*86400000).toLocaleDateString(LANG==="en"?"en-US":"ar-EG",{timeZone:"UTC",weekday:"long",day:"numeric",month:"long"});
    var names=rows.map(function(r){return dtName(dtRowTask(r));}).join(LANG==="en"?", ":"، ");
    var tot=(xp?('+'+AR(xp)+' XP'):'')+(gems?((xp?' + ':'+')+AR(gems)+' '+T("جوهرة","gems")):'');
    return '<div class="dt-histday"><div class="row between"><b>'+date+'</b>'+(tot?'<span class="chip">'+tot+'</span>':'')+'</div><div class="small" style="margin-top:4px">'+names+'</div></div>';
  }).join("");
}
function dtRender(){
  dtBuild();
  var card=document.getElementById("dtCard");
  var show=DT.on&&dtRegistered();
  if(card)card.style.display=show?"":"none";
  if(!show){
    /* Non-home audit repair (2026-12-16): with the daily-tasks
       system off (no server session yet, or the RPC missing) the
       tasks screen rendered completely blank. It now says why,
       with its back button and title in place. */
    var bt0=document.getElementById("dtBack");
    if(bt0)bt0.textContent=T("→ رجوع","← Back");
    var st0=document.getElementById("dtScrT");
    if(st0)st0.textContent=T("مهام اليوم","Today's tasks");
    var ss0=document.getElementById("dtScrSub");
    if(ss0)ss0.textContent=T("مهام اليوم بتظهر بعد تسجيل الدخول بحسابك الأونلاين، لأن تقدمها ومكافآتها بيتحسبوا من السيرفر. سجّل دخولك وارجع هنا وهتلاقي مهام النهاردة جاهزة.",
      "Today's tasks appear after you sign in with your online account, because their progress and rewards are counted on the server. Sign in and come back here and today's tasks will be ready.");
    var fl0=document.getElementById("dtFullList");
    if(fl0){fl0.innerHTML="";var c0=fl0.closest(".card");if(c0)c0.style.display="none";}
    var fb0=document.getElementById("dtFullBonus");
    if(fb0)fb0.innerHTML="";
    var ht0=document.getElementById("dtHistT");
    if(ht0){var c1=ht0.closest(".card");if(c1)c1.style.display="none";}
    return;
  }
  document.querySelectorAll("#scr-tasks .card").forEach(function(c){c.style.display="";});
  dtFoldSession();
  var set=dtSetFor(localDayNum());
  var claimedN=set.filter(function(k){return !!DT.claims[k];}).length;
  var t=document.getElementById("dtCardT");if(t)t.textContent=T("مهام اليوم","Today's tasks");
  var chip=document.getElementById("dtCardChip");if(chip)chip.textContent=AR(claimedN)+" / "+AR(set.length)+T(" مهام"," tasks");
  var list=document.getElementById("dtCardList");if(list){list.innerHTML=set.map(function(k){return dtRowHTML(k,false);}).join("");dtWireClaimBtns(list);}
  var bon=document.getElementById("dtCardBonus");if(bon){bon.innerHTML=dtBonusHTML(false);dtWireClaimBtns(bon);}
  var all=document.getElementById("dtAllBtn");if(all)all.textContent=T("عرض كل المهام وسجل الأيام","View all tasks and day history");
  var bt=document.getElementById("dtBack");if(bt)bt.textContent=T("→ رجوع","← Back");
  var st=document.getElementById("dtScrT");if(st)st.textContent=T("مهام اليوم","Today's tasks");
  var ss=document.getElementById("dtScrSub");if(ss)ss.textContent=T("أربع مهام جديدة كل يوم، ومكافآت XP وجواهر عند إكمالها. التقدم بيتحسب من نشاطك الحقيقي النهاردة، والاستلام بيتم من السيرفر بعد التحقق من النشاط.","Four new tasks every day, with XP and gem rewards on completion. Progress is counted from your real activity today, and claiming is paid by the server after it verifies that activity.");
  var fl=document.getElementById("dtFullList");if(fl){fl.innerHTML=set.map(function(k){return dtRowHTML(k,true);}).join("");dtWireClaimBtns(fl);}
  var fb=document.getElementById("dtFullBonus");if(fb){fb.innerHTML=dtBonusHTML(true);dtWireClaimBtns(fb);}
  var ht=document.getElementById("dtHistT");if(ht)ht.textContent=T("سجل آخر ٧ أيام","Last 7 days history");
  var hist=document.getElementById("dtHist");if(hist)hist.innerHTML=dtHistHTML();
}
/* ----- claiming: the RPC is the only payer, and its word is final ----- */
async function dtClaim(k){
  if(!k||DT.busy[k]||!DT.on)return;
  if(!dtServer()){dtToast(T("سجّل دخولك بحسابك الأونلاين أولًا عشان تستلم المكافآت.","Sign in with your online account first to claim rewards."));return;}
  DT.busy[k]=true;dtRender();
  try{
    var r=await sbCall(SB.rpc("claim_daily_task",{p_task:k}));
    if(r&&r.error)throw r.error;
    var d=r?r.data:null;
    if(!d||typeof d!=="object"||!d.status)throw new Error("dt-bad-response");
    if(d.status==="claimed"){
      DT.claims[k]=true;
      var xp=(typeof d.xp==="number")?d.xp:(DT_DEFS[k].xp||0);
      var gems=(typeof d.gems==="number")?d.gems:(DT_DEFS[k].gems||0);
      /* The server already paid into the xp and gems ledgers, so adopt the
         same amounts locally through the RAW local funnels (_gainSb /
         _gainGemsSb), never the wrapped gainXP / gainGems whose mirrors
         would write this reward to the server a second time. The gem
         balance is then re-adopted from the server ledger through the
         platform's existing store sync, and the progress snapshot saved. */
      if(xp>0){try{if(typeof _gainSb==="function")_gainSb(xp,"daily_task");else S.xp+=xp;}catch(e){}}
      if(gems>0){try{if(typeof _gainGemsSb==="function")_gainGemsSb(gems,"daily_task");else S.gems=(S.gems||0)+gems;}catch(e){}}
      try{saveCurrentAccount();}catch(e){}
      try{if(typeof storeSyncGems==="function")storeSyncGems();}catch(e){}
      try{if(typeof refreshGemUI==="function")refreshGemUI();}catch(e){}
      DT.rows.unshift({task:k,xp:xp,gems:gems,created_at:new Date().toISOString()});
      dtToast(T("مبروك! استلمت مكافأة «","Congratulations! You claimed the “")+dtName(k)+T("»: +","” reward: +")+AR(xp)+" XP"+(gems?(T(" و+"," and +")+AR(gems)+T(" جوهرة"," gems")):""));
      try{dtLoadClaims().then(function(){dtRender();});}catch(e){}
    }else if(d.status==="already_claimed"){
      DT.claims[k]=true;
      dtToast(T("المكافأة دي اتستلمت قبل كده النهاردة.","This reward was already claimed today."));
    }else if(d.status==="not_complete"){
      dtToast(T("لسه المهمة ما اكتملتش على السيرفر: كمّل النشاط المطلوب وارجع استلمها.","The task is not complete yet on the server: finish the required activity, then claim it."));
    }else if(d.status==="daily_cap"){
      dtToast(T("وصلت للحد اليومي لمكافآت المهام النهاردة. كمّل بكرة واستلم مكافآت جديدة.","You reached today's daily cap for task rewards. Come back tomorrow for new rewards."));
    }else{
      dtToast(T("تعذّر استلام المكافأة دلوقتي. حاول مرة أخرى.","Could not claim the reward right now. Please try again."));
    }
  }catch(err){
    var msg=(err&&err.message)?String(err.message):String(err||"");
    if(/banned/i.test(msg)){
      try{if(typeof showBannedGate==="function")showBannedGate("");}catch(e){}
      dtToast(T("الحساب موقوف حاليًا، فمش ممكن استلام المكافآت.","This account is currently suspended, so rewards cannot be claimed."));
    }else if(/not_signed_in/i.test(msg)){
      dtToast(T("سجّل دخولك بحسابك أولًا عشان تستلم المكافآت.","Sign in with your account first to claim rewards."));
    }else if(/could not find the function|PGRST202/i.test(msg)){
      DT.on=false; /* the RPC is gone: hide the whole system, touch nothing else */
    }else if(/unknown_task/i.test(msg)){
      dtToast(T("المهمة دي مش متاحة للاستلام.","This task is not available to claim."));
    }else{
      dtToast(T("تعذّر استلام المكافأة دلوقتي. حاول مرة أخرى.","Could not claim the reward right now. Please try again."));
    }
  }
  DT.busy[k]=false;dtRender();
}
/* Orbi questions counted this session: ONLY questions the server brain
   actually answered. brainFetch is chained (the original promise is
   returned untouched, so the chat behaves exactly as before); a chat
   request body carries a message field, and the counter increments
   only when that call resolves with a reply, which is the very success
   condition the chat itself checks before delivering a brain answer,
   and the same path that writes the server's orbi_questions_log row
   for a signed-in student. Answers served by the local retrieval
   engine never pass through here, brain failures reject and count
   nothing, and the neural-voice calls (mode "tts", no message field,
   no reply in the response) never count. */
if(typeof brainFetch==="function"){
  var _bfDt=brainFetch;
  brainFetch=function(body,timeoutMs){
    var p=_bfDt(body,timeoutMs);
    try{
      if(p&&typeof p.then==="function"&&body&&typeof body.message==="string"&&body.mode!=="tts"){
        p.then(function(r){
          if(r&&r.reply){DT.orbiSession++;try{if(currentScreen==="scr-home"||currentScreen==="scr-tasks")dtRender();}catch(e){}}
        },function(){});
      }
    }catch(e){}
    return p;
  };
}
/* ----- wiring: entry sync, screen + language hooks (chained) ----- */
dtBuild();
if(typeof renderHome==="function"){var _rhDt=renderHome;renderHome=function(){_rhDt();try{dtBoot();}catch(e){}try{dtRender();}catch(e){}};}
if(typeof showScreen==="function"){var _ssDt=showScreen;showScreen=function(id){_ssDt(id);try{if(id==="scr-tasks"){if(DT.on&&Date.now()-DT.countsAt>20000)dtLoadCounts().then(function(){dtRender();});dtRender();}}catch(e){}};}
if(typeof applyLang==="function"){var _alDt=applyLang;applyLang=function(l){_alDt(l);try{dtRender();}catch(e){}};}
if(typeof sbEnterWithSession==="function"){var _enDt=sbEnterWithSession;sbEnterWithSession=async function(s){await _enDt(s);try{DT.booted=false;DT.on=false;DT.tryAt=0;await dtBoot();}catch(e){}};}
try{dtBoot();}catch(e){}
try{dtRender();}catch(e){}
})();
