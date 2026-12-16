
"use strict";
/* ================= CERTIFICATES SCREEN (scr-certs) =================
   The unified certificates gallery, opened from the «شهاداتي» hub card:
   (a) platform achievement certificates: public.platform_certificates,
       issued ONLY by the issue_platform_certificate RPC (the server
       re-checks eligibility; the client progress below is display only,
       computed from the same data the app already loads: my attempted
       experiments per range from S.done/S.hist/S.best, and S.xp against
       the tier thresholds 5000/15000/40000/100000: the same numbers as
       RANKS and the server contract);
   (b) my course certificates: public.certificates, rendered through the
       EXISTING certificate view + PDF machinery (CERT_VIEW /
       lsRenderCertView / certDownloadPdf), untouched;
   (c) verification: the verify_certificate RPC (anon-callable, so the
       block stays available to guests) covering both kinds.
   The premium card markup mirrors certCardHTML (same .certcard family)
   and its PDF goes through the same certDownloadPdf staging. */
Object.assign(I18N,{
"hub_certs_t":["شهاداتي","My certificates"],
"hub_certs_d":["شهادات الإنجاز وشهادات الكورسات والتحقق منها","Achievement and course certificates, and verifying them"],
"certs_ach_h":["شهادات الإنجاز","Achievement certificates"],
"certs_ach_d":["شهادات تقدير من المنصة نفسها: كمّل مستوى كامل، أو تجارب المختبر كلها، أو اصل إلى مرتبة XP محددة. وعند اكتمال الشرط استلم شهادتك بكود تحقق خاص بها.","Certificates of achievement from the platform itself: complete a whole level, or all the laboratory experiments, or reach a set XP tier. Once the requirement is met, claim your certificate with its own verification code."],
"certs_course_h":["شهادات الكورسات","Course certificates"],
"certs_verify_h":["التحقق من شهادة","Verify a certificate"],
"certs_verify_d":["معك كود شهادة إنجاز أو شهادة كورس؟ اكتبه هنا وتأكد من صحتها ومن صاحبها وتاريخ إصدارها. التحقق متاح لأي شخص، دون حساب.","Holding a certificate code, for an achievement or a course? Enter it here to confirm it is genuine, whose it is, and when it was issued. Verification is open to anyone, with no account."],
"certs_code_lbl":["كود الشهادة","Certificate code"],
"certs_code_ph":["CERT-XXXXXX","CERT-XXXXXX"],
"certs_verify_btn":["تحقق","Verify"]});

const PC_ICONS={
target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/></svg>',
flask:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7.5 15h9"/></svg>',
atom:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/></svg>',
grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
medal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="14.5" r="5.5"/><path d="M8.6 9.9L5.5 3.5h4L12 7.2l2.5-3.7h4l-3.1 6.4"/></svg>',
star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
diamond:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4h11L21 9l-9 11L3 9z"/><path d="M3 9h18"/></svg>',
crown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 18.5h15"/><path d="M5.5 18.5L3.8 8l5.2 3.8L12 6l3 5.8L20.2 8l-1.7 10.5z"/></svg>'};
/* the 8 platform certificates, in the contract's order; kind/ref pairs are
   exactly the server's: level easy/medium/advanced, all60/all, tier
   gold/platinum/diamond/legendary */
const PC_DEFS=[
{kind:"level",ref:"easy",icon:"target",color:"#2e7d33",lo:1,hi:25,total:25,tAr:"شهادة المستوى السهل",tEn:"Easy Level Certificate",rAr:"جرّب التجارب من ١ إلى ٢٥",rEn:"Attempt experiments 1 to 25"},
{kind:"level",ref:"medium",icon:"flask",color:"#b45309",lo:26,hi:50,total:25,tAr:"شهادة المستوى المتوسط",tEn:"Medium Level Certificate",rAr:"جرّب التجارب من ٢٦ إلى ٥٠",rEn:"Attempt experiments 26 to 50"},
{kind:"level",ref:"advanced",icon:"atom",color:"#b3352c",lo:51,hi:60,total:10,tAr:"شهادة المستوى المتقدم",tEn:"Advanced Level Certificate",rAr:"جرّب التجارب من ٥١ إلى ٦٠",rEn:"Attempt experiments 51 to 60"},
{kind:"all60",ref:"all",icon:"grid",color:"#0b766e",lo:1,hi:60,total:60,tAr:"شهادة الستين تجربة الأولى",tEn:"First 60 Experiments Certificate",rAr:"جرّب التجارب من ١ إلى ٦٠",rEn:"Attempt experiments 1 to 60"},
{kind:"tier",ref:"gold",icon:"medal",color:"#b8860b",xp:5000,tAr:"الشهادة الذهبية",tEn:"Gold Certificate"},
{kind:"tier",ref:"platinum",icon:"star",color:"#64748b",xp:15000,tAr:"الشهادة البلاتينية",tEn:"Platinum Certificate"},
{kind:"tier",ref:"diamond",icon:"diamond",color:"#0e7c9c",xp:40000,tAr:"الشهادة الماسية",tEn:"Diamond Certificate"},
{kind:"tier",ref:"legendary",icon:"crown",color:"#a87408",xp:100000,tAr:"الشهادة الأسطورية",tEn:"Legendary Certificate"}];
const PCERT={mine:{},loaded:false,loading:null,gen:0,uid:null,view:null,justIssued:null,defMap:{}};
PC_DEFS.forEach(d=>{PCERT.defMap[d.kind+":"+d.ref]=d;});
function pcDefName(def){return T(def.tAr,def.tEn);}
function pcDefReq(def){
  if(def.kind==="tier")return T("اجمع ","Earn ")+AR(def.xp)+" XP"+T(" أو أكثر"," or more");
  return T(def.rAr,def.rEn);
}
function pcAttemptedSet(){
  const s=new Set();
  try{if(typeof S!=="undefined"&&S){
    if(S.done&&S.done.forEach)S.done.forEach(n=>s.add(+n));
    if(Array.isArray(S.hist))S.hist.forEach(h=>{if(h&&h.n!=null)s.add(+h.n);});
    if(S.best)Object.keys(S.best).forEach(k=>s.add(+k));
  }}catch(e){}
  return s;
}
function pcProgress(def){
  if(def.kind==="tier"){
    const xp=(typeof S!=="undefined"&&S&&typeof S.xp==="number")?S.xp:0;
    return{cur:Math.min(xp,def.xp),total:def.xp,eligible:xp>=def.xp,label:AR(Math.min(xp,def.xp))+" / "+AR(def.xp)+" XP"};
  }
  const att=pcAttemptedSet();
  let c=0;
  for(let n=def.lo;n<=def.hi;n++)if(att.has(n))c++;
  return{cur:c,total:def.total,eligible:c>=def.total,label:AR(c)+" / "+AR(def.total)+" "+T("تجربة","experiments")};
}
function pcServer(){return (typeof lsOnline==="function")&&lsOnline();}
function pcLoad(force){
  if(!pcServer()){PCERT.loaded=true;return Promise.resolve();}
  if(PCERT.loaded&&!force)return Promise.resolve();
  if(PCERT.loading&&!force)return PCERT.loading;
  const gen=++PCERT.gen;
  const p=(async()=>{
    try{
      const r=await sbCall(SB.from("platform_certificates").select("*").order("issued_at",{ascending:false}).limit(50));
      if(r&&r.error)throw r.error;
      const mine={};
      ((r&&r.data)||[]).forEach(row=>{if(row&&row.user_id===SESSION.uid)mine[row.kind+":"+row.ref]=row;});
      if(PCERT.gen===gen)PCERT.mine=mine;
    }catch(e){/* keep what we have, the cards show their honest state */}
    if(PCERT.gen===gen){PCERT.loaded=true;PCERT.loading=null;}
  })();
  PCERT.loading=p;
  return p;
}
function pcCardHTML(def){
  const key=def.kind+":"+def.ref;
  const cert=PCERT.mine[key]||null;
  const pr=pcProgress(def);
  const pct=pr.total?Math.max(0,Math.min(100,Math.round(100*pr.cur/pr.total))):0;
  let foot="";
  if(cert){
    foot=`<p class="small" style="margin-top:8px">${T("كود الشهادة:","Certificate code:")} <b dir="ltr">${escHTML(cert.code||"")}</b><br>${T("تاريخ الإصدار:","Issued:")} ${escHTML(qzDateStr(cert.issued_at))}</p>
    <div class="row" style="gap:8px;margin-top:8px"><button class="btn primary sm grow" data-pcview="${key}">${T("عرض الشهادة","View certificate")}</button><button class="btn sm grow" data-pcpdf="${key}">${T("تحميل PDF","Download PDF")}</button></div>`;
  }else if(!PCERT.loaded){
    foot=`<p class="small" style="margin-top:8px">${T("جارٍ التحقق من شهاداتك من السيرفر…","Checking your certificates with the server…")}</p>`;
  }else if(pr.eligible){
    foot=`<button class="btn primary block" data-pcissue="${key}" style="margin-top:10px">${T("استلم الشهادة","Claim your certificate")}</button><p class="small" id="pcMsg-${def.kind}-${def.ref}" style="color:var(--red);font-weight:700;margin-top:6px;min-height:1em"></p>`;
  }else{
    foot=`<p class="small" style="margin-top:8px">${T("لسه بدري: كمّل الشرط وهتتفتح لك الشهادة.","Not yet: complete the requirement and this certificate unlocks.")}</p>`;
  }
  return `<div class="pccard${cert?" issued":""}${PCERT.justIssued===key?" just":""}">
    <div class="row" style="align-items:flex-start;gap:10px">
      <span class="pcic" style="color:${def.color}">${PC_ICONS[def.icon]||""}</span>
      <div class="grow" style="min-width:0"><b>${escHTML(pcDefName(def))}</b><div class="small">${escHTML(pcDefReq(def))}</div></div>
      ${cert?`<span class="chip l0" style="flex:0 0 auto">${T("مُصدرة ✓","Issued ✓")}</span>`:""}
    </div>
    <div class="row between" style="margin-top:10px"><span class="small">${T("تقدّمك","Your progress")}</span><b>${pr.label}</b></div>
    <div class="pbar" style="margin-top:4px"><i style="width:${pct}%"></i></div>
    ${foot}
  </div>`;
}
function renderPcGrid(){
  const grid=document.getElementById("pcGrid");if(!grid)return;
  grid.innerHTML=PC_DEFS.map(pcCardHTML).join("");
  grid.querySelectorAll("[data-pcissue]").forEach(b=>{b.onclick=()=>pcIssue(b.dataset.pcissue,b);});
  grid.querySelectorAll("[data-pcview]").forEach(b=>{b.onclick=()=>{PCERT.view=b.dataset.pcview;renderCerts();window.scrollTo(0,0);};});
  grid.querySelectorAll("[data-pcpdf]").forEach(b=>{b.onclick=()=>pcPdfFromCard(b.dataset.pcpdf);});
}
async function pcIssue(key,btn){
  const def=PCERT.defMap[key];if(!def)return;
  const msg=document.getElementById("pcMsg-"+def.kind+"-"+def.ref);
  const say=t=>{if(msg)msg.textContent=t;};
  if(btn)btn.disabled=true;
  try{
    const r=await sbCall(SB.rpc("issue_platform_certificate",{p_kind:def.kind,p_ref:def.ref}));
    if(r&&r.error)throw r.error;
    const row=(r&&Array.isArray(r.data)&&r.data.length)?r.data[0]:(r?r.data:null);
    if(!row||!row.code)throw new Error("empty-result");
    PCERT.mine[key]={user_id:SESSION.uid,kind:def.kind,ref:def.ref,code:row.code,issued_at:row.issued_at||new Date().toISOString()};
    PCERT.justIssued=key;
    renderPcGrid();
    setTimeout(()=>{PCERT.justIssued=null;},700);
    if(typeof toast==="function")toast(T("مبروك! استلمت شهادتك 🎉","Congratulations! Your certificate is yours 🎉"));else if(typeof showXpToast==="function")showXpToast(T("مبروك! استلمت شهادتك 🎉","Congratulations! Your certificate is yours 🎉"));
  }catch(e){
    const m=String((e&&e.message)||e||"");
    if(/not_eligible/i.test(m))say(T("السيرفر لسه شايف الشرط ما اكتملش، كمّل المطلوب وارجع استلمها.","The server still sees the requirement as incomplete, finish what is required and come back to claim it."));
    else say((typeof sbErrText==="function")?sbErrText(e):T("حصل خطأ: حاول تاني.","Something went wrong: please try again."));
  }finally{if(btn)btn.disabled=false;}
}
function pcHolderName(){
  try{const a=(typeof curAccount==="function")?curAccount():null;if(a)return (LANG==="en"?(a.nameEn||a.name):a.name)||"";}catch(e){}
  return "";
}
/* the premium platform certificate card, same visual family as
   certCardHTML (the course certificate): holder, achievement, code, date */
function pcCertCardHTML(def,cert){
  const name=pcHolderName();
  return `<div class="certcard" id="certCardEl">
    <img class="certlogo lg-l" src="${ORB_LOGO_L}" alt=""><img class="certlogo lg-d" src="${ORB_LOGO_D}" alt="">
    <p style="margin:2px 0 0;font-weight:700">${T("أوربيتا","Orbita")}</p>
    <h2 style="margin:10px 0 2px">${T("شهادة تقدير","Certificate of Achievement")}</h2>
    <p class="small">${T("نشهد بأن","This is to certify that")}</p>
    <div class="certname">${escHTML(name||T("الطالب","The student"))}</div>
    <p>${T("حقق الإنجاز التالي:","has achieved the following:")}</p>
    <p style="font-weight:800;font-size:1.14rem">${escHTML(pcDefName(def))}</p>
    <p class="small">${escHTML(pcDefReq(def))}</p>
    <p class="small">${T("تاريخ الإصدار:","Issue date:")} ${escHTML(qzDateStr(cert.issued_at))}</p>
    <p class="small">${T("كود التحقق:","Verification code:")} <b dir="ltr">${escHTML(cert.code||"")}</b></p>
  </div>`;
}
function renderPcView(){
  const vw=document.getElementById("pcViewWrap");if(!vw)return;
  const key=PCERT.view,def=key?PCERT.defMap[key]:null,cert=key?PCERT.mine[key]:null;
  if(!def||!cert){PCERT.view=null;renderCerts();return;}
  const h=document.getElementById("pcPdfHolder");if(h)h.innerHTML="";
  vw.innerHTML=pcCertCardHTML(def,cert)
    +`<div class="row" style="gap:8px;margin-top:12px"><button class="btn grow" id="pcViewBack">${T("رجوع","Back")}</button><button class="btn primary grow" id="pcViewPdf">${T("تحميل الشهادة PDF","Download the certificate (PDF)")}</button></div>`;
  const bk=document.getElementById("pcViewBack");
  if(bk)bk.onclick=()=>{PCERT.view=null;renderCerts();};
  const pf=document.getElementById("pcViewPdf");
  if(pf)pf.onclick=()=>{if(typeof certDownloadPdf==="function")certDownloadPdf();};
}
function pcPdfFromCard(key){
  const def=PCERT.defMap[key],cert=PCERT.mine[key];
  if(!def||!cert)return;
  const h=document.getElementById("pcPdfHolder");if(!h)return;
  h.innerHTML=pcCertCardHTML(def,cert);
  if(typeof certDownloadPdf==="function")certDownloadPdf();
}
/* ---- block (b): my course certificates, through the existing view ---- */
async function pcRenderCourses(){
  const box=document.getElementById("pcCourses");if(!box)return;
  box.innerHTML=`<p class="small">${T("جارٍ التحميل…","Loading…")}</p>`;
  let rows=[];
  try{
    const r=await sbCall(SB.from("certificates").select("*").eq("user_id",SESSION.uid).order("issued_at",{ascending:false}).limit(100));
    if(r&&!r.error&&r.data)rows=r.data;
  }catch(e){}
  if(document.getElementById("pcCourses")!==box)return;
  if(!rows.length){
    box.innerHTML=`<p class="small">${T("لسه معندكش شهادات كورسات: لما تكمّل كورسًا متكاملًا وتنجح في اختبار نهاية الكورس، شهادته هتظهر هنا.","No course certificates yet: once you complete an integrated course and pass its end-of-course exam, its certificate will appear here.")}</p>`;
    return;
  }
  const tmap={};
  try{
    const cr=await sbCall(SB.from("courses").select("id,title,org_name,cert_logo_url,cert_template,cert_signatory").limit(500));
    if(cr&&!cr.error&&cr.data)cr.data.forEach(c=>{tmap[c.id]={title:c.title||"",org:c.org_name||"",logo:c.cert_logo_url||"",tpl:c.cert_template||"orbita-classic",sign:c.cert_signatory||""};});
  }catch(e){}
  const items=rows.map(ct=>{
    const local=(typeof czByKey==="function")?czByKey("S:"+ct.course_id):null;
    const tm=tmap[ct.course_id]||{};
    return{cert:ct,local:local,title:tm.title||(local?local.title:"")||T("كورس","Course"),org:tm.org||(local?local.org:"")||"",logo:tm.logo||(local?local.certLogo:"")||"",tpl:tm.tpl||(local?local.certTpl:"")||"orbita-classic",sign:tm.sign||(local?local.certSign:"")||"",revoked:!!ct.revoked_at};
  });
  box.innerHTML=items.map((it,i)=>`<div style="border:1px solid var(--line);border-radius:12px;padding:12px;background:var(--surface2);margin-bottom:10px">
    <div class="row between"><b>${escHTML(it.title)}</b><span class="chip" dir="ltr">${escHTML(it.cert.code||"")}</span></div>
    ${it.logo?`<img class="certthumb" src="${escHTML(it.logo)}" alt="">`:""}
    ${it.org?`<p class="small" style="margin-top:2px">${T("تقديم:","Presented by:")} ${escHTML(it.org)}</p>`:""}
    <p class="small" style="margin-top:4px">${escHTML(qzDateStr(it.cert.issued_at))}${it.cert.score!=null?` · ${T("النتيجة:","Score:")} ${AR(it.cert.score)}${LANG==="en"?"%":"٪"}`:""}</p>
    ${it.revoked?`<p style="margin-top:4px"><span class="chip l2">${T("ملغاة","Revoked")}</span></p>`:""}
    <button class="btn block" data-pccourse="${i}" style="margin-top:8px" ${it.revoked?"disabled":""}>${T("عرض الشهادة","View the certificate")}</button>
  </div>`).join("");
  box.querySelectorAll("[data-pccourse]").forEach(b=>{b.onclick=()=>{
    const it=items[+b.dataset.pccourse];if(!it)return;
    const certObj=it.local?it.cert:Object.assign({},it.cert,{_courseTitle:it.title,_courseOrg:it.org,_courseLogo:it.logo,_courseTpl:it.tpl,_courseSign:it.sign});
    CERT_VIEW={cert:certObj,course:it.local||null};
    if(it.local){CZ_CUR=czKey(it.local);try{sessionStorage.setItem("il_course_key",CZ_CUR);}catch(e){}}
    showScreen("scr-course");
    if(typeof lsRenderCertView==="function")lsRenderCertView();
  };});
}
/* ---- block (c): verification (guests included, the RPC is anon) ---- */
function pcLabelFor(kind,ref){
  if(kind==="course")return T("شهادة إتمام كورس: ","Course completion certificate: ")+(ref||"");
  const def=PCERT.defMap[kind+":"+ref];
  if(def)return pcDefName(def);
  return (kind||"")+" / "+(ref||"");
}
async function pcVerify(){
  const inp=document.getElementById("cvCode"),box=document.getElementById("cvResult"),btn=document.getElementById("cvBtn");
  if(!inp||!box)return;
  const code=(inp.value||"").trim().toUpperCase();
  if(!code){box.innerHTML=`<p class="small" style="color:var(--red);font-weight:700">${T("اكتب كود الشهادة الأول.","Enter the certificate code first.")}</p>`;return;}
  if(typeof SB==="undefined"||!SB||typeof sbCall!=="function"){box.innerHTML=`<p class="small" style="color:var(--red);font-weight:700">${T("التحقق محتاج اتصال بالسيرفر: حاول تاني بعد شوية.","Verification needs a server connection, try again shortly.")}</p>`;return;}
  if(btn)btn.disabled=true;
  box.innerHTML=`<p class="small">${T("جارٍ التحقق…","Verifying…")}</p>`;
  try{
    /* the public verifier returns holder, kind, ref, organisation and
       the revocation state (valid=false); the older verify_certificate
       stays as a fallback if the new one errors */
    let r=null;
    try{r=await sbCall(SB.rpc("verify_certificate_public",{p_code:code}));}catch(e){r={error:e};}
    if(r&&r.error)r=await sbCall(SB.rpc("verify_certificate",{p_code:code}));
    if(r&&r.error)throw r.error;
    const row=(r&&Array.isArray(r.data)&&r.data.length)?r.data[0]:null;
    if(!row){
      box.innerHTML=`<p class="small" style="color:var(--red);font-weight:700">${T("الكود ده مش موجود. راجع الكود وحاول تاني.","This code was not found. Check the code and try again.")}</p>`;
      return;
    }
    const detailLines=`
      <p style="margin-top:6px">${T("صاحب الشهادة:","Certificate holder:")} <b>${escHTML(row.holder||"")}</b></p>
      <p style="margin-top:2px">${T("الشهادة:","Certificate:")} <b>${escHTML(pcLabelFor(row.kind,row.ref))}</b></p>
      ${row.org_name?`<p style="margin-top:2px">${T("المنظمة:","Organization:")} <b>${escHTML(row.org_name)}</b></p>`:""}
      <p class="small" style="margin-top:2px">${T("تاريخ الإصدار:","Issue date:")} ${escHTML(qzDateStr(row.issued_at))} · ${T("الكود:","Code:")} <b dir="ltr">${escHTML(code)}</b></p>`;
    if(row.valid===false){
      box.innerHTML=`<div style="border:1px solid var(--red);border-radius:12px;padding:12px;background:var(--surface2)">
      <p style="margin:0;color:var(--red)"><b>${T("شهادة ملغاة","Revoked certificate")}</b></p>
      ${detailLines}
      <p class="small" style="margin-top:4px">${T("الشهادة دي اتلغت من جهة الإصدار، فهي مش صالحة للاستخدام.","This certificate was revoked by its issuer, so it is no longer valid.")}</p>
    </div>`;
      return;
    }
    box.innerHTML=`<div style="border:1px solid var(--teal);border-radius:12px;padding:12px;background:var(--surface2)">
      <p style="margin:0"><b>${T("شهادة صالحة ✓","Valid certificate ✓")}</b></p>
      ${detailLines}
    </div>`;
  }catch(e){
    box.innerHTML=`<p class="small" style="color:var(--red);font-weight:700">${T("تعذّر التحقق دلوقتي. حاول تاني.","Verification is unavailable right now. Try again.")}</p>`;
  }finally{if(btn)btn.disabled=false;}
}
(function wireCertVerify(){
  const b=document.getElementById("cvBtn");if(b)b.onclick=pcVerify;
  const i=document.getElementById("cvCode");
  if(i)i.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();pcVerify();}});
})();
/* ---- the screen itself ---- */
function renderCerts(){
  const guest=document.getElementById("certsGuest"),main=document.getElementById("certsMain"),
        vw=document.getElementById("pcViewWrap"),vc=document.getElementById("certVerifyCard");
  if(!guest||!main||!vw||!vc)return;
  const registered=(typeof SESSION!=="undefined"&&SESSION&&(SESSION.mode==="user"||SESSION.mode==="owner"));
  if(PCERT.view&&registered&&pcServer()){
    guest.style.display="none";main.style.display="none";vc.style.display="none";vw.style.display="block";
    renderPcView();
    return;
  }
  PCERT.view=null;
  vw.style.display="none";vw.innerHTML="";vc.style.display="";
  if(!registered||!pcServer()){
    guest.style.display="block";main.style.display="none";
    const gt=document.getElementById("certsGuestTxt");
    if(gt)gt.textContent=!registered
      ?T("شهادات الإنجاز وشهادات الكورسات محتاجة حسابًا مسجلًا، الزائر ما بيتحفظلوش تقدم ولا شهادات. سجّل دخولك أو أنشئ حسابًا عشان تتابع تقدمك نحو كل شهادة وتستلمها أول ما الشرط يكتمل. وأداة التحقق اللي تحت متاحة لأي حد معاه كود شهادة.","Achievement and course certificates need a registered account, guest progress and certificates are not saved. Sign in or create an account to track your progress toward every certificate and claim each one the moment its requirement is met. The verification tool below works for anyone holding a certificate code.")
      :T("الشهادات بتشتغل من حسابك المسجّل على السيرفر، سجّل الدخول بحسابك الأونلاين (أو ارجع لما يكون الاتصال متاحًا).","Certificates run through your registered server account, sign in with your online account (or come back when the connection is available).");
    return;
  }
  guest.style.display="none";main.style.display="block";
  if(PCERT.uid!==SESSION.uid){PCERT.uid=SESSION.uid;PCERT.mine={};PCERT.loaded=false;PCERT.loading=null;PCERT.gen++;}
  renderPcGrid();
  pcLoad().then(()=>{try{renderPcGrid();}catch(e){}});
  pcRenderCourses();
}
/* test hook (harness): the progress math against synthetic state */
window.__pcTest={defs:PC_DEFS,progress:pcProgress,labelFor:pcLabelFor};
const _ssCerts=showScreen;
showScreen=function(id){
  _ssCerts(id);
  if(id==="scr-certs"){try{renderCerts();}catch(e){}}
};
const _alCerts=applyLang;
applyLang=function(l){
  _alCerts(l);
  try{if(typeof currentScreen!=="undefined"&&currentScreen==="scr-certs")renderCerts();}catch(e){}
};
try{applyLang(LANG);}catch(e){}
