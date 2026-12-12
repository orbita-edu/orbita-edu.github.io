
"use strict";
/* =====================================================================
   Exp 88 ONLY (Lab System V2, tenth conversion): Orbi inside the
   lab. The compact Orbi entry in the workspace rail now opens a
   guidance strip instead of jumping straight to the chat panel. The
   strip shows ONE step at a time, and every step text is generated
   at render time from the live state of this bench alone (the
   bench's own pure helpers over session.bench): which slit
   cartridge is fitted and its stated width, the bench switch
   states, where the two cursors stand and the standing width
   between them (the learner's own standing readings, which the
   bench's own state line states), the counted runs and distinct
   distances of the fitted cartridge, and the gate name of the last
   record press the bench refused or excluded (tracked by
   comparing the bench state before and after the press, never by
   reading a hidden value). Nothing here writes to the bench:
   opening, navigating and closing the strip only read state, so
   the bench snapshot is untouched by the strip (the only writes
   are the guidance usage events appended to session.guideLog,
   beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden value (the accepted wavelength
   or the true positions of the first minima), never says how far
   a standing cursor is from a minimum edge, and never fills or
   suggests a reading; the only values it repeats are the ones the
   bench itself states openly (the fitted cartridge and its stated
   width, the switch states, the standing cursor positions and
   standing width, and the learner's own recorded runs and their
   stated exclusion causes). The free-ask button opens the existing
   Orbi panel (the same shared conversation, whose bench-context
   answers read this same bench through the platform's live
   harvest), and guidance usage is logged on the session like other
   lab events. Only experiment 88 is affected; every other bench
   keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej88=null,rejSeq88=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess88(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===88&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess88();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap88(){
  var s=sess88();if(!s)return null;
  var b=s.bench;
  if(typeof sldExtract!=="function"||typeof sld2Smp!=="function")return null;
  var sm=sld2Smp(b),ex=sldExtract(sm.runs);
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    power:!!b.power,shutter:!!b.shutter,lights:!!b.lights,on:!!(b.power&&b.shutter),
    runsN:sm.runs.length,counted:ex.gates.counted,distinct:ex.gates.distinct,
    doneN:b.samples.filter(function(s2){return sldExtract(s2.runs).ok;}).length};
}
function gateName88(k){
  if(k==="lights")return G("بوابة إضاءة الغرفة (أي قياس يُسجَّل والإضاءة مضاءة يُستبعد، لأن النمط المغسول لا حافتين صادقتين له)","the room lights gate (any run recorded with the lights on is excluded, because the washed-out pattern has no honest edges)");
  if(k==="second")return G("بوابة تعريف النطاق المركزي (المؤشران واقفان على الصفرين الثانيين لا الأولين، فالعرض المقاس ضعف عرض النطاق المركزي)","the central maximum identification gate (the cursors stand on the second minima, not the first, so the measured width is twice the width of the central maximum)");
  if(k==="edge")return G("بوابة حافة الصفر الأول (مؤشر لا يقف على حافة صفره الأول في حدود التسامح المعلن 0.15 mm)","the first-minimum edge gate (a cursor does not stand on the edge of its first minimum within the stated tolerance of 0.15 mm)");
  if(k==="nopattern")return G("بوابة غياب النمط (الليزر مطفأ أو مصراعه مغلق، فلا نمط على الشاشة والتسجيل مستحيل)","the no-pattern gate (the laser is off or its shutter is closed, so there is no pattern on the screen and recording is impossible)");
  return G("بوابة امتلاء جدول الخرطوشة (بلغت الخرطوشة حدها الأقصى من القياسات)","the cartridge table limit gate (the cartridge has reached its maximum number of runs)");
}
function gateRemedy88(k){
  if(k==="lights")return G("العلاج إجرائي: أطفئ إضاءة الغرفة من مفتاحها في لوحة مفاتيح المنصة بالمشهد حتى يصير النمط حادًا أحمر على وجه معتم، ثم أعد تحديد الحافتين بالمؤشرين وسجّل من جديد.","The remedy is procedural: switch the room lights off at their switch in the bench switches panel in the scene until the pattern is sharp red on a dark face, then locate the two edges with the cursors again and record afresh.");
  if(k==="second")return G("العلاج إجرائي: ابدأ من قلب النمط الساطع وحرّك كل مؤشر إلى أول صفر يقابله من جهته لا الثاني، فالنطاق المركزي هو النطاق العريض الوحيد بين الصفرين الأقربين إلى المركز، ثم سجّل من جديد.","The remedy is procedural: start from the heart of the bright pattern and move each cursor to the first minimum it meets on its side, not the second, for the central maximum is the one broad band between the two minima nearest the centre, then record afresh.");
  if(k==="edge")return G("العلاج إجرائي: حرّك المؤشر الخارج ببطء بيدك أو بأسهم لوحة المفاتيح بخطوات 0.05 mm حتى يقف في قلب الصفر الداكن الملاصق للنطاق المركزي من جهته، حيث تنعدم الشدة في منحنى النمط، ثم سجّل من جديد.","The remedy is procedural: move the offending cursor slowly by hand or with the keyboard arrow keys in 0.05 mm steps until it stands in the heart of the dark minimum adjoining the central maximum on its side, where the intensity vanishes in the curve of the pattern, then record afresh.");
  if(k==="nopattern")return G("العلاج إجرائي: شغّل طاقة الليزر من مفتاحها في المشهد وتأكد أن مصراع الليزر مفتوح حتى يظهر النمط على وجه الشاشة، ثم حدّد الحافتين وسجّل.","The remedy is procedural: switch the laser power on at its switch in the scene and make sure the laser shutter is open until the pattern appears on the face of the screen, then locate the two edges and record.");
  return G("العلاج إجرائي: افتح جدول الخرطوشة من شريط الأدوات واحذف قياسًا لا تحتاجه، أو امسح قياسات الخرطوشة وابدأ من جديد، ثم سجّل.","The remedy is procedural: open the table of the cartridge from the tools rail and delete a run you do not need, or clear the runs of the cartridge and start afresh, then record.");
}
function steps88(sn){
  var ex=sn.ex,sm=sn.sm;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الخرطوشة قيد القياس: عرض شقها المعلن a يساوي "+sldFmt2(sm.a)+" mm، الخرطوشة "+(sn.ix+1)+" من 3، ولكل خرطوشة قياساتها ومسافة شاشتها وموضعا مؤشريها واستخراجها المحفوظة وحدها، والطول الموجي لليزر مخفي حتى الاستخراج. هدف التجربة يتحقق بإكمال أي خرطوشة واحدة: خمسة قياسات محسوبة عند خمس مسافات مختلفة بها، والمعتمدة عند الإنهاء هي قيد القياس وقت الضغط.",
    "The cartridge in use: its stated slit width a = "+sldFmt2(sm.a)+" mm, cartridge "+(sn.ix+1)+" of 3, and every cartridge keeps its own preserved runs, screen distance, cursor positions and extraction, with the wavelength of the laser hidden until the extraction. The goal is satisfied by completing any one cartridge: five counted runs at five different distances with it, and the cartridge adopted at the finish is the one in use when you press.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: قياسات الخرطوشة "+(sn.ix+1)+" المسجلة "+sn.runsN+"، منها محسوبة "+sn.counted+" عند "+sn.distinct+" مسافات مختلفة. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the recorded runs of cartridge "+(sn.ix+1)+" are "+sn.runsN+", of which "+sn.counted+" are counted at "+sn.distinct+" distinct distances. To redo it, leave the lab and enter the experiment afresh.")});
  }else if(!sn.power){
    steps.push({id:"stage",txt:G(
      "خطوة التشغيل: طاقة الليزر مطفأة الآن، فلا نمط على الشاشة والتسجيل مستحيل. اضغط مفتاح «طاقة الليزر» في لوحة مفاتيح المنصة أعلى يمين المشهد حتى تعمل، وتأكد أن مفتاح «مصراع الليزر» بجانبه مفتوح، فيظهر النمط الحي على وجه الشاشة أسفل السكة.",
      "The switching-on step: the laser power is off now, so there is no pattern on the screen and recording is impossible. Tap the Laser power switch in the bench switches panel at the top right of the scene until it reads on, and make sure the Laser shutter switch beside it reads open, and the live pattern appears on the face of the screen below the rail.")});
  }else if(!sn.shutter){
    steps.push({id:"stage",txt:G(
      "خطوة فتح المصراع: الطاقة تعمل لكن المصراع مغلق، فالشعاع محجوب ولا نمط على الشاشة والتسجيل مستحيل. اضغط مفتاح «مصراع الليزر» في لوحة المفاتيح بالمشهد حتى يفتح، فيصل الشعاع إلى الشق ويظهر النمط على وجه الشاشة.",
      "The shutter step: the power is on but the shutter is closed, so the beam is blocked, there is no pattern on the screen and recording is impossible. Tap the Laser shutter switch in the switches panel in the scene until it opens, and the beam reaches the slit and the pattern appears on the face of the screen.")});
  }else if(sn.lights){
    steps.push({id:"stage",txt:G(
      "خطوة إظلام الغرفة: النمط موجود لكن إضاءة الغرفة مضاءة، فالنمط مغسول وحافتا الصفرين الأولين غير قابلتين للتحديد بصدق، وأي قياس تسجّله الآن يُستبعد من الاستخراج. اضغط مفتاح «إضاءة الغرفة» في لوحة المفاتيح بالمشهد حتى تنطفئ، فيصير النمط حادًا والحافتان قابلتين للتحديد بالمؤشرين.",
      "The darkening step: the pattern stands on the screen but the room lights are on, so the pattern is washed out and the edges of the two first minima cannot be located honestly, and any run you record now is excluded from the extraction. Tap the Room lights switch in the switches panel in the scene until it reads off, and the pattern becomes sharp and the two edges locatable with the cursors.")});
  }else if(!ex.ok){
    steps.push({id:"stage",txt:G(
      "خطوة القياس: النمط حي والغرفة مظلمة، والمؤشران عند "+sldFmt2(sm.c1)+" و"+sldFmt2(sm.c2)+" mm على مسطرة الشاشة، فالعرض الواقف بينهما "+sldFmt2(Math.round((sm.c2-sm.c1)*100)/100)+" mm. اسحب الشاشة إلى مسافة لم تقس عندها بعد واقرأها بعينك من مسطرة السكة المكبرة، ثم اسحب كل مؤشر إلى حافة صفر أول من صفرَي النطاق المركزي في حدود تسامح 0.15 mm، واضغط «تسجيل هذا القياس». قياساتك المحسوبة عند مسافات مختلفة الآن: "+sn.distinct+" من 5.",
      "The measuring step: the pattern is live and the room is dark, and the cursors stand at "+sldFmt2(sm.c1)+" and "+sldFmt2(sm.c2)+" mm on the screen ruler, so the standing width between them is "+sldFmt2(Math.round((sm.c2-sm.c1)*100)/100)+" mm. Drag the screen to a distance you have not measured at yet and read it with your eye from the magnified rail scale, then drag each cursor to the edge of a first minimum of the central maximum within the tolerance of 0.15 mm, and press Record this run. Your counted runs at distinct distances now: "+sn.distinct+" of 5.")});
  }else{
    steps.push({id:"stage",txt:G(
      "بيانات هذه الخرطوشة مكتملة: عندك "+sn.distinct+" مسافات مختلفة محسوبة من قياساتك واستخراجها مفتوح في لوحة الرسم والاستخراج. وقياس إضافي عند مسافة جديدة يدخل نقاط الرسم وميله كالمعتاد.",
      "The data of this cartridge is complete: you hold "+sn.distinct+" counted distinct distances from your runs and its extraction is open in the graph and extraction panel. An extra run at a new distance enters the points of the graph and its slope as usual.")});
  }
  if(lastRej88){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل في هذه الخرطوشة لم تُحسَب في الاستخراج، والسبب هو سبب البوابة نفسها: "+gateName88(lastRej88.gate)+". "+gateRemedy88(lastRej88.gate),
      "The last record press in this cartridge did not count in the extraction, and the reason is the gate's own: "+gateName88(lastRej88.gate)+". "+gateRemedy88(lastRej88.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم الخرطوشة "+(sn.ix+1)+": قياسات مسجلة "+sn.runsN+"، منها محسوبة "+sn.counted+" عند "+sn.distinct+" من 5 مسافات مختلفة، والاستخراج "+(ex.ok?"مفتوح من قياساتك":"مقفول حتى تكتمل المسافات الخمس المحسوبة")+". والخراطيش المكتملة الآن: "+sn.doneN+" من 3، ويكفي أي واحدة منها لهدف التجربة.",
    "Progress of cartridge "+(sn.ix+1)+": recorded runs "+sn.runsN+", of which "+sn.counted+" are counted at "+sn.distinct+" of the 5 distinct distances, and the extraction is "+(ex.ok?"open from your runs":"locked until the five counted distances are complete")+". And the cartridges complete now: "+sn.doneN+" of 3, and any one of them is enough for the goal of the experiment.")});
  if(sn.runsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.runsN+" من قياسات هذه الخرطوشة في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل قياس وحالته، فالمستبعد مكتوب بجانبه سبب استبعاده باسمه، واحذف أي قياس إن أردت، أو امسح قياسات الخرطوشة كلها وابدأ من جديد.",
      "You have "+sn.runsN+" of the runs of this cartridge in the table: open the Table panel from the tools rail and review every run and its status, for every excluded one has its exclusion cause written beside it by name, and delete any run if you wish, or clear all the runs of the cartridge and start afresh.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات الخرطوشة قيد القياس بمسافة كل قياس وعرضه وحالته، وسبب استبعاد ما استُبعد مكتوبًا باسمه، وزر حذف لكل قياس وزر مسح لقياسات الخرطوشة كلها.",
      "The Table panel in the tools rail gathers the runs of the cartridge in use, each with its distance, width and status, the cause of any exclusion written by name, a delete button for every run and a button to clear all the runs of the cartridge.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه الخرطوشة مفتوح من قياساتك: افتح لوحة «الرسم» واقرأ نقاط العرض W ضد المسافة L من قياساتك المحسوبة، وخطوات الميل بأرقامها، وطولك الموجي من الميل في عرض الشق على 2 مقابل المقبول لليزر الهيليوم نيون ونسبة خطئك.",
    "The extraction of this cartridge is open from your runs: open the Graph panel and read the points of the width W against the distance L from your counted runs, the slope steps with their numbers, and your wavelength from the slope times the slit width over 2 against the accepted value of the helium-neon laser and your percentage error.")
    :G(
    "استخراج هذه الخرطوشة مقفول حتى تكتمل خمسة قياسات محسوبة عند خمس مسافات مختلفة بها، وعندما يفتح يُحسب من قياساتك أنت داخل لوحة الرسم والاستخراج: النقاط، ومجموعا حواصل الضرب والمربعات، والميل، والطول الموجي من العلاقة المعلنة.",
    "The extraction of this cartridge is locked until five counted runs at five different distances with it are complete, and when it opens it is computed from your own runs inside the graph and extraction panel: the points, the two sums of products and squares, the slope, and the wavelength from the stated relation.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذه الخرطوشة مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو الخرطوشة المركّبة وقت الضغط، فلو أردت اعتماد خرطوشة أخرى ركّبها أولًا.",
    "This cartridge is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the cartridge fitted when you press it, so if you want another cartridge adopted, fit it first.")
    :G(
    "زر الإنهاء يظهر داخل استخراج الخرطوشة حين تكتمل مسافاتها الخمس المحسوبة، فركّب الخرطوشة المكتملة التي تريد اعتماد نتيجتها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a cartridge when its five counted distances are complete, so fit the completed cartridge whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId88(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej88)return "reject";
  return "stage";
}
function sig88(sn){
  return [sn.ix,sn.power?1:0,sn.shutter?1:0,sn.lights?1:0,sn.runsN,sn.counted,sn.distinct,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq88].join("|");
}
function scheduleGuide88(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide88(false);});
}
function renderGuide88(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap88();if(!sn)return;
  var sg=sig88(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps88(sn),act=activeId88(sn),actIx=0;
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
  var rb=document.getElementById("fs88OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide88(dir){
  var sn=snap88();if(!sn)return;
  var steps=steps88(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide88(true);
}
function openGuide88(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide88(true);
}
function closeGuide88(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide88(true);
}
function toggleGuide88(){
  if(!gEls)return;
  if(gOpen)closeGuide88("rail");else openGuide88();
}
function openPanel88(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:990,button:0}));}catch(e){}
  });
}
function buildStrip88(centre,shell){
  var strip=document.createElement("div");strip.className="fs88g-strip";strip.id="fs88Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs88g-img";
  var main=document.createElement("div");main.className="fs88g-main";
  var head=document.createElement("div");head.className="fs88g-head";
  var title=document.createElement("b");title.className="fs88g-title";
  var count=document.createElement("span");count.className="fs88g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs88g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs88g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs88g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs88g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs88g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs88g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs88g-btn fs88g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs88g-scrim";
  scrim.addEventListener("click",function(){closeGuide88("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide88(-1);});
  next.addEventListener("click",function(){navGuide88(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide88(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel88();});
  close.addEventListener("click",function(){closeGuide88("button");});
}
function ensureGuide88(){
  var shell=document.querySelector("#expStage .fs88-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs88OrbiBtn");
  if(rb&&!rb.getAttribute("data-g88")){
    rb.setAttribute("data-g88","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide88();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs88-centre");
  if(centre&&!centre.querySelector("#fs88Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip88(centre,shell);
    renderGuide88(true);
  }
  var stEl=document.getElementById("sldState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide88();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted cartridge's
   recorded state before and after a press of the bench's own
   record button. A press that added a counted run landed; a press
   that added an excluded run was refused by the gate named on the
   run itself (room lights, second minima or first-minimum edge);
   a press that added nothing was refused before recording (no
   pattern on the screen, or the cartridge table is full). Run
   counts, causes and switch booleans only: no wavelength, minimum
   position or hidden value is read for display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#sldRec"))return;
  var sn0=snap88();if(!sn0)return;
  var preN=sn0.runsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap88();if(!sn1)return;
    if(sn1.runsN>preN){
      var last=sn1.sm.runs[sn1.sm.runs.length-1];
      if(last&&last.counted){
        if(lastRej88){lastRej88=null;rejSeq88++;}
      }else if(last&&last.cause){
        lastRej88={gate:last.cause,t:Date.now()};
        rejSeq88++;
      }
    }
    else if(!sn1.finished){
      lastRej88={gate:preOn?"full":"nopattern",t:Date.now()};
      rejSeq88++;
    }
    else if(lastRej88){lastRej88=null;rejSeq88++;}
    scheduleGuide88();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide88();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide88();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide88("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#sldRec"))scheduleGuide88();
});
try{ensureGuide88();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG88=applyLang;
    applyLang=function(l){
      var r=prevLangG88.apply(this,arguments);
      try{gSig="";ensureGuide88();renderGuide88(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
