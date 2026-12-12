
"use strict";
/* =====================================================================
   Exp 21 ONLY (Lab System V2, fifteenth conversion): Orbi inside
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
var lastRej21=null,rejSeq21=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess21(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===21&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess21();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf21(rows){
  try{
    if(window.ORB_LAB_21&&typeof window.ORB_LAB_21.extract==="function")return window.ORB_LAB_21.extract(rows);
  }catch(e){}
  var seen={},distinct=0;
  (rows||[]).forEach(function(r){if(!seen[r.L]){seen[r.L]=1;distinct++;}});
  if(distinct<5)return {ok:false,distinct:distinct};
  var n=rows.length,sx=0,sy=0,sxx=0,sxy=0;
  rows.forEach(function(r){var x=r.L,y=r.T2;sx+=x;sy+=y;sxx+=x*x;sxy+=x*y;});
  var den=n*sxx-sx*sx;if(!den)return {ok:false,distinct:distinct};
  var slope=(n*sxy-sx*sy)/den;if(!(slope>0))return {ok:false,distinct:distinct};
  return {ok:true,distinct:distinct,slope:slope};
}
function rowsSig21(rows){return (rows||[]).map(function(r){return r.L+","+r.t;}).join(";");}
function snap21(){
  var s=sess21();if(!s)return null;
  var b=s.bench,rows=s.rows,ex=exOf21(rows);
  var seen={},dist=0;
  rows.forEach(function(r){if(!seen[r.L]){seen[r.L]=1;dist++;}});
  var swRun=false,swVal=0;
  try{if(s.sw){swRun=!!s.sw.isRunning();swVal=+s.sw.value()||0;}}catch(e){}
  return {s:s,b:b,rows:rows,ex:ex,dist:dist,
    finished:!!s.finished,held:!!b.held,L:b.L,
    swRun:swRun,swVal:swVal};
}
function gateName21(k){
  if(k==="clamp")return G("بوابة الماسك الممسك (ساعة الإيقاف لا تبدأ والكرة ممسوكة بماسك الإفلات، لأن التوقيت يبدأ من مرور حقيقي بأدنى نقطة والكرة لا تتحرك وهي ممسوكة)","the clamp holding gate (the stopwatch cannot start while the release clamp grips the bob, because the timing starts from a real passage through the lowest point and the bob cannot move while it is held)");
  if(k==="running")return G("بوابة الساعة العاملة (زر التسجيل لا يعمل وساعة الإيقاف ما زالت تعمل، لأن القيمة المسجلة هي ما تقف عليه شاشة الساعة بعد إيقافها)","the watch running gate (the record button does not act while the stopwatch is still running, because the recorded value is what the watch display stands on after it is stopped)");
  if(k==="notime")return G("بوابة غياب القياس (لا توجد قراءة زمن واقفة على الساعة بعد، فلا شيء يُسجَّل قبل إفلات الكرة وتوقيت ذبذباتها)","the no timing yet gate (there is no measured time standing on the watch yet, so nothing is recorded before the bob is released and its oscillations are timed)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy21(k){
  if(k==="clamp")return G("العلاج إجرائي: أفلت الكرة أولًا بلمس الماسك الأصفر في المشهد أو زر الإفلات، ثم شغّل الساعة عند مرورها بأدنى نقطة.","The remedy is procedural: release the bob first by tapping the amber clamp in the scene or the release button, then start the watch as it passes the lowest point.");
  if(k==="running")return G("العلاج إجرائي: أوقف الساعة بضغطتك عند مرور الكرة بأدنى نقطة بعد الذبذبة العاشرة، ثم اضغط زر التسجيل فتُسجَّل القيمة الواقفة نفسها.","The remedy is procedural: stop the watch with your tap as the bob passes the lowest point after the tenth oscillation, then press the record button and the standing value itself is recorded.");
  if(k==="notime")return G("العلاج إجرائي: أفلت الكرة، وشغّل الساعة عند أدنى نقطة، وعُدّ عشر ذبذبات كاملة وأوقفها، ثم سجّل.","The remedy is procedural: release the bob, start the watch at the lowest point, count ten complete oscillations and stop it, then record.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps21(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "هذه منصة البندول البسيط: طول الخيط يُضبَط بسحب الكرة نفسها على تدريج المسطرة من 0.20 m إلى 2.00 m بخطوات 0.05 m، وكل قراءة توقيت لعشر ذبذبات كاملة بساعة الإيقاف وبضغطاتك أنت، والقيمة المسجلة هي ما تقف عليه شاشة الساعة بالضبط. يلزم قراءات عند خمسة أطوال مختلفة على الأقل حتى يفتح رسم مربع الزمن الدوري T² مقابل الطول L واستخراج g من ميل خطه. لا عينات في هذه التجربة: المجهول هو ثابت الجاذبية نفسه.",
    "This is the simple pendulum bench: the string length is set by dragging the bob itself along the ruler graduations from 0.20 m to 2.00 m in steps of 0.05 m, every reading times ten complete oscillations with the stopwatch and your own taps, and the recorded value is exactly what the stopwatch display stands on. Readings at at least five different lengths are required before the graph of the period squared T² against the length L opens and g is extracted from the slope of its line. There are no samples in this experiment: the unknown is the constant of gravity itself.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: قراءاتك "+sn.rows.length+" عند "+sn.dist+" أطوال مختلفة كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your readings are "+sn.rows.length+" at "+sn.dist+" different lengths, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.held){
    steps.push({id:"stage",txt:G(
      "خطوة الضبط والإفلات: الماسك ممسك بالكرة عند وضع البداية، والطول المضبوط الآن L يساوي "+sn.L.toFixed(2)+" m كما يرسمه المشهد. اسحب الكرة إلى أعلى أو إلى أسفل لتغيير الطول إن أردت، ثم المس الماسك الأصفر بجانب الكرة أو اضغط زر الإفلات لتحريرها، وشغّل ساعة الإيقاف عند مرورها بأدنى نقطة. الساعة لا تبدأ والكرة ممسوكة، فلا تحاول تشغيلها قبل الإفلات.",
      "The setting and release step: the clamp grips the bob at its start position, and the length set now is L = "+sn.L.toFixed(2)+" m as the scene draws it. Drag the bob up or down to change the length if you wish, then tap the amber clamp beside the bob or press the release button to free it, and start the stopwatch as it passes the lowest point. The watch cannot start while the bob is held, so do not try to start it before the release.")});
  }else if(sn.swRun){
    steps.push({id:"stage",txt:G(
      "خطوة التوقيت: الكرة تتأرجح وساعة الإيقاف تعمل الآن. عُدّ الذبذبات الكاملة من مرور بأدنى نقطة إلى المرور نفسه بعد ذهاب وإياب، وعند إتمام الذبذبة العاشرة أوقف الساعة بضغطتك عند مرور الكرة بأدنى نقطة بالضبط. لا توقفها عند نقطة الانقلاب في طرف القوس، فالحركة هناك بطيئة ولحظتها غامضة.",
      "The timing step: the bob is swinging and the stopwatch is running now. Count the complete oscillations from one passage through the lowest point to the same passage after a going and a returning, and on completing the tenth oscillation stop the watch with your tap exactly as the bob passes the lowest point. Do not stop it at the turning point at the end of the arc, for the motion there is slow and its instant is vague.")});
  }else if(sn.swVal>0){
    steps.push({id:"stage",txt:G(
      "خطوة التسجيل: على شاشة الساعة الآن زمن واقف مقداره "+sn.swVal.toFixed(2)+" s لعشر ذبذبات عند الطول "+sn.L.toFixed(2)+" m. اضغط «تسجيل القراءة» فتدخل القيمة الواقفة نفسها جدولك مع طولها وزمنها الدوري ومربعه، ويعيد الماسك إمساك الكرة عند وضع البداية. وإن لم تكن راضيًا عن هذا التوقيت أعد إمساك الكرة بالماسك فيتصفّر التشغيل وابدأ من جديد.",
      "The recording step: the watch display now stands at "+sn.swVal.toFixed(2)+" s for ten oscillations at the length "+sn.L.toFixed(2)+" m. Press Record reading and the standing value itself enters your table with its length, its period and its square, and the clamp grips the bob again at its start position. If you are not happy with this timing, re-grip the bob with the clamp and the run resets, then start afresh.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة بدء التوقيت: الكرة تتأرجح والماسك مفتوح وساعة الإيقاف واقفة عند الصفر. شغّلها بضغطتك في اللحظة التي تمر فيها الكرة بأدنى نقطة في مسارها، فهي أسرع لحظاتها وأحدّها توقيتًا، ثم عُدّ عشر ذبذبات كاملة.",
      "The timing start step: the bob is swinging, the clamp is open and the stopwatch stands at zero. Start it with your tap at the instant the bob passes the lowest point of its path, its fastest and sharpest timed moment, then count ten complete oscillations.")});
  }
  if(lastRej21){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل جدولك، والسبب هو سبب البوابة نفسها: "+gateName21(lastRej21.gate)+". "+gateRemedy21(lastRej21.gate),
      "The last press did not enter your table, and the reason is the gate's own: "+gateName21(lastRej21.gate)+". "+gateRemedy21(lastRej21.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: قراءات مسجلة "+sn.rows.length+"، عند "+sn.dist+" من خمسة أطوال مختلفة يلزمها الاستخراج، واستخراجك "+(ex.ok?"مفتوح من قراءاتك":"مقفول حتى تكتمل الأطوال الخمسة المختلفة")+". والطول المضبوط الآن "+sn.L.toFixed(2)+" m، ووزّع أطوالك الباقية على المدى كله من القصير إلى الطويل، فنقاط متباعدة تقوّي ميل خطك وتضعّف أثر أي خطأ توقيت مفرد.",
    "Your progress: "+sn.rows.length+" readings recorded, at "+sn.dist+" of the five different lengths the extraction requires, and your extraction is "+(ex.ok?"open from your readings":"locked until the five different lengths are complete")+". The length set now is "+sn.L.toFixed(2)+" m; spread your remaining lengths over the whole range from short to long, for well spread points strengthen the slope of your line and weaken the effect of any single timing error.")});
  if(sn.rows.length){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows.length+" قراءات في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف بطوله وزمن عشر ذبذباته وزمنه الدوري ومربعه، واحذف أي صف من زر حذفه إن وقّتّه عند طول غير طوله المضبوط أو أخطأت عدّ الذبذبات فيه، ثم أعد قياسه. صف واحد بتوقيت خاطئ يزيح نقطة رسمك عن الخط.",
      "You have "+sn.rows.length+" readings in the table: open the Table panel from the tools rail and review every row with its length, its ten-oscillation time, its period and its square, deleting any row from its delete button if you timed it at a length other than its set length or miscounted its oscillations, then measure it again. One row with a wrong timing shifts its graph point off the line.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قراءاتك: ستجد فيها لكل قياس طوله المضبوط، وزمن العشر ذبذبات كما وقفت عليه شاشة الساعة، والزمن الدوري T بقسمة الزمن على عشرة، ومربعه T²، وزرًا لحذف أي صف. لا يوجد ما تكتبه بيدك: القراءة تُلتقط من الساعة كما تقف.",
      "The Table panel in the tools rail gathers your readings: for every measurement you will find its set length, the time of the ten oscillations as the stopwatch display stood, the period T from dividing the time by ten, and its square T², with a button to delete any row. There is nothing to type: the reading is captured from the watch as it stands.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراجك مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأ خطواته بأرقامك: خط أفضل مطابقة بالمربعات الصغرى على نقاط T² مقابل L، وخطوة الميل الصريحة بتغيّر T² على خطك عبر مدى أطوالك مقسومًا على هذا المدى، ثم g من 4π² على الميل، مقابل القيمة المقبولة ونسبة خطئك ودرجتك.",
    "Your extraction is open from your readings: open the Graph panel and read its steps with your numbers: the least squares best fit line over your points of T² against L, the explicit slope step as the change of T² along your line across the span of your lengths divided by that span, then g from 4π² over the slope, against the accepted value, your percentage error and your score.")
    :G(
    "الاستخراج مقفول حتى تسجل قراءات عند خمسة أطوال مختلفة على الأقل: g تأتي من ميل خط واحد يلائم نقاطك كلها معًا، فلا استخراج من طول أو طولين، وكل ذلك يُحسَب من قراءاتك أنت داخل لوحة الرسم والاستخراج عندما يفتح.",
    "The extraction is locked until you record readings at at least five different lengths: g comes from the slope of one line fitted to all your points together, so there is no extraction from one or two lengths, and all of it is computed from your own readings inside the graph and extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، فرسمك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete: open the Graph panel and press the Finish the experiment and save my result button there, for your graph, extraction and score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل الاستخراج حين تكتمل قراءات خمسة أطوال مختلفة، فأكمل أطوالك المتبقية واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction when readings at five different lengths are complete, so complete your remaining lengths and press it from the graph and extraction panel.")});
  return steps;
}
function activeId21(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej21)return "reject";
  return "stage";
}
function sig21(sn){
  return [sn.held?1:0,sn.L,sn.swRun?1:0,sn.swVal>0?1:0,sn.rows.length,sn.dist,
    sn.ex.ok?1:0,sn.finished?1:0,rejSeq21].join("|");
}
function scheduleGuide21(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide21(false);});
}
function renderGuide21(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap21();if(!sn)return;
  var sg=sig21(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps21(sn),act=activeId21(sn),actIx=0;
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
  var rb=document.getElementById("fs21OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide21(dir){
  var sn=snap21();if(!sn)return;
  var steps=steps21(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide21(true);
}
function openGuide21(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide21(true);
}
function closeGuide21(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide21(true);
}
function toggleGuide21(){
  if(!gEls)return;
  if(gOpen)closeGuide21("rail");else openGuide21();
}
function openPanel21(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function buildStrip21(centre,shell){
  var strip=document.createElement("div");strip.className="fs21g-strip";strip.id="fs21Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs21g-img";
  var main=document.createElement("div");main.className="fs21g-main";
  var head=document.createElement("div");head.className="fs21g-head";
  var title=document.createElement("b");title.className="fs21g-title";
  var count=document.createElement("span");count.className="fs21g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs21g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs21g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs21g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs21g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs21g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs21g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs21g-btn fs21g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs21g-scrim";
  scrim.addEventListener("click",function(){closeGuide21("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide21(-1);});
  next.addEventListener("click",function(){navGuide21(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide21(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel21();});
  close.addEventListener("click",function(){closeGuide21("button");});
}
function ensureGuide21(){
  var shell=document.querySelector("#expStage .fs21-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs21OrbiBtn");
  if(rb&&!rb.getAttribute("data-g21")){
    rb.setAttribute("data-g21","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide21();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs21-centre");
  if(centre&&!centre.querySelector("#fs21Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip21(centre,shell);
    renderGuide21(true);
  }
  var stEl=document.getElementById("pdState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide21();});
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
    var snC=snap21();
    if(snC&&!snC.finished&&snC.held&&!snC.swRun){
      lastRej21={gate:"clamp",t:Date.now()};rejSeq21++;
      scheduleGuide21();
    }
    return;
  }
  if(!t.closest("#pdRecord"))return;
  var sn0=snap21();if(!sn0)return;
  var preSig=rowsSig21(sn0.rows);
  var predicted=null;
  if(!sn0.finished){
    if(sn0.swRun)predicted="running";
    else if(!(sn0.swVal>0))predicted="notime";
  }
  setTimeout(function(){
    var sn1=snap21();if(!sn1)return;
    if(rowsSig21(sn1.rows)!==preSig){
      if(lastRej21){lastRej21=null;rejSeq21++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej21={gate:predicted,t:Date.now()};rejSeq21++;
    }
    else if(lastRej21){lastRej21=null;rejSeq21++;}
    scheduleGuide21();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide21();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide21();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide21("escape");
});
try{ensureGuide21();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG21=applyLang;
    applyLang=function(l){
      var r=prevLangG21.apply(this,arguments);
      try{gSig="";ensureGuide21();renderGuide21(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
