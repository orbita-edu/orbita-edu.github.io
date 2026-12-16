
"use strict";
/* ================= SETTINGS: theme (light/dark) + language (ar/en) ================= */
function applyTheme(t){
  document.documentElement.dataset.theme=t;
  const lbl=LANG==="en"?(t==="dark"?"Switch to light theme":"Switch to dark theme"):(t==="dark"?"التبديل إلى المظهر الفاتح":"التبديل إلى المظهر الداكن");
  const tt=document.getElementById("lgThemeToggle");
  if(tt)tt.setAttribute("aria-label",lbl);
  try{syncSceneInk();}catch(e){}
}
/* ONE state, three doors: the login-page round toggle and the settings round
   toggle both flip the same theme, a change anywhere shows everywhere. */
const toggleTheme=()=>applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
const _lgtt=document.getElementById("lgThemeToggle");
if(_lgtt)_lgtt.onclick=toggleTheme;
applyTheme(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
function applyLang(l){
  try{if(window.__clearToasts)window.__clearToasts();}catch(e){} /* no toast survives a language switch in the old language */
  LANG=l;const en=l==="en";
  document.documentElement.lang=en?"en":"ar";
  document.documentElement.dir=en?"ltr":"rtl";
  document.title=en?"Orbita":"أوربيتا";
  LVL=en?LVL_EN.slice():LVL_AR.slice();
  $$("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(I18N[k])el.innerHTML=en?I18N[k][1]:I18N[k][0];});
  $$("[data-i18n-ph]").forEach(el=>{const k=el.dataset.i18nPh;if(I18N[k])el.placeholder=en?I18N[k][1]:I18N[k][0];});
  const lt=document.getElementById("lgLangToggle");
  if(lt){lt.textContent=en?"ع":"EN";lt.setAttribute("aria-label",en?"التبديل إلى العربية":"Switch to English");}
  // Static aria-labels follow the language too, and the theme toggle's label is
  // re-rendered in the new language (it is written by applyTheme from LANG).
  const _al=(id,ar,en2)=>{const e2=document.getElementById(id);if(e2)e2.setAttribute("aria-label",en?en2:ar);};
  _al("invAddBtn","دعوة صديق جديد","Invite a new friend");
  _al("infoFab","عن أوربيتا","About the Orbita");
  const _fq=document.querySelector("#infoFab .q");if(_fq)_fq.textContent=en?"?":"؟";
  if(typeof renderInfo==="function")renderInfo();
  _al("expSearch","بحث في التجارب","Search experiments");
  _al("thSearch","بحث في النظرية","Search theory");
  _al("expBack","رجوع","Back");
  const _eb=document.getElementById("expBack");if(_eb)_eb.textContent=en?"\u2190":"\u2192"; /* back arrow mirrors text direction: LTR back = left, RTL back = right */
  _al("expRing","تقدمك في هذه التجربة","Your progress in this experiment");
  _al("myLinkOut","رابط الدعوة الشخصي","Your personal invite link");
  applyTheme(document.documentElement.dataset.theme||"light");
  // Settings' dynamic blocks (invites, gems, owner tools) are rendered by their
  // own functions with T(): re-run them so a language switch on the Settings
  // screen itself leaves nothing behind in the old language.
  if(typeof renderInvites==="function")renderInvites();
  if(typeof renderOwnerBits==="function")renderOwnerBits();
  if(typeof renderRateUs==="function")renderRateUs();
  try{if(typeof updateGuestBar==="function")updateGuestBar();}catch(e){} /* the guest countdown pill re-renders in the new language NOW, not on its next 1-second tick */
  /* the guest-session-expired message is re-rendered in the newly
     selected language too: it was written into siMsg in whichever
     language was active when the session ended, and a mid-session
     (or post-expiry) language switch must not leave it behind */
  try{if(typeof SESSION!=="undefined"&&SESSION&&SESSION.expired&&typeof authMsg==="function"){const _em=document.getElementById("siMsg");if(_em&&_em.classList.contains("show"))authMsg("siMsg",T("انتهت مدة الزائر (٥ دقائق). أنشئ حسابًا أو سجّل الدخول للمتابعة وحفظ تقدمك.","Your guest time (5 minutes) has ended. Create an account or sign in to continue and save your progress."),false);}}catch(e){}
  renderHome();renderExps();renderTheory($("#thSearch").value.trim());renderRank();
  if(typeof curExp!=="undefined"&&curExp){
    const n=curExp.n;
    $("#expTitle").textContent=T("تجربة ","Experiment ")+AR(n)+": "+(en?(EN_T[n]||curExp.t):curExp.t);
    $("#expMeta").innerHTML=`<span class="chip l${curExp.lvl}">${LVL[curExp.lvl]}</span> <span class="tag">${en?(LAB_EN[curExp.lab]||curExp.lab):curExp.lab}</span><span class="tag">${expTypeTag(curExp)}</span>`;
    $("#expGoal").textContent=en?(EN_G[n]||curExp.goal):curExp.goal;
    const tb=document.getElementById("theoryBody");
    if(tb&&typeof theoryBlock==="function")tb.innerHTML=theoryBlock(curExp,false);
    /* the meta rewrite above wipes the specialty chip element with
       the rest of expMeta: repaint the single chip in the new
       language so it survives a language switch */
    try{visExpSpecChip();}catch(e){}
  }
  setExpProg(expProgFrac);
}
const toggleLang=()=>applyLang(LANG==="en"?"ar":"en");
const _lglt=document.getElementById("lgLangToggle");
if(_lglt)_lglt.onclick=toggleLang;

/* ================= PER-EXPERIMENT PROGRESS RING + XP EARNED / 100 ================= */
const expXpMap={};
let expProgFrac=0;
function setExpProg(frac){
  expProgFrac=clamp(frac,0,1);
  const fg=document.getElementById("expRingFg");
  if(fg)fg.style.strokeDashoffset=(163.4*(1-expProgFrac)).toFixed(1);
  const p=document.getElementById("expRingPct");
  if(p)p.textContent=AR(Math.round(expProgFrac*100))+(LANG==="en"?"%":"٪");
  const x=document.getElementById("expRingXp");
  if(x)x.textContent=AR(Math.min(100,(typeof curExp!=="undefined"&&curExp)?(expXpMap[curExp.n]||0):0))+"/"+AR(100)+" XP";
}
function bumpExpXp(n,amt){
  if(!amt)return;
  expXpMap[n]=Math.min(100,(expXpMap[n]||0)+amt);
  if(typeof curExp!=="undefined"&&curExp&&curExp.n===n)setExpProg(Math.min(1,expXpMap[n]/100));
}
