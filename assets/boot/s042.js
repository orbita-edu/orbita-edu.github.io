
"use strict";
/* ================= RATE US («قيّمنا») — Settings feedback → Supabase `feedback` =================
   A 5-star rating + three free-text fields (general opinion / what to fix /
   what to add) in Settings. For server accounts the submission is inserted
   into the Supabase `feedback` table (user_id, rating, opinion,
   fix_suggestions, ideas, created_at). Guests — and anyone not on a live
   server session — see a gentle notice that rating needs a registered
   account, and nothing is faked or stored locally. The owner dashboard
   lists every submitted rating (stars, texts, user name, date), newest
   first, read from the same table. */
Object.assign(I18N,{
rate_h:["قيّمنا","Rate us"],
rate_chip:["رأيك يطوّر المختبر","Your feedback improves the lab"],
rate_d:["تقييمك وملاحظاتك بتوصل مباشرة وبتساعدنا نطوّر المختبر ونصلّح اللي يضايقك ونضيف اللي ناقصك.","Your rating and notes reach us directly and help us improve the lab, fix what bothers you, and add what you miss."],
rate_opinion_lbl:["رأيك العام في المختبر","Your general opinion of the lab"],
rate_opinion_ph:["إيه انطباعك العام عن المختبر والتجارب؟","What is your general impression of the lab and the experiments?"],
rate_fix_lbl:["ايه اللي نصلّحه؟","What should we fix?"],
rate_fix_ph:["أي مشكلة قابلتك أو حاجة ضايقتك في الاستخدام…","Any problem you met, or anything that annoyed you while using the lab…"],
rate_ideas_lbl:["ايه اللي نعمله أو نضيفه؟","What should we build or add?"],
rate_ideas_ph:["فكرة أو ميزة أو تجربة نفسك تشوفها في المختبر…","An idea, a feature, or an experiment you would love to see in the lab…"],
rate_send:["إرسال التقييم","Send rating"],
rate_thanks_h:["شكرًا لتقييمك! ⭐","Thank you for your rating! ⭐"],
rate_thanks_d:["وصلنا رأيك وسنقرأه بعناية. ملاحظاتك هي التي توجّه تطوير المختبر.","We received your feedback and will read it carefully. Your notes are what guides the lab's development."],
rate_again:["إرسال تقييم آخر","Send another rating"],
ow_fb_h:["تقييمات وآراء المستخدمين","User ratings & feedback"],
ow_fb_d:["كل التقييمات الواردة من قسم «قيّمنا» في الإعدادات، الأحدث أولًا.","All ratings submitted from the “Rate us” section in Settings, newest first."]});
let RATE_VAL=0,RATE_SENT=false;
const RATE_WORDS=[["",""],["ضعيف","Poor"],["مقبول","Fair"],["جيد","Good"],["جيد جدًا","Very good"],["ممتاز","Excellent"]];
if(LANG==="en")applyLang("en");
function rateMsg(txt,ok){const el=document.getElementById("rateMsg");if(!el)return;el.textContent=txt||"";el.className=(ok?"authok":"autherr")+(txt?" show":"");}
function paintStars(){
  const box=document.getElementById("rateStars");if(!box)return;
  box.querySelectorAll("[data-star]").forEach(b=>{b.classList.toggle("on",+b.dataset.star<=RATE_VAL);});
  const lbl=document.getElementById("rateStarLbl");
  if(lbl)lbl.textContent=RATE_VAL?(AR(RATE_VAL)+" / 5 — "+RATE_WORDS[RATE_VAL][LANG==="en"?1:0]):T("اضغط على النجوم لتقييم المختبر","Tap the stars to rate the lab");
}
function renderRateUs(){
  const form=document.getElementById("rateForm"),guest=document.getElementById("rateGuest"),done=document.getElementById("rateDone");
  if(!form||!guest||!done)return;
  const server=(typeof sbServerSession==="function")&&sbServerSession();
  if(RATE_SENT){form.style.display="none";guest.style.display="none";done.style.display="block";return;}
  done.style.display="none";
  if(server){form.style.display="block";guest.style.display="none";paintStars();}
  else{
    form.style.display="none";guest.style.display="block";
    const gt=document.getElementById("rateGuestTxt");
    const gb=document.getElementById("rateGuestBtn");
    if(gb)gb.textContent=T("تسجيل الدخول أو إنشاء حساب","Sign in or create an account");
    if(gt)gt.textContent=(typeof SESSION!=="undefined"&&SESSION&&SESSION.mode==="guest")
      ?T("أنت تتصفح كزائر دلوقتي — والتقييم متاح للحسابات المسجّلة بس، عشان رأيك يتربط بحسابك ويوصلنا باسمك. أنشئ حسابًا أو سجّل الدخول من شاشة الدخول وارجع قيّمنا.","You are browsing as a guest right now — rating is available to registered accounts only, so your feedback is tied to your account and reaches us under your name. Create an account or sign in from the sign-in screen, then come back and rate us.")
      :T("التقييم بيتبعت من حسابك المسجّل على السيرفر — سجّل الدخول بحسابك الأونلاين (أو ارجع لما يكون الاتصال متاحًا) وارجع قيّمنا.","Ratings are sent from your registered server account — sign in with your online account (or come back when the connection is available) and rate us.");
  }
}
(function(){
  const box=document.getElementById("rateStars");
  if(box)box.querySelectorAll("[data-star]").forEach(b=>{b.addEventListener("click",()=>{RATE_VAL=+b.dataset.star;paintStars();rateMsg("");});});
  const again=document.getElementById("rateAgain");
  if(again)again.addEventListener("click",()=>{RATE_SENT=false;RATE_VAL=0;["rateOpinion","rateFix","rateIdeas"].forEach(id=>{const el=document.getElementById(id);if(el)el.value="";});renderRateUs();});
  const send=document.getElementById("rateSend");
  if(send)send.addEventListener("click",async()=>{
    if(!((typeof sbServerSession==="function")&&sbServerSession())){renderRateUs();return;}
    if(!RATE_VAL){rateMsg(T("اختر عدد النجوم أولًا — اضغط على النجوم فوق.","Choose your star rating first — tap the stars above."));return;}
    const val=id=>{const el=document.getElementById(id);return el?el.value.trim().slice(0,1000):"";};
    send.disabled=true;send.style.opacity=.6;
    try{
      const r=await sbCall(SB.from("feedback").insert({user_id:SESSION.uid,rating:RATE_VAL,opinion:val("rateOpinion"),fix_suggestions:val("rateFix"),ideas:val("rateIdeas")}));
      if(r&&r.error)throw r.error;
      RATE_SENT=true;renderRateUs();
    }catch(e){rateMsg((typeof sbErrText==="function")?sbErrText(e):T("حدث خطأ أثناء الإرسال — حاول مرة أخرى.","An error occurred while sending — please try again."));}
    finally{send.disabled=false;send.style.opacity=1;}
  });
})();
/* ---------- owner dashboard: every submitted rating, newest first ---------- */
let OWFB_AT=0;
async function loadOwnerFeedback(force){
  const box=document.getElementById("owFbList");if(!box)return;
  if(!((typeof isOwnerSession==="function")&&isOwnerSession()))return;
  if(!((typeof sbServerSession==="function")&&sbServerSession())){
    box.innerHTML=`<p class="small">${T("التقييمات محفوظة على السيرفر — بتظهر هنا لما تكون داخل بحساب المالك الأونلاين.","Ratings are stored on the server — they appear here when you are signed in with the online owner account.")}</p>`;
    return;
  }
  if(!force&&Date.now()-OWFB_AT<30000&&box.dataset.done)return;
  box.innerHTML=`<p class="small">${T("جارٍ تحميل التقييمات…","Loading ratings…")}</p>`;
  try{
    const r=await sbCall(SB.from("feedback").select("*").order("created_at",{ascending:false}).limit(100));
    if(r&&r.error)throw r.error;
    const rows=(r&&r.data)||[];
    OWFB_AT=Date.now();box.dataset.done="1";
    if(!rows.length){box.innerHTML=`<p class="small">${T("لا توجد تقييمات واردة بعد.","No ratings submitted yet.")}</p>`;return;}
    const nameOf=uid=>{
      const p=(typeof SB_PROFILES_BY_ID!=="undefined")?SB_PROFILES_BY_ID[uid]:null;
      if(p)return (p.nickname||"").trim()||(p.display_name||"").trim()||(p.email||"");
      const acc=Object.values(ACCOUNTS||{}).find(a=>a._uid===uid);
      return acc?(acc.name||acc.email||""):"";
    };
    const stars=n=>`<span style="color:#d9a521;font-size:1.05rem;letter-spacing:2px">${"★".repeat(Math.max(0,Math.min(5,n||0)))}${"☆".repeat(Math.max(0,5-Math.max(0,Math.min(5,n||0))))}</span>`;
    const when=ts=>{try{return new Date(ts).toLocaleString(LANG==="en"?"en-GB":"ar-EG",{dateStyle:"medium",timeStyle:"short"});}catch(e){return "";}};
    const block=(lbl,txt)=>txt?`<div style="margin-top:4px"><span class="small" style="font-weight:700">${lbl}</span><div>${escHTML(txt)}</div></div>`:"";
    box.innerHTML=rows.map(rw=>`<div class="owrow" style="align-items:flex-start"><span class="grow">${stars(rw.rating)} <b>${escHTML(nameOf(rw.user_id)||T("مستخدم","User"))}</b> <span class="small">${escHTML(when(rw.created_at))}</span>${block(T("الرأي العام:","General opinion:"),rw.opinion)}${block(T("نصلّح إيه:","To fix:"),rw.fix_suggestions)}${block(T("نضيف إيه:","To add:"),rw.ideas)}</span></div>`).join("");
  }catch(e){
    box.innerHTML=`<p class="small">${T("تعذّر تحميل التقييمات من السيرفر دلوقتي — حاول مرة أخرى بعد لحظات.","Could not load ratings from the server right now — try again in a moment.")}</p>`;
  }
}
/* ---------- owner moderation: confirmed Orbi chat abuse reports ----------
   The Orbi profanity filter records each confirmed incident on the server
   (moderation_reports, owner-only by RLS). The owner alone decides: ban
   the account through the owner_set_ban RPC and mark the report acted, or
   dismiss it. Nothing here renders or loads for a non-owner session. */
async function refreshModCount(){
  const el=document.getElementById("owModCount");if(!el)return;
  if(!((typeof isOwnerSession==="function")&&isOwnerSession())){el.textContent="";return;}
  if(!((typeof sbServerSession==="function")&&sbServerSession())){el.textContent="";return;}
  try{
    const r=await sbCall(SB.from("moderation_reports").select("id",{count:"exact",head:true}).eq("status","pending"));
    if(r&&!r.error)el.textContent=(typeof r.count==="number"&&r.count>0)?("("+r.count+")"):"";
  }catch(e){}
}
async function loadOwnerMod(){
  const box=document.getElementById("owModList");if(!box)return;
  if(!((typeof isOwnerSession==="function")&&isOwnerSession()))return;
  if(!((typeof sbServerSession==="function")&&sbServerSession())){
    box.innerHTML=`<p class="small">${T("بلاغات الإشراف محفوظة على السيرفر، وبتظهر هنا لما تكون داخل بحساب المالك الأونلاين.","Moderation reports are stored on the server, and they appear here when you are signed in with the online owner account.")}</p>`;
    return;
  }
  box.innerHTML=`<p class="small">${T("جارٍ تحميل البلاغات…","Loading reports…")}</p>`;
  try{
    const r=await sbCall(SB.from("moderation_reports").select("*").eq("status","pending").order("created_at",{ascending:false}).limit(100));
    if(r&&r.error)throw r.error;
    const rows=(r&&r.data)||[];
    refreshModCount();
    if(!rows.length){box.innerHTML=`<p class="small">${T("لا توجد بلاغات إشراف معلّقة دلوقتي.","There are no pending moderation reports right now.")}</p>`;return;}
    /* each reported account's TOTAL number of reports, across all statuses */
    const totals={};
    try{
      const ids=[...new Set(rows.map(rw=>rw.user_id))];
      const cr=await sbCall(SB.from("moderation_reports").select("user_id").in("user_id",ids));
      if(cr&&!cr.error&&Array.isArray(cr.data))cr.data.forEach(rw=>{totals[rw.user_id]=(totals[rw.user_id]||0)+1;});
    }catch(e){}
    rows.forEach(rw=>{if(!totals[rw.user_id])totals[rw.user_id]=1;});
    const nameOf=uid=>{
      const p=(typeof SB_PROFILES_BY_ID!=="undefined")?SB_PROFILES_BY_ID[uid]:null;
      if(p)return (p.display_name||"").trim()||(p.email||"");
      return "";
    };
    const when=ts=>{try{return new Date(ts).toLocaleString(LANG==="en"?"en-GB":"ar-EG",{dateStyle:"medium",timeStyle:"short"});}catch(e){return "";}};
    const msgOf=rw=>rw.message_text||rw.text||rw.reported_text||rw.content||"";
    const termOf=rw=>rw.matched_term||rw.term||"";
    box.innerHTML=rows.map(rw=>`<div class="owrow" style="align-items:flex-start"><span class="grow"><b>${escHTML(nameOf(rw.user_id)||T("مستخدم","User"))}</b> <span class="small">${escHTML(when(rw.created_at))}</span><div style="margin-top:4px" dir="auto">${escHTML(msgOf(rw))}</div><div class="small" style="margin-top:4px">${T("الكلمة المسجلة:","Matched term:")} <b>${escHTML(termOf(rw))}</b> · ${T("إجمالي بلاغات الحساب:","Total reports for this account:")} <b>${totals[rw.user_id]||1}</b></div></span><span style="display:flex;gap:6px;flex-shrink:0"><button class="btn sm" data-modban="${rw.id}" data-moduser="${rw.user_id}">${T("حظر الحساب","Ban account")}</button><button class="btn sm" data-moddismiss="${rw.id}">${T("تجاهل","Dismiss")}</button></span></div>`).join("");
    box.querySelectorAll("[data-modban]").forEach(b=>{b.onclick=async()=>{
      b.disabled=true;
      try{
        const rr=await sbCall(SB.rpc("owner_set_ban",{p_user:b.dataset.moduser,p_banned:true,p_reason:"abusive language in Orbi chat"}));
        if(rr&&rr.error)throw rr.error;
        await sbCall(SB.from("moderation_reports").update({status:"acted"}).eq("id",b.dataset.modban));
      }catch(e){}
      loadOwnerMod();
    };});
    box.querySelectorAll("[data-moddismiss]").forEach(b=>{b.onclick=async()=>{
      b.disabled=true;
      try{await sbCall(SB.from("moderation_reports").update({status:"dismissed"}).eq("id",b.dataset.moddismiss));}catch(e){}
      loadOwnerMod();
    };});
  }catch(e){
    box.innerHTML=`<p class="small">${T("تعذّر تحميل البلاغات من السيرفر دلوقتي، حاول مرة أخرى بعد لحظات.","Could not load reports from the server right now, try again in a moment.")}</p>`;
  }
}
/* ---------- owner users: searchable accounts with ban and unban ---------- */
let OW_USERS=[];
async function loadOwnerUsers(){
  const box=document.getElementById("owUsersList");if(!box)return;
  if(!((typeof isOwnerSession==="function")&&isOwnerSession()))return;
  if(!((typeof sbServerSession==="function")&&sbServerSession())){
    box.innerHTML=`<p class="small">${T("قائمة المستخدمين محفوظة على السيرفر، وبتظهر هنا لما تكون داخل بحساب المالك الأونلاين.","The users list is stored on the server, and it appears here when you are signed in with the online owner account.")}</p>`;
    return;
  }
  const inp=document.getElementById("owUserSearch");
  if(inp&&!inp.dataset.wired){inp.dataset.wired="1";inp.addEventListener("input",()=>{try{renderOwnerUsers();}catch(e){}});}
  box.innerHTML=`<p class="small">${T("جارٍ تحميل المستخدمين…","Loading users…")}</p>`;
  try{
    let rows=null;
    const secure=await sbSecureRpc("owner_list_profiles",{});
    if(!secure.error&&Array.isArray(secure.data))rows=secure.data;
    else throw secure.error;
    OW_USERS=rows.slice().sort((a,b)=>String(a.created_at||"").localeCompare(String(b.created_at||""))).slice(0,200);
    renderOwnerUsers();
  }catch(e){
    box.innerHTML=`<p class="small">${T("تعذّر تحميل المستخدمين من السيرفر دلوقتي، حاول مرة أخرى بعد لحظات.","Could not load users from the server right now, try again in a moment.")}</p>`;
  }
}
function renderOwnerUsers(){
  const box=document.getElementById("owUsersList");if(!box)return;
  const inp=document.getElementById("owUserSearch");
  const q=(inp?inp.value:"").trim().toLowerCase();
  const rows=OW_USERS.filter(p=>!q||(p.display_name||"").toLowerCase().indexOf(q)>=0);
  const when=ts=>{try{return new Date(ts).toLocaleDateString(LANG==="en"?"en-GB":"ar-EG",{dateStyle:"medium"});}catch(e){return "";}};
  const roleLbl=r=>r==="owner"?T("المالك","Owner"):r==="teacher"?T("معلم","Teacher"):T("طالب","Student");
  if(!rows.length){box.innerHTML=`<p class="small">${T("لا توجد حسابات مطابقة.","No matching accounts.")}</p>`;return;}
  box.innerHTML=rows.map(p=>{
    const mine=(typeof SESSION!=="undefined"&&SESSION&&SESSION.uid===p.id);
    const joined=p.created_at?` · ${T("انضم:","Joined:")} ${escHTML(when(p.created_at))}`:"";
    const banChip=p.banned?` <span class="chip" style="background:#c0392b;color:#fff">${T("محظور","Banned")}</span>`:"";
    const btn=mine?"":(p.banned
      ?`<button class="btn sm" data-uunban="${p.id}">${T("فك الحظر","Unban")}</button>`
      :`<button class="btn sm" data-uban="${p.id}">${T("حظر","Ban")}</button>`);
    return `<div class="owrow"><span class="grow"><b>${escHTML(p.display_name||"")}</b>${banChip}<div class="small">${roleLbl(p.role||"student")}${joined}</div>${p.banned&&p.banned_reason?`<div class="small">${escHTML(p.banned_reason)}</div>`:""}</span>${btn}</div>`;
  }).join("");
  box.querySelectorAll("[data-uban]").forEach(b=>{b.onclick=async()=>{
    b.disabled=true;
    try{
      const rr=await sbCall(SB.rpc("owner_set_ban",{p_user:b.dataset.uban,p_banned:true,p_reason:"banned by the owner"}));
      if(rr&&rr.error)throw rr.error;
      const p=OW_USERS.find(x=>x.id===b.dataset.uban);if(p){p.banned=true;p.banned_reason="banned by the owner";}
    }catch(e){}
    renderOwnerUsers();
  };});
  box.querySelectorAll("[data-uunban]").forEach(b=>{b.onclick=async()=>{
    b.disabled=true;
    try{
      const rr=await sbCall(SB.rpc("owner_set_ban",{p_user:b.dataset.uunban,p_banned:false,p_reason:null}));
      if(rr&&rr.error)throw rr.error;
      const p=OW_USERS.find(x=>x.id===b.dataset.uunban);if(p){p.banned=false;p.banned_reason="";}
    }catch(e){}
    renderOwnerUsers();
  };});
}
const _ssRate=showScreen;
showScreen=function(id){
  _ssRate(id);
  if(id==="scr-feedback"){try{renderRateUs();}catch(e){}}
  if(id==="scr-owner-feedback"){try{loadOwnerFeedback(false);}catch(e){}}
  if(id==="scr-owner"){try{refreshModCount();}catch(e){}}
  if(id==="scr-owner-mod"){try{loadOwnerMod();}catch(e){}}
  if(id==="scr-owner-users"){try{loadOwnerUsers();}catch(e){}}
};
try{renderRateUs();}catch(e){}
