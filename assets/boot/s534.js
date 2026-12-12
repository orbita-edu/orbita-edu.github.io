
"use strict";
/* =====================================================================
   Exp 13 ONLY (Magnetism Batch 1): Orbi procedure guidance
   inside the Exp 13 magnetism workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 13 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej13=null,rejSeq13=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess13(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===13&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess13();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap13(){
  var s=sess13();if(!s)return null;
  var b=s.bench;
  if(typeof wf3Extract!=="function"||typeof wf3Smp!=="function"||typeof wf3State!=="function")return null;
  var sm=wf3Smp(b),ex=wf3Extract(sm.rows,sm),st=wf3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    power:st.power,rev:st.rev,I:st.I,theta:st.theta,nextDet:st.nextDet,
    rowsN:sm.rows.length,counted:ex.gates.distinct,
    progress:ex.gates.distinct,
    doneN:b.samples.filter(function(s2){return wf3Extract(s2.rows,s2).ok;}).length};
}
function gateName13(k){
  if(k==="repeat")return G("بوابة تكرار التيار والاتجاه (محسوبان من قبل، فلا يضيفان نقطة جديدة للرسم)","the repeated current-and-direction gate (already counted, so it adds no new point to the graph)");
  if(k==="off")return G("بوابة المصدر المطفأ (لا تيار في السلك فلا انحراف يُقاس)","the supply-off gate (no current in the wire, so no deflection to measure)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الحالة)","the recording gate (the row was not accepted in this state)");
}
function gateRemedy13(k){
  if(k==="repeat")return G("العلاج إجرائي: هذا التيار في هذا الاتجاه محسوب من قبل. اختر موضعًا آخر للممسحة أو اقلب جسر العكس، فالنقاط المتباعدة هي ما يحدد ميل الخط.","The remedy is procedural: this current in this direction is already counted. Choose another wiper detent or flip the reversing bridge, for well-spread points are what fix the slope of the line.");
  if(k==="off")return G("العلاج إجرائي: شغّل المصدر بمفتاحه أو من القائمة الجانبية، ثم اقرأ الأميتر والمنقلة وسجّل.","The remedy is procedural: switch the supply on with its rocker or from the side menu, then read the ammeter and protractor and record.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}

function steps13(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "البعد قيد القياس: "+(sn.sm.r*100).toFixed(1)+" cm من 3 أبعاد، ولكل بعد صفوفه واستخراجه محفوظة كما تركتها، وإكمال أي بعد واحد يكفي. هدفك المركبة الأفقية لمجال الأرض Bh من ميل رسم tan θ ضد I.",
    "The distance in use: "+(sn.sm.r*100).toFixed(1)+" cm of 3 distances, and every distance keeps its own preserved rows and extraction exactly as you left them, and completing any one distance is enough. Your goal is the horizontal component of the Earth's field Bh from the slope of tan θ against I.")});
  var stageTxt;
  if(!sn.power)stageTxt=G(
    "المصدر مطفأ فلا تيار في السلك والإبرة على الشمال. شغّل المصدر بمفتاحه أو من القائمة الجانبية، ثم اسحب ممسحة الريوستات إلى تيار واقرأ وسجّل.",
    "The supply is off, so there is no current in the wire and the needle stands at north. Switch the supply on with its rocker or from the side menu, then drag the rheostat wiper to a current, read and record.");
  else stageTxt=G(
    "التيار "+sn.I.toFixed(2)+" A "+(sn.rev?"عكسي":"أمامي")+" والإبرة منحرفة "+sn.theta+"° عن الشمال. اقرأ الأميتر والمنقلة وسجّل الصف."+(sn.counted<6?" التيار المقترح التالي "+[0.4,0.8,1.2,1.6,2.0,2.4,2.8,3.2][sn.nextDet].toFixed(2)+" A.":" التيارات المقترحة كلها محسوبة."),
    "The current is "+sn.I.toFixed(2)+" A "+(sn.rev?"reversed":"forward")+" and the needle deflects "+sn.theta+"° from north. Read the ammeter and protractor and record the row."+(sn.counted<6?" The next suggested current is "+[0.4,0.8,1.2,1.6,2.0,2.4,2.8,3.2][sn.nextDet].toFixed(2)+" A.":" All the suggested currents are counted."));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej13?G(
    "آخر قياس رفضته "+gateName13(lastRej13.gate)+". "+gateRemedy13(lastRej13.gate),
    "Your last record was refused by "+gateName13(lastRej13.gate)+". "+gateRemedy13(lastRej13.gate))
    :G("لا قياس مرفوض أخيرًا. الصفوف المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والمصدر مطفأ مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording with the supply off is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "تيارات محسوبة "+sn.counted+" من 6، وصف عكسي "+(ex.gates.hasRev?"محسوب":"غير محسوب بعد")+"، وأبعاد مكتملة "+sn.doneN+" من 3.",
    "Counted currents "+sn.counted+" of 6, a reversed row "+(ex.gates.hasRev?"counted":"not counted yet")+", and distances complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل صف بتياره وانحرافه وظلّه واتجاهه وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every row with its current, deflection, tangent, direction and status, counted or excluded with its cause beside it by name, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط tan θ يعطي Bh يساوي "+ex.Bh.toFixed(2)+" µT. افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of the tan θ line gives Bh of "+ex.Bh.toFixed(2)+" µT. Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط tan θ ضد I مرسومة من صفوفك، وخط الأصل يظهر مع النقاط الكافية. يفتح الاستخراج بستة تيارات محسوبة بمدى 2.0 A وبينها صف عكسي.",
       "Open the graph and extraction panel: the tan θ points against I are drawn from your rows, and the origin line appears with enough points. The extraction opens with six counted currents spanning 2.0 A and a reversed row among them.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت Bh للبعد قيد القياس ويقارنه بالحقيقي في جلستك ونسبة خطئه، وإكمال أي بعد واحد يكفي.",
    "The finish button in the graph and extraction panel fixes Bh for the distance in use and compares it with the true value in your session and its percentage error, and completing any one distance is enough.")});
  return steps;
}
function activeId13(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej13)return "reject";
  return "stage";
}
function sig13(sn){
  return [sn.ix,sn.power?1:0,sn.rev?1:0,sn.I,sn.rowsN,sn.counted,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq13].join("|");
}
function scheduleGuide13(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide13(false);});
}
function renderGuide13(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap13();if(!sn)return;
  var sg=sig13(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps13(sn),act=activeId13(sn),actIx=0;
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
  var rb=document.getElementById("fs13OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide13(dir){
  var sn=snap13();if(!sn)return;
  var steps=steps13(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide13(true);
}
function openGuide13(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide13(true);
}
function closeGuide13(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide13(true);
}
function toggleGuide13(){
  if(!gEls)return;
  if(gOpen)closeGuide13("rail");else openGuide13();
}
function openPanel13(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip13(centre,shell){
  var strip=document.createElement("div");strip.className="fs13g-strip";strip.id="fs13Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs13g-img";
  var main=document.createElement("div");main.className="fs13g-main";
  var head=document.createElement("div");head.className="fs13g-head";
  var title=document.createElement("b");title.className="fs13g-title";
  var count=document.createElement("span");count.className="fs13g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs13g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs13g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs13g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs13g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs13g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs13g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs13g-btn fs13g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs13g-scrim";
  scrim.addEventListener("click",function(){closeGuide13("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide13(-1);});
  next.addEventListener("click",function(){navGuide13(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide13(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel13();});
  close.addEventListener("click",function(){closeGuide13("button");});
}
function ensureGuide13(){
  var shell=document.querySelector("#expStage .fs13-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs13OrbiBtn");
  if(rb&&!rb.getAttribute("data-g13")){
    rb.setAttribute("data-g13","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide13();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs13-centre");
  if(centre&&!centre.querySelector("#fs13Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip13(centre,shell);
    renderGuide13(true);
  }
  var stEl=document.getElementById("wf3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide13();});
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
  if(!t||!t.closest||!t.closest("#wf3Rec"))return;
  var sn0=snap13();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap13();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej13){lastRej13=null;rejSeq13++;}
      }else if(last&&last.cause){
        lastRej13={gate:last.cause,t:Date.now()};
        rejSeq13++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej13){lastRej13=null;rejSeq13++;}
    }
    else if(!sn1.finished){
      lastRej13={gate:!sn0.power?"off":"repeat",t:Date.now()};
      rejSeq13++;
    }
    else if(lastRej13){lastRej13=null;rejSeq13++;}
    scheduleGuide13();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide13();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide13();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide13("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#wf3Rec"))scheduleGuide13();
});
try{ensureGuide13();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG13=applyLang;
    applyLang=function(l){
      var r=prevLangG13.apply(this,arguments);
      try{gSig="";ensureGuide13();renderGuide13(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
