
"use strict";
/* =====================================================================
   Exp 4 ONLY (Heat Batch 1): Orbi procedure guidance
   inside the Searle apparatus workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 4 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej4=null,rejSeq4=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess4(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===4&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess4();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap4(){
  var s=sess4();if(!s)return null;
  var b=s.bench;
  if(typeof sea3Extract!=="function"||typeof sea3Smp!=="function"||typeof sea3State!=="function")return null;
  var sm=sea3Smp(b),ex=sea3Extract(sm.rows,sm),st=sea3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    steam:!!b.steam,on:!!b.steam,station:sm.station,
    vol:b.vol||0,collecting:!!b.collecting,watchRun:!!b.watchRun,watchT:b.watchT||0,
    nextStation:st.nextStation,
    rowsN:sm.rows.length,counted:ex.gates.distinct,
    hasLow:ex.gates.hasLow,hasHigh:ex.gates.hasHigh,
    doneN:b.samples.filter(function(s2){return sea3Extract(s2.rows,s2).ok;}).length};
}
function gateName4(k){
  if(k==="repeat")return G("بوابة تكرار المحطة (المحطة محسوبة من قبل، فلا تضيف نقطة جديدة للرسم)","the repeated-station gate (the station is already counted, so it adds no new point to the graph)");
  if(k==="collecting")return G("بوابة الجمع الجاري (صنبور الجمع مفتوح والماء ما زال يملأ الأسطوانة)","the collecting gate (the collecting tap is open and water is still filling the cylinder)");
  if(k==="watch")return G("بوابة ساعة الإيقاف (الساعة تعمل، فلا قيمة واقفة للزمن تُختم)","the stopwatch gate (the watch is running, so there is no standing time value to stamp)");
  if(k==="lowvol")return G("بوابة حجم الجمع (الحجم المجمع أقل من ٥٠ مل، فخطأ قراءة الحجم كبير)","the collection-volume gate (the collected volume is under 50 mL, so the volume reading error is large)");
  if(k==="full")return G("بوابة امتلاء الجدول (جدول هذا القضيب ممتلئ)","the full-table gate (the table of this bar is full)");
  return G("بوابة البخار (صمام البخار مغلق، فلا حالة مستقرة تُقاس)","the steam gate (the steam valve is closed, so there is no steady state to measure)");
}
function gateRemedy4(k){
  if(k==="repeat")return G("العلاج إجرائي: هذه المحطة محسوبة من قبل. انتقل إلى محطة بخار أخرى بسحب عجلة الصمام أو من القائمة الجانبية، فالنقاط المتباعدة هي ما يحدد ميل الخط.","The remedy is procedural: this station is already counted. Move to another steam station by dragging the valve wheel or from the side menu, for well-spread points are what fix the slope of the line.");
  if(k==="collecting")return G("العلاج إجرائي: أغلق صنبور الجمع بلمس عجلته وأوقف ساعة الإيقاف، ثم سجّل بالحجم والزمن الواقفين.","The remedy is procedural: close the collecting tap by tapping its wheel and stop the stopwatch, then record with the standing volume and time.");
  if(k==="watch")return G("العلاج إجرائي: أوقف ساعة الإيقاف بلمس زرها المرسوم، فالزمن الواقف وحده هو ما يدخل حساب معدل التدفق، ثم سجّل.","The remedy is procedural: stop the stopwatch by tapping its drawn button, for the standing time alone enters the flow-rate calculation, then record.");
  if(k==="lowvol")return G("العلاج إجرائي: اجمع ٥٠ مل على الأقل قبل التسجيل، فالحجم الأكبر يجعل خطأ قراءة الأسطوانة نسبة أصغر من القياس.","The remedy is procedural: collect at least 50 mL before recording, for a larger volume makes the cylinder reading error a smaller fraction of the measurement.");
  if(k==="full")return G("العلاج إجرائي: احذف قياسًا من الجدول أو بدّل القضيب من قائمة العينات في الدوك.","The remedy is procedural: delete a row from the table or switch bars from the dock sample popover.");
  return G("العلاج إجرائي: افتح صمام البخار من مفاتيح المنصة في القائمة الجانبية وانتظر استقرار ترمومتري القضيب، ثم اجمع وسجّل.","The remedy is procedural: open the steam valve at the bench switches in the side menu and let the bar thermometers settle, then collect and record.");
}
function steps4(sn){
  var ex=sn.ex;
  var names=LAB_SEA3.SAMPLES.map(function(d){return (typeof LANG!=="undefined"&&LANG==="en")?d.nameEn:d.nameAr;});
  var steps=[];
  steps.push({id:"overview",txt:G(
    "القضيب قيد القياس: "+names[sn.ix]+"، القضيب "+(sn.ix+1)+" من 4، ولكل قضيب قياساته ومحطته واستخراجه محفوظة كما تركتها، ومعامل توصيله الحقيقي مخفي حتى الاستخراج، وإكمال أي قضيب واحد يكفي. هدفك k من ميل رسم Q مقابل فرق الحرارة على القضيب.",
    "The bar in use: "+names[sn.ix]+", bar "+(sn.ix+1)+" of 4, and every bar keeps its own preserved rows, station and extraction exactly as you left them, its true conductivity hidden until the extraction, and completing any one bar is enough. Your goal is k from the slope of Q against the temperature difference along the bar.")});
  var stageTxt;
  if(!sn.steam)stageTxt=G(
    "افتح صمام البخار بلمس عجلته أو من مفاتيح المنصة في القائمة الجانبية حتى يستقر ترمومترا القضيب، فبلا بخار لا حالة مستقرة والتسجيل مرفوض ويُسمّى سببه.",
    "Open the steam valve by tapping its wheel or at the bench switches in the side menu until the bar thermometers settle, for with no steam there is no steady state and recording is refused with its cause named.");
  else if(sn.collecting)stageTxt=G(
    "الجمع جارٍ الآن والحجم "+Math.round(sn.vol)+" مل. اجمع ٥٠ مل على الأقل ثم أغلق صنبور الجمع وأوقف ساعة الإيقاف في اللحظة نفسها، وبعدها سجّل.",
    "Collecting is running and the volume stands at "+Math.round(sn.vol)+" mL. Collect at least 50 mL, then close the collecting tap and stop the stopwatch at the same moment, and record after that.");
  else if(sn.watchRun)stageTxt=G(
    "ساعة الإيقاف تعمل. أوقفها بلمس زرها المرسوم، فالزمن الواقف وحده يدخل حساب معدل تدفق الماء، ثم سجّل.",
    "The stopwatch is running. Stop it by tapping its drawn button, for the standing time alone enters the water flow-rate calculation, then record.");
  else if(sn.vol<50)stageTxt=G(
    "أنت عند محطة البخار "+(sn.station+1)+" من 6. افتح صنبور الجمع وشغّل ساعة الإيقاف في اللحظة نفسها واجمع ٥٠ مل على الأقل، ثم أغلق وأوقف وسجّل."+(sn.counted<5?" المحطة المقترحة التالية "+(sn.nextStation+1)+".":""),
    "You stand at steam station "+(sn.station+1)+" of 6. Open the collecting tap and start the stopwatch at the same moment and collect at least 50 mL, then close, stop and record."+(sn.counted<5?" The next suggested station is "+(sn.nextStation+1)+".":""));
  else stageTxt=G(
    "الحجم المجمع "+Math.round(sn.vol)+" مل والزمن واقف. سجّل الصف الآن بقراءات الأدوات الواقفة كما هي، ثم انتقل إلى محطة أخرى."+(sn.counted<5?" المحطة المقترحة التالية "+(sn.nextStation+1)+".":" المحطات الست كلها محسوبة."),
    "The collected volume is "+Math.round(sn.vol)+" mL and the time stands. Record the row now with the standing instrument readings exactly as they are, then move to another station."+(sn.counted<5?" The next suggested station is "+(sn.nextStation+1)+".":" All six stations are counted."));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej4?G(
    "آخر قياس رفضته "+gateName4(lastRej4.gate)+". "+gateRemedy4(lastRej4.gate),
    "Your last record was refused by "+gateName4(lastRej4.gate)+". "+gateRemedy4(lastRej4.gate))
    :G("لا قياس مرفوض أخيرًا. القياسات المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والبخار مغلق أو أثناء الجمع أو والساعة تعمل أو بحجم أقل من ٥٠ مل مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording with the steam off, while collecting, with the watch running, or under 50 mL is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "محطات محسوبة "+sn.counted+" من 5، والمحطة الدنيا "+(sn.hasLow?"محسوبة":"غير محسوبة")+" والعليا "+(sn.hasHigh?"محسوبة":"غير محسوبة")+"، وقضبان مكتملة "+sn.doneN+" من 4.",
    "Counted stations "+sn.counted+" of 5, the lowest station "+(sn.hasLow?"counted":"not counted")+" and the highest "+(sn.hasHigh?"counted":"not counted")+", and bars complete "+sn.doneN+" of 4.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل قياس بمحطته وحرارتي القضيب وارتفاع حرارة الماء وحجمه وزمنه ومعدل حرارته وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله. وقياس لا تريده احذفه بزر الحذف بجانبه.",
    "Open the table with one tap from the tools rail: every row with its station, bar temperatures, water rise, volume, time, heat rate and status, counted or excluded with its cause beside it by name, a second tap closing it. A row you do not want is deleted with the delete button beside it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط Q مقابل فرق الحرارة "+ex.slope.toFixed(4)+" W/K ومعامل التوصيل k يساوي "+ex.kVal.toFixed(1)+" W/(m K). افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of Q against the temperature difference is "+ex.slope.toFixed(4)+" W/K and the conductivity k is "+ex.kVal.toFixed(1)+" W/(m K). Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط Q مقابل فرق الحرارة على القضيب مرسومة من قياساتك، وخط أفضل مطابقة من الأصل يظهر مع النقاط الكافية وميله kA/L. يفتح الاستخراج بخمس محطات محسوبة تشمل الطرفيتين.",
       "Open the graph and extraction panel: the points of Q against the bar temperature difference are drawn from your rows, and the best-fit line through the origin appears with enough points, its slope kA/L. The extraction opens with five counted stations including both extremes.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت معامل توصيل القضيب قيد القياس ويقارنه بالحقيقي المخفي ونسبة خطئه، وإكمال أي قضيب واحد يكفي، ولك أن تكمل الباقي من قائمة العينات في الدوك.",
    "The finish button in the graph and extraction panel fixes the conductivity of the bar in use and compares it with the hidden true value and its percentage error, and completing any one bar is enough, with the rest open to you from the dock sample popover.")});
  return steps;
}
function activeId4(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej4)return "reject";
  return "stage";
}
function sig4(sn){
  return [sn.ix,sn.steam?1:0,sn.station,sn.collecting?1:0,sn.watchRun?1:0,
    Math.round(sn.vol),sn.rowsN,sn.counted,sn.hasLow?1:0,sn.hasHigh?1:0,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq4].join("|");
}
function scheduleGuide4(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide4(false);});
}
function renderGuide4(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap4();if(!sn)return;
  var sg=sig4(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps4(sn),act=activeId4(sn),actIx=0;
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
  var rb=document.getElementById("fs4OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide4(dir){
  var sn=snap4();if(!sn)return;
  var steps=steps4(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide4(true);
}
function openGuide4(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide4(true);
}
function closeGuide4(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide4(true);
}
function toggleGuide4(){
  if(!gEls)return;
  if(gOpen)closeGuide4("rail");else openGuide4();
}
function openPanel4(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:40,button:0}));}catch(e){}
  });
}
function buildStrip4(centre,shell){
  var strip=document.createElement("div");strip.className="fs4g-strip";strip.id="fs4Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs4g-img";
  var main=document.createElement("div");main.className="fs4g-main";
  var head=document.createElement("div");head.className="fs4g-head";
  var title=document.createElement("b");title.className="fs4g-title";
  var count=document.createElement("span");count.className="fs4g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs4g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs4g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs4g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs4g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs4g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs4g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs4g-btn fs4g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs4g-scrim";
  scrim.addEventListener("click",function(){closeGuide4("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide4(-1);});
  next.addEventListener("click",function(){navGuide4(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide4(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel4();});
  close.addEventListener("click",function(){closeGuide4("button");});
}
function ensureGuide4(){
  var shell=document.querySelector("#expStage .fs4-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs4OrbiBtn");
  if(rb&&!rb.getAttribute("data-g4")){
    rb.setAttribute("data-g4","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide4();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs4-centre");
  if(centre&&!centre.querySelector("#fs4Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip4(centre,shell);
    renderGuide4(true);
  }
  var stEl=document.getElementById("sea3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide4();});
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
  if(!t||!t.closest||!t.closest("#sea3Rec"))return;
  var sn0=snap4();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap4();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej4){lastRej4=null;rejSeq4++;}
      }else if(last&&last.cause){
        lastRej4={gate:last.cause,t:Date.now()};
        rejSeq4++;
      }
    }
    else if(!sn1.finished){
      lastRej4={gate:!sn0.steam?"nosteam":sn0.collecting?"collecting":sn0.watchRun?"watch":sn0.vol<50?"lowvol":"full",t:Date.now()};
      rejSeq4++;
    }
    else if(lastRej4){lastRej4=null;rejSeq4++;}
    scheduleGuide4();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide4();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide4();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide4("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#sea3Rec"))scheduleGuide4();
});
try{ensureGuide4();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG4=applyLang;
    applyLang=function(l){
      var r=prevLangG4.apply(this,arguments);
      try{gSig="";ensureGuide4();renderGuide4(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
