
"use strict";
/* ================= ACCOUNT HUB + FRIENDS + STREAK POPUP + COURSE FIND =================
   The restructure layer: «حسابي» is a hub of nav cards; every former Settings
   section lives on its own sub-screen (scr-profile / scr-store / scr-friends /
   scr-invites / scr-feedback / scr-appearance / scr-install, and the owner
   dashboard is a hub of its own: scr-owner + scr-owner-*). All engines are
   untouched: this layer only renders the hub header, wires the Friends
   system (public.friends + find_user_by_code), reroutes the streak claim
   announcement to a once-a-day popup, and adds the course find preview. */
Object.assign(I18N,{
"hub_profile_t":["الملف الشخصي","Profile"],
"hub_profile_d":["صورتك واسمك المستعار ونبذتك وخزنتك","Your picture, nickname and bio, and your vault"],
"hub_store_t":["المتجر","Store"],
"hub_store_d":["حزم وأساسيات بالجواهر، وإهداء الحزم لأصدقائك","Bundles and essentials for gems, and gifting to friends"],
"hub_friends_t":["الأصدقاء","Friends"],
"hub_friends_d":["ضيف أصحابك بمعرفهم الشخصي","Add friends by their personal ID"],
"hub_invites_t":["الدعوات","Invites"],
"hub_invites_d":["كودك الشخصي ودعوات لأصدقائك، واكسب جواهر","Your personal code and friend invites. Earn gems"],
"hub_rate_t":["قيّمنا","Rate us"],
"hub_rate_d":["نجومك ورأيك بيطوّروا المنصة","Your stars and opinion improve the platform"],
"hub_appr_t":["المظهر واللغة","Appearance & language"],
"hub_appr_d":["الثيم الفاتح/الداكن واللغة عربي/إنجليزي","Light/dark theme and Arabic/English"],
"hub_install_t":["تثبيت التطبيق","Install the app"],
"hub_install_d":["أيقونة أوربيتا على شاشة جهازك","The Orbita icon on your device home screen"],
"hub_owner_t":["لوحة المالك","Owner dashboard"],
"hub_owner_d":["الإحصائيات والحسابات والهدايا وكل أدوات الإدارة","Stats, accounts, gifts and every admin tool"],
"back_hub":["→ رجوع","← Back"],
"back_owner":["→ رجوع للوحة المالك","← Back to the dashboard"],
"t_friends":["الأصدقاء","Friends"],
"t_invites":["الدعوات","Invites"],
"t_ow_stats":["الإحصائيات","Stats"],
"t_ow_stats_d":["أرقام حية عن المختبر","Live lab numbers"],
"t_ow_accounts_d":["منح دور معلم أو إرجاعه طالبًا","Grant the teacher role or revert to student"],
"t_ow_gifts_d":["جواهر وإطارات لأي مستخدم مسجّل","Gems and frames for any registered user"],
"t_ow_requests_d":["طلبات تجارب من المعلمين وبناء الكورسات","Teachers experiment requests and course building"],
"t_ow_feedback_d":["كل تقييمات «قيّمنا» الواردة","Every submitted rating"],
"t_ow_exps_d":["إظهار أي تجربة للطلاب أو إخفاؤها","Show or hide any experiment for students"],
"t_ow_ann_d":["إعلان يظهر في أعلى الرئيسية للجميع","An announcement at the top of Home for everyone"],
"t_ow_reset_d":["تصفير XP وتقدم هذه الجلسة","Zero this session XP and progress"],
"fr_my_h":["معرفي","My ID"],
"fr_my_d":["شارك معرفك مع أصحابك عشان يضيفوك","Share your ID with your friends so they can add you"],
"fr_add_h":["إضافة صديق","Add a friend"],
"fr_code_lbl":["معرف صديقك","Your friend ID"],
"fr_code_ph":["IL-XXXXXX","IL-XXXXXX"],
"fr_add_btn":["إضافة","Add"],
"fr_list_h":["أصدقائي","My friends"],
"jc_search":["بحث","Search"]});

/* ---------- FRIENDS: added by personal ID only; nobody is browsable ---------- */
const FRIENDS={list:[],loaded:false,loading:null};
window.FRIENDS=FRIENDS;
function friendsServer(){return (typeof sbServerSession==="function")&&sbServerSession();}
function friendsLoad(force){
  if(!friendsServer()){FRIENDS.list=[];FRIENDS.loaded=true;return Promise.resolve(FRIENDS.list);}
  if(FRIENDS.loaded&&!force)return Promise.resolve(FRIENDS.list);
  if(FRIENDS.loading&&!force)return FRIENDS.loading;
  /* generation guard: a load that started BEFORE a mutation (add/remove)
     must never land after it and clobber the fresher list with its stale
     snapshot: only the newest load may write FRIENDS.list */
  const gen=(FRIENDS.gen=(FRIENDS.gen||0)+1);
  const p=(async()=>{
    try{
      const r=await sbCall(SB.from("friends").select("friend_id,created_at").eq("user_id",SESSION.uid).order("created_at",{ascending:true}).limit(200));
      if(r&&r.error)throw r.error;
      /* strictly MY friends rows, and never myself: even a stray self-row
         on the server is excluded here, so my own entry can never render */
      const ids=((r&&r.data)||[]).map(x=>x&&x.friend_id).filter(id=>!!id&&id!==SESSION.uid);
      const profs={};
      if(ids.length){
        /* profiles of MY friends only, the ids come from my own friends
           rows, never from a directory listing */
        const pr=await sbCall(SB.from("profiles").select("id,display_name,nickname,avatar_url,frame,role,avatar_fx").in("id",ids));
        if(pr&&!pr.error&&Array.isArray(pr.data))pr.data.forEach(pf=>{profs[pf.id]=pf;});
      }
      const fresh=ids.map(id=>{const pf=profs[id]||{};return {uid:id,name:((pf.nickname||"").trim())||((pf.display_name||"").trim())||T("طالب","Student"),nick:(pf.nickname||"").trim(),pic:pf.avatar_url||"",frame:(typeof frameResolve==="function")?frameResolve(pf.frame,pf.role||""):"",fx:pf.avatar_fx||""};});
      if(FRIENDS.gen===gen)FRIENDS.list=fresh;
    }catch(e){/* keep the list we already had, the screen shows its honest state */}
    if(FRIENDS.gen===gen){FRIENDS.loaded=true;FRIENDS.loading=null;}
    return FRIENDS.list;
  })();
  FRIENDS.loading=p;
  return p;
}
function renderFriends(){
  const guest=document.getElementById("friendsGuest"),main=document.getElementById("friendsMain");
  if(!guest||!main)return;
  const registered=(typeof SESSION!=="undefined"&&SESSION&&(SESSION.mode==="user"||SESSION.mode==="owner"));
  if(!registered||!friendsServer()){
    guest.style.display="block";main.style.display="none";
    const gt=document.getElementById("friendsGuestTxt");
    if(gt)gt.textContent=!registered
      ?T("الأصدقاء متاحة للحسابات المسجّلة بس، أنشئ حسابًا أو سجّل الدخول عشان تضيف أصحابك بمعرفهم وتهديهم من المتجر.","Friends are available to registered accounts only, create an account or sign in to add friends by their ID and gift them from the store.")
      :T("الأصدقاء بتشتغل من حسابك المسجّل على السيرفر، سجّل الدخول بحسابك الأونلاين (أو ارجع لما يكون الاتصال متاحًا).","Friends run through your registered server account, sign in with your online account (or come back when the connection is available).");
    return;
  }
  guest.style.display="none";main.style.display="block";
  const pc=(typeof ensurePersonalCode==="function")?ensurePersonalCode():"";
  const co=document.getElementById("frMyCode");if(co)co.textContent=pc||"IL-••••••";
  renderFriendsList();
  friendsLoad().then(()=>{try{renderFriendsList();}catch(e){}});
}
function renderFriendsList(){
  const box=document.getElementById("frList");if(!box)return;
  if(!FRIENDS.loaded){box.innerHTML=`<p class="small">${T("جارٍ تحميل أصدقائك…","Loading your friends…")}</p>`;return;}
  /* render-time self-guard: whatever the list holds, my own uid is never
     rendered as my own friend */
  const myUid=(typeof SESSION!=="undefined"&&SESSION&&SESSION.uid)||null;
  const list=(FRIENDS.list||[]).filter(u=>u&&u.uid&&(!myUid||u.uid!==myUid));
  box.innerHTML=list.length?list.map(u=>`<div class="owrow">${(typeof anyAvatarHTML==="function")?anyAvatarHTML(u.name,u.pic||"",34,u.frame||"",u.fx||""):""}<span class="grow"><b>${escHTML(u.name)}</b>${u.nick?` <span class="small">@${escHTML(u.nick)}</span>`:""}</span><button class="btn sm" data-frdel="${escHTML(u.uid)}">${T("حذف","Remove")}</button></div>`).join("")
    :`<p class="small">${T("لسه معندكش أصدقاء: شارك معرفك مع أصحابك، أو ضيف صديق بمعرفه من فوق.","No friends yet: share your ID with your friends, or add a friend by their ID above.")}</p>`;
  box.querySelectorAll("[data-frdel]").forEach(b=>{b.onclick=()=>friendsRemove(b.dataset.frdel);});
}
async function friendsRemove(uid){
  if(!friendsServer())return;
  try{
    const r=await sbCall(SB.from("friends").delete().eq("user_id",SESSION.uid).eq("friend_id",uid));
    if(r&&r.error)throw r.error;
    FRIENDS.list=(FRIENDS.list||[]).filter(u=>u.uid!==uid);
    renderFriendsList();
    try{renderStoreGiftUsers();}catch(e){}
  }catch(e){
    const m=document.getElementById("frMsg");if(m)m.textContent=T("ما قدرناش نحذف الصديق دلوقتي، حاول تاني.","Could not remove this friend right now, try again.");
  }
}
async function friendsAdd(){
  const inp=document.getElementById("frCode"),msg=document.getElementById("frMsg"),ok=document.getElementById("frOk"),btn=document.getElementById("frAddBtn");
  const say=(t,good)=>{if(msg)msg.textContent=good?"":t;if(ok)ok.textContent=good?t:"";};
  if(!friendsServer()){say(T("الأصدقاء بتشتغل من حسابك الأونلاين، سجّل الدخول بحسابك على السيرفر الأول.","Friends run through your online account, sign in with your server account first."));return;}
  const code=((inp&&inp.value)||"").trim().toUpperCase();
  if(!code){say(T("اكتب معرف صديقك الأول.","Enter your friend ID first."));return;}
  if(btn)btn.disabled=true;
  try{
    const r=await sbCall(SB.rpc("find_user_by_code",{p_code:code}));
    if(r&&r.error)throw r.error;
    const row=(r&&Array.isArray(r.data)&&r.data.length)?r.data[0]:null;
    if(!row||!row.uid){say(T("المعرف ده مش موجود: راجعه وحاول تاني","This ID was not found, check it and try again"));return;}
    if(row.uid===SESSION.uid){say(T("ده معرفك انت","That is your own ID"));return;}
    await friendsLoad();
    if((FRIENDS.list||[]).some(u=>u.uid===row.uid)){say(T("هو عندك في الأصدقاء أصلًا","They are already in your friends"));return;}
    const ins=await sbCall(SB.from("friends").insert({user_id:SESSION.uid,friend_id:row.uid}));
    if(ins&&ins.error)throw ins.error;
    if(inp)inp.value="";
    say(T("اتضاف لأصدقائك بنجاح ✓","Added to your friends ✓"),true);
    await friendsLoad(true);
    renderFriendsList();
    try{renderStoreGiftUsers();}catch(e){}
  }catch(e){
    say(T("حصل خطأ: حاول تاني.","Something went wrong: please try again."));
  }finally{if(btn)btn.disabled=false;}
}
(function wireFriends(){
  const add=document.getElementById("frAddBtn");if(add)add.onclick=friendsAdd;
  const inp=document.getElementById("frCode");
  if(inp)inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();friendsAdd();}});
  const cp=document.getElementById("frCopyCode");
  if(cp)cp.onclick=()=>{
    const pc=(typeof ensurePersonalCode==="function")?ensurePersonalCode():"";if(!pc)return;
    const done=ok=>{cp.textContent=ok?T("اتنسخ ✓","Copied ✓"):T("انسخ المعرف يدويًا من فوق","Copy the ID manually above");setTimeout(()=>{cp.textContent=T("نسخ الكود","Copy code");},1900);};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(pc).then(()=>done(true),()=>done(false));
    else done(false);
  };
})();

/* ---------- ACCOUNT HUB header card ---------- */
function renderHub(){
  const av=document.getElementById("hubAvatar");if(!av)return;
  const a=(typeof profAccount==="function")?profAccount():null;
  const p=(typeof profOf==="function")?profOf():null;
  const pb=document.getElementById("hubEditBtn");
  if(a){
    av.innerHTML=(typeof avatarHTML==="function")?avatarHTML(56):"";
    const nm=document.getElementById("hubName");if(nm)nm.textContent=a.name||"";
    const nk=document.getElementById("hubNick");if(nk)nk.textContent=(p&&p.nick)?("@"+p.nick):"";
    const em=document.getElementById("hubEmail");if(em)em.textContent=a.email||"";
    if(pb){pb.style.display="";pb.setAttribute("aria-label",T("تعديل الملف الشخصي","Edit profile"));}
  }else{
    const guest=(typeof SESSION!=="undefined"&&SESSION&&SESSION.mode==="guest");
    av.innerHTML=`<span class="avatar letter" style="width:56px;height:56px;font-size:22px">${guest?T("ز","G"):"؟"}</span>`;
    const nm=document.getElementById("hubName");if(nm)nm.textContent=guest?T("زائر","Guest"):"";
    const nk=document.getElementById("hubNick");if(nk)nk.textContent=guest?T("بتتصفح كزائر: من غير حفظ تقدم","Browsing as a guest: no progress is saved"):"";
    const em=document.getElementById("hubEmail");if(em)em.textContent="";
    if(pb)pb.style.display="none";
  }
  const xp=document.getElementById("hubXp");if(xp)xp.textContent=AR((typeof S!=="undefined"&&S.xp)||0);
  const gm=document.getElementById("hubGems");if(gm)gm.textContent=AR((typeof S!=="undefined"&&S.gems)||0);
  const tr=document.getElementById("hubTier");if(tr)tr.textContent=T("الرتبة: ","Rank: ")+((typeof rankOf==="function")?rankOf((typeof S!=="undefined"&&S.xp)||0).cur[0]:"");
  const tc=document.getElementById("hubTitleChip");
  if(tc){const lbl=(typeof titleLabel==="function")?titleLabel((typeof ownTitleKey==="function")?ownTitleKey():""):"";tc.style.display=lbl?"":"none";tc.textContent=lbl;}
  const oc=document.getElementById("hubOwnerCard");if(oc)oc.style.display=((typeof isOwnerSession==="function")&&isOwnerSession())?"":"none";
}
(function wireHubPencil(){
  const pb=document.getElementById("hubEditBtn");if(!pb)return;
  pb.onclick=()=>{showScreen("scr-profile");const eb=document.getElementById("profEditBtn");if(eb)eb.click();};
})();
if(typeof refreshGemUI==="function"){const _rguHub=refreshGemUI;refreshGemUI=function(){_rguHub();const gm=document.getElementById("hubGems");if(gm)gm.textContent=AR((typeof S!=="undefined"&&S.gems)||0);};}
const _ssHub=showScreen;
showScreen=function(id){
  _ssHub(id);
  if(id==="scr-settings"){try{renderHub();}catch(e){}}
  if(id==="scr-profile"){try{renderVault();}catch(e){}}
  if(id==="scr-friends"){try{renderFriends();}catch(e){}}
  if(id==="scr-owner"||id.indexOf("scr-owner-")===0){try{renderOwnerBits();}catch(e){}}
};
const _alHub=applyLang;
applyLang=function(l){_alHub(l);try{renderHub();}catch(e){}try{if(typeof currentScreen!=="undefined"&&currentScreen==="scr-friends")renderFriends();}catch(e){}try{jcRenderPreview();}catch(e){}};
const _spHub=syncProfileUI;
syncProfileUI=function(){_spHub();try{renderHub();}catch(e){}};

/* ---------- STREAK: the once-a-day popup (replaces the toast + Home strip) ----------
   checkLoginStreak still claims exactly as before (rules, amounts and server
   writes untouched) and announces the claim through showStreakToast, that
   one announcement now opens a body-level popup with the day, the reward and
   the 7-day cycle. It can only appear when a claim actually happens, i.e.
   once per day. Gift popups wait for it: sbGiftPopup awaits its promise. */
window.__streakPopupPromise=null;window.__streakPopupResolve=null;
function streakPopupClose(){
  const ov=document.getElementById("streakPopOv");if(ov)ov.remove();
  if(window.__streakPopupResolve){const r=window.__streakPopupResolve;window.__streakPopupResolve=null;r();}
}
function showStreakPopup(adv){
  /* Bench-first frame v2 (2026-12-16): the streak popup never
     covers an open bench (book bench, virtual world workshop or
     core experiment workspace). The claim itself already happened
     exactly as before; only the announcement waits until the
     student leaves the bench, then it shows once. */
  var benchOpen=document.getElementById("bookBenchOverlay")
    ||document.querySelector('[id^="scr-vworld-"].on')
    ||document.querySelector("#scr-exp.on .ww-shell");
  if(benchOpen){
    if(!window.__streakPopupPromise)
      window.__streakPopupPromise=new Promise(res=>{window.__streakPopupResolve=res;});
    setTimeout(function(){showStreakPopup(adv);},1600);
    return;
  }
  streakPopupClose();
  if(!window.__streakPopupPromise)
    window.__streakPopupPromise=new Promise(res=>{window.__streakPopupResolve=res;});
  try{
    const cyc=adv.cycleDay||1;
    const cells=[];
    for(let i=0;i<7;i++){
      const reward=(i===6)?('<span class="cur gem">◆</span>'+AR(STREAK_GEMS)):(('<span class="cur xp">XP</span>')+AR(STREAK_XP[i]));
      let cls="scell",mark="";
      if(i<cyc-1){cls+=" got";mark="✓";}
      if(i===cyc-1){cls+=" today";mark=T("اليوم","Today");}
      cells.push('<div class="'+cls+'"><span class="sd">'+T("يوم ","Day ")+AR(i+1)+'</span><b>'+reward+'</b><span class="sm">'+mark+'</span></div>');
    }
    const rewardTxt=adv.gems?("+"+AR(adv.gems)+" "+T("جيم","gems")):("+"+AR(adv.xp)+" XP");
    const ov=document.createElement("div");ov.className="giftpop-ov";ov.id="streakPopOv";
    ov.innerHTML=`<div class="giftpop" style="max-width:410px"><div class="giftpop-emoji" aria-hidden="true">🔥</div>`
      +`<p class="giftpop-msg">${T("يوم ","Day ")}${AR(adv.count)}${T(" على التوالي!"," in a row!")}<br>${T("مكافأة النهاردة: ","Today reward: ")}<b>${rewardTxt}</b></p>`
      +`<div class="streakweek" style="margin:0 0 14px">${cells.join("")}</div>`
      +`<p class="small" style="margin:0 0 12px">${T("ادخل كل يوم عشان تكمّل السلسلة، اليوم السابع بيكافئك بـ ٥٠ جيم، ولو غبت يوم كامل العدّاد بيبدأ من الأول.","Sign in every day to keep the streak going, day 7 pays 50 gems, and missing a full day restarts the counter.")}</p>`
      +`<button class="btn primary block" id="streakPopOk">${T("تمام","Got it")}</button></div>`;
    document.body.appendChild(ov);
    const ok=ov.querySelector("#streakPopOk");if(ok)ok.onclick=streakPopupClose;
    ov.addEventListener("click",e=>{if(e.target===ov)streakPopupClose();});
  }catch(e){streakPopupClose();}
}
showStreakToast=function(adv){try{showStreakPopup(adv);}catch(e){}};
if(typeof sbGiftPopup==="function"){const _gpSeq=sbGiftPopup;sbGiftPopup=async function(text){if(window.__streakPopupPromise){try{await window.__streakPopupPromise;}catch(e){}}return _gpSeq(text);};}

/* ---------- COURSES: find-a-course, search, preview, then join ---------- */
let JC_FOUND=null;
function jcRenderPreview(){
  const pv=document.getElementById("jcPreview");if(!pv)return;
  const pw=document.getElementById("jcPassWrap"),jb=document.getElementById("jcJoin");
  const c=JC_FOUND;
  if(!c){pv.innerHTML="";if(pw)pw.style.display="none";if(jb)jb.style.display="none";return;}
  const custom=c.type==="custom";
  const joined=c._isMember===true||((typeof czEnrolled==="function")&&czEnrolled(czKey(c)));
  const mine=(typeof czMine==="function")&&czMine(c);
  /* a course WITH an organization leads with it, the org is the prominent
     identity of the course; the teacher stays as a secondary line. Only a
     course with no org falls back to the teacher byline alone. */
  const byline=c.org
    ?`<p style="margin-top:4px"><b>🏛 ${escHTML(c.org)}</b></p><p class="small" style="margin-top:2px">${T("كورس من إعداد:","Course by:")} ${escHTML(c.byName||"")}</p>`
    :`<p class="small" style="margin-top:4px">${T("كورس من إعداد:","Course by:")} ${escHTML(c.byName||"")}</p>`;
  pv.innerHTML=`<div style="border:1px solid var(--teal);border-radius:12px;padding:12px;background:var(--surface2)">
    <div class="row between"><b>${escHTML(c.title||"")}</b>${custom?`<span class="chip l1">${T("كورس متكامل","Integrated course")}</span>`:`<span class="chip l0">${AR(typeof c.expCount==="number"?c.expCount:(c.exps||[]).length)} ${T("تجربة","experiments")}</span>`}</div>
    ${byline}
    ${c.desc?`<p class="small" style="margin-top:4px">${escHTML(c.desc)}</p>`:""}
    <div class="row" style="margin-top:6px;gap:6px;flex-wrap:wrap">${czHasPassword(c)?`<span class="chip l1">🔒 ${T("مقفول بكلمة سر","Password-locked")}</span>`:`<span class="chip l0">${T("بالكود فقط","Code only")}</span>`}${(typeof econChip==="function")?econChip(c):""}${joined?`<span class="chip l0">✓ ${T("منضم","Joined")}</span>`:mine?`<span class="chip l0">${T("ده كورسك","Your course")}</span>`:""}</div>
  </div>`;
  if(pw)pw.style.display=czHasPassword(c)?"":"none";
  if(jb)jb.style.display="";
}
async function jcDoSearch(){
  const codeEl=document.getElementById("jcCode"),msg=document.getElementById("jcMsg");
  const say=t=>{if(msg)msg.textContent=t;};
  const code=((codeEl&&codeEl.value)||"").trim().toUpperCase();
  JC_FOUND=null;jcRenderPreview();
  if(!((typeof SESSION!=="undefined")&&(SESSION.mode==="user"||SESSION.mode==="owner"))){say(T("البحث والانضمام محتاجين حساب مسجل، الزائر ما بيتحفظلوش تقدم.","Searching and joining need a registered account, guest progress is not saved."));return;}
  if(!code){say(T("اكتب كود الكورس الأول.","Enter the course code first."));return;}
  /* Secure preview: the server answers with title/teacher/org/price and
     whether a password exists: never the code list, hash or salt. Local
     catalog search serves only sessions without a server account. */
  if(typeof sbServerSession==="function"&&sbServerSession()){
    say(T("بندور على الكورس…","Searching for the course…"));
    const secure=await sbSecureRpc("lookup_course_by_code",{p_code:code});
    if(secure.error){
        const m=String((secure.error&&secure.error.message)||secure.error||"");
        say(/rate_limited/i.test(m)
          ?T("محاولات بحث كتير في وقت قصير، استنى شوية وحاول تاني.","Too many searches in a short time, wait a little and try again.")
          :T("ما قدرناش ندور على الكورس، راجع اتصالك وحاول تاني.","We could not search for the course, check your connection and try again."));
        return;
      }
      if(!secure.data){say(T("الكود ده مش موجود: راجعه مع معلمك وحاول تاني.","That code was not found, check it with your teacher and try again."));return;}
    const preview=sbCourseObject(secure.data,{});
    preview._previewCode=code;
    JC_FOUND=preview;say("");jcRenderPreview();return;
  }
  if(typeof czEnsureCodes==="function")czEnsureCodes();
  const c=(typeof czByCode==="function")?czByCode(code):null;
  if(!c){say(T("الكود ده مش موجود: راجعه مع معلمك وحاول تاني.","That code was not found, check it with your teacher and try again."));return;}
  JC_FOUND=c;say("");jcRenderPreview();
}
(function wireCourseFind(){
  const sb2=document.getElementById("jcSearch");if(sb2)sb2.onclick=jcDoSearch;
  const ce=document.getElementById("jcCode");
  if(ce)ce.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();jcDoSearch();}});
})();

/* ================= COURSE ECONOMY: prices in gems, unlock gate on enrolment =================
   Client side of Server Batch 2b (live on the server):
   - courses.price_gems (integer, default 0; 0 means free) rides every
     server course row into the local course object as c.priceGems.
   - RPC unlock_course(p_course): one transaction writes the course_unlocks
     row and the gems debit; a second call answers already_unlocked and
     debits nothing; the course's teacher and the owner are exempt.
   - RPC owner_set_course_price(p_course, p_price): owner-only.
   BOOT PROBE discipline, the same as the daily-tasks system: on load the
   client calls unlock_course with the all-zero course id, a call that can
   never charge (no such course exists, so the RPC can only answer about
   the course). The function answering AT ALL proves the economy exists;
   only a missing-function answer (PGRST202 / could not find the function /
   42883) turns the whole price UI off for the session cycle. While the
   probe has not said «ok», ECON.on stays false and every price surface
   renders nothing: enrolment then behaves exactly as before this build.
   The student's own unlocks are read from course_unlocks (RLS: own rows
   only) and the balance shown at the gate is the fresh sum over the
   student's own gems_ledger rows, the same source the RPC computes from. */
const ECON={on:false,booted:false,booting:false,tryAt:0,unlocks:new Set(),unlockBusy:false};
function econServer(){return (typeof SESSION!=="undefined")&&(SESSION.mode==="user"||SESSION.mode==="owner")&&(typeof sbServerSession==="function")&&sbServerSession();}
async function econProbe(){
  let r;
  try{r=await sbCall(SB.rpc("unlock_course",{p_course:"00000000-0000-0000-0000-000000000000"}));}
  catch(e){return "retry";} /* sb-timeout and friends: transient */
  if(r&&r.error){
    const m=((r.error.message)?String(r.error.message):"")+" "+((r.error.code)?String(r.error.code):"");
    if(/could not find the function|PGRST202|42883/i.test(m))return "missing";
    if(/not_signed_in/i.test(m))return "defer";
    if(/permission denied|42501/i.test(m))return "defer";
    if(/course/i.test(m))return "ok"; /* the function answered about the course: it exists */
    return "retry";
  }
  const d=r?r.data:null;
  if(d&&typeof d==="object"&&d.status==="not_signed_in")return "defer";
  return "ok";
}
async function econLoadUnlocks(){
  try{
    const r=await sbCall(SB.from("course_unlocks").select("course_id").eq("user_id",SESSION.uid).limit(500));
    if(r&&!r.error&&Array.isArray(r.data))ECON.unlocks=new Set(r.data.map(x=>String(x.course_id)));
    else if(r&&r.error)console.error("[course-economy] course_unlocks load failed:",r.error);
  }catch(e){console.error("[course-economy] course_unlocks load failed:",e);}
}
async function econBoot(){
  if(ECON.booted||ECON.booting)return;
  if(!econServer())return;
  if(ECON.tryAt&&Date.now()-ECON.tryAt<15000)return;
  ECON.tryAt=Date.now();ECON.booting=true;
  try{
    const v=await econProbe();
    if(v==="missing"){ECON.on=false;ECON.booted=true;}
    else if(v==="ok"){
      ECON.on=true;ECON.booted=true;
      await econLoadUnlocks();
      econRefresh();
    }
    /* "defer" / "retry": ECON.booted stays false, so the session-ready
       chain and the next renderHome probe again once the session lands. */
  }catch(e){/* transient: a later renderHome retries */}
  ECON.booting=false;
}
function econRefresh(){
  try{czZone();}catch(e){}
  try{if(typeof currentScreen!=="undefined"&&currentScreen==="scr-course")renderCourseScreen();}catch(e){}
  try{if(typeof currentScreen!=="undefined"&&currentScreen==="scr-teacher"&&typeof CZ_MANAGE_ID!=="undefined"&&CZ_MANAGE_ID!=null)czOpenManage(CZ_MANAGE_ID);}catch(e){}
}
/* ---------- price display: catalogue chip + course-page gate line ---------- */
function econChip(c){
  if(!ECON.on||!c)return "";
  const p=+c.priceGems||0;
  if(p<=0)return `<span class="chip l0">${T("مجاني","Free")}</span>`;
  if(c.sid&&ECON.unlocks.has(String(c.sid)))return `<span class="chip l0">✓ ${T("مفتوح","Unlocked")}</span>`;
  return `<span class="chip l1">${AR(p)} ${T("جيم","gems")}</span>`;
}
function econGateHTML(c){
  if(!ECON.on||!c)return "";
  const p=+c.priceGems||0;
  if(p<=0)return `<p style="margin-top:10px"><span class="chip l0">${T("مجاني","Free")}</span> <span class="small">${T("الكورس ده مجاني: الانضمام بيه بالكود بس.","This course is free: joining it is by code only.")}</span></p>`;
  if(c.sid&&ECON.unlocks.has(String(c.sid)))return `<p style="margin-top:10px"><span class="chip l0">✓ ${T("مفتوح","Unlocked")}</span> <span class="small">${T("الكورس ده مفتوح لك بالفعل، انضم بالكود من قسم «الكورسات» وهيفتح لك على طول من غير أي دفع تاني.","This course is already unlocked for you, join with the code from the Courses section and it opens right away, with no further payment.")}</span></p>`;
  return `<p style="margin-top:10px"><span class="chip l1">${AR(p)} ${T("جيم","gems")}</span> <span class="small">${T("الكورس ده مدفوع: بيفتح بدفع سعره بالجيمز مرة واحدة وانت بتنضم بالكود، وبعدها بيبقى مفتوح لك على طول.","This course is paid: it unlocks by paying its price in gems once, while you join with the code, and then stays open to you for good.")}</span></p>`;
}
/* ---------- the enrolment gate: price check AFTER code + password ---------- */
function econGateApplies(c){
  return !!(ECON.on&&c&&c.sid&&(+c.priceGems||0)>0&&(typeof czMine!=="function"||!czMine(c))&&!(typeof isOwnerSession==="function"&&isOwnerSession())&&!ECON.unlocks.has(String(c.sid)));
}
async function econBalance(){
  try{
    if(econServer()){
      const r=await sbCall(SB.from("gems_ledger").select("amount").eq("user_id",SESSION.uid).limit(4000));
      if(r&&!r.error&&Array.isArray(r.data))return r.data.reduce((s,x)=>s+(+x.amount||0),0);
    }
  }catch(e){}
  return (typeof S!=="undefined"&&typeof S.gems==="number")?S.gems:0;
}
function econGateJoin(c){
  return new Promise(resolve=>{
    if(!econGateApplies(c)){resolve(true);return;}
    (async()=>{
      const bal=await econBalance();
      econShowUnlock(c,bal,resolve);
    })().catch(()=>resolve(false));
  });
}
function econShowUnlock(c,bal,resolve){
  const pv=document.getElementById("jcPreview");
  if(!pv){resolve(false);return;}
  const price=+c.priceGems||0;
  const short=Math.max(0,price-bal);
  const can=short<=0;
  pv.innerHTML=`<div style="border:1px solid var(--amber);border-radius:12px;padding:12px;background:var(--surface2)">
    <div class="row between"><b>${T("فتح الكورس بالجيمز","Unlock the course with gems")}</b><span class="chip l1">${AR(price)} ${T("جيم","gems")}</span></div>
    <p style="margin-top:6px"><b>${escHTML(c.title||"")}</b></p>
    <p class="small" style="margin-top:4px">${T("الكورس ده مدفوع: فتحه بيتدفع مرة واحدة بالجيمز وانت بتنضم، وبعدها بيبقى مفتوح لك على طول بكل دروسه واختباراته وتقدّمك فيه.","This course is paid: unlocking is paid once in gems while you join, and afterwards it stays open to you for good, with all its lessons, quizzes and your progress in it.")}</p>
    <div style="margin-top:8px">
      <div class="row between"><span class="small">${T("سعر الكورس","Course price")}</span><b>${AR(price)} ${T("جيم","gems")}</b></div>
      <div class="row between" style="margin-top:4px"><span class="small">${T("رصيدك الحالي من الجيمز","Your current gem balance")}</span><b>${AR(bal)} ${T("جيم","gems")}</b></div>
      ${can?"":`<div class="row between" style="margin-top:4px"><span class="small">${T("ينقصك","You are short")}</span><b style="color:var(--red)">${AR(short)} ${T("جيم","gems")}</b></div>`}
    </div>
    ${can?"":`<p class="small" style="margin-top:8px">${T("رصيدك مش كافي لفتح الكورس ده دلوقتي. بتكسب الجيمز من سلسلة الدخول اليومية، ومهام اليوم، والترقية بين الرتب، ودعوة الأصدقاء، ارجع وافتح الكورس لما رصيدك يكفي سعره.","Your balance is not enough to unlock this course yet. You earn gems from the daily login streak, the daily tasks, climbing the tiers, and inviting friends, come back and unlock the course once your balance covers its price.")}</p>`}
    <div class="row" style="margin-top:10px;gap:8px">
      <button class="btn primary grow" id="econUnlockBtn" ${can?"":"disabled"}>${T("افتح الكورس بـ ","Unlock the course for ")}${AR(price)} ${T("جيم","gems")}</button>
      <button class="btn" id="econUnlockCancel">${T("إلغاء","Cancel")}</button>
    </div>
    <p class="small" id="econUnlockMsg" style="margin-top:6px;min-height:1em"></p>
  </div>`;
  const msg=document.getElementById("econUnlockMsg");
  const cancel=document.getElementById("econUnlockCancel");
  if(cancel)cancel.onclick=()=>{try{jcRenderPreview();}catch(e){}resolve(false);};
  const btn=document.getElementById("econUnlockBtn");
  if(btn)btn.onclick=async()=>{
    if(ECON.unlockBusy)return;
    ECON.unlockBusy=true;
    btn.disabled=true;if(cancel)cancel.disabled=true;
    btn.textContent=T("جارٍ فتح الكورس…","Unlocking the course…");
    try{
      const r=await sbCall(SB.rpc("unlock_course",{p_course:c.sid}));
      if(r&&r.error){
        if(msg)msg.textContent=(typeof sbErrText==="function")?sbErrText(r.error):String((r.error&&r.error.message)||r.error);
        resolve(false);return;
      }
      const d=r?r.data:null;
      const st=(d&&typeof d==="object")?String(d.status||""):(typeof d==="string"?d:"");
      if(st==="already_unlocked"){
        ECON.unlocks.add(String(c.sid));
        if(msg)msg.textContent=T("الكورس مفتوح لك أصلًا: بنكمّل انضمامك من غير أي خصم جديد.","The course is already unlocked for you, completing your joining with no new charge.");
        resolve(true);return;
      }
      if(st==="insufficient"||st==="insufficient_balance"||st==="insufficient_funds"||st==="not_enough_gems"){
        const nb=(d&&typeof d==="object"&&typeof d.balance==="number")?d.balance:bal;
        const sh=Math.max(0,price-nb);
        if(msg)msg.textContent=T("رصيدك مش كافي: ينقصك ","Your balance is not enough: you are short ")+AR(sh)+T(" جيم. بتكسب الجيمز من سلسلة الدخول اليومية، ومهام اليوم، والترقية بين الرتب، ودعوة الأصدقاء."," gems. You earn gems from the daily login streak, the daily tasks, climbing the tiers, and inviting friends.");
        resolve(false);return;
      }
      if(st==="banned"){
        if(msg)msg.textContent=T("حسابك موقوف حاليًا، فمش ممكن فتح كورسات مدفوعة دلوقتي، الانضمام ما اكتملش وما اتخصمش أي جيم.","Your account is currently suspended, so paid courses cannot be unlocked right now, joining did not complete and no gems were charged.");
        resolve(false);return;
      }
      if(st===""||st==="unlocked"||st==="ok"||st==="success"){
        ECON.unlocks.add(String(c.sid));
        if(d&&typeof d==="object"&&typeof d.balance==="number")S.gems=d.balance;
        else S.gems=Math.max(0,(S.gems||0)-price);
        try{if(typeof refreshGemUI==="function")refreshGemUI();}catch(e){}
        resolve(true);return;
      }
      if(msg)msg.textContent=T("السيرفر رد بحالة غير متوقعة: ","The server answered with an unexpected status: ")+st+T("، الانضمام ما اكتملش، وما اتخصمش أي جيم.",", joining did not complete, and no gems were charged.");
      resolve(false);
    }catch(e){
      if(msg)msg.textContent=(typeof sbErrText==="function")?sbErrText(e):String((e&&e.message)||e);
      resolve(false);
    }finally{ECON.unlockBusy=false;}
  };
}
/* ---------- owner: price control (manage panel + course page) ---------- */
function econPriceBoxHTML(c){
  const p=+c.priceGems||0;
  return `<h4 style="margin:0 0 4px">${T("سعر الكورس بالجيمز","Course price in gems")}</h4>
  <p class="small">${T("السعر الحالي: ","Current price: ")}<b class="econ-price-cur">${p>0?(AR(p)+" "+T("جيم","gems")):T("مجاني","Free")}</b></p>
  <label class="fldlbl" style="margin-top:8px">${T("سعر جديد (٠ يعني مجاني)","New price (0 means free)")}</label>
  <div class="row" style="gap:8px"><input class="fld econ-price-in" type="number" min="0" step="1" inputmode="numeric" dir="ltr" style="max-width:170px" value="${p}"><button class="btn primary econ-price-save" type="button">${T("حفظ السعر","Save price")}</button></div>
  <p class="small econ-price-msg" style="margin-top:6px;min-height:1em"></p>
  <p class="small">${T("الطالب بيدفع السعر ده مرة واحدة بالجيمز وهو بينضم بالكود، وبعدها الكورس بيبقى مفتوح له على طول. تغيير السعر بيأثر على اللي هينضموا بعد كده بس، والمنضمون أصلًا مش بيتأثروا.","A student pays this price once in gems while joining with the code, and the course then stays open to them for good. Changing the price affects only students who join afterwards; students already in are never affected.")}</p>`;
}
function econWirePriceBox(root,c){
  if(!root)return;
  const inp=root.querySelector(".econ-price-in"),btn=root.querySelector(".econ-price-save"),msg=root.querySelector(".econ-price-msg"),cur=root.querySelector(".econ-price-cur");
  if(!inp||!btn)return;
  btn.onclick=async()=>{
    const say=t=>{if(msg)msg.textContent=t;};
    const raw=String(inp.value||"").trim();
    if(!/^\d+$/.test(raw)){say(T("اكتب سعرًا صحيحًا: صفر أو رقم كامل موجب، من غير كسور ولا علامات ولا حروف، السعر ما اتحفظش.","Enter a valid price: zero or a whole positive number, with no fractions, signs or letters, the price was not saved."));return;}
    const price=parseInt(raw,10);
    if(!c.sid){say(T("الكورس ده لسه مش محفوظ على السيرفر، السعر بيتحفظ على السيرفر، فاستنى لما الكورس يتزامن وحاول تاني.","This course is not saved on the server yet, the price is stored on the server, so wait until the course syncs and try again."));return;}
    if(btn.disabled)return;
    btn.disabled=true;btn.textContent=T("جارٍ الحفظ…","Saving…");
    try{
      const r=await sbCall(SB.rpc("owner_set_course_price",{p_course:c.sid,p_price:price}));
      if(r&&r.error){say((typeof sbErrText==="function")?sbErrText(r.error):String((r.error&&r.error.message)||r.error));return;}
      const d=r?r.data:null;
      const st=(d&&typeof d==="object")?String(d.status||""):(typeof d==="string"?d:"");
      if(st&&st!=="ok"&&st!=="updated"&&st!=="success"&&st!=="price_set"){say(T("السيرفر رفض حفظ السعر: ","The server refused to save the price: ")+st);return;}
      c.priceGems=price;
      if(cur)cur.textContent=price>0?(AR(price)+" "+T("جيم","gems")):T("مجاني","Free");
      say(T("اتحفظ السعر: ","Price saved: ")+(price>0?(AR(price)+" "+T("جيم","gems")):T("الكورس بقى مجاني","the course is now free"))+T("، الطلاب بيشوفوه من دلوقتي.",", students see it from now on."));
      try{czZone();}catch(e){}
      try{if(typeof renderTcMine==="function")renderTcMine();}catch(e){}
    }catch(e){say((typeof sbErrText==="function")?sbErrText(e):String((e&&e.message)||e));}
    finally{btn.disabled=false;btn.textContent=T("حفظ السعر","Save price");}
  };
}
function econRenderManagePrice(id){
  if(!ECON.on||!(typeof isOwnerSession==="function"&&isOwnerSession()))return;
  const body=document.getElementById("tcManBody");if(!body)return;
  if(body.querySelector(".econ-price-box"))return;
  const c=(typeof myCourses==="function")?myCourses().find(x=>x.id===id):null;
  if(!c)return;
  const box=document.createElement("div");
  box.className="econ-price-box";
  box.style.cssText="margin-top:14px;border-top:1px solid var(--line);padding-top:12px";
  if(!c.sid){
    box.innerHTML=`<h4 style="margin:0 0 4px">${T("سعر الكورس بالجيمز","Course price in gems")}</h4><p class="small">${T("الكورس ده لسه مش محفوظ على السيرفر، أول ما يتزامن مع حسابك الأونلاين هتقدر تحط له سعر من هنا.","This course is not saved on the server yet, once it syncs with your online account you can set its price here.")}</p>`;
  }else{
    box.innerHTML=econPriceBoxHTML(c);
  }
  body.appendChild(box);
  if(c.sid)econWirePriceBox(box,c);
}
function econRenderCoursePriceCard(){
  if(!ECON.on||!(typeof isOwnerSession==="function"&&isOwnerSession()))return;
  if((typeof QZ_TAKE!=="undefined"&&QZ_TAKE)||(typeof LS_VIEW!=="undefined"&&LS_VIEW)||(typeof CERT_VIEW!=="undefined"&&CERT_VIEW))return;
  const body=document.getElementById("csBody");if(!body)return;
  if(body.querySelector(".econ-price-box"))return;
  const c=(typeof CZ_CUR!=="undefined"&&CZ_CUR)?czByKey(CZ_CUR):null;
  if(!c||!c.sid)return;
  const card=document.createElement("div");
  card.className="card econ-price-box";
  card.style.marginTop="12px";
  card.innerHTML=econPriceBoxHTML(c);
  body.appendChild(card);
  econWirePriceBox(card,c);
}
/* wiring: wrappers only, chained onto the current functions */
const _omEcon=czOpenManage;
czOpenManage=function(id){
  _omEcon(id);
  try{econRenderManagePrice(id);}catch(e){}
};
const _rcsEcon=renderCourseScreen;
renderCourseScreen=function(){
  _rcsEcon();
  try{econRenderCoursePriceCard();}catch(e){}
};
const _lscEcon=lsRenderCustomCourse;
lsRenderCustomCourse=function(c){
  _lscEcon(c);
  try{econRenderCoursePriceCard();}catch(e){}
};
if(typeof renderHome==="function"){const _rhEcon=renderHome;renderHome=function(){_rhEcon();try{econBoot();}catch(e){}};}
if(typeof sbLoadExtras==="function"){const _leEcon=sbLoadExtras;sbLoadExtras=async function(uid,role){await _leEcon(uid,role);try{ECON.booted=false;ECON.on=false;ECON.tryAt=0;ECON.unlocks=new Set();await econBoot();}catch(e){}};}
try{econBoot();}catch(e){}
/* test hook (harness): economy state + fixture renders, so driven checks can
   prove the probe-off hiding, the price badge math and the unlock screen's
   numbers without a signed-in priced-course fixture. */
window.__econTest={
  state:function(){return {on:ECON.on,booted:ECON.booted,unlocks:Array.from(ECON.unlocks)};},
  setOn:function(v){ECON.on=!!v;ECON.booted=true;try{econRefresh();}catch(e){}},
  chip:function(c){return econChip(c);},
  gate:function(c){return econGateHTML(c);},
  math:function(price,balance){price=+price||0;balance=+balance||0;return {price:price,balance:balance,shortfall:Math.max(0,price-balance),canAfford:balance>=price};},
  setUnlocks:function(ids){ECON.unlocks=new Set((ids||[]).map(String));},
  showUnlock:function(price,balance){econShowUnlock({title:T("كورس تجريبي","Fixture course"),sid:"00000000-0000-0000-0000-000000000001",priceGems:+price||0},+balance||0,function(){});return !!document.getElementById("econUnlockBtn");}
};

/* ---------- THEORY SECTIONS AS ACCORDIONS (entry screen + catalog) ----------
   theoryBlock is the ONE renderer behind every on-screen theory: the
   catalog wraps it in details.th, and the EXPERIMENT ENTRY screen injects
   it straight into #theoryBody. Its sections used to come out flat, a .thlaw header div followed by its body, so on the entry screen the
   whole theory was one long expanded page with plain bold titles and
   nothing tappable. This wrapper regroups the SAME html (content, order
   and formulas untouched) into details.thsec accordion items: each .thlaw
   header becomes a summary carrying the rotating .thchev chevron, its body
   follows inside, the first section starts open, and the document toggle
   listener closes the sibling sections when one opens. The print/PDF path
   (forPrint) bypasses this entirely and keeps the flat layout, and the PDF
   stage builder opts out explicitly through window.__theoryBlockRaw. */
const THSEC_CHEV='<svg class="thchev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
function theorySectionize(html){
  if(!html||html.indexOf("thlaw")<0)return html;
  const host=document.createElement("div");host.innerHTML=html;
  const out=document.createElement("div");
  let body=null,first=true;
  Array.from(host.childNodes).forEach(node=>{
    if(node.nodeType===1&&node.classList&&node.classList.contains("thlaw")){
      const d=document.createElement("details");d.className="thsec";
      if(first){d.setAttribute("open","");first=false;}
      const sm=document.createElement("summary");
      const sp=document.createElement("span");sp.innerHTML=node.innerHTML;
      sm.appendChild(sp);
      const tmp=document.createElement("div");tmp.innerHTML=THSEC_CHEV;
      sm.appendChild(tmp.firstChild);
      d.appendChild(sm);
      body=document.createElement("div");body.className="thsecbody";
      d.appendChild(body);
      out.appendChild(d);
    }else if(body){
      body.appendChild(node);
    }else{
      out.appendChild(node);
    }
  });
  return out.innerHTML;
}
if(typeof theoryBlock==="function"){
  const _tbRawFix=theoryBlock;
  window.__theoryBlockRaw=_tbRawFix;
  theoryBlock=function(e,forPrint){
    const h=_tbRawFix(e,forPrint);
    if(forPrint)return h;
    try{return theorySectionize(h);}catch(err){return h;}
  };
}

/* ---------- THEORY PDF LINKS (perfection pass, Part C) ----------
   THEORY_LINKS maps an experiment number to an object holding the
   Google Drive URLs of its full theory PDF, one per language:
   {ar: "...", en: "..."}: either field may be absent. Entries are
   added one experiment at a time during the perfection pass. The
   additive rule below wraps the theory renderer last: when an
   experiment has an entry with at least one language URL, its theory
   screen shows a clean panel (a short line and one button per
   available language, each opening its Drive file in a new tab)
   instead of the written theory. Experiments without an entry, or
   with an entry holding neither field, keep their in-app theory
   exactly as before, and the print path is untouched. */
const THEORY_LINKS={1:{ar:"https://drive.google.com/file/d/1KBhb922-MVwLEV2APLPiPMUFnXQYCqOK/view",en:"https://drive.google.com/file/d/1-W_zn_tpiPCNuKNdY2VLbQJGxzciut7-/view"},2:{ar:"https://drive.google.com/file/d/1xSdas-b-P3ZTTMEiB2jcDcI8OFpXSwq8/view",en:"https://drive.google.com/file/d/1jQqdvU9E6-a3JKxW5LO4tphROfVK5eiV/view"},3:{ar:"https://drive.google.com/file/d/1SmbA9PXtw71LjPP-vbzTSu0O1GyX8rv0/view",en:"https://drive.google.com/file/d/1E4MLCRzZ28boZp4AWZ6nCntu8Mwv4lWY/view"},4:{ar:"https://drive.google.com/file/d/1TmZ-SmMdXtz-yrpJxll2CFK7fNUTvijb/view",en:"https://drive.google.com/file/d/12rK4htssN5kyA8rtdZkcg3nM4NW0hghF/view"},5:{ar:"https://drive.google.com/file/d/1E85c5Jkbh1BZMHhtp48QJXLfgbLScrlv/view",en:"https://drive.google.com/file/d/11LffqL8UzS7XMx3Ml1Tc2mYwoXNVXms7/view"},6:{ar:"https://drive.google.com/file/d/1UmzFNkQz7_RAvMwGasl17yUVBnPHEFL4/view",en:"https://drive.google.com/file/d/1OjO21u6c5pMKWo6xeQxTI0GeJQIkN3jl/view"},7:{ar:"https://drive.google.com/file/d/1X-bTQXD__5EFHb-PFNuDzTrvns_-XC7g/view",en:"https://drive.google.com/file/d/1EUVzPOfNtwh2VbhcxeX4W0CQWqnyxbUZ/view"},8:{ar:"https://drive.google.com/file/d/1kl4xycH0R8iDyUv4o6oK1QD9g6FFjw0_/view",en:"https://drive.google.com/file/d/1UozyVYHMzByE75UBTNBclLLYTN-N-CDg/view"},9:{ar:"https://drive.google.com/file/d/138yqB-0Vb2XCwYM9EjPrdfi1QLtTtWy6/view",en:"https://drive.google.com/file/d/1jgqXTPqVvGig1wfKe4OK4pE8Ci-5lKDG/view"},10:{ar:"https://drive.google.com/file/d/1LbKI8N8uNTMOgyccu4F4bSPjtUIr0DWx/view",en:"https://drive.google.com/file/d/1ikVk87g0E3Ez67PDhdFYH4HGvU1yQb4L/view"},11:{ar:"https://drive.google.com/file/d/1CLraDSvH8HXbJ025KdhVNvmUw5ov6CQH/view",en:"https://drive.google.com/file/d/1if5NK6AcBDKPjmy5Ayj5btDO8EQcbGd9/view"},12:{ar:"https://drive.google.com/file/d/1p_pcEaRZYJmLNDJf9pcOaLJmq7wABwK3/view",en:"https://drive.google.com/file/d/1duz1tFuXMmb0kMkoBReV9i486yxYJhp0/view"},13:{ar:"https://drive.google.com/file/d/12QPS0Lzh9QHuUVRsMvs2YoGJt-MhRUSt/view",en:"https://drive.google.com/file/d/1oAmN0F1ZF5UMEYvL037g8Q3uDzAy09Dl/view"},14:{ar:"https://drive.google.com/file/d/1dup1n70YLEagzXt4ZLZDdtNLdoDZuD9h/view",en:"https://drive.google.com/file/d/1_e3UpP5AMlP9MKr1tfdMeJ2vmu-OKS0N/view"},15:{ar:"https://drive.google.com/file/d/1jcShYi0dtaupmOptKNk3uFJncCSKoOxx/view",en:"https://drive.google.com/file/d/1BL5X9k6qlRQyRLx_cdZ_hAJ_PM7sFShW/view"},16:{ar:"https://drive.google.com/file/d/14OYmFBb6rC95af4Bd1_NeEzbV0LN2cGC/view",en:"https://drive.google.com/file/d/1LV-0or4Te-soJUrFlk2wBbG1U8fJWMXm/view"},17:{ar:"https://drive.google.com/file/d/1KwNzd8AqFRbf2S34yAQ4jUBS-Rh-svWq/view",en:"https://drive.google.com/file/d/17XwpEFMvmetlXkhxdwHbrbd2mj0VVOH4/view"},18:{ar:"https://drive.google.com/file/d/1ffvP_2WINexa1EGc8-hONt9SODfSnhdw/view",en:"https://drive.google.com/file/d/1Aog9q6oEBI992gGrsy_NgBRV3hcR-5CT/view"},19:{ar:"https://drive.google.com/file/d/16yFPRwtZyBb95vCNq9n-IDuqUMZ5KS37/view",en:"https://drive.google.com/file/d/198y00QKzNoCjGW9piGwBnGbMaGH9qRr9/view"},20:{ar:"https://drive.google.com/file/d/1O3f1SLp0tLf3UYBcO3mDalXqc7riBsHM/view",en:"https://drive.google.com/file/d/1WvUE5eEnbRpwbVVVHvkPAFJwhZCQQc2C/view"},21:{ar:"https://drive.google.com/file/d/1-MpE6IU8yfgShcYbfvoSD3hX0nYK3Ht5/view",en:"https://drive.google.com/file/d/1O7Jn6VD2zg3ckTJ1U9KzpR87A59BS_oh/view"},22:{ar:"https://drive.google.com/file/d/1A9XfP_TAUxxkQVfosDoUDDlu_xQwcCyD/view",en:"https://drive.google.com/file/d/1TwEOML0XkRYTvjO-4Lfadb3Y0WdZL5uu/view"},23:{ar:"https://drive.google.com/file/d/1e7hEv-IwHP2k--OAz1utm-vjokvUAtV3/view",en:"https://drive.google.com/file/d/1nupjvI7x2j0yoxLHnio2zr6jCrcOM-Dy/view"},24:{ar:"https://drive.google.com/file/d/1kF-9k7WXFcRZIdPtg_52oEznrKgOyA2I/view",en:"https://drive.google.com/file/d/1IdNRzLsNnxfG_Awk1LqUixH1lAeOgNcQ/view"},25:{ar:"https://drive.google.com/file/d/1XoGzAug7cgj3QW63i7AWoP7GWQGl6XPY/view",en:"https://drive.google.com/file/d/1rskFmCehGnz8_251mChuDZVW5uC5eZfb/view"},26:{ar:"https://drive.google.com/file/d/1nhy5Rd-fbneP44FQvHmPKhVkdyqbYhOF/view",en:"https://drive.google.com/file/d/1ElEUc9eKPsT1vdwuMlm4EMbTXfKhPIt5/view"},27:{ar:"https://drive.google.com/file/d/13cCQCocU3jlK5apuprZ4EkxWdsuqksFz/view",en:"https://drive.google.com/file/d/1R_o5fe_xcmX8_RSHt_r-jPvMo8fMeNNU/view"},28:{ar:"https://drive.google.com/file/d/1pMmjpmH9kGcKSdIhZB2oJ3L2DjBf_yj0/view",en:"https://drive.google.com/file/d/1hxejWIDB9PfepM7-6SMhT104WbfIvup4/view"},29:{ar:"https://drive.google.com/file/d/1mQYyj-YmHwd3Ejz12Hjsqg3jnTEX0mYN/view",en:"https://drive.google.com/file/d/1rVmmFy7694nyLOyNCGKt3kF7T-YJufhv/view"},30:{ar:"https://drive.google.com/file/d/1fELAwRFFPeMzXip5Nhm-GvihbMAC2LLG/view",en:"https://drive.google.com/file/d/1tG-4zoim4-kb3ULaCoXrNBF3pydM75x9/view"},31:{ar:"https://drive.google.com/file/d/1Ue0HcJKT9lQucddhRZIHQ0mWOa1ZaK28/view",en:"https://drive.google.com/file/d/1CwgQ-ynuPssko_8Ohe_niVF_b_iJoDtf/view"},32:{ar:"https://drive.google.com/file/d/1Z0NVLFXBYzZmub_YkwB_jXVoboPzliy0/view",en:"https://drive.google.com/file/d/1pSzLUdokutbk2gGDo53wFe1iQYFAbKZC/view"},33:{ar:"https://drive.google.com/file/d/1dDUJvRjN2V_g3yfe7jrB8rPWDztronO2/view",en:"https://drive.google.com/file/d/1RS2uBJfu46dCSSWlBqRNF59GErMM8wq_/view"},34:{ar:"https://drive.google.com/file/d/1o3GQnRGhMU4mCQDm6Q6uVOx5xYgkggEw/view",en:"https://drive.google.com/file/d/1pJaDM0fDuXrxzyPo6Gm3vNawGT9H_-KX/view"},35:{ar:"https://drive.google.com/file/d/1wsS6KpfZ9Cy1D3KPc5EDbTYaQRv1oLg_/view",en:"https://drive.google.com/file/d/1sUoDmGUez_4n3ZlHqLVdUSROkYkguTiR/view"},36:{ar:"https://drive.google.com/file/d/1zzPsYyb8e8gdvT8gYjMrSNlzqaUHJInH/view",en:"https://drive.google.com/file/d/1lXUiR37zyeKR0KM9M93BaVYulX6DV-ZZ/view"},37:{ar:"https://drive.google.com/file/d/1nEFqwqca4YJ9aAjwWvfP7xbFi3NxjUx_/view",en:"https://drive.google.com/file/d/1-YDXl5zjulg67I9E0qLpC4G4jAt6x6mw/view"},38:{ar:"https://drive.google.com/file/d/1AbMLNYt1sv79iV8HgB7NRpSBS_BOfSLo/view",en:"https://drive.google.com/file/d/1WWPHLrI7Qz4UwQfy4TDOH4D3LrUFIVnQ/view"},39:{ar:"https://drive.google.com/file/d/1Efp6KCfwTOrMFAl2wvA2Nh4FQAcGf_G6/view",en:"https://drive.google.com/file/d/17DVs50qRLifYluyqI7JHwesiHMj9i3KQ/view"},40:{ar:"https://drive.google.com/file/d/1qLRy6GJom3u4Knsks9A0sOrws_Rv_KH-/view",en:"https://drive.google.com/file/d/1mBF6pmxQiv2gmy3rmNq55sSfV_t0yVsD/view"},41:{ar:"https://drive.google.com/file/d/1pFWZzhwtDgQzEbIRckmY0XsvtE12-sKX/view",en:"https://drive.google.com/file/d/1LvGEzgrs3JqAuJRvH_FqVATbLgkha-uO/view"},42:{ar:"https://drive.google.com/file/d/1A71QnJZjugGRWQLkWriDPEmK7vqSIi2Q/view",en:"https://drive.google.com/file/d/1JeygbGDMXFSu4LyWvsp1Sd3btMq9lupI/view"},43:{ar:"https://drive.google.com/file/d/1wclGuR8BJZQT8zfrS334n4tMFbxXyZ1J/view",en:"https://drive.google.com/file/d/1aYFnIPDRZoIp7GHl48tiSdFHh5LFWpc3/view"},44:{ar:"https://drive.google.com/file/d/1qaPuSipxXMi8-w9H_-GFFAmmDGV7Mo-8/view",en:"https://drive.google.com/file/d/1SvIY6_WtAJaHPV59_br3LYnrURLy8Bg5/view"},45:{ar:"https://drive.google.com/file/d/1vvmTNszYo9kZk7MrX10FKhfxa02RAY_g/view",en:"https://drive.google.com/file/d/1-NsUQk2LAU2r4XX_Jm0TVmUOlazFeOkl/view"},46:{ar:"https://drive.google.com/file/d/1SnWCya5Jv2GRjyCarp1FgSFTdMBR_SUX/view",en:"https://drive.google.com/file/d/1l3mne3Ogbf1b5VzrfbxiRFMirgmDhz40/view"},47:{ar:"https://drive.google.com/file/d/1zv6T6-urQiQtJl9qurYNPIUGMk8x21Pt/view",en:"https://drive.google.com/file/d/1Rqh8IrcS6vNki26gt0apMNq5I4W_nqjZ/view"},48:{ar:"https://drive.google.com/file/d/16dmR04ELNrj7KCs7F5_xo1mkTRuWa4Oy/view",en:"https://drive.google.com/file/d/15EeaC_uOp9XECvJviYHAzL1CLFfmEt17/view"},49:{ar:"https://drive.google.com/file/d/14H2APjTrpGCtIoObnLiYEfe9abNmhN1Z/view",en:"https://drive.google.com/file/d/1RkLauZCX6rHaDtdpV_9qHU7n647gLFqX/view"},50:{ar:"https://drive.google.com/file/d/17WdzWvwuC1uExElFJvbeBLPLcJ2TgIb5/view",en:"https://drive.google.com/file/d/1n44dkWPHt-q9lu34ZyAH-yVAHTlA1ZJB/view"},51:{ar:"https://drive.google.com/file/d/1sVb3DPwsSjemXBm13uALikvMMByqOENg/view",en:"https://drive.google.com/file/d/1lhzRQSJtXThWeUUOFu_ymTMC5qjiWuuZ/view"},52:{ar:"https://drive.google.com/file/d/1tmmwj3dtuZ-8Mqj3dqJ28kuOcR2pp2H5/view",en:"https://drive.google.com/file/d/1iGv4mTET_JLzh9jTAm6JU3NxT64a7TJp/view"},53:{ar:"https://drive.google.com/file/d/1WIMFaO6WUu78cC1_iWJTtnXNTmh1moN_/view",en:"https://drive.google.com/file/d/1GqhAwkfVzZW9nVQvz2-vtER-TN6EegSZ/view"},54:{ar:"https://drive.google.com/file/d/1SgZlpflxRIcSdtDWsxzZtUIqIPWIt6Hi/view",en:"https://drive.google.com/file/d/19eqXLN5uNQeFTAEDw1LvxBpVuhQdx7Ow/view"},55:{ar:"https://drive.google.com/file/d/1j9AeeWx17fDDlY12XB3Czamf6fwOnz7L/view",en:"https://drive.google.com/file/d/1qupG6csb3frnBj5EaAsXjF2T5soj63xe/view"},56:{ar:"https://drive.google.com/file/d/1qoaxiwt5Kev7euZ5Gi1E2N45QKaWpO0g/view",en:"https://drive.google.com/file/d/1362i3CvZIAnduwa-ADVxcnCAVwFixCHO/view"},57:{ar:"https://drive.google.com/file/d/17__EF2NVzPwPXnAnt9Q2mYsc2pnrfWAK/view",en:"https://drive.google.com/file/d/1ysOX7cGkjaOovTKgZ2lM_Tz2Aw1hL2OR/view"},58:{ar:"https://drive.google.com/file/d/1qePp4uUOtrqCe3C_e7PxfALkwwWNZoSY/view",en:"https://drive.google.com/file/d/1UNNxhK2L0P-G8_vx2IzqFUlpUPU1F_wP/view"},59:{ar:"https://drive.google.com/file/d/1mseNlVIDQpnYZD133v2Jt5f7Zgy7XUVo/view",en:"https://drive.google.com/file/d/11bhyvscN8gR9j2PY378xszMNQ7yu35lY/view"},60:{ar:"https://drive.google.com/file/d/1WB3zUY01Qa9VrTzlQdcqZK1gfWYRA365/view",en:"https://drive.google.com/file/d/1LM6_XXC6wOCpaXC_sNT379z9uUzcR2cO/view"},61:{ar:"https://drive.google.com/file/d/1HpcfB-YnkKpe6qk8hshPXYYcWCmFqMwt/view",en:"https://drive.google.com/file/d/1wZSHKLN-kiFtNwgskIY3m2MV04wrnDFn/view"},62:{ar:"https://drive.google.com/file/d/1XN-YFu_c9GMSEiBDGtpLeZQqQUeeJ0QJ/view",en:"https://drive.google.com/file/d/1FzVSNqcZlDNWopGswm444llV7C72N8mf/view"},63:{ar:"https://drive.google.com/file/d/101RIqBGhLpr7MSo7bMVvgW0_dEYVqjsO/view",en:"https://drive.google.com/file/d/1UyvXqjpTgDj9pQDXUYValTmRHzc3jsYI/view"},64:{ar:"https://drive.google.com/file/d/1QZ9h4qqNn7EBxliqI4TK39V7uyY3_Nfu/view",en:"https://drive.google.com/file/d/1wl45-P0DGAYxKH3JP5E-HPskDMm0qcO5/view"},65:{ar:"https://drive.google.com/file/d/19hTkPW0-eu0gc5qyFoE9AODuXe_ClG2O/view",en:"https://drive.google.com/file/d/15MS3wvpSBqq-4HB6exnMHSgM9iBZEd0a/view"},66:{ar:"https://drive.google.com/file/d/1UX_sbDEFav0ACiRhCrE8XFwm4pyzKspF/view",en:"https://drive.google.com/file/d/1xjGbS2QK1jsGEetD0417hLqtYp-OSIJT/view"},67:{ar:"https://drive.google.com/file/d/1YC1eNbi85KmQ_VWuGW16CpdonnwMCE-F/view",en:"https://drive.google.com/file/d/1gAgMSloUiQtWn4gO1_Nm3iEvzSHhiqQd/view"},68:{ar:"https://drive.google.com/file/d/1-CGLQj6OooErSjRzKEKpL1zGV3ertuz8/view",en:"https://drive.google.com/file/d/1IN5rUGCGvpwwnyS94XPF_QpGYZ_7dj23/view"},69:{ar:"https://drive.google.com/file/d/1aWboY2_rZIqnQe3r9Nybn95eO1EyJxPC/view",en:"https://drive.google.com/file/d/1ukq986KR9QsVlsxGHzfbOPteS-RE6JAo/view"},70:{ar:"https://drive.google.com/file/d/1HQJZNZRJnyOBHs8NB6dgUe6ubP1_Qftw/view",en:"https://drive.google.com/file/d/1vaCTYyvHGHpe3pYsP1UbPsKaHTb_Bn4_/view"},71:{ar:"https://drive.google.com/file/d/1fa-b71KjkU09J5LUgIMeoF2H5CekS5u-/view",en:"https://drive.google.com/file/d/1TIx8H_wrP4hFpCDgZwBRU8bHukAgiGzH/view"},72:{ar:"https://drive.google.com/file/d/14dfh69Vx8TqjKI8D8N3BUHdq4fNioSVH/view",en:"https://drive.google.com/file/d/1y4Do77VynryNr5aOigPVHa9bvSXtTHf9/view"},73:{ar:"https://drive.google.com/file/d/17Hgn0ZLSZ7E4xhWd659ISiZemXOISnQE/view",en:"https://drive.google.com/file/d/1LNgfWWNBMPC1rq-Jb8ExyCCbsBDd03Rv/view"},74:{ar:"https://drive.google.com/file/d/1pV3gil_rAW24H4lkmwvFW-h9QeiuVDBn/view",en:"https://drive.google.com/file/d/1GRoiajuqnDSfDOtwbmvIrjkVWIVH8YcY/view"},75:{ar:"https://drive.google.com/file/d/1oxn1wAcxQBScl5Xh0cz2QHQ7QZTVCae0/view",en:"https://drive.google.com/file/d/1f3axkI2nJXrFrsvr69CSmum_Ak6NUFmn/view"},76:{ar:"https://drive.google.com/file/d/1hTTWHIQlGYKFauFBY-v2h-LxK9ubHiFa/view",en:"https://drive.google.com/file/d/1zDiAQ-ONlyMoRvJUTXEe8qJpt6rgcLyg/view"},77:{ar:"https://drive.google.com/file/d/1m_skl0Ki1wmRz7g94rXYUjQsSeMg6nFh/view",en:"https://drive.google.com/file/d/1QNk3JfS5kN6rBqHGydzuZ1XA2IDkJpaW/view"},78:{ar:"https://drive.google.com/file/d/1TX4rQ34sYR0w0OJ05QwLdnxZgjl_ST0t/view",en:"https://drive.google.com/file/d/1pbhDaAouQQkwaXOIxx4HdRTJ_uZ6KyqG/view"},79:{ar:"https://drive.google.com/file/d/1CeIITW08FuEVnWAvEmTr6-AzE3IZ7Fkp/view",en:"https://drive.google.com/file/d/1radpMMPyE6QbyiBqUy0wIINFjnvj4A7W/view"},80:{ar:"https://drive.google.com/file/d/1nj8QUeykRGh6-zD_L9RLQLegrV4TzUUR/view",en:"https://drive.google.com/file/d/1g7eHN6ZpXraHxAbShrmHSJeTOVQzg-zZ/view"},81:{ar:"https://drive.google.com/file/d/191Rqj4bzuHcNIgWJDw7OImA2gxmQxnVY/view",en:"https://drive.google.com/file/d/1t1cZDhVJT04PuCsf5T59Fkux3zwfeYSs/view"},82:{ar:"https://drive.google.com/file/d/1xatwb1Tk2g4jaBSoKLKAfPKhUIZVmbjB/view",en:"https://drive.google.com/file/d/1ZaSQ_gsyL-glYyA2PMte5ATXCYWsPRaF/view"},83:{ar:"https://drive.google.com/file/d/1u-1BcTkklvsDB9-ngBg_AzH3qnldc1EW/view",en:"https://drive.google.com/file/d/1bUPFRYguhoSLD0Q7RnPe4m4ExJood0JP/view"},84:{ar:"https://drive.google.com/file/d/1wMJWlPG6Uy5tPSp6QvQApbhmueKVz8za/view",en:"https://drive.google.com/file/d/1p7CvAxO1_aO2F7hfrJEYvlZDc8Ctqiue/view"},85:{ar:"https://drive.google.com/file/d/1mwdS61grnDDnXP2B87cT1RAeUSqgK8BM/view?usp=drivesdk",en:"https://drive.google.com/file/d/1J8Ce1SAXWhq6zr2vjQ2Qemo1jEvzjX0C/view?usp=drivesdk"},86:{ar:"https://drive.google.com/file/d/1Sdh62_zyhwH7xrKxNetoHOF1IMhaDkjz/view?usp=drivesdk",en:"https://drive.google.com/file/d/1OhAuM_QeN0a7SFIrbMgnaz00LcDkNeGV/view?usp=drivesdk"},87:{ar:"https://drive.google.com/file/d/1u44WBBFiJaBDFnJQvlEMYN1-yCOT2OZv/view?usp=drivesdk",en:"https://drive.google.com/file/d/1gptQ_qFJuqQgGTQQ66ikkbpKRtKCcucX/view?usp=drivesdk"},88:{ar:"https://drive.google.com/file/d/1r4ogE0_Yj8EpQjVZt6GmzQSpWEzSYiCk/view?usp=drivesdk",en:"https://drive.google.com/file/d/1q8ZxsyUTGu4Wfhp6Wsb0gybctjkodV6f/view?usp=drivesdk"},89:{ar:"https://drive.google.com/file/d/1P7mC5tU7pJqmnefl9coDn4tiooCFk3do/view?usp=drivesdk",en:"https://drive.google.com/file/d/1ZDpZj_9fBt57FII4n7-bJv3VuV7H6WWL/view?usp=drivesdk"},90:{ar:"https://drive.google.com/file/d/16niemT6IiOB1UOIkAJAnYmV2RXATcbs9/view?usp=drivesdk",en:"https://drive.google.com/file/d/1DmV2DFEtpLjms8zS79RUfHySdVN2-D5h/view?usp=drivesdk"},91:{ar:"https://drive.google.com/file/d/1fcwmyIvFTno7U0nR3bogp18oPyaFCDah/view?usp=drivesdk",en:"https://drive.google.com/file/d/1SbR6_KjAKxP82s3Orwv0p7RnkRytdW4p/view?usp=drivesdk"}};
if(typeof theoryBlock==="function"){
  const _tbLinkBase=theoryBlock;
  theoryBlock=function(e,forPrint){
    const entry=(e&&THEORY_LINKS[e.n])||null;
    if(entry&&!forPrint){
      const btns=[];
      if(entry.ar){
        const safeAr=String(entry.ar).replace(/"/g,"%22");
        btns.push(`<a class="btn primary thlink-btn" href="${safeAr}" target="_blank" rel="noopener">${T("نظرية PDF (بالعربية)","Theory PDF (Arabic)")}</a>`);
      }
      if(entry.en){
        const safeEn=String(entry.en).replace(/"/g,"%22");
        btns.push(`<a class="btn primary thlink-btn" href="${safeEn}" target="_blank" rel="noopener">${T("نظرية PDF (بالإنجليزية)","Theory PDF (English)")}</a>`);
      }
      if(btns.length){
        return `<div class="thlink-panel"><p>${T("نظرية هذه التجربة ملف PDF كامل بالمعادلات والرسوم","The theory of this experiment is a complete PDF file with equations and figures")}</p><div class="thlink-btns">${btns.join("")}</div></div>`;
      }
    }
    return _tbLinkBase(e,forPrint);
  };
}

/* ---------- TRANSIENT FORM STATE: cleared on sign-out and user switch ----------
   Course search (field + error + preview), the add-a-friend form and the
   friends list, and the store's gift selection are all per-user, per-moment
   state: none of it may survive into the next account's session on the
   same browser. Called from the sign-out branch of the showScreen wrapper
   below and from sbEnterWithSession when a different user signs in. */
function clearTransientForms(){
  try{
    const jc=document.getElementById("jcCode");if(jc)jc.value="";
    const jp=document.getElementById("jcPass");if(jp)jp.value="";
    const jm=document.getElementById("jcMsg");if(jm)jm.textContent="";
    JC_FOUND=null;try{jcRenderPreview();}catch(e){}
  }catch(e){}
  try{
    const fc=document.getElementById("frCode");if(fc)fc.value="";
    const fm=document.getElementById("frMsg");if(fm)fm.textContent="";
    const fo=document.getElementById("frOk");if(fo)fo.textContent="";
    FRIENDS.list=[];FRIENDS.loaded=false;FRIENDS.loading=null;FRIENDS.gen=(FRIENDS.gen||0)+1;
    const fl=document.getElementById("frList");if(fl)fl.innerHTML="";
    const co=document.getElementById("frMyCode");if(co)co.textContent="";
  }catch(e){}
  try{
    if(typeof STORE!=="undefined"&&STORE){STORE.giftUid=null;STORE.giftName="";STORE.giftBundle="gold";STORE.msg="";STORE.confirm=null;}
    if(typeof renderStoreGiftUsers==="function")renderStoreGiftUsers();
    if(typeof renderStoreConfirm==="function")renderStoreConfirm();
  }catch(e){}
}
window.__clearTransientForms=clearTransientForms;
const _ssFixForms=showScreen;
showScreen=function(id){
  _ssFixForms(id);
  if(id==="scr-login"){try{clearTransientForms();}catch(e){}}
};
try{renderHub();}catch(e){}
try{applyLang(LANG);}catch(e){}
