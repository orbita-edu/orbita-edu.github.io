
"use strict";
/* =====================================================================
   Exp 92 ONLY (Lab System V2, optics expansion): Orbi
   inside the lab. The compact Orbi entry in the workspace
   rail opens a guidance strip instead of jumping straight
   to the chat panel. The strip shows ONE step at a time,
   and every step text is generated at render time from the
   live state of this bench alone (the bench's own pure
   helpers over session.bench): which laser is fitted and
   its stated plate value, the power state, whether the
   pattern stands centred on the crosshair, the student's
   own fringe tally, the counted rows and displacement
   span of the fitted laser, and the gate name of the last
   record press the bench refused or excluded (tracked by
   comparing the bench state before and after the press,
   never by reading a hidden value). Nothing here writes
   to the bench: opening, navigating and closing the strip
   only read state, so the bench snapshot is untouched by
   the strip (the only writes are the guidance usage events
   appended to session.guideLog, beside the bench state,
   never inside it).
   INTEGRITY RULE: the strip explains procedure and state
   only. It never reads or reveals a hidden value (the
   true wavelength or the true fringe count at the
   standing displacement), never says how far the tally
   is from the true count, and never fills or suggests a
   reading; the only values it repeats are the ones the
   bench itself states openly (the fitted laser and its
   plate value, the power and centring states, the
   student's own tally, and the learner's own recorded
   rows and their stated exclusion causes). The free-ask
   button opens the existing Orbi panel, and guidance
   usage is logged on the session like other lab events.
   Only experiment 92 is affected; every other bench keeps
   its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej92=null,rejSeq92=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess92(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===92&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess92();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap92(){
  var s=sess92();if(!s)return null;
  var b=s.bench;
  if(typeof micExtract!=="function"||typeof mic2Smp!=="function")return null;
  var sm=mic2Smp(b),ex=micExtract(sm.runs,sm.plate);
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    power:!!b.power,on:!!b.power,
    centred:Math.hypot(sm.tx,sm.ty)<=16,
    runsN:sm.runs.length,counted:ex.gates.counted,distinct:ex.gates.distinct,
    span:ex.gates.span,
    doneN:b.samples.filter(function(s2){return micExtract(s2.runs,s2.plate).ok;}).length};
}
function gateName92(k){
  if(k==="centre")return G("بوابة التوسيط (النمط خارج الصليب، فالهدب عند موضع العدّ غير موسّطة والعدّ غير صادق)","the centring gate (the pattern stood off the crosshair, so the fringes at the counting mark were not centred and the count was not honest)");
  if(k==="reverse")return G("بوابة اتجاه واحد (عُكس اتجاه المرآة أثناء العدّ، فالهدب المتراجعة لا تُعدّ إلى الأمام)","the one-direction gate (the mirror direction was reversed while counting, and retraced fringes cannot be counted forward)");
  if(k==="miscount")return G("بوابة مطابقة العدّ (العدّ لا يطابق الهدب التي مرّت فعلًا عند الإزاحة الواقفة)","the count-matching gate (the count does not match the fringes that actually passed at the standing displacement)");
  if(k==="count")return G("بوابة تقدّم العدّاد (العدّاد لم يتقدّم عن آخر قياس محسوب)","the tally-advance gate (the tally did not advance past the last counted row)");
  if(k==="short")return G("بوابة الحد الأدنى (إزاحة أو عدّ أصغر من الحد المعلن للصف)","the minimum gate (displacement or count below the stated minimum for a row)");
  if(k==="nopattern")return G("بوابة غياب الهدب (الليزر مطفأ، فلا هدب على الشاشة والتسجيل مرفوض)","the no-fringes gate (the laser is off, so there are no fringes on the screen and recording is refused)");
  return G("بوابة امتلاء جدول الليزر (بلغ الليزر حده الأقصى من القياسات)","the laser table limit gate (the laser has reached its maximum number of rows)");
}
function gateRemedy92(k){
  if(k==="centre")return G("العلاج إجرائي: اسحب مسماري إمالة المرآة الثابتة حتى يستقر قلب النمط على الصليب، وأعد المرآة والعدّاد إلى الصفر، وعدّ من جديد.","The remedy is procedural: drag the two tilt screws of the fixed mirror until the heart of the pattern rests on the crosshair, return the mirror and the tally to zero, and count afresh.");
  if(k==="reverse")return G("العلاج إجرائي: حرّك المرآة في اتجاه واحد فقط أثناء أي عدّ، وإن تجاوزت عددك المستهدف سجّل عند العدد الذي وصلته ولا ترجع.","The remedy is procedural: move the mirror in one direction only during any count, and if you overshoot your target count, record at the count you reached and do not go back.");
  if(k==="miscount")return G("العلاج إجرائي: أعد المرآة والعدّاد إلى الصفر، ودوّر الجلبة ببطء شديد، وعدّ بالعدّاد أولًا بأول كل هدبة تعبر الصليب، وسجّل عند أعداد مختارة متباعدة.","The remedy is procedural: return the mirror and the tally to zero, turn the thimble very slowly, tally each fringe as it crosses the crosshair, and record at well separated chosen counts.");
  if(k==="count")return G("العلاج إجرائي: واصل تحريك المرآة في الاتجاه نفسه وعدّ هدبًا جديدة حتى يتجاوز عدّادك آخر عدد مسجل، ثم سجّل.","The remedy is procedural: keep moving the mirror in the same direction and count new fringes until your tally passes the last recorded count, then record.");
  if(k==="short")return G("العلاج إجرائي: واصل تحريك المرآة وعدّ الهدب حتى تتجاوز إزاحتك 5 µm وعدّك 10 هدب على الأقل، ثم سجّل.","The remedy is procedural: keep moving the mirror and counting fringes until your travel passes 5 µm and your count passes 10 fringes at least, then record.");
  if(k==="nopattern")return G("العلاج إجرائي: شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية حتى تظهر الهدب، ووسّط النمط، ثم عدّ وسجّل.","The remedy is procedural: switch the laser power on at the bench switches in the side menu or at the power supply rocker until the fringes stand, centre the pattern, then count and record.");
  return G("العلاج إجرائي: افتح جدول الليزر من شريط الأدوات واحذف قياسًا لا تحتاجه، أو امسح قياسات الليزر وابدأ من جديد، ثم سجّل.","The remedy is procedural: open the laser table from the tools rail and delete a row you do not need, or clear the rows of the laser and start afresh, then record.");
}
function steps92(sn){
  var ex=sn.ex,sm=sn.sm;
  var names=(typeof LANG!=="undefined"&&LANG==="en")?["Green laser","Helium-neon laser","Red diode laser"]:["ليزر أخضر","ليزر هيليوم نيون","ليزر أحمر"];
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الليزر قيد القياس: "+names[sn.ix]+" قيمة لوحته "+sm.plate+" nm، الليزر "+(sn.ix+1)+" من 3، ولكل ليزر قياساته وموضع مرآته وعدّاده وتوسيطه واستخراجه المحفوظة وحدها، والطول الموجي الحقيقي مخفي ولا يُنقش على الليزر. هدف التجربة يتحقق بإكمال أي ليزر واحد: خمسة قياسات محسوبة بمدى إزاحة 40 µm على الأقل به، والمعتمد عند الإنهاء هو قيد القياس وقت الضغط.",
    "The laser in use: the "+names[sn.ix]+" of plate "+sm.plate+" nm, laser "+(sn.ix+1)+" of 3, and every laser keeps its own preserved rows, mirror position, tally, centring and extraction, with the true wavelength hidden and never engraved on the laser. The goal is satisfied by completing any one laser: five counted rows spanning at least 40 µm with it, and the laser adopted at the finish is the one in use when you press.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: قياسات الليزر "+(sn.ix+1)+" المسجلة "+sn.runsN+"، منها محسوبة "+sn.counted+" بمدى إزاحة "+sn.span.toFixed(1)+" µm. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the recorded rows of laser "+(sn.ix+1)+" are "+sn.runsN+", of which "+sn.counted+" are counted spanning "+sn.span.toFixed(1)+" µm. To redo it, leave the lab and enter the experiment afresh.")});
  }else if(!sn.power){
    steps.push({id:"stage",txt:G(
      "خطوة التشغيل: طاقة الليزر مطفأة الآن، فلا هدب على الشاشة والتسجيل مرفوض. شغّلها من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد، ثم وسّط النمط بمسامير الإمالة قبل العدّ.",
      "The switching-on step: the laser power is off now, so there are no fringes on the screen and recording is refused. Switch it on at the bench switches in the side menu or at the power supply rocker in the scene, then centre the pattern with the tilt screws before counting.")});
  }else if(!sn.centred){
    steps.push({id:"stage",txt:G(
      "خطوة التوسيط: الهدب موجودة لكن قلب النمط خارج الصليب، فالعدّ الآن غير صادق وأي قياس تسجّله يُستبعد. اسحب مسماري إمالة المرآة الثابتة ببطء، واحدًا في كل مرة، حتى يستقر قلب النمط على الصليب، ثم ابدأ من إزاحة صفر وعدّاد صفر.",
      "The centring step: the fringes stand, but the heart of the pattern is off the crosshair, so counting now is not honest and any row you record is excluded. Drag the two tilt screws of the fixed mirror slowly, one at a time, until the heart of the pattern rests on the crosshair, then start from zero travel and a zero tally.")});
  }else if(!ex.ok){
    steps.push({id:"stage",txt:G(
      "خطوة القياس: النمط موسّط على الصليب وعدّادك عند "+sm.tally+" هدبة. اسحب ببطء حول جلبة الميكرومتر في اتجاه واحد فقط، وعدّ كل هدبة تعبر الصليب بالعدّاد أولًا بأول، واقرأ إزاحة المرآة بعينك على شريط الميكرومتر المكبّر، واضغط «تسجيل هذا القياس» عند أعداد مختارة متباعدة. قياساتك المحسوبة الآن: "+sn.counted+" من 5، ومدى إزاحتها "+sn.span.toFixed(1)+" من 40 µm.",
      "The measuring step: the pattern is centred on the crosshair and your tally stands at "+sm.tally+" fringes. Drag slowly around the micrometer thimble in one direction only, tally every fringe crossing the crosshair as it passes, read the mirror travel with your eye on the magnified micrometer strip, and press Record this run at well separated counts you choose. Your counted rows now: "+sn.counted+" of 5, spanning "+sn.span.toFixed(1)+" of 40 µm.")});
  }else{
    steps.push({id:"stage",txt:G(
      "بيانات هذا الليزر مكتملة: عندك "+sn.counted+" قياسات محسوبة بمدى إزاحة "+sn.span.toFixed(1)+" µm من قياساتك واستخراجها مفتوح في لوحة الرسم والاستخراج. وقياس إضافي عند عدد أبعد يدخل نقاط الرسم وميله كالمعتاد.",
      "The data of this laser is complete: you hold "+sn.counted+" counted rows spanning "+sn.span.toFixed(1)+" µm from your measurements and its extraction is open in the graph and extraction panel. An extra row at a farther count enters the points of the graph and its slope as usual.")});
  }
  if(lastRej92){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل في هذا الليزر لم تُحسَب في الاستخراج، والسبب هو سبب البوابة نفسها: "+gateName92(lastRej92.gate)+". "+gateRemedy92(lastRej92.gate),
      "The last record press in this laser did not count in the extraction, and the reason is the gate's own: "+gateName92(lastRej92.gate)+". "+gateRemedy92(lastRej92.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم الليزر "+(sn.ix+1)+": قياسات مسجلة "+sn.runsN+"، منها محسوبة "+sn.counted+" من 5 بمدى إزاحة "+sn.span.toFixed(1)+" من 40 µm، والاستخراج "+(ex.ok?"مفتوح من قياساتك":"مقفول حتى تكتمل القياسات الخمس المحسوبة بمداها")+". والليزرات المكتملة الآن: "+sn.doneN+" من 3، ويكفي أي واحد منها لهدف التجربة.",
    "Progress of laser "+(sn.ix+1)+": recorded rows "+sn.runsN+", of which "+sn.counted+" are counted of the 5, spanning "+sn.span.toFixed(1)+" of 40 µm, and the extraction is "+(ex.ok?"open from your rows":"locked until the five counted rows and their span are complete")+". The lasers complete now: "+sn.doneN+" of 3, and any one of them is enough for the goal of the experiment.")});
  if(sn.runsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.runsN+" من قياسات هذا الليزر في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل قياس وحالته، فالمستبعد مكتوب بجانبه سبب استبعاده باسمه، واحذف أي قياس لا تريده من زر الحذف بجانبه.",
      "You have "+sn.runsN+" of the rows of this laser in the table: open the Table panel from the tools rail and review every row and its status, for every excluded one has its exclusion cause written beside it by name, and delete any row you do not want with the delete button beside it.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات الليزر قيد القياس بعدد كل قياس وإزاحته وحالته، وسبب استبعاد ما استُبعد مكتوبًا باسمه، وزر حذف لكل قياس وزر لمسح قياسات الليزر كلها والبدء من جديد.",
      "The Table panel in the tools rail gathers the rows of the laser in use, each with its count, travel and status, the cause of any exclusion written by name, a delete button for every row and a button to clear all the rows of the laser and start afresh.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذا الليزر مفتوح من قياساتك: افتح لوحة «الرسم» واقرأ نقاط إزاحة المرآة d ضد عدد الهدب N من قياساتك المحسوبة، وخطوات الميل بأرقامها، وطولك الموجي ضعفًا للميل مقابل قيمة اللوحة.",
    "The extraction of this laser is open from your rows: open the Graph panel and read the points of the mirror travel d against the fringe count N from your counted rows, the slope steps with their numbers, and your wavelength as twice the slope against the plate value.")
    :G(
    "استخراج هذا الليزر مقفول حتى تكتمل خمسة قياسات محسوبة بمدى إزاحة 40 µm على الأقل به، وعندما يفتح يُحسب من قياساتك أنت داخل لوحة الرسم والاستخراج: النقاط، ومجموعا حواصل الضرب والمربعات، والميل، والطول الموجي ضعفًا للميل.",
    "The extraction of this laser is locked until five counted rows spanning at least 40 µm with it are complete, and when it opens it is computed from your own rows inside the graph and extraction panel: the points, the two sums of products and squares, the slope, and the wavelength as twice the slope.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذا الليزر مكتمل: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو الليزر المركّب وقت الضغط، فلو أردت اعتماد ليزر آخر ركّبه أولًا من قائمة العينات.",
    "This laser is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the laser fitted when you press it, so if you want another laser adopted, fit it first from the sample popover.")
    :G(
    "زر الإنهاء يظهر داخل استخراج الليزر حين تكتمل قياساته الخمس المحسوبة بمداها، فركّب الليزر المكتمل الذي تريد اعتماد نتيجته واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a laser when its five counted rows and their span are complete, so fit the completed laser whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId92(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej92)return "reject";
  return "stage";
}
function sig92(sn){
  return [sn.ix,sn.power?1:0,sn.centred?1:0,sn.runsN,sn.counted,sn.distinct,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq92].join("|");
}
function scheduleGuide92(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide92(false);});
}
function renderGuide92(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap92();if(!sn)return;
  var sg=sig92(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps92(sn),act=activeId92(sn),actIx=0;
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
  var rb=document.getElementById("fs92OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide92(dir){
  var sn=snap92();if(!sn)return;
  var steps=steps92(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide92(true);
}
function openGuide92(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide92(true);
}
function closeGuide92(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide92(true);
}
function toggleGuide92(){
  if(!gEls)return;
  if(gOpen)closeGuide92("rail");else openGuide92();
}
function openPanel92(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:990,button:0}));}catch(e){}
  });
}
function buildStrip92(centre,shell){
  var strip=document.createElement("div");strip.className="fs92g-strip";strip.id="fs92Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs92g-img";
  var main=document.createElement("div");main.className="fs92g-main";
  var head=document.createElement("div");head.className="fs92g-head";
  var title=document.createElement("b");title.className="fs92g-title";
  var count=document.createElement("span");count.className="fs92g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs92g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs92g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs92g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs92g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs92g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs92g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs92g-btn fs92g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs92g-scrim";
  scrim.addEventListener("click",function(){closeGuide92("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide92(-1);});
  next.addEventListener("click",function(){navGuide92(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide92(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel92();});
  close.addEventListener("click",function(){closeGuide92("button");});
}
function ensureGuide92(){
  var shell=document.querySelector("#expStage .fs92-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs92OrbiBtn");
  if(rb&&!rb.getAttribute("data-g92")){
    rb.setAttribute("data-g92","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide92();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs92-centre");
  if(centre&&!centre.querySelector("#fs92Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip92(centre,shell);
    renderGuide92(true);
  }
  var stEl=document.getElementById("micState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide92();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted laser's
   recorded state before and after a press of the bench's own
   record button. A press that added a counted row landed; a press
   that added an excluded row was refused by the gate named on the
   row itself (centring, reversal, count mismatch, tally advance
   or minimum); a press that added nothing was refused before
   recording (no fringes on the screen, or the laser table is
   full). Row counts, causes and switch booleans only: no
   wavelength, true fringe count or hidden value is read for
   display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#micRec"))return;
  var sn0=snap92();if(!sn0)return;
  var preN=sn0.runsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap92();if(!sn1)return;
    if(sn1.runsN>preN){
      var last=sn1.sm.runs[sn1.sm.runs.length-1];
      if(last&&last.counted){
        if(lastRej92){lastRej92=null;rejSeq92++;}
      }else if(last&&last.cause){
        lastRej92={gate:last.cause,t:Date.now()};
        rejSeq92++;
      }
    }
    else if(!sn1.finished){
      lastRej92={gate:preOn?"full":"nopattern",t:Date.now()};
      rejSeq92++;
    }
    else if(lastRej92){lastRej92=null;rejSeq92++;}
    scheduleGuide92();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide92();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide92();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide92("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#micRec"))scheduleGuide92();
});
try{ensureGuide92();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG92=applyLang;
    applyLang=function(l){
      var r=prevLangG92.apply(this,arguments);
      try{gSig="";ensureGuide92();renderGuide92(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
