
"use strict";
/* =====================================================================
   Exp 93 ONLY (Lab System V2, optics expansion): Orbi
   procedure guidance inside the Fabry-Perot workspace,
   mirroring the Exp 92 and 94 guides. It reads the bench
   state (stage, counted rings and scan rows, last rejected
   record and its gate cause) and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   spacing, finesse or true value is read for display.
   Only experiment 93 is affected; every other bench keeps
   its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej93=null,rejSeq93=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess93(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===93&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess93();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap93(){
  var s=sess93();if(!s)return null;
  var b=s.bench;
  if(typeof fprExtract!=="function"||typeof fpr2Smp!=="function")return null;
  var sm=fpr2Smp(b),ex=fprExtract(sm.runs,LAB_FPR.SAMPLES[sm.ix0]);
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    power:!!b.power,on:!!b.power,stage:sm.stage||"rings",
    runsN:sm.runs.length,counted:ex.gates.counted,scans:ex.gates.scans,
    doneN:b.samples.filter(function(s2){return fprExtract(s2.runs,LAB_FPR.SAMPLES[s2.ix0]).ok;}).length};
}
function gateName93(k){
  if(k==="offring")return G("بوابة الحلقة (العلامتان لم تقفا على جانبي حلقة مضيئة، فالقطر المقاس ليس قطر حلقة)","the ring gate (the markers did not stand on the two sides of a bright ring, so the measured diameter is not a ring diameter)");
  if(k==="order")return G("بوابة ترتيب العدّ (الحلقة سُجّلت خارج الترتيب من المركز، فرتبتها في الرسم خاطئة)","the counting-order gate (the ring was recorded out of order from the centre, so its index in the graph is wrong)");
  if(k==="peak")return G("بوابة علامتي القمم (العلامتان الخضراوان لم تقفا على مركزي قمتين متجاورتين، فالمسافة بينهما ليست دورة مسح)","the peak-marker gate (the teal markers did not stand on two adjacent peak centres, so the distance between them is not a scan period)");
  if(k==="half")return G("بوابة علامتي نصف الارتفاع (العلامتان الصفراوان لم تقفا عند نصف ارتفاع قمة واحدة)","the half-height gate (the amber markers did not stand at the half height of one peak)");
  if(k==="nopattern")return G("بوابة غياب الحلقات (المصباح مطفأ، فلا حلقات على الشاشة والتسجيل مرفوض)","the no-rings gate (the lamp is off, so there are no rings on the screen and recording is refused)");
  return G("بوابة امتلاء جدول الإيتالون (بلغ الإيتالون حده الأقصى من القياسات)","the etalon table limit gate (the etalon has reached its maximum number of rows)");
}
function gateRemedy93(k){
  if(k==="offring")return G("العلاج إجرائي: اسحب كل علامة بيدك حتى تستقر على قلب الحلقة المطلوبة من جانبها، وتأكد أن العلامتين على الحلقة نفسها، ثم سجّل.","The remedy is procedural: drag each marker by hand until it rests on the heart of the required ring on its own side, check that both markers stand on the same ring, then record.");
  if(k==="order")return G("العلاج إجرائي: قِس الحلقات واحدة بعد الأخرى من أول حلقة حول البقعة المركزية إلى الخارج، ولا تقفز فوق حلقة.","The remedy is procedural: measure the rings one after the next, from the first ring around the central spot outward, and never jump over a ring.");
  if(k==="peak")return G("العلاج إجرائي: اسحب كل علامة خضراء بيدك حتى تستقر على قمة قمة، على قمتين متجاورتين لا قمة واحدة ولا قمتين بينهما قمة، ثم سجّل.","The remedy is procedural: drag each teal marker by hand until it rests on a peak top, on two adjacent peaks, not one peak and not two with a peak between them, then record.");
  if(k==="half")return G("العلاج إجرائي: اسحب كل علامة صفراء بيدك حتى تقف على جانب القمة عند خط نصف الارتفاع المتقطع تمامًا، واحدة على كل جانب من القمة نفسها، ثم سجّل.","The remedy is procedural: drag each amber marker by hand until it stands on the flank of the peak exactly at the dashed half-height line, one on each side of the same peak, then record.");
  if(k==="nopattern")return G("العلاج إجرائي: شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح حتى تظهر الحلقات، ثم قِس وسجّل.","The remedy is procedural: switch the lamp power on at the bench switches in the side menu or at the lamp switch until the rings stand, then measure and record.");
  return G("العلاج إجرائي: افتح جدول الإيتالون من شريط الأدوات واحذف قياسًا لا تحتاجه، أو امسح قياسات الإيتالون وابدأ من جديد، ثم سجّل.","The remedy is procedural: open the etalon table from the tools rail and delete a row you do not need, or clear the rows of the etalon and start afresh, then record.");
}
function steps93(sn){
  var ex=sn.ex,sm=sn.sm;
  var names=(typeof LANG!=="undefined"&&LANG==="en")?["Etalon A","Etalon B","Etalon C"]:["إيتالون أ","إيتالون ب","إيتالون ج"];
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الإيتالون قيد القياس: "+names[sn.ix]+" بطول موجي معلن 632.8 nm وبعد بؤري معلن 200 mm، الإيتالون "+(sn.ix+1)+" من 3، ولكل إيتالون قياساته ومرحلته وعلاماته وموضع مسحه واستخراجه المحفوظة وحده، وتباعده ودقته الطيفية مخفيان حتى الاستخراج، وإكمال أي إيتالون واحد يكفي هدف التجربة.",
    "The etalon in use: "+names[sn.ix]+" of stated wavelength 632.8 nm and stated focal length 200 mm, etalon "+(sn.ix+1)+" of 3, and every etalon keeps its own preserved rows, stage, markers, scan position and extraction, with its spacing and finesse hidden until the extraction, and completing any one etalon satisfies the goal of the experiment.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: قياسات الإيتالون "+(sn.ix+1)+" المسجلة "+sn.runsN+"، منها حلقات محسوبة "+sn.counted+" وقياسات مسح محسوبة "+sn.scans+". ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the recorded rows of etalon "+(sn.ix+1)+" are "+sn.runsN+", of which "+sn.counted+" are counted rings and "+sn.scans+" counted scan rows. To redo it, leave the lab and enter the experiment afresh.")});
  }else if(!sn.power){
    steps.push({id:"stage",txt:G(
      "خطوة التشغيل: طاقة المصباح مطفأة الآن، فلا حلقات على الشاشة والتسجيل مرفوض. شغّلها من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد، ثم قِس أقطار الحلقات بالترتيب من المركز.",
      "The switching-on step: the lamp power is off now, so there are no rings on the screen and recording is refused. Switch it on at the bench switches in the side menu or at the lamp switch in the scene, then measure the ring diameters in order from the centre.")});
  }else if(ex.ok){
    steps.push({id:"stage",txt:G(
      "بيانات هذا الإيتالون مكتملة: عندك "+sn.counted+" حلقات محسوبة و"+sn.scans+" قياس مسح محسوب من قياساتك واستخراجها مفتوح في لوحة الرسم والاستخراج. وحلقة إضافية إلى الخارج تدخل نقاط الرسم وميله كالمعتاد.",
      "The data of this etalon is complete: you hold "+sn.counted+" counted rings and "+sn.scans+" counted scan rows from your measurements and its extraction is open in the graph and extraction panel. An extra ring outward enters the points of the graph and its slope as usual.")});
  }else if(sn.stage==="rings"){
    steps.push({id:"stage",txt:G(
      "خطوة الحلقات: الحلقة التالية المطلوبة هي p تساوي "+(sn.counted+1)+" بعدّك من المركز. اسحب العلامتين بيدك حتى تقفا على جانبيها تمامًا، واقرأ القطر على مقياس المليمتر، واضغط زر التسجيل، ثم الحلقة التي بعدها إلى الخارج.",
      "The ring step: the next ring required is p equals "+(sn.counted+1)+" by your count from the centre. Drag the two markers by hand until they stand exactly on its two sides, read the diameter on the millimetre scale, press the record button, then the next ring outward.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة المسح: اسحب مقبض البيزو على حامل الإيتالون حتى تمشي قمم النفاذ على أثر الكاشف ثم تستقر، وضع العلامتين الخضراوين على مركزي قمتين متجاورتين والصفراوين على جانبي قمة واحدة عند خط نصف الارتفاع، واضغط زر التسجيل.",
      "The scan step: drag the piezo knob on the etalon mount until the transmission peaks walk on the detector trace and then stand still, stand the teal markers on two adjacent peak centres and the amber ones on the two flanks of one peak at the half-height line, and press the record button.")});
  }
  if(lastRej93){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل في هذا الإيتالون لم تُحسَب في الاستخراج، والسبب هو سبب البوابة نفسها: "+gateName93(lastRej93.gate)+". "+gateRemedy93(lastRej93.gate),
      "The last record press in this etalon did not count in the extraction, and the reason is the gate's own: "+gateName93(lastRej93.gate)+". "+gateRemedy93(lastRej93.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم الإيتالون "+(sn.ix+1)+": قياسات مسجلة "+sn.runsN+"، منها حلقات محسوبة "+sn.counted+" من 5 وقياسات مسح محسوبة "+sn.scans+" من 1، والاستخراج "+(ex.ok?"مفتوح من قياساتك":"مقفول حتى تكتمل الحلقات الخمس وقياس المسح")+"، وعينات مكتملة "+sn.doneN+" من 3 ويكفي أي واحدة.",
    "Progress of etalon "+(sn.ix+1)+": recorded rows "+sn.runsN+", of which "+sn.counted+" are counted rings of the 5 and "+sn.scans+" counted scan rows of the 1, and the extraction is "+(ex.ok?"open from your rows":"locked until the five rings and the scan row are complete")+", with "+sn.doneN+" of 3 samples complete and any one enough.")});
  if(sn.runsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.runsN+" من قياسات هذا الإيتالون في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل قياس وحالته، فالمستبعد مكتوب بجانبه سبب استبعاده باسمه، واحذف أي قياس لا تريده بزر الحذف بجانبه.",
      "You have "+sn.runsN+" of the rows of this etalon in the table: open the Table panel from the tools rail and review every row and its status, for every excluded one has its exclusion cause written beside it by name, and delete any row you do not want with the delete button beside it.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات الإيتالون قيد القياس: الحلقات بقطر كل منها وزاويتها و(1 ناقص cos θ) وحالتها، وقياسات المسح بمسافة القمتين وعرض نصف الارتفاع والدقة الطيفية، وسبب استبعاد ما استُبعد مكتوبًا باسمه.",
      "The Table panel in the tools rail gathers the rows of the etalon in use: the rings each with its diameter, its angle, (1 minus cos theta) and its status, and the scan rows with the peak spacing, the half-height width and the finesse, the cause of any exclusion written by name.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذا الإيتالون مفتوح من قياساتك: افتح لوحة «الرسم» واقرأ نقاط (1 ناقص cos θ) ضد رتبة الحلقة p بالصيغة الدقيقة من حلقاتك المحسوبة، وخطوات الميل والتعويض بأرقامها، وتباعدك والمدى الطيفي الحر والدقة الطيفية ضد القيم الحقيقية.",
    "The extraction of this etalon is open from your rows: open the Graph panel and read the points of (1 minus cos theta) against the ring index p in the exact form from your counted rings, the slope and substitution steps with their numbers, and your spacing, free spectral range and finesse against the true values.")
    :G(
    "استخراج هذا الإيتالون مقفول حتى تكتمل خمس حلقات محسوبة بالترتيب من المركز وقياس مسح محسوب واحد به، وعندما يفتح يُحسب من قياساتك أنت داخل لوحة الرسم والاستخراج: النقاط بالصيغة الدقيقة، والمجموعان، والميل، والتعويض بالمعلن λ حتى التباعد والمدى الطيفي الحر، والدقة الطيفية من قياس مسحك.",
    "The extraction of this etalon is locked until five counted rings in order from the centre and one counted scan row with it are complete, and when it opens it is computed from your own rows inside the graph and extraction panel: the points in the exact form, the two sums, the slope, the substitution of the stated lambda up to the spacing and the free spectral range, and the finesse from your scan measurement.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذا الإيتالون مكتمل: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو الإيتالون المركّب وقت الضغط، فلو أردت اعتماد إيتالون آخر ركّبه أولًا من قائمة العينات.",
    "This etalon is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the etalon fitted when you press it, so if you want another etalon adopted, fit it first from the sample popover.")
    :G(
    "زر الإنهاء يظهر داخل استخراج الإيتالون حين تكتمل حلقاته الخمس المحسوبة وقياس مسحه، فركّب الإيتالون المكتمل الذي تريد اعتماد نتيجته واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of an etalon when its five counted rings and its scan row are complete, so fit the completed etalon whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId93(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej93)return "reject";
  return "stage";
}
function sig93(sn){
  return [sn.ix,sn.power?1:0,sn.stage,sn.runsN,sn.counted,sn.scans,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq93].join("|");
}
function scheduleGuide93(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide93(false);});
}
function renderGuide93(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap93();if(!sn)return;
  var sg=sig93(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps93(sn),act=activeId93(sn),actIx=0;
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
  var rb=document.getElementById("fs93OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide93(dir){
  var sn=snap93();if(!sn)return;
  var steps=steps93(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide93(true);
}
function openGuide93(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide93(true);
}
function closeGuide93(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide93(true);
}
function toggleGuide93(){
  if(!gEls)return;
  if(gOpen)closeGuide93("rail");else openGuide93();
}
function openPanel93(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:990,button:0}));}catch(e){}
  });
}
function buildStrip93(centre,shell){
  var strip=document.createElement("div");strip.className="fs93g-strip";strip.id="fs93Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs93g-img";
  var main=document.createElement("div");main.className="fs93g-main";
  var head=document.createElement("div");head.className="fs93g-head";
  var title=document.createElement("b");title.className="fs93g-title";
  var count=document.createElement("span");count.className="fs93g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs93g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs93g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs93g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs93g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs93g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs93g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs93g-btn fs93g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs93g-scrim";
  scrim.addEventListener("click",function(){closeGuide93("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide93(-1);});
  next.addEventListener("click",function(){navGuide93(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide93(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel93();});
  close.addEventListener("click",function(){closeGuide93("button");});
}
function ensureGuide93(){
  var shell=document.querySelector("#expStage .fs93-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs93OrbiBtn");
  if(rb&&!rb.getAttribute("data-g93")){
    rb.setAttribute("data-g93","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide93();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs93-centre");
  if(centre&&!centre.querySelector("#fs93Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip93(centre,shell);
    renderGuide93(true);
  }
  var stEl=document.getElementById("fprState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide93();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted plate's
   recorded state before and after a press of the bench's own
   record button. A press that added a counted row landed; a press
   that added an excluded row was refused by the gate named on the
   row itself (centring, zero check, working-form limit, reversal,
   count mismatch, tally advance or minimum); a press that
   added nothing was refused before recording (no fringes
   on the screen, or the plate table is full). Row counts,
   causes and switch booleans only: no refractive index,
   true fringe count or hidden value is read for
   display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#fprRec"))return;
  var sn0=snap93();if(!sn0)return;
  var preN=sn0.runsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap93();if(!sn1)return;
    if(sn1.runsN>preN){
      var last=sn1.sm.runs[sn1.sm.runs.length-1];
      if(last&&last.counted){
        if(lastRej93){lastRej93=null;rejSeq93++;}
      }else if(last&&last.cause){
        lastRej93={gate:last.cause,t:Date.now()};
        rejSeq93++;
      }
    }
    else if(!sn1.finished){
      lastRej93={gate:preOn?"full":"nopattern",t:Date.now()};
      rejSeq93++;
    }
    else if(lastRej93){lastRej93=null;rejSeq93++;}
    scheduleGuide93();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide93();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide93();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide93("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#fprRec"))scheduleGuide93();
});
try{ensureGuide93();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG93=applyLang;
    applyLang=function(l){
      var r=prevLangG93.apply(this,arguments);
      try{gSig="";ensureGuide93();renderGuide93(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
