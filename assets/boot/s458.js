
"use strict";
/* =====================================================================
   Exp 74 ONLY (Heat Batch 2): Orbi procedure guidance
   inside the Lee disc thermal conductivity workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 74 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej74=null,rejSeq74=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess74(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===74&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess74();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap74(){
  var s=sess74();if(!s)return null;
  var b=s.bench;
  if(typeof ld3Extract!=="function"||typeof ld3Smp!=="function"||typeof ld3State!=="function")return null;
  var sm=ld3Smp(b),ex=ld3Extract(sm.rows,sm),st=ld3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,phase:sm.phase,valve:sm.valve,
    dispT:st.dispT,steamT:st.steamT,atMark:st.atMark,moving:st.moving,
    dims:!!(sm.dims&&sm.dims.L!=null),steady:!!sm.steady,
    rowsN:sm.rows.length,counted:ex.gates.counted,
    progress:["dims1","dims2","heat","lift","reheat","cool"].indexOf(sm.phase)+ex.gates.counted,
    doneN:b.samples.filter(function(s2){return ld3Extract(s2.rows,s2).ok;}).length};
}
function gateName74(k){
  if(k==="valve")return G("بوابة الصمّام المغلق (لا بخار متدفق فلا حرارة استقرار تُقرأ)","the closed-valve gate (no steam flows, so there is no steady temperature to read)");
  if(k==="moving")return G("بوابة عدم الاستقرار (حرارة النحاس ما زالت تصعد فالقراءة أقل من الاستقرار الحقيقي)","the settling gate (the brass temperature is still climbing, so the reading is below the true steady temperature)");
  if(k==="earlylift")return G("بوابة الرفع المبكر (النحاس لم يتجاوز الاستقرار بالمقدار الكافي لبدء التبريد)","the early-lift gate (the brass has not exceeded the steady temperature by enough to start the cooling)");
  if(k==="mark")return G("بوابة العلامة (الصفوف تُسجَّل عند علامات 30 s المتجمدة فقط)","the mark gate (rows are recorded at the held 30 s marks only)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الخطوة)","the recording gate (the row was not accepted in this step)");
}
function gateRemedy74(k){
  if(k==="valve")return G("العلاج إجرائي: افتح صمّام البخار بلمس عجلته أو من القائمة الجانبية وانتظر الاستقرار ثم سجّل.","The remedy is procedural: open the steam valve by tapping its wheel or from the side menu, wait for settling, then record.");
  if(k==="moving")return G("العلاج إجرائي: انتظر استقرار ترمومتر النحاس ثم اقرأ حرارتي الاستقرار وسجّلهما.","The remedy is procedural: wait for the brass thermometer to settle, then read the two steady temperatures and record them.");
  if(k==="earlylift")return G("العلاج إجرائي: انتظر حتى تتجاوز حرارة النحاس الاستقرار بتسع درجات على الأقل ثم ارفع الصندوق.","The remedy is procedural: wait until the brass temperature exceeds the steady temperature by at least nine degrees, then lift the chest.");
  if(k==="mark")return G("العلاج إجرائي: انتظر علامة 30 s التالية حيث تتجمد الساعة والترمومتر، واقرأ وسجّل الصف.","The remedy is procedural: wait for the next 30 s mark, where the watch and thermometer freeze, then read and record the row.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}

function steps74(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الإعداد قيد القياس: إعداد قرص "+(sn.ix+1)+" من 3، ولكل إعداد أبعاده واستقراره وصفوفه محفوظة كما تركتها، وإكمال أي إعداد واحد يكفي. هدفك توصيلية الإبونيت K من ميل منحنى التبريد عند حرارة الاستقرار.",
    "The setup in use: disc setup "+(sn.ix+1)+" of 3, and every setup keeps its own preserved dimensions, steady state and rows exactly as you left them, and completing any one setup is enough. Your goal is the conductivity K of ebonite from the slope of the cooling curve at the steady temperature.")});
  var stageTxt;
  if(sn.phase==="dims1")stageTxt=G(
    "قِس كتلة قرص النحاس على الميزان القرصي وقطر القرصين على الفرجار الفيرنيري وسجّلهما.",
    "Measure the brass disc mass on the dial balance and the disc diameter on the vernier caliper and record them.");
  else if(sn.phase==="dims2")stageTxt=G(
    "قِس سُمك الإبونيت على الميكرومتر وحرارة الغرفة على ترمومترها وسجّلهما، ثم ركّب الجهاز وافتح صمّام البخار.",
    "Measure the ebonite thickness on the micrometer and the room temperature on its thermometer and record them, then assemble the apparatus and open the steam valve.");
  else if(sn.phase==="heat")stageTxt=G(
    "افتح صمّام البخار بلمس عجلته وانتظر استقرار حرارة النحاس عبر الإبونيت، ثم اقرأ حرارتي البخار والنحاس وسجّل حرارتي الاستقرار.",
    "Open the steam valve by tapping its wheel and wait for the brass temperature to settle through the ebonite, then read the steam and brass temperatures and record the two steady temperatures.");
  else if(sn.phase==="lift")stageTxt=G(
    "ارفع صندوق البخار وقرص الإبونيت بيدك بلمس الصندوق فيجلس على النحاس مباشرة ويسخّنه فوق الاستقرار.",
    "Lift the steam chest and ebonite disc by hand by tapping the chest so it sits directly on the brass and heats it above the steady temperature.");
  else if(sn.phase==="reheat")stageTxt=G(
    "حرارة النحاس تصعد فوق الاستقرار. انتظر تجاوزها الاستقرار بتسع درجات على الأقل ثم ارفع الصندوق لبدء التبريد وساعة الإيقاف.",
    "The brass temperature is climbing above the steady temperature. Wait for it to exceed the steady temperature by at least nine degrees, then lift the chest to start the cooling and the stopwatch.");
  else stageTxt=G(
    "النحاس يبرد وحده بمقياس زمن ×١٠ ويتجمد عند كل علامة 30 s: اقرأ ترمومتر النحاس وسجّل الصف. صفوفك "+sn.counted+" من 12.",
    "The brass cools alone at the x10 time scale and freezes at each 30 s mark: read the brass thermometer and record the row. Your rows are "+sn.counted+" of 12.");
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej74?G(
    "آخر قياس رفضته "+gateName74(lastRej74.gate)+". "+gateRemedy74(lastRej74.gate),
    "Your last record was refused by "+gateName74(lastRej74.gate)+". "+gateRemedy74(lastRej74.gate))
    :G("لا قياس مرفوض أخيرًا. التسجيل والصمّام مغلق أو النحاس يتحرك أو بعيدًا عن علامة 30 s مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Recording with the valve closed, the brass moving or away from a 30 s mark is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "صفوف تبريد "+sn.counted+" من 12، فوق الاستقرار "+(ex.gates.above||0)+" وتحتتها "+(ex.gates.below||0)+"، وإعدادات مكتملة "+sn.doneN+" من 3.",
    "Cooling rows "+sn.counted+" of 12, above the steady temperature "+(ex.gates.above||0)+" and below it "+(ex.gates.below||0)+", and setups complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل صف بزمن تبريده وحرارة نحاسه وحالته، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every row with its cooling time, brass temperature and status, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل منحنى التبريد عند الاستقرار يعطي K يساوي "+ex.K.toFixed(3)+" W/(m·K). افتح لوحة الرسم والاستخراج لترى المنحنى والمماس وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of the cooling curve at the steady temperature gives K of "+ex.K.toFixed(3)+" W/(m·K). Open the graph and extraction panel to see the curve, the tangent and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: منحنى التبريد مرسوم من صفوفك والمماس عند الاستقرار يظهر مع الصفوف الكافية. يفتح الاستخراج بأبعاد واستقرار مسجّلين واثني عشر صفًا بمدى 330 s يعبر الاستقرار.",
       "Open the graph and extraction panel: the cooling curve is drawn from your rows and the tangent at the steady temperature appears with enough rows. The extraction opens with recorded dimensions and steady state and twelve rows spanning 330 s crossing the steady temperature.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت K للإعداد قيد القياس ويقارنه بالمقبول 0.170 W/(m·K) ونسبة خطئه، وإكمال أي إعداد واحد يكفي.",
    "The finish button in the graph and extraction panel fixes K for the setup in use and compares it with the accepted 0.170 W/(m·K) and its percentage error, and completing any one setup is enough.")});
  return steps;
}
function activeId74(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej74)return "reject";
  return "stage";
}
function sig74(sn){
  return [sn.ix,sn.phase,sn.valve?1:0,sn.atMark?1:0,sn.rowsN,sn.counted,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq74].join("|");
}
function scheduleGuide74(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide74(false);});
}
function renderGuide74(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap74();if(!sn)return;
  var sg=sig74(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps74(sn),act=activeId74(sn),actIx=0;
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
  var rb=document.getElementById("fs74OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide74(dir){
  var sn=snap74();if(!sn)return;
  var steps=steps74(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide74(true);
}
function openGuide74(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide74(true);
}
function closeGuide74(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide74(true);
}
function toggleGuide74(){
  if(!gEls)return;
  if(gOpen)closeGuide74("rail");else openGuide74();
}
function openPanel74(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip74(centre,shell){
  var strip=document.createElement("div");strip.className="fs74g-strip";strip.id="fs74Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs74g-img";
  var main=document.createElement("div");main.className="fs74g-main";
  var head=document.createElement("div");head.className="fs74g-head";
  var title=document.createElement("b");title.className="fs74g-title";
  var count=document.createElement("span");count.className="fs74g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs74g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs74g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs74g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs74g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs74g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs74g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs74g-btn fs74g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs74g-scrim";
  scrim.addEventListener("click",function(){closeGuide74("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide74(-1);});
  next.addEventListener("click",function(){navGuide74(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide74(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel74();});
  close.addEventListener("click",function(){closeGuide74("button");});
}
function ensureGuide74(){
  var shell=document.querySelector("#expStage .fs74-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs74OrbiBtn");
  if(rb&&!rb.getAttribute("data-g74")){
    rb.setAttribute("data-g74","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide74();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs74-centre");
  if(centre&&!centre.querySelector("#fs74Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip74(centre,shell);
    renderGuide74(true);
  }
  var stEl=document.getElementById("ld3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide74();});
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
  if(!t||!t.closest||!t.closest("#ld3Rec"))return;
  var sn0=snap74();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap74();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej74){lastRej74=null;rejSeq74++;}
      }else if(last&&last.cause){
        lastRej74={gate:last.cause,t:Date.now()};
        rejSeq74++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej74){lastRej74=null;rejSeq74++;}
    }
    else if(!sn1.finished){
      lastRej74={gate:sn0.phase==="heat"?(sn0.valve?"moving":"valve"):sn0.phase==="reheat"?"earlylift":sn0.phase==="cool"?"mark":"moving",t:Date.now()};
      rejSeq74++;
    }
    else if(lastRej74){lastRej74=null;rejSeq74++;}
    scheduleGuide74();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide74();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide74();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide74("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#ld3Rec"))scheduleGuide74();
});
try{ensureGuide74();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG74=applyLang;
    applyLang=function(l){
      var r=prevLangG74.apply(this,arguments);
      try{gSig="";ensureGuide74();renderGuide74(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
