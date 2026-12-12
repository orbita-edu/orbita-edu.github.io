
"use strict";
/* ================= LATEX MATH RENDERING (KaTeX + MathJax fallback) =================
   Every law is stored as LaTeX source in THEORY[n].fx and rendered by a real math
   engine into .formula[data-fx] boxes — in theories (AR/EN), the experiment intro,
   and the print/PDF sheet. No hand-drawn HTML/CSS fractions or radicals remain. */
let _mjState=0;
function texOf(el){const n=+el.getAttribute("data-fx");const th=(typeof THEORY!=="undefined")?THEORY[n]:null;return th?th.fx:null;}
/* Inline LaTeX spans (.fxl[data-tex]) — used by Experiment 1's expanded study
   reference for the laws inside its prose and tables. Rendered by the same
   engine pass as the display formulas, in the theory screens AND in the
   #pdfStage sheet, so the downloaded PDF carries real typeset math too. */
function typesetInlineTex(root){
  const els=Array.from((root||document).querySelectorAll(".fxl[data-tex]:not([data-done])"));
  if(!els.length)return;
  if(window.katex){els.forEach(el=>{const tex=el.getAttribute("data-tex");try{katex.render(tex,el,{displayMode:false,throwOnError:false,strict:false});}catch(e){el.textContent=tex;}el.setAttribute("data-done","1");lawFit(el);});return;}
  els.forEach(el=>{el.textContent="\\("+el.getAttribute("data-tex")+"\\)";el.classList.add("mj-pending");el.setAttribute("data-done","1");lawFit(el);});
  if(window.MathJax&&MathJax.typesetPromise)mjTypeset();
}
/* A bench law (.lab-lawbox) is stored as ONE TeX string whose separate
   equations are joined by top-level \qquad (or ", \quad") separators.
   Rendered as a single nowrap line, a multi-equation law outgrew the
   bench header strip and hid behind an internal horizontal scroll.
   The law is first rendered exactly as it always was; fitLawbox then
   MEASURES it, and only a law that does not fit its strip is re-rendered
   as per-equation chunks (.law-eq) that wrap onto as many lines as the
   strip needs — a law that fits keeps its original single-line render
   untouched. The print/PDF stage keeps its fixed page width throughout. */
function lawFit(el){
  const box=el.closest?el.closest(".lab-lawbox"):null;
  if(box&&!el.closest("#pdfStage,#printSheet")){try{fitLawbox(box);}catch(e){}}
}
function renderLawChunks(fxl,tex){
  fxl.innerHTML="";
  splitLawTex(tex).forEach(p=>{
    const s=document.createElement("span");s.className="law-eq";
    if(window.katex){try{katex.render(p,s,{displayMode:false,throwOnError:false,strict:false});}catch(e){s.textContent=p;}}
    else{s.textContent="\\("+p+"\\)";s.classList.add("mj-pending");}
    fxl.appendChild(s);
  });
  if(!window.katex&&window.MathJax&&MathJax.typesetPromise)mjTypeset();
}
/* Split a law's TeX at top-level (brace-depth 0) equation separators:
   \qquad anywhere, and \quad only when it follows a comma (a bare \quad
   is spacing inside one equation, e.g. "B = 0 \quad (T < Tc)"). */
function splitLawTex(tex){
  const out=[];let depth=0,cur="";
  const push=()=>{const s=cur.replace(/(\\,|[\s,])+$/,"").trim();if(s)out.push(s);cur="";};
  for(let i=0;i<tex.length;i++){
    const ch=tex[i];
    if(ch==="{")depth++;else if(ch==="}")depth=Math.max(0,depth-1);
    if(depth===0&&ch==="\\"){
      if(tex.startsWith("\\qquad",i)){push();i+=6;continue;}
      if(tex.startsWith("\\quad",i)&&/,\s*$/.test(cur)){push();i+=4;continue;}
    }
    cur+=ch;
  }
  push();
  return out.length?out:[tex];
}
let _texQueue=[],_texBusy=false;
function typesetMath(root){
  try{typesetInlineTex(root);}catch(e){}
  const els=Array.from((root||document).querySelectorAll(".formula[data-fx]:not([data-done])"));
  if(!els.length)return;
  if(window.katex){
    /* Chunked rendering: the theory list alone holds 60 display formulas, and
       rendering them all in one synchronous pass blocks the main thread long
       enough to feel like a freeze on a phone. Six per frame keeps every
       interaction smooth while the page fills in progressively. */
    for(const el of els)if(!_texQueue.includes(el))_texQueue.push(el);
    if(_texBusy)return;_texBusy=true;
    const step=()=>{
      const batch=_texQueue.splice(0,6);
      for(const el of batch){
        if(el.getAttribute("data-done"))continue;
        /* per-formula containment: ANY failure in this one formula — reading
           its TeX, the KaTeX render, or the fit pass — degrades THIS formula
           to readable plain text and can never kill the batch, wedge the
           queue (_texBusy), or propagate into the screen's render */
        let tex=null;
        try{tex=texOf(el);}catch(e){el.setAttribute("data-done","1");continue;}
        if(tex==null){el.setAttribute("data-done","1");continue;}
        try{katex.render(tex,el,{displayMode:true,throwOnError:false,strict:false});}
        catch(e){el.textContent=tex;}
        el.setAttribute("data-done","1");
        try{fitFormula(el);}catch(e){}
      }
      if(_texQueue.length){if(window.requestAnimationFrame)requestAnimationFrame(step);else setTimeout(step,16);}
      else _texBusy=false;
    };
    step();
    return;
  }
  els.forEach(el=>{let tex=null;try{tex=texOf(el);}catch(e){el.setAttribute("data-done","1");return;}
    if(tex==null){el.setAttribute("data-done","1");return;}
    el.textContent="\\["+tex+"\\]";el.classList.add("mj-pending");});
  if(window.MathJax&&MathJax.typesetPromise){mjTypeset();}
  else if(_mjState===0){_mjState=1;
    window.MathJax={tex:{inlineMath:[["\\(","\\)"]],displayMath:[["\\[","\\]"]]},svg:{fontCache:"global"}};
    const sc=document.createElement("script");sc.src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js";sc.async=true;
    sc.onload=()=>mjTypeset();
    document.head.appendChild(sc);}
}
function mjTypeset(){
  if(!(window.MathJax&&MathJax.typesetPromise))return;
  const pend=Array.from(document.querySelectorAll(".mj-pending"));
  if(!pend.length)return;
  MathJax.typesetPromise(pend).then(()=>{pend.forEach(el=>{el.setAttribute("data-done","1");el.classList.remove("mj-pending");fitFormula(el);});try{fitAllFormulas();}catch(e){}}).catch(()=>{});
}
let _tsT=null;
function queueTypeset(){if(_tsT)clearTimeout(_tsT);_tsT=setTimeout(()=>typesetMath(document),60);}
/* ================= FORMULA FIT — no display formula ever scrolls =================
   A long law typeset at full size is wider than a phone-width card, and the
   .formula box used to answer with horizontal scrolling (the long laws of
   experiments 30, 33 and 52 were the visible cases). Instead, every rendered
   formula is MEASURED against its box and its font size scaled down (never
   below 8px) until the whole law fits inside the card — on all theory
   screens, in both languages, whichever engine (KaTeX or MathJax) drew it.
   A formula on a hidden screen measures 0 wide and is skipped; fitting
   re-runs the moment any screen is shown and whenever the viewport changes,
   so every formula is fitted at the width it is actually read at. The PDF
   stage and the print sheet keep their fixed page width and are excluded. */
function fitFormula(el){
  if(!el||!el.isConnected||el.closest("#pdfStage,#printSheet"))return;
  if(el.clientWidth<=0)return; /* hidden screen or closed details: fitted when it appears */
  el.style.fontSize="";
  for(let pass=0;pass<3;pass++){
    const avail=el.clientWidth-22;if(avail<=40)return;
    const w=el.scrollWidth-22;
    if(w<=avail)return;
    const cur=parseFloat(getComputedStyle(el).fontSize)||17;
    const next=Math.max(8,cur*(avail/w)*0.99);
    if(next>=cur-0.1){el.style.fontSize=next.toFixed(1)+"px";return;}
    el.style.fontSize=next.toFixed(1)+"px";
  }
}
function fitAllFormulas(){Array.from(document.querySelectorAll(".formula[data-done]")).forEach(el=>{try{fitFormula(el);}catch(e){}});Array.from(document.querySelectorAll(".lab-lawbox")).forEach(el=>{try{fitLawbox(el);}catch(e){}});try{fitSceneTexts(document.getElementById("expStage"));}catch(e){}}
/* ================= LAW STRIP + SCENE TEXT FIT =================
   fitLawbox: a single equation chunk can still be wider than the strip
   (a long one-equation law, or the widest equation of a multi-equation
   law). Like fitFormula, the chunk is MEASURED against the strip and its
   font scaled down (never below 8px) until the whole equation sits
   inside — no internal scroll, no clipped glyph, in either language. */
function fitLawbox(box){
  if(!box||!box.isConnected||box.closest("#pdfStage,#printSheet"))return;
  if(box.clientWidth<=0)return; /* hidden: fitted when it appears */
  const par=box.parentElement;
  const limit=Math.min(box.clientWidth,par?par.clientWidth:box.clientWidth);
  if(limit<=0)return;
  const fxl=box.querySelector(".fxl");if(!fxl)return;
  if(!fxl.querySelector(".law-eq")){
    /* single-line render: split into wrap-able equation chunks ONLY if
       the whole law does not fit the strip at this width — or, for a
       multi-equation law, if even its trailing glyph overhang spills
       past the strip (the chunks' own margins absorb that overhang) */
    const tex=fxl.getAttribute("data-tex");
    if(!tex)return;
    if(fxl.getBoundingClientRect().width<=limit+1&&!(box.scrollWidth>limit+1&&splitLawTex(tex).length>1))return;
    renderLawChunks(fxl,tex);
  }
  box.querySelectorAll(".law-eq").forEach(c=>{
    c.style.fontSize="";
    for(let pass=0;pass<3;pass++){
      const w=c.getBoundingClientRect().width;
      if(w<=limit-18)return; /* the chunk's own side margins stay inside too */
      const cur=parseFloat(getComputedStyle(c).fontSize)||19;
      const next=Math.max(8,cur*((limit-18)/w)*0.99);
      c.style.fontSize=next.toFixed(1)+"px";
      if(next>=cur-0.1)return;
    }
  });
}
/* fitSceneTexts: SVG scene captions (.ins-lc) and edge labels
   (.ins-num-sm) were authored once and clipped at the scene edges
   whenever the rendered string outgrew the scene — long bottom captions
   lost words on BOTH sides, and labels anchored near an edge crossed it
   (worst in the other language, whose strings run longer). Every such
   text in the bench stage is now MEASURED against its own scene: if it
   is wider than the scene its font is scaled down until it fits, then
   its x/y is clamped so the whole text renders inside the scene box.
   A text that already fits is never touched, so healthy scenes render
   exactly as authored. The pass re-runs after every scene repaint (the
   stage observer below), on tab clicks (panes painted while hidden
   measure 0 and are fitted when they appear), when webfonts land, and
   from fitAllFormulas on screen shows and resizes. */
function fitSceneTexts(root){
  if(!root)return;
  const M=1.5;
  root.querySelectorAll("svg").forEach(svg=>{
    const sr=svg.getBoundingClientRect();
    if(sr.width<20||!sr.height)return;
    const vb=svg.viewBox&&svg.viewBox.baseVal;
    if(!vb||!vb.width||!vb.height)return;
    const kx=vb.width/sr.width,ky=vb.height/sr.height;
    svg.querySelectorAll("text.ins-lc,text.ins-num-sm").forEach(t=>{
      if(t.closest("svg")!==svg)return;
      let r=t.getBoundingClientRect();
      if(!r.width&&!r.height)return;
      if(r.width>sr.width-2*M){
        /* iterate to convergence: a single scaled step can undershoot
           when the first measurement caught a font or layout still in
           flux, so re-measure and scale again until the text fits */
        for(let pass=0;pass<3;pass++){
          const cur=parseFloat(getComputedStyle(t).fontSize)||11;
          const next=Math.max(5,cur*((sr.width-2*M)/r.width)*0.99);
          if(next>=cur-0.05)break;
          t.style.fontSize=next.toFixed(1)+"px";
          r=t.getBoundingClientRect();
          if(r.width<=sr.width-2*M)break;
        }
      }
      if(t.querySelector("tspan"))return;
      const xs=t.getAttribute("x");
      if(xs&&/\s/.test(xs.trim()))return;
      if(r.left<sr.left+M){t.setAttribute("x",(((parseFloat(xs)||0)+(sr.left+M-r.left)*kx)).toFixed(1));r=t.getBoundingClientRect();}
      if(r.right>sr.right-M){t.setAttribute("x",(((parseFloat(t.getAttribute("x"))||0)-(r.right-(sr.right-M))*kx)).toFixed(1));r=t.getBoundingClientRect();}
      const ys=t.getAttribute("y");
      if(r.top<sr.top+1){t.setAttribute("y",(((parseFloat(ys)||0)+(sr.top+1-r.top)*ky)).toFixed(1));r=t.getBoundingClientRect();}
      if(r.bottom>sr.bottom-1){t.setAttribute("y",(((parseFloat(t.getAttribute("y"))||0)-(r.bottom-(sr.bottom-1))*ky)).toFixed(1));}
    });
  });
}
(function(){
  const stage=document.getElementById("expStage");
  if(!stage)return;
  let pend=false,settleT=null;
  const run=()=>{pend=false;try{fitSceneTexts(stage);}catch(e){}};
  const sched=()=>{if(!pend){pend=true;if(window.requestAnimationFrame)requestAnimationFrame(run);else setTimeout(run,30);}
    /* a second pass once the burst has settled: fonts and layout can
       still be in flux on the first frame after a repaint */
    if(settleT)clearTimeout(settleT);settleT=setTimeout(run,320);};
  if(window.MutationObserver)new MutationObserver(sched).observe(stage,{childList:true,subtree:true});
  stage.addEventListener("click",()=>setTimeout(sched,90),true);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(()=>{sched();try{fitAllFormulas();}catch(e){}},60));
  if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener("loadingdone",()=>setTimeout(()=>{try{fitAllFormulas();}catch(e){}},40));
})();
const _ssFit=showScreen;
showScreen=function(id){
  /* STABILITY: the underlying screen render — the _ssFit(id) call itself —
     runs INSIDE this try. A throwing render is caught here: the failure is
     logged, the #ilScreenErr card is rendered onto the target screen via
     window.__ilScreenError (installed by the per-screen containment block
     at the end of the page), and the error is then rethrown so the outer
     containment wrapper remains the final authority and the chain unwinds
     exactly as before. No bare call remains in the screen-show chain. */
  try{_ssFit(id);}
  catch(e){
    try{console.error("[stability] screen render failed:",id,e);}catch(_){}
    if(typeof window.__ilScreenError==="function"){try{window.__ilScreenError(id);}catch(_){}}
    throw e;
  }
  if(window.requestAnimationFrame)requestAnimationFrame(()=>fitAllFormulas());
};
document.addEventListener("toggle",e=>{if(e.target&&e.target.classList&&e.target.classList.contains("th")&&window.requestAnimationFrame)requestAnimationFrame(()=>fitAllFormulas());},true);
let _fitRz=null;
window.addEventListener("resize",()=>{if(_fitRz)clearTimeout(_fitRz);_fitRz=setTimeout(fitAllFormulas,180);});
/* The observer only wakes the typesetter when a mutation actually ADDS a formula
   node — lab play mutates the DOM constantly (timers, feedback, stage rebuilds)
   and must not trigger a full-document formula scan every frame. */
if(window.MutationObserver&&document.body){new MutationObserver(muts=>{
  for(const m of muts)for(const nd of m.addedNodes){
    if(nd.nodeType===1&&((nd.classList&&(nd.classList.contains("formula")||nd.classList.contains("fxl")))||(nd.querySelector&&nd.querySelector(".formula,.fxl")))){queueTypeset();return;}
  }
}).observe(document.body,{childList:true,subtree:true});}
window.addEventListener("load",()=>{typesetMath(document);setTimeout(()=>typesetMath(document),1500);setTimeout(()=>typesetMath(document),3500);});
if(typeof openPrint==="function"){const _opFx=openPrint;openPrint=function(list){_opFx(list);typesetMath(document.getElementById("printSheet"));};}

/* ================= renderAll (used by enterApp after sign-in) ================= */
function renderAll(){
  try{renderHome();}catch(e){}
  try{renderExps();}catch(e){}
  try{const q=document.getElementById("thSearch");renderTheory(q?q.value.trim():"");}catch(e){}
  try{renderRank();}catch(e){}
  try{refreshAccountUI();}catch(e){}
  try{renderOwnerBits();}catch(e){}
  queueTypeset();
}

/* ================= OWNER DASHBOARD (owner session only) ================= */
Object.assign(I18N,{
ow_h:["لوحة تحكم المالك","Owner dashboard"],
ow_chip:["للمالك فقط","Owner only"],
ow_d:["من هنا تدير مختبرك بنفسك: إحصائيات فورية، حسابات الجلسة، إظهار أو إخفاء أي تجربة عن الطلاب، إعلان يظهر في أعلى الرئيسية للجميع، وتصفير تقدم الجلسة.","Run your lab yourself: live statistics, this session's accounts, show or hide any experiment from students, an announcement at the top of Home for everyone, and a session-progress reset."],
ow_ann_h:["إعلان الرئيسية","Home announcement"],
ow_ann_d:["اكتب إعلانًا يظهر في أعلى الصفحة الرئيسية لكل المستخدمين. اتركه فارغًا واحفظ لإخفائه.","Write an announcement shown at the top of the Home page for all users. Save it empty to hide it."],
ow_ann_ph:["مثال: بدأ تحدي الأسبوع. جرّب تجربة اليوم!","e.g. The weekly challenge has started. Try today's experiment!"],
ow_ann_save:["نشر الإعلان","Publish announcement"],
ow_ann_clear:["مسح الإعلان","Clear announcement"],
ow_gift_h:["هدايا من المالك 🎁","Gifts from the owner 🎁"],
ow_gift_d:["ابعت هدية لأي مستخدم مسجّل تختاره بنفسك: جواهر تُسجَّل في سجل الجواهر على السيرفر، أو إطار لصورته الشخصية. وتصل كل هدية إلى صاحبها مع أول دخول له.","Send a gift to any registered user you choose: gems recorded in the server gems ledger, or a frame for their profile picture. Every gift reaches its owner at their next sign-in."],
ow_frame_h:["منح إطار","Gift a frame"],
ow_frame_d:["امنح أي مستخدم إطارًا لصورته الشخصية (ورد أو تاج) يظهر حول صورته في كل مكان: بروفايله والترتيب. وتستطيع إزالة إطار أي مستخدم من هنا أيضًا.","Give any user a frame for their profile picture (rose or crown), shown around their picture everywhere: their profile and the standings. You can also remove anyone's frame from here."],
ow_acc_h:["حسابات هذه الجلسة","Accounts in this session"],
ow_mod_h:["الإشراف","Moderation"],
ow_mod_d:["بلاغات الإساءة في محادثة أوربي وقرارات الحظر","Abuse reports from Orbi chat and ban decisions"],
ow_mod_sd:["بلاغات الإساءة المؤكدة اللي سجلها فلتر أوربي من محادثات الشات، الأحدث أولًا. قرار الحظر عندك: احظر الحساب أو تجاهل البلاغ.","Confirmed abuse reports recorded by the Orbi filter from chat conversations, newest first. The ban decision is yours: ban the account or dismiss the report."],
ow_users_h:["المستخدمون","Users"],
ow_users_d:["كل الحسابات المسجلة، مع الحظر وفك الحظر","All registered accounts, with ban and unban"],
ow_users_sd:["كل الحسابات المسجلة على المنصة. الحساب المحظور بيتمنع من الدخول، وتقدر تفك حظره من هنا في أي وقت.","All accounts registered on the platform. A banned account is blocked from entering, and you can lift its ban here at any time."],
ow_users_ph:["ابحث بالاسم…","Search by name…"],
ow_acc_d:["من هنا تمنح أي حساب دور «معلم» أو تعيده طالبًا. المعلم يحصل على «مساحة المعلم» لبناء كورسات مخصصة وطلب تجارب جديدة.","From here you can give any account the Teacher role or return it to a student. A teacher gets the Teacher Space for building custom courses and requesting new experiments."],
ow_req_h:["طلبات التجارب","Experiment requests"],
ow_req_d:["طلبات تجارب جديدة وصلتك من المعلمين من «مساحة المعلم».","New experiment requests that teachers sent you from the Teacher Space."],
ow_flow_p:["كده بيتم الربط: المعلم يبعت طلب تجربة من مساحته ← أنت تنشئ له كورسًا خاصًا من الطلب ده بالتجارب اللي تختارها ← الكورس بيظهر في مساحة المعلم وفي منطقة «كورسات المنظمات» بالرئيسية ← المعلم يبعت كود الانضمام (ويحط كلمة سر لو حابب من «إدارة» الكورس) ← طلابه بينضموا بالكود ويمشوا في التجارب بالترتيب.","How it connects: the teacher sends an experiment request from his space → you create a private course for him from that request with the experiments you pick → the course appears in his Teacher Space and in the Organization courses area on Home → the teacher sends the join code (and can set a password from the course's Manage panel) → his students join with the code and follow the experiments in order."],
ow_exp_h:["إظهار / إخفاء التجارب عن الطلاب","Show / hide experiments from students"],
ow_exp_d:["التجربة المخفية تختفي فورًا من قوائم التجارب والنظرية عند الطلاب، وتبقى ظاهرة لك هنا وفي قوائمك مع علامة «مخفية».","A hidden experiment disappears at once from students' experiment and theory lists, and stays visible to you here and in your lists, marked “Hidden”."],
ow_reset_h:["تصفير تقدم الجلسة","Reset session progress"],
ow_reset_d:["يرجع XP والتقدم الحالي في هذه الجلسة إلى الصفر (يُحفظ التصفير في حسابك الحالي).","Returns the current session's XP and progress to zero (the reset is saved to your current account)."],
ow_reset:["تصفير التقدم","Reset progress"],
set_install_h:["تثبيت التطبيق","Install the app"],
set_install_chip:["على جهازك","On your device"],
set_install_d:["ثبّت «أوربيتا» على شاشة جهازك الرئيسية ليفتح بملء الشاشة مثل أي تطبيق، والتحديثات تصلك تلقائيًا من الرابط نفسه، دون تنزيل أي شيء جديد.","Install Orbita on your home screen so it opens full-screen like any app. Updates reach you automatically from the same link, with nothing new to download."],
set_install_link:["إزاي بيشتغل رابط الموقع؟ الموقع له عنوان واحد ثابت، وهو الرابط نفسه الذي تفتحه الآن. لما نعمل أي تحديث أو إصلاح، بيظهر تلقائيًا لكل اللي يفتحوا نفس الرابط، فمش محتاج تبعت لينك جديد لحد ولا تنزّل نسخة جديدة. ولو عايز أيقونة على الشاشة الرئيسية زي التطبيقات: افتح نفس الرابط ده من متصفح كروم نفسه مباشرة (مش من جوه تطبيق تاني)، ومن قائمة المتصفح اختر «تثبيت التطبيق»، فتظهر أيقونة المختبر على شاشتك وتفتح منها مباشرة، وبالرابط نفسه دائمًا.","How does the site link work? The site has one single fixed address, the same link you are opening it from right now. Whenever we publish an update or a fix, it appears automatically for everyone who opens that same link, so you never need to send anyone a new link or download a new copy. And if you want an app-like icon on your home screen: open that same link directly in the Chrome browser itself (not from inside another app), then from the browser menu choose “Install app”, and the lab's icon appears on your screen and opens from it, always through the same link."],
set_install_btn:["تثبيت التطبيق الآن","Install the app now"],
set_install_steps:["من متصفح كروم على أندرويد: افتح قائمة المتصفح (⋮) واختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». ومن سفاري على آيفون: زرار المشاركة ثم «إضافة إلى الشاشة الرئيسية».","In Chrome on Android: open the browser menu (⋮) and choose \u201CInstall app\u201D or \u201CAdd to Home screen\u201D. In Safari on iPhone: the Share button, then \u201CAdd to Home Screen\u201D."],
set_install_done:["التطبيق مثبّت على جهازك بالفعل، ويفتح من أيقونته على الشاشة الرئيسية.","The app is already installed on your device, and it opens from its home-screen icon."]
});
const ADMIN={hidden:new Set(),announcement:""};
function escHTML(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderOwnerBits(){
  const owner=(typeof isOwnerSession==="function")&&isOwnerSession();
  const bar=document.getElementById("announceBar");
  if(bar){
    if(ADMIN.announcement){bar.style.display="block";document.getElementById("announceText").textContent=ADMIN.announcement;document.getElementById("announceLbl").textContent=T("إعلان:","Announcement:");}
    else bar.style.display="none";
  }
  const sc=document.getElementById("ownerShortcut");if(sc){sc.style.display=owner?"block":"none";sc.textContent=T("لوحة تحكم المالك: الإحصائيات، إظهار/إخفاء التجارب، الإعلانات","Owner dashboard: statistics, show/hide experiments, announcements");}
  const panel=document.getElementById("ownerPanel");if(panel)panel.style.display=owner?"block":"none";
  if(owner){fillOwnerPanel();markHiddenInLists();}
  else if(ADMIN.hidden.size){hideFromLists();}
}
function hideFromLists(){
  ADMIN.hidden.forEach(n=>{
    const b=document.querySelector('#expList [data-open="'+n+'"]');if(b){const c=b.closest(".card");if(c)c.remove();}
    const pb=document.querySelector('#theoryList [data-print="'+n+'"]');if(pb){const d=pb.closest("details");if(d)d.remove();}
  });
  /* a specialty group left with no cards after removals hides its heading too */
  $$("#expList .specgroup").forEach(g=>{if(!g.querySelector(".expcard"))g.style.display="none";});
}
function markHiddenInLists(){
  ADMIN.hidden.forEach(n=>{
    const b=document.querySelector('#expList [data-open="'+n+'"]');if(!b)return;
    const c=b.closest(".card");if(c&&!c.querySelector(".hidchip")){const s=document.createElement("span");s.className="chip l2 hidchip";s.textContent=T("مخفية عن الطلاب","Hidden from students");c.querySelector(".grow").prepend(s);}
  });
}
function fillOwnerPanel(){
  if(!isOwnerSession())return;
  try{saveCurrentAccount();}catch(e){}
  const accs=Object.values(ACCOUNTS);
  const totXP=accs.reduce((s,a)=>s+((a.progress&&a.progress.xp)||0),0);
  const stats=document.getElementById("owStats");
  if(stats)stats.innerHTML=
    `<div class="stat"><b>${AR(CATALOG.filter(e=>e.n<=120&&!ADMIN.hidden.has(e.n)).length)}</b><span>${T("تجربة ظاهرة للطلاب","Experiments visible to students")}</span></div>`+
    `<div class="stat"><b>${AR(ADMIN.hidden.size)}</b><span>${T("تجربة مخفية","Hidden experiments")}</span></div>`+
    `<div class="stat"><b>${AR(accs.length)}</b><span>${T("حساب مسجّل في الجلسة","Accounts registered this session")}</span></div>`+
    `<div class="stat"><b>${AR(totXP)} XP</b><span>${T("إجمالي XP لكل الحسابات","Total XP across all accounts")}</span></div>`+
    `<div class="stat"><b>${AR(S.xp)} XP</b><span>${T("XP جلستك الحالية","Your current session XP")}</span></div>`+
    `<div class="stat"><b id="owSessGems">${AR(S.gems||0)}</b><span>${T("جيمز جلستك الحالية","Your current session gems")}</span></div>`;
  const al=document.getElementById("owAccList");
  /* perf: the account list and the 60-row experiment list below are rebuilt
     ONLY when their content signature actually changes — fillOwnerPanel runs
     on every home/experiments render, and re-creating 60+ DOM rows each time
     was the panel's main cost on mid-range phones. */
  const accSig=accs.map(a=>[a.email,a.role,(a.progress&&a.progress.xp)||0,(a.profile&&a.profile.pic)||"",(a.profile&&a.profile.frame)||"",a.name||""].join(":")).join("|")+LANG;
  if(al&&al.dataset.sig!==accSig){al.dataset.sig=accSig;al.innerHTML=accs.length?safeMap(accs,a=>{const isT=a.role==="teacher";const roleLbl=a.role==="owner"?T("المالك","Owner"):isT?T("معلم","Teacher"):T("مستخدم","User");
    const av=(typeof anyAvatarHTML==="function")?anyAvatarHTML((a.profile&&a.profile.nick)||a.name||"",a.profile&&a.profile.pic,30,(typeof frameOfAccount==="function")?frameOfAccount(a):"",(a.profile&&a.profile.avatarFx)||""):"";
    return `<div class="owrow">${av}<span class="grow"><b>${escHTML(a.name||"")}</b> <span class="small" dir="ltr">${escHTML(a.email||"")}</span></span><span class="chip ${a.role==="owner"?"l1":"l0"}">${roleLbl}</span><span class="small">${AR((a.progress&&a.progress.xp)||0)} XP</span>${a.role==="owner"?"":`<button class="btn sm" data-roletgl="${escHTML(a.email||"")}">${isT?T("إرجاعه طالبًا","Back to student"):T("اجعله معلمًا","Make teacher")}</button>`}</div>`;}).join(""):`<p class="small">${T("لا توجد حسابات مسجّلة بعد في هذه الجلسة.","No accounts registered yet in this session.")}</p>`;
    al.querySelectorAll("[data-roletgl]").forEach(b=>{b.onclick=()=>{const acc=ACCOUNTS[b.dataset.roletgl];if(!acc||acc.role==="owner")return;
      acc.role=(acc.role==="teacher")?"user":"teacher";
      fillOwnerPanel();};});}
  const rq=document.getElementById("owReqList");
  if(rq){const reqs=(typeof EXP_REQUESTS!=="undefined"&&Array.isArray(EXP_REQUESTS))?EXP_REQUESTS:[];
    rq.innerHTML=reqs.length?safeMap(reqs,r=>`<div class="owrow"><span class="grow"><b>${escHTML(r.topic||"")}</b> <span class="small">${T("المستوى المقترح:","Suggested level:")} ${escHTML(r.level||"")}</span>${r.notes?`<div class="small">${escHTML(r.notes)}</div>`:""}<div class="small">${T("من:","From:")} ${escHTML(r.byName||"")} <span dir="ltr">${escHTML(r.by||"")}</span></div></span></div>`).join(""):`<p class="small">${T("لا توجد طلبات تجارب بعد.","No experiment requests yet.")}</p>`;}
  const xl=document.getElementById("owExpList");
  const xlSig=LANG+"|"+Array.from(ADMIN.hidden).sort((a,b)=>a-b).join(",");
  if(xl&&xl.dataset.sig!==xlSig){xl.dataset.sig=xlSig;xl.innerHTML=safeMap(CATALOG,e=>{const hid=ADMIN.hidden.has(e.n);return `<div class="owrow"><span class="grow"><b>${AR(e.n)}.</b> ${LANG==="en"?(EN_T[e.n]||e.t):e.t} ${hid?'<span class="chip l2">'+T("مخفية","Hidden")+"</span>":'<span class="chip l0">'+T("ظاهرة","Visible")+"</span>"}</span><button class="btn sm" data-hid="${e.n}">${hid?T("إظهار","Show"):T("إخفاء","Hide")}</button></div>`;}).join("");}
  try{renderOwGift();}catch(e){}
  try{renderOwFrame();}catch(e){}
}
let _resetArm=false,_resetTimer=null;
function wireOwnerPanel(){
  if(wireOwnerPanel._wired)return;wireOwnerPanel._wired=true;
  const save=document.getElementById("owAnnSave"),clear=document.getElementById("owAnnClear"),inp=document.getElementById("owAnnInput");
  if(save)save.addEventListener("click",()=>{
    ADMIN.announcement=inp.value.trim();
    document.getElementById("owAnnMsg").textContent=ADMIN.announcement?T("تم نشر الإعلان — يظهر الآن في أعلى الرئيسية للجميع.","Announcement published — it now appears at the top of Home for everyone."):T("تم إخفاء الإعلان.","Announcement hidden.");
    renderOwnerBits();
    if(typeof sbSaveSiteConfig==="function")sbSaveSiteConfig("announcement",ADMIN.announcement);
  });
  if(clear)clear.addEventListener("click",()=>{
    ADMIN.announcement="";inp.value="";
    document.getElementById("owAnnMsg").textContent=T("تم مسح الإعلان.","Announcement cleared.");
    renderOwnerBits();
    if(typeof sbSaveSiteConfig==="function")sbSaveSiteConfig("announcement","");
  });
  const xl=document.getElementById("owExpList");
  if(xl)xl.addEventListener("click",e=>{
    const b=e.target.closest("[data-hid]");if(!b)return;
    const n=+b.dataset.hid;
    if(ADMIN.hidden.has(n))ADMIN.hidden.delete(n);else ADMIN.hidden.add(n);
    try{renderExps();}catch(err){}
    try{const q=document.getElementById("thSearch");renderTheory(q?q.value.trim():"");}catch(err){}
    fillOwnerPanel();
    if(typeof sbSaveSiteConfig==="function")sbSaveSiteConfig("hidden_exps",JSON.stringify(Array.from(ADMIN.hidden)));
  });
  const rb=document.getElementById("owResetBtn");
  if(rb)rb.addEventListener("click",()=>{
    const msg=document.getElementById("owResetMsg");
    if(!_resetArm){
      _resetArm=true;rb.textContent=T("متأكد؟ اضغط مرة تانية للتصفير","Sure? Press again to reset");
      msg.textContent=T("سيتم تصفير XP وتقدم هذه الجلسة نهائيًا.","This will permanently zero this session's XP and progress.");
      _resetTimer=setTimeout(()=>{_resetArm=false;rb.textContent=T("تصفير التقدم","Reset progress");msg.textContent="";},4000);
      return;
    }
    clearTimeout(_resetTimer);_resetArm=false;rb.textContent=T("تصفير التقدم","Reset progress");
    loadProgress(freshProgress());
    if(S.done&&S.done.clear)S.done.clear();
    S.attempts=0;S.accSum=0;
    try{saveCurrentAccount();}catch(e){}
    msg.textContent=T("تم تصفير تقدم الجلسة.","Session progress has been reset.");
    renderAll();
    msg.textContent=T("تم تصفير تقدم الجلسة.","Session progress has been reset.");
  });
}
wireOwnerPanel();
/* ================= OWNER: GIFT GEMS (server RPC owner_grant_gems) =================
   Lives ONLY inside #ownerPanel, which renderOwnerBits displays solely for
   an owner session — the exact same gate as every other dashboard tool, so
   students/teachers/guests never see it. The grant itself is performed by
   the server RPC owner_grant_gems(p_user, p_amount): with NO live server
   session the section shows an explanatory note and grants NOTHING locally
   — a local fake grant would be a lie, since balances are ledger sums read
   back from the server. Recipients are the server profiles the dashboard
   already loads into ACCOUNTS (sbLoadOwnerExtras) — only entries carrying a
   server _uid can be granted to. */
const OW_GIFT={uid:null,name:"",email:"",amt:"",q:"",confirm:false,busy:false,err:"",recent:null,recentAt:0,builtKey:"",usersSig:"",recentSig:"",loadingRecent:false};
function owGiftServer(){return (typeof sbServerSession==="function")&&sbServerSession();}
function owGiftUsers(){
  return Object.values(ACCOUNTS).filter(a=>a&&a._uid&&a.email).map(a=>({uid:a._uid,name:(a.profile&&a.profile.nick)||a.name||a.email,email:a.email})).sort((x,y)=>String(x.name).localeCompare(String(y.name)));
}
function owGiftValidate(){
  if(!OW_GIFT.uid)return T("اختار المستخدم اللي هتمنحه الجواهر الأول.","Choose the user to gift first.");
  const raw=String(OW_GIFT.amt).trim();
  if(raw===""||!/^\d+$/.test(raw))return T("اكتب عدد الجواهر رقمًا صحيحًا من غير كسور ولا حروف.","Enter the gem amount as a whole number — no fractions or letters.");
  const n=parseInt(raw,10);
  if(!(n>=1&&n<=10000))return T("عدد الجواهر لازم يكون من ١ لـ ١٠٠٠٠.","The gem amount must be between 1 and 10,000.");
  return "";
}
function owGiftRenderUsers(){
  const box=document.getElementById("owGiftUsers");if(!box)return;
  const q=OW_GIFT.q.trim().toLowerCase();
  const users=owGiftUsers().filter(u=>!q||u.name.toLowerCase().indexOf(q)>=0||u.email.toLowerCase().indexOf(q)>=0);
  box.innerHTML=users.length?safeMap(users,u=>`<div class="owrow" data-guser="${escHTML(u.uid)}" style="cursor:pointer;${OW_GIFT.uid===u.uid?"background:var(--amber-bg);border-radius:8px;padding-inline:6px":""}"><span class="grow"><b>${escHTML(u.name)}</b> <span class="small" dir="ltr">${escHTML(u.email)}</span></span>${OW_GIFT.uid===u.uid?`<span class="chip l1">${T("مختار","Selected")}</span>`:""}</div>`).join(""):`<p class="small">${T("لا توجد حسابات مطابقة للبحث.","No accounts match your search.")}</p>`;
  box.querySelectorAll("[data-guser]").forEach(r=>{r.onclick=()=>{const u=owGiftUsers().find(x=>x.uid===r.dataset.guser);if(!u)return;OW_GIFT.uid=u.uid;OW_GIFT.name=u.name;OW_GIFT.email=u.email;OW_GIFT.confirm=false;OW_GIFT.err="";owGiftRenderUsers();owGiftRenderConfirm();owGiftSyncMsg();};});
}
function owGiftRenderConfirm(){
  const box=document.getElementById("owGiftConfirm");if(!box)return;
  if(!OW_GIFT.confirm||!OW_GIFT.uid){box.innerHTML="";return;}
  const amt=parseInt(String(OW_GIFT.amt).trim(),10);
  box.innerHTML=`<div style="margin-top:10px;border:1px solid var(--amber);background:var(--amber-bg);border-radius:10px;padding:10px 12px"><b>${T("هتمنح "+AR(amt)+" جوهرة لـ "+escHTML(OW_GIFT.name)+"؟","Grant "+AR(amt)+" gems to "+escHTML(OW_GIFT.name)+"?")}</b><div class="row" style="margin-top:8px"><button class="btn primary sm" id="owGiftYes" ${OW_GIFT.busy?"disabled":""}>${OW_GIFT.busy?T("جارٍ المنح…","Granting…"):T("تأكيد","Confirm")}</button><button class="btn sm" id="owGiftNo" ${OW_GIFT.busy?"disabled":""}>${T("إلغاء","Cancel")}</button></div></div>`;
  const yes=document.getElementById("owGiftYes"),no=document.getElementById("owGiftNo");
  if(yes)yes.onclick=owGiftDoGrant;
  if(no)no.onclick=()=>{OW_GIFT.confirm=false;owGiftRenderConfirm();};
}
function owGiftSyncMsg(){const m=document.getElementById("owGiftMsg");if(m)m.textContent=OW_GIFT.err||"";}
function owGiftRenderRecent(){
  const box=document.getElementById("owGiftRecent");if(!box)return;
  const rows=OW_GIFT.recent;
  if(!Array.isArray(rows))return;
  const sig=rows.map(r=>r.name+":"+r.amt+":"+r.at).join("|")+LANG;
  if(sig===OW_GIFT.recentSig)return;OW_GIFT.recentSig=sig;
  box.innerHTML=rows.length?safeMap(rows,r=>`<div class="owrow"><span class="grow"><b>${escHTML(r.name)}</b></span><span class="chip l1">${AR(r.amt)} ${T("جوهرة","gems")}</span><span class="small">${r.at?new Date(r.at).toLocaleString(LANG==="en"?"en-GB":"ar-EG",{dateStyle:"medium",timeStyle:"short"}):""}</span></div>`).join(""):`<p class="small">${T("لسه ما منحتش جواهر لحد.","You have not gifted any gems yet.")}</p>`;
}
async function owGiftLoadRecent(){
  if(!owGiftServer()||OW_GIFT.loadingRecent)return;
  OW_GIFT.loadingRecent=true;
  try{
    const r=await sbCall(SB.from("gems_ledger").select("user_id,amount,created_at").eq("reason","owner_gift").order("created_at",{ascending:false}).limit(10));
    if(r&&!r.error&&Array.isArray(r.data)){
      OW_GIFT.recent=r.data.map(row=>{const a=Object.values(ACCOUNTS).find(x=>x&&x._uid===row.user_id);return{name:a?((a.profile&&a.profile.nick)||a.name||a.email):T("مستخدم مسجّل","A registered user"),amt:row.amount||0,at:row.created_at?new Date(row.created_at).getTime():0};});
    }else if(!Array.isArray(OW_GIFT.recent))OW_GIFT.recent=[];
  }catch(e){if(!Array.isArray(OW_GIFT.recent))OW_GIFT.recent=[];}
  OW_GIFT.loadingRecent=false;OW_GIFT.recentAt=Date.now();
  try{owGiftRenderRecent();}catch(e){}
}
async function owGiftDoGrant(){
  if(OW_GIFT.busy)return;
  const err=owGiftValidate();
  if(err){OW_GIFT.err=err;OW_GIFT.confirm=false;owGiftRenderConfirm();owGiftSyncMsg();return;}
  if(!owGiftServer()){OW_GIFT.err=T("المنح بيتم من السيرفر — سجّل الدخول بحساب المالك أونلاين الأول.","Granting runs through the server — sign in with the owner account online first.");OW_GIFT.confirm=false;owGiftRenderConfirm();owGiftSyncMsg();return;}
  OW_GIFT.busy=true;OW_GIFT.err="";owGiftRenderConfirm();owGiftSyncMsg();
  const uid=OW_GIFT.uid,amt=parseInt(String(OW_GIFT.amt).trim(),10),name=OW_GIFT.name;
  try{
    const r=await sbCall(SB.rpc("owner_grant_gems",{p_user:uid,p_amount:amt}));
    if(r&&r.error)throw new Error(r.error.message||String(r.error));
    /* a self-grant lands in the owner's own balance — mirror it locally
       at once so the store and the gem chips show it without a re-login */
    if(typeof SESSION!=="undefined"&&SESSION&&uid===SESSION.uid){S.gems=(S.gems||0)+amt;try{refreshGemUI();}catch(e){}}
    OW_GIFT.confirm=false;OW_GIFT.amt="";
    const inp=document.getElementById("owGiftAmt");if(inp)inp.value="";
    if(typeof toast==="function")toast(T("تم منح "+AR(amt)+" جوهرة لـ "+name+" بنجاح","Granted "+AR(amt)+" gems to "+name+" successfully"));
    OW_GIFT.recent=null;OW_GIFT.recentSig="";
    await owGiftLoadRecent();
  }catch(e){
    OW_GIFT.err=(e&&e.message)?e.message:String(e);
    OW_GIFT.confirm=false;
  }
  OW_GIFT.busy=false;
  try{owGiftRenderConfirm();owGiftSyncMsg();}catch(e){}
}
function renderOwGift(){
  const zone=document.getElementById("owGiftZone");if(!zone)return;
  const server=owGiftServer();
  const key=(server?"srv":"loc")+"|"+LANG;
  if(OW_GIFT.builtKey!==key){
    OW_GIFT.builtKey=key;OW_GIFT.usersSig="";OW_GIFT.recentSig="";
    if(!server){
      zone.innerHTML=`<p class="small" style="border:1px dashed var(--line);border-radius:10px;padding:10px 12px">${T("منح الجواهر بيتم من السيرفر مباشرة — سجّل الدخول بحساب المالك أونلاين عشان تقدر تمنح الجواهر لأي مستخدم.","Gifting gems runs directly through the server — sign in with the owner account online to gift gems to any user.")}</p>`;
      return;
    }
    zone.innerHTML=
      `<input class="fld" id="owGiftSearch" type="text" placeholder="${T("ابحث بالاسم أو الإيميل…","Search by name or email…")}">`+
      `<div id="owGiftUsers" style="max-height:230px;overflow:auto;margin-top:6px"></div>`+
      `<label class="fldlbl" style="margin-top:10px">${T("عدد الجواهر","Number of gems")}</label>`+
      `<div class="row"><input class="fld" id="owGiftAmt" type="number" inputmode="numeric" min="1" max="10000" step="1" style="max-width:170px" placeholder="${T("من ١ لـ ١٠٠٠٠","1 to 10,000")}">`+
      [50,100,250,500].map(v=>`<button class="btn sm" data-gamt="${v}">${AR(v)}</button>`).join("")+`</div>`+
      `<button class="btn primary" id="owGiftBtn" style="margin-top:10px">${T("منح الجواهر","Gift gems")}</button>`+
      `<p class="small" id="owGiftMsg" style="margin-top:6px;min-height:1em"></p>`+
      `<div id="owGiftConfirm"></div>`+
      `<h3 style="margin-top:14px">${T("آخر المنح","Recent gifts")}</h3><div id="owGiftRecent"></div>`;
    const si=document.getElementById("owGiftSearch");
    if(si)si.addEventListener("input",()=>{OW_GIFT.q=si.value;owGiftRenderUsers();});
    const ai=document.getElementById("owGiftAmt");
    if(ai)ai.addEventListener("input",()=>{OW_GIFT.amt=ai.value;if(OW_GIFT.confirm){OW_GIFT.confirm=false;owGiftRenderConfirm();}});
    zone.querySelectorAll("[data-gamt]").forEach(b=>{b.onclick=()=>{OW_GIFT.amt=b.dataset.gamt;const i2=document.getElementById("owGiftAmt");if(i2)i2.value=b.dataset.gamt;OW_GIFT.err="";owGiftSyncMsg();if(OW_GIFT.confirm){OW_GIFT.confirm=false;owGiftRenderConfirm();}};});
    const gb=document.getElementById("owGiftBtn");
    if(gb)gb.onclick=()=>{
      const e2=owGiftValidate();
      if(e2){OW_GIFT.err=e2;OW_GIFT.confirm=false;owGiftRenderConfirm();owGiftSyncMsg();return;}
      OW_GIFT.err="";OW_GIFT.confirm=true;owGiftRenderConfirm();owGiftSyncMsg();
    };
    OW_GIFT.usersSig="__force__";
  }
  if(!server)return;
  const usig=owGiftUsers().map(u=>u.uid+":"+u.name+":"+u.email).join("|");
  if(usig!==OW_GIFT.usersSig){OW_GIFT.usersSig=usig;owGiftRenderUsers();}
  owGiftRenderConfirm();owGiftSyncMsg();
  if(!Array.isArray(OW_GIFT.recent))owGiftLoadRecent();else owGiftRenderRecent();
}
/* ================= OWNER: GIFT FRAMES (server RPC owner_grant_frame) =================
   The second sub-block of «هدايا من المالك», directly under the gems block:
   same owner-only gate (it lives inside #ownerPanel), the SAME recipient
   list (owGiftUsers — the registered accounts already loaded into
   ACCOUNTS), and the same honesty rule: the grant is performed ONLY by the
   server RPC owner_grant_frame(p_user, p_frame) with p_frame 'rose',
   'crown' or '' (remove). With NO live server session the block shows the
   same online-owner note style as the gems block and grants NOTHING
   locally. On success the server-confirmed frame is mirrored into the
   local ACCOUNTS shadow so every list re-renders with it at once. */
const OW_FRAME={uid:null,name:"",email:"",frame:null,q:"",confirm:false,busy:false,err:"",builtKey:"",usersSig:""};
function owFrameLabel(f){return f==="rose"?T("إطار ورد 🌹","Rose frame 🌹"):f==="crown"?T("إطار تاج 👑","Crown frame 👑"):T("إزالة الإطار","Remove the frame");}
function owFrameRenderUsers(){
  const box=document.getElementById("owFrameUsers");if(!box)return;
  const q=OW_FRAME.q.trim().toLowerCase();
  const users=owGiftUsers().filter(u=>!q||u.name.toLowerCase().indexOf(q)>=0||u.email.toLowerCase().indexOf(q)>=0);
  box.innerHTML=users.length?users.map(u=>{const acc=Object.values(ACCOUNTS).find(a=>a&&a._uid===u.uid);const av=(typeof anyAvatarHTML==="function")?anyAvatarHTML(u.name,(acc&&acc.profile&&acc.profile.pic)||"",30,(typeof frameOfAccount==="function")?frameOfAccount(acc):"",(acc&&acc.profile&&acc.profile.avatarFx)||""):"";return `<div class="owrow" data-fuser="${escHTML(u.uid)}" style="cursor:pointer;${OW_FRAME.uid===u.uid?"background:var(--amber-bg);border-radius:8px;padding-inline:6px":""}">${av}<span class="grow"><b>${escHTML(u.name)}</b> <span class="small" dir="ltr">${escHTML(u.email)}</span></span>${OW_FRAME.uid===u.uid?`<span class="chip l1">${T("مختار","Selected")}</span>`:""}</div>`;}).join(""):`<p class="small">${T("لا توجد حسابات مطابقة للبحث.","No accounts match your search.")}</p>`;
  box.querySelectorAll("[data-fuser]").forEach(r=>{r.onclick=()=>{const u=owGiftUsers().find(x=>x.uid===r.dataset.fuser);if(!u)return;OW_FRAME.uid=u.uid;OW_FRAME.name=u.name;OW_FRAME.email=u.email;OW_FRAME.confirm=false;OW_FRAME.err="";owFrameRenderUsers();owFrameRenderConfirm();owFrameSyncMsg();};});
}
function owFrameSyncChoice(){
  document.querySelectorAll("#owFrameChoices [data-fframe]").forEach(b=>{
    const on=OW_FRAME.frame!==null&&b.dataset.fframe===OW_FRAME.frame;
    b.style.background=on?"var(--amber-bg)":"";b.style.borderColor=on?"var(--amber)":"";
  });
}
function owFrameRenderConfirm(){
  const box=document.getElementById("owFrameConfirm");if(!box)return;
  if(!OW_FRAME.confirm||!OW_FRAME.uid||OW_FRAME.frame===null){box.innerHTML="";return;}
  const what=OW_FRAME.frame===""?T("هتشيل الإطار من صورة "+escHTML(OW_FRAME.name)+"؟","Remove the frame from "+escHTML(OW_FRAME.name)+"'s picture?"):T("هتمنح "+escHTML(OW_FRAME.name)+" "+owFrameLabel(OW_FRAME.frame)+"؟","Grant "+escHTML(OW_FRAME.name)+" the "+owFrameLabel(OW_FRAME.frame)+"?");
  box.innerHTML=`<div style="margin-top:10px;border:1px solid var(--amber);background:var(--amber-bg);border-radius:10px;padding:10px 12px"><b>${what}</b><div class="row" style="margin-top:8px"><button class="btn primary sm" id="owFrameYes" ${OW_FRAME.busy?"disabled":""}>${OW_FRAME.busy?T("جارٍ التنفيذ…","Working…"):T("تأكيد","Confirm")}</button><button class="btn sm" id="owFrameNo" ${OW_FRAME.busy?"disabled":""}>${T("إلغاء","Cancel")}</button></div></div>`;
  const yes=document.getElementById("owFrameYes"),no=document.getElementById("owFrameNo");
  if(yes)yes.onclick=owFrameDoGrant;
  if(no)no.onclick=()=>{OW_FRAME.confirm=false;owFrameRenderConfirm();};
}
function owFrameSyncMsg(){const m=document.getElementById("owFrameMsg");if(m)m.textContent=OW_FRAME.err||"";}
async function owFrameDoGrant(){
  if(OW_FRAME.busy)return;
  if(!OW_FRAME.uid){OW_FRAME.err=T("اختار المستخدم اللي هتمنحه الإطار الأول.","Choose the user to gift first.");OW_FRAME.confirm=false;owFrameRenderConfirm();owFrameSyncMsg();return;}
  if(OW_FRAME.frame===null){OW_FRAME.err=T("اختار الإطار (ورد أو تاج) أو «إزالة الإطار» الأول.","Choose the frame (rose or crown) or 'Remove the frame' first.");OW_FRAME.confirm=false;owFrameRenderConfirm();owFrameSyncMsg();return;}
  if(!owGiftServer()){OW_FRAME.err=T("منح الإطارات بيتم من السيرفر — سجّل الدخول بحساب المالك أونلاين الأول.","Frame gifting runs through the server — sign in with the owner account online first.");OW_FRAME.confirm=false;owFrameRenderConfirm();owFrameSyncMsg();return;}
  OW_FRAME.busy=true;OW_FRAME.err="";owFrameRenderConfirm();owFrameSyncMsg();
  const uid=OW_FRAME.uid,frame=OW_FRAME.frame,name=OW_FRAME.name;
  try{
    const r=await sbCall(SB.rpc("owner_grant_frame",{p_user:uid,p_frame:frame}));
    if(r&&r.error)throw new Error(r.error.message||String(r.error));
    OW_FRAME.confirm=false;
    const acc=Object.values(ACCOUNTS).find(a=>a&&a._uid===uid);
    if(acc){if(!acc.profile)acc.profile={pic:"",nick:"",about:""};acc.profile.frame=frame;}
    if(typeof toast==="function")toast(frame===""?T("تمت إزالة إطار "+name,"Removed the frame from "+name):T("تم منح "+owFrameLabel(frame)+" لـ "+name+" بنجاح","Granted the "+owFrameLabel(frame)+" to "+name+" successfully"));
    OW_FRAME.usersSig="";
    try{owFrameRenderUsers();}catch(e){}
    try{if(acc&&typeof SESSION!=="undefined"&&SESSION&&acc.email===SESSION.email&&typeof syncProfileUI==="function")syncProfileUI();}catch(e){}
  }catch(e){
    OW_FRAME.err=(e&&e.message)?e.message:String(e);
    OW_FRAME.confirm=false;
  }
  OW_FRAME.busy=false;
  try{owFrameRenderConfirm();owFrameSyncMsg();}catch(e){}
}
function renderOwFrame(){
  const zone=document.getElementById("owFrameZone");if(!zone)return;
  const server=owGiftServer();
  const key=(server?"srv":"loc")+"|"+LANG;
  if(OW_FRAME.builtKey!==key){
    OW_FRAME.builtKey=key;OW_FRAME.usersSig="";
    if(!server){
      zone.innerHTML=`<p class="small" style="border:1px dashed var(--line);border-radius:10px;padding:10px 12px">${T("منح الإطارات بيتم من السيرفر مباشرة — سجّل الدخول بحساب المالك أونلاين عشان تقدر تمنح إطارًا لأي مستخدم.","Gifting frames runs directly through the server — sign in with the owner account online to gift a frame to any user.")}</p>`;
      return;
    }
    zone.innerHTML=
      `<input class="fld" id="owFrameSearch" type="text" placeholder="${T("ابحث بالاسم أو الإيميل…","Search by name or email…")}">`+
      `<div id="owFrameUsers" style="max-height:230px;overflow:auto;margin-top:6px"></div>`+
      `<label class="fldlbl" style="margin-top:10px">${T("الإطار","The frame")}</label>`+
      `<div class="row" id="owFrameChoices">`+
      `<button class="btn sm" data-fframe="rose">🌹 ${T("إطار ورد","Rose frame")}</button>`+
      `<button class="btn sm" data-fframe="crown">👑 ${T("إطار تاج","Crown frame")}</button>`+
      `<button class="btn sm" data-fframe="">${T("إزالة الإطار","Remove frame")}</button></div>`+
      `<button class="btn primary" id="owFrameBtn" style="margin-top:10px">${T("منح الإطار","Gift the frame")}</button>`+
      `<p class="small" id="owFrameMsg" style="margin-top:6px;min-height:1em"></p>`+
      `<div id="owFrameConfirm"></div>`;
    const si=document.getElementById("owFrameSearch");
    if(si)si.addEventListener("input",()=>{OW_FRAME.q=si.value;owFrameRenderUsers();});
    zone.querySelectorAll("[data-fframe]").forEach(b=>{b.onclick=()=>{OW_FRAME.frame=b.dataset.fframe;OW_FRAME.err="";OW_FRAME.confirm=false;owFrameSyncChoice();owFrameRenderConfirm();owFrameSyncMsg();};});
    const gb=document.getElementById("owFrameBtn");
    if(gb)gb.onclick=()=>{
      if(!OW_FRAME.uid){OW_FRAME.err=T("اختار المستخدم اللي هتمنحه الإطار الأول.","Choose the user to gift first.");owFrameSyncMsg();return;}
      if(OW_FRAME.frame===null){OW_FRAME.err=T("اختار الإطار (ورد أو تاج) أو «إزالة الإطار» الأول.","Choose the frame (rose or crown) or 'Remove the frame' first.");owFrameSyncMsg();return;}
      OW_FRAME.err="";OW_FRAME.confirm=true;owFrameRenderConfirm();owFrameSyncMsg();
    };
    OW_FRAME.usersSig="__force__";
  }
  if(!server)return;
  const usig=owGiftUsers().map(u=>{const a=Object.values(ACCOUNTS).find(x=>x&&x._uid===u.uid);return u.uid+":"+u.name+":"+u.email+":"+((a&&a.profile&&a.profile.frame)||"");}).join("|");
  if(usig!==OW_FRAME.usersSig){OW_FRAME.usersSig=usig;owFrameRenderUsers();}
  owFrameSyncChoice();owFrameRenderConfirm();owFrameSyncMsg();
}
/* re-render hooks: lists + screens refresh owner visibility, dashboard and math */
const _rhOwn=renderHome;renderHome=function(){_rhOwn();renderOwnerBits();};
const _reOwn=renderExps;renderExps=function(){_reOwn();renderOwnerBits();};
const _rtOwn=renderTheory;renderTheory=function(q){_rtOwn(q);renderOwnerBits();queueTypeset();};
const _ssPrev=showScreen;showScreen=function(id){_ssPrev(id);if(id==="scr-settings"||id==="scr-home")renderOwnerBits();queueTypeset();};
renderOwnerBits();
typesetMath(document);
