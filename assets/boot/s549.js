
"use strict";
/* =====================================================================
   Exp 20 ONLY (Magnetism Batch 1): Orbi procedure guidance
   inside the Exp 20 magnetism workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 20 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej20=null,rejSeq20=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess20(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===20&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess20();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap20(){
  var s=sess20();if(!s)return null;
  var b=s.bench;
  if(typeof mt3Extract!=="function"||typeof mt3Smp!=="function"||typeof mt3State!=="function")return null;
  var sm=mt3Smp(b),ex=mt3Extract(sm.rows,sm),st=mt3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    power:st.power,rev:st.rev,V:st.V,n:st.n,running:st.running,
    nextVst:st.nextVst,
    rowsN:sm.rows.length,counted:ex.gates.distinct,
    progress:ex.gates.distinct,
    doneN:b.samples.filter(function(s2){return mt3Extract(s2.rows,s2).ok;}).length};
}
function gateName20(k){
  if(k==="repeat")return G("بوابة تكرار الجهد والاتجاه (محسوبان من قبل، فلا يضيفان نقطة جديدة للرسم)","the repeated voltage-and-direction gate (already counted, so it adds no new point to the graph)");
  if(k==="stalled")return G("بوابة التعثّر (الجهد عند عتبة الاحتكاك أو دونها فالمحرك لا يدور)","the stall gate (the voltage is at or below the friction threshold, so the motor does not turn)");
  if(k==="off")return G("بوابة المصدر المطفأ (المحرك واقف فلا سرعة تُقاس)","the supply-off gate (the motor stands still, so no speed to measure)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الحالة)","the recording gate (the row was not accepted in this state)");
}
function gateRemedy20(k){
  if(k==="repeat")return G("العلاج إجرائي: هذا الجهد في هذا الاتجاه محسوب من قبل. اختر جهدًا آخر متباعدًا أو اقلب جسر الاتجاه، فالنقاط المتباعدة هي ما يحدد ميل الخط وقاطعه.","The remedy is procedural: this voltage in this direction is already counted. Choose another well-spread voltage or flip the direction bridge, for well-spread points are what fix the slope and intercept of the line.");
  if(k==="stalled")return G("العلاج إجرائي: ارفع الجهد بمقبضه حتى يدور المحرك، ثم اقرأ الفولتميتر ومقياس السرعة وسجّل.","The remedy is procedural: raise the voltage with its knob until the motor turns, then read the voltmeter and tachometer and record.");
  if(k==="off")return G("العلاج إجرائي: شغّل المصدر بمفتاحه أو من القائمة الجانبية، ثم اقرأ الفولتميتر ومقياس السرعة وسجّل.","The remedy is procedural: switch the supply on with its rocker or from the side menu, then read the voltmeter and tachometer and record.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}

function steps20(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "المحرك قيد القياس: "+["أ","ب","ج"][sn.ix]+" من 3 محركات، ولكل محرك صفوفه واستخراجه محفوظة كما تركتها، وإكمال أي محرك واحد يكفي. هدفك ثابت المحرك km وعتبة احتكاكه V0 من ميل رسم n ضد V وقاطعه.",
    "The motor in use: "+["A","B","C"][sn.ix]+" of 3 motors, and every motor keeps its own preserved rows and extraction exactly as you left them, and completing any one motor is enough. Your goal is the motor constant km and its friction threshold V0 from the slope and intercept of n against V.")});
  var stageTxt;
  if(!sn.power)stageTxt=G(
    "المصدر مطفأ فالمحرك واقف ومقياس السرعة على الصفر. شغّل المصدر بمفتاحه أو من القائمة الجانبية، ثم اضبط الجهد واقرأ وسجّل.",
    "The supply is off, so the motor stands still and the tachometer reads zero. Switch the supply on with its rocker or from the side menu, then set the voltage, read and record.");
  else if(!sn.running)stageTxt=G(
    "الجهد "+sn.V.toFixed(1)+" V عند عتبة الاحتكاك أو دونها فالمحرك متعثّر لا يدور. ارفع الجهد بمقبضه حتى يدور، ثم اقرأ وسجّل.",
    "The voltage "+sn.V.toFixed(1)+" V is at or below the friction threshold, so the motor is stalled and does not turn. Raise the voltage with its knob until it turns, then read and record.");
  else stageTxt=G(
    "الجهد "+sn.V.toFixed(1)+" V والمحرك يدور "+(sn.rev?"عكسيًا":"أماميًا")+" بسرعة "+sn.n+" rpm. اقرأ الفولتميتر ومقياس السرعة وسجّل الصف."+(sn.counted<6?" الجهد المقترح التالي "+[2,3,4,5,6,7,8,9,10,11,12][sn.nextVst]+" V.":" الجهود المقترحة كلها محسوبة."),
    "The voltage is "+sn.V.toFixed(1)+" V and the motor turns "+(sn.rev?"in reverse":"forward")+" at "+sn.n+" rpm. Read the voltmeter and tachometer and record the row."+(sn.counted<6?" The next suggested voltage is "+[2,3,4,5,6,7,8,9,10,11,12][sn.nextVst]+" V.":" All the suggested voltages are counted."));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej20?G(
    "آخر قياس رفضته "+gateName20(lastRej20.gate)+". "+gateRemedy20(lastRej20.gate),
    "Your last record was refused by "+gateName20(lastRej20.gate)+". "+gateRemedy20(lastRej20.gate))
    :G("لا قياس مرفوض أخيرًا. الصفوف المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والمصدر مطفأ أو المحرك متعثّر مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording with the supply off or the motor stalled is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "جهود محسوبة "+sn.counted+" من 6، وصف اتجاه عكسي "+(ex.gates.hasRev?"محسوب":"غير محسوب بعد")+"، ومحركات مكتملة "+sn.doneN+" من 3.",
    "Counted voltages "+sn.counted+" of 6, a reversed-direction row "+(ex.gates.hasRev?"counted":"not counted yet")+", and motors complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل صف بجهده وسرعته واتجاهه وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every row with its voltage, speed, direction and status, counted or excluded with its cause beside it by name, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط n يعطي km يساوي "+ex.km.toFixed(0)+" rpm/V وعتبة V0 تساوي "+ex.V0.toFixed(2)+" V. افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of the n line gives km of "+ex.km.toFixed(0)+" rpm/V and a threshold V0 of "+ex.V0.toFixed(2)+" V. Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط n ضد V مرسومة من صفوفك، والخط يظهر مع النقاط الكافية. يفتح الاستخراج بستة جهود محسوبة بمدى 6 V وبينها جهد عند 10 V أو أكثر وصف اتجاه عكسي.",
       "Open the graph and extraction panel: the n points against V are drawn from your rows, and the line appears with enough points. The extraction opens with six counted voltages spanning 6 V, a voltage at 10 V or more and a reversed-direction row among them.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت km للمحرك قيد القياس ويقارنه بالحقيقي ونسبة خطئه، وإكمال أي محرك واحد يكفي.",
    "The finish button in the graph and extraction panel fixes km for the motor in use and compares it with the true value and its percentage error, and completing any one motor is enough.")});
  return steps;
}
function activeId20(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej20)return "reject";
  return "stage";
}
function sig20(sn){
  return [sn.ix,sn.power?1:0,sn.rev?1:0,sn.V,sn.running?1:0,sn.rowsN,sn.counted,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq20].join("|");
}
function scheduleGuide20(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide20(false);});
}
function renderGuide20(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap20();if(!sn)return;
  var sg=sig20(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps20(sn),act=activeId20(sn),actIx=0;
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
  var rb=document.getElementById("fs20OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide20(dir){
  var sn=snap20();if(!sn)return;
  var steps=steps20(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide20(true);
}
function openGuide20(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide20(true);
}
function closeGuide20(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide20(true);
}
function toggleGuide20(){
  if(!gEls)return;
  if(gOpen)closeGuide20("rail");else openGuide20();
}
function openPanel20(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip20(centre,shell){
  var strip=document.createElement("div");strip.className="fs20g-strip";strip.id="fs20Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs20g-img";
  var main=document.createElement("div");main.className="fs20g-main";
  var head=document.createElement("div");head.className="fs20g-head";
  var title=document.createElement("b");title.className="fs20g-title";
  var count=document.createElement("span");count.className="fs20g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs20g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs20g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs20g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs20g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs20g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs20g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs20g-btn fs20g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs20g-scrim";
  scrim.addEventListener("click",function(){closeGuide20("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide20(-1);});
  next.addEventListener("click",function(){navGuide20(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide20(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel20();});
  close.addEventListener("click",function(){closeGuide20("button");});
}
function ensureGuide20(){
  var shell=document.querySelector("#expStage .fs20-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs20OrbiBtn");
  if(rb&&!rb.getAttribute("data-g20")){
    rb.setAttribute("data-g20","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide20();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs20-centre");
  if(centre&&!centre.querySelector("#fs20Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip20(centre,shell);
    renderGuide20(true);
  }
  var stEl=document.getElementById("mt3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide20();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted sample
   recorded state before and after a press of the bench
   record button. A press that added a counted row
   landed; a press that added an excluded row was
   refused by the gate named on the row itself; a press
   that added nothing was refused before recording,
   with the cause read from the standing bench state.
   Row counts, causes and switch booleans only: no
   hidden value is read for display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#mt3Rec"))return;
  var sn0=snap20();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap20();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej20){lastRej20=null;rejSeq20++;}
      }else if(last&&last.cause){
        lastRej20={gate:last.cause,t:Date.now()};
        rejSeq20++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej20){lastRej20=null;rejSeq20++;}
    }
    else if(!sn1.finished){
      lastRej20={gate:!sn0.power?"off":!sn0.running?"stalled":"repeat",t:Date.now()};
      rejSeq20++;
    }
    else if(lastRej20){lastRej20=null;rejSeq20++;}
    scheduleGuide20();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide20();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide20();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide20("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#mt3Rec"))scheduleGuide20();
});
try{ensureGuide20();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG20=applyLang;
    applyLang=function(l){
      var r=prevLangG20.apply(this,arguments);
      try{gSig="";ensureGuide20();renderGuide20(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
