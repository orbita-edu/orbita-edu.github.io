
"use strict";
/* =====================================================================
   Exp 5 ONLY (Heat Batch 1): Orbi procedure guidance
   inside the Linear expansion workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 5 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej5=null,rejSeq5=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess5(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===5&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess5();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap5(){
  var s=sess5();if(!s)return null;
  var b=s.bench;
  if(typeof rod3Extract!=="function"||typeof rod3Smp!=="function"||typeof rod3State!=="function")return null;
  var sm=rod3Smp(b),ex=rod3Extract(sm.rows,sm),st=rod3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    steam:!!b.steam,on:!!b.steam,rise:b.rise,
    heated:!!b.heated,heating:!!b.heating,nextRise:st.nextRise,
    rowsN:sm.rows.length,counted:ex.gates.distinct,
    span:ex.gates.span,hasHigh:ex.gates.hasHigh,
    doneN:b.samples.filter(function(s2){return rod3Extract(s2.rows,s2).ok;}).length};
}
function gateName5(k){
  if(k==="repeat")return G("بوابة تكرار الارتفاع (الارتفاع محسوب من قبل، فلا يضيف نقطة جديدة للرسم)","the repeated-rise gate (the rise is already counted, so it adds no new point to the graph)");
  if(k==="notheated")return G("بوابة التسخين (القضيب لم يُسخَّن بعد عند هذا الارتفاع، فلا استطالة واقفة تُقرأ)","the heating gate (the rod has not been heated at this rise yet, so there is no standing expansion to read)");
  if(k==="full")return G("بوابة امتلاء الجدول (جدول هذا القضيب ممتلئ)","the full-table gate (the table of this rod is full)");
  return G("بوابة البخار (صمام البخار مغلق، فالقضيب لا يسخن)","the steam gate (the steam valve is closed, so the rod does not heat)");
}
function gateRemedy5(k){
  if(k==="repeat")return G("العلاج إجرائي: هذا الارتفاع محسوب من قبل. اختر ارتفاعًا آخر متباعدًا بقرص المنظّم أو من القائمة الجانبية، فالنقاط المتباعدة هي ما يحدد ميل الخط.","The remedy is procedural: this rise is already counted. Choose another well-spread rise with the regulator knob or from the side menu, for well-spread points are what fix the slope of the line.");
  if(k==="notheated")return G("العلاج إجرائي: المس وسادة التسخين وانتظر استقرار عمود الترمومتر وإبرة المقياس القرصي، ثم اقرأ وسجّل.","The remedy is procedural: tap the heat pad and let the thermometer column and dial gauge needle settle, then read and record.");
  if(k==="full")return G("العلاج إجرائي: احذف قياسًا من الجدول أو بدّل القضيب من قائمة العينات في الدوك.","The remedy is procedural: delete a row from the table or switch rods from the dock sample popover.");
  return G("العلاج إجرائي: افتح صمام البخار من مفاتيح المنصة في القائمة الجانبية، ثم سخّن وسجّل.","The remedy is procedural: open the steam valve at the bench switches in the side menu, then heat and record.");
}
function steps5(sn){
  var ex=sn.ex;
  var names=LAB_ROD3.SAMPLES.map(function(d){return (typeof LANG!=="undefined"&&LANG==="en")?d.nameEn:d.nameAr;});
  var steps=[];
  steps.push({id:"overview",txt:G(
    "القضيب قيد القياس: "+names[sn.ix]+" طوله المعلن 1.000 m، القضيب "+(sn.ix+1)+" من 4، ولكل قضيب قياساته واستخراجه محفوظة كما تركتها، ومعامل تمدده الحقيقي مخفي حتى الاستخراج، وإكمال أي قضيب واحد يكفي. هدفك α من ميل رسم الاستطالة مقابل ارتفاع الحرارة.",
    "The rod in use: "+names[sn.ix]+" of stated length 1.000 m, rod "+(sn.ix+1)+" of 4, and every rod keeps its own preserved rows and extraction exactly as you left them, its true coefficient hidden until the extraction, and completing any one rod is enough. Your goal is alpha from the slope of expansion against temperature rise.")});
  var stageTxt;
  if(!sn.steam)stageTxt=G(
    "افتح صمام البخار بلمس عجلته أو من مفاتيح المنصة في القائمة الجانبية، فبلا بخار لا تسخين والتسجيل مرفوض ويُسمّى سببه.",
    "Open the steam valve by tapping its wheel or at the bench switches in the side menu, for with no steam there is no heating and recording is refused with its cause named.");
  else if(sn.heating)stageTxt=G(
    "التسخين جارٍ الآن نحو ارتفاع "+sn.rise+" K. انتظر استقرار عمود الترمومتر وإبرة المقياس القرصي، ثم اقرأ الحرارة النهائية والاستطالة وسجّل.",
    "Heating is running toward a rise of "+sn.rise+" K. Let the thermometer column and dial gauge needle settle, then read the final temperature and expansion and record.");
  else if(!sn.heated)stageTxt=G(
    "الارتفاع المستهدف الآن "+sn.rise+" K. المس وسادة التسخين وانتظر الاستقرار ثم سجّل، وبعدها برّد بوسادة التبريد قبل الارتفاع التالي."+(sn.counted<6?" الارتفاع المقترح التالي "+sn.nextRise+" K.":""),
    "The target rise now stands at "+sn.rise+" K. Tap the heat pad, let both instruments settle, then record, and cool with the cool pad before the next rise."+(sn.counted<6?" The next suggested rise is "+sn.nextRise+" K.":""));
  else stageTxt=G(
    "القضيب ساخن ومستقر عند ارتفاع "+sn.rise+" K. اقرأ الحرارة النهائية من الشريط المكبر والاستطالة من المقياس القرصي وسجّل الصف، ثم برّد قبل الارتفاع التالي."+(sn.counted<6?" الارتفاع المقترح التالي "+sn.nextRise+" K.":""),
    "The rod is hot and settled at a rise of "+sn.rise+" K. Read the final temperature from the magnified strip and the expansion from the dial gauge and record the row, then cool before the next rise."+(sn.counted<6?" The next suggested rise is "+sn.nextRise+" K.":""));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej5?G(
    "آخر قياس رفضته "+gateName5(lastRej5.gate)+". "+gateRemedy5(lastRej5.gate),
    "Your last record was refused by "+gateName5(lastRej5.gate)+". "+gateRemedy5(lastRej5.gate))
    :G("لا قياس مرفوض أخيرًا. القياسات المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والبخار مغلق أو قبل التسخين مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording with the steam off or before heating is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "ارتفاعات محسوبة "+sn.counted+" من 6، والمدى "+Math.round(sn.span)+" K من 45 K، وارتفاع 65 K أو أكثر "+(sn.hasHigh?"محسوب":"غير محسوب")+"، وقضبان مكتملة "+sn.doneN+" من 4.",
    "Counted rises "+sn.counted+" of 6, span "+Math.round(sn.span)+" of 45 K, a rise of 65 K or more "+(sn.hasHigh?"counted":"not counted")+", and rods complete "+sn.doneN+" of 4.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل قياس بارتفاعه المستهدف وحرارته النهائية وارتفاع حرارته واستطالته وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله. وقياس لا تريده احذفه بزر الحذف بجانبه.",
    "Open the table with one tap from the tools rail: every row with its target rise, final temperature, temperature rise, expansion and status, counted or excluded with its cause beside it by name, a second tap closing it. A row you do not want is deleted with the delete button beside it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط الاستطالة مقابل ارتفاع الحرارة "+ex.slope.toFixed(4)+" mm/K ومعامل التمدد α يساوي "+ex.alphaU.toFixed(1)+"×10^-6 لكل درجة. افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of expansion against temperature rise is "+ex.slope.toFixed(4)+" mm/K and the coefficient alpha is "+ex.alphaU.toFixed(1)+" x10^-6 per degree. Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط الاستطالة مقابل ارتفاع الحرارة مرسومة من قياساتك، وخط أفضل مطابقة يظهر مع النقاط الكافية وميله αL0. يفتح الاستخراج بستة ارتفاعات محسوبة مداها 45 K على الأقل وأكبرها 65 K على الأقل.",
       "Open the graph and extraction panel: the points of expansion against temperature rise are drawn from your rows, and the best-fit line appears with enough points, its slope alpha L0. The extraction opens with six counted rises spanning at least 45 K with a maximum of at least 65 K.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت معامل تمدد القضيب قيد القياس ويقارنه بالحقيقي المخفي ونسبة خطئه، وإكمال أي قضيب واحد يكفي، ولك أن تكمل الباقي من قائمة العينات في الدوك.",
    "The finish button in the graph and extraction panel fixes the coefficient of the rod in use and compares it with the hidden true value and its percentage error, and completing any one rod is enough, with the rest open to you from the dock sample popover.")});
  return steps;
}
function activeId5(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej5)return "reject";
  return "stage";
}
function sig5(sn){
  return [sn.ix,sn.steam?1:0,sn.rise,sn.heated?1:0,sn.heating?1:0,
    sn.rowsN,sn.counted,Math.round(sn.span),sn.hasHigh?1:0,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq5].join("|");
}
function scheduleGuide5(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide5(false);});
}
function renderGuide5(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap5();if(!sn)return;
  var sg=sig5(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps5(sn),act=activeId5(sn),actIx=0;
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
  var rb=document.getElementById("fs5OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide5(dir){
  var sn=snap5();if(!sn)return;
  var steps=steps5(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide5(true);
}
function openGuide5(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide5(true);
}
function closeGuide5(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide5(true);
}
function toggleGuide5(){
  if(!gEls)return;
  if(gOpen)closeGuide5("rail");else openGuide5();
}
function openPanel5(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:50,button:0}));}catch(e){}
  });
}
function buildStrip5(centre,shell){
  var strip=document.createElement("div");strip.className="fs5g-strip";strip.id="fs5Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs5g-img";
  var main=document.createElement("div");main.className="fs5g-main";
  var head=document.createElement("div");head.className="fs5g-head";
  var title=document.createElement("b");title.className="fs5g-title";
  var count=document.createElement("span");count.className="fs5g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs5g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs5g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs5g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs5g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs5g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs5g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs5g-btn fs5g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs5g-scrim";
  scrim.addEventListener("click",function(){closeGuide5("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide5(-1);});
  next.addEventListener("click",function(){navGuide5(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide5(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel5();});
  close.addEventListener("click",function(){closeGuide5("button");});
}
function ensureGuide5(){
  var shell=document.querySelector("#expStage .fs5-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs5OrbiBtn");
  if(rb&&!rb.getAttribute("data-g5")){
    rb.setAttribute("data-g5","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide5();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs5-centre");
  if(centre&&!centre.querySelector("#fs5Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip5(centre,shell);
    renderGuide5(true);
  }
  var stEl=document.getElementById("rod3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide5();});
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
  if(!t||!t.closest||!t.closest("#rod3Rec"))return;
  var sn0=snap5();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap5();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej5){lastRej5=null;rejSeq5++;}
      }else if(last&&last.cause){
        lastRej5={gate:last.cause,t:Date.now()};
        rejSeq5++;
      }
    }
    else if(!sn1.finished){
      lastRej5={gate:!sn0.steam?"nosteam":!sn0.heated?"notheated":"full",t:Date.now()};
      rejSeq5++;
    }
    else if(lastRej5){lastRej5=null;rejSeq5++;}
    scheduleGuide5();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide5();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide5();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide5("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#rod3Rec"))scheduleGuide5();
});
try{ensureGuide5();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG5=applyLang;
    applyLang=function(l){
      var r=prevLangG5.apply(this,arguments);
      try{gSig="";ensureGuide5();renderGuide5(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
