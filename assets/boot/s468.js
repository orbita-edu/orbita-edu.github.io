
"use strict";
/* =====================================================================
   Exp 91 ONLY (Heat Batch 2): Orbi procedure guidance
   inside the candle radiant power workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 91 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej91=null,rejSeq91=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess91(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===91&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess91();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap91(){
  var s=sess91();if(!s)return null;
  var b=s.bench;
  if(typeof cnd3Extract!=="function"||typeof cnd3Smp!=="function"||typeof cnd3State!=="function")return null;
  var sm=cnd3Smp(b),ex=cnd3Extract(sm.rows,sm),st=cnd3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,d:sm.d,lit:sm.lit,running:sm.running,
    dispT:st.dispT,readings:sm.readings.length,
    rowsN:sm.rows.length,counted:ex.gates.counted,distinct:ex.gates.distinct,
    progress:ex.gates.counted+(sm.running?0.5:0),
    doneN:b.samples.filter(function(s2){return cnd3Extract(s2.rows,s2).ok;}).length};
}
function gateName91(k){
  if(k==="unlit")return G("بوابة الشمعة المطفأة (لا إشعاع يسخّن القرص فلا منحنى حرارة يُقاس)","the unlit-candle gate (no radiation heats the disc, so there is no temperature curve to measure)");
  if(k==="moved")return G("بوابة تحريك الحامل (تغيّرت الشدة وسط الجولة فاستُبعدت)","the moved-stand gate (the intensity changed mid-run, so the run was excluded)");
  if(k==="few")return G("بوابة قلة القراءات (أقل من أربع قراءات فلا ميل موثوق)","the few-readings gate (fewer than four readings, so no reliable slope)");
  if(k==="early")return G("بوابة البداية غير المستقرة (كل القراءات في أول عشر ثوانٍ والقرص يستقر)","the unsettled-start gate (all readings inside the first ten seconds while the disc settles)");
  if(k==="span")return G("بوابة مدى الجولة (القراءات بمدى أقل من ستين ثانية تجربة)","the run-span gate (the readings span less than sixty experiment seconds)");
  return G("بوابة التسجيل (الجولة لم تُقبل في هذه الحالة)","the recording gate (the run was not accepted in this state)");
}
function gateRemedy91(k){
  if(k==="unlit")return G("العلاج إجرائي: اشعل الشمعة بلمسها أو من القائمة الجانبية ثم ابدأ الجولة بساعة الإيقاف.","The remedy is procedural: light the candle by tapping it or from the side menu, then start the run with the stopwatch.");
  if(k==="moved")return G("العلاج إجرائي: أبقِ الحامل ثابتًا طوال الجولة وحرّكه بين الجولات فقط.","The remedy is procedural: keep the stand fixed throughout a run and move it only between runs.");
  if(k==="few")return G("العلاج إجرائي: سجّل أربع قراءات حرارة على الأقل على فترات متباعدة قبل إنهاء الجولة.","The remedy is procedural: record at least four temperature readings at spaced intervals before finishing the run.");
  if(k==="early")return G("العلاج إجرائي: وزّع القراءات عبر الجولة كلها لا في ثوانيها الأولى حيث القرص يستقر.","The remedy is procedural: spread the readings across the whole run, not in its first seconds while the disc settles.");
  if(k==="span")return G("العلاج إجرائي: واصل الجولة حتى تتجاوز قراءاتك ستين ثانية تجربة ثم أنهِها.","The remedy is procedural: continue the run until your readings pass sixty experiment seconds, then finish it.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}

function steps91(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الشمعة قيد القياس: شمعة "+(sn.ix+1)+" من 3، قدرتها مخفية حتى الاستخراج، ولكل شمعة جولاتها وصفوفها محفوظة كما تركتها، وإكمال أي شمعة واحدة يكفي. هدفك القدرة الإشعاعية الكلية من ميل رسم القدرة الممتصة ضد مقلوب مربع المسافة.",
    "The candle in use: candle "+(sn.ix+1)+" of 3, its power hidden until the extraction, and every candle keeps its own preserved runs and rows exactly as you left them, and completing any one candle is enough. Your goal is the total radiant power from the slope of absorbed power against inverse square distance.")});
  var stageTxt;
  if(sn.running)stageTxt=G(
    "الجولة تجري عند مسافة "+sn.d.toFixed(1)+" cm وحرارة القرص "+sn.dispT.toFixed(2)+" °C بمقياس زمن ×١٠. سجّل قراءات الحرارة على فترات متباعدة حتى ستين ثانية تجربة بأربع قراءات على الأقل، ثم أنهِ الجولة. قراءاتك "+sn.readings+".",
    "The run is going at a distance of "+sn.d.toFixed(1)+" cm and the disc temperature is "+sn.dispT.toFixed(2)+" °C at the x10 time scale. Record temperature readings at spaced intervals to sixty experiment seconds with at least four readings, then finish the run. Your readings are "+sn.readings+".");
  else if(!sn.lit)stageTxt=G(
    "اسحب الحامل على المسطرة لاختيار مسافة الجولة، ثم اشعل الشمعة بلمسها وابدأ الجولة بساعة الإيقاف.",
    "Drag the stand along the ruler to choose the run distance, then light the candle by tapping it and start the run with the stopwatch.");
  else stageTxt=G(
    "الشمعة مشتعلة والحامل عند "+sn.d.toFixed(1)+" cm. ابدأ الجولة بساعة الإيقاف وسجّل قراءات حرارة القرص على فترات متباعدة.",
    "The candle is lit and the stand is at "+sn.d.toFixed(1)+" cm. Start the run with the stopwatch and record disc temperature readings at spaced intervals.");
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej91?G(
    "آخر جولة رفضتها "+gateName91(lastRej91.gate)+". "+gateRemedy91(lastRej91.gate),
    "Your last run was refused by "+gateName91(lastRej91.gate)+". "+gateRemedy91(lastRej91.gate))
    :G("لا جولة مرفوضة أخيرًا. الجولات المستبعدة تظهر في الجدول وسببها بجانبها باسمه، وبدء جولة والشمعة مطفأة مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused run. Excluded runs appear in the table with their cause beside them by name, and starting a run with the candle unlit is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "جولات محسوبة "+sn.counted+" عند "+sn.distinct+" مسافات مختلفة من 4، وشموع مكتملة "+sn.doneN+" من 3.",
    "Counted runs "+sn.counted+" at "+sn.distinct+" different distances of 4, and candles complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل جولة بمسافتها وقراءاتها وميلها وقدرتها الممتصة وحالتها، محسوبة أو مستبعدة وسببها بجانبها باسمه، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every run with its distance, readings, slope, absorbed power and status, counted or excluded with its cause beside it by name, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط القدرة الممتصة يعطي القدرة الإشعاعية "+ex.Prad.toFixed(1)+" W. افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of the absorbed power line gives the radiant power "+ex.Prad.toFixed(1)+" W. Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط القدرة الممتصة ضد مقلوب مربع المسافة مرسومة من جولاتك، وخط الأصل يظهر مع النقاط الكافية. يفتح الاستخراج بأربع جولات محسوبة عند أربع مسافات مختلفة.",
       "Open the graph and extraction panel: the absorbed power points against inverse square distance are drawn from your runs, and the origin line appears with enough points. The extraction opens with four counted runs at four different distances.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت قدرة الشمعة قيد القياس ويقارنها بقدرتها الحقيقية ونسبة خطئه، وإكمال أي شمعة واحدة يكفي.",
    "The finish button in the graph and extraction panel fixes the power of the candle in use and compares it with its true power and percentage error, and completing any one candle is enough.")});
  return steps;
}
function activeId91(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej91)return "reject";
  return "stage";
}
function sig91(sn){
  return [sn.ix,sn.d,sn.lit?1:0,sn.running?1:0,sn.readings,sn.rowsN,
    sn.counted,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq91].join("|");
}
function scheduleGuide91(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide91(false);});
}
function renderGuide91(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap91();if(!sn)return;
  var sg=sig91(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps91(sn),act=activeId91(sn),actIx=0;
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
  var rb=document.getElementById("fs91OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide91(dir){
  var sn=snap91();if(!sn)return;
  var steps=steps91(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide91(true);
}
function openGuide91(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide91(true);
}
function closeGuide91(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide91(true);
}
function toggleGuide91(){
  if(!gEls)return;
  if(gOpen)closeGuide91("rail");else openGuide91();
}
function openPanel91(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip91(centre,shell){
  var strip=document.createElement("div");strip.className="fs91g-strip";strip.id="fs91Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs91g-img";
  var main=document.createElement("div");main.className="fs91g-main";
  var head=document.createElement("div");head.className="fs91g-head";
  var title=document.createElement("b");title.className="fs91g-title";
  var count=document.createElement("span");count.className="fs91g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs91g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs91g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs91g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs91g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs91g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs91g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs91g-btn fs91g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs91g-scrim";
  scrim.addEventListener("click",function(){closeGuide91("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide91(-1);});
  next.addEventListener("click",function(){navGuide91(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide91(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel91();});
  close.addEventListener("click",function(){closeGuide91("button");});
}
function ensureGuide91(){
  var shell=document.querySelector("#expStage .fs91-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs91OrbiBtn");
  if(rb&&!rb.getAttribute("data-g91")){
    rb.setAttribute("data-g91","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide91();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs91-centre");
  if(centre&&!centre.querySelector("#fs91Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip91(centre,shell);
    renderGuide91(true);
  }
  var stEl=document.getElementById("cnd3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide91();});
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
  if(!t||!t.closest||!t.closest("#cnd3Rec"))return;
  var sn0=snap91();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap91();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej91){lastRej91=null;rejSeq91++;}
      }else if(last&&last.cause){
        lastRej91={gate:last.cause,t:Date.now()};
        rejSeq91++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej91){lastRej91=null;rejSeq91++;}
    }
    else if(!sn1.finished){
      lastRej91={gate:!sn0.lit?"unlit":"span",t:Date.now()};
      rejSeq91++;
    }
    else if(lastRej91){lastRej91=null;rejSeq91++;}
    scheduleGuide91();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide91();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide91();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide91("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#cnd3Rec"))scheduleGuide91();
});
try{ensureGuide91();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG91=applyLang;
    applyLang=function(l){
      var r=prevLangG91.apply(this,arguments);
      try{gSig="";ensureGuide91();renderGuide91(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
