
"use strict";
/* ================= ONLINE LAYER: Supabase (real accounts & server data) =================
   One central client for the project's public (anon) key: protected server-side
   by row-level security. NO service_role key exists in this app, ever.
   Design rule: the server is the source of truth for signed-in users (auth,
   profiles, XP/gems ledgers, per-experiment progress, invites, courses,
   experiment requests, leaderboards). If the library fails to load or the
   server is unreachable, NOTHING here throws: the app keeps working in its
   local/guest mode and every server failure surfaces as a clean message. */
const SB_URL="https://hbowtcjczwaccyfoxgzk.supabase.co";
const SB_ANON="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhib3d0Y2pjendhY2N5Zm94Z3prIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1NTEzMTksImV4cCI6MjExMTEyNzMxOX0.xJ9G0iJ2bxqtERkVYDipdMAJuv4xb6ducOrE99F7ILE";
let SB=null;
try{
  if(window.supabase&&typeof window.supabase.createClient==="function"){
    SB=window.supabase.createClient(SB_URL,SB_ANON);
  }
}catch(e){SB=null;}
window.__sbOn=function(){return !!SB;};
window.__sbRecoverySession=false;
/* ---------- boot splash control: the splash (static HTML, first paint) stays
   up until the boot decision is final, session restored into the app, or no
   session and the sign-in screen is revealed. A hard 12s ceiling guarantees
   the page can never sit behind the splash forever on a dead network.
   CRITICAL distinction: lifting the splash VISUAL is not boot completion.
   bootHideSplash() only hides the splash. Only bootComplete(): called
   exclusively by the genuine boot-decision paths below (session restored,
   definitively no session, recovery link handled, accounts library
   missing): may flag the boot done for the head watchdog and retract a
   standing recovery card. The 12s fallback deliberately calls the plain
   visual lift: if the restore is genuinely wedged, boot state stays
   untouched, so the progress watchdog (20s stall / 60s ceiling) still
   fires and any recovery card it raised stays up until a real completion
   arrives. ------ */
let BOOT_SPLASH_GONE=false;
function bootHideSplash(){
  if(BOOT_SPLASH_GONE)return;BOOT_SPLASH_GONE=true;
  const sp=document.getElementById("bootSplash");
  if(sp)sp.style.display="none";
}
function bootComplete(){
  window.__ilBootDone=true;
  /* genuine completion retracts the recovery card: if a stall carded this
     boot on the way and the restore then completed anyway, the card comes
     down now: it never stands over a working, fully restored app */
  try{if(window.__ilHideRecovery)window.__ilHideRecovery();}catch(e){}
  bootHideSplash();
}
setTimeout(()=>{try{bootHideSplash();}catch(e){}},12000);
function sbServerSession(){return !!(SB&&typeof SESSION!=="undefined"&&SESSION&&SESSION.server&&SESSION.uid);}
function sbCall(p){try{if(window.__ilBootBeat)window.__ilBootBeat();}catch(e){}return Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error("sb-timeout")),15000))]);}
/* ---------- server-security RPC layer ----------
   The hardened server exposes course/profile/quiz/ledger writes only as
   security-definer RPCs (verified live: every RPC below exists and
   refuses anonymous callers). There is no direct-table fallback: a
   permission/validation error is the server's answer, never retried
   through a table write. */
async function sbSecureRpc(name,args){
  if(!SB)return{data:null,error:new Error("supabase-unavailable")};
  try{
    const r=await sbCall(SB.rpc(name,args||{}));
    if(r&&r.error)return{data:null,error:r.error};
    return{data:r?r.data:null,error:null};
  }catch(e){
    return{data:null,error:e};
  }
}
function sbEventId(){
  try{if(window.crypto&&typeof crypto.randomUUID==="function")return crypto.randomUUID();}catch(e){}
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,ch=>{
    const r=Math.floor(Math.random()*16),v=ch==="x"?r:(r&3|8);return v.toString(16);
  });
}
/* Map a safe server course row (list_my_courses / join_course / create_course)
   onto the local course object shape. Password hashes/salts are never part
   of this shape: only hasPassword. join_code is present only when the server
   decided the caller is the course teacher or the owner. */
let SB_COURSE_SEQ=2000000;
function sbCourseObject(row,existing){
  const c=existing||{id:++SB_COURSE_SEQ};
  c.sid=row.id;c.teacherId=row.teacher_id;
  c.title=row.title||c.title||"";
  c.exps=Array.isArray(row.exp_ids)?row.exp_ids:(c.exps||[]);
  c.expCount=(typeof row.exp_count==="number")?row.exp_count:c.exps.length;
  c.by=row.teacher_id===((typeof SESSION!=="undefined"&&SESSION)?SESSION.uid:null)?SESSION.email:("uid:"+row.teacher_id);
  c.byName=row.teacher_name||c.byName||"";
  /* A secure row carries join_code only for teacher/owner; absence means
     this account is not entitled to it, so any stale local copy is cleared.
     Password hashes/salts are never part of the secure shape. */
  c.code=row.join_code||"";
  c.hasPassword=!!row.has_password;
  c.passH="";c.passSalt="";
  c.type=row.course_type||c.type||"platform";
  c.org=row.org_name||"";c.desc=row.description||"";
  c.certLogo=row.cert_logo_url||"";c.certTpl=row.cert_template||"orbita-classic";
  c.certSign=row.cert_signatory||"";c.orgLogo=row.org_logo_url||c.orgLogo||"";
  c.priceGems=(typeof row.price_gems==="number"&&row.price_gems>0)?Math.floor(row.price_gems):0;
  c._isMember=!!row.is_member;c._isMine=!!row.is_mine;c._isUnlocked=!!row.is_unlocked;
  return c;
}
function sbMergeServerCourse(row){
  if(!row||!row.id)return null;
  let existing=null;
  Object.keys(ACCOUNTS).forEach(k=>{
    const a=ACCOUNTS[k];
    if(!existing&&a&&Array.isArray(a.courses))existing=a.courses.find(x=>x&&x.sid===row.id)||null;
  });
  if(existing)return sbCourseObject(row,existing);
  let acct=null,acctKey=null;
  if(typeof SESSION!=="undefined"&&SESSION&&row.teacher_id===SESSION.uid&&SESSION.email&&ACCOUNTS[SESSION.email]){
    acctKey=SESSION.email;acct=ACCOUNTS[acctKey];
  }
  if(!acct)Object.keys(ACCOUNTS).forEach(k=>{
    if(!acct&&ACCOUNTS[k]&&ACCOUNTS[k]._uid===row.teacher_id){acct=ACCOUNTS[k];acctKey=k;}
  });
  if(!acct){
    acctKey="uid:"+row.teacher_id;
    ACCOUNTS[acctKey]={name:row.teacher_name||acctKey,nameEn:row.teacher_name||acctKey,email:"",phone:"",dob:"",role:"teacher",progress:freshProgress(),courses:[],_uid:row.teacher_id,_server:true};
    acct=ACCOUNTS[acctKey];
  }
  if(!Array.isArray(acct.courses))acct.courses=[];
  const c=sbCourseObject(row,null);
  acct.courses.push(c);
  return c;
}
async function sbDeleteServerCourse(c){
  if(!c||!c.sid||!sbServerSession()||c._deleteStarted)return;
  c._deleteStarted=true;
  const secure=await sbSecureRpc("delete_course",{p_course:c.sid});
  if(secure.error&&window.console)console.error("[course-delete] delete_course failed:",secure.error);
}
function sbParseWaitSeconds(m){
  const mm=/after\s+(\d+)\s*second/i.exec(m||"");
  return mm?Math.max(1,parseInt(mm[1],10)||0):0;
}
function sbIsRateLimit(err){
  const m=(err&&((err.message||"")+" "+(err.code||"")+" "+(err.name||"")))||"";
  return /rate.?limit|over_email_send|over_request|too many|only request this after/i.test(m);
}
function sbErrText(err){
  const m=(err&&(err.message||err.msg))||String(err||"");
  if(/failed to fetch|network|sb-timeout|load failed/i.test(m))return T("تعذّر الاتصال بالسيرفر: تحقق من اتصالك بالإنترنت وحاول مرة أخرى.","Could not reach the server, check your internet connection and try again.");
  if(sbIsRateLimit(err)){
    const sec=sbParseWaitSeconds(m);
    return T("اتبعت أكواد كتير في وقت قصير، فخدمة البريد واقفة الإرسال مؤقتًا. "+(sec?("حاول تاني بعد "+AR(sec)+" ثانية. "):"انتظر دقيقة وحاول تاني. ")+"ولو وصلك كود قبل كده، اكتب أحدث كود في بريدك، ممكن يكون لسه صالح.","Too many codes were requested in a short time, so the mail service has paused sending. "+(sec?("Try again in "+sec+" seconds. "):"Wait a minute and try again. ")+"If a code already reached you, enter the latest one in your inbox, it may still be valid.");
  }
  if(/email_address_invalid|invalid email/i.test(m))return T("صيغة البريد الإلكتروني غير صحيحة.","The email address is not valid.");
  if(/password/i.test(m)&&/weak|short|least/i.test(m))return T("كلمة السر ضعيفة: اجعلها ٨ أحرف على الأقل وخليطًا من الحروف والأرقام.","The password is too weak, use at least 8 characters with a mix of letters and numbers.");
  if(LANG==="en"&&m)return m;
  return T("حدث خطأ من السيرفر: حاول مرة أخرى بعد لحظات.","A server error occurred: please try again in a moment.");
}
function sbBusy(id,on){const b=document.getElementById(id);if(b){b.disabled=!!on;b.style.opacity=on?.6:1;}}
function sbHideShownCode(){const w=document.querySelector(".vfcodeshow");if(w)w.style.display="none";}
/* ---------- resend cooldown: one shared 60s gate for every code send ----------
   The button itself counts down and stays disabled, so a second send can never
   be fired while the mail service would reject it anyway. */
let SB_RESEND_LEFT=0,SB_RESEND_TIMER=null;
function sbResendLeft(){return SB_RESEND_LEFT;}
function sbResendTick(){
  const b=document.getElementById("linkResend");if(!b)return;
  if(SB_RESEND_LEFT>0){
    b.disabled=true;b.style.opacity=.55;
    b.textContent=T("إعادة الإرسال بعد "+AR(SB_RESEND_LEFT)+" ث","Resend available in "+SB_RESEND_LEFT+"s");
  }else{
    b.disabled=false;b.style.opacity=1;
    b.textContent=T("إعادة إرسال الكود","Resend code");
    if(SB_RESEND_TIMER){clearInterval(SB_RESEND_TIMER);SB_RESEND_TIMER=null;}
  }
}
function sbStartResendCooldown(sec){
  SB_RESEND_LEFT=Math.max(5,Math.round(sec||60));
  sbResendTick();
  if(SB_RESEND_TIMER)clearInterval(SB_RESEND_TIMER);
  SB_RESEND_TIMER=setInterval(()=>{SB_RESEND_LEFT--;if(SB_RESEND_LEFT<0)SB_RESEND_LEFT=0;sbResendTick();},1000);
}
/* ---------- auth flows (called from the sign-in screen's own handlers) ---------- */
async function sbDoSignUp(){
  const pr=PENDING_REG;if(!pr)return;
  const msgId=pr.ownerSetup?"owMsg":"rgMsg",btnId=pr.ownerSetup?"btnOwnerSetup":"btnRegister";
  sbBusy(btnId,true);
  try{
    const {data,error}=await sbCall(SB.auth.signUp({email:pr.email,password:pr.pass,options:{data:{display_name:pr.name,phone:pr.phone||"",dob:pr.dob||"",invited_by:pr.invite||null}}}));
    if(error){
      if(/already registered|already exists|user already/i.test(error.message||"")){authMsg(msgId,T("هذا البريد مسجّل بالفعل على السيرفر، سجّل الدخول من تبويب تسجيل الدخول.","This email is already registered on the server, sign in from the Sign in tab."));if(pr.ownerSetup)setTimeout(()=>authTab("in"),1200);}
      else authMsg(msgId,sbErrText(error));
      return;
    }
    if(data&&data.session){await sbEnterWithSession(data.session);return;}
    /* email confirmation is on: the 6-digit code went to the user's inbox */
    authTab("verify");sbHideShownCode();sbStartResendCooldown(60);
    authMsg("vfMsg",T("تم إنشاء حسابك: وصلك كود تحقق مكوّن من ٦ أرقام على بريدك الإلكتروني. اكتبه هنا لإتمام التسجيل.","Your account was created: a 6-digit verification code was sent to your email. Enter it here to finish signing up."),true);
  }catch(e){authMsg(msgId,sbErrText(e));}
  finally{sbBusy(btnId,false);}
}
async function sbDoVerify(code){
  const pr=PENDING_REG;if(!pr||!pr.server)return;
  sbBusy("btnVerify",true);
  try{
    const type=pr.recovery?"recovery":"signup";
    const {data,error}=await sbCall(SB.auth.verifyOtp({email:pr.email,token:code,type:type}));
    if(error||!data||!data.session){
      const em=((error&&(error.message||""))+" "+((error&&error.code)||""));
      if(/otp_expired|expired/i.test(em))authMsg("vfMsg",T("الكود ده انتهت صلاحيته: صلاحية الكود ساعة واحدة من وقت إرساله. دوس «إعادة إرسال الكود» واكتب أحدث كود يوصلك.","This code has expired: a code stays valid for one hour after it is sent. Tap Resend code and enter the newest code that arrives."));
      else authMsg("vfMsg",T("كود التحقق غير صحيح: تأكد إنك كاتب أحدث كود وصلك على بريدك (٦ أرقام) وحاول مرة أخرى.","The verification code is incorrect, make sure you are entering the latest 6-digit code from your inbox and try again."));
      return;
    }
    if(pr.recovery){
      const up=await sbCall(SB.auth.updateUser({password:pr.newPass}));
      if(up.error){authMsg("vfMsg",sbErrText(up.error));return;}
    }
    PENDING_REG=null;
    await sbEnterWithSession(data.session);
  }catch(e){authMsg("vfMsg",sbErrText(e));}
  finally{sbBusy("btnVerify",false);}
}
let SB_RESEND_BUSY=false;
async function sbDoResend(){
  const pr=PENDING_REG;if(!pr||!pr.server)return;
  if(SB_RESEND_BUSY)return;
  if(SB_RESEND_LEFT>0){authMsg("vfMsg",T("لسه بدري على إعادة الإرسال، انتظر "+AR(SB_RESEND_LEFT)+" ثانية وحاول تاني، أو اكتب أحدث كود وصلك على بريدك.","Too soon to resend: wait "+SB_RESEND_LEFT+" seconds and try again, or enter the latest code already in your inbox."));return;}
  SB_RESEND_BUSY=true;
  const b=document.getElementById("linkResend");if(b){b.disabled=true;b.style.opacity=.6;}
  try{
    /* Supabase auth calls RESOLVE with {data,error} on API rejections (rate
       limit, invalid request…): they do not throw. The old code never read
       .error, so every rejection still showed «تم إرسال كود جديد». */
    const r=pr.recovery?await sbCall(SB.auth.resetPasswordForEmail(pr.email))
                       :await sbCall(SB.auth.resend({type:"signup",email:pr.email}));
    if(r&&r.error){
      authMsg("vfMsg",sbErrText(r.error));
      sbStartResendCooldown(sbIsRateLimit(r.error)?(sbParseWaitSeconds(r.error.message)||60):30);
      return;
    }
    authMsg("vfMsg",T("تم إرسال كود جديد إلى بريدك الإلكتروني، بص في صندوق الوارد ومجلد الرسائل المزعجة (Spam)، واكتب أحدث كود يوصلك.","A new code has been sent to your email, check your inbox and the Spam folder, and enter the latest code that arrives."),true);
    sbStartResendCooldown(60);
  }catch(e){authMsg("vfMsg",sbErrText(e));sbStartResendCooldown(30);}
  finally{SB_RESEND_BUSY=false;sbResendTick();}
}
async function sbDoSignIn(email,pass){
  sbBusy("btnSignin",true);
  try{
    const {data,error}=await sbCall(SB.auth.signInWithPassword({email:email,password:pass}));
    if(error){
      const code=error.code||"",m=error.message||"";
      if(code==="email_not_confirmed"||/not confirmed/i.test(m)){
        PENDING_REG={server:true,verifyOnly:true,email:email};
        let sentOk=false,waitSec=0,rateLimited=false;
        try{const rr=await sbCall(SB.auth.resend({type:"signup",email:email}));if(rr&&rr.error){rateLimited=sbIsRateLimit(rr.error);waitSec=sbParseWaitSeconds(rr.error.message);}else sentOk=true;}catch(e){}
        authTab("verify");sbHideShownCode();
        if(sentOk){
          sbStartResendCooldown(60);
          authMsg("vfMsg",T("حسابك موجود لكن بريدك لسه مش مؤكَّد، بعتنا لك كود تحقق جديد من ٦ أرقام على بريدك، اكتبه هنا للدخول.","Your account exists but your email is not verified yet, we sent a fresh 6-digit code to your inbox; enter it here to sign in."),true);
        }else if(rateLimited){
          sbStartResendCooldown(waitSec||60);
          authMsg("vfMsg",T("حسابك موجود لكن بريدك لسه مش مؤكَّد، والإرسال واقف مؤقتًا عشان اتبعت أكواد كتير في وقت قصير، اكتب أحدث كود وصلك على بريدك قبل كده، أو استنى العدّاد يخلص ودوس «إعادة إرسال الكود».","Your account exists but your email is not verified yet, and sending is paused because too many codes were requested in a short time, enter the latest code already in your inbox, or wait for the countdown to finish and tap Resend code."));
        }else{
          authMsg("vfMsg",T("حسابك موجود لكن بريدك لسه مش مؤكَّد، ومعرفناش نبعت كود جديد دلوقتي، اكتب أحدث كود وصلك على بريدك قبل كده، أو جرّب «إعادة إرسال الكود» بعد لحظات.","Your account exists but your email is not verified yet, and we could not send a new code just now, enter the latest code already in your inbox, or try Resend code in a moment."));
        }
        return;
      }
      if(code==="invalid_credentials"||/invalid login/i.test(m)){
        if(isOwnerEmail(email)){authTab("owner");authMsg("owMsg",T("لو دي أول مرة تدخل بحساب المالك، عيّن كلمة السر من هنا. ولو عيّنتها قبل كده، تأكد من كتابتها صح في تبويب تسجيل الدخول.","If this is your first time with the owner account, set its password here. If you already set it, check it carefully in the Sign in tab."));}
        else authMsg("siMsg",T("بيانات الدخول غير صحيحة: تأكد من البريد الإلكتروني وكلمة السر.","Incorrect sign-in details: check your email and password."));
        return;
      }
      authMsg("siMsg",sbErrText(error));return;
    }
    if(data&&data.session)await sbEnterWithSession(data.session);
  }catch(e){authMsg("siMsg",sbErrText(e));}
  finally{sbBusy("btnSignin",false);}
}
async function sbDoRecoverSend(){
  const pr=PENDING_REG;if(!pr)return;
  sbBusy("btnRecover",true);
  try{
    const rr=await sbCall(SB.auth.resetPasswordForEmail(pr.email));
    if(rr&&rr.error){authMsg("rcMsg",sbErrText(rr.error));return;}
    authTab("verify");sbHideShownCode();sbStartResendCooldown(60);
    authMsg("vfMsg",T("لو البريد ده مسجّل عندنا، وصلك كود استرجاع مكوّن من ٦ أرقام على بريدك الإلكتروني، اكتبه هنا وبعده هيتفعّل الدخول بكلمة السر الجديدة اللي اخترتها.","If this email is registered with us, a 6-digit recovery code was sent to your inbox, enter it here and your new password takes effect."),true);
  }catch(e){authMsg("rcMsg",sbErrText(e));}
  finally{sbBusy("btnRecover",false);}
}
async function sbDoSetRecoveredPassword(np){
  sbBusy("btnRecover",true);
  try{
    const {error}=await sbCall(SB.auth.updateUser({password:np}));
    if(error){authMsg("rcMsg",sbErrText(error));return;}
    window.__sbRecoverySession=false;
    authMsg("rcMsg",T("تم تعيين كلمة السر الجديدة، جارٍ الدخول…","New password set: signing you in…"),true);
    const {data}=await sbCall(SB.auth.getSession());
    if(data&&data.session)await sbEnterWithSession(data.session);
  }catch(e){authMsg("rcMsg",sbErrText(e));}
  finally{sbBusy("btnRecover",false);}
}
/* ---------- entering the app with a server session: profile + ledgers + progress ---------- */
let SB_PROFILES_BY_ID={};
let SB_PURCHASES=[]; /* this account's store purchases rows (item_key, price, created_at): filled at hydration, refreshed after every buy */
async function sbFetchProfile(uid){
  for(let i=0;i<3;i++){
    try{
      const secure=await sbSecureRpc("my_profile",{});
      if(!secure.error&&secure.data&&secure.data.id===uid)return secure.data;
    }catch(e){}
    await new Promise(res=>setTimeout(res,700));
  }
  return null;
}
/* Ledger/progress reads at sign-in get the same retry discipline as the
   profile read: a single transient failure used to be swallowed and the
   account entered with a zeroed balance and an empty streak state, which
   then CLAIMED the day's streak again and wrote a duplicate ledger row.
   Returns the rows array, or null when every attempt failed. */
async function sbReadRows(build){
  for(let i=0;i<3;i++){
    try{const r=await sbCall(build());if(r&&!r.error&&Array.isArray(r.data))return r.data;}catch(e){}
    if(i<2)await new Promise(res=>setTimeout(res,500*(i+1)));
  }
  return null;
}
/* When sign-in hydration could not read the ledgers, the streak claim stays
   blocked (window.__sbStreakBlocked): never claim blind. One background
   retry a few seconds later re-reads both ledgers: it always restores the
   streak state and unblocks the claim, and it restores the balances too, but only while the session has earned nothing yet, so live gains are
   never clobbered. */
let SB_REHYDRATE_TRIED=false;
/* Merge server progress rows into the LIVE session state, used when the
   sign-in progress read failed and is retried in the background. Only
   experiments this session has not touched yet are filled in (the local
   state of anything already played/read/tested here is newer by
   definition); the row interpretation matches sign-in hydration exactly
   (0 = "not yet": completion is best_score > 0 or attempts > 0, a taken
   test is quiz_best > 0). */
function sbMergeProgressRows(rows){
  if(!Array.isArray(rows))return;
  rows.forEach(r=>{
    if(!r||!r.exp_id)return;
    const n=r.exp_id;
    const hasBest=(typeof r.best_score==="number"&&(r.best_score>0||(typeof r.attempts==="number"&&r.attempts>0)));
    const hasQuiz=(typeof r.quiz_best==="number"&&r.quiz_best>0);
    const localTheory=(typeof S!=="undefined"&&S.theoryRead&&typeof S.theoryRead.has==="function"&&S.theoryRead.has(n));
    const localDone=(typeof S!=="undefined"&&S.done&&typeof S.done.has==="function"&&S.done.has(n));
    const localQuiz=(typeof S!=="undefined"&&S.quiz&&!!S.quiz[n]);
    if(localTheory||localDone||localQuiz)return;
    if(r.theory_read&&S.theoryRead&&typeof S.theoryRead.add==="function")S.theoryRead.add(n);
    if(hasQuiz)S.quiz[n]={best:r.quiz_best,bonus:Math.min(40,4*r.quiz_best)};
    if(hasBest){
      S.done.add(n);S.best[n]=r.best_score;
      if(Array.isArray(S.hist)&&!S.hist.some(h=>h&&h.n===n)){S.hist.push({n:n,sc:r.best_score});S.accSum=(S.accSum||0)+r.best_score;S.attempts=(S.attempts||0)+((typeof r.attempts==="number"&&r.attempts>0)?r.attempts:1);}
    }
    const ring=(r.theory_read?10:0)+(hasBest?Math.max(20,Math.min(50,Math.round(r.best_score/2))):0)+(hasQuiz?Math.min(40,4*r.quiz_best):0);
    if(ring>0&&typeof expXpMap!=="undefined"&&expXpMap)expXpMap[n]=Math.max(expXpMap[n]||0,Math.min(100,ring));
  });
  try{saveCurrentAccount();}catch(e){}
}
async function sbRehydrateLedgers(uid){
  if(SB_REHYDRATE_TRIED)return;SB_REHYDRATE_TRIED=true;
  await new Promise(r=>setTimeout(r,6000));
  try{
    if(!sbServerSession()||SESSION.uid!==uid)return;
    /* a failed sign-in PROGRESS read is retried here too, without this,
       one transient failure at entry zeroed the completions for the whole
       session (0/60) even when the ledgers themselves recovered */
    if(window.__sbProgressBlocked){
      const prData=await sbReadRows(()=>SB.from("progress").select("*").eq("user_id",uid).order("updated_at",{ascending:true}).limit(200));
      if(prData){window.__sbProgressBlocked=false;sbMergeProgressRows(prData);try{renderAll();}catch(e){}}
    }
    const xlData=await sbReadRows(()=>SB.from("xp_ledger").select("amount,reason,created_at").eq("user_id",uid).order("created_at",{ascending:true}).limit(4000));
    const glData=await sbReadRows(()=>SB.from("gems_ledger").select("amount,reason,created_at").eq("user_id",uid).limit(4000));
    if(!xlData||!glData)return;
    window.__sbStreakBlocked=false;
    const daySet=new Set();
    xlData.forEach(r=>{if(r&&(r.reason==="streak"||r.reason==="streak_shield")&&r.created_at)daySet.add(localDayNum(new Date(r.created_at).getTime()));});
    glData.forEach(r=>{if(r&&r.reason==="streak"&&r.created_at)daySet.add(localDayNum(new Date(r.created_at).getTime()));});
    /* same claim-marker merge as sign-in hydration: a day claimed in this
       browser whose ledger write has not landed yet stays claimed here too */
    try{const mkDay=parseInt(localStorage.getItem("il_streak_claim_"+uid),10);if(isFinite(mkDay))daySet.add(mkDay);}catch(e){}
    S.streak=streakStateFromDays(daySet);
    glData.forEach(r=>{if(r&&typeof r.reason==="string"&&r.reason.indexOf("tier_up:")===0){if(!(S.tierPaid instanceof Set))S.tierPaid=new Set();S.tierPaid.add(r.reason.slice(8));}});
    if(SB_SESSION_GAINS===0){
      const xlSum=xlData.reduce((s,r)=>s+(r.amount||0),0);
      const glSum=glData.reduce((s,r)=>s+(r.amount||0),0);
      /* MONOTONIC GUARD: a re-read ledger may only RAISE the
         standing balance, never lower it. A lower ledger sum means
         some of this device's gains have not landed on the server
         yet; replacing the balance with it made result screens
         show totals BELOW what earlier completions had already
         shown (710 XP falling to 490). Keep the standing balance
         and push the missing difference up to the ledger instead. */
      if(xlSum>=S.xp){
        S.xpLog=xlData.map(r=>({t:new Date(r.created_at).getTime()||0,amt:r.amount||0,why:r.reason||"lab"}));
        S.xp=xlSum;
      }else{
        /* The server ledger is the balance of record. A higher local total
           means an event claim has not landed yet; its queued event (with
           its idempotency id) retries through claim_xp_event. The client
           must never mint the difference as an arbitrary "sync" row. */
        try{sbFlushXP();}catch(e){}
      }
      if(glSum>S.gems)S.gems=glSum;
      try{saveCurrentAccount();}catch(e){}
    }
    try{checkTierUps();}catch(e){}
    try{checkLoginStreak();}catch(e){}
    try{renderAll();}catch(e){}
  }catch(e){}
}
/* ---------- gift notifications: the recipient side ----------
   Runs ONLY from sbEnterWithSession: i.e. for a registered user with a
   live server session, right after sign-in hydration completes; guests
   (local/guest entry paths) never reach it. It fetches the user's UNREAD
   rows of GIFT kinds only (gift_gems / gift_frame / gift_bundle) from the
   server `notifications` table, oldest first, and shows each
   as a celebratory gift popup, one at a time; a row is marked read
   (is_read = true) only AFTER its popup has been shown, so a gift is
   never announced twice. ANY failure: table missing, RLS refusal,
   network - is completely silent by design: no error UI, no crash, and
   entry proceeds exactly as before. */
let SB_GIFT_NOTIF_DONE=false;
function sbGiftNotifText(n){
  let pl=n&&n.payload;
  if(typeof pl==="string"){try{pl=JSON.parse(pl);}catch(e){pl={};}}
  if(!pl||typeof pl!=="object")pl={};
  if(n.kind==="gift_gems"){
    const amt=+pl.amount||0;if(!(amt>0))return "";
    return T("🎁 وصّلتك هدية من مالك المختبر: "+AR(amt)+" جوهرة!","🎁 A gift from the lab owner just arrived for you: "+AR(amt)+" gems!");
  }
  if(n.kind==="gift_frame"){
    if(pl.frame==="rose")return T("🎁 وصّلتك هدية من مالك المختبر: إطار ورد جديد لصورتك!","🎁 A gift from the lab owner just arrived for you: a new rose frame for your picture!");
    if(pl.frame==="crown")return T("🎁 وصّلتك هدية من مالك المختبر: إطار تاج جديد لصورتك!","🎁 A gift from the lab owner just arrived for you: a new crown frame for your picture!");
    if(pl.frame)return T("🎁 وصّلتك هدية من مالك المختبر: إطار جديد لصورتك!","🎁 A gift from the lab owner just arrived for you: a new frame for your picture!");
    return "";
  }
  if(n.kind==="gift_bundle"){
    /* bundle gifts can come from ANY user, not just the owner */
    const BN={gold:["الحزمة الذهبية","the Golden bundle"],diamond:["حزمة الماس","the Diamond bundle"],space:["حزمة الفضاء","the Space bundle"],energy:["حزمة الطاقة","the Energy bundle"],nature:["حزمة الطبيعة","the Nature bundle"]};
    const b=BN[pl.bundle];if(!b)return "";
    return T("🎁 وصّلتك حزمة هدية: ","🎁 A gift bundle just arrived for you: ")+T(b[0],b[1])+"!";
  }
  return "";
}
function sbGiftPopup(text){
  return new Promise(res=>{
    try{
      const ov=document.createElement("div");ov.className="giftpop-ov";
      ov.innerHTML=`<div class="giftpop"><div class="giftpop-emoji" aria-hidden="true">🎁</div><p class="giftpop-msg"></p><button class="btn primary">${T("شكرًا!","Thank you!")}</button></div>`;
      ov.querySelector(".giftpop-msg").textContent=text;
      ov.querySelector("button").onclick=()=>{try{ov.remove();}catch(e){}res();};
      document.body.appendChild(ov);
    }catch(e){res();}
  });
}
const SB_GIFT_KINDS=["gift_gems","gift_frame","gift_bundle"];
async function sbCheckGiftNotifications(){
  if(SB_GIFT_NOTIF_DONE)return;SB_GIFT_NOTIF_DONE=true;
  try{
    if(!sbServerSession())return;
    const r=await sbCall(SB.from("notifications").select("id,kind,payload,is_read,created_at").eq("is_read",false).in("kind",SB_GIFT_KINDS).order("created_at",{ascending:true}).limit(20));
    if(!r||r.error||!Array.isArray(r.data))return;
    for(const n of r.data){
      if(!n||n.is_read)continue;
      /* Only gift kinds may ever be consumed here: the notifications table
         also carries non-gift (e.g. owner) notifications, and those must
         never be shown as gifts nor marked read by this sweep. */
      if(SB_GIFT_KINDS.indexOf(n.kind)===-1)continue;
      const text=sbGiftNotifText(n);
      if(text)await sbGiftPopup(text);
      try{await sbCall(SB.from("notifications").update({is_read:true}).eq("id",n.id));}catch(e){}
    }
  }catch(e){/* silent by design: a gift inbox must never break sign-in */}
}
/* ---------- banned gate: a suspended account never enters the app ----------
   Shown full-screen over everything, with the stored reason when there is
   one; the server session is signed out right after, so closing this notice
   lands on the sign-in screen, never inside the app. */
function showBannedGate(reason){
  const g=document.getElementById("bannedGate");if(!g)return;
  const t=document.getElementById("bannedTitle"),b=document.getElementById("bannedBody"),
        r=document.getElementById("bannedReason"),ok=document.getElementById("bannedOk");
  if(t)t.textContent=T("تم إيقاف هذا الحساب","This account has been suspended");
  if(b)b.textContent=T("أوقفت إدارة المنصة هذا الحساب، وتم تسجيل خروجك منه. لو شايف إن الإيقاف ده حصل بالخطأ، تواصل مع إدارة المنصة.","The platform administration has suspended this account, and you have been signed out of it. If you believe this suspension happened by mistake, please contact the platform administration.");
  if(r){if(reason){r.style.display="block";r.textContent=T("سبب الإيقاف: ","Reason for suspension: ")+reason;}else r.style.display="none";}
  if(ok){ok.textContent=T("رجوع لتسجيل الدخول","Back to sign in");ok.onclick=()=>{g.style.display="none";};}
  g.style.display="flex";
}
async function sbEnterWithSession(session){
  if(!session||!session.user)return;
  /* Re-entrancy guard: the auth-state event and an explicit sign-in handler
     can deliver the SAME session in the same tick, enter exactly once, so
     profile/ledger loads and enterApp never run twice for one session. */
  if(window.__sbEnterLock===session.user.id)return;
  window.__sbEnterLock=session.user.id;
  try{
  const user=session.user,uid=user.id,email=(user.email||"").toLowerCase();
  const meta=user.user_metadata||{};
  /* USER SWITCH: a different account signing in on this same page must
     never inherit the previous account's per-session flags or form state, the gift-inbox "done" flag, the personal-code persistence flags and
     the cached invite rows all belong to the OLD account, and the
     transient forms (course search, add-a-friend, store gift pick) are
     cleared so nothing of one user's session leaks into another's. */
  if(window.__ilLastUid&&window.__ilLastUid!==uid){
    try{SB_GIFT_NOTIF_DONE=false;}catch(e){}
    try{SB_PCODE_DONE=false;SB_PCODE_ON_SERVER=false;SB_PCODE_META_DONE=false;}catch(e){}
    try{SB_INV_CODES=null;SB_INV_ROWS=null;SB_INV_FETCH_AT=0;}catch(e){}
    try{_streakClaimedDays.clear();}catch(e){}
    try{if(typeof window.__clearTransientForms==="function")window.__clearTransientForms();}catch(e){}
  }
  window.__ilLastUid=uid;
  /* FAILURE ISOLATION: every hydration step below is individually guarded, a step that throws logs and the chain CONTINUES. The streak claim and
     the gift-notification fetch at the end of this function must run no
     matter which earlier step failed; nothing here may abort the chain. */
  let prof=null;
  try{prof=await sbFetchProfile(uid);}catch(e){if(window.console)console.warn("[enter] profile fetch failed, continuing:",e);}
  /* BANNED GATE: checked on every session load and restore, before any
     hydration or entry. The profile row carries the flag; if the profile
     read itself failed, the am_i_banned RPC is the fallback check. A banned
     account sees the suspension notice and is signed out, it never enters. */
  let bannedNow=!!(prof&&prof.banned),banReason=(prof&&prof.banned_reason)||"";
  if(!prof){try{const br=await sbCall(SB.rpc("am_i_banned"));if(br&&!br.error&&br.data===true)bannedNow=true;}catch(e){}}
  if(bannedNow){
    try{showBannedGate(banReason);}catch(e){}
    try{await SB.auth.signOut();}catch(e){}
    return;
  }
  const role=prof?(prof.role||"student"):(isOwnerEmail(email)?"owner":"student");
  const dispName=(prof&&prof.display_name)||meta.display_name||firstName(email.split("@")[0]);
  /* local shadow record: every existing screen (settings, profile card, owner
     panel, teacher space) reads ACCOUNTS, the shadow is filled FROM the server
     and every edit is written back TO the server by the hooks below. */
  /* this device's last saved standing progress for THIS account, captured
     before the shadow is rebuilt: if the server ledger sum comes back
     LOWER (gains whose ledger writes had not landed when the last
     session ended), the hydration below keeps the higher standing
     total and re-queues the difference, so the balance a learner
     was already shown can never fall at sign-in. */
  const localSnapXp=(()=>{try{const p=ACCOUNTS[email]&&ACCOUNTS[email].progress;return (p&&typeof p.xp==="number"&&p.xp>0)?p:null;}catch(e){return null;}})();
  /* this device's saved COMPLETIONS for this account, captured beside the
     standing XP above: a completion whose progress row never landed on
     the server (the row write was repaired in stages, wrong columns,
     then nulls, then the upsert, and a completion recorded before its
     repair simply has no row) still stands in this snapshot, and
     hydration used to discard it with the rest of the snapshot, so the
     experiment came back unbadged although it was finished on this
     device and its XP had been credited. The union after the progress
     read below merges these completions into the hydrated state and
     re-syncs them, so the badge heals on this device and the row
     finally lands for every other device too. */
  const localSnapDone=(()=>{try{const p=ACCOUNTS[email]&&ACCOUNTS[email].progress;if(!p)return null;
    const dn=Array.isArray(p.done)?p.done.map(x=>+x).filter(x=>isFinite(x)&&x>0):[];
    if(!dn.length)return null;
    return {done:dn,best:(p.best&&typeof p.best==="object")?p.best:{},hist:Array.isArray(p.hist)?p.hist:[]};
  }catch(e){return null;}})();
  ACCOUNTS[email]={name:dispName,nameEn:dispName,email:email,phone:meta.phone||"",dob:meta.dob||"",role:role,progress:freshProgress(),
    profile:{pic:(prof&&prof.avatar_url)||"",nick:(prof&&prof.nickname)||"",about:(prof&&prof.about)||"",frame:(prof&&prof.frame)||"",title:(prof&&prof.title_key)||"",theme:(prof&&prof.theme_key)||"",orbiGlow:(prof&&prof.orbi_glow)||"natural",orbiFx:(prof&&prof.orbi_effect)||"",avatarFx:(prof&&prof.avatar_fx)||""},courses:[],_uid:uid,_server:true};
  try{if(typeof applyAccentTheme==="function")applyAccentTheme((prof&&prof.theme_key)||"");}catch(e){}
  SESSION={mode:role==="owner"?"owner":"user",email:email,guestLeft:0,guestTimer:null,expired:false,server:true,uid:uid};
  try{if(typeof orbiLookSync==="function")orbiLookSync();}catch(e){}
  if(role==="owner"){CURRENT_USER.name=OWNER_ADMIN.name;CURRENT_USER.nameEn=OWNER_ADMIN.nameEn;}
  else{CURRENT_USER.name=firstName(dispName);CURRENT_USER.nameEn=firstName(dispName);}
  setGreeting();
  /* ledgers -> balance + dated log (the boards' single source) */
  const fp=freshProgress();
  window.__sbStreakBlocked=false;window.__sbProgressBlocked=false;SB_SESSION_GAINS=0;SB_REHYDRATE_TRIED=false;
  fp.invitedBy=meta.invited_by||null;fp.invRewarded=!!meta.inv_rewarded;
  try{
    /* the live xp_ledger table has exactly (id, user_id, amount, reason,
       created_at): naming any other column makes PostgREST reject the whole
       read, which silently zeroed the restored balance on every sign-in */
    const xlData=await sbReadRows(()=>SB.from("xp_ledger").select("amount,reason,created_at").eq("user_id",uid).order("created_at",{ascending:true}).limit(4000));
    if(xlData){fp.xpLog=xlData.map(r=>({t:new Date(r.created_at).getTime()||0,amt:r.amount||0,why:r.reason||"lab"}));fp.xp=fp.xpLog.reduce((s,e)=>s+e.amt,0);
      /* MONOTONIC GUARD (same rule as sbRehydrateLedgers): the
         ledger total may raise the balance, never lower it below
         this device's saved standing total for the account. */
      if(localSnapXp&&localSnapXp.xp>fp.xp){
        const delta=localSnapXp.xp-fp.xp;
        fp.xp=localSnapXp.xp;
        if(Array.isArray(localSnapXp.xpLog)&&localSnapXp.xpLog.length)fp.xpLog=localSnapXp.xpLog;
        /* No "sync" minting: unlanded gains retry as their original
           validated events; a bare balance difference is not an earning. */
        setTimeout(()=>{try{sbFlushXP();}catch(e){}},900);
      }
    }
    else window.__sbStreakBlocked=true; /* ledger unreadable: enter, but never claim the streak blind */
  }catch(e){}
  try{
    const glData=await sbReadRows(()=>SB.from("gems_ledger").select("amount,reason,created_at").eq("user_id",uid).limit(4000));
    if(glData){fp.gems=glData.reduce((s,r)=>s+(r.amount||0),0);
      /* tier-promotion idempotency FROM THE LEDGER ITSELF: every past
         tier_up:<tier> row in the player's OWN gems ledger marks that
         tier as already paid, so hydration never pays it twice */
      fp.tierPaid=glData.filter(r=>r&&typeof r.reason==="string"&&r.reason.indexOf("tier_up:")===0).map(r=>r.reason.slice(8));
      fp._streakGemDays=glData.filter(r=>r.reason==="streak"&&r.created_at).map(r=>localDayNum(new Date(r.created_at).getTime()));}
    else window.__sbStreakBlocked=true;
  }catch(e){}
  /* per-experiment progress rows -> rings, bests, done set, curve population.
     Read back in the table's real columns (see sbProgressRow): best_score
     marks a completed lab, theory_read the theory visit, quiz_best the best
     test score. The per-experiment ring has no column of its own, so it is
     rebuilt from its exact components, theory 10 + the completion the best
     score entitles (clamp(best/2, 20, 50)) + test bonus (4 per correct,
     max 40) = the same 100 the ring counts during play. */
  try{
    const prData=await sbReadRows(()=>SB.from("progress").select("*").eq("user_id",uid).order("updated_at",{ascending:true}).limit(200));
    if(prData){const pr={data:prData};
      fp.done=[];fp.best={};fp.expXp={};fp.theoryRead={};fp.quiz={};fp.hist=[];
      let attTotal=0;
      pr.data.forEach(r=>{
        /* rows are written with 0 for "not yet" (see sbProgressRow), so a
           completed lab reads back as best_score > 0 or attempts > 0, and
           a taken test as quiz_best > 0: a theory-only row (0 / 0 /
           theory_read) must NOT come back as a completion or a taken test */
        const n=r.exp_id,hasBest=(typeof r.best_score==="number"&&(r.best_score>0||(typeof r.attempts==="number"&&r.attempts>0)));
        const hasQuiz=(typeof r.quiz_best==="number"&&r.quiz_best>0);
        if(hasBest){fp.done.push(n);fp.best[n]=r.best_score;fp.hist.push({n:n,sc:r.best_score});}
        if(r.theory_read)fp.theoryRead[n]=true;
        if(hasQuiz)fp.quiz[n]={best:r.quiz_best,bonus:Math.min(40,4*r.quiz_best)};
        const ring=(r.theory_read?10:0)+(hasBest?Math.max(20,Math.min(50,Math.round(r.best_score/2))):0)+(hasQuiz?Math.min(40,4*r.quiz_best):0);
        if(ring>0)fp.expXp[n]=Math.min(100,ring);
        attTotal+=(typeof r.attempts==="number")?r.attempts:(hasBest?1:0);
      });
      fp.attempts=attTotal;fp.accSum=fp.hist.reduce((s,h)=>s+h.sc,0);
    }
    else window.__sbProgressBlocked=true; /* progress unreadable: enter, but re-read it in the background (sbRehydrateLedgers) instead of showing 0/60 all session */
  }catch(e){}
  /* COMPLETION UNION (see localSnapDone above): completions this device
     already holds join the hydrated progress even when the server has
     no row for them; the healed numbers are queued for re-sync right
     after loadProgress below. A server row, when one exists, always
     wins on best score: the union only adds what the server lacks. */
  const healedNs=[];
  if(localSnapDone){
    try{
      if(!Array.isArray(fp.done))fp.done=[];
      if(!fp.best)fp.best={};
      if(!Array.isArray(fp.hist))fp.hist=[];
      localSnapDone.done.forEach(n=>{
        if(fp.done.indexOf(n)>=0)return;
        fp.done.push(n);healedNs.push(n);
        const lb=localSnapDone.best[n];
        if(typeof lb==="number"&&typeof fp.best[n]!=="number")fp.best[n]=lb;
        if(!fp.hist.some(h=>h&&h.n===n)){
          const lh=localSnapDone.hist.find(h=>h&&h.n===n&&typeof h.sc==="number");
          fp.hist.push({n:n,sc:lh?lh.sc:(typeof lb==="number"?lb:0)});
        }
        fp.attempts=(fp.attempts||0)+1;
        fp.accSum=(fp.accSum||0)+(typeof fp.best[n]==="number"?fp.best[n]:0);
        const ring=Math.max(20,Math.min(50,Math.round((typeof fp.best[n]==="number"?fp.best[n]:0)/2)));
        if(!fp.expXp)fp.expXp={};
        fp.expXp[n]=Math.max(fp.expXp[n]||0,ring);
      });
    }catch(e){}
  }
  /* store purchases (own rows via RLS): owned frames/titles/themes/bundles,
     shields held and daily extras bought today all derive from these rows, the store, the vault («خزنتي»), the streak shield and the daily-extra
     offer read them through the helpers in the store section */
  try{
    const pu=await sbCall(SB.from("purchases").select("item_key,price,created_at").eq("user_id",uid).order("created_at",{ascending:true}).limit(500));
    if(!pu.error&&Array.isArray(pu.data))SB_PURCHASES=pu.data;
  }catch(e){}
  /* my invite codes as stored on the server. The live invites table is
     exactly (code, inviter, used_by, created_at): the old read named
     inviter_id / friend_email / status / id, none of which exist, so it
     failed on every sign-in. A code row carries no per-friend email to
     rebuild the directed-invite list from (that list lives in-session);
     what must survive sign-in is WHICH codes the server already holds, so
     the persist step never re-inserts a code it just read back. The
     personal code itself is restored by the metadata step below. */
  try{
    const iv=await sbCall(SB.from("invites").select("code,inviter,used_by,created_at").eq("inviter",uid).order("created_at",{ascending:true}).limit(50));
    if(!iv.error&&iv.data){try{SB_INV_CODES=new Set(iv.data.map(r=>r.code));SB_INV_ROWS=iv.data;SB_INV_FETCH_AT=Date.now();}catch(e){}}
  }catch(e){}
  /* The personal invite code has a SECOND server home: the account's own
     auth metadata: the same channel that already carries invited_by and
     inv_rewarded. If the invites row is missing (whatever kept it from being
     written), the metadata copy is read back instead, so the code a user
     sees can never change between logins. If the row exists and metadata
     disagrees, metadata is healed to the row's code: the row is what a
     friend's registration resolves against. */
  try{
    if(fp.pcode){
      if(meta.pcode!==fp.pcode){
        try{SB_PCODE_META_DONE=true;}catch(e){}
        SB.auth.updateUser({data:{pcode:fp.pcode}}).catch(()=>{try{SB_PCODE_META_DONE=false;}catch(e){}});
      }else{try{SB_PCODE_META_DONE=true;}catch(e){}}
    }else if(meta.pcode&&/^IL-[A-Z0-9]{6}$/.test(meta.pcode)){
      fp.pcode=meta.pcode;
    }
  }catch(e){}
  /* login-streak state rebuilt from the ledgers themselves: every past daily
     claim left exactly one 'streak' row: in xp_ledger on cycle days 1–6, in
     gems_ledger on day 7: so the current run is the run of consecutive local
     days ending at the latest claim. No separate streak storage to drift. */
  try{
    const daySet=new Set();
    (fp.xpLog||[]).forEach(e=>{if(e&&(e.why==="streak"||e.why==="streak_shield")&&e.t)daySet.add(localDayNum(e.t));});
    (fp._streakGemDays||[]).forEach(d=>daySet.add(d));
    /* merge this browser's synchronous streak-claim marker (written by
       checkLoginStreak at the moment of the claim, before the gain was
       queued): a day claimed here whose debounced ledger write has not
       landed yet still counts as already claimed, so a second entry in
       this browser can never re-claim it. The marker holds one day number
      , on a later day it is simply an old day in the set, and a fresh
       claim proceeds whenever the ledger state also says unclaimed. */
    try{const mkDay=parseInt(localStorage.getItem("il_streak_claim_"+uid),10);if(isFinite(mkDay))daySet.add(mkDay);}catch(e){}
    fp.streak=streakStateFromDays(daySet);
  }catch(e){}
  delete fp._streakGemDays;
  if(window.__sbStreakBlocked||window.__sbProgressBlocked)sbRehydrateLedgers(uid);
  ACCOUNTS[email].progress=JSON.parse(JSON.stringify(fp));
  try{loadProgress(JSON.parse(JSON.stringify(fp)));}catch(e){if(window.console)console.warn("[enter] progress load failed, continuing:",e);}
  /* write the healed completions back to the server now that the live
     state carries them (sbProgressRow reads S, which loadProgress just
     filled): one sync per healed experiment, fire and forget, a
     failure here is retried by the pagehide/sign-out full sync. */
  if(healedNs.length){try{healedNs.forEach(n=>{sbSyncProgress(n);});}catch(e){}}
  /* enterApp is isolated too: if any screen render inside it throws, the
     streak claim, the gift inbox and the invite-row ensure below STILL run
    , a fresh account must never lose its day-1 streak or its gift popups
     because some unrelated decoration step failed during entry. */
  try{enterApp();}catch(e){if(window.console)console.warn("[enter] enterApp failed, continuing:",e);}
  /* the streak claim runs HERE, on its own, independent of enterApp's
     internals and of every profile-decoration step (its own guards, claimed-day set, hydration-block flag: keep it exactly-once) */
  try{checkLoginStreak();}catch(e){}
  /* STREAK WATCHDOG (defense in depth): ONE non-blocking timer per entry, never awaited, never delays entry. If the claim above was silently
     skipped for any reason, rescue it once, ~9 s later, but ONLY while
     this same account is still signed in (registered modes only, never
     guests) and ONLY when today's claim demonstrably has not run for
     this account: the per-account claim key is absent, the hydrated
     streak state does not already end today, and no streak-shield bridge
     for today is in flight. checkLoginStreak is idempotent through its
     own guards (per-account key, durable per-uid marker, ledger-derived
     state), so this can never double-claim, it only rescues a skip. */
  try{
    const wdUid=uid;
    setTimeout(()=>{
      try{
        if(typeof SESSION==="undefined"||!SESSION||SESSION.uid!==wdUid)return;
        if(SESSION.mode!=="user"&&SESSION.mode!=="owner")return;
        const wdToday=localDayNum();
        const wdKey=(SESSION.uid||SESSION.email||"")+"@"+wdToday;
        if(_streakClaimedDays.has(wdKey))return;
        if(S.streak&&S.streak.last===wdToday)return;
        if(window.__shieldTryDay===wdToday)return;
        checkLoginStreak();
      }catch(e){}
    },9000);
  }catch(e){}
  /* gift inbox: unread owner-gift notifications, shown once each, fully
     silent on any failure, and never for guests (this path is registered
     server sessions only) */
  try{sbCheckGiftNotifications();}catch(e){}
  /* the personal invite code row is ensured on the server at EVERY
     hydration: idempotent, conflict-tolerant, fully silent, so the code
     a user sees always resolves for a friend adding them by ID */
  try{sbEnsureInviteRow();}catch(e){}
  /* invite redemption retry at entry: hydration is complete and S now
     mirrors fp, so if this account registered with an invite code and the
     inviter was never credited (fp.invitedBy set, fp.invRewarded false),
     ask the server function to redeem it, in the background, never
     blocking entry; on 'ok' it marks S.invRewarded and persists the
     local account state */
  if(fp.invitedBy&&!fp.invRewarded)sbRedeemInvite();
  /* heavier extras load in the background, then refresh the affected screens */
  sbLoadExtras(uid,role).then(()=>{try{renderAll();}catch(e){}try{syncProfileUI();}catch(e){}try{renderTeacherHome();}catch(e){}}).catch(()=>{});
  }finally{if(window.__sbEnterLock===session.user.id)window.__sbEnterLock=null;}
}
async function sbLoadExtras(uid,role){
  if(role==="owner"){await sbLoadOwnerExtras();}
  /* teacher's own sent requests show under "my requests" */
  if(role==="teacher"){
    try{
      const rq=await sbCall(SB.from("exp_requests").select("*").eq("teacher_id",uid).order("created_at",{ascending:false}).limit(50));
      if(!rq.error&&rq.data)rq.data.forEach(r=>{EXP_REQUESTS.push({topic:r.topic,level:r.level,notes:r.notes||"",by:SESSION.email,byName:ACCOUNTS[SESSION.email].name||"",at:new Date(r.created_at).getTime()||Date.now(),_sb:true});});
    }catch(e){}
  }
  /* courses: only courses the server says this account may access (mine,
     joined, certificate holder, or everyone's for the owner). The RPC never
     returns another teacher's join code or any password hash. */
  try{
    const secure=await sbSecureRpc("list_my_courses",{});
    if(!secure.error&&Array.isArray(secure.data)){
      secure.data.forEach(row=>sbMergeServerCourse(row));
    }
  }catch(e){}
}
async function sbLoadOwnerExtras(){
  try{
    /* Full profiles (including e-mail) are owner-only through the RPC. */
    let profileRows=null;
    const secure=await sbSecureRpc("owner_list_profiles",{});
    if(!secure.error&&Array.isArray(secure.data))profileRows=secure.data;
    if(!profileRows)return;
    const pr={data:profileRows};
    SB_PROFILES_BY_ID={};pr.data.forEach(p=>{SB_PROFILES_BY_ID[p.id]=p;});
    const sums={};
    try{
      const xl=await sbCall(SB.from("xp_ledger").select("user_id,amount").limit(10000));
      if(!xl.error&&xl.data)xl.data.forEach(r=>{sums[r.user_id]=(sums[r.user_id]||0)+(r.amount||0);});
    }catch(e){}
    pr.data.forEach(p=>{
      const em=(p.email||"").toLowerCase();if(!em||em===SESSION.email)return;
      const prev=ACCOUNTS[em];
      ACCOUNTS[em]={name:p.display_name||em,nameEn:p.display_name||em,email:em,phone:"",dob:"",role:p.role||"student",progress:{xp:sums[p.id]||0},profile:{pic:p.avatar_url||"",nick:p.nickname||"",about:p.about||"",frame:p.frame||"",title:p.title_key||"",theme:p.theme_key||"",avatarFx:p.avatar_fx||""},courses:(prev&&prev.courses)||[],_uid:p.id,_server:true};
    });
    const rq=await sbCall(SB.from("exp_requests").select("*").order("created_at",{ascending:false}).limit(100));
    if(!rq.error&&rq.data){
      EXP_REQUESTS.splice(0,EXP_REQUESTS.length,...rq.data.map(r=>{const tp=SB_PROFILES_BY_ID[r.teacher_id]||{};return{topic:r.topic,level:r.level,notes:r.notes||"",by:(tp.email||"").toLowerCase(),byUid:r.teacher_id,byName:tp.display_name||"",at:new Date(r.created_at).getTime()||Date.now(),_sb:true};}));
    }
    /* promotion requests («رسائل الترقية»): every registered account's upgrade
       requests, newest first: same load pattern as exp_requests above */
    try{
      const pq=await sbCall(SB.from("promotion_requests").select("*").order("created_at",{ascending:false}).limit(100));
      if(!pq.error&&pq.data&&typeof PROMO_REQUESTS!=="undefined"&&Array.isArray(PROMO_REQUESTS)){
        PROMO_REQUESTS.splice(0,PROMO_REQUESTS.length,...pq.data.map(r=>{const tp=SB_PROFILES_BY_ID[r.user_id]||{};return{sid:r.id,kind:r.org_name?"org":"teacher",name:r.requester_name||tp.display_name||"",subject:r.org_name||r.subject||"",orgName:r.org_name||"",message:r.message||"",by:(tp.email||"").toLowerCase(),byName:tp.display_name||"",byUid:r.user_id,status:r.status||"pending",at:new Date(r.created_at).getTime()||Date.now(),_sb:true};}));
      }
    }catch(e){}
  }catch(e){}
}
/* ---------- XP / gems: every local gain is mirrored to the server ledger ---------- */
let SB_XP_QUEUE=[],sbFlushTimer=null,sbFlushFails=0;
let SB_SESSION_GAINS=0; /* gains since sign-in hydration, a late re-hydration must never clobber them */
function sbExpCtx(why){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
const _gainSb=gainXP;
const sbGainProgTimers={};
gainXP=function(amt,why){
  _gainSb(amt,why);
  if(!sbServerSession())return;
  SB_SESSION_GAINS++;
  const exp=sbExpCtx(why);
  /* a theory read or a graded test changes the per-experiment progress row
     (theory_read / quiz_best) even when the lab itself is never finished in
     this session: persist the row too, debounced so the local quiz/theory
     state has settled before it is read. The XP event claim goes FIRST:
     the server derives the once-only theory/test entitlement from the
     event itself, and sync_progress can never raise progress beyond it. */
  if(why==="theory"||why==="test"){
    const n=exp;
    if(n){if(sbGainProgTimers[n])clearTimeout(sbGainProgTimers[n]);sbGainProgTimers[n]=setTimeout(()=>{sbFlushXP().then(()=>sbSyncProgress(n)).catch(()=>{});},700);}
  }
  if((!amt||amt<=0)&&why!=="test")return;
  let score=null,extra=0;
  if(why==="lab"&&typeof window.__lastLabScore==="number"&&window.__lastLabExp===exp){score=window.__lastLabScore;extra=(typeof window.__lastLabExtra==="number")?window.__lastLabExtra:0;}
  if(why==="test"&&typeof window.__lastTestCorrect==="number"&&window.__lastTestExp===exp)score=window.__lastTestCorrect;
  SB_XP_QUEUE.push({amt:amt||0,why:why||"lab",exp:exp,score:score,extra:extra,eventId:sbEventId(),tries:0});
  if(sbFlushTimer)clearTimeout(sbFlushTimer);
  sbFlushTimer=setTimeout(()=>sbFlushXP(),400);
};
async function sbFlushXP(){
  if(!sbServerSession()||!SB_XP_QUEUE.length)return;
  if(sbFlushXP._busy){return sbFlushXP._busy;}
  sbFlushXP._busy=(async()=>{
  let items=SB_XP_QUEUE.splice(0,SB_XP_QUEUE.length);
  /* Duplicate streak items inside one batch collapse to the first; the
     server claim is also once-per-Cairo-day and idempotent by event id. */
  if(items.some(it=>it.why==="streak")){
    let seen=false;
    items=items.filter(it=>{if(it.why!=="streak")return true;if(seen)return false;seen=true;return true;});
  }
  const retry=[];
  for(const it of items){
    const secure=await sbSecureRpc("claim_xp_event",{
      p_event_id:it.eventId||sbEventId(),
      p_reason:it.why,
      p_amount:it.amt,
      p_exp_id:it.exp||null,
      p_score:(typeof it.score==="number")?it.score:null,
      p_daily_extra:it.extra||0
    });
    if(!secure.error){
      /* The server derives the lab/streak amount from its own progress;
         reconcile the local balance if it awarded a different amount. */
      const awarded=secure.data&&typeof secure.data.awarded==="number"?secure.data.awarded:null;
      if(awarded!==null&&awarded!==it.amt&&typeof S!=="undefined"){
        S.xp=Math.max(0,(S.xp||0)+(awarded-it.amt));
        try{saveCurrentAccount();}catch(e){}
        const xc=document.getElementById("xpChip");if(xc)xc.textContent=AR(S.xp)+" XP";
      }
      continue;
    }
    const m=String((secure.error&&secure.error.message)||secure.error||"");
    /* Permanent validation answers are dropped, never retried: the server
       has judged this event. Transient network/timeout answers keep the
       SAME event id for retry, so a claim that landed but whose response
       was lost cannot double-pay. */
    if(/invalid_|already_claimed|daily_|event_id_conflict|banned|not_signed_in/i.test(m)){
      if(window.console)console.warn("XP event rejected by server:",it.why,m);
      continue;
    }
    it.tries=(it.tries||0)+1;retry.push(it);
  }
  if(retry.length){
    sbFlushFails++;
    SB_XP_QUEUE=retry.concat(SB_XP_QUEUE);
    if(sbFlushTimer)clearTimeout(sbFlushTimer);
    sbFlushTimer=setTimeout(()=>sbFlushXP(),Math.min(60000,4000*sbFlushFails));
  }else sbFlushFails=0;
  /* Tier gems may have been waiting for this XP to land server-side. */
  try{if(typeof sbFlushGems==="function")sbFlushGems();}catch(e){}
  })();
  try{await sbFlushXP._busy;}finally{sbFlushXP._busy=null;}
}
/* never strand queued XP in memory: when the tab is hidden or the page is
   being closed, push the queue and the progress rows out immediately, gains made seconds before a close or a sign-out must still land */
try{
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){try{sbFlushXP();if(window.__ORB_FLUSH_BOOK_PROGRESS)window.__ORB_FLUSH_BOOK_PROGRESS();}catch(e){}}});
  window.addEventListener("pagehide",()=>{try{sbFlushXP();sbSyncAllProgress();if(window.__ORB_FLUSH_BOOK_PROGRESS)window.__ORB_FLUSH_BOOK_PROGRESS();}catch(e){}});
}catch(e){}
/* ---------- gems: server-derived event claims ----------
   The only client-originated gem gains are the day-7 streak prize and
   tier-promotion rewards. Both go through claim_gems_event, which derives
   the amount and once-only rule on the server; daily tasks, invites, store
   purchases, course unlocks and owner gifts already write through their
   own definer RPCs and never pass through here. */
const _gainGemsSb=(typeof gainGems==="function")?gainGems:null;
let SB_GEMS_QUEUE=[],sbGemsTimer=null,sbGemsFails=0;
async function sbFlushGems(){
  if(!sbServerSession()||!SB_GEMS_QUEUE.length)return;
  if(sbFlushGems._busy)return sbFlushGems._busy;
  sbFlushGems._busy=(async()=>{
    const items=SB_GEMS_QUEUE.splice(0,SB_GEMS_QUEUE.length);
    const retry=[];
    for(const it of items){
      const secure=await sbSecureRpc("claim_gems_event",{
        p_event_id:it.eventId||sbEventId(),p_reason:it.why,p_amount:it.amt
      });
      if(!secure.error)continue;
      const m=String((secure.error&&secure.error.message)||secure.error||"");
      /* A tier claim can arrive before the XP that crossed the tier has
         landed; that one answer is retryable, briefly. */
      if(/insufficient_xp_for_tier/i.test(m)&&(it.tries||0)<8){
        it.tries=(it.tries||0)+1;retry.push(it);continue;
      }
      if(/invalid_|already_claimed|not_due|event_id_conflict|banned|not_signed_in|insufficient_xp/i.test(m)){
        if(window.console)console.warn("Gems event rejected by server:",it.why,m);
        continue;
      }
      it.tries=(it.tries||0)+1;retry.push(it);
    }
    if(retry.length){
      sbGemsFails++;
      SB_GEMS_QUEUE=retry.concat(SB_GEMS_QUEUE);
      if(sbGemsTimer)clearTimeout(sbGemsTimer);
      sbGemsTimer=setTimeout(()=>sbFlushGems(),Math.min(60000,3000*sbGemsFails));
    }else sbGemsFails=0;
  })();
  try{await sbFlushGems._busy;}finally{sbFlushGems._busy=null;}
}
if(_gainGemsSb){
  gainGems=function(amt,why){
    _gainGemsSb(amt,why);
    if(!sbServerSession()||!amt||amt<=0)return;
    SB_GEMS_QUEUE.push({amt:amt,why:why||"streak",eventId:sbEventId(),tries:0});
    if(sbGemsTimer)clearTimeout(sbGemsTimer);
    sbGemsTimer=setTimeout(()=>sbFlushGems(),500);
  };
}
/* ---------- per-experiment progress rows ---------- */
function sbProgressRow(n){
  /* the live progress table has exactly (user_id, exp_id, best_score,
     attempts, theory_read, quiz_best, updated_at). The previous row shape
     named three columns that do not exist (xp_earned / best_accuracy /
     completed), so PostgREST rejected every upsert and NO experiment
     progress ever reached the server, a sign-out brought everything back
     as untouched.
     EVERY column is sent with a concrete value at EVERY sync stage: the
     numeric columns are NOT NULL on the server, so a theory-stage sync
     (no lab score yet) or a lab sync (no test yet) that sent null for
     best_score / quiz_best was refused with Postgres 23502 and the row
     never landed: the API logs show exactly that rejection. "Not yet"
     is therefore carried by 0: a finished lab always has attempts >= 1
     (forced below) and usually a positive best_score, a theory-only
     visit has attempts 0 with theory_read set, and sign-in hydration
     reads completion back as (best_score > 0 || attempts > 0) and a
     taken test as quiz_best > 0: the same distinctions the nulls used
     to carry, with no null ever on the wire. */
  const hasBest=(typeof S!=="undefined"&&S.best&&typeof S.best[n]==="number");
  let att=0;
  try{if(Array.isArray(S.hist))att=S.hist.filter(h=>h&&h.n===n).length;}catch(e){}
  if(hasBest&&att<1)att=1;
  return {user_id:SESSION.uid,exp_id:n,
    best_score:hasBest?S.best[n]:0,
    attempts:att,
    theory_read:!!(typeof S!=="undefined"&&S.theoryRead&&typeof S.theoryRead.has==="function"&&S.theoryRead.has(n)),
    quiz_best:(typeof S!=="undefined"&&S.quiz&&S.quiz[n]&&typeof S.quiz[n].best==="number")?S.quiz[n].best:0,
    updated_at:new Date().toISOString()};
}
/* ONE progress-row write through the sync_progress RPC: the server
   upserts its own row and derives completion from the values sent. */
async function sbWriteProgressRow(n){
  if(!sbServerSession()||!n)return false;
  const row=sbProgressRow(n);
  const secure=await sbSecureRpc("sync_progress",{
    p_exp_id:n,p_best_score:row.best_score,p_attempts:row.attempts,
    p_theory_read:row.theory_read,p_quiz_best:row.quiz_best
  });
  if(!secure.error)return true;
  if(window.console)console.warn("progress sync rejected for exp "+n+":",secure.error);
  return false;
}
async function sbSyncProgress(n){
  if(!sbServerSession()||!n)return;
  if(await sbWriteProgressRow(n))return;
  await new Promise(r=>setTimeout(r,1200));
  await sbWriteProgressRow(n);
}
async function sbSyncAllProgress(){
  if(!sbServerSession())return;
  const ns=new Set();
  try{
    if(typeof expXpMap!=="undefined"&&expXpMap)Object.keys(expXpMap).forEach(k=>ns.add(+k));
    if(S.done)S.done.forEach(n=>ns.add(n));
    if(S.best)Object.keys(S.best).forEach(k=>ns.add(+k));
  }catch(e){}
  if(!ns.size)return;
  for(const n of Array.from(ns))await sbWriteProgressRow(n);
}
const _ceSb=completeExp;
completeExp=function(exp,score,explain){
  _ceSb(exp,score,explain);
  if(sbServerSession()){
    /* redemption runs AFTER this completion's progress row has synced, the server function only answers 'ok' once a completed experiment
       exists server-side: and is retried on every completion until the
       inviter has been credited (sbRedeemInvite guards the rest) */
    sbFlushXP().then(()=>sbSyncProgress(exp.n)).then(()=>sbRedeemInvite()).catch(()=>{});
  }
};
const _bumpSb=(typeof bumpExpXp==="function")?bumpExpXp:null;
if(_bumpSb){
  const sbProgTimers={};
  bumpExpXp=function(n,amt){
    _bumpSb(n,amt);
    if(!sbServerSession()||!n)return;
    if(sbProgTimers[n])clearTimeout(sbProgTimers[n]);
    sbProgTimers[n]=setTimeout(()=>{sbFlushXP().then(()=>sbSyncProgress(n)).catch(()=>{});},600);
  };
}
/* ---------- invite redemption, paid by the server function ----------
   Crediting the inviter means writing into ANOTHER user's gems ledger,
   which row-level security forbids from the client, so redemption goes
   through the security-definer function public.redeem_invite() instead.
   Called by the invited user's own client, it validates the caller's
   signup metadata (invited_by code, inv_rewarded flag), requires at least
   one completed experiment in progress, then atomically marks the invite
   used, inserts the inviter's +100 gems 'invite' row, and sets the
   caller's inv_rewarded metadata. Idempotent: it answers 'ok' exactly
   once, 'already' afterwards, and 'notyet' before the first completion.
   Every failure and non-'ok' answer is silent: a later sign-in or
   completion simply retries. */
let SB_INV_DONE=false;
async function sbRedeemInvite(){
  if(!sbServerSession()||SB_INV_DONE)return;
  if(!S.invitedBy)return;
  if(S.invRewarded){SB_INV_DONE=true;return;}
  try{
    const r=await sbCall(SB.rpc("redeem_invite"));
    if(r&&!r.error&&(r.data==="ok"||r.data==="already")){
      SB_INV_DONE=true;S.invRewarded=true;
      saveCurrentAccount();
    }
    /* 'notyet' or a failed call: leave unmarked so the next completion
       or sign-in asks again */
  }catch(e){}
}
/* ---------- the personal invite code: ONE permanent code per account ----------
   Stability is guaranteed by three layers, so no single server hiccup can
   ever change a user's code again:
   1) READ BACK FIRST: sbEnterWithSession loads the code from the invites
      table's personal row, falling back to the account's auth metadata.
   2) DERIVED, NOT RANDOM: a code minted for a server account is derived
      deterministically from the account id (sbDerivedCode): re-deriving on
      any later login yields the identical code, even if every write failed.
   3) WRITTEN TO BOTH HOMES, the code is stored in the invites table (the
      row a friend's registration resolves against) AND in auth metadata
      (writable by the account itself, independent of table policies).
   The flags below record what the server already holds, so a code that was
   just read back is never re-inserted (the old wrapper re-inserted on every
   page load and churned on the duplicate-key error forever). */
let SB_PCODE_DONE=false,SB_PCODE_ON_SERVER=false,SB_PCODE_META_DONE=false,SB_PCODE_BUSY=false;
let SB_INV_CODES=null; /* every invite code the server already holds for this account (filled at sign-in) */
let SB_INV_ROWS=null; /* the same rows in full ({code, used_by, created_at}): the Settings invite section reads redemption truth from these in server mode */
let SB_INV_NAMES={}; /* used_by uid -> display name, for redeemed-invite rows */
let SB_INV_FETCH_AT=0; /* last server invite-rows refresh (ms): renderInvites re-reads at most every 20s */
function sbDerivedCode(){
  if(!sbServerSession()||!SESSION.uid)return null;
  const A="ABCDEFGHJKMNPQRSTUVWXYZ23456789",s=String(SESSION.uid);
  let h=2166136261>>>0;
  for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}
  let c="IL-",x=h;
  for(let i=0;i<6;i++){x=(Math.imul(x,1103515245)+12345)>>>0;c+=A[x%A.length];}
  return c;
}
async function sbPersistPersonalCode(){
  if(!sbServerSession()||!S.pcode||SB_PCODE_DONE||SB_PCODE_BUSY)return;
  SB_PCODE_BUSY=true;
  try{
    /* the sign-in read-back already knows every code the server holds for
       this account: if this one is among them, the row step is done */
    if(!SB_PCODE_ON_SERVER&&SB_INV_CODES&&SB_INV_CODES.has(S.pcode))SB_PCODE_ON_SERVER=true;
    if(!SB_PCODE_META_DONE){
      try{const r=await sbCall(SB.auth.updateUser({data:{pcode:S.pcode}}));SB_PCODE_META_DONE=!(r&&r.error);}catch(e){}
    }
    if(!SB_PCODE_ON_SERVER){
      /* EXISTENCE BEFORE INSERTION: the server may already hold this code
         (written by an earlier session whose sign-in read-back failed, so
         the cached code set above came back empty). POSTing it again only
         earns a duplicate-key 409 in the API logs on every login, the
         row is therefore looked up FIRST, and a row that is already this
         account's own IS the persisted state: done, silently, no POST. */
      let held=null;
      try{const ex=await sbCall(SB.from("invites").select("inviter").eq("code",S.pcode).limit(1));if(!ex.error&&ex.data)held=ex.data;}catch(e){}
      if(held&&held.length&&held[0].inviter===SESSION.uid){
        SB_PCODE_ON_SERVER=true;try{if(SB_INV_CODES)SB_INV_CODES.add(S.pcode);}catch(e){}
      }else if(held&&held.length){
        /* the derived code belongs to another account (hash collision):
           mint a fresh random code, store it in both homes instead,
           and re-render so the card shows the final code */
        S.pcode=newInviteCode();saveCurrentAccount();SB_PCODE_META_DONE=false;
        try{const r2=await sbCall(SB.auth.updateUser({data:{pcode:S.pcode}}));SB_PCODE_META_DONE=!(r2&&r2.error);}catch(e){}
        const ins2=await sbCall(SB.from("invites").insert({code:S.pcode,inviter:SESSION.uid})).catch(e=>({error:e}));
        if(!ins2.error)SB_PCODE_ON_SERVER=true;
        if(typeof renderInvites==="function")renderInvites();
      }else if(held){
        /* confirmed absent: the one case that may insert */
        const ins=await sbCall(SB.from("invites").insert({code:S.pcode,inviter:SESSION.uid})).catch(e=>({error:e}));
        if(!ins.error){SB_PCODE_ON_SERVER=true;try{if(SB_INV_CODES)SB_INV_CODES.add(S.pcode);}catch(e){}}
        else{
          /* refused anyway (a race or a policy): verify ownership once, our own row means the code is persisted, whatever the POST said */
          try{const ex2=await sbCall(SB.from("invites").select("inviter").eq("code",S.pcode).limit(1));
            if(!ex2.error&&ex2.data&&ex2.data.length&&ex2.data[0].inviter===SESSION.uid)SB_PCODE_ON_SERVER=true;}catch(e){}
        }
      }
      /* held===null: the existence read itself failed, stay unmarked and
         let a later render retry, rather than POST blind into a 409. */
    }
    if(SB_PCODE_META_DONE&&SB_PCODE_ON_SERVER)SB_PCODE_DONE=true;
  }finally{SB_PCODE_BUSY=false;}
}
/* ---------- the personal invite row, ENSURED at every hydration ----------
   sbPersistPersonalCode above is deliberately conservative: when its
   existence READ fails it refuses to POST blind (to avoid 409 churn), so a
   fresh account whose read-back hiccuped could be left with a code that is
   displayed but has NO row in public.invites, and find_user_by_code can
   then never resolve it. This ensure closes that class of failure: it runs
   at every signed-in hydration, inserts my (inviter, code) row if the
   sign-in read-back did not already prove it is there, treats a
   duplicate-key conflict as the ensured state (the row exists: that is
   the whole point), and is fully silent on any error. It never blocks or
   gates anything else in the entry chain. */
async function sbEnsureInviteRow(){
  try{
    if(!sbServerSession())return;
    const code=(typeof ensurePersonalCode==="function")?ensurePersonalCode():(typeof S!=="undefined"?S.pcode:null);
    if(!code)return;
    if(SB_INV_CODES&&SB_INV_CODES.has(code)){SB_PCODE_ON_SERVER=true;return;}
    try{
      /* existence before insertion, same discipline as
         sbPersistPersonalCode: a code the server already holds for
         this account is the persisted state, and re-posting it
         only earns a duplicate-key 409 on every sign-in */
      const ex=await sbCall(SB.from("invites").select("inviter").eq("code",code).limit(1));
      if(ex&&!ex.error&&ex.data&&ex.data.length&&ex.data[0].inviter===SESSION.uid){
        SB_PCODE_ON_SERVER=true;try{if(SB_INV_CODES)SB_INV_CODES.add(code);}catch(e){}
        return;
      }
      if(ex&&!ex.error&&ex.data&&ex.data.length)return; /* held by someone else */
      const r=await sbCall(SB.from("invites").insert({code:code,inviter:SESSION.uid}));
      if(r&&!r.error){SB_PCODE_ON_SERVER=true;try{if(SB_INV_CODES)SB_INV_CODES.add(code);}catch(e){}}
      /* an error here: duplicate key included, means the row is already
         held by the server or the write was refused; either way this step
         stays silent and never retries noisily within the same entry */
    }catch(e){/* silent by design */}
  }catch(e){/* silent by design */}
}
const _riSb=(typeof renderInvites==="function")?renderInvites:null;
if(_riSb){
  renderInvites=function(){
    _riSb();
    sbPersistPersonalCode();
  };
}
(function(){
  const gen=document.getElementById("invGenBtn");
  if(gen)gen.addEventListener("click",()=>{
    if(!sbServerSession())return;
    const last=Array.isArray(S.invites)?S.invites[S.invites.length-1]:null;
    if(last&&!last._sb){
      last._sb=true;
      /* a code the sign-in read-back already found on the server is never
         re-inserted (that POST could only come back a duplicate-key 409) */
      if(SB_INV_CODES&&SB_INV_CODES.has(last.code))return;
      sbCall(SB.from("invites").insert({code:last.code,inviter:SESSION.uid})).catch(()=>{});
    }
  });
})();
/* ---------- profile edits go to the profiles table ---------- */
(function(){
  const sv=document.getElementById("pfSave");
  if(sv)sv.addEventListener("click",()=>{
    if(!sbServerSession())return;
    const a=(typeof profAccount==="function")?profAccount():null;
    const p=(typeof profOf==="function")?profOf():null;
    if(!a||!a._uid||!p)return;
    sbCall(SB.from("profiles").update({display_name:a.name,nickname:p.nick||null,about:p.about||null,avatar_url:p.pic||null}).eq("id",a._uid)).catch(()=>{});
  });
})();
/* ---------- teacher courses & experiment requests ---------- */
(function(){
  /* Course creation itself lives in the course-zone handler, which calls
     create_course (teacher/owner role checked on the server) and only then
     shows the final join code. No direct courses insert exists here. */
  document.addEventListener("click",e=>{
    const b=e.target&&e.target.closest?e.target.closest("[data-tcdel]"):null;
    if(!b||!sbServerSession())return;
    const cs=(typeof myCourses==="function")?myCourses():[];
    const c=cs.find(x=>x.id===+b.dataset.tcdel);
    if(c&&c.sid)sbDeleteServerCourse(c);
  });
  const sd=document.getElementById("trSend");
  if(sd)sd.addEventListener("click",()=>{
    if(!sbServerSession())return;
    const last=EXP_REQUESTS[EXP_REQUESTS.length-1];
    if(last&&!last._sb&&last.by===SESSION.email){
      last._sb=true;
      sbCall(SB.from("exp_requests").insert({teacher_id:SESSION.uid,topic:last.topic,level:last.level,notes:last.notes||"",status:"pending"})).catch(()=>{});
    }
  });
  /* owner role toggles run through the server function owner_set_role.
     profiles has NO owner UPDATE policy for other people's rows (only
     self-update), so the old direct profiles.role write silently matched
     0 rows: the panel showed the new role while the server never saved
     it. The RPC accepts only 'student' | 'teacher', a demotion is sent
     as 'student', never the panel's local 'user' label. The button's own
     handler has already flipped acc.role optimistically by the time this
     delegated listener runs, so on ANY server error the owner gets a
     clear alert and the shown role is restored to its real value,
     re-read from the server (falling back to the pre-toggle value only
     if that re-read itself fails). */
  document.addEventListener("click",e=>{
    const b=e.target&&e.target.closest?e.target.closest("[data-roletgl]"):null;
    if(!b||!sbServerSession())return;
    const acc=ACCOUNTS[b.dataset.roletgl];
    if(!acc||!acc._uid||acc.role==="owner")return;
    const pRole=acc.role==="teacher"?"teacher":"student";
    (async()=>{
      let rpcErr=null;
      try{
        const r=await sbCall(SB.rpc("owner_set_role",{p_user:acc._uid,p_role:pRole}));
        if(!r||r.error)rpcErr=(r&&r.error)||new Error("owner-set-role-empty");
      }catch(err){rpcErr=err;}
      if(!rpcErr)return;
      const msg=T("تعذّر تغيير الدور على السيرفر، التغيير ما اتحفظش، والدور المعروض رجع لقيمته الحقيقية من السيرفر. حاول مرة أخرى.","Could not change the role on the server, the change was not saved, and the shown role was restored to its real value from the server. Please try again.");
      if(typeof toast==="function"){try{toast(msg,true);}catch(_){}}
      let real=null;
      try{
        const pr=await sbCall(SB.from("profiles").select("role").eq("id",acc._uid).single());
        if(pr&&!pr.error&&pr.data&&pr.data.role)real=pr.data.role;
      }catch(_){}
      acc.role=real==="teacher"?"teacher":real==="owner"?"owner":real?"user":(pRole==="teacher"?"user":"teacher");
      try{fillOwnerPanel();}catch(_){}
    })();
  });
})();
/* ---------- real leaderboard: all users, aggregated on the server ----------
   xp_ledger is readable own-rows-only under RLS, so summing it client-side
   can only ever see the signed-in user. The boards are therefore built from
   the security-definer RPC get_leaderboard(period): one row per user with
   user_id, display_name, nickname, avatar_url, role and that period's XP
   ('weekly' | 'monthly' | 'all'). If an RPC call fails, sbPaintBoard falls
   back to the existing local rendering for that board. */
let SB_BOARD_RPC={};
const _rbSb=renderBoard;
renderBoard=function(){
  _rbSb();
  /* guests see the real board too: get_leaderboard is a security-definer RPC
     callable with the anon key, so sbPaintBoard runs in guest mode as well.
     It still falls back to the local rendering above whenever the RPC fails
     or times out, and a guest's uid matches no server row, so no guest is
     ever highlighted or injected as a board row. */
  sbPaintBoard();
};
function sbAvatarFor(p,px){
  const frame=(typeof frameResolve==="function")?frameResolve(p&&p.frame,p&&p.role):"";
  const wrap=(h)=>(typeof frameWrap==="function")?frameWrap(h,frame,px):h;
  const fx=(typeof avatarFxWrap==="function")?(h)=>avatarFxWrap(h,p&&p.avatar_fx):(h)=>h;
  if(p&&p.avatar_url)return fx(wrap(`<img class="avatar" style="width:${px}px;height:${px}px" src="${escHTML(p.avatar_url)}" alt="">`));
  const nm=p?((p.nickname||p.display_name||"").trim()):"";
  return fx(wrap(`<span class="avatar letter" style="width:${px}px;height:${px}px;font-size:${Math.max(11,Math.round(px*.48))}px">${escHTML(nm.charAt(0)||"؟")}</span>`));
}
/* Any-user avatar from a plain (name, picture) pair: used wherever users see
   each other outside the leaderboard (owner dashboard rows, teacher course
   member lists). A user with no photo gets an elegant initials
   disc: the first letter of the display name on a colour derived stably
   from the name itself, so the same person always wears the same colour. */
function anyAvatarHTML(name,pic,px,frame,fx){
  px=px||30;
  const wrap=(h)=>(typeof frameWrap==="function")?frameWrap(h,frame||"",px):h;
  const fxw=(h)=>(typeof avatarFxWrap==="function")?avatarFxWrap(h,fx):h;
  if(pic)return fxw(wrap(`<img class="avatar" style="width:${px}px;height:${px}px" src="${escHTML(pic)}" alt="">`));
  const nm=String(name||"").trim();
  let hue=174;for(let i=0;i<nm.length;i++)hue=(hue*31+nm.charCodeAt(i))%360;
  return fxw(wrap(`<span class="avatar letter" style="width:${px}px;height:${px}px;font-size:${Math.max(11,Math.round(px*.48))}px;background:hsl(${hue},52%,42%)">${escHTML(nm.charAt(0)||"؟")}</span>`));
}
/* branded skeleton for the standings board while the server rows are in
   flight: shown only when the local paint has no rows of its own (the
   honest empty state would otherwise flash before the real board lands);
   a failed RPC repaints the local board exactly as before */
function boardSkeletonHTML(){
  const pod=p=>`<div class="pod ${p}"><div class="skl" style="width:34px;height:34px;border-radius:50%"></div><div class="skl" style="width:72%;height:12px;margin-top:8px"></div><div class="skl" style="width:46%;height:10px;margin-top:6px"></div></div>`;
  const row=`<div class="skl-row"><div class="skl" style="width:26px;height:26px;border-radius:50%"></div><div class="skl skl-line"></div><div class="skl" style="width:52px;height:12px"></div></div>`;
  return `<div class="podium" aria-hidden="true">${pod("p1")}${pod("p2")}${pod("p3")}</div>${row}${row}`;
}
async function sbPaintBoard(){
  const board=document.getElementById("weekBoard");if(!board)return;
  const period=rankPeriod==="week"?"weekly":rankPeriod==="month"?"monthly":"all";
  let data=null;
  const cached=SB_BOARD_RPC[period];
  if(cached&&Date.now()-cached.at<45000)data=cached.rows;
  else{
    if(!board.querySelector(".podium,.boardrow"))board.innerHTML=boardSkeletonHTML();
    try{
      const r=await sbCall(SB.rpc("get_leaderboard",{period:period}));
      if(r.error||!Array.isArray(r.data))throw (r.error||new Error("leaderboard"));
      data=r.data;SB_BOARD_RPC[period]={at:Date.now(),rows:data};
    }catch(e){
      /* RPC failed: fall back to the existing local rendering for this board
         (repaint it, so the board is never left showing a stale period) */
      try{_rbSb();}catch(e2){}
      return;
    }
  }
  if(!document.getElementById("weekBoard"))return;
  const since=rankPeriod==="all"?0:(rankPeriod==="week"?weekStartMs():monthStartMs());
  const mine=rankPeriod==="all"?S.xp:xpEarnedSince(since);
  let rows=safeMap(data,r=>{
    const me=r.user_id===SESSION.uid;
    const nm=((r.nickname||"").trim())||((r.display_name||"").trim());
    const name=nm||(me?displayName():T("طالب","Student"));
    return {uid:r.user_id,name:name,xp:+(r.xp||0),me:me,prof:r};
  });
  /* period boards list only players who actually earned in the period: the
     RPC returns one row per registered user, so on a fresh week/month every
     user would otherwise appear at 0 XP, a podium of zeros. The all-time
     board keeps all rows. (The footer earnings line below is computed from
     `mine` separately and is unaffected.) */
  if(period!=="all")rows=rows.filter(r=>r.xp>0);
  /* the signed-in player appears at their true rank by XP even when the RPC
     has no row for them in this period yet, but only with real earnings:
     a zero standing is not a board row, and an empty board stays honest */
  if(sbServerSession()&&mine>0&&!rows.some(r=>r.me))rows.push({uid:SESSION.uid,name:displayName(),xp:mine,me:true,prof:null});
  rows.sort((a,b)=>b.xp-a.xp);
  const medalC=["#d9a521","#9aa7ad","#b0793f"],medalN=["1","2","3"];
  const av=r=>r.me?((typeof avatarHTML==="function")?avatarHTML(26):""):sbAvatarFor(r.prof,26);
  const tier=r=>escHTML(rankOf(r.xp).cur[0]);
  const pod=safeMap(rows.slice(0,3),(r,i)=>`<div class="pod p${i+1} ${r.me?"me":""}"><span class="pmedal" style="background:${medalC[i]}2b;border:2px solid ${medalC[i]};color:${medalC[i]}">${medalN[i]}</span><div class="pname">${av(r)} ${escHTML(r.name)}${crownHTML(r.me?S.xp:r.xp)}${titleChipHTML(r.me?ownTitleKey():((r.prof&&r.prof.title_key)||""))}${r.me?' <span class="chip l0">'+T("أنت","You")+"</span>":""}</div><div class="pxp">${AR(r.xp)} XP</div><div class="small">${tier(r)}</div></div>`).join("");
  const rest=safeMap(rows.slice(3),(r,i)=>`<div class="boardrow ${r.me?"me":""}"><b style="width:26px">${AR(i+4)}</b><span class="grow">${av(r)} ${escHTML(r.name)}${crownHTML(r.me?S.xp:r.xp)}${titleChipHTML(r.me?ownTitleKey():((r.prof&&r.prof.title_key)||""))}${r.me?' <span class="chip l0">'+T("أنت","You")+"</span>":""} <span class="small">· ${tier(r)}</span></span><b>${AR(r.xp)} XP</b></div>`).join("");
  board.innerHTML=(rows.length?`<div class="podium">${pod}</div>`+rest:BOARD_EMPTY_HTML())+
   `<p class="small" style="margin-top:8px">${T("مكسبك في الفترة دي: ","Your earnings in this period: ")}<b>${AR(mine)} XP</b>${rankPeriod!=="all"?T("، ورصيدك الكلي منذ البداية: ",", and your all-time balance: ")+"<b>"+AR(S.xp)+" XP</b>":""}</p>`;
}
/* ---------- leaving to the login screen signs the server session out ---------- */
const _ssSb=showScreen;
showScreen=function(id){
  _ssSb(id);
  if(id==="scr-login"&&sbServerSession()){
    /* start the final writes FIRST, while SESSION still names the account
       (both builders read SESSION.uid synchronously), and only sign the
       server session out once they have settled, signing out in the same
       tick raced the flush, and the ledger insert could land after the
       token was revoked and be refused, losing the session's last gains.
       The guard keeps a fast re-login from being signed out by this
       delayed call. */
    /* book progress rides the same flush: its metadata write used to
       race this sign-out, so finishing a book bench and leaving at
       once lost the grade (book-bench tour 2, 2026-12-16) */
    const _flushBook=(typeof window.__ORB_FLUSH_BOOK_PROGRESS==="function")
      ?window.__ORB_FLUSH_BOOK_PROGRESS():Promise.resolve(true);
    const _flushOut=Promise.allSettled([sbFlushXP(),sbSyncAllProgress(),_flushBook]);
    SESSION={mode:"none",email:null,guestLeft:0,guestTimer:null,expired:false};
    window.__sbEnterLock=null;
    _flushOut.then(()=>{if(!SESSION||!SESSION.server){try{SB.auth.signOut();}catch(e){}}});
    try{loadProgress(freshProgress());}catch(e){}
    CURRENT_USER.name="محمد";CURRENT_USER.nameEn="Mohamed";
    try{setGreeting();}catch(e){}
  }
};
/* ---------- boot: restore a live server session; password-recovery links ---------- */
/* The screen the user was on when the page was refreshed (this tab only, sessionStorage, navigation state only, never user data). Snapshotted
   BEFORE any enterApp call can overwrite it, then re-applied after the
   session is restored, so a refresh returns the user to the very screen
   they left instead of dumping them on Home or, worse, the sign-in page. */
let SB_BOOT_OPEN=true,SB_AUTO_BUSY=false,SB_BOOT_SCREEN=null;
try{
  const _bs=sessionStorage.getItem("il_last_screen"),_be=sessionStorage.getItem("il_last_exp");
  if(_bs&&_bs!=="scr-login")SB_BOOT_SCREEN={id:_bs,exp:_be?parseInt(_be,10):null};
}catch(e){}
function sbRestoreScreen(w){
  if(!w||!w.id)return;
  try{if(window.__ilBootBeat)window.__ilBootBeat();}catch(e){}
  try{
    if(w.id==="scr-exp"){if(w.exp)openExp(w.exp);else showScreen("scr-exps");return;}
    showScreen(w.id);
  }catch(e){}
}
async function sbAutoEnter(session,wantScreen){
  if(!session||!session.user)return false;
  try{if(window.__ilBootBeat)window.__ilBootBeat();}catch(e){}
  if(typeof SESSION==="undefined"||!SESSION||SESSION.mode!=="none")return false;
  if(SB_AUTO_BUSY)return false;
  SB_AUTO_BUSY=true;
  try{
    await sbEnterWithSession(session);
    if(wantScreen&&SESSION&&SESSION.mode!=="none")sbRestoreScreen(wantScreen);
    return !!(SESSION&&SESSION.mode!=="none");
  }catch(e){return false;}
  finally{SB_AUTO_BUSY=false;}
}
if(SB){
  try{
    SB.auth.onAuthStateChange((ev,sess)=>{
      if(ev==="PASSWORD_RECOVERY"){
        window.__sbRecoverySession=true;
        document.body.classList.add("auth");
        showScreen("scr-login");
        if(typeof authTab==="function")authTab("forgot");
        authMsg("rcMsg",T("تم التحقق من هويتك: اكتب كلمة السر الجديدة في حقلها واضغط «تعيين كلمة سر جديدة».","Your identity is verified: type the new password in its field and press “Set new password”."),true);
        bootComplete();
        return;
      }
      /* Fallback restore path: if the one-shot getSession below stalls (a
         known gotrue lock/refresh stall in some webviews) or fails once, the
         auth event still delivers the stored session, restore from it, so a
         signed-in user is never stranded on the sign-in screen by a refresh. */
      if((ev==="INITIAL_SESSION"||ev==="SIGNED_IN")&&sess){
        if(SB_BOOT_OPEN)sbAutoEnter(sess,SB_BOOT_SCREEN);
        /* Late-arriving session event: if the one-shot boot read concluded
           "no session" and closed the gate BEFORE the client delivered the
           stored session through this event, gating the restore on
           SB_BOOT_OPEN alone loses it for the whole page load and strands a
           signed-in user on the sign-in screen. sbAutoEnter re-checks that
           nobody is signed in and that no entry is already in flight, and
           sbEnterWithSession's per-account lock makes a duplicate entry
           impossible: so a late event can safely restore the session, and
           it can never resurrect a signed-out one (sign-out emits
           SIGNED_OUT, never SIGNED_IN). */
        else if(typeof SESSION!=="undefined"&&SESSION&&SESSION.mode==="none")sbAutoEnter(sess,null);
      }
    });
  }catch(e){}
  (async()=>{
    /* Restore with one retry: the old single getSession call raced a 15s
       timeout and swallowed every failure, so one stalled read silently
       logged the user out on refresh. Now a failure is retried once, the
       auth-event path above covers a stall, and the splash only lifts when
       the outcome is final: app restored, or definitively no session. */
    let entered=false;
    for(let i=0;i<2&&!entered;i++){
      try{
        const res=await sbCall(SB.auth.getSession());
        const sess=res&&res.data&&res.data.session;
        if(!sess)break;
        entered=await sbAutoEnter(sess,SB_BOOT_SCREEN);
      }catch(e){await new Promise(r=>setTimeout(r,700));}
    }
    while(SB_AUTO_BUSY)await new Promise(r=>setTimeout(r,150));
    SB_BOOT_OPEN=false;
    bootComplete();
  })();
}else{
  /* the library itself failed to load: say so cleanly, keep local/guest mode */
  try{
    const card=document.querySelector("#scr-login .card");
    if(card){
      const n=document.createElement("p");
      n.className="small";n.id="sbDownNote";n.style.marginTop="10px";n.style.textAlign="center";
      n.textContent=T("الاتصال غير متاح الآن: الدخول كزائر متاح.","Connection unavailable: guest entry is open.");
      card.appendChild(n);
    }
  }catch(e){}
  bootComplete();
}
/* ---------- remember the current screen (this tab only) ----------
   Every navigation records just the screen id (+ open experiment number) in
   sessionStorage: throwaway navigation state, never user data. The boot
   restore above reads it back so a refresh with a live session lands on the
   very screen the user left. Arriving at the sign-in screen (explicit
   sign-out, guest expiry) clears it, so no stale screen can be restored
   for a different person on the same tab. */
const _ssBootRec=showScreen;
showScreen=function(id){
  _ssBootRec(id);
  try{
    if(id==="scr-login"){sessionStorage.removeItem("il_last_screen");sessionStorage.removeItem("il_last_exp");}
    else{
      sessionStorage.setItem("il_last_screen",id);
      if(id==="scr-exp"&&typeof curExp!=="undefined"&&curExp&&curExp.n)sessionStorage.setItem("il_last_exp",String(curExp.n));
    }
  }catch(e){}
};
