
"use strict";
/* ================= PROMOTION REQUESTS — «رسائل الترقية» =================
   A registered student who is actually a teacher (or an organization) sends
   an upgrade request from the teacher-space gate: name, subject (or the
   organization's name) and a free message to the owner. The request lands in
   the owner's panel on its own screen — «رسائل الترقية» — where the owner
   approves or rejects it. Teacher upgrades are FREE: approving one activates
   the teacher role at once (locally and in profiles.role on the server).
   Organization accounts are PAID: approving one only records the approval —
   payment is arranged with the organization separately, exactly as decided.
   Storage mirrors exp_requests exactly: an in-memory list for the session
   plus the server table `promotion_requests` whenever a server session
   exists. The REAL server schema is (user_id, requester_name, subject,
   org_name, message, status, created_at, decided_at, decided_by) — there
   is NO `kind` column: an organization request is the one whose org_name
   is filled, a teacher request has org_name empty. The owner's decision
   on a TEACHER request runs through the server function
   decide_promotion_request(p_request, p_approve), which flips the role
   and the request status in one operation; an ORGANIZATION decision is a
   status update only, with no role change. A server failure on insert or
   on a decision is shown to the user as a clear error — never swallowed
   silently — while purely local (no server session) flows keep working
   in-session. The decision is returned to the requester as a
   `promotion_result` notification, and the request's status is always
   visible in the requester's own list. */
var PROMO_REQUESTS=[];
let PROMO_LAST_MSG="";
function promoRegistered(){try{return !!((SESSION.mode==="user"||SESSION.mode==="owner")&&SESSION.email);}catch(e){return false;}}
function promoMine(){try{return PROMO_REQUESTS.filter(r=>r.by===SESSION.email);}catch(e){return[];}}
function promoWhen(ts){try{return new Date(ts).toLocaleString(LANG==="en"?"en-GB":"ar-EG",{dateStyle:"medium",timeStyle:"short"});}catch(e){return "";}}
function promoStatusChip(st){
  if(st==="approved")return `<span class="chip l1">${T("تمت الموافقة","Approved")}</span>`;
  if(st==="rejected")return `<span class="chip l2">${T("تم الرفض","Rejected")}</span>`;
  return `<span class="chip l0">${T("قيد المراجعة","Pending review")}</span>`;
}
function promoKindChip(kind){
  return kind==="org"
    ?`<span class="chip l2">${T("منظمة — مدفوع","Organization — paid")}</span>`
    :`<span class="chip l1">${T("معلم — مجاني","Teacher — free")}</span>`;
}
/* ---------- student side: the form inside the teacher-space gate ---------- */
function renderPromoZone(){
  const zone=document.getElementById("promoZone");if(!zone)return;
  const set=(id,txt)=>{const el=document.getElementById(id);if(el)el.textContent=txt;};
  const kindEl=document.getElementById("promoKind");
  const kind=kindEl?kindEl.value:"teacher";
  set("promoH",T("طلب ترقية","Upgrade request"));
  set("promoD",T("لو إنت معلم فعلًا وعايز حساب معلم، أو عندك منظمة وعايز حساب منظمة، ابعت طلب ترقية للمالك من هنا. الطلب بيوصله في صفحة «رسائل الترقية» في لوحته، وبيرد عليك بالموافقة أو الرفض، ونتيجة الطلب هتظهر لك هنا وتوصلك كإشعار.","If you are actually a teacher and want a teacher account, or you run an organization and want an organization account, send the owner an upgrade request from here. It lands on the “Promotion messages” page of his panel, he answers with approval or rejection, and the result shows here for you and reaches you as a notification."));
  set("promoKindLbl",T("نوع الطلب","Request type"));
  if(kindEl&&kindEl.options&&kindEl.options.length>=2){
    kindEl.options[0].textContent=T("ترقية إلى معلم — مجانًا","Upgrade to teacher — free");
    kindEl.options[1].textContent=T("حساب منظمة — مدفوع","Organization account — paid");
  }
  set("promoNameLbl",T("الاسم الكامل","Full name"));
  set("promoSubjectLbl",kind==="org"?T("اسم المنظمة","Organization name"):T("المادة التي تدرّسها","Subject you teach"));
  set("promoMsgLbl",T("رسالتك للمالك","Your message to the owner"));
  set("promoPriceNote",kind==="org"
    ?T("حسابات المنظمات مدفوعة: بعد مراجعة الطلب والموافقة عليه، إدارة المنصة هتتواصل معاك لترتيب الاشتراك والدفع.","Organization accounts are paid: after your request is reviewed and approved, the platform administration will contact you to arrange the subscription and payment.")
    :T("طلب الترقية لمعلم مجاني تمامًا.","Upgrading to a teacher account is completely free."));
  const subj=document.getElementById("promoSubject");
  if(subj)subj.placeholder=kind==="org"?T("مثال: أكاديمية النور لتدريس الفيزياء","Example: Al-Nour Academy for teaching physics"):T("مثال: فيزياء للثانوية العامة","Example: Physics for secondary school");
  const send=document.getElementById("promoSend");
  if(send)send.textContent=T("إرسال طلب الترقية للمالك","Send the upgrade request to the owner");
  const nameEl=document.getElementById("promoName");
  if(nameEl&&!nameEl.value){const a=(typeof curAccount==="function")?curAccount():null;if(a)nameEl.value=(LANG==="en"?(a.nameEn||a.name):a.name)||"";}
  const out=document.getElementById("promoOut");
  const mine=promoMine();
  const pending=mine.some(r=>r.status==="pending");
  if(send)send.disabled=pending;
  if(out){
    if(!promoRegistered())out.textContent=T("سجّل دخولك بحساب مسجّل أولًا عشان تبعت طلب الترقية.","Sign in with a registered account first to send an upgrade request.");
    else if(pending&&!PROMO_LAST_MSG)out.textContent=T("عندك طلب ترقية قيد المراجعة دلوقتي — استنى رد المالك قبل ما تبعت طلب جديد.","You already have an upgrade request under review — wait for the owner's reply before sending a new one.");
    else out.textContent=PROMO_LAST_MSG;
  }
  const list=document.getElementById("promoMine");
  if(list){
    list.innerHTML=mine.length?("<b>"+T("طلبات الترقية بتاعتي:","My upgrade requests:")+"</b>"+mine.slice().sort((a,b)=>(b.at||0)-(a.at||0)).map(r=>`<div class="owrow"><span class="grow"><b>${escHTML(r.name||"")}</b> ${promoKindChip(r.kind)}<div class="small">${escHTML(r.subject||"")}${r.at?" · "+escHTML(promoWhen(r.at)):""}</div>${r.message?`<div class="small">${escHTML(r.message)}</div>`:""}</span>${promoStatusChip(r.status)}</div>`).join("")):"";
  }
  renderPromoHubCard();
}
function renderPromoHubCard(){
  const card=document.getElementById("hubPromoCard");if(!card)return;
  const show=promoRegistered()&&!(typeof canTeacher==="function"&&canTeacher())&&!(typeof isOwnerSession==="function"&&isOwnerSession());
  card.style.display=show?"":"none";
  if(!show)return;
  const t=document.getElementById("hubPromoT"),d=document.getElementById("hubPromoD");
  if(t)t.textContent=T("طلب ترقية لمعلم","Request a teacher upgrade");
  if(d)d.textContent=T("إنت معلم؟ ابعت طلب ترقية للمالك. الترقية لمعلم مجانية، وحسابات المنظمات مدفوعة","Are you a teacher? Send the owner an upgrade request. Teacher upgrades are free, organization accounts are paid");
}
async function promoSend(){
  const out=document.getElementById("promoOut");
  const say=m=>{PROMO_LAST_MSG=m;if(out)out.textContent=m;};
  if(!promoRegistered()){say(T("سجّل دخولك بحساب مسجّل أولًا عشان تبعت طلب الترقية.","Sign in with a registered account first to send an upgrade request."));return;}
  if(typeof canTeacher==="function"&&canTeacher()){say(T("حسابك معلم بالفعل — مساحة المنظمات مفتوحة لك.","Your account is already a teacher — the organizations workspace is open to you."));return;}
  const kindEl=document.getElementById("promoKind");
  const kind=kindEl?kindEl.value:"teacher";
  const name=(document.getElementById("promoName").value||"").trim();
  const subject=(document.getElementById("promoSubject").value||"").trim();
  const message=(document.getElementById("promoMsg").value||"").trim();
  if(!name){say(T("اكتب اسمك الكامل أولًا.","Write your full name first."));return;}
  if(!subject){say(kind==="org"?T("اكتب اسم المنظمة أولًا.","Write the organization's name first."):T("اكتب المادة اللي بتدرّسها أولًا.","Write the subject you teach first."));return;}
  if(message.length<10){say(T("اكتب رسالة قصيرة للمالك تعرّف فيها بنفسك (١٠ حروف على الأقل).","Write a short message introducing yourself to the owner (at least 10 characters)."));return;}
  if(promoMine().some(r=>r.status==="pending")){say(T("عندك طلب ترقية قيد المراجعة دلوقتي — استنى رد المالك قبل ما تبعت طلب جديد.","You already have an upgrade request under review — wait for the owner's reply before sending a new one."));return;}
  const entry={sid:null,kind:kind,name:name,subject:subject,orgName:kind==="org"?subject:"",message:message,by:SESSION.email,byName:name,byUid:(typeof SESSION!=="undefined"&&SESSION.uid)||null,status:"pending",at:Date.now(),_sb:false};
  if(typeof sbServerSession==="function"&&sbServerSession()){
    /* server insert FIRST, with the real schema columns: requester_name,
       subject, org_name (filled only for an organization request — that is
       what marks it as one; there is no kind column), message, pending.
       A failure here must be VISIBLE: the request never reached the owner,
       so the optimistic entry is rolled back and the user is told plainly
       instead of the sync dying in silence. */
    /* session-readiness guard: SESSION (and its uid) can outlive the auth
       client's live session — a stale tab or an expired access token left
       the 2026-12-10 re-test's submit rejected by PostgREST twice in one
       session while a fresh sign-in sent the identical request at once.
       Verify the live session belongs to this account BEFORE inserting,
       refreshing it once if it is missing or stale; only a positively
       dead session blocks the submit (a failed CHECK just logs and the
       insert below still gets its chance, its own error path reporting
       the truth). */
    let sessBlocked=false;
    try{
      const gs=await sbCall(SB.auth.getSession());
      let sess=gs&&gs.data&&gs.data.session;
      if(!sess||!sess.user||sess.user.id!==SESSION.uid){
        if(SB.auth&&typeof SB.auth.refreshSession==="function"){
          try{const rs=await sbCall(SB.auth.refreshSession());if(rs&&rs.data&&rs.data.session)sess=rs.data.session;}catch(e){}
        }
      }
      sessBlocked=!(sess&&sess.user&&sess.user.id===SESSION.uid);
    }catch(e){console.error("[promotion] session readiness check failed (continuing to the insert):",e);}
    if(sessBlocked){
      say(T("جلستك انتهت أو لسه ما جهزتش — سجّل خروج وادخل من جديد، وبعدين ابعت طلب الترقية.","Your session has expired or is not ready yet — sign out, sign back in, then send the upgrade request."));
      renderPromoZone();
      return;
    }
    let ins=null,insErr=null;
    try{
      ins=await sbCall(SB.from("promotion_requests").insert({user_id:SESSION.uid,requester_name:name,subject:subject,org_name:kind==="org"?subject:null,message:message,status:"pending"}).select());
      if(!ins||ins.error||!ins.data||!ins.data[0])insErr=(ins&&ins.error)||new Error("promotion-insert-empty");
    }catch(e){insErr=e;}
    if(insErr){
      /* log the FULL PostgREST error (code/message/details/hint), the same
         discipline as the [org-lecture] save fix, and surface the real
         server reason in the failure message when one exists — the bare
         generic line is what made the 2026-12-10 failure undiagnosable. */
      console.error("[promotion] promotion_requests insert failed:",insErr);
      const reason=insErr&&insErr.message?String(insErr.message):"";
      const code=insErr&&insErr.code?String(insErr.code):"";
      say(T("تعذّر إرسال طلب الترقية — الطلب ما وصلش للمالك.","Could not send the upgrade request — it did not reach the owner.")
        +(reason?(" "+T("سبب السيرفر: ","Server reason: ")+reason+(code?" ("+code+")":"")):"")
        +" "+T("حاول مرة أخرى — ولو اتكررت، سجّل خروج وادخل من جديد.","Try again — and if it repeats, sign out and back in."));
      renderPromoZone();
      return;
    }
    entry.sid=ins.data[0].id;entry._sb=true;
  }
  PROMO_REQUESTS.unshift(entry);
  const msgEl=document.getElementById("promoMsg");if(msgEl)msgEl.value="";
  say(T("تم إرسال طلب الترقية — وصل لصفحة «رسائل الترقية» في لوحة المالك، وهيوصلك الرد هنا وكإشعار.","Upgrade request sent — it is now on the “Promotion messages” page of the owner's panel, and the reply will reach you here and as a notification."));
  renderPromoZone();
}
(function wirePromoForm(){
  const send=document.getElementById("promoSend");
  if(send)send.addEventListener("click",()=>{if(send.dataset.busy)return;send.dataset.busy="1";setTimeout(()=>{delete send.dataset.busy;},1500);promoSend();});
  const kindEl=document.getElementById("promoKind");
  if(kindEl)kindEl.addEventListener("change",()=>{PROMO_LAST_MSG="";renderPromoZone();});
})();
/* ---------- owner side: «رسائل الترقية» in the owner panel ---------- */
function promoSortedOwner(){
  const rank={pending:0,approved:1,rejected:2};
  return PROMO_REQUESTS.map((r,i)=>({r:r,i:i})).sort((a,b)=>((rank[a.r.status]||0)-(rank[b.r.status]||0))||((b.r.at||0)-(a.r.at||0)));
}
function renderOwnerPromoList(){
  const box=document.getElementById("owPromoList");if(!box)return;
  const set=(id,txt)=>{const el=document.getElementById(id);if(el)el.textContent=txt;};
  set("owPromoH",T("رسائل الترقية","Promotion messages"));
  set("owPromoH2",T("رسائل الترقية","Promotion messages"));
  set("owPromoD",T("طلبات وصلتك من الحسابات المسجلة: ترقية لمعلم (مجانية — الموافقة بتفعّل دور المعلم فورًا وتفتح له مساحة المنظمات) أو حساب منظمة (مدفوع — الموافقة بتسجّل الطلب، والدفع بيتم الترتيب له مع المنظمة بشكل منفصل). قرارك بيوصل لصاحب الطلب كإشعار، وحالة الطلب بتظهر عنده في صفحة طلبه.","Requests from registered accounts: a teacher upgrade (free — approving activates the teacher role at once and opens the organizations workspace) or an organization account (paid — approving records the request, and payment is arranged with the organization separately). Your decision reaches the requester as a notification, and the request status shows on their request page."));
  set("owPromoCardT",T("رسائل الترقية","Promotion messages"));
  set("owPromoCardD",T("طلبات الترقية لمعلم (مجانية) وحسابات المنظمات (المدفوعة) — وافِق أو ارفض من هنا","Teacher upgrade requests (free) and organization accounts (paid) — approve or reject here"));
  const errHtml=(typeof PROMO_OWNER_ERR!=="undefined"&&PROMO_OWNER_ERR)?`<p class="small" role="alert" style="color:var(--danger,#c0392b);font-weight:700">${escHTML(PROMO_OWNER_ERR)}</p>`:"";
  if(!PROMO_REQUESTS.length){box.innerHTML=errHtml+`<p class="small">${T("لا توجد رسائل ترقية بعد — أي طلب جديد هيظهر هنا فور وصوله.","No promotion messages yet — any new request appears here as soon as it arrives.")}</p>`;return;}
  box.innerHTML=errHtml+promoSortedOwner().map(({r,i})=>`<div class="owrow" style="align-items:flex-start"><span class="grow"><b>${escHTML(r.name||r.byName||"")}</b> ${promoKindChip(r.kind)} ${promoStatusChip(r.status)}<div style="margin-top:4px"><b>${escHTML(r.subject||"")}</b></div>${r.message?`<div style="margin-top:4px" dir="auto">${escHTML(r.message)}</div>`:""}<div class="small" style="margin-top:4px">${T("من:","From:")} ${escHTML(r.byName||"")} <span dir="ltr">${escHTML(r.by||"")}</span>${r.at?" · "+escHTML(promoWhen(r.at)):""}</div></span>${r.status==="pending"?`<span style="display:flex;gap:6px;flex-shrink:0;flex-wrap:wrap"><button class="btn sm primary" data-promo-approve="${i}">${r.kind==="org"?T("قبول الطلب","Approve request"):T("قبول وتفعيل دور المعلم","Approve & activate teacher role")}</button><button class="btn sm" data-promo-reject="${i}">${T("رفض","Reject")}</button></span>`:""}</div>`).join("");
  box.querySelectorAll("[data-promo-approve]").forEach(b=>{b.onclick=()=>{const r=PROMO_REQUESTS[+b.dataset.promoApprove];if(r)promoDecide(r,true);};});
  box.querySelectorAll("[data-promo-reject]").forEach(b=>{b.onclick=()=>{const r=PROMO_REQUESTS[+b.dataset.promoReject];if(r)promoDecide(r,false);};});
}
async function loadOwnerPromo(){
  const box=document.getElementById("owPromoList");if(!box)return;
  if(!((typeof isOwnerSession==="function")&&isOwnerSession()))return;
  if(typeof sbServerSession==="function"&&sbServerSession()){
    try{
      const pq=await sbCall(SB.from("promotion_requests").select("*").order("created_at",{ascending:false}).limit(100));
      if(pq&&!pq.error&&pq.data){
        const byId=(typeof SB_PROFILES_BY_ID!=="undefined")?SB_PROFILES_BY_ID:{};
        PROMO_REQUESTS.splice(0,PROMO_REQUESTS.length,...pq.data.map(r=>{const tp=byId[r.user_id]||{};return{sid:r.id,kind:r.org_name?"org":"teacher",name:r.requester_name||tp.display_name||"",subject:r.org_name||r.subject||"",orgName:r.org_name||"",message:r.message||"",by:(tp.email||"").toLowerCase(),byName:tp.display_name||"",byUid:r.user_id,status:r.status||"pending",at:new Date(r.created_at).getTime()||Date.now(),_sb:true};}));
      }
    }catch(e){/* fall through to the in-session list */}
  }
  renderOwnerPromoList();
  refreshPromoCount();
}
async function refreshPromoCount(){
  const el=document.getElementById("owPromoCount");if(!el)return;
  if(!((typeof isOwnerSession==="function")&&isOwnerSession())){el.textContent="";return;}
  const n=PROMO_REQUESTS.filter(r=>r.status==="pending").length;
  el.textContent=n>0?("("+AR(n)+")"):"";
  if(typeof sbServerSession==="function"&&sbServerSession()){
    try{
      const r=await sbCall(SB.from("promotion_requests").select("id",{count:"exact",head:true}).eq("status","pending"));
      if(r&&!r.error&&typeof r.count==="number")el.textContent=r.count>0?("("+AR(r.count)+")"):"";
    }catch(e){}
  }
}
let PROMO_OWNER_ERR="";
async function promoDecide(entry,ok){
  if(!entry||entry.status!=="pending")return;
  const serverOn=(typeof sbServerSession==="function"&&sbServerSession());
  if(serverOn&&entry.sid){
    /* the decision runs on the server FIRST, and only a confirmed success
       changes anything locally. Teacher requests go through the server
       function decide_promotion_request, which flips profiles.role and the
       request status in ONE operation — never a direct profiles.role
       update from here. Organization requests change status only, with no
       role change. Any server failure leaves the request pending and is
       shown to the owner as a clear error instead of passing silently. */
    let decErr=null;
    try{
      const r=entry.kind==="teacher"
        ?await sbCall(SB.rpc("decide_promotion_request",{p_request:entry.sid,p_approve:ok}))
        :await sbCall(SB.from("promotion_requests").update({status:ok?"approved":"rejected"}).eq("id",entry.sid));
      if(!r||r.error)decErr=(r&&r.error)||new Error("promotion-decide-empty");
    }catch(e){decErr=e;}
    if(decErr){
      PROMO_OWNER_ERR=T("تعذّر تنفيذ القرار على السيرفر — الطلب لسه قيد المراجعة، وحالة الطلب ودور صاحب الحساب ما اتغيروش. حاول مرة أخرى.","Could not apply the decision on the server — the request is still pending, and neither its status nor the account role changed. Please try again.");
      if(typeof toast==="function"){try{toast(PROMO_OWNER_ERR);}catch(_){}}
      renderOwnerPromoList();
      refreshPromoCount();
      return;
    }
  }
  PROMO_OWNER_ERR="";
  entry.status=ok?"approved":"rejected";
  const acc=entry.by?ACCOUNTS[entry.by]:null;
  if(ok&&entry.kind==="teacher"&&acc&&acc.role!=="owner")acc.role="teacher";
  if(serverOn){
    const uid=entry.byUid||(acc&&acc._uid)||null;
    if(uid){try{await sbCall(SB.from("notifications").insert({user_id:uid,kind:"promotion_result",payload:{result:entry.status,req_kind:entry.kind}}));}catch(e){}}
  }
  try{fillOwnerPanel();}catch(e){}
  renderOwnerPromoList();
  refreshPromoCount();
}
/* ---------- requester side: server sync + decision notifications ---------- */
async function sbLoadMyPromo(){
  if(!((typeof sbServerSession==="function")&&sbServerSession()))return;
  if(typeof isOwnerSession==="function"&&isOwnerSession())return;
  try{
    const r=await sbCall(SB.from("promotion_requests").select("*").eq("user_id",SESSION.uid).order("created_at",{ascending:false}).limit(20));
    if(!r||r.error||!Array.isArray(r.data))return;
    r.data.forEach(row=>{
      const ex=PROMO_REQUESTS.find(x=>x.sid&&x.sid===row.id);
      const mapped={sid:row.id,kind:row.org_name?"org":"teacher",name:row.requester_name||"",subject:row.org_name||row.subject||"",orgName:row.org_name||"",message:row.message||"",by:SESSION.email,byName:row.requester_name||"",byUid:row.user_id,status:row.status||"pending",at:new Date(row.created_at).getTime()||Date.now(),_sb:true};
      if(ex)Object.assign(ex,mapped);else PROMO_REQUESTS.unshift(mapped);
    });
    try{renderPromoZone();}catch(e){}
  }catch(e){/* silent by design */}
}
let PROMO_NOTIF_DONE=false;
function promoResultPopup(text,emoji){
  return new Promise(res=>{
    try{
      const ov=document.createElement("div");ov.className="giftpop-ov";
      ov.innerHTML=`<div class="giftpop"><div class="giftpop-emoji" aria-hidden="true">${emoji}</div><p class="giftpop-msg"></p><button class="btn primary">${T("تمام","OK")}</button></div>`;
      ov.querySelector(".giftpop-msg").textContent=text;
      ov.querySelector("button").onclick=()=>{try{ov.remove();}catch(e){}res();};
      document.body.appendChild(ov);
    }catch(e){res();}
  });
}
async function sbCheckPromoNotifications(){
  if(PROMO_NOTIF_DONE)return;PROMO_NOTIF_DONE=true;
  try{
    if(!((typeof sbServerSession==="function")&&sbServerSession()))return;
    const r=await sbCall(SB.from("notifications").select("id,kind,payload,is_read,created_at").eq("is_read",false).eq("kind","promotion_result").order("created_at",{ascending:true}).limit(10));
    if(!r||r.error||!Array.isArray(r.data))return;
    for(const n of r.data){
      if(!n||n.is_read)continue;
      let pl=n.payload;if(typeof pl==="string"){try{pl=JSON.parse(pl);}catch(e){pl={};}}
      if(!pl||typeof pl!=="object")pl={};
      let text="",emoji="🎓";
      if(pl.result==="approved"&&pl.req_kind==="org"){text=T("مبروك! تمت الموافقة على طلب حساب المنظمة بتاعك — إدارة المنصة هتتواصل معاك لترتيب الاشتراك والدفع.","Congratulations! Your organization account request was approved — the platform administration will contact you to arrange the subscription and payment.");emoji="🏛️";}
      else if(pl.result==="approved"){text=T("مبروك! تمت الموافقة على طلب الترقية بتاعك — حسابك بقى حساب معلم، ومساحة المنظمات مفتوحة لك دلوقتي.","Congratulations! Your upgrade request was approved — your account is now a teacher account, and the organizations workspace is open to you.");emoji="🎓";}
      else if(pl.result==="rejected"){text=T("وصل قرار المالك بخصوص طلب الترقية بتاعك: لم تتم الموافقة على الطلب هذه المرة. تقدر تبعت طلب جديد بمعلومات أوضح في أي وقت.","The owner has decided on your upgrade request: it was not approved this time. You can send a new request with clearer information any time.");emoji="📩";}
      if(text)await promoResultPopup(text,emoji);
      try{await sbCall(SB.from("notifications").update({is_read:true}).eq("id",n.id));}catch(e){}
    }
  }catch(e){/* silent by design — a notification must never break sign-in */}
}
/* ---------- wiring: entry sync, screen + language hooks ---------- */
if(typeof sbEnterWithSession==="function"){
  const _enterPromo=sbEnterWithSession;
  sbEnterWithSession=async function(s){
    await _enterPromo(s);
    try{await sbLoadMyPromo();}catch(e){}
    try{await sbCheckPromoNotifications();}catch(e){}
    try{renderPromoHubCard();}catch(e){}
    try{refreshPromoCount();}catch(e){}
  };
}
if(typeof renderTeacherSpace==="function"){
  const _rtsPromo=renderTeacherSpace;
  renderTeacherSpace=function(o){const r=_rtsPromo(o);try{renderPromoZone();}catch(e){}return r;};
}
const _ssPromo=showScreen;
showScreen=function(id){
  _ssPromo(id);
  if(id==="scr-teacher"){try{renderPromoZone();}catch(e){}}
  if(id==="scr-settings"){try{renderPromoHubCard();}catch(e){}}
  if(id==="scr-owner"){try{refreshPromoCount();}catch(e){}}
  if(id==="scr-owner-promo"){try{loadOwnerPromo();}catch(e){}}
};
const _alPromo=applyLang;
applyLang=function(l){
  _alPromo(l);
  try{renderPromoZone();}catch(e){}
  try{renderPromoHubCard();}catch(e){}
  try{if(typeof currentScreen!=="undefined"&&currentScreen==="scr-owner-promo")renderOwnerPromoList();}catch(e){}
};
try{renderPromoHubCard();}catch(e){}
