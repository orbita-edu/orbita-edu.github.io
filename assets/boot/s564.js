
"use strict";
/* =====================================================================
   Exp 80 ONLY (Magnetism Batch 2): Orbi procedure guidance
   inside the Exp 80 magnetism workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 80 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej80=null,rejSeq80=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess80(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===80&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess80();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap80(){
  var s=sess80();if(!s)return null;
  var b=s.bench;
  if(typeof sc3Extract!=="function"||typeof sc3Smp!=="function"||typeof sc3State!=="function")return null;
  var sm=sc3Smp(b),ex=sc3Extract(sm.rows,sm),st=sc3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    power:st.power,mode:st.mode,tilt:st.tilt,I:st.I,theta:st.theta,
    nextIst:st.nextIst,
    rowsN:sm.rows.length,counted:ex.gates.distinct,
    progress:ex.gates.distinct,
    lastRow:sm.rows.length?sm.rows[sm.rows.length-1]:null,
    doneN:b.samples.filter(function(s2){return sc3Extract(s2.rows,s2).ok;}).length};
}
function gateName80(k){
  if(k==="repeat")return G("بوابة تكرار التيار والحركة (محسوبان من قبل، فلا يضيفان نقطة جديدة للرسم)","the repeated current-and-movement gate (already counted, so it adds no new point to the graph)");
  if(k==="tilted")return G("بوابة ميل ملف البحث (الفيض المرتبط مضروب في جيب تمام الميل)","the search-coil tilt gate (the linked flux is multiplied by the cosine of the tilt)");
  if(k==="slow")return G("بوابة الحركة البطيئة (الشحنة تسرّبت أثناء الحركة فقصرت القفزة)","the slow-movement gate (the charge leaked during the movement, so the throw fell short)");
  if(k==="off")return G("بوابة المصدر المطفأ (لا مجال في الملف اللولبي فلا فيض يُقلب أو يُسحب)","the supply-off gate (no field in the solenoid, so no flux to flip or withdraw)");
  if(k==="nomove")return G("بوابة غياب الحركة (لا قفزة واقفة تُسجَّل بعد)","the no-movement gate (no standing throw to record yet)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الحالة)","the recording gate (the row was not accepted in this state)");
}
function gateRemedy80(k){
  if(k==="repeat")return G("العلاج إجرائي: هذا التيار بهذه الحركة محسوب من قبل. اختر تيارًا آخر متباعدًا بمقبض المصدر أو بدّل الحركة، فالنقاط المتباعدة هي ما يحدد ميل الخط.","The remedy is procedural: this current with this movement is already counted. Choose another well-spread current with the supply knob or switch the movement, for well-spread points are what fix the slope of the line.");
  if(k==="tilted")return G("العلاج إجرائي: أعد ميل ملف البحث إلى صفر من مقبضه أو القائمة الجانبية، ثم نفّذ الحركة من جديد وسجّل.","The remedy is procedural: return the search-coil tilt to zero with its knob or from the side menu, then perform the movement again and record.");
  if(k==="slow")return G("العلاج إجرائي: اسحب ملف البحث في حركة واحدة سريعة حاسمة حتى النهاية دون توقف، فالحركة البطيئة تسرّب الشحنة أثناءها.","The remedy is procedural: drag the search coil in one quick decisive movement to the end without pausing, for a slow movement leaks the charge during it.");
  if(k==="off")return G("العلاج إجرائي: شغّل المصدر بمفتاحه أو من القائمة الجانبية، ثم نفّذ القلب أو السحب وسجّل.","The remedy is procedural: switch the supply on with its rocker or from the side menu, then perform the flip or withdrawal and record.");
  if(k==="nomove")return G("العلاج إجرائي: نفّذ القلب أو السحب بسحب ملف البحث نفسه بيدك أولًا، وراقب القفزة، ثم سجّل قبل تغيير أي إعداد.","The remedy is procedural: perform the flip or withdrawal by dragging the search coil itself by hand first, watch the throw, then record before changing any setting.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}
function steps80(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الملف اللولبي قيد القياس: "+["أ · n = 900 /m","ب · n = 1000 /m","ج · n = 1100 /m"][sn.ix]+" من 3 ملفات، ولكل ملف صفوفه واستخراجه محفوظة كما تركتها، وإكمال أي ملف واحد يكفي. هدفك μ₀n من ميل رسم B ضد I.",
    "The solenoid in use: "+["A · n = 900 /m","B · n = 1000 /m","C · n = 1100 /m"][sn.ix]+" of 3 solenoids, and every solenoid keeps its own preserved rows and extraction exactly as you left them, and completing any one solenoid is enough. Your goal is mu0 n from the slope of B against I.")});
  var stageTxt;
  if(!sn.power)stageTxt=G(
    "المصدر مطفأ فلا مجال في الملف اللولبي ولا فيض يرتبط بملف البحث. شغّل المصدر بمفتاحه أو من القائمة الجانبية، ثم اضبط التيار ونفّذ الحركة وسجّل.",
    "The supply is off, so there is no field in the solenoid and no flux linked with the search coil. Switch the supply on with its rocker or from the side menu, then set the current, perform the movement and record.");
  else if(sn.tilt)stageTxt=G(
    "ملف البحث مائل "+sn.tilt+"° فالفيض المرتبط مضروب في جيب تمام الميل والقفزة أقصر من الحقيقة. أعد الميل إلى صفر، ثم نفّذ الحركة وسجّل.",
    "The search coil is tilted "+sn.tilt+"°, so the linked flux is multiplied by the cosine of the tilt and the throw is shorter than the truth. Return the tilt to zero, then perform the movement and record.");
  else if(sn.theta==null)stageTxt=G(
    "التيار "+sn.I.toFixed(2)+" A وحركة "+(sn.mode==="flip"?"القلب":"السحب")+" مختارة، ولا قفزة واقفة بعد. اسحب ملف البحث نفسه بيدك في حركة واحدة سريعة حاسمة حتى النهاية، وراقب قفزة الجلفانومتر."+(sn.counted<6?" التيار المقترح التالي "+[0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3][sn.nextIst]+" A.":" التيارات المقترحة كلها محسوبة."),
    "The current is "+sn.I.toFixed(2)+" A with the "+(sn.mode==="flip"?"flip":"withdrawal")+" movement chosen, and no throw is standing yet. Drag the search coil itself by hand in one quick decisive movement to the end, and watch the galvanometer throw."+(sn.counted<6?" The next suggested current is "+[0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3][sn.nextIst]+" A.":" All the suggested currents are counted."));
  else stageTxt=G(
    "القفزة الواقفة "+sn.theta+" تدريج من حركة "+(sn.mode==="flip"?"القلب":"السحب")+" عند "+sn.I.toFixed(2)+" A. اقرأ الأميتر وتدريج الجلفانومتر وسجّل الصف قبل تغيير أي إعداد، فتغيير الإعدادات يزيل القفزة.",
    "The standing throw is "+sn.theta+" divisions from the "+(sn.mode==="flip"?"flip":"withdrawal")+" movement at "+sn.I.toFixed(2)+" A. Read the ammeter and the galvanometer scale and record the row before changing any setting, for changing the settings clears the throw.");
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej80?G(
    "آخر قياس رفضته "+gateName80(lastRej80.gate)+". "+gateRemedy80(lastRej80.gate),
    "Your last record was refused by "+gateName80(lastRej80.gate)+". "+gateRemedy80(lastRej80.gate))
    :G("لا قياس مرفوض أخيرًا. الصفوف المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والمصدر مطفأ أو قبل تنفيذ الحركة مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording with the supply off or before performing the movement is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "تيارات محسوبة "+sn.counted+" من 6، وملفات مكتملة "+sn.doneN+" من 3.",
    "Counted currents "+sn.counted+" of 6, and solenoids complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل صف بتياره وحركته وقفزته وكثافة فيضه وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every row with its current, movement, throw, flux density and status, counted or excluded with its cause beside it by name, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط B يعطي μ₀n يساوي "+ex.slope.toFixed(4)+" mT/A. افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of the B line gives mu0 n of "+ex.slope.toFixed(4)+" mT/A. Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط B ضد I مرسومة من صفوفك، وخط الأصل يظهر مع النقاط الكافية. يفتح الاستخراج بستة تيارات محسوبة بمدى 2.0 A وبينها تيار عند 2.5 A أو أكثر وقلب وسحب محسوبان.",
       "Open the graph and extraction panel: the B points against I are drawn from your rows, and the origin line appears with enough points. The extraction opens with six counted currents spanning 2.0 A and a current at 2.5 A or more among them and a counted flip and withdrawal.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت μ₀n للملف قيد القياس ويقارنه بالمعلن ونسبة خطئه، وإكمال أي ملف واحد يكفي.",
    "The finish button in the graph and extraction panel fixes mu0 n for the solenoid in use and compares it with the stated value and its percentage error, and completing any one solenoid is enough.")});
  return steps;
}
function activeId80(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej80)return "reject";
  return "stage";
}
function sig80(sn){
  return [sn.ix,sn.power?1:0,sn.mode,sn.tilt,sn.I,sn.theta,sn.rowsN,sn.counted,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq80].join("|");
}
function scheduleGuide80(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide80(false);});
}
function renderGuide80(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap80();if(!sn)return;
  var sg=sig80(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps80(sn),act=activeId80(sn),actIx=0;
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
  var rb=document.getElementById("fs80OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide80(dir){
  var sn=snap80();if(!sn)return;
  var steps=steps80(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide80(true);
}
function openGuide80(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide80(true);
}
function closeGuide80(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide80(true);
}
function toggleGuide80(){
  if(!gEls)return;
  if(gOpen)closeGuide80("rail");else openGuide80();
}
function openPanel80(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip80(centre,shell){
  var strip=document.createElement("div");strip.className="fs80g-strip";strip.id="fs80Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs80g-img";
  var main=document.createElement("div");main.className="fs80g-main";
  var head=document.createElement("div");head.className="fs80g-head";
  var title=document.createElement("b");title.className="fs80g-title";
  var count=document.createElement("span");count.className="fs80g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs80g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs80g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs80g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs80g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs80g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs80g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs80g-btn fs80g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs80g-scrim";
  scrim.addEventListener("click",function(){closeGuide80("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide80(-1);});
  next.addEventListener("click",function(){navGuide80(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide80(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel80();});
  close.addEventListener("click",function(){closeGuide80("button");});
}
function ensureGuide80(){
  var shell=document.querySelector("#expStage .fs80-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs80OrbiBtn");
  if(rb&&!rb.getAttribute("data-g80")){
    rb.setAttribute("data-g80","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide80();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs80-centre");
  if(centre&&!centre.querySelector("#fs80Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip80(centre,shell);
    renderGuide80(true);
  }
  var stEl=document.getElementById("sc3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide80();});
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
  if(!t||!t.closest||!t.closest("#sc3Rec"))return;
  var sn0=snap80();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap80();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.lastRow;
      if(last&&last.counted){
        if(lastRej80){lastRej80=null;rejSeq80++;}
      }else if(last&&last.cause){
        lastRej80={gate:last.cause,t:Date.now()};
        rejSeq80++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej80){lastRej80=null;rejSeq80++;}
    }
    else if(!sn1.finished){
      lastRej80={gate:!sn0.power?"off":sn0.theta==null?"nomove":"repeat",t:Date.now()};
      rejSeq80++;
    }
    else if(lastRej80){lastRej80=null;rejSeq80++;}
    scheduleGuide80();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide80();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide80();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide80("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#sc3Rec"))scheduleGuide80();
});
try{ensureGuide80();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG80=applyLang;
    applyLang=function(l){
      var r=prevLangG80.apply(this,arguments);
      try{gSig="";ensureGuide80();renderGuide80(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
