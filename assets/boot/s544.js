
"use strict";
/* =====================================================================
   Exp 15 ONLY (Magnetism Batch 1): Orbi procedure guidance
   inside the Exp 15 magnetism workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 15 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej15=null,rejSeq15=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess15(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===15&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess15();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap15(){
  var s=sess15();if(!s)return null;
  var b=s.bench;
  if(typeof in3Extract!=="function"||typeof in3Smp!=="function"||typeof in3State!=="function")return null;
  var sm=in3Smp(b),ex=in3Extract(sm.rows,sm),st=in3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    plugged:st.plugged,flip:st.flip,N:st.N,v:st.v,Nv:st.Nv,peak:st.peak,
    passing:st.passing,nextTap:st.nextTap,nextSpd:st.nextSpd,
    rowsN:sm.rows.length,counted:ex.gates.distinct,
    progress:ex.gates.distinct,
    doneN:b.samples.filter(function(s2){return in3Extract(s2.rows,s2).ok;}).length};
}
function gateName15(k){
  if(k==="repeat")return G("بوابة تكرار قيمة Nv والقطب (محسوبان من قبل، فلا يضيفان نقطة جديدة للرسم)","the repeated Nv-and-pole gate (already counted, so it adds no new point to the graph)");
  if(k==="unplugged")return G("بوابة القابس المنزوع (الجلفانومتر منفصل فلا قمة تُقاس)","the unplugged gate (the galvanometer is disconnected, so no peak to measure)");
  if(k==="nopass")return G("بوابة لا تمرير بعد (لا قمة واقفة لهذه الإعدادات)","the no-pass-yet gate (no standing peak for these settings)");
  if(k==="passing")return G("بوابة العبور الجاري (الإبرة تتحرك فلا قمة واقفة تُختم)","the pass-in-progress gate (the needle is moving, so no standing peak to stamp)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الحالة)","the recording gate (the row was not accepted in this state)");
}
function gateRemedy15(k){
  if(k==="repeat")return G("العلاج إجرائي: هذه القيمة بهذا القطب محسوبة من قبل. غيّر اللفات أو السرعة إلى تركيبة أخرى متباعدة، فالنقاط المتباعدة هي ما يحدد ميل الخط.","The remedy is procedural: this value with this pole is already counted. Change the turns or the speed to another well-spread combination, for well-spread points are what fix the slope of the line.");
  if(k==="unplugged")return G("العلاج إجرائي: وصّل قابس الملف بلمسه أو من القائمة الجانبية، ثم مرّر المغناطيس وسجّل القمة.","The remedy is procedural: connect the coil plug by tapping it or from the side menu, then pass the magnet and record the peak.");
  if(k==="nopass")return G("العلاج إجرائي: اضغط وسادة التمرير لإطلاق العربة عبر الملف، وانتظر وقوف علامة القمة ثم سجّلها بإشارتها.","The remedy is procedural: press the launch pad to send the carriage through the coil, wait for the peak marker to stand, then record it with its sign.");
  if(k==="passing")return G("العلاج إجرائي: انتظر انتهاء العبور ووقوف علامة القمة الصفراء، ثم سجّل القمة بإشارتها.","The remedy is procedural: wait for the crossing to end and the yellow peak marker to stand, then record the peak with its sign.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}

function steps15(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "المغناطيس قيد القياس: "+["أ","ب","ج"][sn.ix]+" من 3 مغناطيسات، ولكل مغناطيس صفوفه واستخراجه محفوظة كما تركتها، وإكمال أي مغناطيس واحد يكفي. هدفك ثابت الفيض K من ميل رسم |ε| ضد Nv.",
    "The magnet in use: "+["A","B","C"][sn.ix]+" of 3 magnets, and every magnet keeps its own preserved rows and extraction exactly as you left them, and completing any one magnet is enough. Your goal is the flux constant K from the slope of |ε| against Nv.")});
  var stageTxt;
  if(!sn.plugged)stageTxt=G(
    "قابس الملف خارج مقبسه فالجلفانومتر منفصل. وصّل القابس بلمسه أو من القائمة الجانبية، ثم اختر اللفات والسرعة ومرّر المغناطيس.",
    "The coil plug is out of its socket, so the galvanometer is disconnected. Connect the plug by tapping it or from the side menu, then choose the turns and speed and pass the magnet.");
  else if(sn.passing)stageTxt=G(
    "العربة تعبر الملف الآن والإبرة تقفز مع تغيّر الفيض. انتظر وقوف علامة القمة الصفراء عند القمة ثم سجّلها بإشارتها.",
    "The carriage is crossing the coil now and the needle jumps with the changing flux. Wait for the yellow peak marker to stand at the peak, then record it with its sign.");
  else if(sn.peak==null)stageTxt=G(
    "اللفات "+sn.N+" والسرعة "+sn.v.toFixed(1)+" m/s والقطب الداخل أولًا "+(sn.flip?"S":"N")+"، ولا قمة واقفة بعد. اضغط وسادة التمرير لإطلاق العربة عبر الملف.",
    "The turns are "+sn.N+", the speed "+sn.v.toFixed(1)+" m/s and the pole entering first is "+(sn.flip?"S":"N")+", and there is no standing peak yet. Press the launch pad to send the carriage through the coil.");
  else stageTxt=G(
    "قمة التمرير واقفة عند "+sn.peak+" mV للفات "+sn.N+" وسرعة "+sn.v.toFixed(1)+" m/s. سجّل القمة بإشارتها قبل تغيير أي إعداد."+(sn.counted<6?" التركيبة المقترحة التالية N = "+[100,200,300,400,500][sn.nextTap]+" وv = "+[0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1.0][sn.nextSpd].toFixed(1)+" m/s.":" التركيبات المقترحة كلها محسوبة."),
    "The pass peak stands at "+sn.peak+" mV for "+sn.N+" turns at "+sn.v.toFixed(1)+" m/s. Record the peak with its sign before changing any setting."+(sn.counted<6?" The next suggested combination is N = "+[100,200,300,400,500][sn.nextTap]+" and v = "+[0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1.0][sn.nextSpd].toFixed(1)+" m/s.":" All the suggested combinations are counted."));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej15?G(
    "آخر قياس رفضته "+gateName15(lastRej15.gate)+". "+gateRemedy15(lastRej15.gate),
    "Your last record was refused by "+gateName15(lastRej15.gate)+". "+gateRemedy15(lastRej15.gate))
    :G("لا قياس مرفوض أخيرًا. الصفوف المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والقابس خارج أو بلا تمرير مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording unplugged or without a pass is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "قيم Nv محسوبة "+sn.counted+" من 6، وصف قطب مقلوب "+(ex.gates.hasFlip?"محسوب":"غير محسوب بعد")+"، ومغناطيسات مكتملة "+sn.doneN+" من 3.",
    "Counted Nv values "+sn.counted+" of 6, a flipped-pole row "+(ex.gates.hasFlip?"counted":"not counted yet")+", and magnets complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل صف بلفّاته وسرعته وحاصل Nv وقمته وقطبه وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every row with its turns, speed, Nv product, peak, pole and status, counted or excluded with its cause beside it by name, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط |ε| يعطي K يساوي "+ex.K.toFixed(3)+" mV/(turn·m/s). افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of the |ε| line gives K of "+ex.K.toFixed(3)+" mV/(turn·m/s). Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط |ε| ضد Nv مرسومة من صفوفك، وخط الأصل يظهر مع النقاط الكافية. يفتح الاستخراج بست قيم Nv محسوبة بمدى 180 وبينها قيمة عند 350 أو أكثر وصف قطب مقلوب.",
       "Open the graph and extraction panel: the |ε| points against Nv are drawn from your rows, and the origin line appears with enough points. The extraction opens with six counted Nv values spanning 180, a value at 350 or more and a flipped-pole row among them.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت K للمغناطيس قيد القياس ويقارنه بالحقيقي ونسبة خطئه، وإكمال أي مغناطيس واحد يكفي.",
    "The finish button in the graph and extraction panel fixes K for the magnet in use and compares it with the true value and its percentage error, and completing any one magnet is enough.")});
  return steps;
}
function activeId15(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej15)return "reject";
  return "stage";
}
function sig15(sn){
  return [sn.ix,sn.plugged?1:0,sn.flip?1:0,sn.N,sn.v,sn.peak,sn.rowsN,sn.counted,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq15].join("|");
}
function scheduleGuide15(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide15(false);});
}
function renderGuide15(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap15();if(!sn)return;
  var sg=sig15(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps15(sn),act=activeId15(sn),actIx=0;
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
  var rb=document.getElementById("fs15OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide15(dir){
  var sn=snap15();if(!sn)return;
  var steps=steps15(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide15(true);
}
function openGuide15(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide15(true);
}
function closeGuide15(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide15(true);
}
function toggleGuide15(){
  if(!gEls)return;
  if(gOpen)closeGuide15("rail");else openGuide15();
}
function openPanel15(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip15(centre,shell){
  var strip=document.createElement("div");strip.className="fs15g-strip";strip.id="fs15Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs15g-img";
  var main=document.createElement("div");main.className="fs15g-main";
  var head=document.createElement("div");head.className="fs15g-head";
  var title=document.createElement("b");title.className="fs15g-title";
  var count=document.createElement("span");count.className="fs15g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs15g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs15g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs15g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs15g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs15g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs15g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs15g-btn fs15g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs15g-scrim";
  scrim.addEventListener("click",function(){closeGuide15("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide15(-1);});
  next.addEventListener("click",function(){navGuide15(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide15(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel15();});
  close.addEventListener("click",function(){closeGuide15("button");});
}
function ensureGuide15(){
  var shell=document.querySelector("#expStage .fs15-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs15OrbiBtn");
  if(rb&&!rb.getAttribute("data-g15")){
    rb.setAttribute("data-g15","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide15();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs15-centre");
  if(centre&&!centre.querySelector("#fs15Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip15(centre,shell);
    renderGuide15(true);
  }
  var stEl=document.getElementById("in3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide15();});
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
  if(!t||!t.closest||!t.closest("#in3Rec"))return;
  var sn0=snap15();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap15();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej15){lastRej15=null;rejSeq15++;}
      }else if(last&&last.cause){
        lastRej15={gate:last.cause,t:Date.now()};
        rejSeq15++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej15){lastRej15=null;rejSeq15++;}
    }
    else if(!sn1.finished){
      lastRej15={gate:!sn0.plugged?"unplugged":sn0.passing?"passing":(sn0.peak==null?"nopass":"repeat"),t:Date.now()};
      rejSeq15++;
    }
    else if(lastRej15){lastRej15=null;rejSeq15++;}
    scheduleGuide15();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide15();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide15();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide15("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#in3Rec"))scheduleGuide15();
});
try{ensureGuide15();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG15=applyLang;
    applyLang=function(l){
      var r=prevLangG15.apply(this,arguments);
      try{gSig="";ensureGuide15();renderGuide15(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
