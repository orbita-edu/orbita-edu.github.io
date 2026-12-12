
"use strict";
/* ================= INVITE-A-FRIEND SYSTEM =================
   "+" in Settings -> friend's email -> a unique invite code + link tied to the
   inviter's account (max 5). When the friend registers with the code and
   completes their first experiment, the inviter is credited +100 gems once. */
function findInviteByCode(code){
  if(!code)return null;code=String(code).trim().toUpperCase();
  for(const em in ACCOUNTS){const pr=ACCOUNTS[em]&&ACCOUNTS[em].progress;
    if(!pr)continue;
    /* every account also owns ONE permanent personal invite code (progress.pcode) */
    if(pr.pcode&&pr.pcode===code)return{byEmail:em,personal:true};
    if(Array.isArray(pr.invites)){const iv=pr.invites.find(x=>x&&x.code===code);if(iv)return{byEmail:em,invite:iv};}}
  if((SESSION.mode==="user"||SESSION.mode==="owner")&&SESSION.email){
    if(S.pcode&&S.pcode===code)return{byEmail:SESSION.email,personal:true};
    if(Array.isArray(S.invites)){
      const iv=S.invites.find(x=>x&&x.code===code);if(iv)return{byEmail:SESSION.email,invite:iv};}}
  return null;
}
/* The signed-in account's permanent personal invite code: generated ONCE (unique
   across every directed invite code and every other personal code), stored with
   the account's progress, and never changed afterwards. */
function ensurePersonalCode(){
  if(!(SESSION.mode==="user"||SESSION.mode==="owner"))return null;
  if(!S.pcode){
    /* Server accounts: the code is DERIVED from the account id (see
       sbDerivedCode), so even before any server write lands — and even if one
       fails — the next login derives the very same code again. A personal
       code therefore can never change between refreshes or sign-ins. Local
       accounts keep the random code stored with their progress. */
    S.pcode=(typeof sbDerivedCode==="function"&&sbDerivedCode())||newInviteCode();
    saveCurrentAccount();
  }
  /* Persist it to the server (invites row + auth metadata) immediately —
     not only when the Settings screen happens to render. */
  if(typeof sbPersistPersonalCode==="function")sbPersistPersonalCode();
  return S.pcode;
}
function newInviteCode(){
  const A="ABCDEFGHJKMNPQRSTUVWXYZ23456789";let c,tries=0;
  do{c="IL-";for(let i=0;i<6;i++)c+=A[Math.floor(Math.random()*A.length)];tries++;}
  while(findInviteByCode(c)&&tries<25);
  return c;
}
function inviteStatus(iv){
  if(iv.rewarded)return T("اكتملت — وصلك +100 💠","Completed — you received +100 💠");
  if(ACCOUNTS[iv.email])return T("سجّل — بانتظار إكمال أول تجربة","Registered — awaiting their first experiment");
  return T("بانتظار التسجيل","Awaiting registration");
}
/* Invite links carry the app's canonical public address — the published
   site itself, https://orbita-edu.github.io/ — never the address
   of whatever frame or preview the page happens to be viewed in (that
   address is an internal gateway, not a link a friend can open). The boot
   handler below reads the ?ref= parameter into registration. */
function inviteLink(code){return "https://orbita-edu.github.io/?ref="+code;}
function renderInvites(){
  const list=document.getElementById("invList");if(!list)return;
  /* personal code card at the very top of the invite section */
  const pc=ensurePersonalCode();
  const card=document.getElementById("myCodeCard");
  if(card)card.style.display=pc?"block":"none";
  if(pc){
    const co=document.getElementById("myCodeOut");if(co)co.textContent=pc;
    const lo=document.getElementById("myLinkOut");if(lo)lo.value=inviteLink(pc);
  }
  let invs=Array.isArray(S.invites)?S.invites.slice():[];
  /* SERVER MODE — the section must tell the truth from the server's invites
     table, not only from this device's session list: a targeted invite whose
     code row has used_by set is REDEEMED (whatever this device remembers),
     and a personal-code redemption (a row with used_by set whose code is not
     in the local list at all) appears as its own rewarded entry — so the
     used count counts real redemptions and the "no invites yet" empty state
     can never show when a redemption already exists. Local mode is untouched. */
  let srvUsed=null,srvTotal=null;
  if(typeof sbServerSession==="function"&&sbServerSession()){
    if(Array.isArray(SB_INV_ROWS)){
      const byCode={};SB_INV_ROWS.forEach(r=>{if(r&&r.code)byCode[r.code]=r;});
      invs=invs.map(iv=>{const r=iv&&byCode[iv.code];return (r&&r.used_by)?Object.assign({},iv,{rewarded:true}):iv;});
      SB_INV_ROWS.forEach(r=>{
        if(r&&r.used_by&&!invs.some(iv=>iv&&iv.code===r.code)){
          invs.push({email:"",srvUid:r.used_by,code:r.code,rewarded:true,personal:!!(S.pcode&&r.code===S.pcode)});
        }
      });
      srvUsed=SB_INV_ROWS.filter(r=>r&&r.used_by).length;
      srvTotal=SB_INV_ROWS.length;
    }
    if(Date.now()-SB_INV_FETCH_AT>20000)sbRefreshInvRows();
  }
  const used=document.getElementById("invUsedLbl");
  if(used)used.textContent=T("دعوات مستخدمة: ","Invites used: ")+AR(srvUsed!=null?srvUsed:invs.length)+T(" من "," of ")+AR(5);
  const gb=document.getElementById("invGemBal");if(gb)gb.textContent=AR(S.gems||0);
  const sb=document.getElementById("storeGemBal");if(sb)sb.textContent=AR(S.gems||0);
  const add=document.getElementById("invAddBtn");
  const canInvite=(SESSION.mode==="user"||SESSION.mode==="owner");
  const totalCodes=srvTotal!=null?Math.max(srvTotal,invs.length):invs.length;
  if(add){const dis=!canInvite||totalCodes>=5;add.disabled=dis;add.style.opacity=dis?.45:1;}
  list.innerHTML=invs.length?invs.map(iv=>`<div class="invitem"><div><b>${escHTML(iv.email||(iv.srvUid?(SB_INV_NAMES[iv.srvUid]||""):"")||T("صديق سجّل بدعوتك","A friend who joined via your invite"))}</b><div class="small">${escHTML(iv.code)} — ${inviteStatus(iv)}${iv.personal?" · "+T("سجّل بكودك الشخصي","Registered with your personal code"):""}</div></div><span class="chip">${iv.rewarded?"+100 💠":T("قيد الانتظار","Pending")}</span></div>`).join("")
    :`<p class="small">${T("لسه ما بعتّش أي دعوة — اضغط + وادعُ أول صديق.","No invites sent yet — tap + and invite your first friend.")}</p>`;
}
/* Re-read this account's invite rows from the server (codes + used_by), learn
   the redeemers' display names, then repaint the section with the truth.
   Best-effort: any failure leaves the current rendering exactly as it was. */
async function sbRefreshInvRows(){
  SB_INV_FETCH_AT=Date.now();
  try{
    if(!(typeof sbServerSession==="function"&&sbServerSession()))return;
    const iv=await sbCall(SB.from("invites").select("code,inviter,used_by,created_at").eq("inviter",SESSION.uid).order("created_at",{ascending:true}).limit(50));
    if(iv.error||!Array.isArray(iv.data))return;
    SB_INV_ROWS=iv.data;
    try{SB_INV_CODES=new Set(iv.data.map(r=>r.code));}catch(e){}
    const uids=[...new Set(iv.data.filter(r=>r&&r.used_by&&!SB_INV_NAMES[r.used_by]).map(r=>r.used_by))];
    if(uids.length){
      try{
        const pr=await sbCall(SB.from("profiles").select("id,display_name,nickname").in("id",uids));
        if(!pr.error&&pr.data)pr.data.forEach(p=>{SB_INV_NAMES[p.id]=((p.nickname||"").trim())||((p.display_name||"").trim())||"";});
      }catch(e){}
    }
    if(document.getElementById("invList"))renderInvites();
  }catch(e){}
}
function creditInviteReward(){
  if(!(SESSION.mode==="user"||SESSION.mode==="owner"))return;
  if(S.invRewarded||!S.invitedBy)return;
  const myEmail=SESSION.email,code=S.invitedBy;
  for(const em in ACCOUNTS){
    if(em===myEmail)continue;
    const pr=ACCOUNTS[em]&&ACCOUNTS[em].progress;
    if(!pr)continue;
    /* directed invite (the "+" flow): the code was issued for THIS friend's email */
    if(Array.isArray(pr.invites)){
      const iv=pr.invites.find(x=>x&&x.code===code);
      if(iv&&!iv.rewarded&&iv.email===myEmail){
        iv.rewarded=true;pr.gems=(pr.gems||0)+100;
        S.invRewarded=true;saveCurrentAccount();
        return;
      }
    }
    /* personal code: pays the code's owner +100 gems ONCE for this friend, recorded
       as a rewarded entry in the owner's invite list — so it counts toward the
       owner's 5-invite limit and shows in their invite history. */
    if(pr.pcode&&pr.pcode===code){
      if(!Array.isArray(pr.invites))pr.invites=[];
      if(pr.invites.some(x=>x&&x.personal&&x.email===myEmail)){S.invRewarded=true;saveCurrentAccount();return;}
      if(pr.invites.length>=5){S.invRewarded=true;saveCurrentAccount();return;}
      pr.invites.push({email:myEmail,code:code,rewarded:true,personal:true});
      pr.gems=(pr.gems||0)+100;
      S.invRewarded=true;saveCurrentAccount();
      return;
    }
  }
}
(function wireInvites(){
  const add=document.getElementById("invAddBtn"),form=document.getElementById("invForm");
  if(add&&form)add.onclick=()=>{const show=form.style.display!=="block";form.style.display=show?"block":"none";if(show){const e=document.getElementById("invEmail");if(e)e.focus();}};
  const gen=document.getElementById("invGenBtn");
  if(gen)gen.onclick=()=>{
    const emEl=document.getElementById("invEmail"),msg=document.getElementById("invMsg");
    const say=t=>{if(msg)msg.textContent=t;};
    const email=((emEl&&emEl.value)||"").trim().toLowerCase();
    if(!emailOk(email))return say(T("اكتب إيميلًا صحيحًا لصديقك.","Enter a valid email for your friend."));
    if(SESSION.email&&email===SESSION.email)return say(T("ده إيميلك أنت — ادعُ صديقًا آخر.","That is your own email — invite a friend instead."));
    if(!Array.isArray(S.invites))S.invites=[];
    if(S.invites.length>=5)return say(T("وصلت للحد الأقصى: 5 دعوات لكل حساب.","You have reached the limit: 5 invites per account."));
    if(S.invites.some(x=>x.email===email))return say(T("الإيميل ده اتبعت له دعوة قبل كده.","This email has already been invited."));
    const code=newInviteCode();
    S.invites.push({email:email,code:code,rewarded:false});
    S.invitesUsed=S.invites.length;
    saveCurrentAccount();
    const res=document.getElementById("invResult");
    if(res){res.style.display="block";
      const lo=document.getElementById("invLinkOut");if(lo)lo.value=inviteLink(code);
      const co=document.getElementById("invCodeOut");if(co)co.value=code;
      const nt=document.getElementById("invResultNote");if(nt)nt.textContent=T("ابعت الرابط أو الكود لصديقك — لما يسجّل بيه ويخلّص أول تجربة، هيوصلك +100 💠.","Send the link or the code to your friend — when they register with it and finish their first experiment, you receive +100 💠.");
    }
    say("");renderInvites();
  };
  const copyTextNow=(t,el)=>{
    const legacy=()=>{try{
      if(el&&"value" in el){el.focus();el.select();return document.execCommand("copy");}
      const ta=document.createElement("textarea");ta.value=t;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand("copy");}catch(e){}ta.remove();return ok;
    }catch(e){return false;}};
    if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t).then(()=>true,()=>legacy());
    return Promise.resolve(legacy());
  };
  const wireCopy=(id,srcId)=>{
    const b=document.getElementById(id);if(!b)return;
    b.onclick=()=>{const el=document.getElementById(srcId);const t=el?("value" in el?el.value:el.textContent):"";
      const done=ok=>{b.textContent=ok?T("اتنسخ ✓","Copied ✓"):T("حدّد النص وانسخه يدويًا","Select the text and copy it manually");setTimeout(()=>{b.textContent=T("نسخ","Copy");},1900);};
      copyTextNow(t,el).then(done);};
  };
  wireCopy("invCopyLink","invLinkOut");
  wireCopy("invCopyCode","invCodeOut");
  /* personal code card: copy link / copy code / share */
  wireCopy("myCopyLink","myLinkOut");
  const mcBtn=document.getElementById("myCopyCode");
  if(mcBtn)mcBtn.onclick=()=>{
    const c=ensurePersonalCode();if(!c)return;
    const done=ok=>{mcBtn.textContent=ok?T("اتنسخ ✓","Copied ✓"):T("انسخ الكود يدويًا من فوق","Copy the code manually above");setTimeout(()=>{mcBtn.textContent=T("نسخ الكود","Copy code");},1900);};
    copyTextNow(c,null).then(done);
  };
  const shBtn=document.getElementById("myShare");
  if(shBtn)shBtn.onclick=()=>{
    const c=ensurePersonalCode();if(!c)return;
    const link=inviteLink(c);
    const text=T("انضم ليّ في أوربيتا — سجّل بكود الدعوة الخاص بي: ","Join me in the Orbita — register with my personal invite code: ")+c;
    if(navigator.share){navigator.share({title:T("أوربيتا","Orbita"),text:text,url:link}).catch(()=>{});}
    else{
      copyTextNow(link,null).then(ok=>{if(ok){shBtn.textContent=T("اتنسخ الرابط ✓","Link copied ✓");setTimeout(()=>{shBtn.textContent=T("مشاركة الدعوة","Share invite");},1600);}});
    }
  };
  // an invite link (?ref=CODE) pre-fills the registration form's invite field
  try{
    const qs=new URLSearchParams(location.search);let ref=qs.get("ref")||qs.get("invite");
    if(!ref&&location.hash){const hq=new URLSearchParams(String(location.hash).replace(/^#\??/,""));ref=hq.get("ref")||hq.get("invite");}
    if(ref){const el=document.getElementById("rgInvite");if(el)el.value=String(ref).trim().toUpperCase().slice(0,12);}
  }catch(e){}
})();

/* ================= PROGRESS CURVE SCREEN ================= */
const SKILL_DEFS=[
 {ar:"التقدير والقياس",en:"Estimation & Measurement",exps:[1,21,22,23,24,25,31,32,40,45,46,47,48,50]},
 {ar:"الحرارة وخواص المادة",en:"Heat & Properties of Matter",exps:[2,3,4,5,6,7,8,9,10]},
 {ar:"الكهربية والمغناطيسية",en:"Electricity & Magnetism",exps:[11,12,13,14,15,16,17,18,19,20,49]},
 {ar:"الإلكترونيات والمنطق",en:"Electronics & Logic",exps:[26,27,28,29,30,38,39]},
 {ar:"الفيزياء الذرية والنووية",en:"Atomic & Nuclear Physics",exps:[33,34,35,36,37,41,42,43,44]},
 {ar:"موضوعات متقدمة",en:"Advanced Topics",exps:[51,52,53,54,55,56,57,58,59,60]}];
/* ================= PROGRESS MEASUREMENT — a studied system, not raw averages =================
   Every number on this screen is derived from the player's real attempt
   history (S.hist: one {n, sc} entry per completed attempt, in play order):
   (1) the accuracy curve plots the CUMULATIVE mean with a MOVING-AVERAGE
       overlay (window 5) so recent form is visible separately from the
       all-time trend;
   (2) per-skill MASTERY is an exponentially-weighted score — each attempt's
       weight decays by 0.8 per step back in time (recent attempts count
       most) and is multiplied by a difficulty factor (1 + 0.5 × level), so
       a strong score in an Advanced experiment counts more than the same
       score in an Easy one. A confidence label from the attempt count
       accompanies every mastery figure, and below 4 attempts NO mastery
       verdict is shown at all — only the honest "too early to judge";
   (3) per-skill BEFORE/AFTER delta compares the mean of the earliest half
       of that skill's attempts with the most recent half (needs ≥4);
   (4) the LEARNING PROGRESS INDEX (0–100) is a declared blend, printed on screen:
       50% recent-weighted accuracy + 30% experiment coverage + 20%
       regularity (distinct active days in the last 28, target 8). It is
       only computed once there are ≥5 attempts — before that the screen
       says so instead of inventing a number. */
function renderProgress(){
  const chart=document.getElementById("progChart");if(!chart)return;
  const hist=(Array.isArray(S.hist)?S.hist:[]).filter(h=>h&&typeof h.sc==="number");
  const delta=document.getElementById("progDelta");
  const idxBox=document.getElementById("progIndex");
  const lvlOf=n=>{const e=(typeof CATALOG!=="undefined")?CATALOG.find(x=>x.n===n):null;return e?e.lvl:0;};
  const ewMastery=hs=>{ /* exponential decay 0.8/step × difficulty weight */
    let sw=0,sv=0;const m=hs.length;
    hs.forEach((h,i)=>{const w=Math.pow(.8,m-1-i)*(1+.5*lvlOf(h.n));sw+=w;sv+=w*h.sc;});
    return sw?sv/sw:0;};
  const confOf=c=>c>=8?{t:T("ثقة عالية","High confidence"),c:"l0"}:c>=4?{t:T("ثقة متوسطة","Medium confidence"),c:"l1"}:c>=1?{t:T("بيانات قليلة — لسه بدري على الحكم","Too little data — too early to judge"),c:"l2"}:{t:T("لا محاولات بعد","No attempts yet"),c:"l2"};
  /* ---------- (4) Learning Progress Index ---------- */
  if(idxBox){
    if(hist.length<5){
      idxBox.innerHTML=`<p class="small" style="margin:0">${T("بيانات غير كافية بعد: مؤشر تقدّم التعلّم بيتحسب بعد ٥ محاولات على الأقل — عندك ","Not enough data yet: the Learning Progress Index needs at least 5 attempts, and you have ")}<b>${AR(hist.length)}</b>${T(" لحد دلوقتي. كمّل اللعب وارجع."," so far. Run a few more experiments and check back.")}</p>`;
    }else{
      const accC=Math.min(100,Math.max(0,Math.round(ewMastery(hist))));
      const vis=(typeof visibleExps==="function")?visibleExps():CATALOG;
      const doneInVis=vis.filter(e=>S.done&&S.done.has(e.n)).length;
      const covC=vis.length?Math.round(doneInVis/vis.length*100):0;
      const now=localDayNum();let actDays=0;
      if(S.days&&S.days.forEach)S.days.forEach(d=>{if(typeof d==="number"&&d>now-28&&d<=now)actDays++;});
      const regC=Math.min(100,Math.round(actDays/8*100));
      const index=Math.min(100,Math.max(0,Math.round(.5*accC+.3*covC+.2*regC)));
      const comp=(lbl,val,w)=>`<div class="skillrow"><div class="row between"><span>${lbl} <span class="small">(${T("وزنه ","weight ")}${AR(w)}٪)</span></span><b>${AR(val)}٪</b></div><div class="pbar"><i style="width:${val}%"></i></div></div>`;
      idxBox.innerHTML=`<div class="row" style="align-items:center;gap:14px"><div class="ringbox"><svg width="86" height="86" viewBox="0 0 104 104"><circle cx="52" cy="52" r="44" fill="none" stroke="var(--surface2)" stroke-width="10"/><circle cx="52" cy="52" r="44" fill="none" stroke="var(--teal)" stroke-width="10" stroke-linecap="round" stroke-dasharray="276.5" stroke-dashoffset="${(276.5*(1-index/100)).toFixed(1)}"/></svg><div class="ringnum"><b>${AR(index)}</b><span>${T("من ١٠٠","of 100")}</span></div></div>
      <div class="grow">${comp(T("الدقة المرجّحة زمنيًا (أحدث محاولاتك تزن أكتر)","Time-weighted accuracy (your latest attempts weigh more)"),accC,50)}
      ${comp(T("تغطية التجارب (أنجزت ","Experiment coverage (you completed ")+AR(doneInVis)+T(" من "," of ")+AR(vis.length)+")",covC,30)}
      ${comp(T("الانتظام (أيام نشطة في آخر ٢٨ يوم — الهدف ٨)","Regularity (active days in the last 28 days, target 8)"),regC,20)}</div></div>
      <p class="small" style="margin:8px 0 0">${T("المؤشر = ٥٠٪ دقة + ٣٠٪ تغطية + ٢٠٪ انتظام — كل مكوّن محسوب من سجل محاولاتك الحقيقي، ومفيش رقم بيظهر قبل ما تكون وراه بيانات كافية.","Index = 50% accuracy + 30% coverage + 20% regularity — every component is computed from your real attempt history, and no number appears before enough data backs it.")}</p>`;
    }
  }
  /* ---------- (1) cumulative curve + moving-average overlay ---------- */
  if(!hist.length){
    chart.innerHTML=`<div class="prog-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 15l4-5 3.5 3L19 7"/><circle cx="19" cy="7" r="1.4" fill="currentColor" stroke="none"/></svg><p>${T("لسه مفيش محاولات مسجلة — العب أول تجربة وارجع شوف منحنى تقدمك وهو بيتبني محاولة بعد محاولة.","No attempts recorded yet. Run your first experiment, then come back and watch your progress curve grow, attempt by attempt.")}</p></div>`;
    if(delta)delta.textContent="";
  }else{
    const W=620,H=196,PL=36,PR=12,PT=14,PB=24;
    const runAvg=[];{let s=0;hist.forEach((h,i)=>{s+=h.sc;runAvg.push(s/(i+1));});}
    const WIN=5, movAvg=hist.map((h,i)=>{const a=Math.max(0,i-WIN+1);const sl=hist.slice(a,i+1);return sl.reduce((x,y)=>x+y.sc,0)/sl.length;});
    const X=i=>PL+(W-PL-PR)*(hist.length===1?0.5:i/(hist.length-1));
    const Y=v=>PT+(H-PT-PB)*(1-v/100);
    let grid="";
    [0,25,50,75,100].forEach(v=>{grid+=`<line x1="${PL}" y1="${Y(v)}" x2="${W-PR}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${PL-6}" y="${Y(v)+4}" text-anchor="end" font-size="10" fill="var(--muted)">${AR(v)}</text>`;});
    const pts=runAvg.map((v,i)=>X(i).toFixed(1)+","+Y(v).toFixed(1)).join(" ");
    const mpts=movAvg.map((v,i)=>X(i).toFixed(1)+","+Y(v).toFixed(1)).join(" ");
    const dots=hist.map((h,i)=>`<circle cx="${X(i).toFixed(1)}" cy="${Y(h.sc).toFixed(1)}" r="3" fill="var(--amber)"/>`).join("");
    chart.innerHTML=`<svg class="progchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("منحنى تقدم دقة القياس","Measurement accuracy progress curve")}">${grid}<polyline points="${pts}" fill="none" stroke="var(--teal)" stroke-width="2.5"/><polyline points="${mpts}" fill="none" stroke="var(--amber)" stroke-width="2" stroke-dasharray="7 5"/>${dots}<text x="${X(0)}" y="${H-5}" text-anchor="middle" font-size="11" fill="var(--muted)">${T("قبل — أول محاولاتك","Before — your first attempts")}</text><text x="${X(hist.length-1)}" y="${H-5}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--teal)">${T("الآن","Now")}</text></svg><p class="small">${T("النقاط البرتقالية = نتيجة كل محاولة، والخط الأخضر المتصل = متوسطك التراكمي منذ البداية، والخط البرتقالي المتقطع = متوسطك المتحرك لآخر ٥ محاولات — مستواك الحالي فعلًا.","Orange dots = each attempt's score; the solid teal line = your cumulative average since the start; the dashed orange line = your moving average over your last 5 attempts, which shows your current form.")}</p>`;
    if(delta){
      const k=Math.min(3,hist.length);
      const first=hist.slice(0,k).reduce((a,h)=>a+h.sc,0)/k;
      const last=hist.slice(-k).reduce((a,h)=>a+h.sc,0)/k;
      const d=Math.round(last-first);
      delta.innerHTML=T("متوسط أول محاولاتك: ","Average of your first attempts: ")+"<b>"+AR(Math.round(first))+"٪</b>"+T(" ← متوسط آخر محاولاتك: "," → average of your latest attempts: ")+"<b>"+AR(Math.round(last))+"٪</b>"+(hist.length>1?T(" — التطور: "," — change: ")+"<b>"+(d>=0?"+":"")+AR(d)+"٪</b>":"");
    }
  }
  /* ---------- (2)+(3) per-skill mastery + before/after delta ---------- */
  const sk=document.getElementById("progSkills");
  if(sk){
    sk.innerHTML=SKILL_DEFS.map(sd=>{
      const hs=hist.filter(h=>sd.exps.indexOf(h.n)>=0);
      const cf=confOf(hs.length);
      if(hs.length<4){
        return `<div class="skillrow"><div class="row between"><b>${LANG==="en"?sd.en:sd.ar}</b><span class="chip ${cf.c}">${cf.t}${hs.length?" · "+AR(hs.length)+T(" محاولة"," attempts"):""}</span></div><div class="pbar"><i style="width:0%"></i></div><p class="small" style="margin:4px 0 0">${T("بيانات غير كافية بعد لحكم على الإتقان — العب ٤ محاولات على الأقل في المهارة دي وهيظهر مستواك وفرق قبل/بعد.","Not enough data to judge mastery yet. Play at least 4 attempts in this skill and your level and before-and-after change will appear here.")}</p></div>`;
      }
      const mastery=Math.round(ewMastery(hs));
      const half=Math.floor(hs.length/2);
      const bAvg=hs.slice(0,half).reduce((a,h)=>a+h.sc,0)/half;
      const aAvg=hs.slice(half).reduce((a,h)=>a+h.sc,0)/(hs.length-half);
      const dd=Math.round(aAvg-bAvg);
      return `<div class="skillrow"><div class="row between"><b>${LANG==="en"?sd.en:sd.ar}</b><span class="small"><b>${AR(mastery)}٪</b> ${T("إتقان مرجّح","weighted mastery")} · ${AR(hs.length)}${T(" محاولة"," attempts")}</span></div><div class="pbar"><i style="width:${mastery}%"></i></div><div class="row between" style="margin-top:4px"><span class="chip ${cf.c}">${cf.t}</span><span class="small">${T("قبل: ","Before: ")}<b>${AR(Math.round(bAvg))}٪</b>${T(" ← بعد: "," → after: ")}<b>${AR(Math.round(aAvg))}٪</b> · ${T("الفرق: ","delta: ")}<b>${dd>=0?"+":""}${AR(dd)}٪</b></span></div></div>`;
    }).join("");
  }
}

/* ================= I18N ADDITIONS + LATE HOOKS ================= */
Object.assign(I18N,{
 "quick_prog":["منحنى التقدم<br><span class=\"small\">تقدّمك قبل وبعد</span>","Progress Curve<br><span class=\"small\">Your progress, before & after</span>"],
 "rank_prog_btn":["منحنى التقدم: شاهد كيف تطوّر تقدّمك","Progress Curve: see how far your learning has come"],
 "prog_h":["منحنى التقدم","Progress Curve"],
 "prog_idx_h":["مؤشر تقدّم التعلّم: رقم واحد واضح المكونات","Learning Progress Index: one number, every part of it explained"],
 "prog_sub":["قياس مدروس لتقدّم تعلّمك من سجل محاولاتك الحقيقي: مؤشر تقدّم تعلّم بمكونات معلنة، ومنحنى تراكمي بمتوسط متحرك، وإتقان كل مهارة مرجّح بالأحدث وبصعوبة المستوى، ومفيش حكم بيظهر قبل ما تكون وراه بيانات كافية.","See how your learning has grown, measured from your real attempts: a Learning Progress Index with every component explained, a cumulative accuracy curve with a moving average, and a mastery score for each skill that weighs your most recent attempts and each level's difficulty. Nothing here is rated until enough of your attempts back it up."],
 "prog_curve_h":["دقة القياس عبر محاولاتك","Measurement accuracy across your attempts"],
 "prog_skills_h":["تقدمك في كل مهارة","Your progress in each skill"],
 "prog_play_btn":["نفّذ تجربة وارفع منحنى تقدّمك","Run an experiment and raise your curve"],
 "auth_invite_lbl":["كود الدعوة (اختياري)","Invite code (optional)"],
 "inv_email_lbl":["إيميل صديقك","Your friend's email"],
 "inv_gen_btn":["اعمل رابط الدعوة","Create the invite link"],
 "inv_link_lbl":["رابط الدعوة","Invite link"],
 "inv_code_lbl":["أو كود الدعوة","Or the invite code"],
 "inv_copy":["نسخ","Copy"],
 "inv_my_h":["كود الدعوة الخاص بك: ثابت لحسابك دائمًا","Your personal invite code: permanent for your account"],
 "inv_my_d":["أي صديق يسجّل بكودك الشخصي أو من رابطك ويكمل أول تجربة له يضيف لك 100 💠. وتُحتسب الدعوة ضمن حد الدعوات الخمس لحسابك.","Any friend who registers with your personal code or link and completes their first experiment adds 100 💠 to you, and the invite counts toward your account's 5-invite limit."],
 "inv_copy_code":["نسخ الكود","Copy code"],
 "inv_share":["مشاركة الدعوة","Share invite"],
 "set_inv_d":["اضغط + واكتب إيميل صديقك — هيتولد له رابط دعوة وكود خاص بحسابك. لما يسجّل بالكود ويخلّص أول تجربة، هيوصلك 100 💠. الحد الأقصى 5 دعوات لكل حساب.","Tap + and enter your friend's email — an invite link and a code tied to your account are generated. When they register with the code and complete their first experiment, you receive 100 💠. Maximum 5 invites per account."],
 "bot_initial":["ب","B"],
 "rank_how3":["إعادة نفس التجربة: <b>5 XP</b> أساسية + <b>مكافأة تحسين</b> لو كسرت رقمك الشخصي الأفضل فيها (فرق الـXP المستحق عن أفضل نتيجة سابقة). العب وجرّب بحرية.","Replaying the same experiment: <b>5 XP</b> base + an <b>improvement bonus</b> if you beat your personal best in it (the difference in entitled completion XP over your previous best). Play and retry freely."]
});
if(typeof CUE_EN!=="undefined"&&CUE_EN)CUE_EN[59]="The Large Hadron Collider: a giant ring of magnets deep underground bends protons travelling at nearly light speed. What is the radius of the ring itself, in metres? Think of its famous circumference (about 27 km) and divide by 2π.";
if(typeof applyLang==="function")applyLang(LANG);
const _ssLate=showScreen;
showScreen=function(id){_ssLate(id);if(id==="scr-invites")renderInvites();if(id==="scr-progress")renderProgress();
  // Arriving at the login screen always lands on the Sign-in pane: a previous
  // visit's leftover pane (e.g. the email-verification step of a finished
  // registration, with its old code still typed) must never greet the user.
  if(id==="scr-login"&&typeof authTab==="function"){authTab("in");
    const vc=document.getElementById("vfCode");if(vc)vc.value="";
    ["siMsg","rgMsg","vfMsg","rcMsg","owMsg"].forEach(m=>{const e=document.getElementById(m);if(e){e.textContent="";e.classList.remove("show");}});}};
