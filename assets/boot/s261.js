
"use strict";
/* =====================================================================
   Exp 22 ONLY (Lab System V2, sixteenth conversion): Orbi inside
   the lab. The compact Orbi entry in the workspace rail now opens a
   guidance strip instead of jumping straight to the chat panel. The
   strip shows ONE step at a time, and every step text is generated
   at render time from the live state of this bench alone: whether
   the release clamp grips the bob, the set length the scene itself
   draws, whether the kit stopwatch is running and the time standing
   on its display, the learner's own recorded rows and their
   distinct lengths, whether the extraction is open, and the gate
   name of the last record or watch press the bench refused
   (predicted from the bench state at the press itself, by the
   bench's own gate conditions, and confirmed for the record press
   by the recorded rows not changing). Nothing here writes to the
   bench: opening, navigating and closing the strip only read
   state, so the bench snapshot is untouched by the strip (the
   only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden value: the accepted g is the
   unknown of this experiment until the bench's own extraction
   reveals it, so the strip never names it, never computes an
   expected period for the set length, and never says how close a
   standing watch value is to any true time; the only values it
   repeats are the ones the bench itself states openly (the set
   length the scene draws, the standing stopwatch display the
   learner reads, the stated ten oscillations and five lengths,
   and the learner's own recorded rows and counts). The free-ask
   button opens the existing Orbi panel (the same shared
   conversation, whose bench-context answers read this same bench
   through the platform's live harvest), and guidance usage is
   logged on the session like other lab events. Only experiment
   21 is affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej22=null,rejSeq22=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess22(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===22&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess22();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf22(rows){
  try{
    if(window.ORB_LAB_22&&typeof window.ORB_LAB_22.extract==="function")return window.ORB_LAB_22.extract(rows);
  }catch(e){}
  var seen={},distinct=0;
  (rows||[]).forEach(function(r){if(!seen[r.h]){seen[r.h]=1;distinct++;}});
  if(distinct<5)return {ok:false,distinct:distinct};
  var sxy=0,sxx=0;
  rows.forEach(function(r){sxy+=r.t2*r.h;sxx+=r.t2*r.t2;});
  var slope=sxx?sxy/sxx:0;if(!(slope>0))return {ok:false,distinct:distinct};
  return {ok:true,distinct:distinct,slope:slope};
}
function rowsSig22(rows){return (rows||[]).map(function(r){return r.h+","+r.t;}).join(";");}
function snap22(){
  var s=sess22();if(!s)return null;
  var b=s.bench,rows=s.rows,ex=exOf22(rows);
  var seen={},dist=0;
  rows.forEach(function(r){if(!seen[r.h]){seen[r.h]=1;dist++;}});
  var swRun=false,swVal=0;
  try{if(s.sw){swRun=!!s.sw.isRunning();swVal=+s.sw.value()||0;}}catch(e){}
  return {s:s,b:b,rows:rows,ex:ex,dist:dist,
    finished:!!s.finished,magnet:!!b.magnet,h:b.h,L:b.h,
    swRun:swRun,swVal:swVal,falling:!!b.falling,landed:!!b.landed};
}
function gateName22(k){
  if(k==="magnet")return G("بوابة المغناطيس الممسك (ساعة الإيقاف لا تبدأ والكرة ممسوكة بالمغناطيس الكهربائي، لأن التوقيت يبدأ من لحظة إفلات حقيقية والكرة لا تتحرك وهي ممسوكة)","the magnet holding gate (the stopwatch cannot start while the electromagnet holds the ball, because the timing starts from a real instant of release and the ball cannot move while it is held)");
  if(k==="falling")return G("بوابة السقوط الجاري (زر التسجيل لا يعمل والكرة ما زالت تهبط، لأن القراءة تقترن بزمن سقوط اكتمل بملامسة الأرض)","the fall in progress gate (the record button does not act while the ball is still falling, because a reading pairs with the time of a fall completed by touching the ground)");
  if(k==="running")return G("بوابة الساعة العاملة (زر التسجيل لا يعمل وساعة الإيقاف ما زالت تعمل، لأن القيمة المسجلة هي ما تقف عليه شاشة الساعة بعد إيقافها)","the watch running gate (the record button does not act while the stopwatch is still running, because the recorded value is what the watch display stands on after it is stopped)");
  if(k==="notime")return G("بوابة غياب القياس (لا توجد قراءة زمن واقفة على الساعة بعد، فلا شيء يُسجَّل قبل إفلات الكرة وتوقيت سقوطها؛ ويلزم زمن أكبر من 0.05 s حتى يقبل التسجيل)","the no timing yet gate (there is no measured time standing on the watch yet, so nothing is recorded before the ball is released and its fall is timed; a time greater than 0.05 s is required before recording is accepted)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy22(k){
  if(k==="magnet")return G("العلاج إجرائي: اقطع المغناطيس أولًا بلمسه في المشهد أو بزر الإفلات، ثم شغّل الساعة بضغطتك في لحظة الإفلات نفسها.","The remedy is procedural: cut the magnet first by tapping it in the scene or the release button, then start the watch with your tap at the very instant of release.");
  if(k==="falling")return G("العلاج إجرائي: انتظر حتى تلامس الكرة الأرض ويكتمل السقوط، وأوقف الساعة بضغطتك عند اللمس، ثم اضغط زر التسجيل.","The remedy is procedural: wait until the ball touches the ground and the fall is complete, stop the watch with your tap at the contact, then press the record button.");
  if(k==="running")return G("العلاج إجرائي: أوقف الساعة بضغطتك لحظة ملامسة الكرة الأرض، ثم اضغط زر التسجيل فتُسجَّل القيمة الواقفة نفسها.","The remedy is procedural: stop the watch with your tap at the instant the ball touches the ground, then press the record button and the standing value itself is recorded.");
  if(k==="notime")return G("العلاج إجرائي: اقطع المغناطيس لإفلات الكرة، وشغّل الساعة عند الإفلات وأوقفها عند ملامسة الأرض، ثم سجّل.","The remedy is procedural: cut the magnet to release the ball, start the watch at the release and stop it when the ball touches the ground, then record.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps22(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "هذه منصة السقوط الحر: ارتفاع الإسقاط يُضبَط بسحب عربة المغناطيس والكرة نفسها على تدريج البرج من 0.40 m إلى 2.00 m بخطوات 0.05 m، وزمن التجربة بطيء بمقياس معلن (كل ثانية تجربة بأربع ثوانٍ حقيقية) وساعة الإيقاف تعرض زمن التجربة نفسه، وكل قراءة توقيت لسقوط واحد بضغطاتك أنت عند الإفلات وعند ملامسة الأرض، والقيمة المسجلة هي ما تقف عليه شاشة الساعة مقربًا مرة واحدة إلى 0.01 s. يلزم قراءات عند خمسة ارتفاعات مختلفة على الأقل حتى يفتح رسم الارتفاع h مقابل مربع الزمن t² واستخراج g من ضعف ميل خطه المار بنقطة الأصل. لا عينات في هذه التجربة: المجهول هو ثابت الجاذبية نفسه.",
    "This is the free fall bench: the drop height is set by dragging the magnet carriage and the ball themselves along the tower scale from 0.40 m to 2.00 m in steps of 0.05 m, experiment time runs slowly at a stated scale (one experiment second for four real seconds) and the stopwatch displays that same experiment time, every reading times one fall with your own taps at the release and at the landing, and the recorded value is what the stopwatch display stands on, rounded once to 0.01 s. Readings at at least five different heights are required before the graph of the height h against the square of the time t² opens and g is extracted as twice the slope of its line through the origin. There are no samples in this experiment: the unknown is the constant of gravity itself.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: قراءاتك "+sn.rows.length+" عند "+sn.dist+" ارتفاعات مختلفة كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your readings are "+sn.rows.length+" at "+sn.dist+" different heights, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.falling){
    steps.push({id:"stage",txt:G(
      "خطوة التوقيت: الكرة تهبط الآن بزمن التجربة البطيء من الارتفاع "+sn.h.toFixed(2)+" m. راقب قاع البرج، وفي اللحظة التي تلامس فيها الكرة الأرض أوقف ساعة الإيقاف بضغطتك؛ لحظة اللمس هي نهاية السقوط كله، وأي تأخير بعدها يدخل زمنك المسجل كله.",
      "The timing step: the ball is now falling in slow experiment time from the height "+sn.h.toFixed(2)+" m. Watch the base of the tower, and at the instant the ball touches the ground stop the stopwatch with your tap; the instant of contact is the end of the whole fall, and any delay after it enters your recorded time in full.")});
  }else if(sn.landed){
    steps.push({id:"stage",txt:G(
      "خطوة التسجيل: الكرة لامست الأرض من الارتفاع "+sn.h.toFixed(2)+" m. إن لم تكن أوقفت الساعة بعد فأوقفها الآن، ثم اضغط «تسجيل القراءة» فيقترن الارتفاع بالزمن الذي قسته كما يقف على الشاشة وبمربعه، ويعيد المغناطيس إمساك الكرة عند الارتفاع استعدادًا للقياس التالي.",
      "The recording step: the ball has touched the ground from the height "+sn.h.toFixed(2)+" m. If you have not stopped the watch yet, stop it now, then press Record reading and the height is paired with the time you measured exactly as it stands on the display and with its square, and the magnet holds the ball at the height again, ready for the next measurement.")});
  }else if(sn.magnet){
    steps.push({id:"stage",txt:G(
      "خطوة الضبط والإفلات: المغناطيس ممسك بالكرة عند الارتفاع المضبوط الآن h يساوي "+sn.h.toFixed(2)+" m كما يرسمه المشهد. اسحب العربة والكرة إلى أعلى أو إلى أسفل لتغيير الارتفاع إن أردت، وجهّز إصبعك على زر الساعة، ثم المس المغناطيس في المشهد أو اضغط زر قطع المغناطيس لإفلات الكرة، وشغّل الساعة بضغطتك في لحظة الإفلات نفسها. الساعة لا تبدأ والكرة ممسوكة، فلا تحاول تشغيلها قبل الإفلات.",
      "The setting and release step: the magnet holds the ball at the height set now, h = "+sn.h.toFixed(2)+" m as the scene draws it. Drag the carriage and the ball up or down to change the height if you wish, get your finger ready on the watch button, then tap the magnet in the scene or press the magnet cut button to release the ball, and start the stopwatch with your tap at the very instant of release. The watch cannot start while the ball is held, so do not try to start it before the release.")});
  }else if(sn.swRun){
    steps.push({id:"stage",txt:G(
      "خطوة انتظار اللمس: المغناطيس مقطوع وساعة الإيقاف تعمل بضغطتك. أبقِ عينك على قاع البرج، فحين تلامس الكرة الأرض أوقف الساعة فورًا، ثم سجّل القراءة قبل أن تغيّر الارتفاع، لأن تغييره يبطل هذا التشغيل ويصفّر الساعة.",
      "The waiting for contact step: the magnet is cut and the stopwatch is running on your tap. Keep your eye on the base of the tower; when the ball touches the ground stop the watch at once, then record the reading before you change the height, because changing it voids this run and resets the watch.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة بدء تشغيل جديد: المغناطيس مقطوع والكرة حرة وساعة الإيقاف واقفة. أعد تفعيل المغناطيس بلمسه في المشهد أو بزر إعادة التفعيل فيمسك الكرة عند الارتفاع المختار، ثم اقطعه من جديد لإفلاتها ووقّت سقوطها بضغطاتك عند الإفلات وعند ملامسة الأرض.",
      "The new run step: the magnet is cut, the ball is free and the stopwatch stands still. Re-arm the magnet by tapping it in the scene or the re-arm button and it holds the ball at the chosen height, then cut it again to release it and time its fall with your taps at the release and at the landing.")});
  }
  if(lastRej22){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل جدولك، والسبب هو سبب البوابة نفسها: "+gateName22(lastRej22.gate)+". "+gateRemedy22(lastRej22.gate),
      "The last press did not enter your table, and the reason is the gate's own: "+gateName22(lastRej22.gate)+". "+gateRemedy22(lastRej22.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: قراءات مسجلة "+sn.rows.length+"، عند "+sn.dist+" من خمسة ارتفاعات مختلفة يلزمها الاستخراج، واستخراجك "+(ex.ok?"مفتوح من قراءاتك":"مقفول حتى تكتمل الارتفاعات الخمسة المختلفة")+". والارتفاع المضبوط الآن "+sn.h.toFixed(2)+" m، ووزّع ارتفاعاتك الباقية على مدى البرج كله من القصير إلى الطويل، فنقاط متباعدة تقوّي ميل خطك وتضعّف أثر أي خطأ توقيت مفرد. ولاحظ أن تسجيل قراءة عند ارتفاع سجلته من قبل يستبدل صف ذلك الارتفاع، فارتفاعاتك المختلفة هي صفوفك نفسها.",
    "Your progress: "+sn.rows.length+" readings recorded, at "+sn.dist+" of the five different heights the extraction requires, and your extraction is "+(ex.ok?"open from your readings":"locked until the five different heights are complete")+". The height set now is "+sn.h.toFixed(2)+" m; spread your remaining heights over the whole tower from short to tall, for well spread points strengthen the slope of your line and weaken the effect of any single timing error. Note that recording a reading at a height you already recorded replaces that height's row, so your different heights are your rows themselves.")});
  if(sn.rows.length){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows.length+" قراءات في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف بارتفاعه وزمن سقوطه ومربع زمنه، واحذف أي صف من زر حذفه إن وقّتّه عند ارتفاع غير ارتفاعه المضبوط أو أخطأت لحظة اللمس فيه، ثم أعد قياسه. صف واحد بتوقيت خاطئ يزيح نقطة رسمك عن الخط.",
      "You have "+sn.rows.length+" readings in the table: open the Table panel from the tools rail and review every row with its height, its fall time and its squared time, deleting any row from its delete button if you timed it at a height other than its set height or mistook the instant of contact in it, then measure it again. One row with a wrong timing shifts its graph point off the line.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قراءاتك: ستجد فيها لكل قياس ارتفاعه المضبوط، وزمن سقوطه كما وقفت عليه شاشة الساعة مقربًا إلى 0.01 s، ومربع هذا الزمن t²، وزرًا لحذف أي صف. لا يوجد ما تكتبه بيدك: القراءة تُلتقط من الساعة كما تقف.",
      "The Table panel in the tools rail gathers your readings: for every measurement you will find its set height, its fall time as the stopwatch display stood, rounded to 0.01 s, and the square of that time t², with a button to delete any row. There is nothing to type: the reading is captured from the watch as it stands.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراجك مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأ خطواته بأرقامك: خط أفضل مطابقة بالمربعات الصغرى يمر بنقطة الأصل على نقاط h مقابل t²، وخطوة الميل الصريحة بتغيّر الارتفاع على خطك عبر مدى مربعات أزمنتك مقسومًا على هذا المدى، ثم g من ضعف الميل، مقابل القيمة المقبولة ونسبة خطئك ودرجتك.",
    "Your extraction is open from your readings: open the Graph panel and read its steps with your numbers: the least squares best fit line through the origin over your points of h against t², the explicit slope step as the change of height along your line across the span of your squared times divided by that span, then g from twice the slope, against the accepted value, your percentage error and your score.")
    :G(
    "الاستخراج مقفول حتى تسجل قراءات عند خمسة ارتفاعات مختلفة على الأقل: g تأتي من ميل خط واحد يلائم نقاطك كلها معًا ويمر بنقطة الأصل، فلا استخراج من ارتفاع أو ارتفاعين، وكل ذلك يُحسَب من قراءاتك أنت داخل لوحة الرسم والاستخراج عندما يفتح.",
    "The extraction is locked until you record readings at at least five different heights: g comes from the slope of one line fitted to all your points together and passing through the origin, so there is no extraction from one or two heights, and all of it is computed from your own readings inside the graph and extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، فرسمك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete: open the Graph panel and press the Finish the experiment and save my result button there, for your graph, extraction and score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل الاستخراج حين تكتمل قراءات خمسة ارتفاعات مختلفة، فأكمل ارتفاعاتك المتبقية واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction when readings at five different heights are complete, so complete your remaining heights and press it from the graph and extraction panel.")});
  return steps;
}
function activeId22(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej22)return "reject";
  return "stage";
}
function sig22(sn){
  return [sn.magnet?1:0,sn.h,sn.swRun?1:0,sn.swVal>0?1:0,sn.rows.length,sn.dist,
    sn.ex.ok?1:0,sn.finished?1:0,sn.falling?1:0,sn.landed?1:0,rejSeq22].join("|");
}
function scheduleGuide22(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide22(false);});
}
function renderGuide22(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap22();if(!sn)return;
  var sg=sig22(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps22(sn),act=activeId22(sn),actIx=0;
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
  var rb=document.getElementById("fs22OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide22(dir){
  var sn=snap22();if(!sn)return;
  var steps=steps22(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide22(true);
}
function openGuide22(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide22(true);
}
function closeGuide22(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide22(true);
}
function toggleGuide22(){
  if(!gEls)return;
  if(gOpen)closeGuide22("rail");else openGuide22();
}
function openPanel22(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function buildStrip22(centre,shell){
  var strip=document.createElement("div");strip.className="fs22g-strip";strip.id="fs22Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs22g-img";
  var main=document.createElement("div");main.className="fs22g-main";
  var head=document.createElement("div");head.className="fs22g-head";
  var title=document.createElement("b");title.className="fs22g-title";
  var count=document.createElement("span");count.className="fs22g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs22g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs22g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs22g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs22g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs22g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs22g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs22g-btn fs22g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs22g-scrim";
  scrim.addEventListener("click",function(){closeGuide22("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide22(-1);});
  next.addEventListener("click",function(){navGuide22(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide22(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel22();});
  close.addEventListener("click",function(){closeGuide22("button");});
}
function ensureGuide22(){
  var shell=document.querySelector("#expStage .fs22-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs22OrbiBtn");
  if(rb&&!rb.getAttribute("data-g22")){
    rb.setAttribute("data-g22","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide22();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs22-centre");
  if(centre&&!centre.querySelector("#fs22Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip22(centre,shell);
    renderGuide22(true);
  }
  var stEl=document.getElementById("ffState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide22();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last refused press tracker: the gate of a refused press is
   predicted from the bench state at the press itself, by the
   bench's own gate conditions (the stopwatch start attempted
   while the clamp grips the bob, a record press while the watch
   is still running, or a record press with no measured time
   standing), and for the record press it is confirmed by the
   recorded rows not changing across the press. A press that
   changed the rows landed, and clears any earlier refusal. The
   learner's own recorded readings and openly drawn state only:
   no accepted value and no expected period is read for display
   here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(t.closest(".lab-sw-main")){
    var snC=snap22();
    if(snC&&!snC.finished&&snC.held&&!snC.swRun){
      lastRej22={gate:"magnet",t:Date.now()};rejSeq22++;
      scheduleGuide22();
    }
    return;
  }
  if(!t.closest("#ffRecord"))return;
  var sn0=snap22();if(!sn0)return;
  var preSig=rowsSig22(sn0.rows);
  var predicted=null;
  if(!sn0.finished){
    if(sn0.falling)predicted="falling";
    else if(sn0.swRun)predicted="running";
    else if(!(sn0.swVal>0.05))predicted="notime";
  }
  setTimeout(function(){
    var sn1=snap22();if(!sn1)return;
    if(rowsSig22(sn1.rows)!==preSig){
      if(lastRej22){lastRej22=null;rejSeq22++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej22={gate:predicted,t:Date.now()};rejSeq22++;
    }
    else if(lastRej22){lastRej22=null;rejSeq22++;}
    scheduleGuide22();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide22();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide22();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide22("escape");
});
try{ensureGuide22();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG22=applyLang;
    applyLang=function(l){
      var r=prevLangG22.apply(this,arguments);
      try{gSig="";ensureGuide22();renderGuide22(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
