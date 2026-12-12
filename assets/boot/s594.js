
"use strict";
/* Electronics and measure generic shell / prep / prediction / Orbi guide /
   free play / loader (Exp 1, 29, 30, 38 and 39). Mirrors the
   fs82 blocks element for element, parameterised by experiment
   number; descriptors are replaced from ORB_ELEC_CFG and the
   bench builders register from labs/expNN.v1.js on load, with
   the assets/labs copy as loader fallback. */
(function(){
var ELEC=[1,29,30,38,39,11,12,16,17,18,19,26,27,50,61,76,77,78,79,33,34,35,37,51,53,54,55,56,57,58,60];
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function cfg(n){return (window.ORB_ELEC_CFG||{})[n];}
function curN(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function sess(){try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
  return (s&&s.exp&&ELEC.indexOf(s.exp.n)>=0)?s:null;}catch(e){return null;}}
function NUM(v){try{return (typeof AR==="function")?AR(v):String(v);}catch(e){return String(v);}}

/* ---------- descriptors (five-part instructions) ---------- */
ELEC.forEach(function(n){
  var c=cfg(n);if(!c)return;
  LAB_DEFS[n]={n:n,kind:"bench",formula:c.formula,model:{},
    init:function(session){session.bench={};session.rows=[];},
    instructions:c.instructions};
});

/* Module loading: the one generic loader (LAB MODULE LOADER) serves this group too. */

/* ---------- prep accordion + locked prediction ---------- */
var pred={};
function mkCard(id){var el=document.getElementById(id);
  if(el)return el;
  el=document.createElement("div");el.id=id;el.className="card c99-card";
  return el;}
function renderPrep(){
  var n=curN(),c=cfg(n),prep=document.getElementById("expPrep");
  var ids=["eleMethod","eleObjectives","elePrinciple","elePredict"];
  if(!c||!prep){
    ids.forEach(function(id){var el=document.getElementById(id);
      if(el)el.style.display="none";});
    return;
  }
  var goal=prep.querySelector(".prep-goal"),
      theory=document.getElementById("theoryPanel"),
      cta=prep.querySelector(".prep-cta");
  var method=mkCard("eleMethod"),obj=mkCard("eleObjectives"),
      princ=mkCard("elePrinciple"),pr=mkCard("elePredict");
  [method,obj,princ,pr].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L("الطريقة","Method")+"</h2><ol>"
    +c.prep.method.map(function(s){return "<li>"+L(s[0],s[1])+"</li>";}).join("")+"</ol>";
  obj.innerHTML="<h2>"+L("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +c.prep.objectives.map(function(s){return "<li>"+L(s[0],s[1])+"</li>";}).join("")+"</ul>";
  princ.innerHTML="<h2>"+L("مبدأ العمل","Principle of work")+"</h2><p>"
    +L(c.prep.principle[0],c.prep.principle[1])+"</p>";
  var chosen=pred[n];
  pr.innerHTML="<h2>"+L("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+L(c.prep.pred.q[0],c.prep.pred.q[1])+"</p>"
    +c.prep.pred.opts.map(function(o,i){
      return '<button type="button" class="c99-opt'+(chosen===i?" on":"")
        +'" data-predele="'+i+'" aria-pressed="'+(chosen===i)+"\">"
        +L(o[0],o[1])+"</button>";
    }).join("")
    +'<p class="small" id="eleLockNote"></p>';
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);
    if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pr)prep.insertBefore(pr,princ.nextSibling);
  if(cta&&pr.nextSibling!==cta)prep.insertBefore(cta,pr.nextSibling);
  pr.querySelectorAll("[data-predele]").forEach(function(b){
    b.onclick=function(){pred[n]=+b.getAttribute("data-predele");
      window["__pred"+n]=pred[n];renderPrep();};
  });
  syncGate();
}
function syncGate(){
  var n=curN(),btn=document.getElementById("enterLabBtn");
  if(!btn||!cfg(n))return;
  var ok=pred[n]!=null;
  btn.disabled=!ok;
  btn.classList.toggle("c99-locked",!ok);
  var note=document.getElementById("eleLockNote");
  if(note)note.textContent=ok
    ?L("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.",
       "Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
    :L("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.",
       "The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
}
function showPredResult(exp){
  var c=cfg(exp.n),fb=document.getElementById("expFeedback");
  if(!c||!fb||pred[exp.n]==null)return;
  if(document.getElementById("elePredResult"))return;
  var v=c.prep.pred.verdicts[pred[exp.n]];
  var div=document.createElement("div");div.id="elePredResult";
  div.innerHTML="<b>"+L("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")
    +"</b>"+L(v[0],v[1])+" "
    +'<span class="small">'+L("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.",
      "The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  if(typeof openExp==="function"){
    var prevOpen=openExp;
    openExp=function(n){var r=prevOpen.apply(this,arguments);
      try{renderPrep();}catch(e){}return r;};
  }
  if(typeof applyLang==="function"){
    var prevLang=applyLang;
    applyLang=function(l){var r=prevLang.apply(this,arguments);
      try{renderPrep();}catch(e){}return r;};
  }
  document.addEventListener("click",function(e){
    var n=curN();if(!cfg(n))return;
    var t=e.target;
    if(t&&t.id==="enterLabBtn"&&pred[n]==null){
      e.preventDefault();e.stopPropagation();renderPrep();
      var pr=document.getElementById("elePredict");
      if(pr)pr.scrollIntoView({behavior:"smooth",block:"center"});
    }
  },true);
  if(typeof completeExp==="function"){
    var prevComplete=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComplete.apply(this,arguments);
      try{if(exp&&cfg(exp.n))showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}

/* ---------- fullscreen shell ---------- */
var panel=null,curSession=null,guideOpen=false,guideIx=0,guidePinned=false;
var fpOn=false,fpSnap=null;
function els(n){
  var stage=document.getElementById("expStage");if(!stage)return null;
  var pre="ele"+n;
  return {stage:stage,
    scene:stage.querySelector("#"+pre+"Scene"),
    state:stage.querySelector("#"+pre+"State"),
    hint:stage.querySelector("#"+pre+"Hint"),
    rec:stage.querySelector("#"+pre+"Rec"),
    tbl:stage.querySelector("#"+pre+"TblPanel"),
    data:stage.querySelector("#"+pre+"Data"),
    instr:stage.querySelector("#labInstrBtn")};
}
function applyPanel(n){
  var dock=document.getElementById("fs"+n+"Dock"),
      main=document.getElementById("fs"+n+"Main"),
      scrim=document.getElementById("fs"+n+"Scrim"),
      bT=document.getElementById("fs"+n+"BtnTable"),
      bG=document.getElementById("fs"+n+"BtnGraph"),
      title=document.getElementById("fs"+n+"DockTitle");
  var e=els(n);
  if(e&&e.tbl)e.tbl.style.display=panel==="table"?"":"none";
  if(e&&e.data)e.data.style.display=panel==="graph"?"":"none";
  if(dock)dock.classList.toggle("open",!!panel);
  if(main)main.classList.toggle("dock-open",!!panel);
  if(scrim)scrim.classList.toggle("open",!!panel);
  if(bT){bT.classList.toggle("on",panel==="table");
    bT.setAttribute("aria-pressed",panel==="table");}
  if(bG){bG.classList.toggle("on",panel==="graph");
    bG.setAttribute("aria-pressed",panel==="graph");}
  if(title)title.textContent=panel==="table"
    ?L("الجدول","Table"):L("الرسم والاستخراج","Graph and extraction");
}
function refreshRail(n,session){
  if(!session||!session._eleRailInfo)return;
  var info=session._eleRailInfo();
  var prog=document.getElementById("fs"+n+"Prog");
  if(prog)prog.textContent=info.prog;
  var badge=document.getElementById("fs"+n+"TblCount");
  if(badge)badge.textContent=NUM(info.rows);
  var gates=document.getElementById("fs"+n+"Gates");
  if(gates)gates.innerHTML=info.gates.map(function(g){
    return '<div class="ele-gate fs'+n+'-gate'+(g[1]?" ok":"")+'"><span aria-hidden="true">'
      +(g[1]?"✓":"•")+"</span><span>"+g[0]+"</span></div>";}).join("");
  var list=document.getElementById("fs"+n+"Samples");
  if(list)list.innerHTML=info.samples.map(function(s,i){
    return '<button type="button" class="ele-srow fs'+n+'-srow'+(s.on?" on":"")
      +'" data-elesmp="'+i+'"><span class="ele-snum fs'+n+'-snum">'+NUM(i+1)
      +'</span><span class="grow">'+s.name+'</span><span class="ele-sstat fs'+n+'-sstat">'
      +s.stat+"</span></button>";}).join("");
  if(list)list.querySelectorAll("[data-elesmp]").forEach(function(b){
    b.onclick=function(){
      if(window.ORB_EXAM_LOCKED&&window.ORB_EXAM_LOCKED())return;
      if(fpOn)return;
      if(session._orbFitSample)session._orbFitSample(+b.getAttribute("data-elesmp"));
    };});
}
function guideSteps(n,session){
  var c=cfg(n),steps=[];
  var info=session._eleRailInfo?session._eleRailInfo():null;
  steps.push(L(c.guide.overview[0],c.guide.overview[1]));
  var st=document.getElementById("ele"+n+"State");
  steps.push(st?st.textContent:L("حرّك المنصة بيدك واقرأ الأدوات ثم سجّل.",
    "Move the bench by hand, read the instruments, then record."));
  steps.push(session._eleLastRej
    ?L("آخر قياس رُفض أو استُبعد: ","Your last record was refused or excluded: ")
      +session._eleLastRej
    :L("لا قياس مرفوض أخيرًا. الصفوف المستبعدة تظهر في الجدول وسببها بجانبها باسمه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name."));
  if(info)steps.push(info.prog);
  steps.push(L(c.guide.extract[0],c.guide.extract[1]));
  steps.push(L("زر الإنهاء في لوحة الرسم والاستخراج يثبّت نتيجتك ويقارنها بالقيمة المقبولة ونسبة خطئها، وإكمال أي عينة واحدة يكفي.",
    "The finish button in the graph and extraction panel fixes your result and compares it with the accepted value and its percentage error, and completing any one sample is enough."));
  return steps;
}
function renderGuide(n,session){
  var strip=document.getElementById("fs"+n+"Guide")||document.querySelector(".fs"+n+"g-strip");if(!strip)return;
  var steps=guideSteps(n,session);
  if(guideIx>steps.length-1)guideIx=steps.length-1;
  if(guideIx<0)guideIx=0;
  strip.querySelector(".eleg-title").textContent=L("إرشاد أوربي","Orbi guidance");
  strip.querySelector(".eleg-count").textContent
    =L("خطوة ","Step ")+(guideIx+1)+L(" من "," of ")+steps.length;
  strip.querySelector(".eleg-text").textContent=steps[guideIx];
  var prev=strip.querySelector(".eleg-prev"),next=strip.querySelector(".eleg-next");
  prev.textContent=L("السابق","Previous");next.textContent=L("التالي","Next");
  prev.disabled=guideIx<=0;next.disabled=guideIx>=steps.length-1;
  strip.querySelector(".eleg-ask").textContent=L("اسأل أوربي بحرية","Ask Orbi freely");
  strip.classList.toggle("open",guideOpen);
  var rb=document.getElementById("fs"+n+"OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",guideOpen?"true":"false");
}
function applyShell(session){
  var n=session.exp.n,e=els(n);
  if(!e||!e.scene)return;
  curSession=session;
  var oldShell=e.stage.querySelector(".fs"+n+"-shell");
  if(oldShell&&!oldShell.classList.contains("ele-shell")){oldShell.remove();oldShell=null;}
  if(oldShell){refreshRail(n,session);return;}
  panel=null;guideOpen=false;guideIx=0;guidePinned=false;fpOn=false;fpSnap=null;
  document.body.classList.add("fs"+n);
  e.stage.classList.remove("ws-on");
  var shell=document.createElement("div");
  shell.className="ele-shell fs"+n+"-shell";
  var top=document.createElement("div");top.className="ele-top fs"+n+"-top";
  var exit=document.createElement("button");exit.type="button";
  exit.className="btn ghost sm ele-exit fs"+n+"-exit";
  exit.textContent=L("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");
    if(b)b.click();};
  var title=document.createElement("div");title.className="ele-title fs"+n+"-title";
  var tt=document.getElementById("expTitle");
  title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");
  prog.className="chip ele-prog fs"+n+"-prog";prog.id="fs"+n+"Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");
  main.className="ele-main fs"+n+"-main";main.id="fs"+n+"Main";
  var railS=document.createElement("aside");
  railS.className="ele-rail ele-rail-stage fs"+n+"-rail fs"+n+"-rail-stage";
  var card1=document.createElement("div");card1.className="ele-card fs"+n+"-card";
  var h1=document.createElement("h3");h1.textContent=L("المرحلة الحالية","Current stage");
  card1.appendChild(h1);
  if(e.state)card1.appendChild(e.state);
  var gates=document.createElement("div");
  gates.id="fs"+n+"Gates";gates.className="ele-gates fs"+n+"-gates";
  card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="ele-card fs"+n+"-card";
  var h2=document.createElement("h3");h2.textContent=L("العينات","Samples");
  card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs"+n+"Samples";
  card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");
  centre.className="ele-centre fs"+n+"-centre";
  centre.appendChild(e.scene);
  var recRow=e.rec?e.rec.parentElement:null;
  if(recRow&&recRow!==e.stage){recRow.classList.add("ele-recrow","fs"+n+"-recrow");
    centre.appendChild(recRow);}
  var ctl=e.stage.querySelector("#ele"+n+"CtlRow");
  if(ctl)centre.appendChild(ctl);
  if(e.hint)centre.appendChild(e.hint);
  var fb=e.stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  /* Orbi guide strip */
  var strip=document.createElement("div");
  strip.className="eleg-strip fs"+n+"g-strip";strip.id="fs"+n+"Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",L("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  strip.innerHTML='<img src="assets/orbi-fab.webp" alt="">'
    +'<div class="eleg-main"><div class="eleg-head"><b class="eleg-title"></b>'
    +'<span class="eleg-count"></span></div><p class="eleg-text"></p></div>'
    +'<div class="eleg-btns"><button type="button" class="eleg-btn eleg-prev"></button>'
    +'<button type="button" class="eleg-btn eleg-next"></button>'
    +'<button type="button" class="eleg-btn eleg-ask"></button>'
    +'<button type="button" class="eleg-btn eleg-close" aria-label="'
    +L("إغلاق الإرشاد","Close the guidance")+'">✕</button></div>';
  centre.appendChild(strip);
  strip.querySelector(".eleg-prev").onclick=function(){guideIx--;guidePinned=true;renderGuide(n,session);};
  strip.querySelector(".eleg-next").onclick=function(){guideIx++;guidePinned=true;renderGuide(n,session);};
  strip.querySelector(".eleg-close").onclick=function(){guideOpen=false;renderGuide(n,session);};
  strip.querySelector(".eleg-ask").onclick=function(){
    var fab=document.getElementById("orbiFab");if(!fab)return;
    var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
    ["pointerdown","pointerup"].forEach(function(tp){
      try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,
        clientX:x,clientY:y,pointerId:100,button:0}));}catch(err){}});
  };
  var railT=document.createElement("aside");
  railT.className="ele-rail ele-rail-tools fs"+n+"-rail fs"+n+"-rail-tools";
  var bT=document.createElement("button");bT.type="button";
  bT.className="btn ele-tool fs"+n+"-tool";bT.id="fs"+n+"BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=L("الجدول","Table");
  bT.appendChild(bTlab);
  var badge=document.createElement("span");
  badge.className="ele-badge fs"+n+"-badge";badge.id="fs"+n+"TblCount";
  badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel=panel==="table"?null:"table";applyPanel(n);};
  var bG=document.createElement("button");bG.type="button";
  bG.className="btn ele-tool fs"+n+"-tool";bG.id="fs"+n+"BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=L("الرسم","Graph");
  bG.onclick=function(){panel=panel==="graph"?null:"graph";applyPanel(n);};
  railT.appendChild(bT);railT.appendChild(bG);
  /* free play */
  var fpBtn=document.createElement("button");fpBtn.type="button";
  fpBtn.className="btn ele-tool fs"+n+"-tool";fpBtn.id="fs"+n+"FpBtn";
  fpBtn.setAttribute("aria-pressed","false");
  fpBtn.innerHTML='<span aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8z"/></svg></span><span>'
    +L("لعب حر","Free play")+"</span>";
  fpBtn.onclick=function(){
    if(window.ORB_EXAM_LOCKED&&window.ORB_EXAM_LOCKED())return;
    var hint=document.getElementById("ele"+n+"Hint");
    if(!fpOn){
      fpSnap=JSON.stringify(session.bench);fpOn=true;
      document.body.classList.add("fs"+n+"-fp");
      fpBtn.classList.add("on");fpBtn.setAttribute("aria-pressed","true");
      fpBtn.querySelector("span:last-child").textContent=L("إنهاء اللعب الحر","End free play");
      if(hint)hint.textContent=L("دخلت اللعب الحر: جرّب كما تشاء، فلن يُسجَّل أي قياس ولن يتغيّر جدولك. عند الخروج يرجع كل شيء كما كان بالضبط.",
        "You are in free play: try anything you like; no run will be recorded and your table will not change. On exit everything returns exactly as it was.");
    }else{
      if(fpSnap){try{var snap=JSON.parse(fpSnap);
        Object.keys(session.bench).forEach(function(k){
          if(!(k in snap))delete session.bench[k];});
        Object.keys(snap).forEach(function(k){session.bench[k]=snap[k];});
      }catch(err){}}
      fpOn=false;fpSnap=null;
      document.body.classList.remove("fs"+n+"-fp");
      fpBtn.classList.remove("on");fpBtn.setAttribute("aria-pressed","false");
      fpBtn.querySelector("span:last-child").textContent=L("لعب حر","Free play");
      if(session._elePaint)session._elePaint();
      if(hint)hint.textContent=L("خرجت من اللعب الحر: رجعت المنصة وجداولك كما كانت تمامًا قبل الدخول. سجّل قياساتك الحقيقية الآن.",
        "You left free play: the bench and your tables are back exactly as they were before you entered. Record your real runs now.");
    }
  };
  railT.appendChild(fpBtn);
  /* sound */
  var sndBtn=document.createElement("button");sndBtn.type="button";
  sndBtn.className="btn ele-tool fs"+n+"-tool";sndBtn.id="fs"+n+"SndBtn";
  var sndApi=window["__fs"+n+"Snd"];
  sndBtn.setAttribute("data-snd",sndApi&&sndApi.isOff()?"off":"on");
  sndBtn.innerHTML='<span aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg></span><span>'
    +L("الصوت","Sound")+"</span>";
  sndBtn.onclick=function(){
    var off=sndApi.toggle();
    sndBtn.setAttribute("data-snd",off?"off":"on");
    if(!off)sndApi.play("tap");
  };
  railT.appendChild(sndBtn);
  if(e.instr)railT.appendChild(e.instr);
  var orbi=document.createElement("button");orbi.type="button";
  orbi.className="ele-orbi fs"+n+"-orbi";orbi.id="fs"+n+"OrbiBtn";
  orbi.setAttribute("aria-expanded","false");
  orbi.innerHTML='<img src="assets/orbi-fab.webp" alt="" class="fs'+n+'-orbi-img">'
    +"<span><b>"+L("أوربي","Orbi")+"</b><small>"
    +L("إرشاد خطوة بخطوة يقرأ حالة المنصة","Step by step guidance that reads the bench state")
    +"</small></span>";
  orbi.onclick=function(){
    if(window.ORB_EXAM_LOCKED&&window.ORB_EXAM_LOCKED()){
      var hint=document.getElementById("ele"+n+"Hint");
      if(hint)hint.textContent=L("الامتحان مقفل: أوربي لا يساعد أثناء المحاولة.",
        "Exam locked: Orbi does not help during the attempt.");
      return;
    }
    guideOpen=!guideOpen;
    if(guideOpen&&!guidePinned)guideIx=session._eleLastRej?2:1;
    renderGuide(n,session);
  };
  railT.appendChild(orbi);
  var dock=document.createElement("div");
  dock.className="ele-dock fs"+n+"-dock";dock.id="fs"+n+"Dock";
  var dhead=document.createElement("div");
  dhead.className="ele-dock-head fs"+n+"-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs"+n+"DockTitle";
  var dclose=document.createElement("button");dclose.type="button";
  dclose.className="ele-dock-close fs"+n+"-dock-close";
  dclose.setAttribute("aria-label",L("إغلاق اللوحة","Close the panel"));
  dclose.textContent="✕";
  dclose.onclick=function(){panel=null;applyPanel(n);};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");
  dbody.className="ele-dock-body fs"+n+"-dock-body";
  if(e.tbl)dbody.appendChild(e.tbl);
  if(e.data)dbody.appendChild(e.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var scrim=document.createElement("div");
  scrim.className="ele-scrim fs"+n+"-scrim";scrim.id="fs"+n+"Scrim";
  scrim.onclick=function(){panel=null;applyPanel(n);};
  var banner=document.createElement("div");
  banner.className="ele-fp-banner fs"+n+"-fp-banner";banner.id="fs"+n+"FpBanner";
  banner.setAttribute("role","status");
  banner.innerHTML='<span class="fs'+n+'-fp-ic" aria-hidden="true">◎</span>'
    +'<span class="fs'+n+'-fp-tx"><b class="fs'+n+'-fp-bt">'
    +L("وضع اللعب الحر","Free play mode")+'</b> <span class="fs'+n+'-fp-bd">'
    +L("استكشف بحرية: لا شيء هنا يُسجَّل أو يُحتسَب.","Explore freely: nothing here is recorded or counted.")
    +'</span></span><button type="button" class="btn sm fs'+n+'-fp-x">'
    +L("إنهاء اللعب الحر","End free play")+"</button>";
  banner.querySelector("button").onclick=function(){fpBtn.click();};
  main.appendChild(railS);main.appendChild(centre);
  main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(banner);
  shell.appendChild(main);shell.appendChild(scrim);
  e.stage.appendChild(shell);
  session._eleRail=function(){refreshRail(n,session);
    if(guideOpen)renderGuide(n,session);};
  applyPanel(n);refreshRail(n,session);
}
function teardown(){
  ELEC.forEach(function(n){document.body.classList.remove("fs"+n,"fs"+n+"-fp");});
  panel=null;curSession=null;guideOpen=false;fpOn=false;fpSnap=null;
}
/* free-play record/finish lock */
document.addEventListener("click",function(e){
  if(!fpOn)return;
  var s=sess();if(!s)return;
  var t=e.target;if(!t||!t.closest)return;
  var n=s.exp.n,hint=document.getElementById("ele"+n+"Hint");
  if(t.closest("#ele"+n+"Rec")||t.closest("#ele"+n+"Finish")
     ||t.closest("[data-eledel]")||t.closest("#ele"+n+"Clear")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    if(hint)hint.textContent=L("في اللعب الحر لا يُسجَّل أي قياس ولا يُنهى ولا يُحذف: هذا الوضع للاستكشاف فقط. اخرج من اللعب الحر لتسجيل قياسات حقيقية.",
      "In free play nothing is recorded, finished or deleted: this mode is for exploration only. Leave free play to record real runs.");
  }
},true);
try{
  if(typeof applyWorkspace==="function"){
    var prevWs=applyWorkspace;
    applyWorkspace=function(session){
      if(session&&session.exp&&ELEC.indexOf(session.exp.n)>=0){
        try{applyShell(session);return;}catch(e){}
      }
      return prevWs.apply(this,arguments);
    };
  }
  if(typeof showExpStep==="function"){
    var prevStep=showExpStep;
    showExpStep=function(step){var r=prevStep.apply(this,arguments);
      try{if(step!=="lab")teardown();}catch(e){}return r;};
  }
  if(typeof showScreen==="function"){
    var prevScr=showScreen;
    showScreen=function(id){var r=prevScr.apply(this,arguments);
      try{if(id!=="scr-exp")teardown();}catch(e){}return r;};
  }
  if(typeof renderLabInstructions==="function"){
    var prevIns=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns.apply(this,arguments);
      try{teardown();}catch(e){}return r;};
  }
}catch(e){}
})();
