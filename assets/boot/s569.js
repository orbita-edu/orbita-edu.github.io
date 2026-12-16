
"use strict";
/* =====================================================================
   Exp 81 ONLY (Magnetism Batch 2): Orbi procedure guidance
   inside the Exp 81 magnetism workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 81 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej81=null,rejSeq81=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess81(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===81&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess81();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap81(){
  var s=sess81();if(!s)return null;
  var b=s.bench;
  if(typeof sm3Extract!=="function"||typeof sm3Smp!=="function"||typeof sm3State!=="function")return null;
  var sm=sm3Smp(b),ex=sm3Extract(sm.rows,sm),st=sm3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    power:st.power,tilt:st.tilt,I:st.I,x:st.x,B:st.B,settled:st.settled,
    nextX:st.nextX,
    rowsN:sm.rows.length,counted:ex.gates.distinct,
    progress:ex.gates.distinct,
    lastRow:sm.rows.length?sm.rows[sm.rows.length-1]:null,
    doneN:b.samples.filter(function(s2){return sm3Extract(s2.rows,s2).ok;}).length};
}
function gateName81(k){
  if(k==="repeat")return G("بوابة تكرار الموضع والتيار (محسوبان من قبل، فلا يضيفان نقطة جديدة للرسم)","the repeated position-and-current gate (already counted, so it adds no new point to the graph)");
  if(k==="tilted")return G("بوابة ميل مجس هول (المجس يقيس مركبة المجال على اتجاهه فقط)","the Hall-probe tilt gate (the probe measures only the field component along itself)");
  if(k==="unsettled")return G("بوابة التيار غير المستقر (التيار ما زال يصعد بعد تغييره فالقراءة لا تناسب التيار المعلن)","the unsettled-current gate (the current is still ramping after its change, so the reading does not match the stated current)");
  if(k==="off")return G("بوابة المصدر المطفأ (لا مجال في الملف اللولبي فلا قراءة تُسجَّل)","the supply-off gate (no field in the solenoid, so no reading to record)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الحالة)","the recording gate (the row was not accepted in this state)");
}
function gateRemedy81(k){
  if(k==="repeat")return G("العلاج إجرائي: هذا الموضع بهذا التيار محسوب من قبل. اسحب عربة المجس إلى موضع آخر متباعد على مسطرة المحور، فالنقاط المتباعدة هي ما يرسم الخريطة ويحدد ميل الخط.","The remedy is procedural: this position at this current is already counted. Drag the probe carriage to another well-spread position on the axis ruler, for well-spread points are what draw the map and fix the slope of the line.");
  if(k==="tilted")return G("العلاج إجرائي: أعد ميل مجس هول إلى صفر من مقبضه أو القائمة الجانبية، ثم اقرأ وسجّل.","The remedy is procedural: return the Hall-probe tilt to zero with its knob or from the side menu, then read and record.");
  if(k==="unsettled")return G("العلاج إجرائي: انتظر انطفاء مصباح الاستقرار بعد تغيير التيار، ثم اقرأ مقياس المجس وسجّل.","The remedy is procedural: wait for the settling lamp to go out after changing the current, then read the probe meter and record.");
  if(k==="off")return G("العلاج إجرائي: شغّل المصدر بمفتاحه أو من القائمة الجانبية، وانتظر الاستقرار، ثم اقرأ وسجّل.","The remedy is procedural: switch the supply on with its rocker or from the side menu, wait for settling, then read and record.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}
function steps81(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الملف اللولبي قيد القياس: "+["أ · n = 800 /m","ب · n = 1000 /m","ج · n = 1200 /m"][sn.ix]+" من 3 ملفات، ولكل ملف صفوفه واستخراجه محفوظة كما تركتها، وإكمال أي ملف واحد يكفي. هدفك μ₀n من ميل رسم B/I ضد f(x) ونسبة وجه الطرف إلى المركز من صفوفك.",
    "The solenoid in use: "+["A · n = 800 /m","B · n = 1000 /m","C · n = 1200 /m"][sn.ix]+" of 3 solenoids, and every solenoid keeps its own preserved rows and extraction exactly as you left them, and completing any one solenoid is enough. Your goal is mu0 n from the slope of B/I against f(x) and the end-face to centre ratio from your rows.")});
  var stageTxt;
  if(!sn.power)stageTxt=G(
    "المصدر مطفأ فلا مجال في الملف اللولبي ومقياس المجس على الصفر. شغّل المصدر بمفتاحه أو من القائمة الجانبية، وانتظر الاستقرار، ثم اسحب العربة واقرأ وسجّل.",
    "The supply is off, so there is no field in the solenoid and the probe meter reads zero. Switch the supply on with its rocker or from the side menu, wait for settling, then drag the carriage, read and record.");
  else if(sn.tilt)stageTxt=G(
    "مجس هول مائل "+sn.tilt+"° فيقيس مركبة المجال على اتجاهه فقط وقراءته "+sn.B.toFixed(2)+" mT أقصر من الحقيقة. أعد الميل إلى صفر، ثم اقرأ وسجّل.",
    "The Hall probe is tilted "+sn.tilt+"°, so it measures only the field component along itself and its reading "+sn.B.toFixed(2)+" mT is shorter than the truth. Return the tilt to zero, then read and record.");
  else if(!sn.settled)stageTxt=G(
    "التيار ما زال يستقر بعد تغييره ومصباح الاستقرار مضاء، فقراءة المجس "+sn.B.toFixed(2)+" mT لا تناسب التيار المعلن بعد. انتظر انطفاء المصباح ثم اقرأ وسجّل.",
    "The current is still settling after its change and the settling lamp is lit, so the probe reading "+sn.B.toFixed(2)+" mT does not yet match the stated current. Wait for the lamp to go out, then read and record.");
  else stageTxt=G(
    "المجس عند x = "+sn.x+" cm من المركز والتيار "+sn.I.toFixed(1)+" A والمجال "+sn.B.toFixed(2)+" mT. اقرأ الموضع على مسطرة المحور والمجال على مقياس المجس وسجّل الصف."+(sn.counted<8?" الموضع المقترح التالي "+sn.nextX+" cm.":" المواضع المقترحة كلها محسوبة."),
    "The probe stands at x = "+sn.x+" cm from the centre with current "+sn.I.toFixed(1)+" A and field "+sn.B.toFixed(2)+" mT. Read the position on the axis ruler and the field on the probe meter and record the row."+(sn.counted<8?" The next suggested position is "+sn.nextX+" cm.":" All the suggested positions are counted."));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej81?G(
    "آخر قياس رفضته "+gateName81(lastRej81.gate)+". "+gateRemedy81(lastRej81.gate),
    "Your last record was refused by "+gateName81(lastRej81.gate)+". "+gateRemedy81(lastRej81.gate))
    :G("لا قياس مرفوض أخيرًا. الصفوف المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والمصدر مطفأ مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording with the supply off is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "مواضع محسوبة "+sn.counted+" من 8، وملفات مكتملة "+sn.doneN+" من 3.",
    "Counted positions "+sn.counted+" of 8, and solenoids complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل صف بموضعه وتياره ومجاله وعامله المحوري وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every row with its position, current, field, axial factor and status, counted or excluded with its cause beside it by name, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط B/I يعطي μ₀n يساوي "+ex.slope.toFixed(4)+" mT/A ونسبة وجه الطرف إلى المركز من صفوفك "+(ex.ratio==null?"-":ex.ratio.toFixed(3))+". افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of the B/I line gives mu0 n of "+ex.slope.toFixed(4)+" mT/A and the end-face to centre ratio from your rows is "+(ex.ratio==null?"-":ex.ratio.toFixed(3))+". Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط B/I ضد f(x) مرسومة من صفوفك، وخط الأصل يظهر مع النقاط الكافية. يفتح الاستخراج بثمانية مواضع محسوبة بمدى 55 cm بينها المركز ووجهَا الطرفين وموضع خارج الملف.",
       "Open the graph and extraction panel: the B/I points against f(x) are drawn from your rows, and the origin line appears with enough points. The extraction opens with eight counted positions spanning 55 cm among them the centre, both end faces and a position outside the solenoid.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت μ₀n للملف قيد القياس ويقارنه بالمعلن ونسبة خطئه، وإكمال أي ملف واحد يكفي.",
    "The finish button in the graph and extraction panel fixes mu0 n for the solenoid in use and compares it with the stated value and its percentage error, and completing any one solenoid is enough.")});
  return steps;
}
function activeId81(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej81)return "reject";
  return "stage";
}
function sig81(sn){
  return [sn.ix,sn.power?1:0,sn.tilt,sn.I,sn.x,sn.settled?1:0,sn.rowsN,sn.counted,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq81].join("|");
}
function scheduleGuide81(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide81(false);});
}
function renderGuide81(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap81();if(!sn)return;
  var sg=sig81(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps81(sn),act=activeId81(sn),actIx=0;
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
  var rb=document.getElementById("fs81OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide81(dir){
  var sn=snap81();if(!sn)return;
  var steps=steps81(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide81(true);
}
function openGuide81(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide81(true);
}
function closeGuide81(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide81(true);
}
function toggleGuide81(){
  if(!gEls)return;
  if(gOpen)closeGuide81("rail");else openGuide81();
}
function openPanel81(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip81(centre,shell){
  var strip=document.createElement("div");strip.className="fs81g-strip";strip.id="fs81Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs81g-img";
  var main=document.createElement("div");main.className="fs81g-main";
  var head=document.createElement("div");head.className="fs81g-head";
  var title=document.createElement("b");title.className="fs81g-title";
  var count=document.createElement("span");count.className="fs81g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs81g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs81g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs81g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs81g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs81g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs81g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs81g-btn fs81g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs81g-scrim";
  scrim.addEventListener("click",function(){closeGuide81("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide81(-1);});
  next.addEventListener("click",function(){navGuide81(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide81(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel81();});
  close.addEventListener("click",function(){closeGuide81("button");});
}
function ensureGuide81(){
  var shell=document.querySelector("#expStage .fs81-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs81OrbiBtn");
  if(rb&&!rb.getAttribute("data-g81")){
    rb.setAttribute("data-g81","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide81();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs81-centre");
  if(centre&&!centre.querySelector("#fs81Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip81(centre,shell);
    renderGuide81(true);
  }
  var stEl=document.getElementById("sm3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide81();});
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
  if(!t||!t.closest||!t.closest("#sm3Rec"))return;
  var sn0=snap81();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap81();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.lastRow;
      if(last&&last.counted){
        if(lastRej81){lastRej81=null;rejSeq81++;}
      }else if(last&&last.cause){
        lastRej81={gate:last.cause,t:Date.now()};
        rejSeq81++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej81){lastRej81=null;rejSeq81++;}
    }
    else if(!sn1.finished){
      lastRej81={gate:!sn0.power?"off":"repeat",t:Date.now()};
      rejSeq81++;
    }
    else if(lastRej81){lastRej81=null;rejSeq81++;}
    scheduleGuide81();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide81();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide81();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide81("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#sm3Rec"))scheduleGuide81();
});
try{ensureGuide81();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG81=applyLang;
    applyLang=function(l){
      var r=prevLangG81.apply(this,arguments);
      try{gSig="";ensureGuide81();renderGuide81(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
