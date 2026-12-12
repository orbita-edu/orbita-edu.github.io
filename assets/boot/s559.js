
"use strict";
/* =====================================================================
   Exp 49 ONLY (Magnetism Batch 2): Orbi procedure guidance
   inside the Exp 49 magnetism workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 49 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej49=null,rejSeq49=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess49(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===49&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess49();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap49(){
  var s=sess49();if(!s)return null;
  var b=s.bench;
  if(typeof ef3Extract!=="function"||typeof ef3Smp!=="function"||typeof ef3State!=="function")return null;
  var sm=ef3Smp(b),ex=ef3Extract(b,sm),st=ef3State(b,sm);
  var dipRows=b.dipRows||[];
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,
    stage:st.stage,phi:st.phi,dipDisp:st.dipDisp,N:st.N,
    watch:st.watch,running:st.running,nextPhi:st.nextPhi,nextN:st.nextN,
    rowsN:dipRows.length+sm.rows.length,
    counted:ex.gates.dipDistinct+ex.gates.timeDistinct,
    progress:ex.gates.dipDistinct+ex.gates.timeDistinct,
    lastRow:st.stage==="dip"?(dipRows.length?dipRows[dipRows.length-1]:null)
      :(sm.rows.length?sm.rows[sm.rows.length-1]:null),
    doneN:b.samples.filter(function(s2){return ef3Extract(b,s2).ok;}).length};
}
function gateName49(k){
  if(k==="repeat")return G("بوابة تكرار السمت أو العدد (محسوب من قبل، فلا يضيف نقطة جديدة للرسم)","the repeated azimuth-or-count gate (already counted, so it adds no new point to the graph)");
  if(k==="miscount")return G("بوابة العدّ الناقص أو الزائد (الزمن المسجل لا يناسب عدد الذبذبات المعلن)","the miscount gate (the recorded time does not match the stated oscillation count)");
  if(k==="running")return G("بوابة ساعة الإيقاف الجارية (الزمن لم يكتمل بعد فلا صف يُسجَّل)","the stopwatch-running gate (the time is not complete yet, so no row is recorded)");
  if(k==="notime")return G("بوابة غياب الزمن (لا توقيت واقف يُسجَّل بعد)","the no-time gate (no standing timing to record yet)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الحالة)","the recording gate (the row was not accepted in this state)");
}
function gateRemedy49(k){
  if(k==="repeat")return G("العلاج إجرائي: هذا السمت أو العدد محسوب من قبل. اختر سمتًا آخر متباعدًا أو عددًا آخر متباعدًا، فالنقاط المتباعدة هي ما يحدد ميل الخطين.","The remedy is procedural: this azimuth or count is already counted. Choose another well-spread azimuth or another well-spread count, for well-spread points are what fix the slopes of the two lines.");
  if(k==="miscount")return G("العلاج إجرائي: أعد التوقيت وعدّ ذبذبة كاملة كل عودة للمغناطيس إلى عبور خط الزوال نفسه، وأوقف الساعة عند إتمام العدد بالضبط، ثم سجّل.","The remedy is procedural: time again, counting one full oscillation at each return of the magnet to the same meridian crossing, stop the watch exactly at the completion of the count, then record.");
  if(k==="running")return G("العلاج إجرائي: دع ساعة الإيقاف تجري حتى إتمام العدد المستهدف وأوقفها بلمسها، ثم سجّل الزمن الواقف.","The remedy is procedural: let the stopwatch run to the completion of the target count and stop it by tapping it, then record the standing time.");
  if(k==="notime")return G("العلاج إجرائي: وقّت أولًا بلمس ساعة الإيقاف عند عبور المغناطيس خط الزوال وإيقافها عند إتمام العدد، ثم سجّل.","The remedy is procedural: time first by tapping the stopwatch at the magnet's meridian crossing and stopping it at the completion of the count, then record.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}
function steps49(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "المغناطيس قيد القياس: "+["أ · m = 0.90 A·m²","ب · m = 0.60 A·m²","ج · m = 1.35 A·m²"][sn.ix]+" من 3 مغناطيسات، وصفوف الميل مشتركة وأزمنة كل مغناطيس محفوظة كما تركتها، وإكمال الميل مع أي مغناطيس واحد يكفي. هدفك مجال الأرض الكلي B من ميلَي cot δ′ والزمن.",
    "The magnet in use: "+["A · m = 0.90 A·m²","B · m = 0.60 A·m²","C · m = 1.35 A·m²"][sn.ix]+" of 3 magnets, with the dip rows shared and every magnet keeping its own preserved timings exactly as you left them, and completing the dip with any one magnet is enough. Your goal is the Earth's total field B from the cot δ′ and time slopes.")});
  var stageTxt;
  if(sn.stage==="dip")stageTxt=G(
    "مرحلة الميل: دائرة الميل عند سمت "+sn.phi+"° والميل الظاهري على التدريج "+sn.dipDisp.toFixed(1)+"°. اقرأ التدريج المطبوع لأقرب نصف درجة وسجّل الصف."+(ex.gates.dipDistinct<6?" السمت المقترح التالي "+sn.nextPhi+"°.":" السمتات المقترحة كلها محسوبة، انتقل لمرحلة التوقيت."),
    "The dip stage: the dip circle stands at azimuth "+sn.phi+"° with apparent dip "+sn.dipDisp.toFixed(1)+"° on the scale. Read the printed scale to the nearest half degree and record the row."+(ex.gates.dipDistinct<6?" The next suggested azimuth is "+sn.nextPhi+"°.":" All the suggested azimuths are counted; move to the timing stage."));
  else if(sn.running)stageTxt=G(
    "مرحلة التوقيت: ساعة الإيقاف جارية نحو "+sn.N+" ذبذبة والزمن الواقف "+sn.watch.toFixed(1)+" s. عدّ ذبذبة كاملة كل عودة للمغناطيس إلى عبور خط الزوال نفسه، وأوقف الساعة بلمسها عند إتمام العدد بالضبط.",
    "The timing stage: the stopwatch is running toward "+sn.N+" oscillations with standing time "+sn.watch.toFixed(1)+" s. Count one full oscillation at each return of the magnet to the same meridian crossing, and stop the watch by tapping it exactly at the completion of the count.");
  else stageTxt=G(
    "مرحلة التوقيت: العدد المستهدف "+sn.N+" ذبذبة والزمن الواقف "+sn.watch.toFixed(1)+" s. المس ساعة الإيقاف لحظة عبور المغناطيس خط الزوال، أو سجّل الزمن الواقف إن أتممت التوقيت."+(ex.gates.timeDistinct<6?" العدد المقترح التالي "+sn.nextN+".":" الأعداد المقترحة كلها محسوبة."),
    "The timing stage: the target count is "+sn.N+" oscillations with standing time "+sn.watch.toFixed(1)+" s. Tap the stopwatch at the instant the magnet crosses the meridian, or record the standing time if you completed the timing."+(ex.gates.timeDistinct<6?" The next suggested count is "+sn.nextN+".":" All the suggested counts are counted."));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej49?G(
    "آخر قياس رفضته "+gateName49(lastRej49.gate)+". "+gateRemedy49(lastRej49.gate),
    "Your last record was refused by "+gateName49(lastRej49.gate)+". "+gateRemedy49(lastRej49.gate))
    :G("لا قياس مرفوض أخيرًا. الصفوف المستبعدة تظهر في الجدول وسببها بجانبها باسمه، والتسجيل والساعة جارية أو قبل التوقيت مرفوض وسببه مسمّى في التنبيه.",
       "No recent refused record. Excluded rows appear in the table with their cause beside them by name, and recording while the watch runs or before timing is refused with its cause named in the toast.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "سمتات ميل محسوبة "+ex.gates.dipDistinct+" من 6، وأعداد توقيت محسوبة "+ex.gates.timeDistinct+" من 6، ومغناطيسات مكتملة "+sn.doneN+" من 3.",
    "Counted dip azimuths "+ex.gates.dipDistinct+" of 6, counted timing counts "+ex.gates.timeDistinct+" of 6, and magnets complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: جدول الميل بسمتاته وميله الظاهري وجدول التوقيت بأعداده وأزمنته، وكل صف حالته بجانبه محسوبًا أو مستبعدًا وسببه باسمه، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: the dip table with its azimuths and apparent dips and the timing table with its counts and times, every row with its status beside it, counted or excluded with its cause by name, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: ميل cot δ′ يعطي δ يساوي "+ex.dipEst.toFixed(1)+"° وميل الزمن يعطي T يساوي "+ex.T.toFixed(3)+" s فالمجال الكلي B يساوي "+ex.B.toFixed(1)+" µT. افتح لوحة الرسم والاستخراج لترى النقاط والخطين وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the cot δ′ slope gives δ of "+ex.dipEst.toFixed(1)+"° and the time slope gives T of "+ex.T.toFixed(3)+" s, so the total field B is "+ex.B.toFixed(1)+" µT. Open the graph and extraction panel to see the points, the two lines and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط cot δ′ ضد cos φ ونقاط الزمن ضد العدد مرسومة من صفوفك، والخطان يظهران مع النقاط الكافية. يفتح الاستخراج بستة سمتات بينها خط الزوال وسمت بعيد وستة أعداد بمدى 12 وبينها عدد عند 18 أو أكثر.",
       "Open the graph and extraction panel: the cot δ′ points against cos φ and the time points against count are drawn from your rows, and the two lines appear with enough points. The extraction opens with six azimuths among them the meridian and a far azimuth and six counts spanning 12 with a count at 18 or more among them.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت B للمغناطيس قيد القياس ويقارنه بالمقبول ونسبة خطئه، وإكمال الميل مع أي مغناطيس واحد يكفي.",
    "The finish button in the graph and extraction panel fixes B for the magnet in use and compares it with the accepted value and its percentage error, and completing the dip with any one magnet is enough.")});
  return steps;
}
function activeId49(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej49)return "reject";
  return "stage";
}
function sig49(sn){
  return [sn.ix,sn.stage,sn.phi,sn.N,sn.running?1:0,sn.rowsN,sn.counted,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq49].join("|");
}
function scheduleGuide49(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide49(false);});
}
function renderGuide49(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap49();if(!sn)return;
  var sg=sig49(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps49(sn),act=activeId49(sn),actIx=0;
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
  var rb=document.getElementById("fs49OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide49(dir){
  var sn=snap49();if(!sn)return;
  var steps=steps49(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide49(true);
}
function openGuide49(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide49(true);
}
function closeGuide49(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide49(true);
}
function toggleGuide49(){
  if(!gEls)return;
  if(gOpen)closeGuide49("rail");else openGuide49();
}
function openPanel49(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip49(centre,shell){
  var strip=document.createElement("div");strip.className="fs49g-strip";strip.id="fs49Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs49g-img";
  var main=document.createElement("div");main.className="fs49g-main";
  var head=document.createElement("div");head.className="fs49g-head";
  var title=document.createElement("b");title.className="fs49g-title";
  var count=document.createElement("span");count.className="fs49g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs49g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs49g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs49g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs49g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs49g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs49g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs49g-btn fs49g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs49g-scrim";
  scrim.addEventListener("click",function(){closeGuide49("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide49(-1);});
  next.addEventListener("click",function(){navGuide49(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide49(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel49();});
  close.addEventListener("click",function(){closeGuide49("button");});
}
function ensureGuide49(){
  var shell=document.querySelector("#expStage .fs49-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs49OrbiBtn");
  if(rb&&!rb.getAttribute("data-g49")){
    rb.setAttribute("data-g49","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide49();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs49-centre");
  if(centre&&!centre.querySelector("#fs49Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip49(centre,shell);
    renderGuide49(true);
  }
  var stEl=document.getElementById("ef3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide49();});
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
  if(!t||!t.closest||!t.closest("#ef3Rec"))return;
  var sn0=snap49();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap49();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.lastRow;
      if(last&&last.counted){
        if(lastRej49){lastRej49=null;rejSeq49++;}
      }else if(last&&last.cause){
        lastRej49={gate:last.cause,t:Date.now()};
        rejSeq49++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej49){lastRej49=null;rejSeq49++;}
    }
    else if(!sn1.finished){
      lastRej49={gate:sn0.stage==="timing"&&sn0.running?"running":sn0.stage==="timing"&&!sn0.watch?"notime":"repeat",t:Date.now()};
      rejSeq49++;
    }
    else if(lastRej49){lastRej49=null;rejSeq49++;}
    scheduleGuide49();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide49();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide49();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide49("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#ef3Rec"))scheduleGuide49();
});
try{ensureGuide49();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG49=applyLang;
    applyLang=function(l){
      var r=prevLangG49.apply(this,arguments);
      try{gSig="";ensureGuide49();renderGuide49(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
