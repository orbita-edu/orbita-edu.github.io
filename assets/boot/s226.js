
"use strict";
/* =====================================================================
   Exp 45 ONLY (Lab System V2, ninth conversion): Orbi inside the
   lab. The compact Orbi entry in the workspace rail now opens a
   guidance strip instead of jumping straight to the chat panel. The
   strip shows ONE step at a time, and every step text is generated
   at render time from the live state of this bench alone (the
   bench's own pure helpers over session.bench): which slit sample
   is fitted and its stated separation, screen distance and span
   order, which target stands selected, where the measuring marker
   stands (the learner's own standing reading, which the bench's
   own readout window states), which of the two target positions
   stand recorded, and the gate name of the last record press the
   bench refused (tracked by comparing the bench state before and
   after the press, never by reading a hidden value). Nothing here
   writes to the bench: opening, navigating and closing the strip
   only read state, so the bench snapshot is untouched by the strip
   (the only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden value (the accepted wavelength
   of any sample or its true fringe spacing), never says how far
   the standing marker is from a target fringe, and never fills or
   suggests a reading; the only values it repeats are the ones the
   bench itself states openly (the fitted sample and its stated
   constants, the selected target, the standing marker position
   and the learner's own recorded positions, which the bench's own
   state line states). The free-ask button opens the existing Orbi
   panel (the same shared conversation, whose bench-context answers
   read this same bench through the platform's live harvest), and
   guidance usage is logged on the session like other lab events.
   Only experiment 45 is affected; every other bench keeps its
   existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej45=null,rejSeq45=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess45(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===45&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess45();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap45(){
  var s=sess45();if(!s)return null;
  var b=s.bench;
  if(typeof slitExtract!=="function"||typeof slit2Smp!=="function")return null;
  var sm=slit2Smp(b),ex=slitExtract(sm);
  return {s:s,b:b,sm:sm,ex:ex,finished:!!s.finished,ix:b.ix||0,
    counted:ex.counted,rowsN:ex.rows,spanD:ex.spanD,
    doneN:b.samples.filter(function(s2){return slitExtract(s2).ok;}).length};
}
function gateName45(k){
  if(k==="crossed")return G("بوابة تقاطع العلامتين (العلامة اليمنى يجب أن تقف يمين اليسرى على الهدب m = +3)","the crossed markers gate (the right marker must stand to the right of the left one, on the fringe m = +3)");
  return G("بوابة محاذاة العلامتين (علامة خارج مركز هدبها بأكثر من 0.35 mm، فالعرض المقاس لا يساوي خمسة عروض هدب)","the marker alignment gate (a marker stood off the centre of its fringe by more than 0.35 mm, so the measured width is not five fringe widths)");
}
function gateRemedy45(k){
  if(k==="crossed")return G("العلاج إجرائي: ضع العلامة اليسرى على الهدب m = −2 واليمنى على الهدب m = +3 ثم سجّل.","The remedy is procedural: put the left marker on the fringe m = −2 and the right marker on the fringe m = +3, then record.");
  return G("العلاج إجرائي: اسحب كل علامة ببطء حتى يجلس خطها على مركز الهدب المضيء داخل قوسها بالضبط، مستعينًا بشريط المسطرة المكبر، ثم سجّل.","The remedy is procedural: drag each marker slowly until its line sits exactly on the centre of the bright fringe inside its bracket, using the magnified ruler strip, then record.");
}
function steps45(sn){
  var ex=sn.ex,sm=sn.sm,steps=[];
  steps.push({id:"overview",txt:G(
    "العينة قيد القياس: شق مزدوج فاصله المعلن d يساوي "+sm.d.toFixed(2)+" mm، العينة "+(sn.ix+1)+" من 3، وشاشتها عند D يساوي "+Math.round(sm.D*100)+" cm. الطريقة طريقة معمل الجامعة: عند كل بعد من 60 إلى 120 cm في خطوات 10 cm تقيس بعلامتيك عرض خمس هدب مضيئة W، وعرض الهدبة x يساوي W على 5، وميل رسم x ضد D هو λ على d. إكمال أي عينة واحدة يكفي.",
    "The sample in use: a double slit of stated separation d = "+sm.d.toFixed(2)+" mm, sample "+(sn.ix+1)+" of 3, its screen at D = "+Math.round(sm.D*100)+" cm. The method is the university laboratory method: at each distance from 60 to 120 cm in 10 cm steps you measure with your two markers the width W of five bright fringes, the fringe width x is W over 5, and the slope of x against D is lambda over d. Completing any one sample is enough.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: قياسات هذه العينة المحسوبة "+sn.counted+" بمدى بعد "+Math.round(sn.spanD*100)+" cm.",
      "The experiment is finished and its result is saved, so this step is for review only: the counted rows of this sample are "+sn.counted+" spanning "+Math.round(sn.spanD*100)+" cm of distance.")});
  }else if(!ex.ok){
    steps.push({id:"stage",txt:G(
      "خطوة القياس: الشاشة عند D يساوي "+Math.round(sm.D*100)+" cm. حاذِ العلامة اليسرى على مركز الهدب m = −2 واليمنى على مركز الهدب m = +3 داخل قوسيهما، واقرأ موضعيهما على المسطرة المكبرة، واضغط التسجيل، ثم اسحب الشاشة 10 cm على السكة وكرر. قياساتك المحسوبة الآن: "+sn.counted+" من 6 بمدى بعد "+Math.round(sn.spanD*100)+" من 50 cm.",
      "The measuring step: the screen stands at D = "+Math.round(sm.D*100)+" cm. Align the left marker on the centre of the fringe m = −2 and the right marker on the centre of the fringe m = +3 inside their brackets, read their positions on the magnified ruler, press record, then drag the screen 10 cm along the rail and repeat. Your counted rows now: "+sn.counted+" of 6 spanning "+Math.round(sn.spanD*100)+" of 50 cm.")});
  }else{
    steps.push({id:"stage",txt:G(
      "بيانات هذه العينة مكتملة: عندك "+sn.counted+" قياسات محسوبة بمدى بعد "+Math.round(sn.spanD*100)+" cm واستخراجها مفتوح في لوحة الرسم والاستخراج.",
      "The data of this sample is complete: you hold "+sn.counted+" counted rows spanning "+Math.round(sn.spanD*100)+" cm and its extraction is open in the graph and extraction panel.")});
  }
  if(lastRej45){
    steps.push({id:"reject",txt:G(
      "آخر قياس سجلته في هذه العينة لم يُحسَب في الاستخراج، والسبب هو سبب البوابة نفسها: "+gateName45(lastRej45.gate)+". "+gateRemedy45(lastRej45.gate),
      "The last row you recorded in this sample did not count in the extraction, and the reason is the gate's own: "+gateName45(lastRej45.gate)+". "+gateRemedy45(lastRej45.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم العينة "+(sn.ix+1)+": قياسات مسجلة "+sn.rowsN+"، منها محسوبة "+sn.counted+" من 6 بمدى بعد "+Math.round(sn.spanD*100)+" من 50 cm، والاستخراج "+(ex.ok?"مفتوح من قياساتك":"مقفول حتى تكتمل القياسات الستة المحسوبة بمداها")+". والعينات المكتملة الآن: "+sn.doneN+" من 3.",
    "Progress of sample "+(sn.ix+1)+": recorded rows "+sn.rowsN+", of which "+sn.counted+" are counted of the 6, spanning "+Math.round(sn.spanD*100)+" of 50 cm, and the extraction is "+(ex.ok?"open from your rows":"locked until the six counted rows and their span are complete")+". The samples complete now: "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "لوحة «الجدول» في شريط الأدوات تجمع قياسات هذه العينة: بعد الشاشة D وعرض الخمس هدب W وعرض الهدبة x وحالة كل قياس، وسبب استبعاد ما استُبعد مكتوبًا باسمه.",
    "The Table panel in the tools rail gathers the rows of this sample: the screen distance D, the width W of five fringes, the fringe width x and the status of every row, with the cause of any exclusion written by name.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه العينة مفتوح من قياساتك: افتح لوحة «الرسم» واقرأ نقاط عرض الهدبة x ضد بعد الشاشة D وخطوات الميل بأرقامها وطولك الموجي، الميل في فصل الشقين، بالنانومتر.",
    "The extraction of this sample is open from your rows: open the Graph panel and read the points of fringe width x against screen distance D, the slope steps with their numbers, and your wavelength, the slope times the slit separation, in nanometres.")
    :G(
    "استخراج هذه العينة مقفول حتى تكتمل ستة قياسات محسوبة بمدى بعد 50 cm على الأقل، وعندما يفتح يُحسب من قياساتك أنت: النقاط ومجموعا حواصل الضرب والمربعات والميل والطول الموجي.",
    "The extraction of this sample is locked until six counted rows spanning at least 50 cm are complete, and when it opens it is computed from your own rows: the points, the two sums of products and squares, the slope and the wavelength.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط.",
    "The experiment is finished and its result is saved, so this guidance is for review only.")
    :ex.ok?G(
    "هذه العينة مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمدة هي العينة المركّبة وقت الضغط.",
    "This sample is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the sample fitted when you press it.")
    :G(
    "زر الإنهاء يظهر داخل استخراج العينة حين تكتمل قياساتها الستة المحسوبة بمداها، فركّب العينة المكتملة التي تريد اعتماد نتيجتها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a sample when its six counted rows and their span are complete, so fit the completed sample whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId45(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej45)return "reject";
  return "stage";
}
function sig45(sn){
  return [sn.ix,sn.counted,sn.rowsN,Math.round(sn.spanD*100),sn.sm.D,sn.doneN,sn.finished?1:0,lastRej45?lastRej45.gate:""].join("|");
}
function scheduleGuide45(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide45(false);});
}
function renderGuide45(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap45();if(!sn)return;
  var sg=sig45(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps45(sn),act=activeId45(sn),actIx=0;
  steps.forEach(function(st,i){if(st.id===act)actIx=i;});
  if(!gPinned||first){gIx=actIx;}
  else{
    var found=-1;
    steps.forEach(function(st,i){if(st.id===gCurId)found=i;});
    if(found>=0)gIx=found;else{gIx=actIx;gPinned=false;}
  }
  if(gIx<0)gIx=0;if(gIx>steps.length-1)gIx=steps.length-1;
  var cur=steps[gIx];gCurId=cur.id;
  gEls.title.textContent=G("إرشاد أوربي","Orbi guidance");
  gEls.count.textContent=G("خطوة ","Step ")+(gIx+1)+G(" من "," of ")+steps.length;
  gEls.text.textContent=cur.txt;
  gEls.prev.textContent=G("السابق","Previous");
  gEls.next.textContent=G("التالي","Next");
  gEls.ask.textContent=G("اسأل أوربي بحرية","Ask Orbi freely");
  gEls.close.setAttribute("aria-label",G("إغلاق الإرشاد","Close the guidance"));
  gEls.prev.disabled=gIx<=0;
  gEls.next.disabled=gIx>=steps.length-1;
  var showCur=gPinned&&cur.id!==act;
  gEls.cur.style.display=showCur?"":"none";
  gEls.cur.textContent=G("خطوتي الحالية الآن","My current step now");
  gEls.strip.classList.toggle("open",gOpen);
  if(gEls.scrim)gEls.scrim.classList.toggle("open",gOpen);
  var rb=document.getElementById("fs45OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide45(dir){
  var sn=snap45();if(!sn)return;
  var steps=steps45(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide45(true);
}
function openGuide45(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide45(true);
}
function closeGuide45(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide45(true);
}
function toggleGuide45(){
  if(!gEls)return;
  if(gOpen)closeGuide45("rail");else openGuide45();
}
function openPanel45(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:943,button:0}));}catch(e){}
  });
}
function buildStrip45(centre,shell){
  var strip=document.createElement("div");strip.className="fs45g-strip";strip.id="fs45Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs45g-img";
  var main=document.createElement("div");main.className="fs45g-main";
  var head=document.createElement("div");head.className="fs45g-head";
  var title=document.createElement("b");title.className="fs45g-title";
  var count=document.createElement("span");count.className="fs45g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs45g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs45g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs45g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs45g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs45g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs45g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs45g-btn fs45g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs45g-scrim";
  scrim.addEventListener("click",function(){closeGuide45("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide45(-1);});
  next.addEventListener("click",function(){navGuide45(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide45(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel45();});
  close.addEventListener("click",function(){closeGuide45("button");});
}
function ensureGuide45(){
  var shell=document.querySelector("#expStage .fs45-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs45OrbiBtn");
  if(rb&&!rb.getAttribute("data-g45")){
    rb.setAttribute("data-g45","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide45();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs45-centre");
  if(centre&&!centre.querySelector("#fs45Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip45(centre,shell);
    renderGuide45(true);
  }
  var stEl=document.getElementById("slitState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide45();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted sample's recorded
   state before and after a press of the bench's own record button.
   A press that changed the recorded positions landed; a press that
   changed nothing was refused by one of this bench's two record
   gates, named from the bench state at the press itself: the left
   target gate when the left target stood selected (its position is
   taken only to the left of the central fringe) and the right
   target gate otherwise. Booleans, the selected target and the
   learner's own recorded positions only: no wavelength, spacing
   or hidden value is read for display here. */
function benchSig45(sn){
  return [sn.ix,sn.rowsN,sn.counted].join("|");
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#slitRec"))return;
  var sn0=snap45();if(!sn0)return;
  var pre=benchSig45(sn0);
  setTimeout(function(){
    var sn1=snap45();if(!sn1)return;
    var changed=sn1.counted>sn0.counted;
    if(changed){
      if(lastRej45){lastRej45=null;rejSeq45++;}
    }
    else if(!sn1.finished){
      lastRej45={gate:(sn1.sm.rows.length&&sn1.sm.rows[sn1.sm.rows.length-1].cause)||"align",t:Date.now()};
      rejSeq45++;
    }
    else if(lastRej45){lastRej45=null;rejSeq45++;}
    scheduleGuide45();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide45();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide45();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide45("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#slitRec"))scheduleGuide45();
});
try{ensureGuide45();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG45=applyLang;
    applyLang=function(l){
      var r=prevLangG45.apply(this,arguments);
      try{gSig="";ensureGuide45();renderGuide45(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
