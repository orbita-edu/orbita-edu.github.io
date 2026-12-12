
"use strict";
/* =====================================================================
   Exp 28 ONLY (Magnetism Batch 1): Orbi procedure guidance
   inside the Exp 28 magnetism workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 28 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej28=null,rejSeq28=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess28(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===28&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess28();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap28(){
  var s=sess28();if(!s)return null;
  var b=s.bench;
  if(typeof tr3Extract!=="function"||typeof tr3Smp!=="function"||typeof tr3State!=="function")return null;
  var sm=tr3Smp(b),ex=tr3Extract(sm.rows,sm),st=tr3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    power:st.power,dc:st.dc,load:st.load,Vp:st.Vp,Vs:st.Vs,
    nextVst:st.nextVst,
    rowsN:sm.rows.length,counted:ex.gates.distinct,
    progress:ex.gates.distinct,
    doneN:b.samples.filter(function(s2){return tr3Extract(s2.rows,s2).ok;}).length};
}
function gateName28(k){
  if(k==="repeat")return G("بوابة تكرار جهد الابتدائي (محسوب من قبل، فلا يضيف نقطة جديدة للرسم)","the repeated primary-voltage gate (already counted, so it adds no new point to the graph)");
  if(k==="loaded")return G("بوابة الحمل الموصول (جهد الثانوي هابط دون نسبة اللفات)","the load-connected gate (the secondary voltage sags below the turns ratio)");
  if(k==="dc")return G("بوابة التيار المستمر (الفيض ثابت فلا حث وجهد الثانوي صفر)","the DC gate (the flux is steady, so no induction and the secondary voltage is zero)");
  if(k==="off")return G("بوابة المصدر المطفأ (لا فيض في القلب فلا جهد على الثانوي)","the source-off gate (no flux in the core, so no secondary voltage)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الحالة)","the recording gate (the row was not accepted in this state)");
}
function gateRemedy28(k){
  if(k==="repeat")return G("العلاج إجرائي: هذا الجهد محسوب من قبل. اختر جهدًا آخر متباعدًا بمقبض المصدر أو من القائمة الجانبية، فالنقاط المتباعدة هي ما يحدد ميل الخط.","The remedy is procedural: this voltage is already counted. Choose another well-spread voltage with the source knob or from the side menu, for well-spread points are what fix the slope of the line.");
  if(k==="loaded")return G("العلاج إجرائي: افصل مصباح الحمل بلمسه أو من القائمة الجانبية، فنسبة اللفات تُقاس على دائرة مفتوحة، ثم اقرأ وسجّل.","The remedy is procedural: disconnect the load lamp by tapping it or from the side menu, for the turns ratio is measured on open circuit, then read and record.");
  if(k==="dc")return G("العلاج إجرائي: اقلب جسر الاختيار إلى المتردد AC، ثم اقرأ الفولتميترين وسجّل.","The remedy is procedural: flip the selector bridge to AC, then read the two voltmeters and record.");
  if(k==="off")return G("العلاج إجرائي: شغّل المصدر بمفتاحه أو من القائمة الجانبية، ثم اقرأ الفولتميترين وسجّل.","The remedy is procedural: switch the source on with its rocker or from the side menu, then read the two voltmeters and record.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}

function steps28(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "زوج اللفات قيد القياس: "+["خفض 300/150","عزل 300/300","رفع 300/600"][sn.ix]+" من 3 أزواج، ولكل زوج صفوفه واستخراجه محفوظة كما تركتها، وإكمال أي زوج واحد يكفي. هدفك نسبة اللفات Ns/Np من ميل رسم Vs ضد Vp.",
    "The tap pair in use: "+["step-down 300/150","isolating 300/300","step-up 300/600"][sn.ix]+" of 3 pairs, and every pair keeps its own preserved rows and extraction exactly as you left them, and completing any one pair is enough. Your goal is the turns ratio Ns/Np from the slope of Vs against Vp.")});
  var stageTxt;
  if(!sn.power)stageTxt=G(
    "المصدر مطفأ فلا فيض في القلب والفولتميتران على الصفر. شغّل المصدر بمفتاحه أو من القائمة الجانبية، ثم اضبط الجهد واقرأ وسجّل.",
    "The source is off, so there is no flux in the core and both voltmeters read zero. Switch the source on with its rocker or from the side menu, then set the voltage, read and record.");
  else if(sn.dc)stageTxt=G(
    "المصدر مستمر فالفيض ثابت وجهد الثانوي صفر رغم جهد ابتدائي "+sn.Vp.toFixed(2)+" V. اقلب جسر الاختيار إلى المتردد AC، ثم اقرأ وسجّل.",
    "The source is DC, so the flux is steady and the secondary voltage is zero although the primary is "+sn.Vp.toFixed(2)+" V. Flip the selector bridge to AC, then read and record.");
  else if(sn.load)stageTxt=G(
    "مصباح الحمل موصول فجهد الثانوي "+sn.Vs.toFixed(2)+" V هابط دون نسبة اللفات. افصل الحمل بلمس مصباحه، فنسبة اللفات تُقاس على دائرة مفتوحة.",
    "The load lamp is connected, so the secondary voltage "+sn.Vs.toFixed(2)+" V sags below the turns ratio. Disconnect the load by tapping its lamp, for the turns ratio is measured on open circuit.");
  else stageTxt=G(
    "جهد الابتدائي "+sn.Vp.toFixed(2)+" V وجهد الثانوي "+sn.Vs.toFixed(2)+" V على دائرة مفتوحة. اقرأ الفولتميترين وسجّل الصف."+(sn.counted<6?" الجهد المقترح التالي "+[2,3,4,5,6,7,8,9,10,11,12][sn.nextVst]+" V.":" الجهود المقترحة كلها محسوبة."),
    "The primary voltage is "+sn.Vp.toFixed(2)+" V and the secondary "+sn.Vs.toFixed(2)+" V on open circuit. Read the two voltmeters and record the row."+(sn.counted<6?" The next suggested voltage is "+[2,3,4,5,6,7,8,9,10,11,12][sn.nextVst]+" V.":" All the suggested voltages are counted."));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej28?G(
    "آخر قياس رفضته "+gateName28(lastRej28.gate)+". "+gateRemedy28(lastRej28.gate),
    "Your last record was refused by "+gateName28(lastRej28.gate)+". "+gateRemedy28(lastRej28.gate))
    :G("لا قياس مرفوض أخيرًا. الصفوف المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والمصدر مطفأ أو على المستمر مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording with the source off or on DC is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "جهود ابتدائي محسوبة "+sn.counted+" من 6، وأزواج مكتملة "+sn.doneN+" من 3.",
    "Counted primary voltages "+sn.counted+" of 6, and pairs complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل صف بجهد ابتدائيه وثانويه ونسبتهما وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every row with its primary and secondary voltages, their ratio and its status, counted or excluded with its cause beside it by name, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط Vs يعطي Ns/Np يساوي "+ex.ratio.toFixed(3)+". افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of the Vs line gives Ns/Np of "+ex.ratio.toFixed(3)+". Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط Vs ضد Vp مرسومة من صفوفك، وخط الأصل يظهر مع النقاط الكافية. يفتح الاستخراج بستة جهود ابتدائي محسوبة بمدى 7 V وبينها جهد عند 11 V أو أكثر، كلها على دائرة مفتوحة.",
       "Open the graph and extraction panel: the Vs points against Vp are drawn from your rows, and the origin line appears with enough points. The extraction opens with six counted primary voltages spanning 7 V and a voltage at 11 V or more among them, all on open circuit.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت Ns/Np للزوج قيد القياس ويقارنه بالمعلن ونسبة خطئه، وإكمال أي زوج واحد يكفي.",
    "The finish button in the graph and extraction panel fixes Ns/Np for the pair in use and compares it with the stated ratio and its percentage error, and completing any one pair is enough.")});
  return steps;
}
function activeId28(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej28)return "reject";
  return "stage";
}
function sig28(sn){
  return [sn.ix,sn.power?1:0,sn.dc?1:0,sn.load?1:0,sn.Vp,sn.rowsN,sn.counted,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq28].join("|");
}
function scheduleGuide28(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide28(false);});
}
function renderGuide28(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap28();if(!sn)return;
  var sg=sig28(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps28(sn),act=activeId28(sn),actIx=0;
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
  var rb=document.getElementById("fs28OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide28(dir){
  var sn=snap28();if(!sn)return;
  var steps=steps28(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide28(true);
}
function openGuide28(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide28(true);
}
function closeGuide28(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide28(true);
}
function toggleGuide28(){
  if(!gEls)return;
  if(gOpen)closeGuide28("rail");else openGuide28();
}
function openPanel28(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip28(centre,shell){
  var strip=document.createElement("div");strip.className="fs28g-strip";strip.id="fs28Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs28g-img";
  var main=document.createElement("div");main.className="fs28g-main";
  var head=document.createElement("div");head.className="fs28g-head";
  var title=document.createElement("b");title.className="fs28g-title";
  var count=document.createElement("span");count.className="fs28g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs28g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs28g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs28g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs28g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs28g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs28g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs28g-btn fs28g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs28g-scrim";
  scrim.addEventListener("click",function(){closeGuide28("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide28(-1);});
  next.addEventListener("click",function(){navGuide28(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide28(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel28();});
  close.addEventListener("click",function(){closeGuide28("button");});
}
function ensureGuide28(){
  var shell=document.querySelector("#expStage .fs28-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs28OrbiBtn");
  if(rb&&!rb.getAttribute("data-g28")){
    rb.setAttribute("data-g28","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide28();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs28-centre");
  if(centre&&!centre.querySelector("#fs28Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip28(centre,shell);
    renderGuide28(true);
  }
  var stEl=document.getElementById("tr3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide28();});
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
  if(!t||!t.closest||!t.closest("#tr3Rec"))return;
  var sn0=snap28();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap28();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej28){lastRej28=null;rejSeq28++;}
      }else if(last&&last.cause){
        lastRej28={gate:last.cause,t:Date.now()};
        rejSeq28++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej28){lastRej28=null;rejSeq28++;}
    }
    else if(!sn1.finished){
      lastRej28={gate:!sn0.power?"off":sn0.dc?"dc":sn0.load?"loaded":"repeat",t:Date.now()};
      rejSeq28++;
    }
    else if(lastRej28){lastRej28=null;rejSeq28++;}
    scheduleGuide28();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide28();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide28();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide28("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#tr3Rec"))scheduleGuide28();
});
try{ensureGuide28();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG28=applyLang;
    applyLang=function(l){
      var r=prevLangG28.apply(this,arguments);
      try{gSig="";ensureGuide28();renderGuide28(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
