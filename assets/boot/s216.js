
"use strict";
/* =====================================================================
   Exp 31 ONLY (Lab System V2, seventh conversion): Orbi inside the
   lab. The compact Orbi entry in the workspace rail now opens a
   guidance strip instead of jumping straight to the chat panel. The
   strip shows ONE step at a time, and every step text is generated
   at render time from the live state of this bench alone (the
   bench's own pure helpers over session.bench): which film sample
   is fitted and its stated material, index, source and order,
   whether the source shutter stands open or closed, how many
   angles the learner recorded for the fitted sample and how they
   stand against the bracket gates (counts on each side of their
   own lowest reading and the gaps beside it), and the gate name of
   the last record press the bench refused (tracked by comparing
   the bench state before and after the press, never by reading a
   hidden value). Nothing here writes to the bench: opening,
   navigating and closing the strip only read state, so the bench
   snapshot is untouched by the strip (the only writes are the
   guidance usage events appended to session.guideLog, beside the
   bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden value (the accepted thickness
   of any sample, or the true angle of its minimum), never says how
   far the standing stage angle is from the minimum, and never
   fills or suggests a reading; the only values it repeats are the
   ones the bench itself states openly (the fitted sample and its
   stated constants, the learner's own recorded counts, and their
   own lowest reading and its angles, which the bench's own state
   line states). The free-ask button opens the existing Orbi panel
   (the same shared conversation, whose bench-context answers read
   this same bench through the platform's live harvest), and
   guidance usage is logged on the session like other lab events.
   Only experiment 31 is affected; every other bench keeps its
   existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej31=null,rejSeq31=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess31(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===31&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess31();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap31(){
  var s=sess31();if(!s)return null;
  var b=s.bench;
  if(typeof filmExtract!=="function"||typeof film2Smp!=="function")return null;
  var sm=film2Smp(b),ex=filmExtract(sm.rows);
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,shut:!!b.shut,
    rowsN:sm.rows.length,
    doneN:b.samples.filter(function(s2){return filmExtract(s2.rows).ok;}).length};
}
function gateName31(k){
  return G("بوابة المصراع المغلق (اللوحة تقرأ صفرًا من العتمة لا من التداخل، فلا ضوء يصل إلى الكاشف)","the closed shutter gate (the panel reads zero from darkness, not from interference, because no light reaches the detector)");
}
function steps31(sn){
  var ex=sn.ex,sm=sn.sm;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "العينة قيد القياس: غشاء "+G(sm.film.ar,sm.film.en)+"، العينة "+(sn.ix+1)+" من 3، معامل انكسارها n يساوي "+sm.film.n.toFixed(2)+"، ومصدرها "+sm.src.lam+" nm، ورتبة حدها الأدنى m تساوي "+sm.m+"، وسماكتها المقبولة مخفية. يكفي إكمال أي عينة واحدة: مقابلة حدها الأدنى بسبع زوايا مسجلة على الأقل من الجانبين، والمعتمدة عند الإنهاء هي قيد القياس وقت الضغط.",
    "The sample in use: the film of "+G(sm.film.ar,sm.film.en)+", sample "+(sn.ix+1)+" of 3, its refractive index n is "+sm.film.n.toFixed(2)+", its source is "+sm.src.lam+" nm and its stated order of the minimum is m = "+sm.m+", with its accepted thickness hidden. Completing any one sample is enough: bracket its minimum with at least seven recorded angles from both sides, and the sample adopted at the finish is the one in use when you press.")});
  if(sn.shut){
    steps.push({id:"shutter",txt:G(
      "المصراع مغلق الآن: الإضاءة مقطوعة عن الغشاء واللوحة تقرأ صفرًا من العتمة، وأي تسجيل يُرفض. اضغط مفتاح المصراع الأحمر على جسم المصدر في المشهد لفتحه، ثم ابدأ القياس.",
      "The shutter is closed now: the illumination is cut from the film, the panel reads zero from darkness, and any recording is refused. Tap the red shutter switch on the body of the source in the scene to open it, then start measuring.")});
  }else if(sn.rowsN===0){
    steps.push({id:"stage",txt:G(
      "أدر المنصة بيدك، بسحب قرصها أو أحد ذراعيها في المشهد، حتى تقف بعيدًا عن القاع حول 25 درجة، واقرأ الزاوية على التدريج المطبوع وتحقق منها على التدريج المكبر أسفل المشهد، ثم اضغط «تسجيل الصف». وبعدها تقدّم بخطوات نحو 4 درجات مسجلًا في كل مرة حتى تهبط الشدة ثم تصعد من جديد.",
      "Turn the stage by your hand, dragging its disc or one of its arms in the scene, until it stands well to one side of the dip, around 25 degrees; read the angle on the printed scale and confirm it on the magnified scale at the bottom of the scene, then press Record the row. After that, step in strides of about 4 degrees, recording as you go, until the intensity has fallen and risen again.")});
  }else if(!ex.ok){
    var miss=[];
    if(ex.count<7)miss.push(G("زوايا مسجلة "+ex.count+" من 7","recorded angles "+ex.count+" of 7"));
    if(ex.below<2)miss.push(G("زوايا تحت أدنى قراءة "+ex.below+" من 2","angles below the lowest reading "+ex.below+" of 2"));
    if(ex.above<2)miss.push(G("زوايا فوق أدنى قراءة "+ex.above+" من 2","angles above the lowest reading "+ex.above+" of 2"));
    if(ex.below>=2&&ex.gapB>3)miss.push(G("أقرب زاوية تحت أدنى قراءة تبعد "+ex.gapB+" درجات والمطلوب 3 أو أقل","the nearest angle below the lowest reading is "+ex.gapB+" degrees away and 3 or fewer are required"));
    if(ex.above>=2&&ex.gapA>3)miss.push(G("أقرب زاوية فوق أدنى قراءة تبعد "+ex.gapA+" درجات والمطلوب 3 أو أقل","the nearest angle above the lowest reading is "+ex.gapA+" degrees away and 3 or fewer are required"));
    steps.push({id:"stage",txt:G(
      "عندك "+sn.rowsN+" زاوية مسجلة لهذه العينة، وأدنى قراءة فيها "+ex.mn+" وحدة عند زوايا "+ex.at.join(" و")+" درجة. الناقص لفتح الاستخراج: "+miss.join(" · ")+". املأ الدرجات درجة درجة حول أدنى قراءة حتى تحيط بها قراءات أعلى من الجانبين: القاع موضع محاصَر لا أول انخفاض تقابله.",
      "You hold "+sn.rowsN+" recorded angles for this sample, and its lowest reading is "+ex.mn+" units at angles "+ex.at.join(" and ")+" degrees. Still missing to open the extraction: "+miss.join(" · ")+". Fill in the degrees one at a time around the lowest reading until higher readings surround it from both sides: the bottom is a bracketed position, not the first fall you meet.")});
  }else{
    steps.push({id:"stage",txt:G(
      "بيانات هذه العينة تقابل الحد الأدنى اكتمالًا: "+sn.rowsN+" زاوية مسجلة وأدنى قراءة "+ex.mn+" وحدة محاطة بفجوات لا تتجاوز 3 درجات، فاستخراجها مفتوح في لوحة الرسم والاستخراج. ولتحسين زاويتك أكثر أضف درجات حول القاع وسجّلها.",
      "The data of this sample brackets the minimum completely: "+sn.rowsN+" recorded angles and a lowest reading of "+ex.mn+" units surrounded by gaps of no more than 3 degrees, so its extraction is open in the graph and extraction panel. To refine your angle further, add degrees around the dip and record them.")});
  }
  if(lastRej31){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل في هذه العينة رُفضت، والسبب هو سبب البوابة نفسها: "+gateName31(lastRej31.gate)+". العلاج: افتح المصراع بضغط مفتاحه الأحمر في المشهد، وتأكد أن مؤشره صار أخضر وأن اللوحة تقرأ من جديد، ثم سجّل.",
      "The last record press in this sample was refused, and the reason is the gate's own: "+gateName31(lastRej31.gate)+". The remedy: open the shutter by tapping its red switch in the scene, check that its indicator has turned green and that the panel reads again, then record.")});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم العينة "+(sn.ix+1)+": زوايا مسجلة "+sn.rowsN+"، تحت أدنى قراءة "+(ex.count?ex.below:0)+" وفوقها "+(ex.count?ex.above:0)+"، والاستخراج "+(ex.ok?"مفتوح من بياناتك":"مقفول حتى تكتمل المقابلة")+"، والمصراع "+(sn.shut?"مغلق الآن":"مفتوح")+". العينات المكتملة: "+sn.doneN+" من 3، ويكفي أي واحدة لهدف التجربة.",
    "Progress of sample "+(sn.ix+1)+": "+sn.rowsN+" recorded angles, "+(ex.count?ex.below:0)+" below the lowest reading and "+(ex.count?ex.above:0)+" above it, the extraction is "+(ex.ok?"open from your data":"locked until the bracket is complete")+", and the shutter is "+(sn.shut?"closed now":"open")+". Completed samples: "+sn.doneN+" of 3, and any one is enough for the goal.")});
  if(sn.rowsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rowsN+" صفًا مسجلًا: افتح لوحة «الجدول» من شريط الأدوات وراجعها، وانظر هل تهبط القراءات نحو أدنى قراءة ثم تصعد بعدها في الجانبين، واحذف أي صف يكسر هذا النمط من زره وقِسه من جديد.",
      "You have "+sn.rowsN+" recorded rows: open the Table panel from the tools rail and review them, check that the readings fall toward the lowest reading and then climb after it on both sides, and delete any row that breaks this pattern from its button and remeasure it.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوف العينة قيد القياس مع زر حذف لكل صف، وبوابات استخراج العينة معروضة تحت الجدول بعدّاداتها دائمًا.",
      "The Table panel in the tools rail gathers the rows of the sample in use, with a delete button for every row, and the extraction gates of the sample are always shown under the table with their counts.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه العينة مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأ زاوية الحد الأدنى من صفوفك (متوسط الزوايا المشتركة في أدنى قراءتك)، وزاوية الانكسار بقانون سنل، وسماكتك من شرط الحد الأدنى للرتبة المعلنة، مقابل المقبولة ونسبة خطئك.",
    "The extraction of this sample is open from your readings: open the Graph panel and read the extremum angle from your rows (the mean of the angles sharing your lowest reading), the refraction angle by Snell's law, and your thickness from the minimum condition of the stated order, against the accepted value and your percentage error.")
    :G(
    "الاستخراج مقفول حتى تقابل صفوفك الحد الأدنى: سبع زوايا على الأقل، وزاويتان على الأقل في كل جانب من أدنى قراءة، وأقرب زاوية في كل جانب على بعد 3 درجات أو أقل. وعندما يفتح يُحسب من قراءاتك أنت في لوحة الرسم والاستخراج.",
    "The extraction is locked until your rows bracket the minimum: at least seven angles, at least two on each side of the lowest reading, and the nearest on each side within 3 degrees. When it opens it is computed from your own readings in the graph and extraction panel.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذه العينة مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، والمعتمد هو العينة المركّبة وقت الضغط، فلو أردت اعتماد عينة أخرى ركّبها أولًا.",
    "This sample is complete: open the Graph panel and press the Finish the experiment and save my result button there; what is adopted is the sample fitted when you press it, so fit another sample first if you want it adopted.")
    :G(
    "زر الإنهاء يظهر داخل استخراج العينة حين تكتمل مقابلتها، فركّب العينة المكتملة التي تريد اعتماد نتيجتها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a sample when its bracket is complete, so fit the completed sample whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}

function activeId31(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej31)return "reject";
  if(sn.shut)return "shutter";
  return "stage";
}
function sig31(sn){
  return [sn.ix,sn.shut?1:0,sn.rowsN,sn.ex.count,sn.ex.below,sn.ex.above,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq31].join("|");
}
function scheduleGuide31(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide31(false);});
}
function renderGuide31(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap31();if(!sn)return;
  var sg=sig31(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps31(sn),act=activeId31(sn),actIx=0;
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
  var rb=document.getElementById("fs31OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide31(dir){
  var sn=snap31();if(!sn)return;
  var steps=steps31(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide31(true);
}
function openGuide31(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide31(true);
}
function closeGuide31(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide31(true);
}
function toggleGuide31(){
  if(!gEls)return;
  if(gOpen)closeGuide31("rail");else openGuide31();
}
function openPanel31(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:933,button:0}));}catch(e){}
  });
}
function buildStrip31(centre,shell){
  var strip=document.createElement("div");strip.className="fs31g-strip";strip.id="fs31Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs31g-img";
  var main=document.createElement("div");main.className="fs31g-main";
  var head=document.createElement("div");head.className="fs31g-head";
  var title=document.createElement("b");title.className="fs31g-title";
  var count=document.createElement("span");count.className="fs31g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs31g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs31g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs31g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs31g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs31g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs31g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs31g-btn fs31g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs31g-scrim";
  scrim.addEventListener("click",function(){closeGuide31("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide31(-1);});
  next.addEventListener("click",function(){navGuide31(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide31(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel31();});
  close.addEventListener("click",function(){closeGuide31("button");});
}
function ensureGuide31(){
  var shell=document.querySelector("#expStage .fs31-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs31OrbiBtn");
  if(rb&&!rb.getAttribute("data-g31")){
    rb.setAttribute("data-g31","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide31();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs31-centre");
  if(centre&&!centre.querySelector("#fs31Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip31(centre,shell);
    renderGuide31(true);
  }
  var stEl=document.getElementById("filmState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide31();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted sample's recorded
   state before and after a press of the bench's own record button.
   A press that changed the rows landed; a press that changed
   nothing while the shutter stood closed was refused by the only
   refusal this bench has, the closed shutter gate, whose cause the
   bench itself states in its hint (a press with the shutter open
   that changes nothing simply re-recorded the standing angle, and
   is not a refusal). Booleans and the learner's own
   recorded rows only: no thickness, true angle or hidden value is
   read for display here. */
function benchSig31(sn){
  return [sn.ix,sn.shut?1:0,sn.rowsN,
    sn.sm.rows.map(function(r){return r.a+"="+r.I;}).join(",")].join("|");
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#filmRec"))return;
  var sn0=snap31();if(!sn0)return;
  var pre=benchSig31(sn0);
  setTimeout(function(){
    var sn1=snap31();if(!sn1)return;
    var changed=benchSig31(sn1)!==pre;
    if(changed){
      if(lastRej31){lastRej31=null;rejSeq31++;}
    }
    else if(!sn1.finished&&sn0.shut){
      lastRej31={gate:"shutter",t:Date.now()};
      rejSeq31++;
    }
    else if(lastRej31){lastRej31=null;rejSeq31++;}
    scheduleGuide31();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide31();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide31();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide31("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#filmRec"))scheduleGuide31();
});
try{ensureGuide31();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG31=applyLang;
    applyLang=function(l){
      var r=prevLangG31.apply(this,arguments);
      try{gSig="";ensureGuide31();renderGuide31(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
