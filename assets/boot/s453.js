
"use strict";
/* =====================================================================
   Exp 73 ONLY (Heat Batch 2): Orbi procedure guidance
   inside the Joule law electrical heating workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 73 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej73=null,rejSeq73=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess73(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===73&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess73();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap73(){
  var s=sess73();if(!s)return null;
  var b=s.bench;
  if(typeof jl3Extract!=="function"||typeof jl3Smp!=="function"||typeof jl3State!=="function")return null;
  var sm=jl3Smp(b),ex=jl3Extract(sm.rows,sm),st=jl3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,phase:b.phase,stage:b.ix+1,
    V:sm.V,swOn:st.swOn,dispT:st.dispT,atMark:st.atMark,stirs:st.stirs,
    W:b.W,setup:!!sm.setup,need:sm.need,
    rowsN:sm.rows.length,counted:ex.gates.counted,
    progress:["calA","calB","calMix","elec","run"].indexOf(b.phase)+ex.gates.counted,
    doneN:b.samples.filter(function(s2){return jl3Extract(s2.rows,s2).ok;}).length};
}
function gateName73(k){
  if(k==="pour")return G("بوابة السكب قبل التسجيل (حرارة الماء الدافئ لم تُسجَّل بعد فلا معايرة تُحسب)","the pour-before-recording gate (the warm water temperature is not recorded yet, so no calibration can be computed)");
  if(k==="moving")return G("بوابة عدم الاستقرار (حرارة الخليط ما زالت تتحرك فالقراءة لا تمثل الاتزان)","the settling gate (the mixture temperature is still moving, so the reading does not represent equilibrium)");
  if(k==="stir")return G("بوابة التقليب (لم تقلّب ثلاث مرات فالحرارة غير متجانسة حول الملف)","the stirring gate (you have not stirred three times, so the temperature is not uniform around the coil)");
  if(k==="novolt")return G("بوابة لا جهد (لم تختر جهد المرحلة بعد فلا إعداد يُسجَّل)","the no-voltage gate (you have not chosen the stage voltage yet, so there is no setup to record)");
  if(k==="samevolt")return G("بوابة الجهد نفسه (المرحلتان بجهد واحد لا تؤكدان الثابت)","the same-voltage gate (two stages at one voltage do not confirm the constant)");
  if(k==="running")return G("بوابة التسخين الجاري (الصفوف تُسجَّل عند علامات 60 s المتجمدة فقط)","the heating-running gate (rows are recorded at the held 60 s marks only)");
  if(k==="held")return G("بوابة العلامة المعلّقة (علامة 60 s لم تُسجَّل بعد فلا استئناف فوقها)","the held-mark gate (the 60 s mark is not recorded yet, so there is no resuming over it)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الخطوة)","the recording gate (the row was not accepted in this step)");
}
function gateRemedy73(k){
  if(k==="pour")return G("العلاج إجرائي: سجّل حرارة الماء الدافئ في الكأس أولًا ثم اسكبه بلمسه.","The remedy is procedural: record the warm water temperature in the beaker first, then pour it by tapping it.");
  if(k==="moving")return G("العلاج إجرائي: انتظر استقرار الترمومتر ثم اقرأ وسجّل.","The remedy is procedural: wait for the thermometer to settle, then read and record.");
  if(k==="stir")return G("العلاج إجرائي: المس المسعر أو المقلّب ثلاث مرات لتجانس الحرارة ثم سجّل.","The remedy is procedural: tap the calorimeter or stirrer three times to make the temperature uniform, then record.");
  if(k==="novolt")return G("العلاج إجرائي: اختر جهد المرحلة بمقبض الجهد أو من القائمة الجانبية ثم سجّل الإعداد.","The remedy is procedural: choose the stage voltage with the voltage knob or from the side menu, then record the setup.");
  if(k==="samevolt")return G("العلاج إجرائي: اختر جهدًا مختلفًا عن جهد المرحلة الأخرى، فتغيّر القدرة هو ما يؤكد J.","The remedy is procedural: choose a voltage different from the other stage, for the changed power is what confirms J.");
  if(k==="running")return G("العلاج إجرائي: انتظر علامة 60 s التالية حيث يتجمد الزمن والترمومتر، وقلّب واقرأ وسجّل الصف.","The remedy is procedural: wait for the next 60 s mark, where time and thermometer freeze, then stir, read and record the row.");
  if(k==="held")return G("العلاج إجرائي: سجّل صف العلامة المتجمدة أولًا ثم استأنف التسخين.","The remedy is procedural: record the held mark row first, then resume the heating.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}

function steps73(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "المرحلة قيد القياس: مرحلة "+sn.stage+" من مرحلتين بجهدين مختلفين حتمًا، ولكل مرحلة صفوفها محفوظة كما تركتها، ولا بد من إكمال المرحلتين معًا. هدفك المكافئ الميكانيكي J من ميل رسم الارتفاع ضد الزمن ومتوسط المرحلتين.",
    "The stage in use: stage "+sn.stage+" of two stages at necessarily different voltages, and every stage keeps its own preserved rows exactly as you left them, and both stages must be completed. Your goal is the mechanical equivalent J from the slope of the rise against time and the mean of the two stages.")});
  var stageTxt;
  if(sn.phase==="calA")stageTxt=G(
    "عاير المكافئ المائي بنفسك: سجّل 100 g ماء بارد في المسعر وحرارته على الترمومتر.",
    "Calibrate the water equivalent yourself: record the 100 g of cold water in the calorimeter and its temperature on the thermometer.");
  else if(sn.phase==="calB")stageTxt=G(
    "سجّل حرارة الماء الدافئ في الكأس ثم اسكبه بلمسه في المسعر، فالسكب قبل التسجيل مرفوض باسمه.",
    "Record the warm water temperature in the beaker, then pour it by tapping it into the calorimeter, for pouring before recording is refused by name.");
  else if(sn.phase==="calMix")stageTxt=G(
    "قلّب الخليط ثلاث مرات وانتظر استقرار الترمومتر، ثم سجّل حرارة الخليط فيُحسب المكافئ المائي من أرقامك.",
    "Stir the mixture three times and wait for the thermometer to settle, then record the mixture temperature so the water equivalent is computed from your numbers.");
  else if(sn.phase==="elec")stageTxt=G(
    "المكافئ المائي "+sn.W+" g من معايرتك. اختر جهد المرحلة "+sn.stage+" بمقبض الجهد أو من القائمة الجانبية وسجّل إعدادها بكتلة الماء وحرارته الابتدائية.",
    "The water equivalent is "+sn.W+" g from your calibration. Choose the voltage of stage "+sn.stage+" with the voltage knob or from the side menu and record its setup with the water mass and initial temperature.");
  else stageTxt=G(
    "شغّل السخّان بمفتاح مصدر القدرة: زمن التجربة يمرّ بمقياس ×٢٠ ويتجمد عند كل علامة 60 s، فقلّب ثلاث مرات واقرأ الترمومتر وسجّل الصف ثم استأنف. صفوفك "+sn.counted+" من "+sn.need+".",
    "Switch the heater on at the power supply rocker: experiment time runs at the x20 scale and freezes at each 60 s mark, so stir three times, read the thermometer, record the row, then resume. Your rows are "+sn.counted+" of "+sn.need+".");
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej73?G(
    "آخر قياس رفضته "+gateName73(lastRej73.gate)+". "+gateRemedy73(lastRej73.gate),
    "Your last record was refused by "+gateName73(lastRej73.gate)+". "+gateRemedy73(lastRej73.gate))
    :G("لا قياس مرفوض أخيرًا. التسجيل والتسخين يجري أو قبل التقليب الكافي أو بجهد المرحلة الأخرى نفسه مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Recording while heating runs, before enough stirring, or at the other stage voltage is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "صفوف علامات "+sn.counted+" من "+sn.need+"، وارتفاع الحرارة "+(ex.gates.rise||0).toFixed(1)+" °C من 10، ومراحل مكتملة "+sn.doneN+" من 2.",
    "Mark rows "+sn.counted+" of "+sn.need+", temperature rise "+(ex.gates.rise||0).toFixed(1)+" °C of 10, and stages complete "+sn.doneN+" of 2.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل صف بزمنه وحرارته وارتفاعه وحالته، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every row with its time, temperature, rise and status, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج المرحلة مفتوح: ميل خط الارتفاع يعطي J يساوي "+ex.J.toFixed(3)+" J/cal. أكمل المرحلة الأخرى عند جهد مختلف، ثم افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.",
    "The stage extraction is open: the slope of the rise line gives J of "+ex.J.toFixed(3)+" J/cal. Complete the other stage at a different voltage, then open the graph and extraction panel and press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط الارتفاع ضد الزمن مرسومة من صفوفك، وخط الأصل يظهر مع النقاط الكافية وميله يعطي J. يفتح استخراج المرحلة بصفوفها المعلنة وارتفاع 10 °C على الأقل.",
       "Open the graph and extraction panel: the rise points against time are drawn from your rows, and the origin line appears with enough points, its slope giving J. The stage extraction opens with its stated rows and a rise of at least 10 °C.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت متوسط J من المرحلتين ويقارنه بالمقبول 4.186 J/cal ونسبة خطئه، ولا بد من المرحلتين معًا.",
    "The finish button in the graph and extraction panel fixes the mean J of the two stages and compares it with the accepted 4.186 J/cal and its percentage error, and both stages are required.")});
  return steps;
}
function activeId73(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej73)return "reject";
  return "stage";
}
function sig73(sn){
  return [sn.ix,sn.phase,sn.swOn?1:0,sn.atMark?1:0,sn.stirs,sn.rowsN,
    sn.counted,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq73].join("|");
}
function scheduleGuide73(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide73(false);});
}
function renderGuide73(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap73();if(!sn)return;
  var sg=sig73(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps73(sn),act=activeId73(sn),actIx=0;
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
  var rb=document.getElementById("fs73OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide73(dir){
  var sn=snap73();if(!sn)return;
  var steps=steps73(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide73(true);
}
function openGuide73(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide73(true);
}
function closeGuide73(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide73(true);
}
function toggleGuide73(){
  if(!gEls)return;
  if(gOpen)closeGuide73("rail");else openGuide73();
}
function openPanel73(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip73(centre,shell){
  var strip=document.createElement("div");strip.className="fs73g-strip";strip.id="fs73Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs73g-img";
  var main=document.createElement("div");main.className="fs73g-main";
  var head=document.createElement("div");head.className="fs73g-head";
  var title=document.createElement("b");title.className="fs73g-title";
  var count=document.createElement("span");count.className="fs73g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs73g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs73g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs73g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs73g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs73g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs73g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs73g-btn fs73g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs73g-scrim";
  scrim.addEventListener("click",function(){closeGuide73("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide73(-1);});
  next.addEventListener("click",function(){navGuide73(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide73(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel73();});
  close.addEventListener("click",function(){closeGuide73("button");});
}
function ensureGuide73(){
  var shell=document.querySelector("#expStage .fs73-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs73OrbiBtn");
  if(rb&&!rb.getAttribute("data-g73")){
    rb.setAttribute("data-g73","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide73();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs73-centre");
  if(centre&&!centre.querySelector("#fs73Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip73(centre,shell);
    renderGuide73(true);
  }
  var stEl=document.getElementById("jl3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide73();});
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
  if(!t||!t.closest||!t.closest("#jl3Rec"))return;
  var sn0=snap73();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap73();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej73){lastRej73=null;rejSeq73++;}
      }else if(last&&last.cause){
        lastRej73={gate:last.cause,t:Date.now()};
        rejSeq73++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej73){lastRej73=null;rejSeq73++;}
    }
    else if(!sn1.finished){
      lastRej73={gate:sn0.phase==="calB"?"pour":sn0.phase==="elec"?(sn0.V==null?"novolt":"samevolt"):sn0.phase==="run"?(sn0.atMark?(sn0.stirs<3?"stir":"held"):"running"):sn0.stirs<3?"stir":"moving",t:Date.now()};
      rejSeq73++;
    }
    else if(lastRej73){lastRej73=null;rejSeq73++;}
    scheduleGuide73();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide73();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide73();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide73("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#jl3Rec"))scheduleGuide73();
});
try{ensureGuide73();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG73=applyLang;
    applyLang=function(l){
      var r=prevLangG73.apply(this,arguments);
      try{gSig="";ensureGuide73();renderGuide73(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
