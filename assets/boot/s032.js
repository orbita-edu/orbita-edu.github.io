
"use strict";
/* ============ Accounts, owner admin & guest session ============ */
/* OWNER_ADMIN: the single central definition of the platform owner's admin account.
   The same email is the one to seed as admin on the server at the official launch. */
const OWNER_ADMIN={email:"mmednader@gmail.com",role:"owner",name:"Mohamed Nader",nameEn:"Mohamed Nader"};
/* The owner's previous platform address stays accepted as a sign-in ALIAS for the
   same owner account (it has no real mailbox; the canonical address above is the
   owner's real email, where recovery codes actually arrive). */
const OWNER_ALIAS="admin@intuitionlab.app";
function isOwnerEmail(e){return !!e&&(e.toLowerCase()===OWNER_ADMIN.email||e.toLowerCase()===OWNER_ALIAS);}
Object.assign(I18N,{
auth_name:["أوربيتا","Orbita"],
auth_tag:["مختبر فيزياء وكورسات","Physics lab & courses"],
auth_welcome:["مرحبًا بك في أوربيتا","Welcome to Orbita"],
auth_or:["أو","or"],
auth_tab_in:["تسجيل الدخول","Sign in"],
auth_tab_new:["إنشاء حساب جديد","Create new account"],
auth_email:["البريد الإلكتروني","Email"],
auth_pass:["كلمة السر","Password"],
auth_btn_in:["تسجيل الدخول","Sign in"],
auth_forgot:["نسيت كلمة السر؟","Forgot your password?"],
auth_rec_h:["استرجاع كلمة السر","Password recovery"],
auth_rec_d:["اكتب الإيميل المسجّل بحسابك، وبعده عيّن كلمة سر جديدة.","Enter your registered email, then choose a new password."],
auth_newpass:["كلمة السر الجديدة","New password"],
auth_rec_btn:["تعيين كلمة السر الجديدة","Set new password"],
auth_back_in:["→ العودة لتسجيل الدخول","← Back to sign in"],
auth_fullname:["الاسم الكامل","Full name"],
auth_fullname_ph:["مثال: محمد نادر","e.g. Mohamed Nader"],
auth_phone:["رقم التليفون","Phone number"],
auth_dob:["تاريخ الميلاد","Date of birth"],
auth_pass2:["تأكيد كلمة السر","Confirm password"],
auth_btn_new:["إنشاء الحساب","Create account"],
auth_guest:["الدخول كزائر (٥ دقائق)","Continue as guest (5 minutes)"],
auth_guest_d:["الزائر يطّلع على المنصة ٥ دقائق فقط، من غير حفظ للتقدم.","Guests preview the platform for 5 minutes only, with no progress saved."],
auth_owner_h:["حساب المالك","Owner account"],
auth_owner_d:["هذا هو حساب مالك أوربيتا. عيّن كلمة سر المالك الخاصة بك الآن، وستدخل بها من أي وقت.","This is the Orbita owner account. Set your owner password now, and you will sign in with it any time."],
auth_owner_pass:["كلمة سر المالك","Owner password"],
auth_owner_btn:["تعيين كلمة السر والدخول","Set password and enter"],
auth_vf_h:["تأكيد البريد الإلكتروني","Verify your email"],
auth_vf_d:["أدخل كود التحقق المكوّن من ٦ أرقام الذي وصلك على بريدك الإلكتروني لإتمام إنشاء حسابك.","Enter the 6-digit verification code sent to your email to finish creating your account."],
auth_vf_your:["كود التحقق:","Your code:"],
auth_vf_lbl:["كود التحقق","Verification code"],
auth_vf_btn:["تأكيد وإنشاء الحساب","Verify and create account"],
auth_vf_resend:["إعادة إرسال الكود","Resend code"],
auth_vf_back:["تعديل بيانات التسجيل","Edit registration details"],
auth_pw_rule:["كلمة السر: ٨ أحرف على الأقل، وفيها حرف كبير وحرف صغير ورقم ورمز.","Password: at least 8 characters, including an uppercase letter, a lowercase letter, a digit and a symbol."],
auth_pw_req_len:["٨ أحرف على الأقل","At least 8 characters"],
auth_pw_req_up:["حرف كبير واحد على الأقل (A–Z)","At least one uppercase letter (A–Z)"],
auth_pw_req_lo:["حرف صغير واحد على الأقل (a–z)","At least one lowercase letter (a–z)"],
auth_pw_req_dg:["رقم واحد على الأقل (0–9)","At least one digit (0–9)"],
auth_pw_req_sy:["رمز واحد على الأقل (! @ # …)","At least one symbol (! @ # …)"]
});
const ACCOUNTS={};
let PENDING_REG=null;
let SESSION={mode:"none",email:null,guestLeft:0,guestTimer:null,expired:false};
function freshProgress(){return {xp:0,xpLog:[],best:{},theoryRead:{},theoryXP:{},quiz:{},gems:0,invitesUsed:0,invites:[],invitedBy:null,pcode:null,invRewarded:false,hist:[],daily:{date:null,done:false},dailyExtra:{day:-1,used:0},dailyBest:null,reports:{},streak:{last:null,count:0},dailyDay:-1,days:[],streakAwardedFor:0,tierPaid:[],dailyHist:[],expXp:{},lastExp:null,bookPass:{},bookBench:{},bookUnlocks:{},bookCustom:{}};}
/* S.theoryRead MUST stay a real Set at runtime: enterLab() and the progress-ring
   wrapper call .has()/.add() on it. Stored progress is JSON, where a Set serializes
   to {} — so every load rehydrates whatever shape was stored (Set / array of ids /
   {id:true} map) back into a Set, and every save writes it as an {id:true} map.
   (This mismatch was the silent lab-entry killer: after any sign-in/guest entry,
   loadProgress replaced the Set with a plain object and the lab button threw
   "S.theoryRead.has is not a function" before the lab screen could ever show.) */
function theoryReadSet(v){const s=new Set();if(!v)return s;if(typeof v.has==="function"&&typeof v.forEach==="function"){v.forEach(x=>s.add(+x||x));return s;}if(Array.isArray(v)){v.forEach(x=>s.add(+x||x));return s;}if(typeof v==="object"){Object.keys(v).forEach(k=>{if(v[k])s.add(+k||k);});}return s;}
function sanitizeBookBench(v){const out={};if(!v||typeof v!=="object"||Array.isArray(v))return out;
  Object.entries(v).slice(0,280).forEach(([k,e])=>{if(!/^scr-(serway|hecht|cengel|floyd|arduino):\d{1,2}:\d{1,2}$/.test(k)||!e||typeof e!=="object")return;
   const rows=(Array.isArray(e.rows)?e.rows:[]).filter(r=>Array.isArray(r)&&isFinite(+r[0])&&isFinite(+r[1])).slice(0,8).map(r=>[+r[0],+r[1]]);
   const best=(typeof e.best==="number"&&isFinite(e.best))?Math.max(0,Math.min(100,Math.round(e.best))):null;
   if(!rows.length&&best===null)return;
   out[k]={v:[0,1,2].indexOf(+e.v)>=0?+e.v:0,rows:rows,best:best,done:!!e.done&&best!==null,t:+e.t||0,
     att:Math.max(0,Math.min(999,parseInt(e.att,10)||0)),
     last:(typeof e.last==="number"&&isFinite(e.last))?Math.max(0,Math.min(100,Math.round(e.last))):null};});
  /* predict-before-you-measure checks ride inside the bench state;
     keep them through every save/load instead of dropping them */
  if(v._checks&&typeof v._checks==="object"&&!Array.isArray(v._checks)){
    const ck={};Object.entries(v._checks).slice(0,280).forEach(([k,val])=>{
      if(/^scr-(serway|hecht|cengel|floyd|arduino):\d{1,2}:\d{1,2}$/.test(k)&&val===true)ck[k]=true;});
    if(Object.keys(ck).length)out._checks=ck;}
  return out;}
function sanitizeBookQuiz(v){const out={};if(!v||typeof v!=="object"||Array.isArray(v))return out;
  Object.entries(v).slice(0,80).forEach(([k,e])=>{if(!/^(sw|hc|cg|fl|ar)\d{1,2}$/.test(k)||!e||typeof e!=="object")return;
   const total=Math.max(1,Math.min(20,parseInt(e.total,10)||2));
   const score=Math.max(0,Math.min(total,parseInt(e.score,10)||0));
   const bestTotal=Math.max(1,Math.min(20,parseInt(e.bestTotal,10)||total));
   const best=Math.max(0,Math.min(bestTotal,parseInt(e.best,10)||score));
   out[k]={score:score,total:total,best:best,bestTotal:bestTotal,passed:!!e.passed,t:+e.t||0};});
  return out;}
function loadProgress(p){p=p||{};S.xp=p.xp||0;S.xpLog=Array.isArray(p.xpLog)?p.xpLog.filter(e=>e&&typeof e.amt==="number").map(e=>({t:+e.t||0,amt:e.amt,why:e.why||"lab"})):[];
  if(S.xp>0&&!S.xpLog.length)S.xpLog=[{t:0,amt:S.xp,why:"balance"}]; /* pre-ledger balance: counts in the all-time total only */S.best=p.best||{};S.theoryRead=theoryReadSet(p.theoryRead);S.theoryXP=p.theoryXP||{};S.quiz=p.quiz||{};S.gems=p.gems||0;S.invitesUsed=p.invitesUsed||0;S.daily=p.daily||{date:null,done:false};S.streak=(p.streak&&typeof p.streak==="object")?{last:(typeof p.streak.last==="number"?p.streak.last:null),count:(+p.streak.count||0)}:{last:null,count:0};S.invites=Array.isArray(p.invites)?p.invites:[];S.invitedBy=p.invitedBy||null;S.pcode=p.pcode||null;S.invRewarded=!!p.invRewarded;S.hist=Array.isArray(p.hist)?p.hist.filter(h=>h&&typeof h.sc==="number"):[];S.done=new Set(Array.isArray(p.done)?p.done.map(n=>+n):[]);S.reports=(p.reports&&typeof p.reports==="object"&&!Array.isArray(p.reports))?p.reports:{};S.attempts=p.attempts||0;S.accSum=p.accSum||0;/* lastExp is part of the loaded state, never a leftover: a fresh progress
   (every guest entry, every guest expiry, sign-out, progress reset) carries
   lastExp:null, so the Home «كمّل من حيث وقفت» card can never resurrect an
   earlier session's last-viewed experiment — while a registered account's
   saved progress still restores its own lastExp exactly as before */
S.lastExp=p.lastExp?p.lastExp:null;S.bookPass=(p.bookPass&&typeof p.bookPass==="object"&&!Array.isArray(p.bookPass))?Object.fromEntries(Object.entries(p.bookPass).filter(([k,v])=>v===true)):{};try{window.__ORB_BOOK_PASS=S.bookPass;}catch(e){}S.bookBench=sanitizeBookBench(p.bookBench);try{window.__ORB_BOOK_BENCH_STATE=S.bookBench;}catch(e){}S.bookUnlocks=(p.bookUnlocks&&typeof p.bookUnlocks==="object"&&!Array.isArray(p.bookUnlocks))?Object.fromEntries(Object.entries(p.bookUnlocks).filter(([k,v])=>v===true&&["serway","floyd","arduino","hecht","cengel"].includes(k))):{};S.bookCustom=(p.bookCustom&&typeof p.bookCustom==="object"&&!Array.isArray(p.bookCustom))?p.bookCustom:{};S.bookQuiz=sanitizeBookQuiz(p.bookQuiz);try{window.__ORB_BOOK_QUIZ=S.bookQuiz;}catch(e){}S.dailyDay=(typeof p.dailyDay==="number")?p.dailyDay:((p.daily&&p.daily.done&&p.daily.day===localDayNum())?localDayNum():-1);S.dailyExtra=(p.dailyExtra&&typeof p.dailyExtra==="object")?{day:(typeof p.dailyExtra.day==="number"?p.dailyExtra.day:-1),used:(+p.dailyExtra.used||0)}:{day:-1,used:0};S.dailyBest=(p.dailyBest&&typeof p.dailyBest.day==="number")?{day:p.dailyBest.day,acc:(+p.dailyBest.acc||0)}:null;S.days=new Set(Array.isArray(p.days)?p.days.map(Number):[]);S.days.add(todayNum());S.streakAwardedFor=p.streakAwardedFor||0;{const _tp=new Set(Array.isArray(p.tierPaid)?p.tierPaid:[]);if(S.tierPaid instanceof Set)S.tierPaid.forEach(k=>_tp.add(k));S.tierPaid=_tp;}S.dailyHist=Array.isArray(p.dailyHist)?p.dailyHist.filter(e=>e&&typeof e.d==="number"&&e.e):[];
  /* tier catch-up at hydration: XP restored from any source may already
     cross tiers — pay each unpaid tier exactly once (deferred a tick so
     the rest of this load settles first) */
  setTimeout(()=>{try{checkTierUps();}catch(e){}},0);if(typeof expXpMap==="object"&&expXpMap){for(const k in expXpMap)delete expXpMap[k];if(p.expXp)for(const k in p.expXp)expXpMap[k]=Math.min(100,p.expXp[k]||0);}}
function snapProgress(){const tr={};theoryReadSet(S.theoryRead).forEach(n=>{tr[n]=true;});return JSON.parse(JSON.stringify({xp:S.xp,xpLog:Array.isArray(S.xpLog)?S.xpLog:[],best:S.best,done:Array.from(S.done||[]),attempts:S.attempts||0,accSum:S.accSum||0,lastExp:S.lastExp,theoryRead:tr,theoryXP:S.theoryXP,quiz:S.quiz,gems:S.gems,invitesUsed:(Array.isArray(S.invites)?S.invites.length:(S.invitesUsed||0)),invites:Array.isArray(S.invites)?S.invites:[],invitedBy:S.invitedBy||null,pcode:S.pcode||null,invRewarded:!!S.invRewarded,hist:Array.isArray(S.hist)?S.hist:[],reports:(S.reports&&typeof S.reports==="object")?S.reports:{},daily:(S.dailyDay===localDayNum()?{day:localDayNum(),done:true}:(S.daily||{date:null,done:false})),streak:S.streak,dailyDay:(typeof S.dailyDay==="number"?S.dailyDay:-1),dailyExtra:(S.dailyExtra||{day:-1,used:0}),dailyBest:(S.dailyBest||null),days:Array.from(S.days||[]),streakAwardedFor:S.streakAwardedFor||0,tierPaid:(S.tierPaid instanceof Set)?Array.from(S.tierPaid):(Array.isArray(S.tierPaid)?S.tierPaid:[]),dailyHist:Array.isArray(S.dailyHist)?S.dailyHist:[],expXp:(typeof expXpMap==="object"&&expXpMap)?Object.assign({},expXpMap):{},bookPass:(S.bookPass&&typeof S.bookPass==="object")?Object.assign({},S.bookPass):{},bookBench:sanitizeBookBench(S.bookBench),bookUnlocks:(S.bookUnlocks&&typeof S.bookUnlocks==="object")?Object.assign({},S.bookUnlocks):{},bookCustom:(S.bookCustom&&typeof S.bookCustom==="object")?S.bookCustom:{},bookQuiz:(typeof sanitizeBookQuiz==="function"?sanitizeBookQuiz(S.bookQuiz):{})}));}
function saveCurrentAccount(){if((SESSION.mode==="user"||SESSION.mode==="owner")&&SESSION.email&&ACCOUNTS[SESSION.email])ACCOUNTS[SESSION.email].progress=snapProgress();}
function authMsg(id,txt,ok){const el=document.getElementById(id);if(!el)return;if(!txt){el.textContent="";el.classList.remove("show");return;}el.textContent=txt;el.className=(ok?"authok":"autherr")+" show";}
function emailOk(e){return typeof e==="string"&&e.length<=254&&!/^\.|\.\.|\.@|@\.|\.$/.test(e)&&/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(e);}
/* name fields (signup name, profile name, nickname): a real name is LETTERS —
   empty/whitespace-only, digits-only or symbols-only strings are rejected, and
   the length cap is enforced here in code, not only by the input attribute. */
function nameOk(n,min){if(typeof n!=="string")return false;const s=n.trim();if(s.length<(min||2)||s.length>60)return false;return /[\p{L}]/u.test(s);}
/* ===== signup validation hardening =====
   Phone: an Egyptian MOBILE only — the international form +20 followed by 10
   digits starting 1(0|1|2|5), or the local 11-digit form 01(0|1|2|5)xxxxxxxx,
   which is normalized to the +20 form before saving. Anything else (wrong
   length/prefix, landline, foreign number, letters) returns null = rejected.
   Password policy: applied ONLY where a password is SET (create account,
   owner first-time setup, password recovery) — NEVER on the sign-in form, so
   no existing account can ever be locked out by the new rules.
   Date of birth: a real past date whose age (against today) is 10–100 years. */
function egPhoneNorm(raw){
  if(typeof raw!=="string")return null;
  const s=raw.replace(/[\s()-]/g,"");
  if(/^\+201[0125]\d{8}$/.test(s))return s;
  if(/^01[0125]\d{8}$/.test(s))return "+20"+s.slice(1);
  return null;
}
function pwPolicy(pw){
  const s=typeof pw==="string"?pw:"";
  const r={len:s.length>=8,up:/[A-Z]/.test(s),lo:/[a-z]/.test(s),dg:/\d/.test(s),sy:/[^A-Za-z0-9]/.test(s)};
  r.ok=r.len&&r.up&&r.lo&&r.dg&&r.sy;return r;
}
function pwMissingMsg(pw){
  const r=pwPolicy(pw),m=[];
  if(!r.len)m.push(T("٨ أحرف على الأقل","at least 8 characters"));
  if(!r.up)m.push(T("حرف كبير (A-Z)","an uppercase letter (A-Z)"));
  if(!r.lo)m.push(T("حرف صغير (a-z)","a lowercase letter (a-z)"));
  if(!r.dg)m.push(T("رقم","a digit"));
  if(!r.sy)m.push(T("رمز مثل ! أو @ أو #","a symbol such as !, @ or #"));
  return T("كلمة السر غير مكتملة الشروط — ناقصها: ","The password does not meet the requirements yet — still missing: ")+m.join(T("، "," · "));
}
function dobOk(dob){
  if(typeof dob!=="string")return false;
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);if(!m)return false;
  const y=+m[1],mo=+m[2],d=+m[3];
  const dt=new Date(y,mo-1,d);
  if(dt.getFullYear()!==y||dt.getMonth()!==mo-1||dt.getDate()!==d)return false; /* not a real calendar date */
  const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  if(dt>=today)return false; /* today or the future is not a birth date */
  let age=now.getFullYear()-y;
  if(now.getMonth()<mo-1||(now.getMonth()===mo-1&&now.getDate()<d))age--;
  return age>=10&&age<=100;
}
function fieldErr(id,txt){const el=document.getElementById(id);if(!el)return;if(txt){el.textContent=txt;el.classList.add("show");}else{el.textContent="";el.classList.remove("show");}}
function firstName(full){return (full||"").trim().split(/\s+/)[0]||full;}
function isOwnerSession(){return SESSION.mode==="owner"||(SESSION.email&&isOwnerEmail(SESSION.email));}
function refreshAccountUI(){
  const acc=SESSION.email?ACCOUNTS[SESSION.email]:null;
  const em=document.getElementById("setAccEmail"),ph=document.getElementById("setAccPhone"),bd=document.getElementById("ownerBadge");
  if(em)em.value=acc?acc.email:"";
  if(ph)ph.value=acc?(acc.phone||""):"";
  if(bd)bd.classList.toggle("show",!!acc&&isOwnerSession());
}
function enterApp(){
  document.body.classList.remove("auth");
  /* site config re-resolves on EVERY entry (sign-in, session restore, guest):
     values the owner changed while this client was away — announcement,
     hidden experiments — apply to the first rendered screen,
     with no reload. */
  try{if(typeof sbLoadSiteConfig==="function")sbLoadSiteConfig(true);}catch(e){}
  showScreen("scr-home");renderAll();
  if(SESSION.mode==="guest")startGuestCountdown();
  else stopGuest();
  updateGuestBar();
  refreshAccountUI();
  /* daily login streak: first entry of a new local day claims that day's
     reward (registered sessions only — checkLoginStreak itself excludes
     guests, who save nothing) */
  try{checkLoginStreak();}catch(e){}
}
function showGuestToast(){
  const t=document.getElementById("guestToast");if(!t)return;
  t.textContent=T("أنت تتصفح كزائر — معك ٥ دقائق للاطّلاع، ولا يُحفظ أي تقدم.","You are browsing as a guest — you have 5 minutes to look around, and no progress is saved.");
  t.classList.add("show");
  setTimeout(()=>{t.classList.remove("show");},4500);
}
function startGuestCountdown(){
  stopGuest();
  SESSION.guestLeft=300;
  showGuestToast();
  _guestTimer=setInterval(()=>{try{
    if(SESSION.mode!=="guest"){stopGuest();return;}
    SESSION.guestLeft--;
    updateGuestBar();
    if(SESSION.guestLeft<=0){
      stopGuest();
      SESSION.mode="none";SESSION.email=null;SESSION.expired=true;
      /* guest expiry wipes ALL transient state with the progress: timers
         stop, and a new guest starts completely clean. Registered sessions
         are untouched: their refresh-resume behaviour is a different path. */
      try{if(typeof stopTimers==="function")stopTimers();}catch(e){}
      loadProgress(freshProgress());
      CURRENT_USER.name="محمد";CURRENT_USER.nameEn="Mohamed";setGreeting();
      document.body.classList.add("auth");
      showScreen("scr-login");
      updateGuestBar();
      authMsg("siMsg",T("انتهت مدة الزائر (٥ دقائق). أنشئ حسابًا أو سجّل الدخول للمتابعة وحفظ تقدمك.","Your guest time (5 minutes) has ended. Create an account or sign in to continue and save your progress."),false);
    }
  }catch(e){} },1000);
}
let _guestTimer=null;
function stopGuest(){if(_guestTimer){clearInterval(_guestTimer);_guestTimer=null;}if(typeof SESSION!=="undefined"&&SESSION&&SESSION.guestTimer){clearInterval(SESSION.guestTimer);SESSION.guestTimer=null;}}
function updateGuestBar(){
  const bar=document.getElementById("guestBar");if(!bar)return;
  if(SESSION.mode==="guest"&&SESSION.guestLeft>0){
    const mm=Math.floor(SESSION.guestLeft/60),ss=SESSION.guestLeft%60;
    bar.textContent=T("زائر ","Guest ")+mm+":"+String(ss).padStart(2,"0");
    bar.classList.add("show");
    document.body.classList.add("guest-on");
  }else{bar.classList.remove("show");document.body.classList.remove("guest-on");}
}
function authTab(which){
  const panes={in:"paneSignin",new:"paneRegister",forgot:"paneForgot",owner:"paneOwner",verify:"paneVerify"};
  Object.keys(panes).forEach(k=>{const el=document.getElementById(panes[k]);if(el)el.style.display=(k===which)?"block":"none";});
  const tI=document.getElementById("tabSignin"),tN=document.getElementById("tabRegister");
  if(tI)tI.classList.toggle("on",which==="in"||which==="forgot"||which==="owner");
  if(tN)tN.classList.toggle("on",which==="new"||which==="verify");
}
function newVerifyCode(){return String(Math.floor(100000+Math.random()*900000));}
function wireAuth(){
  const tI=document.getElementById("tabSignin"),tN=document.getElementById("tabRegister");
  if(!tI||tI.dataset.wired)return;tI.dataset.wired="1";
  tI.addEventListener("click",()=>authTab("in"));
  tN.addEventListener("click",()=>authTab("new"));
  const lf=document.getElementById("linkForgot");if(lf)lf.addEventListener("click",()=>authTab("forgot"));
  const lb=document.getElementById("linkBackSignin");if(lb)lb.addEventListener("click",()=>authTab("in"));
  const lb2=document.getElementById("linkBackSignin2");if(lb2)lb2.addEventListener("click",()=>authTab("in"));
  const btnNew=document.getElementById("btnRegister");
  if(btnNew)btnNew.addEventListener("click",()=>{
    const name=document.getElementById("rgName").value.trim();
    const email=document.getElementById("rgEmail").value.trim().toLowerCase();
    const phone=document.getElementById("rgPhone").value.trim();
    const dob=document.getElementById("rgDob").value;
    const p1=document.getElementById("rgPass").value,p2=document.getElementById("rgPass2").value;
    fieldErr("rgNameErr",null);fieldErr("rgEmailErr",null);fieldErr("rgPhoneErr",null);fieldErr("rgDobErr",null);fieldErr("rgPassErr",null);
    if(!nameOk(name,3)){fieldErr("rgNameErr",T("اكتب اسمك الكامل بالحروف (٣ أحرف على الأقل) — الأرقام أو الرموز لوحدها ما تنفعش اسمًا.","Please enter your full name in letters (at least 3 characters) — digits or symbols alone are not a name."));const ni=document.getElementById("rgName");if(ni)ni.focus();return;}
    if(!emailOk(email)){fieldErr("rgEmailErr",T("صيغة البريد الإلكتروني غير صحيحة — تأكد من كتابته كاملًا (مثال: name@example.com).","The email format is not valid — check that it is written in full (e.g. name@example.com)."));const ei=document.getElementById("rgEmail");if(ei)ei.focus();return;}
    if(isOwnerEmail(email))return authMsg("rgMsg",T("هذا البريد مخصص لحساب المالك — سجّل الدخول به من تبويب تسجيل الدخول.","This email belongs to the owner account — sign in with it from the Sign in tab."));
    if(ACCOUNTS[email])return authMsg("rgMsg",T("هذا البريد مسجّل بالفعل — سجّل الدخول بدلًا من ذلك.","This email is already registered — sign in instead."));
    const phoneN=egPhoneNorm(phone);
    if(!phoneN){fieldErr("rgPhoneErr",T("اكتب رقم موبايل مصري صحيح يبدأ بـ +20 (مثال: +201012345678) — أو اكتبه بصيغته المحلية 01xxxxxxxxx.","Enter a valid Egyptian mobile number starting with +20 (e.g. +201012345678) — or write it in its local form 01xxxxxxxxx."));const pi=document.getElementById("rgPhone");if(pi)pi.focus();return;}
    if(!dob){fieldErr("rgDobErr",T("اختر تاريخ ميلادك.","Please choose your date of birth."));const di=document.getElementById("rgDob");if(di)di.focus();return;}
    if(!dobOk(dob)){fieldErr("rgDobErr",T("تاريخ الميلاد غير صحيح — لازم يكون عمرك بين ١٠ و١٠٠ سنة.","Invalid date of birth — your age must be between 10 and 100 years."));const di=document.getElementById("rgDob");if(di)di.focus();return;}
    if(!pwPolicy(p1).ok){fieldErr("rgPassErr",pwMissingMsg(p1));const pwi=document.getElementById("rgPass");if(pwi)pwi.focus();return;}
    if(p1!==p2)return authMsg("rgMsg",T("كلمتا السر غير متطابقتين.","The two passwords do not match."));
    const inviteEl=document.getElementById("rgInvite");
    const inviteCode=inviteEl?inviteEl.value.trim().toUpperCase():"";
    if(window.__sbOn&&__sbOn()){
      /* Server mode: the code is validated against the server's invites table
         after sign-up (the inviter's rows are not readable before an account
         exists) — here only its shape is checked. */
      if(inviteCode&&!/^IL-[A-Z0-9]{6}$/.test(inviteCode))return authMsg("rgMsg",T("صيغة كود الدعوة غير صحيحة — تأكد من الكود أو اتركه فارغًا.","The invite code format is not valid — check the code or leave it empty."));
      PENDING_REG={name,email,phone:phoneN,dob,pass:p1,invite:inviteCode||null,server:true};
      sbDoSignUp();
      return;
    }
    if(inviteCode&&!(typeof findInviteByCode==="function"&&findInviteByCode(inviteCode)))return authMsg("rgMsg",T("كود الدعوة غير معروف — تأكد من الكود أو اتركه فارغًا.","The invite code is not recognized — check the code or leave it empty."));
    if(inviteCode&&findInviteByCode(inviteCode).byEmail===email)return authMsg("rgMsg",T("هذا الكود صادر لدعوتك أنت — سجّل الدخول بحسابك الحالي.","This code was issued from your own account — sign in with your existing account."));
    PENDING_REG={name,email,phone:phoneN,dob,pass:p1,code:newVerifyCode(),invite:inviteCode||null};
    const shown=document.getElementById("vfCodeShown");if(shown)shown.textContent=PENDING_REG.code;
    const inp=document.getElementById("vfCode");if(inp)inp.value="";
    authTab("verify");
  });
  const btnVf=document.getElementById("btnVerify");
  if(btnVf)btnVf.addEventListener("click",()=>{
    if(!PENDING_REG)return authTab("new");
    const code=document.getElementById("vfCode").value.replace(/\D/g,"");
    if(code.length!==6)return authMsg("vfMsg",T("أدخل كود التحقق المكوّن من ٦ أرقام.","Enter the 6-digit verification code."));
    if(PENDING_REG.server){sbDoVerify(code);return;}
    if(code!==PENDING_REG.code)return authMsg("vfMsg",T("كود التحقق غير صحيح — تأكد من الأرقام وحاول مرة أخرى.","The verification code is incorrect — check the digits and try again."));
    const email=PENDING_REG.email;
    const fp=freshProgress();fp.invitedBy=PENDING_REG.invite||null;
    ACCOUNTS[email]={name:PENDING_REG.name,email,phone:PENDING_REG.phone,dob:PENDING_REG.dob,pass:PENDING_REG.pass,role:"user",progress:fp};
    PENDING_REG=null;
    SESSION={mode:"user",email,guestLeft:0,guestTimer:null,expired:false};
    CURRENT_USER.name=firstName(ACCOUNTS[email].name);CURRENT_USER.nameEn=firstName(ACCOUNTS[email].name);setGreeting();
    loadProgress(JSON.parse(JSON.stringify(fp)));
    enterApp();
  });
  const rs=document.getElementById("linkResend");
  if(rs)rs.addEventListener("click",()=>{
    if(!PENDING_REG)return;
    if(PENDING_REG.server){sbDoResend();return;}
    if(typeof sbResendLeft==="function"&&sbResendLeft()>0){authMsg("vfMsg",T("انتظر "+AR(sbResendLeft())+" ثانية قبل طلب كود جديد.","Wait "+sbResendLeft()+" seconds before requesting a new code."));return;}
    PENDING_REG.code=newVerifyCode();
    const shown=document.getElementById("vfCodeShown");if(shown)shown.textContent=PENDING_REG.code;
    authMsg("vfMsg",T("تم إرسال كود تحقق جديد إلى بريدك الإلكتروني.","A new verification code has been sent to your email."),true);
    if(typeof sbStartResendCooldown==="function")sbStartResendCooldown(30);
  });
  const bk=document.getElementById("linkBackRegister");
  if(bk)bk.addEventListener("click",()=>authTab("new"));
  const btnIn=document.getElementById("btnSignin");
  if(btnIn)btnIn.addEventListener("click",()=>{
    let email=document.getElementById("siEmail").value.trim().toLowerCase();
    const pass=document.getElementById("siPass").value;
    if(!emailOk(email))return authMsg("siMsg",T("صيغة البريد الإلكتروني غير صحيحة — تأكد من كتابته كاملًا (مثال: name@example.com).","The email format is not valid — check that it is written in full (e.g. name@example.com)."));
    if(isOwnerEmail(email))email=OWNER_ADMIN.email; // the old platform address is an alias of the owner's real email — one canonical account
    if(window.__sbOn&&__sbOn()){sbDoSignIn(email,pass);return;}
    if(email===OWNER_ADMIN.email&&!ACCOUNTS[email]){authTab("owner");return;}
    const acc=ACCOUNTS[email];
    if(!acc)return authMsg("siMsg",T("لا يوجد حساب بهذا البريد — أنشئ حسابًا جديدًا أولًا.","No account with this email — create a new account first."));
    if(acc.pass!==pass)return authMsg("siMsg",T("كلمة السر غير صحيحة.","Incorrect password."));
    const owner=acc.role==="owner"||email===OWNER_ADMIN.email;
    SESSION={mode:owner?"owner":"user",email,guestLeft:0,guestTimer:null,expired:false};
    if(owner){CURRENT_USER.name=OWNER_ADMIN.name;CURRENT_USER.nameEn=OWNER_ADMIN.nameEn;}
    else{CURRENT_USER.name=firstName(acc.name);CURRENT_USER.nameEn=firstName(acc.nameEn||acc.name);}
    setGreeting();
    loadProgress(JSON.parse(JSON.stringify(acc.progress||freshProgress())));
    enterApp();
  });
  const btnOw=document.getElementById("btnOwnerSetup");
  if(btnOw)btnOw.addEventListener("click",()=>{
    const p1=document.getElementById("owPass").value,p2=document.getElementById("owPass2").value;
    if(!pwPolicy(p1).ok)return authMsg("owMsg",pwMissingMsg(p1));
    if(p1!==p2)return authMsg("owMsg",T("كلمتا السر غير متطابقتين.","The two passwords do not match."));
    if(window.__sbOn&&__sbOn()){
      /* The owner is a normal server account: signUp creates it and the server
         trigger assigns it the owner role. First use = set the password here,
         then confirm the email with the 6-digit code like every account. */
      PENDING_REG={name:OWNER_ADMIN.name,nameEn:OWNER_ADMIN.nameEn,email:OWNER_ADMIN.email,phone:"",dob:"",pass:p1,invite:null,server:true,ownerSetup:true};
      sbDoSignUp();
      return;
    }
    ACCOUNTS[OWNER_ADMIN.email]={name:OWNER_ADMIN.name,email:OWNER_ADMIN.email,phone:"",dob:"",pass:p1,role:"owner",progress:freshProgress()};
    SESSION={mode:"owner",email:OWNER_ADMIN.email,guestLeft:0,guestTimer:null,expired:false};
    CURRENT_USER.name=OWNER_ADMIN.name;CURRENT_USER.nameEn=OWNER_ADMIN.nameEn;setGreeting();
    loadProgress(freshProgress());
    enterApp();
  });
  const btnRec=document.getElementById("btnRecover");
  if(btnRec)btnRec.addEventListener("click",()=>{
    let email=document.getElementById("rcEmail").value.trim().toLowerCase();
    const np=document.getElementById("rcPass").value;
    if(!emailOk(email))return authMsg("rcMsg",T("صيغة البريد الإلكتروني غير صحيحة — تأكد من كتابته كاملًا (مثال: name@example.com).","The email format is not valid — check that it is written in full (e.g. name@example.com)."));
    if(isOwnerEmail(email))email=OWNER_ADMIN.email;
    if(window.__sbOn&&__sbOn()){
      if(!pwPolicy(np).ok)return authMsg("rcMsg",pwMissingMsg(np));
      if(window.__sbRecoverySession){sbDoSetRecoveredPassword(np);return;}
      PENDING_REG={server:true,recovery:true,email:email,newPass:np};
      sbDoRecoverSend();
      return;
    }
    const acc=ACCOUNTS[email];
    if(!acc)return authMsg("rcMsg",T("لا يوجد حساب مسجّل بهذا البريد.","No registered account with this email."));
    if(!pwPolicy(np).ok)return authMsg("rcMsg",pwMissingMsg(np));
    acc.pass=np;
    authMsg("rcMsg",T("تم تعيين كلمة السر الجديدة — سجّل الدخول الآن.","New password set — sign in now."),true);
    setTimeout(()=>authTab("in"),900);
  });
  /* Password strength meters + live confirm-match note: the rule (8+ characters)
     and the strength feedback are visible WHILE typing — before any submission. */
  const pwScore=pw=>{if(!pw)return -1;let s=0;if(pw.length>=8)s++;if(pw.length>=12)s++;if(/\d/.test(pw))s++;if(/[a-z]/.test(pw)&&/[A-Z]/.test(pw))s++;if(/[^A-Za-z0-9]/.test(pw))s++;return Math.min(4,s);};
  const pwLabels=[["ضعيفة","Weak"],["مقبولة","Fair"],["جيدة","Good"],["قوية","Strong"],["ممتازة","Excellent"]];
  const pwColors=["#d3382c","#e08a00","#b7a600","#1d9e57","#0b766e"];
  const wireMeter=(inpId,meterId,labId,reqsId)=>{
    const inp=document.getElementById(inpId),mt=document.getElementById(meterId),lb=document.getElementById(labId),rq=document.getElementById(reqsId);
    if(!inp||!mt||inp.dataset.meterWired)return;inp.dataset.meterWired="1";
    const bar=mt.querySelector("i");
    inp.addEventListener("input",()=>{
      /* live policy checklist: every requirement ticks the moment it is met */
      if(rq){if(!inp.value)rq.classList.remove("show");else{rq.classList.add("show");const r=pwPolicy(inp.value);rq.querySelectorAll("li").forEach(li=>{li.classList.toggle("ok",!!r[li.dataset.req]);});}}
      const sc=pwScore(inp.value);
      if(sc<0){mt.classList.remove("show");if(lb)lb.classList.remove("show");return;}
      mt.classList.add("show");bar.style.width=(20+sc*20)+"%";bar.style.background=pwColors[sc];
      if(lb){lb.classList.add("show");lb.textContent=T("قوة كلمة السر: ","Password strength: ")+pwLabels[sc][LANG==="en"?1:0]+(pwPolicy(inp.value).ok?"":T(" — لسه ناقصها شروط من القائمة تحتها"," — some requirements in the list below are still missing"));lb.style.color=pwColors[sc];}
    });
  };
  wireMeter("rgPass","rgPwMeter","rgPwLab","rgPwReqs");wireMeter("owPass","owPwMeter","owPwLab","owPwReqs");wireMeter("rcPass","rcPwMeter","rcPwLab","rcPwReqs");
  /* DOB picker can never offer a future date */
  const rgDobInp=document.getElementById("rgDob");
  if(rgDobInp){const td=new Date();rgDobInp.max=td.getFullYear()+"-"+String(td.getMonth()+1).padStart(2,"0")+"-"+String(td.getDate()).padStart(2,"0");}
  /* Inline field errors re-validate LIVE: once a field's error is showing,
     every edit re-checks THAT field with the same rule the submit uses — the
     error disappears the moment the value becomes valid, and its message
     updates when the value is now wrong in a different way. A field whose
     error is not showing is left alone while typing (no premature nagging). */
  const liveReval=(inpId,errId,check)=>{
    const inp=document.getElementById(inpId),err=document.getElementById(errId);
    if(!inp||!err||inp.dataset.liveWired)return;inp.dataset.liveWired="1";
    const run=()=>{if(!err.classList.contains("show"))return;fieldErr(errId,check(inp.value)||null);};
    inp.addEventListener("input",run);inp.addEventListener("change",run);
  };
  liveReval("rgName","rgNameErr",v=>nameOk(v,3)?null:T("اكتب اسمك الكامل بالحروف (٣ أحرف على الأقل) — الأرقام أو الرموز لوحدها ما تنفعش اسمًا.","Please enter your full name in letters (at least 3 characters) — digits or symbols alone are not a name."));
  liveReval("rgEmail","rgEmailErr",v=>emailOk(v.trim().toLowerCase())?null:T("صيغة البريد الإلكتروني غير صحيحة — تأكد من كتابته كاملًا (مثال: name@example.com).","The email format is not valid — check that it is written in full (e.g. name@example.com)."));
  liveReval("rgPhone","rgPhoneErr",v=>egPhoneNorm(v.trim())?null:T("اكتب رقم موبايل مصري صحيح يبدأ بـ +20 (مثال: +201012345678) — أو اكتبه بصيغته المحلية 01xxxxxxxxx.","Enter a valid Egyptian mobile number starting with +20 (e.g. +201012345678) — or write it in its local form 01xxxxxxxxx."));
  liveReval("rgDob","rgDobErr",v=>!v?T("اختر تاريخ ميلادك.","Please choose your date of birth."):(dobOk(v)?null:T("تاريخ الميلاد غير صحيح — لازم يكون عمرك بين ١٠ و١٠٠ سنة.","Invalid date of birth — your age must be between 10 and 100 years.")));
  liveReval("rgPass","rgPassErr",v=>pwPolicy(v).ok?null:pwMissingMsg(v));
  const rgP2=document.getElementById("rgPass2"),rgMatch=document.getElementById("rgPwMatch");
  if(rgP2&&rgMatch&&!rgP2.dataset.matchWired){rgP2.dataset.matchWired="1";
    const chkMatch=()=>{const a=document.getElementById("rgPass").value,b=rgP2.value;
      if(!b){rgMatch.textContent="";return;}
      if(a===b){rgMatch.textContent=T("كلمتا السر متطابقتان ✓","The two passwords match ✓");rgMatch.style.color="var(--good)";}
      else{rgMatch.textContent=T("كلمتا السر غير متطابقتين بعد","The two passwords do not match yet");rgMatch.style.color="var(--bad)";}};
    rgP2.addEventListener("input",chkMatch);document.getElementById("rgPass").addEventListener("input",chkMatch);}
  const btnG=document.getElementById("btnGuest");
  if(btnG)btnG.addEventListener("click",()=>{
    SESSION={mode:"guest",email:null,guestLeft:300,guestTimer:null,expired:false};
    CURRENT_USER.name="زائر";CURRENT_USER.nameEn="Guest";setGreeting();
    loadProgress(freshProgress());
    enterApp();
  });
}
wireAuth();
/* leaving to the login screen saves the signed-in account's progress first */
const _showScreenAuth=showScreen;
showScreen=function(id){
  if(id==="scr-login"){saveCurrentAccount();if(SESSION.mode!=="guest")stopGuest();document.body.classList.add("auth");}
  else if(id==="scr-info"&&SESSION.mode==="none")document.body.classList.add("auth");
  else document.body.classList.remove("auth");
  _showScreenAuth(id);
  if(id==="scr-login")wireAuth();
  if(id==="scr-settings")refreshAccountUI();
  updateGuestBar();
};
const olb=document.getElementById("openLoginBtn");
if(olb)olb.addEventListener("click",()=>{saveCurrentAccount();});
/* boot: the program opens on the official sign-in page */
document.body.classList.add("auth");
showScreen("scr-login");
