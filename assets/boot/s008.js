
"use strict";
/* ================= STATE (session only) ================= */
const S={xp:0,xpLog:[],attempts:0,accSum:0,reports:{},done:new Set(),lastExp:1,theoryRead:new Set(),dailyDay:-1,days:new Set(),streakAwardedFor:0};
function todayNum(){return localDayNum();} /* activity days share the ONE platform-day basis (Africa/Cairo, see localDayNum): this used to be a UTC day number, which the progress index then compared against a localDayNum window — two different day bases for the same calendar */
S.days.add(todayNum());
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const rnd=(a,b)=>a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(rnd(a,b+1));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const AR=n=>Number(n).toLocaleString(LANG==="en"?"en-US":"ar-EG");
function accuracy(){/* ONE population for every accuracy figure on every screen: S.hist —
   the same records that draw the progress curve and the six skill averages. */
  const h=(Array.isArray(S.hist)?S.hist:[]).filter(x=>x&&typeof x.sc==="number");
  if(h.length)return Math.round(h.reduce((a,x)=>a+x.sc,0)/h.length);
  return S.attempts?Math.round(S.accSum/S.attempts):null;}
/* ONE visibility rule everywhere: an experiment hidden by the owner is invisible to
   students and guests (lists, home stats, next-experiment, direct open) and stays
   fully visible to the owner session. All progress denominators use visible counts. */
function expHidden(n){try{return (typeof ADMIN!=="undefined")&&!!(ADMIN.hidden&&ADMIN.hidden.has(n));}catch(e){return false;}}
function expVisible(n){if(!expHidden(n))return true;try{return (typeof isOwnerSession==="function")&&isOwnerSession();}catch(e){return false;}}
/* CORE catalogue = experiments 1-120 (Mohamed's fixed count). 121-130 are
   book-course experiments: they open from their book units only and never
   enter the catalogue, specialty totals, theory index or progress counts. */
const CORE_MAX=120;
function isCoreExp(n){return n>=1&&n<=CORE_MAX;}
function visibleExps(){return CATALOG.filter(e=>isCoreExp(e.n)&&expVisible(e.n));}
/* ================= XP LEDGER — the single funnel for every XP gain =================
   EVERY XP gain in the app goes through gainXP(): it adds to the balance AND appends
   one dated entry {t, amt, why} to S.xpLog, which is saved with the progress.
   The all-time board reads the balance; the weekly/monthly boards sum THIS ledger —
   one definition of "earning", no parallel sources. Entries stamped t=0 are a
   pre-ledger balance of unknown age: they count in the all-time total only. */
function gainXP(amt,why){
  if(!amt||amt<=0)return;
  S.xp+=amt;
  if(!Array.isArray(S.xpLog))S.xpLog=[];
  S.xpLog.push({t:Date.now(),amt:amt,why:why||"lab"});
  if(S.xpLog.length>4000){const cut=Date.now()-62*86400000;S.xpLog=S.xpLog.filter(e=>e.t===0||e.t>=cut);}
  /* every XP gain, from any source, may cross a tier boundary — the tier
     check rides the single funnel so no source can skip it */
  try{checkTierUps();}catch(e){}
}
function gainGems(amt,why){
  if(!amt||amt<=0)return;
  S.gems=(S.gems||0)+amt;
}
/* ================= TIER-PROMOTION GEM REWARDS =================
   Crossing a tier boundary upward pays gems ONCE per tier: Silver 50,
   Gold 100, Platinum 150, Diamond 200, Legendary 250. The payment goes
   through gainGems with reason "tier_up:<tier>", so in server mode it
   lands in the player's OWN gems_ledger through the existing mirror, and
   idempotency is derived from that very ledger: at sign-in hydration the
   player's own gems rows with reason tier_up:* mark those tiers as paid
   (S.tierPaid), so a tier can never be paid twice — and a player whose XP
   already crossed tiers before this system existed is caught up exactly
   once, at hydration, by the same check. Local mode mirrors the same set
   in its own saved progress. Reaching Legendary also grants the prestige
   title «أسطورة أوربيتا» with a crown shown by the player's name on the
   boards — display only, no powers. */
const TIER_KEYS=["bronze","silver","gold","platinum","diamond","legendary"];
const TIER_GEM_REWARD=[0,50,100,150,200,250];
function tierIndexOf(xp){let i=0;for(let j=0;j<RANKS.length;j++){if((xp||0)>=RANKS[j][1])i=j;}return i;}
function isLegendaryXP(xp){return (xp||0)>=RANKS[5][1];}
function crownHTML(xp){return isLegendaryXP(xp)?' <span class="crown" title="'+T("أسطورة أوربيتا","Orbita Legend")+'">♛</span>':"";}
function showTierToast(tierIdx,amt){
  const t=document.getElementById("streakToast");if(!t)return;
  const nm=LANG==="en"?RANK_EN[tierIdx]:RANKS[tierIdx][0];
  t.textContent=T("مبروك! وصلت لرتبة ","Congratulations! You reached the ")+nm
    +T(": مكافأة الترقية: +"," tier. Promotion reward: +")+AR(amt)+T(" جيم"," gems")
    +(tierIdx===5?T(": ولقبك الجديد: أسطورة أوربيتا ♛",": and your new title: Orbita Legend ♛"):"");
  t.classList.add("show");
  if(_streakToastTimer)clearTimeout(_streakToastTimer);
  _streakToastTimer=setTimeout(()=>{t.classList.remove("show");},5200);
}
function checkTierUps(){
  if(!S||typeof S.xp!=="number")return null;
  if(!(S.tierPaid instanceof Set))S.tierPaid=new Set(Array.isArray(S.tierPaid)?S.tierPaid:[]);
  const idx=tierIndexOf(S.xp);
  let paid=null;
  for(let i=1;i<=idx;i++){
    const key=TIER_KEYS[i];
    if(!S.tierPaid.has(key)){
      S.tierPaid.add(key);
      gainGems(TIER_GEM_REWARD[i],"tier_up:"+key);
      paid={i:i,amt:TIER_GEM_REWARD[i]};
    }
  }
  if(paid){
    try{saveCurrentAccount();}catch(e){}
    try{showTierToast(paid.i,paid.amt);}catch(e){}
    const gc=document.getElementById("gemsChip");if(gc)gc.textContent=AR(S.gems||0);
    const xc=document.getElementById("xpChip");if(xc)xc.textContent=AR(S.xp)+" XP";
  }
  return paid;
}
/* ================= DAILY LOGIN STREAK =================
   A repeating 7-day cycle for REGISTERED users (guests are excluded — nothing
   is saved for them): signing in on consecutive calendar days (Africa/Cairo
   days — see localDayNum) pays escalating XP on cycle days 1–6 (10/15/20/25/30/40) and
   50 gems on day 7, then a new weekly cycle begins while the run continues.
   Missing one full day restarts the counter at day 1. The reward is granted
   ONCE per day, at the first sign-in / session restore of that day, through
   gainXP/gainGems — so for server accounts it lands in the xp_ledger /
   gems_ledger and counts on the boards, and the streak state itself is
   rebuilt from those very ledger rows on the next sign-in (see the Supabase
   section): the ledger is the record, there is no second source to drift.
   This REPLACES the old flat "+25 XP per 7 consecutive play days" bonus that
   used to ride inside completeExp — that bonus is gone, no double-paying. */
/* ===== LOGIN STREAK ENGINE (pure) ===== */
const STREAK_XP=[10,15,20,25,30,40];
const STREAK_GEMS=50;
/* THE PLATFORM DAY: every day-based feature in the app (the login streak,
   the daily challenge and its extra attempts, the streak-shield bridge, the
   store's per-day counts, the activity-days window) counts days through this
   ONE function, and a "day" here is the AFRICA/CAIRO calendar day — never
   the viewing browser's own local day. The browser-local definition was a
   real off-by-one: a browser whose timezone sits a few hours behind Cairo
   (an automated check browser, a travelling or misconfigured device) has
   its midnight in the middle of the Cairo morning, so activity at 03:50
   and 05:12 Cairo of the SAME day fell on two different "local days" and
   a first-day account was shown a 2-day streak. Anchoring the day to
   Cairo makes one calendar day count exactly once, in every browser, and
   keeps "now", the ledger timestamps and the claim marker on one basis.
   Falls back to the device-local day only if Intl has no Cairo data. */
let _cairoDayFmt=null;
function localDayNum(ts){
  const d=new Date(ts==null?Date.now():ts);
  try{
    if(!_cairoDayFmt)_cairoDayFmt=new Intl.DateTimeFormat("en-US",{timeZone:"Africa/Cairo",year:"numeric",month:"2-digit",day:"2-digit"});
    const parts=_cairoDayFmt.formatToParts(d);
    let y=0,m=0,dd=0;
    for(let i=0;i<parts.length;i++){const p=parts[i];if(p.type==="year")y=+p.value;else if(p.type==="month")m=+p.value;else if(p.type==="day")dd=+p.value;}
    if(y&&m&&dd)return Math.floor(Date.UTC(y,m-1,dd)/86400000);
  }catch(e){}
  return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
}
function streakAdvance(st,today){
  st=(st&&typeof st==="object")?st:{last:null,count:0};
  if(st.last===today)return {claimed:false,count:st.count||0,cycleDay:st.count?((st.count-1)%7)+1:0,xp:0,gems:0};
  const count=(st.last===today-1)?(st.count||0)+1:1;
  const cycleDay=((count-1)%7)+1;
  return {claimed:true,count:count,cycleDay:cycleDay,xp:cycleDay<7?STREAK_XP[cycleDay-1]:0,gems:cycleDay===7?STREAK_GEMS:0};
}
function streakStateFromDays(daySet){
  if(!daySet||!daySet.size)return {last:null,count:0};
  let last=-Infinity;daySet.forEach(d=>{if(d>last)last=d;});
  let count=0,d=last;while(daySet.has(d)){count++;d--;}
  return {last:last,count:count};
}
/* ===== /LOGIN STREAK ENGINE (pure) ===== */
let _streakToastTimer=null;
function showStreakToast(adv){
  const t=document.getElementById("streakToast");if(!t)return;
  t.textContent=adv.gems
    ?T("يوم ","Day ")+AR(adv.count)+T(" على التوالي. أكملت أسبوعًا كاملًا: +"," in a row. A full week complete: +")+AR(adv.gems)+T(" جيم"," gems")
    :T("يوم ","Day ")+AR(adv.count)+T(" على التوالي: +"," in a row: +")+AR(adv.xp)+" XP";
  t.classList.add("show");
  if(_streakToastTimer)clearTimeout(_streakToastTimer);
  _streakToastTimer=setTimeout(()=>{t.classList.remove("show");},4500);
}
/* XP TOAST RULE: every XP award notice is a transient toast on this
   same pill, the one the sign-in (streak) toast uses: it appears once,
   stays a few seconds, then removes itself. No XP award notice may sit
   in a page as a persistent element; the award itself is still booked
   silently by gainXP exactly as before, and the end-of-experiment
   completion summary keeps its full breakdown of what was earned. */
let _xpToastTimer=null;
function showXpToast(msg){
  const t=document.getElementById("streakToast");if(!t)return;
  t.textContent=msg;
  t.classList.add("show");
  if(_streakToastTimer)clearTimeout(_streakToastTimer);
  if(_xpToastTimer)clearTimeout(_xpToastTimer);
  _xpToastTimer=setTimeout(()=>{t.classList.remove("show");},4500);
}
function renderStreakCard(){
  const card=document.getElementById("streakCard");if(!card)return;
  const registered=(typeof SESSION!=="undefined"&&SESSION&&(SESSION.mode==="user"||SESSION.mode==="owner"));
  if(!registered){card.style.display="none";return;}
  card.style.display="";
  const title=document.getElementById("streakTitle");if(title)title.textContent=T("تسجيل الدخول المتتالي","Daily login streak");
  const today=localDayNum();
  const st=(S.streak&&typeof S.streak==="object")?S.streak:{last:null,count:0};
  const claimedToday=st.last===today;
  const alive=claimedToday||st.last===today-1;
  const effCount=alive?(st.count||0):0;
  const filled=claimedToday?((effCount-1)%7)+1:(effCount%7);
  const todayIdx=claimedToday?filled-1:filled;
  const cells=[];
  for(let i=0;i<7;i++){
    /* every day cell carries its currency mark: an XP pill with the day's
       amount on days 1–6, a gem diamond with 50 on day 7 */
    const reward=(i===6)?('<span class="cur gem">◆</span>'+AR(STREAK_GEMS)):(('<span class="cur xp">XP</span>')+AR(STREAK_XP[i]));
    let cls="scell",mark="";
    if(i<filled){cls+=" got";mark="✓";}
    if(i===todayIdx){cls+=" today";if(!mark)mark=T("اليوم","Today");}
    cells.push('<div class="'+cls+'"><span class="sd">'+T("يوم ","Day ")+AR(i+1)+'</span><b>'+reward+'</b><span class="sm">'+mark+'</span></div>');
  }
  const daysEl=document.getElementById("streakDays");if(daysEl)daysEl.innerHTML=cells.join("");
  const cntEl=document.getElementById("streakCount");
  if(cntEl)cntEl.textContent=effCount>0?(T("السلسلة: ","Streak: ")+AR(effCount)+T(" يوم"," days")):T("ابدأ سلسلتك اليوم","Start your streak today");
  const desc=document.getElementById("streakDesc");
  if(desc)desc.textContent=claimedToday
    ?T("حصلت على مكافأة اليوم بالفعل. عد غدًا لتكمل السلسلة ولا تفقد اليوم السابع.","You already claimed today's reward. Come back tomorrow to keep the streak alive toward day 7.")
    :T("ادخل كل يوم على التوالي: الأيام ١–٦ XP متصاعد، واليوم السابع ٥٠ جيم. لو غبت يومًا كاملًا بيبدأ العدّاد من الأول.","Sign in on consecutive days: days 1–6 pay escalating XP and day 7 pays 50 gems. Miss one full day and the counter restarts.");
}
/* Idempotency guards for the daily claim, independent of S.streak's state:
   once a local day has been claimed (or a claim is in flight) in this page
   lifetime, no entry path — sign-in, session restore, recovery, re-entry —
   can claim it again, even if progress state is reloaded in between. And
   when the sign-in hydration could not read the server ledgers, the claim
   is BLOCKED outright (window.__sbStreakBlocked): a blind claim is exactly
   how a second streak row for the same day used to be written. */
const _streakClaimedDays=new Set();
let _streakClaimBusy=false;
function checkLoginStreak(){
  if(typeof SESSION==="undefined"||!SESSION)return;
  if(SESSION.mode!=="user"&&SESSION.mode!=="owner")return; /* guests excluded entirely: no claims, no saving */
  const today=localDayNum();
  /* the in-memory claimed guard is ACCOUNT-SCOPED: the key carries the
     current account's id, so one account's claim in this page lifetime can
     never block a different account that signs in later on the same page */
  const _claimKey=(SESSION.uid||SESSION.email||"")+"@"+today;
  if(_streakClaimBusy||_streakClaimedDays.has(_claimKey)){renderStreakCard();return;}
  if(typeof window!=="undefined"&&window.__sbStreakBlocked){renderStreakCard();return;}
  /* STREAK SHIELD (store item): when the run would reset because EXACTLY ONE
     calendar day was missed (last attended = today-2) and the user holds a
     shield, ask the server to bridge the missed day (consume_shield with the
     missed day's local midday). On success the bridged day counts as attended
     with NO reward — the cycle position advances and today's normal claim
     then proceeds; the server's 'streak_shield' xp_ledger row is the durable
     attendance marker future derivations count. On ANY failure, fall through
     to the normal reset, silently. Two or more missed days never reach this
     branch. One attempt per day (window.__shieldTryDay). */
  const _st0=(S.streak&&typeof S.streak==="object")?S.streak:{last:null,count:0};
  if(_st0.last===today-2&&(_st0.count||0)>0&&window.__shieldTryDay!==today
     &&(typeof shieldsAvailable==="function")&&shieldsAvailable()>0
     &&(typeof sbServerSession==="function")&&sbServerSession()
     &&(typeof shieldBridgeDay==="function")){
    window.__shieldTryDay=today;
    shieldBridgeDay(today-1).then(ok=>{
      if(ok){
        S.streak={last:today-1,count:(_st0.count||0)+1};
        try{saveCurrentAccount();}catch(e){}
        if(typeof toast==="function")toast(T("🛡️ درع السلسلة أنقذ سلسلتك!","🛡️ Your streak shield saved your streak!"));
        if(typeof storeRefreshPurchases==="function")storeRefreshPurchases();
      }
      try{checkLoginStreak();}catch(e){}
    });
    renderStreakCard();return;
  }
  const adv=streakAdvance(S.streak,today);
  if(!adv.claimed){renderStreakCard();return;}
  /* Durable synchronous claim marker, per account: written FIRST — before
     the gain below is queued — so a second entry in this same browser can
     never re-claim this day. Two entry paths used to derive an empty streak
     day-set from the ledgers before the first claim's debounced ledger write
     landed, and both claimed (two day-1 rows ~70 ms apart). sbEnterWithSession
     merges this marker into the ledger-derived day-set at hydration, so the
     marked day counts as already claimed there too. The marker holds a day
     number: it can only ever mark its own day, never block a later day. */
  try{const mkId=SESSION.uid||SESSION.email;if(mkId)localStorage.setItem("il_streak_claim_"+mkId,String(today));}catch(e){}
  _streakClaimBusy=true;_streakClaimedDays.add(_claimKey);
  try{
  S.streak={last:today,count:adv.count};
  if(adv.xp)gainXP(adv.xp,"streak");
  if(adv.gems)gainGems(adv.gems,"streak");
  try{saveCurrentAccount();}catch(e){}
  /* persist the claim to the server ledger immediately — a fast refresh must
     not be able to claim the same day twice */
  if(typeof sbFlushXP==="function"){try{sbFlushXP();}catch(e){}}
  renderStreakCard();
  const rk=rankOf(S.xp);
  const xc=document.getElementById("xpChip");if(xc)xc.textContent=AR(S.xp)+" XP";
  const rc=document.getElementById("rankChip");if(rc)rc.textContent=T("الرتبة: ","Rank: ")+rk.cur[0];
  showStreakToast(adv);
  }finally{_streakClaimBusy=false;}
}
function weekStartMs(now){return (now||Date.now())-7*24*3600*1000;}
function monthStartMs(now){const d=new Date(now||Date.now());return new Date(d.getFullYear(),d.getMonth(),1).getTime();}
function xpEarnedSince(ms){if(!Array.isArray(S.xpLog))return 0;let s=0;for(const e of S.xpLog)if(e&&e.t>=ms)s+=e.amt||0;return s;}
function doneVisibleCount(){let c=0;if(S.done&&S.done.forEach)S.done.forEach(n=>{if(isCoreExp(n)&&expVisible(n))c++;});return c;}
function nextVisibleExp(exp){for(let n=exp.n+1;n<=61;n++){const e=CATALOG.find(x=>x.n===n);if(e&&expVisible(n))return e;}return null;}
function rankOf(xp){let ri2=0;for(let i=0;i<RANKS.length;i++){if(xp>=RANKS[i][1])ri2=i;}const nx=RANKS[ri2+1]||null;return{cur:[LANG==="en"?RANK_EN[ri2]:RANKS[ri2][0],RANKS[ri2][1]],next:nx?[LANG==="en"?RANK_EN[ri2+1]:nx[0],nx[1]]:null};}
function fmtVal(v,unit){const d=(unit==="مم"||unit==="بيكومتر"||unit==="أنجستروم"||unit==="ثانية"||unit==="درجة (2θ)")?1:0;if(d)return v.toFixed(1)+" "+unit;if(v!==0&&Math.abs(v)<1)return (Math.round(v*1000)/1000)+" "+unit;/* integers print as integers; anything else keeps the decimals the axis
   itself shows (up to 2, trailing zeros trimmed by the number conversion) —
   a value like 1.5 atm must never be rounded up to "2" in a result line,
   a marker label or an axis tick, or anywhere else */
return (Number.isInteger(v)?v:Math.round(v*100)/100)+" "+unit;}
/* THE VALUE SHOWN IS THE VALUE SCORED: every estimation readout in the app
   prints the player's guess through fmtVal, so before any scoring the guess
   is quantized to exactly the number fmtVal prints for that unit. A guess
   whose displayed value equals the truth then scores exactly 100, and the
   reveal text and the «ليه؟» numbers quote this same quantized guess. */
function qVal(v,unit){const d=(unit==="مم"||unit==="بيكومتر"||unit==="أنجستروم"||unit==="ثانية"||unit==="درجة (2θ)")?1:0;if(d)return +v.toFixed(1);if(v!==0&&Math.abs(v)<1)return Math.round(v*1000)/1000;return Math.round(v*100)/100;}

/* ================= NAVIGATION ================= */
let currentScreen="scr-login";
function showScreen(id){
  currentScreen=id;
  $$(".screen").forEach(s=>s.classList.toggle("on",s.id===id));
  $$(".bnav button").forEach(b=>b.classList.toggle("on",b.dataset.nav===id));
  $("#printSheet").style.display="none";
  window.scrollTo(0,0);
  if(id==="scr-home")renderHome();
  if(id==="scr-rank")renderRank();
  if(id==="scr-info"&&typeof renderInfo==="function")renderInfo();
  stopTimers();
}
$$("[data-nav]").forEach(b=>b.addEventListener("click",()=>showScreen(b.dataset.nav)));

/* ================= HOME ================= */
function setRing(el,num,acc){
  const c=276.5;
  if(acc!=null)acc=Math.max(0,Math.min(100,acc));
  el.style.strokeDashoffset=acc==null?c:c*(1-acc/100);
  num.textContent=acc==null?AR(0)+(LANG==="en"?"%":"٪"):AR(acc)+(LANG==="en"?"%":"٪");
}
/* ================= DAILY CHALLENGE — seeded rotation + ONE special modifier =================
   The day's challenge is a pure function of the DEVICE'S LOCAL calendar
   date plus a short rolling memory: the same date seeds the same challenge
   for everyone, a different one every day. Selection rotates across the
   lab (topic) buckets; the memory of the last 7 days (kept in the saved
   progress as S.dailyHist) excludes repeats — never the same experiment
   two days running, never the same modifier two days running, and the
   7-day experiments are avoided while the pool allows it (widening only
   if the pool would otherwise empty). Exactly ONE modifier is drawn per
   day from the deck below; it is printed on the home card before the run
   starts and stays visibly in force during it (banner in the lab, plus
   its real effect: hidden givens / halved scoring tolerance / shortened
   timers / fewer, heavier rounds / a closeness combo multiplier). One
   attempt per day; the reward (100 XP, +50 above 80% accuracy) is the
   existing one, paid in completeExp. */
const DAILY_MODS=[
 {k:"nogivens",ar:"من غير لوحة معطيات",en:"No givens panel",da:"لوحة المعطيات مخفية في الجولة دي: احسب القيمة من المشهد ومن الأجهزة نفسها.",de:"The givens panel is hidden for this run: work out the value from the scene and the apparatus itself."},
 {k:"precision",ar:"دقة مضاعفة",en:"Double precision",da:"سماحية التسجيل أنصَف من العادي — القرب بقى أصعب وأقيم.",de:"The scoring tolerance is halved — closeness is harder and worth more."},
 {k:"time",ar:"وقت أضيق",en:"Tighter time",da:"إيقاع الجولة أسرع: حركات الكشف والانتقالات مختصرة.",de:"A faster round pace: reveal and transition timings are shortened."},
 {k:"decisive",ar:"جولات حاسمة",en:"Decisive rounds",da:"جولات أقل (٢ بدل ٣ في تجارب الجولات) — وكل جولة وزنها أكبر في النتيجة.",de:"Fewer rounds (2 instead of 3 in round-based labs) — each round weighs more in the score."},
 {k:"combo",ar:"كومبو القرب",en:"Closeness combo",da:"كل تقدير قريب (٨٠+) بييجي بعد تقدير قريب زيه بيضاعف نقاط جولته.",de:"Every close guess (80+) that follows another close guess multiplies its round's points."}];
let ACTIVE_DAILY=null; /* {mod:"precision"} while today's daily run is live */
function dailyHash(n){let h=(Math.imul(n,2654435761))>>>0;h^=h>>>15;h=(Math.imul(h,2246822519))>>>0;h^=h>>>13;return h>>>0;}
function dailyChallenge(){
  const today=localDayNum();
  if(!Array.isArray(S.dailyHist))S.dailyHist=[];
  const prev=S.dailyHist.find(e=>e&&e.d===today);
  if(prev){const ex=CATALOG.find(e=>e.n===prev.e),md=DAILY_MODS.find(m=>m.k===prev.m);
    if(ex&&md)return{exp:ex,mod:md,day:today};}
  const recent=S.dailyHist.filter(e=>e&&e.d<today&&e.d>=today-7);
  const yExp=recent.filter(e=>e.d===today-1).map(e=>e.e);
  const yMod=recent.filter(e=>e.d===today-1).map(e=>e.m);
  const recentExps=new Set(recent.map(e=>e.e));
  const vis=visibleExps();
  const labs=[];vis.forEach(e=>{if(labs.indexOf(e.lab)<0)labs.push(e.lab);});
  const bucket=labs.length?labs[dailyHash(today)%labs.length]:null;
  let pool=vis.filter(e=>e.lab===bucket&&yExp.indexOf(e.n)<0);
  const fresh=pool.filter(e=>!recentExps.has(e.n));
  if(fresh.length)pool=fresh;
  if(!pool.length)pool=vis.filter(e=>yExp.indexOf(e.n)<0);
  if(!pool.length)pool=vis;
  const exp=pool[dailyHash(today*31+7)%pool.length];
  let mi=dailyHash(today*17+3)%DAILY_MODS.length;
  if(yMod.indexOf(DAILY_MODS[mi].k)>=0)mi=(mi+1)%DAILY_MODS.length;
  const mod=DAILY_MODS[mi];
  S.dailyHist=S.dailyHist.filter(e=>e&&e.d>=today-7&&e.d!==today);
  S.dailyHist.push({d:today,e:exp.n,m:mod.k});
  try{saveCurrentAccount();}catch(e){}
  return{exp:exp,mod:mod,day:today};
}
function dailyModName(m){return LANG==="en"?m.en:m.ar;}
function dailyModDesc(m){return LANG==="en"?m.de:m.da;}
function runMs(base){return (ACTIVE_DAILY&&ACTIVE_DAILY.mod==="time")?Math.max(300,Math.round(base*0.6)):base;}
function renderHome(){
  const acc=accuracy(),rk=rankOf(S.xp);
  setRing($("#accRing"),$("#accNum"),acc);
  $("#rankChip").textContent=T("الرتبة: ","Rank: ")+rk.cur[0];
  $("#xpChip").textContent=AR(S.xp)+" XP";
  $("#playedNum").textContent=AR(S.attempts);
  $("#doneNum").textContent=AR(doneVisibleCount())+" / "+AR(visibleExps().length);
  const last=CATALOG.find(e=>e.n===S.lastExp)||CATALOG[0];
  const ccEl=document.getElementById("continueCard");if(ccEl)ccEl.style.display=S.lastExp?"":"none";
  $("#continueText").textContent=T("التجربة ","Experiment ")+AR(last.n)+": "+(LANG==="en"?(EN_T[last.n]||last.t):last.t);
  $("#continueBtn").onclick=()=>openExp(last.n);
  const dc=dailyChallenge(),daily=dc.exp;
  const dailyDone=S.dailyDay===localDayNum();
  $("#dailyText").textContent=T("تجربة ","Experiment ")+AR(daily.n)+"\u00A0— "+(LANG==="en"?(EN_T[daily.n]||daily.t):daily.t)+" ("+LVL[daily.lvl]+"). "
    +T("معدِّل اليوم: ","Today's modifier: ")+dailyModName(dc.mod)+"\u00A0— "+dailyModDesc(dc.mod)
    +(dailyDone?T(" أنجزت تحدي اليوم ✓. عد غدًا لتحدٍّ جديد."," You completed today's challenge ✓. Come back tomorrow for a new one."):T(" ابدأها اليوم واكسب XP إضافيًا."," Play it today and earn bonus XP."));
  $("#dailyBtn").onclick=()=>openExp(daily.n);
  $("#homeLevels").innerHTML=safeMap([0,1,2],l=>{
    const tot=CATALOG.filter(e=>isCoreExp(e.n)&&e.lvl===l&&expVisible(e.n)).length;
    const dn=CATALOG.filter(e=>e.lvl===l&&expVisible(e.n)&&S.done.has(e.n)).length;
    const names=LANG==="en"?["Basics: heat & properties of matter + electricity & magnetism","Deeper: electronics, thin films, atomic & nuclear","Rare & advanced: quantum, nano & accelerators"]:["الأساسيات: حرارة وخواص مادة + كهربية ومغناطيسية","تعمّق: إلكترونيات، أغشية رقيقة، ذرية ونووية","نادر ومتقدم: كمومية ونانو ومسرّعات"];
    return `<button class="lvlcard" data-lvl="${l}"><span class="n chip l${l}" style="border:none">${AR(tot)}</span>
      <span class="grow"><b>${LVL[l]}</b> — ${names[l]}<span class="bar"><i style="width:${tot?dn/tot*100:0}%"></i></span>
      <span class="small">${T("أنجزت","Completed")} ${AR(dn)} ${T("من","of")} ${AR(tot)}</span></span><span>${LANG==="en"?"›":"‹"}</span></button>`;
  }).join("");
  $$("#homeLevels .lvlcard").forEach(b=>b.onclick=()=>{setLvlFilter(+b.dataset.lvl);showScreen("scr-exps");});
  try{renderStreakCard();}catch(e){}
}

/* ================= SPECIALTY REGISTRY =================
   Every experiment 1..73 belongs to exactly ONE specialty. This registry is
   the catalogue's organizing axis: the Laboratory groups experiments under
   their specialty, the specialty chips filter by it, and the experiment
   entry screen reads the same registry for its specialty label. Difficulty
   survives only as a filter and a small card tag, never as the grouping. */
const SPECIALTIES=[
 {id:"measure",ar:"أساسيات القياس",en:"Measurement Foundations",exps:[1]},
 {id:"mech",ar:"الميكانيكا",en:"Mechanics",exps:[21,22,23,65,66,70]},
 {id:"matter",ar:"خواص المادة والمرونة",en:"Properties of Matter and Elasticity",exps:[6,67,68,69]},
 {id:"fluids",ar:"السوائل",en:"Fluids",exps:[7,8,9,24]},
 {id:"heat",ar:"الحرارة والديناميكا الحرارية",en:"Heat and Thermodynamics",exps:[2,3,4,5,10,71,72,73,74,75,91]},
 {id:"elec",ar:"الكهرباء",en:"Electricity",exps:[11,12,16,17,18,19,26,27,50,61,76,77,78,79]},
 {id:"mag",ar:"المغناطيسية والكهرومغناطيسية",en:"Magnetism and Electromagnetism",exps:[13,14,15,20,28,49,80,81,82]},
 {id:"waves",ar:"الموجات والصوت",en:"Waves and Sound",exps:[25,63,64,89,90]},
 {id:"optics",ar:"البصريات",en:"Optics",exps:[31,32,40,45,46,47,48,62,83,84,85,86,87,88,92,93,94,95,96,97,98,99,100]},
 {id:"electronics",ar:"الإلكترونيات",en:"Electronics",exps:[29,30,38,39]},
 {id:"modern",ar:"الفيزياء الحديثة والكم",en:"Modern and Quantum Physics",exps:[33,34,35,37,51,53,54,55,56,57,58,60]},
 {id:"nuclear",ar:"الفيزياء النووية والإشعاع",en:"Nuclear Physics and Radiation",exps:[36,41,42,43,44,52,59]}
];
const EXP_SPEC={};SPECIALTIES.forEach(sp=>sp.exps.forEach(n=>{EXP_SPEC[n]=sp;}));
function specName(sp){return T(sp.ar,sp.en);}

/* ================= EXPERIMENTS LIST ================= */
let expFilter="all",expQuery="",expSpec="all";
function setLvlFilter(l){
  expFilter=String(l);
  $$("#lvlFilters .fchip").forEach(c=>c.classList.toggle("on",c.dataset.lvl===expFilter));
  renderExps();
}
function setSpecFilter(id){
  expSpec=String(id);
  $$("#specFilters .fchip").forEach(c=>c.classList.toggle("on",c.dataset.spec===expSpec));
  renderExps();
}
$$("#lvlFilters .fchip").forEach(c=>c.onclick=()=>setLvlFilter(c.dataset.lvl==="all"?"all":+c.dataset.lvl));
$("#expSearch").addEventListener("input",e=>{expQuery=e.target.value.trim();renderExps();});
/* The experiment list is BUILT ONCE per (language, hidden-set) and afterwards
   updated IN PLACE: filtering/searching only toggles card visibility, and the
   done chips refresh in their slots — no full innerHTML rebuild (and no listener
   re-binding) on every keystroke or state change.
   NOTE: this block runs at page load, so it must only use helpers declared in
   this same block — a late-script const (like escHTML) would throw here, abort
   the whole block, and leave later declarations (activeTimers, rankPeriod)
   uninitialized, breaking every navigation. escAttr is the local equivalent. */
function escAttr(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");}
/* SEARCH NORMALIZATION (Arabic-aware): every search box matches on the
   NORMALIZED form of BOTH the query and the indexed text — Arabic
   diacritics/tashkeel (harakat, shadda, tanwin, superscript alef) and the
   tatweel are stripped, and letter forms are folded (إ/أ/آ/ٱ→ا, ى→ي,
   ة→ه, ؤ→و, ئ→ي), and a word-initial definite article «ال» is folded
   away on both sides, so «المسرع» finds «مسرّعات الجسيمات» and «طفو»
   keeps finding buoyancy — in Arabic and English (case-folded) alike. */
function normSearch(s){return String(s==null?"":s).toLowerCase().replace(/[ً-ٰٟـ]/g,"").replace(/[إأآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/(^|\s)ال(?=\S\S)/g,"$1");}
let _expSig="";
function renderExps(){
  const sig=LANG+"|"+CATALOG.length+"|"+SPECIALTIES.reduce((a,s)=>a+s.exps.length,0)+"|"+CATALOG.filter(e=>expHidden(e.n)).map(e=>e.n).join(",");
  const listEl=$("#expList");
  if(sig!==_expSig){
    _expSig=sig;
    /* specialty chips: All (with the catalogue total) plus the 12
       specialties, each labelled with its name and experiment count */
    const sfEl=$("#specFilters");
    if(sfEl){
      sfEl.innerHTML=`<button type="button" class="fchip${expSpec==="all"?" on":""}" data-spec="all">${T("الكل","All")} (${AR(visibleExps().length)})</button>`
        +SPECIALTIES.map(sp=>`<button type="button" class="fchip${expSpec===sp.id?" on":""}" data-spec="${sp.id}" aria-label="${specName(sp)} (${AR(sp.exps.length)})"><span class="specnm">${specName(sp)}</span><span class="speccount-n">(${AR(sp.exps.length)})</span></button>`).join("");
      $$("#specFilters .fchip").forEach(c=>c.onclick=()=>setSpecFilter(c.dataset.spec));
    }
    /* grouped catalogue: one section per specialty, in registry order,
       experiments ascending by number inside each group, compact cards */
    listEl.innerHTML=SPECIALTIES.map(sp=>{
      const exps=sp.exps.map(n=>CATALOG.find(e=>e.n===n)).filter(Boolean).sort((a,b)=>a.n-b.n);
      if(!exps.length)return "";
      return `<div class="specgroup" data-spec="${sp.id}">
      <h2 class="specH"><span>${specName(sp)}</span><span class="speccount">${AR(exps.length)}</span></h2>
      <div class="expgrid">${safeMap(exps,e=>`
      <div class="card expcard" data-n="${e.n}" data-lvl="${e.lvl}" data-spec="${sp.id}" data-q="${escAttr(normSearch(e.t+" "+e.lab+" "+(EN_T[e.n]||"")))}">
        <div class="exptop"><span class="expnum">${AR(e.n)}</span><span class="doneSlot"></span></div>
        <div class="grow">
          <h3>${LANG==="en"?(EN_T[e.n]||e.t):e.t}</h3>
          <div class="expmeta"><span class="chip l${e.lvl}">${LVL[e.lvl]}</span></div>
        </div>
        <p class="expgoal">${escAttr(LANG==="en"?(EN_G[e.n]||e.goal):e.goal)}</p>
        <button class="btn primary sm block" data-open="${e.n}">${T("افتح التجربة","Open experiment")}</button>
      </div>`).join("")}</div>
    </div>`;
    }).join("")+`<div class="card" id="expEmpty" style="display:none">${T("لا توجد تجارب مطابقة لبحثك أو للفلاتر الحالية. جرّب كلمة أخرى أو وسّع الفلاتر.","No experiments match your search or the current filters. Try another word or widen the filters.")}</div>`;
    $$("#expList [data-open]").forEach(b=>b.onclick=()=>openExp(+b.dataset.open));
  }
  const q=normSearch(expQuery);
  /* a pure-number query (Western or Arabic-Indic digits) also matches the
     experiment number itself, exactly */
  const rawQ=expQuery.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).trim();
  const qn=/^\d+$/.test(rawQ)?parseInt(rawQ,10):null;
  let shown=0;
  $$("#expList .expcard").forEach(card=>{
    const ok=(expFilter==="all"||+card.dataset.lvl===+expFilter)
      &&(expSpec==="all"||card.dataset.spec===expSpec)
      &&(!q||card.dataset.q.includes(q)||(qn!==null&&+card.dataset.n===qn));
    card.style.display=ok?"":"none";if(ok)shown++;
    const slot=card.querySelector(".doneSlot");
    if(slot){const dn=S.done.has(+card.dataset.n);const want=dn?'<span class="chip l0">'+T("أُنجزت ✓","Done ✓")+"</span>":"";if(slot.innerHTML!==want)slot.innerHTML=want;}
  });
  /* a specialty heading shows only while at least one of its cards shows */
  $$("#expList .specgroup").forEach(g=>{
    let any=false;
    g.querySelectorAll(".expcard").forEach(c=>{if(c.style.display!=="none")any=true;});
    g.style.display=any?"":"none";
  });
  const em=document.getElementById("expEmpty");if(em)em.style.display=shown?"none":"";
  /* catalog header count = VISIBLE experiments (total minus owner-hidden),
     never a fixed total — it follows the site config the moment it applies */
  try{
    const visN=visibleExps().length;
    const sub=document.querySelector('#scr-exps [data-i18n="exps_sub"]');
    if(sub)sub.textContent=(LANG==="en"?(visN+" hands-on experiments in the Orbita virtual laboratory: each opens in two steps, first the goal and the complete theory, then the experiment bench on its own screen, where you take the measurements yourself."):(AR(visN)+" تجربة عملية — كل واحدة بتفتح على خطوتين: الأول الهدف والنظرية كاملة، وبعدين منصة التجربة في شاشة لوحدها تنفّذ فيها القياس بيدك."));
    const fall=document.querySelector('#specFilters [data-spec="all"]');
    if(fall)fall.textContent=(LANG==="en"?("All ("+visN+")"):("الكل ("+AR(visN)+")"));
  }catch(e){}
}
renderExps();

/* ================= THEORY ================= */
function theoryHTML(list){
  return safeMap(list,e=>`<details class="th"><summary><span>${T("تجربة ","Experiment ")}${AR(e.n)}: ${LANG==="en"?(EN_T[e.n]||e.t):e.t}</span><span class="chip l${e.lvl}">${LVL[e.lvl]}</span><svg class="thchev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>
    <div class="body"><p class="small">${e.goal}</p><b>المواضيع:</b><ul>${e.theory.map(t=>`<li>${t}</li>`).join("")}</ul>
    <button class="btn sm" data-print="${e.n}">${T("تنزيل PDF","Download PDF")}</button></div></details>`).join("");
}
/* Same build-once pattern as the experiment list: details are built once per
   (language, hidden-set); searching only toggles their visibility in place. */
let _thSig="";
function renderTheory(q){
  const _tp=document.getElementById("thPane");
  if(_tp&&_tp.style.display==="none"){window.__theoryDirty=true;return;}
  const sig=LANG+"|"+CATALOG.length+"|"+CATALOG.filter(e=>expHidden(e.n)).map(e=>e.n).join(",");
  const listEl=$("#theoryList");
  if(sig!==_thSig){
    _thSig=sig;
    listEl.innerHTML=theoryHTML(CATALOG.filter(e=>isCoreExp(e.n)))+`<div class="card" id="thEmpty" style="display:none">${T("مفيش مواضيع مطابقة.","No matching topics.")}</div>`;
    $$("#theoryList [data-print]").forEach(b=>b.onclick=()=>openPrint(CATALOG.filter(e=>e.n===+b.dataset.print)));
    const _coreTh=CATALOG.filter(e=>isCoreExp(e.n));$$("#theoryList details.th").forEach((d,i)=>{if(_coreTh[i])d.dataset.q=normSearch(_coreTh[i].t+" "+_coreTh[i].theory.join(" "));});
  }
  let shown=0;
  $$("#theoryList details.th").forEach(d=>{
    const ok=!q||(d.dataset.q||"").includes(normSearch(q));
    d.style.display=ok?"":"none";if(ok)shown++;
  });
  const em=document.getElementById("thEmpty");if(em)em.style.display=shown?"none":"";
}
renderTheory("");
$("#thSearch").addEventListener("input",e=>renderTheory(e.target.value.trim()));
$("#printAllBtn").onclick=()=>openPrint(CATALOG.filter(e=>isCoreExp(e.n)));
function openPrint(list){
  const ps=$("#printSheet");
  ps.innerHTML=`<button class="btn noprint" onclick="document.getElementById('printSheet').style.display='none'">✕ ${T("إغلاق","Close")}</button>
  <div class="notice noprint" style="margin-top:10px">${T("دي نسخة الطباعة. من قائمة المتصفح أو زر المشاركة في جهازك اختر «طباعة» وبعدين «حفظ كـ PDF» عشان تقرأها في البيت من غير نت.","This is the print version. From your browser menu or your device share button choose Print, then Save as PDF, to read it at home offline.")}</div>
  <h1 style="margin-top:12px">${T("أوربيتا: النظرية","Orbita: Theory")}</h1>`+
  list.map(e=>`<h2 style="margin-top:18px">${T("تجربة ","Experiment ")}${e.n}: ${LANG==="en"?(EN_T[e.n]||e.t):e.t} (${LVL[e.lvl]} — ${LANG==="en"?(LAB_EN[e.lab]||e.lab):e.lab})</h2><p><b>${T("الهدف:","Goal:")}</b> ${LANG==="en"?(EN_G[e.n]||e.goal):e.goal}</p><ul>${e.theory.map(t=>`<li>${(typeof topicL==="function")?topicL(t):t}</li>`).join("")}</ul>`).join("");
  ps.style.display="block";ps.scrollIntoView();
}

/* ================= RANK ================= */
function renderRank(){
  const acc=accuracy(),rk=rankOf(S.xp);
  setRing($("#accRing2"),$("#accNum2"),acc);
  $("#xpNum").textContent=AR(S.xp);
  $("#rankName").textContent=rk.cur[0]+(isLegendaryXP(S.xp)?" ♛ — "+T("أسطورة أوربيتا","Orbita Legend"):"");
  $("#playedNum2").textContent=AR(S.attempts);
  $("#doneNum2").textContent=AR(doneVisibleCount())+" / "+AR(visibleExps().length);
  $("#lvlProgress").innerHTML=safeMap([0,1,2],l=>{
    const tot=CATALOG.filter(e=>isCoreExp(e.n)&&e.lvl===l&&expVisible(e.n)).length,dn=CATALOG.filter(e=>e.lvl===l&&expVisible(e.n)&&S.done.has(e.n)).length;
    return `<div style="margin-bottom:10px"><div class="row between"><b>${LVL[l]}</b><span class="small">${AR(dn)} / ${AR(tot)}</span></div><div class="pbar"><i style="width:${tot?dn/tot*100:0}%"></i></div></div>`;
  }).join("");
  $("#ladder").innerHTML=safeMap(RANKS,(r,i)=>{
    const isCur=rk.cur[1]===r[1];
    const medals=["#b0793f","#9aa7ad","#d9a521","#7fd4c1","#6ec3e8","#e08a00"];
    const range=RANKS[i+1]?(LANG==="en"?`From ${AR(r[1])} to ${AR(RANKS[i+1][1]-1)} XP`:`من ${AR(r[1])} لـ${AR(RANKS[i+1][1]-1)} XP`):(LANG==="en"?`From ${AR(r[1])} XP and up`:`من ${AR(r[1])} XP وطالع`);
    return `<div class="rankrow ${isCur?"me":""}"><span class="medal" style="background:${medals[i]}22;border:2px solid ${medals[i]}">${(LANG==="en"?["B","S","G","P","D","L"]:["ب","ف","ذ","بل","م","أ"])[i]}</span>
    <span class="grow"><b>${LANG==="en"?RANK_EN[i]:r[0]}</b> <span class="small">${range}</span>${i>=1?`<span class="small"> · ${T("مكافأة الترقية:","Promotion reward:")} +${AR(TIER_GEM_REWARD[i])} ◆</span>`:""}</span>${isCur?'<span class="chip l0">'+T("رتبتك دلوقتي","Your tier now")+'</span>':(S.xp>=r[1]?'<span class="small">'+T("وصلت لها ✓","Reached ✓")+'</span>':"")}</div>`;
  }).join("")+(rk.next?`<div style="margin-top:12px"><div class="row between"><span class="small">${T("تقدّمك لرتبة ","Progress to tier: ")}${rk.next[0]}</span><span class="small">${AR(S.xp)} / ${AR(rk.next[1])} XP</span></div><div class="pbar"><i style="width:${clamp((S.xp-rk.cur[1])/(rk.next[1]-rk.cur[1])*100,0,100)}%"></i></div><p class="small" style="margin-top:6px">${T("فاضلك ","You need ")}${AR(rk.next[1]-S.xp)} XP ${T("وتوصل لرتبة ","more to reach ")}${rk.next[0]}.</p></div>`:`<p class="small" style="margin-top:8px">${T("وصلت لأعلى رتبة: أسطوري.","You reached the top tier — Legendary.")}</p>`);
  renderBoard();
}
/* ================= STANDINGS BOARD: weekly / monthly / all-time =================
   All three periods come from the ONE XP ledger (gainXP): weekly = gains dated in
   the current calendar week (from Monday), monthly = gains in the current calendar
   month, all-time = the balance itself. The podium shows the top 3; the signed-in
   player's row or podium card is always highlighted. */
let rankPeriod="week";
/* The board shows REAL data only — never sample people or invented numbers.
   In server mode sbPaintBoard replaces this with the get_leaderboard RPC
   rows; in every other mode the only real standing available is the current
   user's own, computed from their own dated XP ledger. When there are no
   real rows at all, the board says so honestly instead of inventing names. */
const BOARD_EMPTY_HTML=()=>`<p class="small" style="text-align:center;padding:16px 8px">${T("لا توجد نتائج بعد. كن أول من يصعد إلى اللوحة","No results yet. Be the first to climb the board")}</p>`;
function renderBoard(){
  const board=$("#weekBoard");if(!board)return;
  $$("#boardTabs .fchip").forEach(c=>{
    c.textContent=c.dataset.period==="week"?T("أسبوعي","Weekly"):c.dataset.period==="month"?T("شهري","Monthly"):T("منذ البداية (الكل)","All time (total)");
    c.classList.toggle("on",c.dataset.period===rankPeriod);
    if(!c.dataset.wired){c.dataset.wired="1";c.addEventListener("click",()=>{rankPeriod=c.dataset.period;renderBoard();});}
  });
  const h=$("#boardH"),p=$("#boardP");
  if(h)h.textContent=rankPeriod==="week"?T("ترتيب هذا الأسبوع","This week's standings"):rankPeriod==="month"?T("ترتيب هذا الشهر","This month's standings"):T("الترتيب منذ البداية","All-time standings");
  if(p)p.textContent=T("يُحسب من سجل مكاسب XP المؤرّخ الخاص بك، وهو السجل نفسه الذي يبني رصيدك الكلي: الأسبوعي مكاسب آخر ٧ أيام، والشهري مكاسب الشهر الحالي، والكل هو رصيدك من أول يوم.","Computed from your dated XP gains ledger, the same ledger that builds your total balance: weekly counts your gains over the last 7 days, monthly this month's, and all-time is your balance since day one.");
  const mine=rankPeriod==="all"?S.xp:xpEarnedSince(rankPeriod==="week"?weekStartMs():monthStartMs());
  const myName=(typeof displayName==="function")?displayName():(LANG==="en"?CURRENT_USER.nameEn:CURRENT_USER.name);
  /* the ONLY row this local board may show is the current user's own real
     standing for the period (from their own dated ledger); with no real
     earnings yet there are no rows — an honest empty state, not samples */
  const rows=mine>0?[{name:myName,xp:mine,me:true}]:[];
  const medalC=["#d9a521","#9aa7ad","#b0793f"],medalN=["1","2","3"];
  const myAv=(typeof avatarHTML==="function")?avatarHTML(26):"";
  const pod=safeMap(rows.slice(0,3),(r,i)=>`<div class="pod p${i+1} ${r.me?"me":""}"><span class="pmedal" style="background:${medalC[i]}2b;border:2px solid ${medalC[i]};color:${medalC[i]}">${medalN[i]}</span><div class="pname">${r.me?myAv+" ":""}${escHTML(r.name)}${crownHTML(r.me?S.xp:r.xp)}${r.me?titleChipHTML(ownTitleKey()):""}${r.me?' <span class="chip l0">'+T("أنت","You")+"</span>":""}</div><div class="pxp">${AR(r.xp)} XP</div></div>`).join("");
  const rest=safeMap(rows.slice(3),(r,i)=>`<div class="boardrow ${r.me?"me":""}"><b style="width:26px">${AR(i+4)}</b><span class="grow">${r.me?myAv+" ":""}${escHTML(r.name)}${crownHTML(r.me?S.xp:r.xp)}${r.me?titleChipHTML(ownTitleKey()):""}${r.me?' <span class="chip l0">'+T("أنت","You")+"</span>":""}</span><b>${AR(r.xp)} XP</b></div>`).join("");
  board.innerHTML=(rows.length?`<div class="podium">${pod}</div>`+rest:BOARD_EMPTY_HTML())+
   `<p class="small" style="margin-top:8px">${T("مكسبك في الفترة دي: ","Your earnings in this period: ")}<b>${AR(mine)} XP</b>${rankPeriod!=="all"?T("، ورصيدك الكلي منذ البداية: ",", and your all-time balance: ")+"<b>"+AR(S.xp)+" XP</b>":""}</p>`;
}

/* ================= TIMERS ================= */
let activeTimers=[];
function later(fn,ms){const id=setInterval(()=>{},999999);clearInterval(id);const t=setTimeout(fn,(typeof runMs==="function")?runMs(ms):ms);activeTimers.push(t);return t;}
function every(fn,ms){const t=setInterval(fn,ms);activeTimers.push(t);return t;}
function stopTimers(){activeTimers.forEach(t=>{clearTimeout(t);clearInterval(t);});activeTimers=[];if(window.__raf)cancelAnimationFrame(window.__raf);}
