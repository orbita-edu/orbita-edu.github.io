
"use strict";
/* =====================================================================
   Exp 72 ONLY (Heat Batch 2): Orbi procedure guidance
   inside the latent heat of fusion workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 72 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej72=null,rejSeq72=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess72(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===72&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess72();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap72(){
  var s=sess72();if(!s)return null;
  var b=s.bench;
  if(typeof lh3Extract!=="function"||typeof lh3Smp!=="function"||typeof lh3State!=="function")return null;
  var sm=lh3Smp(b),ex=lh3Extract(sm.rows,sm),st=lh3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,phase:sm.phase,
    dispT:st.dispT,bal:st.bal,stirs:st.stirs,pending:st.pending,
    W:sm.W,setup:!!sm.setup,
    rowsN:sm.rows.length,counted:ex.gates.counted,
    progress:["calA","calB","calMix","setup","ice"].indexOf(sm.phase)+ex.gates.counted,
    doneN:b.samples.filter(function(s2){return lh3Extract(s2.rows,s2).ok;}).length};
}
function gateName72(k){
  if(k==="pour")return G("بوابة السكب قبل التسجيل (حرارة الماء الدافئ لم تُسجَّل بعد فلا معايرة تُحسب)","the pour-before-recording gate (the warm water temperature is not recorded yet, so no calibration can be computed)");
  if(k==="moving")return G("بوابة عدم الاستقرار (الحرارة ما زالت تتحرك فالقراءة لا تمثل الاتزان)","the settling gate (the temperature is still moving, so the reading does not represent equilibrium)");
  if(k==="stir")return G("بوابة التقليب (لم تقلّب ثلاث مرات فالحرارة غير متجانسة في المسعر)","the stirring gate (you have not stirred three times, so the temperature is not uniform in the calorimeter)");
  if(k==="nocube")return G("بوابة لا مكعب (لم تسقط مكعبًا بعد فلا حصة تُسجَّل)","the no-cube gate (you have not dropped a cube yet, so there is no portion to record)");
  if(k==="pending")return G("بوابة الحصة المعلّقة (الحصة الحالية لم تُسجَّل بعد فلا مكعب جديد فوقها)","the pending-portion gate (the current portion is not recorded yet, so no new cube goes on top of it)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الخطوة)","the recording gate (the row was not accepted in this step)");
}
function gateRemedy72(k){
  if(k==="pour")return G("العلاج إجرائي: سجّل حرارة الماء الدافئ في الكأس أولًا ثم اسكبه بلمسه.","The remedy is procedural: record the warm water temperature in the beaker first, then pour it by tapping it.");
  if(k==="moving")return G("العلاج إجرائي: انتظر استقرار الترمومتر عند حرارة الاتزان ثم اقرأ وسجّل.","The remedy is procedural: wait for the thermometer to settle at the equilibrium temperature, then read and record.");
  if(k==="stir")return G("العلاج إجرائي: المس المسعر أو المقلّب ثلاث مرات لتجانس الحرارة ثم انتظر الاستقرار وسجّل.","The remedy is procedural: tap the calorimeter or stirrer three times to make the temperature uniform, then wait for settling and record.");
  if(k==="nocube")return G("العلاج إجرائي: أسقط مكعب جليد بلمس الصينية وقلّب وانتظر الاتزان ثم سجّل الحصة.","The remedy is procedural: drop an ice cube by tapping the tray, stir, wait for equilibrium, then record the portion.");
  if(k==="pending")return G("العلاج إجرائي: سجّل الحصة الحالية من الميزان والترمومتر أولًا ثم أسقط المكعب التالي.","The remedy is procedural: record the current portion from the balance and thermometer first, then drop the next cube.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}

function steps72(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الإعداد قيد القياس: إعداد مسعر "+(sn.ix+1)+" من 3، مكافئه المائي مخفي حتى تعايره بنفسك، ولكل إعداد صفوفه واستخراجها محفوظة كما تركتها، وإكمال أي إعداد واحد يكفي. هدفك الحرارة الكامنة L من ميل رسم حرارة الانصهار ضد كتلة الجليد.",
    "The setup in use: calorimeter setup "+(sn.ix+1)+" of 3, its water equivalent hidden until you calibrate it yourself, and every setup keeps its own preserved rows and extraction exactly as you left them, and completing any one setup is enough. Your goal is the latent heat L from the slope of melting heat against ice mass.")});
  var stageTxt;
  if(sn.phase==="calA")stageTxt=G(
    "عاير المكافئ المائي بنفسك: سجّل 100 g ماء بارد في المسعر وحرارته على الترمومتر.",
    "Calibrate the water equivalent yourself: record the 100 g of cold water in the calorimeter and its temperature on the thermometer.");
  else if(sn.phase==="calB")stageTxt=G(
    "سجّل حرارة الماء الدافئ في الكأس ثم اسكبه بلمسه في المسعر، فالسكب قبل التسجيل مرفوض باسمه.",
    "Record the warm water temperature in the beaker, then pour it by tapping it into the calorimeter, for pouring before recording is refused by name.");
  else if(sn.phase==="calMix")stageTxt=G(
    "قلّب الخليط ثلاث مرات بلمس المسعر وانتظر استقرار الترمومتر، ثم سجّل حرارة الخليط فيُحسب المكافئ المائي من أرقامك.",
    "Stir the mixture three times by tapping the calorimeter and wait for the thermometer to settle, then record the mixture temperature so the water equivalent is computed from your numbers.");
  else if(sn.phase==="setup")stageTxt=G(
    "المكافئ المائي "+sn.W+" g من معايرتك. سجّل إعداد الماء الدافئ الجديد: كتلته على الميزان وحرارته على الترمومتر.",
    "The water equivalent is "+sn.W+" g from your calibration. Record the fresh warm-water setup: its mass on the balance and its temperature on the thermometer.");
  else stageTxt=G(
    "أسقط مكعبات الجليد واحدًا فواحدًا بلمس الصينية، وقلّب ثلاث مرات بعد كل مكعب وانتظر الاتزان، ثم اقرأ الميزان والترمومتر وسجّل الحصة. حصصك المحسوبة "+sn.counted+" من 4.",
    "Drop the ice cubes one by one by tapping the tray, stir three times after each cube and wait for equilibrium, then read the balance and thermometer and record the portion. Your counted portions are "+sn.counted+" of 4.");
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej72?G(
    "آخر قياس رفضته "+gateName72(lastRej72.gate)+". "+gateRemedy72(lastRej72.gate),
    "Your last record was refused by "+gateName72(lastRej72.gate)+". "+gateRemedy72(lastRej72.gate))
    :G("لا قياس مرفوض أخيرًا. التسجيل قبل التقليب الكافي أو قبل الاستقرار أو قبل إسقاط مكعب مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Recording before enough stirring, before settling or before dropping a cube is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "حصص محسوبة "+sn.counted+" من 4، وانخفاض الحرارة الكلي "+(ex.gates.fall||0).toFixed(1)+" °C من 15، وإعدادات مكتملة "+sn.doneN+" من 3.",
    "Counted portions "+sn.counted+" of 4, total temperature fall "+(ex.gates.fall||0).toFixed(1)+" °C of 15, and setups complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل حصة بقراءة ميزانها وحرارة اتزانها وكتلة جليدها التراكمية وحرارة انصهارها وقيمة L منها، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every portion with its balance reading, equilibrium temperature, cumulative ice mass, melting heat and L value, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط حرارة الانصهار يعطي L يساوي "+Math.round(ex.slope)+" kJ/kg ومتوسط الحصص "+Math.round(ex.mean)+". افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of the melting heat line gives L of "+Math.round(ex.slope)+" kJ/kg and the portion mean is "+Math.round(ex.mean)+". Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط حرارة الانصهار التراكمية ضد كتلة الجليد مرسومة من حصصك، وخط الأصل يظهر مع النقاط الكافية وميله L. يفتح الاستخراج بأربع حصص محسوبة وانخفاض كلي 15 °C على الأقل.",
       "Open the graph and extraction panel: the cumulative melting heat points against ice mass are drawn from your portions, and the origin line appears with enough points, its slope L. The extraction opens with four counted portions and a total fall of at least 15 °C.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت L للإعداد قيد القياس ويقارنه بالمقبول 334 kJ/kg ونسبة خطئه، وإكمال أي إعداد واحد يكفي.",
    "The finish button in the graph and extraction panel fixes L for the setup in use and compares it with the accepted 334 kJ/kg and its percentage error, and completing any one setup is enough.")});
  return steps;
}
function activeId72(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej72)return "reject";
  return "stage";
}
function sig72(sn){
  return [sn.ix,sn.phase,sn.stirs,sn.pending?1:0,sn.rowsN,sn.counted,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq72].join("|");
}
function scheduleGuide72(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide72(false);});
}
function renderGuide72(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap72();if(!sn)return;
  var sg=sig72(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps72(sn),act=activeId72(sn),actIx=0;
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
  var rb=document.getElementById("fs72OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide72(dir){
  var sn=snap72();if(!sn)return;
  var steps=steps72(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide72(true);
}
function openGuide72(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide72(true);
}
function closeGuide72(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide72(true);
}
function toggleGuide72(){
  if(!gEls)return;
  if(gOpen)closeGuide72("rail");else openGuide72();
}
function openPanel72(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip72(centre,shell){
  var strip=document.createElement("div");strip.className="fs72g-strip";strip.id="fs72Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs72g-img";
  var main=document.createElement("div");main.className="fs72g-main";
  var head=document.createElement("div");head.className="fs72g-head";
  var title=document.createElement("b");title.className="fs72g-title";
  var count=document.createElement("span");count.className="fs72g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs72g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs72g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs72g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs72g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs72g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs72g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs72g-btn fs72g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs72g-scrim";
  scrim.addEventListener("click",function(){closeGuide72("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide72(-1);});
  next.addEventListener("click",function(){navGuide72(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide72(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel72();});
  close.addEventListener("click",function(){closeGuide72("button");});
}
function ensureGuide72(){
  var shell=document.querySelector("#expStage .fs72-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs72OrbiBtn");
  if(rb&&!rb.getAttribute("data-g72")){
    rb.setAttribute("data-g72","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide72();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs72-centre");
  if(centre&&!centre.querySelector("#fs72Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip72(centre,shell);
    renderGuide72(true);
  }
  var stEl=document.getElementById("lh3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide72();});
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
  if(!t||!t.closest||!t.closest("#lh3Rec"))return;
  var sn0=snap72();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap72();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej72){lastRej72=null;rejSeq72++;}
      }else if(last&&last.cause){
        lastRej72={gate:last.cause,t:Date.now()};
        rejSeq72++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej72){lastRej72=null;rejSeq72++;}
    }
    else if(!sn1.finished){
      lastRej72={gate:sn0.phase==="calB"?"pour":sn0.phase==="ice"&&!sn0.pending?"nocube":sn0.stirs<3&&(sn0.phase==="calMix"||sn0.phase==="ice")?"stir":"moving",t:Date.now()};
      rejSeq72++;
    }
    else if(lastRej72){lastRej72=null;rejSeq72++;}
    scheduleGuide72();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide72();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide72();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide72("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#lh3Rec"))scheduleGuide72();
});
try{ensureGuide72();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG72=applyLang;
    applyLang=function(l){
      var r=prevLangG72.apply(this,arguments);
      try{gSig="";ensureGuide72();renderGuide72(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
