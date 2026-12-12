
"use strict";
/* =====================================================================
   Exp 75 ONLY (Heat Batch 2): Orbi procedure guidance
   inside the melting point of wax workspace, mirroring the optics guides.
   It reads the bench state and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   true value is read for display. Only experiment 75 is
   affected; every other bench keeps its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej75=null,rejSeq75=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess75(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===75&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess75();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap75(){
  var s=sess75();if(!s)return null;
  var b=s.bench;
  if(typeof mp3Extract!=="function"||typeof mp3Smp!=="function"||typeof mp3State!=="function")return null;
  var sm=mp3Smp(b),ex=mp3Extract(sm.rows,sm),st=mp3State(b,sm);
  return {s:s,b:b,sm:sm,ex:ex,st:st,
    finished:!!s.finished,ix:b.ix||0,phase:sm.phase,flameIx:sm.flameIx,
    dispT:st.dispT,atMark:st.atMark,
    rowsN:sm.rows.length,counted:ex.gates.counted,
    progress:["setup","heating","cooling","done"].indexOf(sm.phase)+ex.gates.counted,
    doneN:b.samples.filter(function(s2){return mp3Extract(s2.rows,s2).ok;}).length};
}
function gateName75(k){
  if(k==="mark")return G("بوابة العلامة (الصفوف تُسجَّل عند علامات 30 s المتجمدة فقط)","the mark gate (rows are recorded at the held 30 s marks only)");
  if(k==="earlyout")return G("بوابة الإخراج المبكر (منحنى التسخين لم يتجاوز هضبة الانصهار بوضوح بعد)","the early-removal gate (the heating curve has not clearly passed the melting plateau yet)");
  if(k==="fierce")return G("بوابة اللهب العنيف (الهضبة منتشرة أبعد من نطاق الدرجة الواحدة فلا تُقرأ)","the fierce-flame gate (the plateau is spread beyond the one-degree band, so it cannot be read)");
  return G("بوابة التسجيل (الصف لم يُقبل في هذه الخطوة)","the recording gate (the row was not accepted in this step)");
}
function gateRemedy75(k){
  if(k==="mark")return G("العلاج إجرائي: انتظر علامة 30 s التالية حيث تتجمد الساعة والترمومتر، واقرأ وسجّل الصف.","The remedy is procedural: wait for the next 30 s mark, where the watch and thermometer freeze, then read and record the row.");
  if(k==="earlyout")return G("العلاج إجرائي: أكمل علامات التسخين حتى تتكون الهضبة ويتجاوزها المنحنى، ثم أخرج الأنبوب.","The remedy is procedural: complete the heating marks until the plateau forms and the curve passes it, then remove the tube.");
  if(k==="fierce")return G("العلاج إجرائي: اختر لهبًا لطيفًا أو متوسطًا بمقبض اللهب وابدأ أنبوبًا آخر من قائمة العينات لهضبة نظيفة.","The remedy is procedural: choose a gentle or medium flame with the flame knob and start another tube from the sample popover for a clean plateau.");
  return G("العلاج إجرائي: راجع خطوتك الحالية في شريط الحالة ثم سجّل.","The remedy is procedural: review your current step in the state strip, then record.");
}

function steps75(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الأنبوب قيد القياس: أنبوب شمع "+(sn.ix+1)+" من 3، ولكل أنبوب منحنياه وصفوفه محفوظة كما تركتها، وإكمال أي أنبوب واحد يكفي. هدفك نقطة انصهار الشمع من متوسط هضبتي التسخين والتبريد.",
    "The tube in use: wax tube "+(sn.ix+1)+" of 3, and every tube keeps its own preserved curves and rows exactly as you left them, and completing any one tube is enough. Your goal is the melting point of wax from the mean of the heating and cooling plateaus.")});
  var stageTxt;
  if(sn.phase==="setup")stageTxt=G(
    "اختر لهبًا لطيفًا أو متوسطًا بمقبض اللهب أو من القائمة الجانبية، فاللهب العنيف يتجاوز هضبة الانصهار ويفسدها، ثم اشعل الموقد بلمسه.",
    "Choose a gentle or medium flame with the flame knob or from the side menu, for the fierce flame overshoots the melting plateau and spoils it, then light the burner by tapping it.");
  else if(sn.phase==="heating")stageTxt=G(
    "الموقد مشتعل وحرارة الشمع "+sn.dispT.toFixed(1)+" °C بمقياس زمن ×٨. سجّل عند كل علامة 30 s حتى تتكون هضبة الانصهار ويتجاوزها المنحنى، ثم أخرج الأنبوب بلمسه. صفوف التسخين "+ex.gates.hRows+" من 10.",
    "The burner is lit and the wax temperature is "+sn.dispT.toFixed(1)+" °C at the x8 time scale. Record at each 30 s mark until the melting plateau forms and the curve passes it, then remove the tube by tapping it. Heating rows "+ex.gates.hRows+" of 10.");
  else if(sn.phase==="cooling")stageTxt=G(
    "الأنبوب خارج الحمّام والشمع يبرد وحرارته "+sn.dispT.toFixed(1)+" °C. سجّل عند كل علامة 30 s حتى تتكون هضبة التجمد ويتجاوزها المنحنى نزولًا. صفوف التبريد "+ex.gates.cRows+" من 8.",
    "The tube is out of the bath, the wax is cooling and its temperature is "+sn.dispT.toFixed(1)+" °C. Record at each 30 s mark until the freezing plateau forms and the curve passes it downward. Cooling rows "+ex.gates.cRows+" of 8.");
  else stageTxt=G(
    "اكتمل منحنى التسخين ومنحنى التبريد. افتح لوحة الرسم والاستخراج لترى الهضبتين ومتوسطهما.",
    "The heating curve and cooling curve are complete. Open the graph and extraction panel to see the two plateaus and their mean.");
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej75?G(
    "آخر قياس رفضته "+gateName75(lastRej75.gate)+". "+gateRemedy75(lastRej75.gate),
    "Your last record was refused by "+gateName75(lastRej75.gate)+". "+gateRemedy75(lastRej75.gate))
    :G("لا قياس مرفوض أخيرًا. التسجيل بعيدًا عن علامة 30 s أو إخراج الأنبوب قبل تجاوز الهضبة مرفوض وسببه مسمّى في التنبيه، واللهب العنيف ينشر الهضبة فيُرفض الاستخراج باسمه.",
       "No recent refused record. Recording away from a 30 s mark or removing the tube before passing the plateau is refused with its cause named in the toast, and the fierce flame spreads the plateau so the extraction is refused by name.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "صفوف تسخين "+ex.gates.hRows+" من 10 وتبريد "+ex.gates.cRows+" من 8، وهضبة التسخين "+(ex.gates.plateauH?"متكونة":"غير متكونة")+" وهضبة التبريد "+(ex.gates.plateauC?"متكونة":"غير متكونة")+"، وأنابيب مكتملة "+sn.doneN+" من 3.",
    "Heating rows "+ex.gates.hRows+" of 10 and cooling "+ex.gates.cRows+" of 8, the heating plateau "+(ex.gates.plateauH?"formed":"not formed")+" and the cooling plateau "+(ex.gates.plateauC?"formed":"not formed")+", and tubes complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل صف بمنحناه وزمنه وحرارة شمعه وحالته، واضغطة ثانية تقفله.",
    "Open the table with one tap from the tools rail: every row with its curve, time, wax temperature and status, a second tap closing it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: متوسط هضبة الانصهار "+ex.ph.mean.toFixed(1)+" °C وهضبة التجمد "+ex.pc.mean.toFixed(1)+" °C ونقطة الانصهار "+ex.Tm.toFixed(1)+" °C. افتح لوحة الرسم والاستخراج ثم اضغط زر الإنهاء.",
    "The extraction is open: the melting plateau mean is "+ex.ph.mean.toFixed(1)+" °C, the freezing plateau "+ex.pc.mean.toFixed(1)+" °C and the melting point "+ex.Tm.toFixed(1)+" °C. Open the graph and extraction panel, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: منحنى التسخين ومنحنى التبريد مرسومان من صفوفك وخطا الهضبتين يظهران مع تكونهما. يفتح الاستخراج بعشرة صفوف تسخين وثمانية تبريد وهضبة في كل منحنى واتفاق متوسطيهما في درجتين.",
       "Open the graph and extraction panel: the heating and cooling curves are drawn from your rows and the plateau lines appear as they form. The extraction opens with ten heating rows, eight cooling rows, a plateau on each curve and their means agreeing within two degrees.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت نقطة الانصهار للأنبوب قيد القياس ويقارنها بالمقبول 56.0 °C ونسبة خطئه، وإكمال أي أنبوب واحد يكفي.",
    "The finish button in the graph and extraction panel fixes the melting point for the tube in use and compares it with the accepted 56.0 °C and its percentage error, and completing any one tube is enough.")});
  return steps;
}
function activeId75(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej75)return "reject";
  return "stage";
}
function sig75(sn){
  return [sn.ix,sn.phase,sn.flameIx,sn.atMark?1:0,sn.rowsN,sn.counted,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq75].join("|");
}
function scheduleGuide75(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide75(false);});
}
function renderGuide75(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap75();if(!sn)return;
  var sg=sig75(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps75(sn),act=activeId75(sn),actIx=0;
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
  var rb=document.getElementById("fs75OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide75(dir){
  var sn=snap75();if(!sn)return;
  var steps=steps75(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide75(true);
}
function openGuide75(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide75(true);
}
function closeGuide75(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide75(true);
}
function toggleGuide75(){
  if(!gEls)return;
  if(gOpen)closeGuide75("rail");else openGuide75();
}
function openPanel75(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:100,button:0}));}catch(e){}
  });
}
function buildStrip75(centre,shell){
  var strip=document.createElement("div");strip.className="fs75g-strip";strip.id="fs75Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs75g-img";
  var main=document.createElement("div");main.className="fs75g-main";
  var head=document.createElement("div");head.className="fs75g-head";
  var title=document.createElement("b");title.className="fs75g-title";
  var count=document.createElement("span");count.className="fs75g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs75g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs75g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs75g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs75g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs75g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs75g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs75g-btn fs75g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs75g-scrim";
  scrim.addEventListener("click",function(){closeGuide75("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide75(-1);});
  next.addEventListener("click",function(){navGuide75(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide75(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel75();});
  close.addEventListener("click",function(){closeGuide75("button");});
}
function ensureGuide75(){
  var shell=document.querySelector("#expStage .fs75-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs75OrbiBtn");
  if(rb&&!rb.getAttribute("data-g75")){
    rb.setAttribute("data-g75","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide75();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs75-centre");
  if(centre&&!centre.querySelector("#fs75Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip75(centre,shell);
    renderGuide75(true);
  }
  var stEl=document.getElementById("mp3State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide75();});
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
  if(!t||!t.closest||!t.closest("#mp3Rec"))return;
  var sn0=snap75();if(!sn0)return;
  var preN=sn0.rowsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap75();if(!sn1)return;
    if(sn1.rowsN>preN){
      var last=sn1.sm.rows[sn1.sm.rows.length-1];
      if(last&&last.counted){
        if(lastRej75){lastRej75=null;rejSeq75++;}
      }else if(last&&last.cause){
        lastRej75={gate:last.cause,t:Date.now()};
        rejSeq75++;
      }
    }
    else if(sn1.progress>sn0.progress){
      if(lastRej75){lastRej75=null;rejSeq75++;}
    }
    else if(!sn1.finished){
      lastRej75={gate:sn0.flameIx===2?"fierce":"mark",t:Date.now()};
      rejSeq75++;
    }
    else if(lastRej75){lastRej75=null;rejSeq75++;}
    scheduleGuide75();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide75();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide75();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide75("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#mp3Rec"))scheduleGuide75();
});
try{ensureGuide75();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG75=applyLang;
    applyLang=function(l){
      var r=prevLangG75.apply(this,arguments);
      try{gSig="";ensureGuide75();renderGuide75(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
