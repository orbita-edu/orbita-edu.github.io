
"use strict";
/* =====================================================================
   Exp 10 ONLY (Heat Batch 1): Orbi procedure guidance
   inside the Boyle law workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 10 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej10=null,rejSeq10=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess10(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===10&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess10();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap10(){
  var s=sess10();if(!s)return null;
  var b=s.bench;
  if(typeof boy3Extract!=="function"||typeof boy3Smp!=="function"||typeof boy3State!=="function")return null;
  var sm=boy3Smp(b),ex=boy3Extract(sm.rows,sm),st=boy3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    tapOpen:!!b.tapOpen,on:!b.tapOpen,V:b.V,P:st.P,nextV:st.nextV,
    rowsN:sm.rows.length,counted:ex.gates.distinct,
    hasLow:ex.gates.hasLow,hasHigh:ex.gates.hasHigh,
    doneN:b.samples.filter(function(s2){return boy3Extract(s2.rows,s2).ok;}).length};
}
function gateName10(k){
  if(k==="repeat")return G("بوابة تكرار الحجم (الحجم محسوب من قبل، فلا يضيف نقطة جديدة للرسم)","the repeated-volume gate (the volume is already counted, so it adds no new point to the graph)");
  if(k==="full")return G("بوابة امتلاء الجدول (جدول هذه الشحنة ممتلئ)","the full-table gate (the table of this charge is full)");
  return G("بوابة الصنبور المفتوح (الغاز غير محبوس، والمقياس يقرأ الضغط الجوي)","the open-tap gate (the gas is not trapped, and the gauge reads atmospheric pressure)");
}
function gateRemedy10(k){
  if(k==="repeat")return G("العلاج إجرائي: هذا الحجم محسوب من قبل. حرّك المكبس ببطء إلى حجم آخر متباعد أو اختره من محطات القائمة الجانبية، فالنقاط المتباعدة هي ما يحدد ميل الخط.","The remedy is procedural: this volume is already counted. Move the piston slowly to another well-spread volume or choose it from the side-menu stations, for well-spread points are what fix the slope of the line.");
  if(k==="full")return G("العلاج إجرائي: احذف قياسًا من الجدول أو بدّل الشحنة من قائمة العينات في الدوك.","The remedy is procedural: delete a row from the table or switch charges from the dock sample popover.");
  return G("العلاج إجرائي: أغلق صنبور المحقنة من مفاتيح المنصة في القائمة الجانبية حتى ينحبس الغاز، ثم حرّك المكبس وسجّل.","The remedy is procedural: close the syringe tap at the bench switches in the side menu so the gas is trapped, then move the piston and record.");
}
function steps10(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الشحنة قيد القياس: شحنة هواء "+(sn.ix+1)+" من 3 عند حرارة معلنة 298 K، ولكل شحنة قياساتها واستخراجها محفوظة كما تركتها، وثابتها الحقيقي مخفي حتى الاستخراج، وإكمال أي شحنة واحدة يكفي. هدفك ثابت بويل k من ميل رسم P مقابل 1/V وعدد المولات n منه.",
    "The charge in use: air charge "+(sn.ix+1)+" of 3 at the stated temperature 298 K, and every charge keeps its own preserved rows and extraction exactly as you left them, its true constant hidden until the extraction, and completing any one charge is enough. Your goal is the Boyle constant k from the slope of P against 1/V, and the amount n from it.")});
  var stageTxt;
  if(sn.tapOpen)stageTxt=G(
    "أغلق صنبور المحقنة بلمس عجلته أو من مفاتيح المنصة في القائمة الجانبية حتى ينحبس الغاز؛ والصنبور مفتوح يقرأ المقياس الضغط الجوي 101 kPa والتسجيل مرفوض ويُسمّى سببه.",
    "Close the syringe tap by tapping its wheel or at the bench switches in the side menu so the gas is trapped; with the tap open the gauge reads atmospheric pressure, 101 kPa, and recording is refused with its cause named.");
  else stageTxt=G(
    "الغاز محبوس والحجم الآن "+sn.V+" ml والضغط "+sn.P+" kPa. حرّك المكبس ببطء إلى كل حجم وسجّل قراءة المقياس عنده، ولاحظ الضغط يرتفع كلما صغر الحجم."+(sn.counted<6?" الحجم المقترح التالي "+sn.nextV+" ml.":" الأحجام المقترحة كلها محسوبة."),
    "The gas is trapped, the volume now stands at "+sn.V+" mL and the pressure at "+sn.P+" kPa. Move the piston slowly to each volume and record the gauge reading there, watching the pressure rise as the volume shrinks."+(sn.counted<6?" The next suggested volume is "+sn.nextV+" mL.":" All the suggested volumes are counted."));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej10?G(
    "آخر قياس رفضته "+gateName10(lastRej10.gate)+". "+gateRemedy10(lastRej10.gate),
    "Your last record was refused by "+gateName10(lastRej10.gate)+". "+gateRemedy10(lastRej10.gate))
    :G("لا قياس مرفوض أخيرًا. القياسات المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والصنبور مفتوح مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording with the tap open is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "أحجام محسوبة "+sn.counted+" من 6، وحجم 60 ml أو أقل "+(sn.hasLow?"محسوب":"غير محسوب")+" وحجم 100 ml أو أكثر "+(sn.hasHigh?"محسوب":"غير محسوب")+"، وشحنات مكتملة "+sn.doneN+" من 3.",
    "Counted volumes "+sn.counted+" of 6, a volume of 60 mL or less "+(sn.hasLow?"counted":"not counted")+" and 100 mL or more "+(sn.hasHigh?"counted":"not counted")+", and charges complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل قياس بحجمه وضغطه ومقلوب حجمه وحاصل PV وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله. وقياس لا تريده احذفه بزر الحذف بجانبه.",
    "Open the table with one tap from the tools rail: every row with its volume, pressure, reciprocal volume, PV product and status, counted or excluded with its cause beside it by name, a second tap closing it. A row you do not want is deleted with the delete button beside it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط P مقابل 1/V يعطي ثابت بويل k يساوي "+Math.round(ex.k)+" kPa·mL وعدد المولات n يساوي "+ex.nMol.toFixed(4)+" mol. افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of P against 1/V gives the Boyle constant k of "+Math.round(ex.k)+" kPa mL and the amount n of "+ex.nMol.toFixed(4)+" mol. Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط P مقابل 1/V مرسومة من قياساتك، وخط أفضل مطابقة يظهر مع النقاط الكافية وميله k. يفتح الاستخراج بستة أحجام محسوبة أحدها 60 ml أو أقل وأحدها 100 ml أو أكثر.",
       "Open the graph and extraction panel: the points of P against 1/V are drawn from your rows, and the best-fit line appears with enough points, its slope k. The extraction opens with six counted volumes, one at 60 mL or less and one at 100 mL or more.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت ثابت الشحنة قيد القياس ويقارنه بالحقيقي المخفي ونسبة خطئه، وإكمال أي شحنة واحدة يكفي، ولك أن تكمل الباقي من قائمة العينات في الدوك.",
    "The finish button in the graph and extraction panel fixes the constant of the charge in use and compares it with the hidden true value and its percentage error, and completing any one charge is enough, with the rest open to you from the dock sample popover.")});
  return steps;
}
function activeId10(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej10)return "reject";
  return "stage";
}
function sig10(sn){
  return [sn.ix,sn.tapOpen?1:0,sn.V,sn.P,sn.rowsN,sn.counted,
    sn.hasLow?1:0,sn.hasHigh?1:0,sn.ex.ok?1:0,sn.finished?1:0,
    sn.doneN,rejSeq10].join("|");
}
function scheduleGuide10(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide10(false);});
}
function renderGuide10(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap10();if(!sn)return;
  var sg=sig10(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps10(sn),act=activeId10(sn),actIx=0;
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
  var rb=document.getElementById("fs10OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide10(dir){
  var sn=snap10();if(!sn)return;
  var steps=steps10(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide10(true);
}
function openGuide10(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide10(true);
}
function closeGuide10(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide10(true);
}
function toggleGuide10(){
  if(!gEls)return;
  if(gOpen)closeGuide10("rail");else openGuide10();
}
function openPanel10(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip10(centre,shell){
  var strip=document.createElement("div");strip.className="fs10g-strip";strip.id="fs10Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs10g-img";
  var main=document.createElement("div");main.className="fs10g-main";
  var head=document.createElement("div");head.className="fs10g-head";
  var title=document.createElement("b");title.className="fs10g-title";
  var count=document.createElement("span");count.className="fs10g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs10g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs10g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs10g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs10g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs10g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs10g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs10g-btn fs10g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs10g-scrim";
  scrim.addEventListener("click",function(){closeGuide10("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide10(-1);});
  next.addEventListener("click",function(){navGuide10(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide10(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel10();});
  close.addEventListener("click",function(){closeGuide10("button");});
}
function ensureGuide10(){
  var shell=document.querySelector("#expStage .fs10-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs10OrbiBtn");
  if(rb&&!rb.getAttribute("data-g10")){
    rb.setAttribute("data-g10","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide10();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs10-centre");
  if(centre&&!centre.querySelector("#fs10Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip10(centre,shell);
    renderGuide10(true);
  }
  var stEl=document.getElementById("boy3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide10();});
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
  if(!t||!t.closest||!t.closest("#boy3Rec"))return;
  var sn0=snap10();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap10();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej10){lastRej10=null;rejSeq10++;}
      }else if(last&&last.cause){
        lastRej10={gate:last.cause,t:Date.now()};
        rejSeq10++;
      }
    }
    else if(!sn1.finished){
      lastRej10={gate:sn0.tapOpen?"tapopen":"full",t:Date.now()};
      rejSeq10++;
    }
    else if(lastRej10){lastRej10=null;rejSeq10++;}
    scheduleGuide10();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide10();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide10();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide10("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#boy3Rec"))scheduleGuide10();
});
try{ensureGuide10();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG10=applyLang;
    applyLang=function(l){
      var r=prevLangG10.apply(this,arguments);
      try{gSig="";ensureGuide10();renderGuide10(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
