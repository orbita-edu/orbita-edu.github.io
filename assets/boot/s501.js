
"use strict";
/* =====================================================================
   Exp 96 ONLY (Lab System V2, optics expansion): Orbi
   procedure guidance inside the Airyon rings workspace,
   mirroring the Exp 92 and 94 guides. It reads the bench
   state (stage, state (counted focal lengths, fitted lens, last rejected
   record and its gate cause) and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   radius of curvature or true value is read for display.
   Only experiment 96 is affected; every other bench keeps
   its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej96=null,rejSeq96=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess96(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===96&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess96();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap96(){
  var s=sess96();if(!s)return null;
  var b=s.bench;
  if(typeof airyExtract!=="function"||typeof airy2Smp!=="function")return null;
  var sm=airy2Smp(b),ex=airyExtract(sm.runs,LAB_AIRY.SAMPLES[sm.ix0]);
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    power:!!b.power,on:!!b.power,f:sm.f,
    nextF:(typeof airyNextF==="function")?airyNextF(sm):300,
    runsN:sm.runs.length,counted:ex.gates.distinct,hasLong:ex.gates.hasLong,
    doneN:b.samples.filter(function(s2){return airyExtract(s2.runs,LAB_AIRY.SAMPLES[s2.ix0]).ok;}).length};
}
function gateName96(k){
  if(k==="offring")return G("بوابة الحلقة المظلمة (علامة لم تقف على قلب أول حلقة مظلمة، فالمسافة بين العلامتين ليست قطر الحلقة)","the dark-ring gate (a marker did not stand on the heart of the first dark ring, so the distance between the markers is not the ring diameter)");
  if(k==="bright")return G("بوابة الحلقة المضيئة (علامة وقفت على أول حلقة مضيئة، وقانون القطر 2.44λf على d للحلقة المظلمة الأولى وحدها)","the bright-ring gate (a marker stood on the first bright ring, and the diameter law 2.44 lambda f over d belongs to the first dark ring alone)");
  if(k==="repeat")return G("بوابة تكرار البعد البؤري (هذا البعد محسوب في جدولك من قبل، وتكراره لا يضيف نقطة جديدة للخط)","the repeated focal length gate (this focal length is already counted in your table, and repeating it adds no new point to the line)");
  if(k==="swap")return G("بوابة تقاطع العلامتين (علامة لم تقف على جانبها من المركز، فلا قطر بين العلامتين)","the crossed-markers gate (a marker did not stand on its own side of the centre, so there is no diameter between the markers)");
  if(k==="nopattern")return G("بوابة غياب النمط (الليزر مطفأ، فلا نمط آيري على وجه الشاشة والتسجيل مرفوض)","the no-pattern gate (the laser is off, so there is no Airy pattern on the screen face and recording is refused)");
  return G("بوابة امتلاء جدول الفتحة (بلغت الفتحة حدها الأقصى من القياسات)","the aperture table limit gate (the aperture has reached its maximum number of rows)");



}
function gateRemedy96(k){
  if(k==="offring"||k==="bright")return G("العلاج إجرائي: اسحب كل علامة بيدك ببطء حتى تستقر على أظلم نقطة في الحلقة السوداء المحيطة بالقرص المركزي من جانبها، لا على الحلقة المضيئة التي بعدها، ثم سجّل.","The remedy is procedural: drag each marker by hand slowly until it rests on the darkest point of the black ring surrounding the central disc on its own side, not on the bright ring beyond it, then record.");
  if(k==="repeat")return G("العلاج إجرائي: ركّب عدسة بعد بؤري آخر من الرف أو اسحب الشاشة إلى محطته، وقِس قطر الحلقة عنده، حتى أربعة أبعاد محسوبة منها الأطول.","The remedy is procedural: fit a lens of another focal length from the rack or drag the screen to its station, and measure the ring diameter there, to four counted focal lengths including the longest.");
  if(k==="swap")return G("العلاج إجرائي: العلامة اليسرى على يسار المركز على قلب أول حلقة مظلمة، واليمنى على يمينه على الحلقة نفسها، فالقطر هو اليمنى ناقص اليسرى.","The remedy is procedural: the left marker left of the centre on the heart of the first dark ring, and the right marker right of it on the same ring, so the diameter is the right minus the left.");
  if(k==="nopattern")return G("العلاج إجرائي: شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية حتى يظهر نمط آيري، ثم قِس وسجّل.","The remedy is procedural: switch the laser power on at the bench switches in the side menu or at the supply rocker until the Airy pattern stands, then measure and record.");
  return G("العلاج إجرائي: افتح جدول الفتحة من شريط الأدوات واحذف قياسًا لا تحتاجه، أو امسح قياسات الفتحة وابدأ من جديد، ثم سجّل.","The remedy is procedural: open the aperture table from the tools rail and delete a row you do not need, or clear the rows of the aperture and start afresh, then record.");


}
function steps96(sn){
  var ex=sn.ex,sm=sn.sm;
  var names=(typeof LANG!=="undefined"&&LANG==="en")?["Aperture A","Aperture B","Aperture C"]:["فتحة أ","فتحة ب","فتحة ج"];
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الفتحة قيد القياس: "+names[sn.ix]+" بطول موجي معلن 532 nm، الفتحة "+(sn.ix+1)+" من 3، ولكل فتحة قياساتها وعدستها المركّبة ومواضع علامتيها واستخراجها المحفوظة وحدها، وقطرها مخفي حتى الاستخراج، وإكمال أي فتحة واحدة يكفي هدف التجربة.",
    "The aperture in use: "+names[sn.ix]+" of stated wavelength 532 nm, aperture "+(sn.ix+1)+" of 3, and every aperture keeps its own preserved rows, fitted lens, marker positions and extraction, with its diameter hidden until the extraction, and completing any one aperture satisfies the goal of the experiment.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: قياسات الفتحة "+(sn.ix+1)+" المسجلة "+sn.runsN+"، منها أبعاد بؤرية محسوبة "+sn.counted+". ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the recorded rows of aperture "+(sn.ix+1)+" are "+sn.runsN+", of which "+sn.counted+" are counted focal lengths. To redo it, leave the lab and enter the experiment afresh.")});
  }else if(!sn.power){
    steps.push({id:"stage",txt:G(
      "خطوة التشغيل: طاقة الليزر مطفأة الآن، فلا نمط آيري على وجه الشاشة والتسجيل مرفوض. شغّلها من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد حتى يظهر النمط بحلقاته.",
      "The switching-on step: the laser power is off now, so there is no Airy pattern on the screen face and recording is refused. Switch it on at the bench switches in the side menu or at the supply rocker in the scene until the pattern with its rings stands.")});
  }else if(ex.ok){
    steps.push({id:"stage",txt:G(
      "بيانات هذه الفتحة مكتملة: عندك "+sn.counted+" أبعاد بؤرية محسوبة منها الأطول من قياساتك واستخراجها مفتوح في لوحة الرسم والاستخراج. وبعد بؤري آخر محسوب يقوّي الميل أكثر.",
      "The data of this aperture is complete: you hold "+sn.counted+" counted focal lengths including the longest from your measurements and its extraction is open in the graph and extraction panel. Another counted focal length strengthens the slope further.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة القياس: العدسة المركّبة f تساوي "+sn.f+" mm والبعد البؤري التالي المقترح f تساوي "+sn.nextF+" mm. ركّب عدسته من الرف بلمسها أو اسحب عربة الشاشة إلى محطته على السكة، ثم اسحب العلامتين بيدك حتى تقف كل واحدة على قلب أول حلقة مظلمة من جانبها، واقرأ المسطرة المكبرة واضغط زر التسجيل، فالمسافة بين العلامتين هي قطر الحلقة.",
      "The measuring step: the fitted lens is f equals "+sn.f+" mm and the next focal length suggested is f equals "+sn.nextF+" mm. Fit its lens from the rack by tapping it or drag the screen carriage to its station on the rail, then drag the markers by hand until each stands on the heart of the first dark ring on its own side, read the magnified ruler and press the record button, the distance between the markers being the ring diameter.")});
  }





  if(lastRej96){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل في هذه الفتحة لم تُحسَب في الاستخراج، والسبب هو سبب البوابة نفسها: "+gateName96(lastRej96.gate)+". "+gateRemedy96(lastRej96.gate),
      "The last record press in this aperture did not count in the extraction, and the reason is the gate's own: "+gateName96(lastRej96.gate)+". "+gateRemedy96(lastRej96.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم الفتحة "+(sn.ix+1)+": قياسات مسجلة "+sn.runsN+"، منها أبعاد بؤرية محسوبة "+sn.counted+" من 4"+(sn.hasLong?" والأطول محسوب":" والأطول f تساوي 600 mm لم يُحسب بعد")+"، والاستخراج "+(ex.ok?"مفتوح من قياساتك":"مقفول حتى تكتمل الأبعاد الأربعة منها الأطول")+"، وعينات مكتملة "+sn.doneN+" من 3 ويكفي أي واحدة.",
    "Progress of aperture "+(sn.ix+1)+": recorded rows "+sn.runsN+", of which "+sn.counted+" are counted focal lengths of the 4"+(sn.hasLong?" with the longest counted":" with the longest, f equals 600 mm, not counted yet")+", and the extraction is "+(ex.ok?"open from your rows":"locked until the four focal lengths including the longest are complete")+", with "+sn.doneN+" of 3 samples complete and any one enough.")});
  if(sn.runsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.runsN+" من قياسات هذه الفتحة في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل قياس ببعده البؤري وموضعي علامتيه وقطر حلقته وحالته، فالمستبعد مكتوب بجانبه سبب استبعاده باسمه، واحذف أي قياس لا تريده بزر الحذف بجانبه.",
      "You have "+sn.runsN+" of the rows of this aperture in the table: open the Table panel from the tools rail and review every row with its focal length, its two marker positions, its ring diameter and its status, for every excluded one has its exclusion cause written beside it by name, and delete any row you do not want with the delete button beside it.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات الفتحة قيد القياس: كل بعد بؤري بموضعي العلامتين وقطر الحلقة وحالته، وسبب استبعاد ما استُبعد مكتوبًا باسمه بجانبه.",
      "The Table panel in the tools rail gathers the rows of the aperture in use: each focal length with its two marker positions, its ring diameter and its status, the cause of any exclusion written beside it by name.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه الفتحة مفتوح من قياساتك: افتح لوحة «الرسم» واقرأ نقاط قطر الحلقة D ضد البعد البؤري f من أبعادك المحسوبة، وخطوات الميل والتعويض بأرقامها، وقطر الفتحة المستخرج بالمليمتر.",
    "The extraction of this aperture is open from your rows: open the Graph panel and read the points of the ring diameter D against the focal length f from your counted focal lengths, the slope and substitution steps with their numbers, and the extracted aperture diameter in millimetres.")
    :G(
    "استخراج هذه الفتحة مقفول حتى تكتمل أربعة أبعاد بؤرية محسوبة منها الأطول f تساوي 600 mm بها، وعندما يفتح يُحسب من قياساتك أنت داخل لوحة الرسم والاستخراج: خط مار بالأصل ميله 2.44λ على قطر الفتحة.",
    "The extraction of this aperture is locked until four counted focal lengths including the longest, f equals 600 mm, with it are complete, and when it opens it is computed from your own rows inside the graph and extraction panel: a line through the origin whose slope is 2.44 lambda over the aperture diameter.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذه الفتحة مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو الفتحة المركّبة وقت الضغط، فلو أردت اعتماد فتحة أخرى ركّبها أولًا من قائمة العينات.",
    "This aperture is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the aperture fitted when you press it, so if you want another aperture adopted, fit it first from the sample popover.")
    :G(
    "زر الإنهاء يظهر داخل استخراج الفتحة حين تكتمل أبعادها البؤرية الأربعة المحسوبة منها الأطول، فركّب الفتحة المكتملة التي تريد اعتماد نتيجتها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of an aperture when its four counted focal lengths including the longest are complete, so fit the completed aperture whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId96(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej96)return "reject";
  return "stage";
}
function sig96(sn){
  return [sn.ix,sn.power?1:0,sn.f,sn.runsN,sn.counted,sn.hasLong?1:0,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq96].join("|");
}
function scheduleGuide96(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide96(false);});
}
function renderGuide96(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap96();if(!sn)return;
  var sg=sig96(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps96(sn),act=activeId96(sn),actIx=0;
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
  var rb=document.getElementById("fs96OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide96(dir){
  var sn=snap96();if(!sn)return;
  var steps=steps96(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide96(true);
}
function openGuide96(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide96(true);
}
function closeGuide96(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide96(true);
}
function toggleGuide96(){
  if(!gEls)return;
  if(gOpen)closeGuide96("rail");else openGuide96();
}
function openPanel96(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:990,button:0}));}catch(e){}
  });
}
function buildStrip96(centre,shell){
  var strip=document.createElement("div");strip.className="fs96g-strip";strip.id="fs96Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs96g-img";
  var main=document.createElement("div");main.className="fs96g-main";
  var head=document.createElement("div");head.className="fs96g-head";
  var title=document.createElement("b");title.className="fs96g-title";
  var count=document.createElement("span");count.className="fs96g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs96g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs96g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs96g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs96g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs96g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs96g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs96g-btn fs96g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs96g-scrim";
  scrim.addEventListener("click",function(){closeGuide96("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide96(-1);});
  next.addEventListener("click",function(){navGuide96(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide96(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel96();});
  close.addEventListener("click",function(){closeGuide96("button");});
}
function ensureGuide96(){
  var shell=document.querySelector("#expStage .fs96-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs96OrbiBtn");
  if(rb&&!rb.getAttribute("data-g96")){
    rb.setAttribute("data-g96","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide96();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs96-centre");
  if(centre&&!centre.querySelector("#fs96Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip96(centre,shell);
    renderGuide96(true);
  }
  var stEl=document.getElementById("airyState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide96();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted aperture's
   recorded state before and after a press of the bench's own
   record button. A press that added a counted row landed; a press
   that added an excluded row was refused by the gate named on the
   row itself (off the dark ring, on a bright ring,
   crossed markers, or a repeated focal length); a press that
   added nothing was refused before recording (no pattern
   on the screen face, or the aperture table is full). Row counts,
   causes and switch booleans only: no aperture
   diameter or hidden value is read for
   display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#airyRec"))return;
  var sn0=snap96();if(!sn0)return;
  var preN=sn0.runsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap96();if(!sn1)return;
    if(sn1.runsN>preN){
      var last=sn1.sm.runs[sn1.sm.runs.length-1];
      if(last&&last.counted){
        if(lastRej96){lastRej96=null;rejSeq96++;}
      }else if(last&&last.cause){
        lastRej96={gate:last.cause,t:Date.now()};
        rejSeq96++;
      }
    }
    else if(!sn1.finished){
      lastRej96={gate:preOn?"full":"nopattern",t:Date.now()};
      rejSeq96++;
    }
    else if(lastRej96){lastRej96=null;rejSeq96++;}
    scheduleGuide96();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide96();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide96();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide96("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#airyRec"))scheduleGuide96();
});
try{ensureGuide96();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG96=applyLang;
    applyLang=function(l){
      var r=prevLangG96.apply(this,arguments);
      try{gSig="";ensureGuide96();renderGuide96(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
