
"use strict";
/* =====================================================================
   Exp 82 ONLY (Magnetism Batch 2): Orbi procedure guidance
   inside the Exp 82 magnetism workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 82 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej82=null,rejSeq82=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess82(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===82&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess82();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap82(){
  var s=sess82();if(!s)return null;
  var b=s.bench;
  if(typeof ca3Extract!=="function"||typeof ca3Smp!=="function"||typeof ca3State!=="function")return null;
  var sm=ca3Smp(b),ex=ca3Extract(sm.rows,sm),st=ca3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    power:st.power,tilt:st.tilt,shift:st.shift,I:st.I,x:st.x,B:st.B,
    nextX:st.nextX,
    rowsN:sm.rows.length,counted:ex.gates.distinct,
    progress:ex.gates.distinct,
    lastRow:sm.rows.length?sm.rows[sm.rows.length-1]:null,
    doneN:b.samples.filter(function(s2){return ca3Extract(s2.rows,s2).ok;}).length};
}
function gateName82(k){
  if(k==="repeat")return G("بوابة تكرار الموضع والتيار (محسوبان من قبل، فلا يضيفان نقطة جديدة للرسم)","the repeated position-and-current gate (already counted, so it adds no new point to the graph)");
  if(k==="tilted")return G("بوابة ميل مجس هول (المجس يقيس مركبة المجال على اتجاهه فقط)","the Hall-probe tilt gate (the probe measures only the field component along itself)");
  if(k==="shifted")return G("بوابة إزاحة المجس عن خط المحور (المجال خارج المحور مختلف حقًا عن قانون المحور)","the probe-shifted-off-axis gate (the off-axis field is genuinely different from the axis law)");
  if(k==="off")return G("بوابة المصدر المطفأ (لا مجال في الملف الدائري فلا قراءة تُسجَّل)","the supply-off gate (no field in the circular coil, so no reading to record)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الحالة)","the recording gate (the row was not accepted in this state)");
}
function gateRemedy82(k){
  if(k==="repeat")return G("العلاج إجرائي: هذا الموضع بهذا التيار محسوب من قبل. اسحب عربة المجس إلى موضع آخر متباعد على مسطرة المحور، فالنقاط المتباعدة هي ما يرسم الخريطة ويحدد ميل الخط.","The remedy is procedural: this position at this current is already counted. Drag the probe carriage to another well-spread position on the axis ruler, for well-spread points are what draw the map and fix the slope of the line.");
  if(k==="tilted")return G("العلاج إجرائي: أعد ميل مجس هول إلى صفر من مقبضه أو القائمة الجانبية، ثم اقرأ وسجّل.","The remedy is procedural: return the Hall-probe tilt to zero with its knob or from the side menu, then read and record.");
  if(k==="shifted")return G("العلاج إجرائي: أعد المجس إلى خط المحور بجسر الإزاحة أو من القائمة الجانبية، فقانون الرسم قانون المحور نفسه، ثم اقرأ وسجّل.","The remedy is procedural: return the probe to the axis line at the shift bridge or from the side menu, for the graph law is the axis law itself, then read and record.");
  if(k==="off")return G("العلاج إجرائي: شغّل المصدر بمفتاحه أو من القائمة الجانبية، ثم اقرأ وسجّل.","The remedy is procedural: switch the supply on with its rocker or from the side menu, then read and record.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}
function steps82(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الملف الدائري قيد القياس: "+["أ · 200 لفة · R = 4 cm","ب · 300 لفة · R = 5 cm","ج · 400 لفة · R = 6 cm"][sn.ix]+" من 3 ملفات، ولكل ملف صفوفه واستخراجه محفوظة كما تركتها، وإكمال أي ملف واحد يكفي. هدفك نصف القطر R من ميل رسم (b₀/b)⅔ ضد x².",
    "The circular coil in use: "+["A · 200 turns · R = 4 cm","B · 300 turns · R = 5 cm","C · 400 turns · R = 6 cm"][sn.ix]+" of 3 coils, and every coil keeps its own preserved rows and extraction exactly as you left them, and completing any one coil is enough. Your goal is the radius R from the slope of (b0/b) to the two thirds against x².")});
  var stageTxt;
  if(!sn.power)stageTxt=G(
    "المصدر مطفأ فلا مجال في الملف الدائري ومقياس المجس على الصفر. شغّل المصدر بمفتاحه أو من القائمة الجانبية، ثم اسحب العربة واقرأ وسجّل، وابدأ بالمركز لقيمة b₀.",
    "The supply is off, so there is no field in the circular coil and the probe meter reads zero. Switch the supply on with its rocker or from the side menu, then drag the carriage, read and record, starting at the centre for the b0 value.");
  else if(sn.tilt)stageTxt=G(
    "مجس هول مائل "+sn.tilt+"° فيقيس مركبة المجال على اتجاهه فقط وقراءته "+sn.B.toFixed(2)+" mT أقصر من الحقيقة. أعد الميل إلى صفر، ثم اقرأ وسجّل.",
    "The Hall probe is tilted "+sn.tilt+"°, so it measures only the field component along itself and its reading "+sn.B.toFixed(2)+" mT is shorter than the truth. Return the tilt to zero, then read and record.");
  else if(sn.shift)stageTxt=G(
    "المجس منزاح عن خط المحور فيقيس مجالًا خارج المحور مختلفًا حقًا عن قانون الرسم، وقراءته "+sn.B.toFixed(2)+" mT. أعده إلى خط المحور، ثم اقرأ وسجّل.",
    "The probe is shifted off the axis line, so it measures an off-axis field genuinely different from the graph law, reading "+sn.B.toFixed(2)+" mT. Return it to the axis line, then read and record.");
  else stageTxt=G(
    "المجس عند x = "+sn.x+" cm من المركز والتيار "+sn.I.toFixed(1)+" A والمجال "+sn.B.toFixed(2)+" mT. اقرأ الموضع على مسطرة المحور والمجال على مقياس المجس وسجّل الصف."+(sn.counted<9?" الموضع المقترح التالي "+sn.nextX+" cm.":" المواضع المقترحة كلها محسوبة."),
    "The probe stands at x = "+sn.x+" cm from the centre with current "+sn.I.toFixed(1)+" A and field "+sn.B.toFixed(2)+" mT. Read the position on the axis ruler and the field on the probe meter and record the row."+(sn.counted<9?" The next suggested position is "+sn.nextX+" cm.":" All the suggested positions are counted."));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej82?G(
    "آخر قياس رفضته "+gateName82(lastRej82.gate)+". "+gateRemedy82(lastRej82.gate),
    "Your last record was refused by "+gateName82(lastRej82.gate)+". "+gateRemedy82(lastRej82.gate))
    :G("لا قياس مرفوض أخيرًا. الصفوف المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والمصدر مطفأ مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording with the supply off is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "مواضع محسوبة "+sn.counted+" من 9، وملفات مكتملة "+sn.doneN+" من 3.",
    "Counted positions "+sn.counted+" of 9, and coils complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل صف بموضعه وتياره ومجاله وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every row with its position, current, field and status, counted or excluded with its cause beside it by name, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل خط (b₀/b)⅔ يعطي R يساوي "+ex.Rest.toFixed(2)+" cm. افتح لوحة الرسم والاستخراج لترى النقاط والخط وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the slope of the (b0/b) to the two thirds line gives R of "+ex.Rest.toFixed(2)+" cm. Open the graph and extraction panel to see the points, the line and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط (b₀/b)⅔ ضد x² مرسومة من صفوفك بعد قياس المركز، والخط يظهر مع النقاط الكافية. يفتح الاستخراج بتسعة مواضع محسوبة بمدى 20 cm بينها المركز وثلاثة على كل جانب وموضع عند 11 cm أو أكثر.",
       "Open the graph and extraction panel: the (b0/b) to the two thirds points against x² are drawn from your rows once the centre is measured, and the line appears with enough points. The extraction opens with nine counted positions spanning 20 cm among them the centre, three on each side and a position at 11 cm or more.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت R للملف قيد القياس ويقارنه بالمعلن ونسبة خطئه، وإكمال أي ملف واحد يكفي.",
    "The finish button in the graph and extraction panel fixes R for the coil in use and compares it with the stated radius and its percentage error, and completing any one coil is enough.")});
  return steps;
}
function activeId82(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej82)return "reject";
  return "stage";
}
function sig82(sn){
  return [sn.ix,sn.power?1:0,sn.tilt,sn.shift?1:0,sn.I,sn.x,sn.rowsN,sn.counted,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq82].join("|");
}
function scheduleGuide82(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide82(false);});
}
function renderGuide82(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap82();if(!sn)return;
  var sg=sig82(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps82(sn),act=activeId82(sn),actIx=0;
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
  var rb=document.getElementById("fs82OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide82(dir){
  var sn=snap82();if(!sn)return;
  var steps=steps82(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide82(true);
}
function openGuide82(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide82(true);
}
function closeGuide82(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide82(true);
}
function toggleGuide82(){
  if(!gEls)return;
  if(gOpen)closeGuide82("rail");else openGuide82();
}
function openPanel82(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip82(centre,shell){
  var strip=document.createElement("div");strip.className="fs82g-strip";strip.id="fs82Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs82g-img";
  var main=document.createElement("div");main.className="fs82g-main";
  var head=document.createElement("div");head.className="fs82g-head";
  var title=document.createElement("b");title.className="fs82g-title";
  var count=document.createElement("span");count.className="fs82g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs82g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs82g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs82g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs82g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs82g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs82g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs82g-btn fs82g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs82g-scrim";
  scrim.addEventListener("click",function(){closeGuide82("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide82(-1);});
  next.addEventListener("click",function(){navGuide82(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide82(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel82();});
  close.addEventListener("click",function(){closeGuide82("button");});
}
function ensureGuide82(){
  var shell=document.querySelector("#expStage .fs82-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs82OrbiBtn");
  if(rb&&!rb.getAttribute("data-g82")){
    rb.setAttribute("data-g82","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide82();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs82-centre");
  if(centre&&!centre.querySelector("#fs82Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip82(centre,shell);
    renderGuide82(true);
  }
  var stEl=document.getElementById("ca3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide82();});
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
  if(!t||!t.closest||!t.closest("#ca3Rec"))return;
  var sn0=snap82();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap82();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.lastRow;
      if(last&&last.counted){
        if(lastRej82){lastRej82=null;rejSeq82++;}
      }else if(last&&last.cause){
        lastRej82={gate:last.cause,t:Date.now()};
        rejSeq82++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej82){lastRej82=null;rejSeq82++;}
    }
    else if(!sn1.finished){
      lastRej82={gate:!sn0.power?"off":"repeat",t:Date.now()};
      rejSeq82++;
    }
    else if(lastRej82){lastRej82=null;rejSeq82++;}
    scheduleGuide82();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide82();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide82();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide82("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#ca3Rec"))scheduleGuide82();
});
try{ensureGuide82();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG82=applyLang;
    applyLang=function(l){
      var r=prevLangG82.apply(this,arguments);
      try{gSig="";ensureGuide82();renderGuide82(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
