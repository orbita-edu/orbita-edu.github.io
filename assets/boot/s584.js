
"use strict";
/* Waves generic shell / prep / prediction / Orbi guide /
   free play / loader (Exp 25, 63, 64, 89 and 90). Mirrors the
   fs82 blocks element for element, parameterised by experiment
   number; descriptors are replaced from ORB_WAVE_CFG and the
   bench builders register from labs/expNN.v1.js on load, with
   the assets/labs copy as loader fallback. */
(function(){
var WAVE=[25,63,64,89,90,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130];
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function cfg(n){return (window.ORB_WAVE_CFG||{})[n];}
function curN(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function sess(){try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
  return (s&&s.exp&&WAVE.indexOf(s.exp.n)>=0)?s:null;}catch(e){return null;}}
function NUM(v){try{return (typeof AR==="function")?AR(v):String(v);}catch(e){return String(v);}}

/* ---------- descriptors (five-part instructions) ---------- */
WAVE.forEach(function(n){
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
  var ids=["wavMethod","wavObjectives","wavPrinciple","wavPredict"];
  if(!c||!prep){
    ids.forEach(function(id){var el=document.getElementById(id);
      if(el)el.style.display="none";});
    return;
  }
  var goal=prep.querySelector(".prep-goal"),
      theory=document.getElementById("theoryPanel"),
      cta=prep.querySelector(".prep-cta");
  var method=mkCard("wavMethod"),obj=mkCard("wavObjectives"),
      princ=mkCard("wavPrinciple"),pr=mkCard("wavPredict");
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
        +'" data-predwav="'+i+'" aria-pressed="'+(chosen===i)+"\">"
        +L(o[0],o[1])+"</button>";
    }).join("")
    +'<p class="small" id="wavLockNote"></p>';
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);
    if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pr)prep.insertBefore(pr,princ.nextSibling);
  if(cta&&pr.nextSibling!==cta)prep.insertBefore(cta,pr.nextSibling);
  pr.querySelectorAll("[data-predwav]").forEach(function(b){
    b.onclick=function(){pred[n]=+b.getAttribute("data-predwav");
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
  var note=document.getElementById("wavLockNote");
  if(note)note.textContent=ok
    ?L("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.",
       "Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
    :L("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.",
       "The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
}
function showPredResult(exp){
  var c=cfg(exp.n),fb=document.getElementById("expFeedback");
  if(!c||!fb||pred[exp.n]==null)return;
  if(document.getElementById("wavPredResult"))return;
  var v=c.prep.pred.verdicts[pred[exp.n]];
  var div=document.createElement("div");div.id="wavPredResult";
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
      var pr=document.getElementById("wavPredict");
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
  var pre="wav"+n;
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
  if(!session||!session._wavRailInfo)return;
  var info=session._wavRailInfo();
  var prog=document.getElementById("fs"+n+"Prog");
  if(prog)prog.textContent=info.prog;
  var badge=document.getElementById("fs"+n+"TblCount");
  if(badge)badge.textContent=NUM(info.rows);
  var gates=document.getElementById("fs"+n+"Gates");
  if(gates)gates.innerHTML=info.gates.map(function(g){
    return '<div class="wav-gate fs'+n+'-gate'+(g[1]?" ok":"")+'"><span aria-hidden="true">'
      +(g[1]?"✓":"•")+"</span><span>"+g[0]+"</span></div>";}).join("");
  var list=document.getElementById("fs"+n+"Samples");
  if(list)list.innerHTML=info.samples.map(function(s,i){
    return '<button type="button" class="wav-srow fs'+n+'-srow'+(s.on?" on":"")
      +'" data-wavsmp="'+i+'"><span class="wav-snum fs'+n+'-snum">'+NUM(i+1)
      +'</span><span class="grow">'+s.name+'</span><span class="wav-sstat fs'+n+'-sstat">'
      +s.stat+"</span></button>";}).join("");
  if(list)list.querySelectorAll("[data-wavsmp]").forEach(function(b){
    b.onclick=function(){
      if(window.ORB_EXAM_LOCKED&&window.ORB_EXAM_LOCKED())return;
      if(fpOn)return;
      if(session._orbFitSample)session._orbFitSample(+b.getAttribute("data-wavsmp"));
    };});
}
function guideSteps(n,session){
  var c=cfg(n),steps=[];
  var info=session._wavRailInfo?session._wavRailInfo():null;
  steps.push(L(c.guide.overview[0],c.guide.overview[1]));
  var st=document.getElementById("wav"+n+"State");
  steps.push(st?st.textContent:L("حرّك المنصة بيدك واقرأ الأدوات ثم سجّل.",
    "Move the bench by hand, read the instruments, then record."));
  steps.push(session._wavLastRej
    ?L("آخر قياس رُفض أو استُبعد: ","Your last record was refused or excluded: ")
      +session._wavLastRej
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
  strip.querySelector(".wavg-title").textContent=L("إرشاد أوربي","Orbi guidance");
  strip.querySelector(".wavg-count").textContent
    =L("خطوة ","Step ")+(guideIx+1)+L(" من "," of ")+steps.length;
  strip.querySelector(".wavg-text").textContent=steps[guideIx];
  var prev=strip.querySelector(".wavg-prev"),next=strip.querySelector(".wavg-next");
  prev.textContent=L("السابق","Previous");next.textContent=L("التالي","Next");
  prev.disabled=guideIx<=0;next.disabled=guideIx>=steps.length-1;
  strip.querySelector(".wavg-ask").textContent=L("اسأل أوربي بحرية","Ask Orbi freely");
  strip.classList.toggle("open",guideOpen);
  var rb=document.getElementById("fs"+n+"OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",guideOpen?"true":"false");
}
function applyShell(session){
  var n=session.exp.n,e=els(n);
  if(!e||!e.scene)return;
  curSession=session;
  if(e.stage.querySelector(".fs"+n+"-shell")){refreshRail(n,session);return;}
  panel=null;guideOpen=false;guideIx=0;guidePinned=false;fpOn=false;fpSnap=null;
  document.body.classList.add("fs"+n);
  e.stage.classList.remove("ws-on");
  var shell=document.createElement("div");
  shell.className="wav-shell fs"+n+"-shell";
  var top=document.createElement("div");top.className="wav-top fs"+n+"-top";
  var exit=document.createElement("button");exit.type="button";
  exit.className="btn ghost sm wav-exit fs"+n+"-exit";
  exit.textContent=L("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");
    if(b)b.click();};
  var title=document.createElement("div");title.className="wav-title fs"+n+"-title";
  var tt=document.getElementById("expTitle");
  title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");
  prog.className="chip wav-prog fs"+n+"-prog";prog.id="fs"+n+"Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");
  main.className="wav-main fs"+n+"-main";main.id="fs"+n+"Main";
  var railS=document.createElement("aside");
  railS.className="wav-rail wav-rail-stage fs"+n+"-rail fs"+n+"-rail-stage";
  var card1=document.createElement("div");card1.className="wav-card fs"+n+"-card";
  var h1=document.createElement("h3");h1.textContent=L("المرحلة الحالية","Current stage");
  card1.appendChild(h1);
  if(e.state)card1.appendChild(e.state);
  var gates=document.createElement("div");
  gates.id="fs"+n+"Gates";gates.className="wav-gates fs"+n+"-gates";
  card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="wav-card fs"+n+"-card";
  var h2=document.createElement("h3");h2.textContent=L("العينات","Samples");
  card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs"+n+"Samples";
  card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");
  centre.className="wav-centre fs"+n+"-centre";
  centre.appendChild(e.scene);
  var recRow=e.rec?e.rec.parentElement:null;
  if(recRow&&recRow!==e.stage){recRow.classList.add("wav-recrow","fs"+n+"-recrow");
    centre.appendChild(recRow);}
  var ctl=e.stage.querySelector("#wav"+n+"CtlRow");
  if(ctl)centre.appendChild(ctl);
  if(e.hint)centre.appendChild(e.hint);
  var fb=e.stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  /* Orbi guide strip */
  var strip=document.createElement("div");
  strip.className="wavg-strip fs"+n+"g-strip";strip.id="fs"+n+"Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",L("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  strip.innerHTML='<img src="assets/orbi-fab.webp" alt="">'
    +'<div class="wavg-main"><div class="wavg-head"><b class="wavg-title"></b>'
    +'<span class="wavg-count"></span></div><p class="wavg-text"></p></div>'
    +'<div class="wavg-btns"><button type="button" class="wavg-btn wavg-prev"></button>'
    +'<button type="button" class="wavg-btn wavg-next"></button>'
    +'<button type="button" class="wavg-btn wavg-ask"></button>'
    +'<button type="button" class="wavg-btn wavg-close" aria-label="'
    +L("إغلاق الإرشاد","Close the guidance")+'">✕</button></div>';
  centre.appendChild(strip);
  strip.querySelector(".wavg-prev").onclick=function(){guideIx--;guidePinned=true;renderGuide(n,session);};
  strip.querySelector(".wavg-next").onclick=function(){guideIx++;guidePinned=true;renderGuide(n,session);};
  strip.querySelector(".wavg-close").onclick=function(){guideOpen=false;renderGuide(n,session);};
  strip.querySelector(".wavg-ask").onclick=function(){
    var fab=document.getElementById("orbiFab");if(!fab)return;
    var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
    ["pointerdown","pointerup"].forEach(function(tp){
      try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,
        clientX:x,clientY:y,pointerId:100,button:0}));}catch(err){}});
  };
  var railT=document.createElement("aside");
  railT.className="wav-rail wav-rail-tools fs"+n+"-rail fs"+n+"-rail-tools";
  var bT=document.createElement("button");bT.type="button";
  bT.className="btn wav-tool fs"+n+"-tool";bT.id="fs"+n+"BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=L("الجدول","Table");
  bT.appendChild(bTlab);
  var badge=document.createElement("span");
  badge.className="wav-badge fs"+n+"-badge";badge.id="fs"+n+"TblCount";
  badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel=panel==="table"?null:"table";applyPanel(n);};
  var bG=document.createElement("button");bG.type="button";
  bG.className="btn wav-tool fs"+n+"-tool";bG.id="fs"+n+"BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=L("الرسم","Graph");
  bG.onclick=function(){panel=panel==="graph"?null:"graph";applyPanel(n);};
  railT.appendChild(bT);railT.appendChild(bG);
  /* free play */
  var fpBtn=document.createElement("button");fpBtn.type="button";
  fpBtn.className="btn wav-tool fs"+n+"-tool";fpBtn.id="fs"+n+"FpBtn";
  fpBtn.setAttribute("aria-pressed","false");
  fpBtn.innerHTML='<span aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8z"/></svg></span><span>'
    +L("لعب حر","Free play")+"</span>";
  fpBtn.onclick=function(){
    if(window.ORB_EXAM_LOCKED&&window.ORB_EXAM_LOCKED())return;
    var hint=document.getElementById("wav"+n+"Hint");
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
      if(session._wavPaint)session._wavPaint();
      if(hint)hint.textContent=L("خرجت من اللعب الحر: رجعت المنصة وجداولك كما كانت تمامًا قبل الدخول. سجّل قياساتك الحقيقية الآن.",
        "You left free play: the bench and your tables are back exactly as they were before you entered. Record your real runs now.");
    }
  };
  railT.appendChild(fpBtn);
  /* sound */
  var sndBtn=document.createElement("button");sndBtn.type="button";
  sndBtn.className="btn wav-tool fs"+n+"-tool";sndBtn.id="fs"+n+"SndBtn";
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
  orbi.className="wav-orbi fs"+n+"-orbi";orbi.id="fs"+n+"OrbiBtn";
  orbi.setAttribute("aria-expanded","false");
  orbi.innerHTML='<img src="assets/orbi-fab.webp" alt="" class="fs'+n+'-orbi-img">'
    +"<span><b>"+L("أوربي","Orbi")+"</b><small>"
    +L("إرشاد خطوة بخطوة يقرأ حالة المنصة","Step by step guidance that reads the bench state")
    +"</small></span>";
  orbi.onclick=function(){
    if(window.ORB_EXAM_LOCKED&&window.ORB_EXAM_LOCKED()){
      var hint=document.getElementById("wav"+n+"Hint");
      if(hint)hint.textContent=L("الامتحان مقفل: أوربي لا يساعد أثناء المحاولة.",
        "Exam locked: Orbi does not help during the attempt.");
      return;
    }
    guideOpen=!guideOpen;
    if(guideOpen&&!guidePinned)guideIx=session._wavLastRej?2:1;
    renderGuide(n,session);
  };
  railT.appendChild(orbi);
  var dock=document.createElement("div");
  dock.className="wav-dock fs"+n+"-dock";dock.id="fs"+n+"Dock";
  var dhead=document.createElement("div");
  dhead.className="wav-dock-head fs"+n+"-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs"+n+"DockTitle";
  var dclose=document.createElement("button");dclose.type="button";
  dclose.className="wav-dock-close fs"+n+"-dock-close";
  dclose.setAttribute("aria-label",L("إغلاق اللوحة","Close the panel"));
  dclose.textContent="✕";
  dclose.onclick=function(){panel=null;applyPanel(n);};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");
  dbody.className="wav-dock-body fs"+n+"-dock-body";
  if(e.tbl)dbody.appendChild(e.tbl);
  if(e.data)dbody.appendChild(e.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var scrim=document.createElement("div");
  scrim.className="wav-scrim fs"+n+"-scrim";scrim.id="fs"+n+"Scrim";
  scrim.onclick=function(){panel=null;applyPanel(n);};
  var banner=document.createElement("div");
  banner.className="wav-fp-banner fs"+n+"-fp-banner";banner.id="fs"+n+"FpBanner";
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
  session._wavRail=function(){refreshRail(n,session);
    if(guideOpen)renderGuide(n,session);};
  applyPanel(n);refreshRail(n,session);
}
function teardown(){
  WAVE.forEach(function(n){document.body.classList.remove("fs"+n,"fs"+n+"-fp");});
  panel=null;curSession=null;guideOpen=false;fpOn=false;fpSnap=null;
}
/* free-play record/finish lock */
document.addEventListener("click",function(e){
  if(!fpOn)return;
  var s=sess();if(!s)return;
  var t=e.target;if(!t||!t.closest)return;
  var n=s.exp.n,hint=document.getElementById("wav"+n+"Hint");
  if(t.closest("#wav"+n+"Rec")||t.closest("#wav"+n+"Finish")
     ||t.closest("[data-wavdel]")||t.closest("#wav"+n+"Clear")){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    if(hint)hint.textContent=L("في اللعب الحر لا يُسجَّل أي قياس ولا يُنهى ولا يُحذف: هذا الوضع للاستكشاف فقط. اخرج من اللعب الحر لتسجيل قياسات حقيقية.",
      "In free play nothing is recorded, finished or deleted: this mode is for exploration only. Leave free play to record real runs.");
  }
},true);
try{
  if(typeof applyWorkspace==="function"){
    var prevWs=applyWorkspace;
    applyWorkspace=function(session){
      if(session&&session.exp&&WAVE.indexOf(session.exp.n)>=0){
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
