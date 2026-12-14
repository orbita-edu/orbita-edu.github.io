
"use strict";
/* =====================================================================
   Exp 95 ONLY (Lab System V2, optics expansion): Orbi
   procedure guidance inside the Newton rings workspace,
   mirroring the Exp 92 and 94 guides. It reads the bench
   state (stage, state (counted rings, order span, pending reading, last rejected
   record and its gate cause) and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   radius of curvature or true value is read for display.
   Only experiment 95 is affected; every other bench keeps
   its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej95=null,rejSeq95=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess95(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===95&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess95();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap95(){
  var s=sess95();if(!s)return null;
  var b=s.bench;
  if(typeof newtExtract!=="function"||typeof newt2Smp!=="function")return null;
  var sm=newt2Smp(b),ex=newtExtract(sm.runs,LAB_NEWT.SAMPLES[sm.ix0]);
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    power:!!b.power,on:!!b.power,pending:sm.pending||null,
    nextM:(typeof newtNextM==="function")?newtNextM(sm):5,
    runsN:sm.runs.length,counted:ex.gates.counted,span:ex.gates.span,
    doneN:b.samples.filter(function(s2){return newtExtract(s2.runs,LAB_NEWT.SAMPLES[s2.ix0]).ok;}).length};
}
function gateName95(k){
  if(k==="offring")return G("بوابة الحلقة المظلمة (الصليب لم يقف على قلب حلقة مظلمة، فالقراءة ليست موضع حلقة)","the dark-ring gate (the crosshair did not stand on the heart of a dark ring, so the reading is not the position of a ring)");
  if(k==="bright")return G("بوابة الحلقة المضيئة (الصليب وقف على حلقة مضيئة، وقانون D² للحلقات المظلمة وحدها)","the bright-ring gate (the crosshair stood on a bright ring, and the D squared law belongs to the dark rings alone)");
  if(k==="order")return G("بوابة ترتيب الرتب (الحلقة سُجّلت خارج الترتيب المتزايد إلى الخارج)","the order gate (the ring was recorded out of the increasing order outward)");
  if(k==="swap")return G("بوابة انقلاب القراءتين (الصليب لم يقف على الجانب المطلوب من الحلقة)","the swapped-readings gate (the crosshair did not stand on the required side of the ring)");
  if(k==="mismatch")return G("بوابة اختلاف الحلقتين (القراءة اليمنى على حلقة غير حلقة اليسرى، ففرقهما ليس قطرًا)","the different-rings gate (the right reading stood on a different ring from the left, so their difference is no diameter)");
  if(k==="small")return G("بوابة الحلقات الداخلية (حلقة قبل m تساوي 4 قطرها صغير وخطأ وضع الصليب كبير عليه)","the inner-rings gate (a ring before m equals 4 has a small diameter and the setting error is large against it)");
  if(k==="range")return G("بوابة آخر رتبة معلنة (حلقة أبعد من m تساوي 25 حيث تتزاحم الحلقات)","the last stated order gate (a ring beyond m equals 25, where the rings crowd together)");
  if(k==="nopattern")return G("بوابة غياب الحلقات (مصباح الصوديوم مطفأ، فلا حلقات في منظر العينية والتسجيل مرفوض)","the no-rings gate (the sodium lamp is off, so there are no rings in the eyepiece field and recording is refused)");
  return G("بوابة امتلاء جدول العدسة (بلغت العدسة حدها الأقصى من القياسات)","the lens table limit gate (the lens has reached its maximum number of rows)");
}
function gateRemedy95(k){
  if(k==="offring"||k==="bright")return G("العلاج إجرائي: اسحب عربة المجهر بيدك ببطء حتى يستقر الصليب على أظلم نقطة في الحلقة المظلمة المطلوبة من جانبها، على الحلقة نفسها يسارًا ويمينًا، ثم سجّل.","The remedy is procedural: drag the microscope carriage by hand slowly until the crosshair rests on the darkest point of the required dark ring on its own side, on the same ring left and right, then record.");
  if(k==="order")return G("العلاج إجرائي: قِس الحلقات إلى الخارج برتب متزايدة، كل ثالث حلقة من m تساوي 5 حتى m تساوي 23، ولا ترجع لحلقة أقرب.","The remedy is procedural: measure the rings outward in increasing order, every third ring from m equals 5 up to m equals 23, and never go back to a nearer ring.");
  if(k==="swap")return G("العلاج إجرائي: القراءة اليسرى والصليب على يسار المركز على قلب الحلقة، ثم اليمنى والصليب على يمين المركز على الحلقة نفسها، فالقطر هو اليمنى ناقص اليسرى.","The remedy is procedural: the left reading with the crosshair left of the centre on the heart of the ring, then the right reading right of the centre on the same ring, so the diameter is the right minus the left.");
  if(k==="mismatch")return G("العلاج إجرائي: عدّ الحلقات المظلمة من المركز في الاتجاهين، وضع الصليب يمينًا على الحلقة نفسها التي بدأت منها يسارًا، ثم سجّل.","The remedy is procedural: count the dark rings from the centre in both directions, stand the crosshair on the right on the same ring you began from on the left, then record.");
  if(k==="small"||k==="range")return G("العلاج إجرائي: قِس حلقات بين m تساوي 4 وm تساوي 25، وابدأ من m تساوي 5 كل ثالث حلقة إلى الخارج.","The remedy is procedural: measure rings between m equals 4 and m equals 25, beginning at m equals 5 every third ring outward.");
  if(k==="nopattern")return G("العلاج إجرائي: شغّل طاقة مصباح الصوديوم من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح حتى تظهر الحلقات، ثم قِس وسجّل.","The remedy is procedural: switch the sodium lamp power on at the bench switches in the side menu or at the lamp switch until the rings stand, then measure and record.");
  return G("العلاج إجرائي: افتح جدول العدسة من شريط الأدوات واحذف قياسًا لا تحتاجه، أو امسح قياسات العدسة وابدأ من جديد، ثم سجّل.","The remedy is procedural: open the lens table from the tools rail and delete a row you do not need, or clear the rows of the lens and start afresh, then record.");
}
function steps95(sn){
  var ex=sn.ex,sm=sn.sm;
  var names=(typeof LANG!=="undefined"&&LANG==="en")?["Lens A","Lens B","Lens C"]:["عدسة أ","عدسة ب","عدسة ج"];
  var steps=[];
  steps.push({id:"overview",txt:G(
    "العدسة قيد القياس: "+names[sn.ix]+" بطول موجي معلن 589 nm، العدسة "+(sn.ix+1)+" من 3، ولكل عدسة قياساتها وموضع عربتها وقراءتها المعلقة واستخراجها المحفوظة وحدها، ونصف قطر انحنائها مخفي حتى الاستخراج، وإكمال أي عدسة واحدة يكفي هدف التجربة.",
    "The lens in use: "+names[sn.ix]+" of stated wavelength 589 nm, lens "+(sn.ix+1)+" of 3, and every lens keeps its own preserved rows, carriage position, pending reading and extraction, with its radius of curvature hidden until the extraction, and completing any one lens satisfies the goal of the experiment.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: قياسات العدسة "+(sn.ix+1)+" المسجلة "+sn.runsN+"، منها حلقات محسوبة "+sn.counted+" بمدى رتب "+sn.span+". ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the recorded rows of lens "+(sn.ix+1)+" are "+sn.runsN+", of which "+sn.counted+" are counted rings spanning "+sn.span+" orders. To redo it, leave the lab and enter the experiment afresh.")});
  }else if(!sn.power){
    steps.push({id:"stage",txt:G(
      "خطوة التشغيل: طاقة مصباح الصوديوم مطفأة الآن، فلا حلقات في منظر العينية والتسجيل مرفوض. شغّلها من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد، ثم قِس أقطار الحلقات المظلمة بالمجهر المتحرك.",
      "The switching-on step: the sodium lamp power is off now, so there are no rings in the eyepiece field and recording is refused. Switch it on at the bench switches in the side menu or at the lamp switch in the scene, then measure the dark ring diameters with the travelling microscope.")});
  }else if(ex.ok){
    steps.push({id:"stage",txt:G(
      "بيانات هذه العدسة مكتملة: عندك "+sn.counted+" حلقات محسوبة بمدى رتب "+sn.span+" من قياساتك واستخراجها مفتوح في لوحة الرسم والاستخراج. وحلقة أبعد إلى الخارج تدخل نقاط الرسم وميله كالمعتاد.",
      "The data of this lens is complete: you hold "+sn.counted+" counted rings spanning "+sn.span+" orders from your measurements and its extraction is open in the graph and extraction panel. A farther ring outward enters the points of the graph and its slope as usual.")});
  }else if(sn.pending){
    steps.push({id:"stage",txt:G(
      "خطوة القراءة اليمنى: القراءة اليسرى للحلقة m تساوي "+sn.pending.m+" مسجلة عند "+sn.pending.reading.toFixed(2)+" mm. اسحب عربة المجهر بيدك عبر المركز حتى يقف الصليب على يمين الحلقة نفسها تمامًا، بعدّ الحلقات من المركز في الاتجاه الثاني، واقرأ الورنية واضغط زر التسجيل، فالقطر هو الفرق بين القراءتين.",
      "The right-reading step: the left reading of ring m equals "+sn.pending.m+" stands recorded at "+sn.pending.reading.toFixed(2)+" mm. Drag the microscope carriage by hand across the centre until the crosshair stands exactly on the right side of the same ring, counting the rings from the centre in the second direction, read the vernier and press the record button, the diameter being the difference of the two readings.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة الحلقة: الحلقة التالية المقترحة هي m تساوي "+sn.nextM+" بعدّك من المركز. اسحب عربة المجهر بيدك حتى يقف الصليب على قلبها من يسارها تمامًا، واقرأ الورنية لأقرب 0.01 mm، واضغط زر التسجيل للقراءة اليسرى، ثم يمين الحلقة نفسها.",
      "The ring step: the next ring suggested is m equals "+sn.nextM+" by your count from the centre. Drag the microscope carriage by hand until the crosshair stands exactly on its heart on the left side, read the vernier to the nearest 0.01 mm, and press the record button for the left reading, then the right side of the same ring.")});
  }
  if(lastRej95){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل في هذه العدسة لم تُحسَب في الاستخراج، والسبب هو سبب البوابة نفسها: "+gateName95(lastRej95.gate)+". "+gateRemedy95(lastRej95.gate),
      "The last record press in this lens did not count in the extraction, and the reason is the gate's own: "+gateName95(lastRej95.gate)+". "+gateRemedy95(lastRej95.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم العدسة "+(sn.ix+1)+": قياسات مسجلة "+sn.runsN+"، منها حلقات محسوبة "+sn.counted+" من 6 ومدى رتبها "+sn.span+" من 14، والاستخراج "+(ex.ok?"مفتوح من قياساتك":"مقفول حتى تكتمل الحلقات الست ومدى الرتب")+"، وعينات مكتملة "+sn.doneN+" من 3 ويكفي أي واحدة.",
    "Progress of lens "+(sn.ix+1)+": recorded rows "+sn.runsN+", of which "+sn.counted+" are counted rings of the 6 spanning "+sn.span+" of the 14 orders, and the extraction is "+(ex.ok?"open from your rows":"locked until the six rings and the order span are complete")+", with "+sn.doneN+" of 3 samples complete and any one enough.")});
  if(sn.runsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.runsN+" من قياسات هذه العدسة في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل قياس بقراءتيه وقطره وحالته، فالمستبعد مكتوب بجانبه سبب استبعاده باسمه، واحذف أي قياس لا تريده بزر الحذف بجانبه.",
      "You have "+sn.runsN+" of the rows of this lens in the table: open the Table panel from the tools rail and review every row with its two readings, its diameter and its status, for every excluded one has its exclusion cause written beside it by name, and delete any row you do not want with the delete button beside it.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات العدسة قيد القياس: كل حلقة بقراءتي الورنية اليسرى واليمنى وقطرها ومربعه وحالتها، وسبب استبعاد ما استُبعد مكتوبًا باسمه.",
      "The Table panel in the tools rail gathers the rows of the lens in use: each ring with its left and right vernier readings, its diameter, its square and its status, the cause of any exclusion written by name.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه العدسة مفتوح من قياساتك: افتح لوحة «الرسم» واقرأ نقاط D² ضد رتبة الحلقة m من حلقاتك المحسوبة، وخطوات الميل والمقطع الحر والتعويض بأرقامها، ونصف قطر انحنائك بالمتر ضد القيمة الحقيقية.",
    "The extraction of this lens is open from your rows: open the Graph panel and read the points of D squared against the ring order m from your counted rings, the slope, free intercept and substitution steps with their numbers, and your radius of curvature in metres against the true value.")
    :G(
    "استخراج هذه العدسة مقفول حتى تكتمل ست حلقات مظلمة محسوبة برتب متزايدة ومدى رتب أربع عشرة على الأقل بها، وعندما يفتح يُحسب من قياساتك أنت داخل لوحة الرسم والاستخراج: النقاط، والمجاميع، والميل، والمقطع الحر الذي يمتص فجوة التلامس، والتعويض بالمعلن λ حتى نصف قطر الانحناء.",
    "The extraction of this lens is locked until six counted dark rings in increasing order spanning at least fourteen orders with it are complete, and when it opens it is computed from your own rows inside the graph and extraction panel: the points, the sums, the slope, the free intercept absorbing the contact gap, and the substitution of the stated lambda up to the radius of curvature.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذه العدسة مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو العدسة المركّبة وقت الضغط، فلو أردت اعتماد عدسة أخرى ركّبها أولًا من قائمة العينات.",
    "This lens is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the lens fitted when you press it, so if you want another lens adopted, fit it first from the sample popover.")
    :G(
    "زر الإنهاء يظهر داخل استخراج العدسة حين تكتمل حلقاتها الست المحسوبة ومدى رتبها، فركّب العدسة المكتملة التي تريد اعتماد نتيجتها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a lens when its six counted rings and their order span are complete, so fit the completed lens whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId95(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej95)return "reject";
  return "stage";
}
function sig95(sn){
  return [sn.ix,sn.power?1:0,sn.pending?sn.pending.m:0,sn.runsN,sn.counted,sn.span,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq95].join("|");
}
function scheduleGuide95(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide95(false);});
}
function renderGuide95(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap95();if(!sn)return;
  var sg=sig95(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps95(sn),act=activeId95(sn),actIx=0;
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
  var rb=document.getElementById("fs95OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide95(dir){
  var sn=snap95();if(!sn)return;
  var steps=steps95(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide95(true);
}
function openGuide95(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide95(true);
}
function closeGuide95(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide95(true);
}
function toggleGuide95(){
  if(!gEls)return;
  if(gOpen)closeGuide95("rail");else openGuide95();
}
function openPanel95(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:990,button:0}));}catch(e){}
  });
}
function buildStrip95(centre,shell){
  var strip=document.createElement("div");strip.className="fs95g-strip";strip.id="fs95Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs95g-img";
  var main=document.createElement("div");main.className="fs95g-main";
  var head=document.createElement("div");head.className="fs95g-head";
  var title=document.createElement("b");title.className="fs95g-title";
  var count=document.createElement("span");count.className="fs95g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs95g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs95g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs95g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs95g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs95g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs95g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs95g-btn fs95g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs95g-scrim";
  scrim.addEventListener("click",function(){closeGuide95("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide95(-1);});
  next.addEventListener("click",function(){navGuide95(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide95(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel95();});
  close.addEventListener("click",function(){closeGuide95("button");});
}
function ensureGuide95(){
  var shell=document.querySelector("#expStage .fs95-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs95OrbiBtn");
  if(rb&&!rb.getAttribute("data-g95")){
    rb.setAttribute("data-g95","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide95();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs95-centre");
  if(centre&&!centre.querySelector("#fs95Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip95(centre,shell);
    renderGuide95(true);
  }
  var stEl=document.getElementById("newtState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide95();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted lens's
   recorded state before and after a press of the bench's own
   record button. A press that added a counted row landed; a press
   that added an excluded row was refused by the gate named on the
   row itself (off the dark ring, on a bright ring, out of
   order, swapped, mismatched, inner or beyond range); a press that
   added nothing was refused before recording (no fringes
   in the field, or the lens table is full). Row counts,
   causes and switch booleans only: no radius of
   curvature or hidden value is read for
   display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#newtRec"))return;
  var sn0=snap95();if(!sn0)return;
  var preN=sn0.runsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap95();if(!sn1)return;
    if(sn1.runsN>preN){
      var last=sn1.sm.runs[sn1.sm.runs.length-1];
      if(last&&last.counted){
        if(lastRej95){lastRej95=null;rejSeq95++;}
      }else if(last&&last.cause){
        lastRej95={gate:last.cause,t:Date.now()};
        rejSeq95++;
      }
    }
    else if(!sn1.finished){
      lastRej95={gate:preOn?"full":"nopattern",t:Date.now()};
      rejSeq95++;
    }
    else if(lastRej95){lastRej95=null;rejSeq95++;}
    scheduleGuide95();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide95();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide95();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide95("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#newtRec"))scheduleGuide95();
});
try{ensureGuide95();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG95=applyLang;
    applyLang=function(l){
      var r=prevLangG95.apply(this,arguments);
      try{gSig="";ensureGuide95();renderGuide95(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
