
"use strict";
/* =====================================================================
   Exp 14 ONLY (Magnetism Batch 1): Orbi procedure guidance
   inside the Exp 14 magnetism workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 14 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej14=null,rejSeq14=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess14(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===14&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess14();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap14(){
  var s=sess14();if(!s)return null;
  var b=s.bench;
  if(typeof em3Extract!=="function"||typeof em3Smp!=="function"||typeof em3State!=="function")return null;
  var sm=em3Smp(b),ex=em3Extract(sm.rows,sm),st=em3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    power:st.power,N:st.N,I:st.I,NI:st.NI,B:st.B,
    nextTap:st.nextTap,nextCur:st.nextCur,
    rowsN:sm.rows.length,counted:ex.gates.distinct,
    progress:ex.gates.distinct,
    doneN:b.samples.filter(function(s2){return em3Extract(s2.rows,s2).ok;}).length};
}
function gateName14(k){
  if(k==="repeat")return G("بوابة تكرار قيمة NI (محسوبة من قبل، فلا تضيف نقطة جديدة للرسم)","the repeated NI-value gate (already counted, so it adds no new point to the graph)");
  if(k==="saturation")return G("بوابة التشبع (NI فوق الحد المعلن فالقلب لم يعد يجيب خطيًا)","the saturation gate (NI beyond the stated limit, so the core no longer answers linearly)");
  if(k==="off")return G("بوابة المصدر المطفأ (لا تيار في الملف فلا مجال عند القطب)","the supply-off gate (no current in the coil, so no field at the pole)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الحالة)","the recording gate (the row was not accepted in this state)");
}
function gateRemedy14(k){
  if(k==="repeat")return G("العلاج إجرائي: هذه القيمة محسوبة من قبل. غيّر اللفات أو التيار إلى تركيبة أخرى متباعدة، فالنقاط المتباعدة هي ما يحدد ميل الخط.","The remedy is procedural: this value is already counted. Change the turns or the current to another well-spread combination, for well-spread points are what fix the slope of the line.");
  if(k==="saturation")return G("العلاج إجرائي: اخفض التيار أو اللفات حتى NI عند 520 أو أقل، ثم اقرأ مجس هول وسجّل.","The remedy is procedural: lower the current or the turns until NI is 520 or less, then read the Hall probe and record.");
  if(k==="off")return G("العلاج إجرائي: شغّل المصدر بمفتاحه أو من القائمة الجانبية، ثم اقرأ الأميتر ومجس هول وسجّل.","The remedy is procedural: switch the supply on with its rocker or from the side menu, then read the ammeter and the Hall probe and record.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}

function steps14(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "القلب قيد القياس: "+["حديدي","صلب","فيرايت"][sn.ix]+" من 3 قلوب، ولكل قلب صفوفه واستخراجه محفوظة كما تركتها، وإكمال أي قلب واحد يكفي. هدفك النفاذية النسبية الفعالة μr,eff من ميل رسم B ضد NI.",
    "The core in use: "+["iron","steel","ferrite"][sn.ix]+" of 3 cores, and every core keeps its own preserved rows and extraction exactly as you left them, and completing any one core is enough. Your goal is the effective relative permeability μr,eff from the slope of B against NI.")});
  var stageTxt;
  if(!sn.power)stageTxt=G(
    "المصدر مطفأ فلا تيار في الملف والمجال صفر عند القطب. شغّل المصدر بمفتاحه أو من القائمة الجانبية، ثم اختر اللفات والتيار واقرأ وسجّل.",
    "The supply is off, so there is no current in the coil and the field at the pole is zero. Switch the supply on with its rocker or from the side menu, then choose the turns and current, read and record.");
  else if(sn.NI>520)stageTxt=G(
    "NI = "+Math.round(sn.NI)+" فوق حد التشبع المعلن 520 فالقلب مشبع ومجاله "+sn.B.toFixed(1)+" mT دون خط التناسب. اخفض التيار أو اللفات حتى الحد أو أقل.",
    "NI = "+Math.round(sn.NI)+" is beyond the stated saturation limit 520, so the core is saturated and its field "+sn.B.toFixed(1)+" mT falls below the proportionality line. Lower the current or the turns to the limit or below.");
  else stageTxt=G(
    "اللفات "+sn.N+" والتيار "+sn.I.toFixed(2)+" A فحاصل NI = "+Math.round(sn.NI)+" والمجال "+sn.B.toFixed(1)+" mT عند وجه القطب. اقرأ الأميتر ومجس هول وسجّل الصف."+(sn.counted<6?" التركيبة المقترحة التالية N = "+[200,300,400,500,600][sn.nextTap]+" وI = "+[0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1.0,1.1,1.2][sn.nextCur].toFixed(2)+" A.":" التركيبات المقترحة كلها محسوبة."),
    "The turns are "+sn.N+" and the current "+sn.I.toFixed(2)+" A, so NI = "+Math.round(sn.NI)+" and the field is "+sn.B.toFixed(1)+" mT at the pole face. Read the ammeter and the Hall probe and record the row."+(sn.counted<6?" The next suggested combination is N = "+[200,300,400,500,600][sn.nextTap]+" and I = "+[0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1.0,1.1,1.2][sn.nextCur].toFixed(2)+" A.":" All the suggested combinations are counted."));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej14?G(
    "آخر قياس رفضته "+gateName14(lastRej14.gate)+". "+gateRemedy14(lastRej14.gate),
    "Your last record was refused by "+gateName14(lastRej14.gate)+". "+gateRemedy14(lastRej14.gate))
    :G("لا قياس مرفوض أخيرًا. الصفوف المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والمصدر مطفأ مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording with the supply off is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "قيم NI محسوبة "+sn.counted+" من 6، وقلوب مكتملة "+sn.doneN+" من 3.",
    "Counted NI values "+sn.counted+" of 6, and cores complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل صف بلفّاته وتياره وحاصل NI ومجاله وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every row with its turns, current, NI product, field and status, counted or excluded with its cause beside it by name, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط B يعطي μr,eff يساوي "+ex.mu.toFixed(1)+". افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of the B line gives μr,eff of "+ex.mu.toFixed(1)+". Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط B ضد NI مرسومة من صفوفك، وخط الأصل يظهر مع النقاط الكافية. يفتح الاستخراج بست قيم NI محسوبة بمدى 300 وبينها قيمة عند 420 أو أكثر.",
       "Open the graph and extraction panel: the B points against NI are drawn from your rows, and the origin line appears with enough points. The extraction opens with six counted NI values spanning 300 and a value at 420 or more among them.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت μr,eff للقلب قيد القياس ويقارنه بالحقيقي ونسبة خطئه، وإكمال أي قلب واحد يكفي.",
    "The finish button in the graph and extraction panel fixes μr,eff for the core in use and compares it with the true value and its percentage error, and completing any one core is enough.")});
  return steps;
}
function activeId14(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej14)return "reject";
  return "stage";
}
function sig14(sn){
  return [sn.ix,sn.power?1:0,sn.N,sn.I,sn.rowsN,sn.counted,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq14].join("|");
}
function scheduleGuide14(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide14(false);});
}
function renderGuide14(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap14();if(!sn)return;
  var sg=sig14(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps14(sn),act=activeId14(sn),actIx=0;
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
  var rb=document.getElementById("fs14OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide14(dir){
  var sn=snap14();if(!sn)return;
  var steps=steps14(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide14(true);
}
function openGuide14(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide14(true);
}
function closeGuide14(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide14(true);
}
function toggleGuide14(){
  if(!gEls)return;
  if(gOpen)closeGuide14("rail");else openGuide14();
}
function openPanel14(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip14(centre,shell){
  var strip=document.createElement("div");strip.className="fs14g-strip";strip.id="fs14Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs14g-img";
  var main=document.createElement("div");main.className="fs14g-main";
  var head=document.createElement("div");head.className="fs14g-head";
  var title=document.createElement("b");title.className="fs14g-title";
  var count=document.createElement("span");count.className="fs14g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs14g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs14g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs14g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs14g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs14g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs14g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs14g-btn fs14g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs14g-scrim";
  scrim.addEventListener("click",function(){closeGuide14("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide14(-1);});
  next.addEventListener("click",function(){navGuide14(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide14(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel14();});
  close.addEventListener("click",function(){closeGuide14("button");});
}
function ensureGuide14(){
  var shell=document.querySelector("#expStage .fs14-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs14OrbiBtn");
  if(rb&&!rb.getAttribute("data-g14")){
    rb.setAttribute("data-g14","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide14();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs14-centre");
  if(centre&&!centre.querySelector("#fs14Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip14(centre,shell);
    renderGuide14(true);
  }
  var stEl=document.getElementById("em3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide14();});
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
  if(!t||!t.closest||!t.closest("#em3Rec"))return;
  var sn0=snap14();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap14();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej14){lastRej14=null;rejSeq14++;}
      }else if(last&&last.cause){
        lastRej14={gate:last.cause,t:Date.now()};
        rejSeq14++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej14){lastRej14=null;rejSeq14++;}
    }
    else if(!sn1.finished){
      lastRej14={gate:!sn0.power?"off":sn0.NI>520?"saturation":"repeat",t:Date.now()};
      rejSeq14++;
    }
    else if(lastRej14){lastRej14=null;rejSeq14++;}
    scheduleGuide14();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide14();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide14();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide14("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#em3Rec"))scheduleGuide14();
});
try{ensureGuide14();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG14=applyLang;
    applyLang=function(l){
      var r=prevLangG14.apply(this,arguments);
      try{gSig="";ensureGuide14();renderGuide14(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
