
"use strict";
/* =====================================================================
   Exp 2 ONLY (Lab System V2, forty-seventh conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 2, like the other fs2 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: immersing the thermometer, starting
   the stopwatch, recording well separated rows, and finishing.
   It also remembers the last refused record press: the gate
   name of the last press the bench refused (predicted from the
   bench state at the press itself, by the module's own gate
   mirror, and confirmed by the recorded state not changing).
   Nothing here writes to the bench: opening, navigating and
   closing the strip only read state, so the bench snapshot is
   untouched by the strip (the only writes are the guidance
   usage events appended to session.guideLog, beside the bench
   state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   Ta, T0, the vessel names and the x8 time scale openly, and
   the thermometer itself displays the standing temperature, so
   the strip may repeat those and the learner's own recorded
   rows and computed extraction, but it never states a cooling
   constant before the extraction, and never hints what
   temperature a later row will give. The free-ask button opens
   the existing Orbi panel (the same shared conversation, whose
   bench-context answers read this same bench through the
   platform's live harvest), and guidance usage is logged on
   the session like other lab events. Only experiment 2 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej2=null,rejSeq2=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess2(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===2&&s.bench&&s.bench.rowsBy)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess2();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf2(b){
  try{
    if(window.ORB_LAB_2&&typeof window.ORB_LAB_2.extract==="function")return window.ORB_LAB_2.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf2(b){
  try{
    if(window.ORB_LAB_2&&typeof window.ORB_LAB_2.calc==="function")return window.ORB_LAB_2.calc(b);
  }catch(e){}
  return null;
}
function gateOf2(s){
  try{
    if(window.ORB_LAB_2&&typeof window.ORB_LAB_2.gateKey==="function")return window.ORB_LAB_2.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig2(s){
  try{return JSON.stringify(s.bench.rowsBy);}catch(e){return "";}
}
function snap2(){
  var s=sess2();if(!s)return null;
  var c=calcOf2(s.bench);if(!c)return null;
  var ex=exOf2(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,done:c.n,ok:!!c.ok};
}
function gateName2(k){
  if(k==="thermoOut")return G("بوابة غمر الترمومتر (التسجيل مرفوض لأن الترمومتر في حامله خارج السائل: عموده يقرأ حرارة الوسط لا حرارة السائل، فالمسه لإنزاله في السائل عبر الغطاء أولًا)","the thermometer immersion gate (recording is refused because the thermometer rests in its stand out of the liquid: its column reads the ambient temperature, not the liquid, so tap it to lower it into the liquid through the lid first)");
  if(k==="notStarted")return G("بوابة بدء التشغيل (التسجيل مرفوض لأن ساعة الإيقاف لم تبدأ بعد: شغّلها من زر بدء التشغيل على وحدة الساعة واترك السائل يبرد قليلًا، ثم سجّل)","the starting the run gate (recording is refused because the stopwatch has not started yet: start it from the Start button on the watch unit and let the liquid cool a little, then record)");
  if(k==="timeOrder")return G("بوابة ترتيب الزمن (التسجيل مرفوض لأن زمن هذا الصف ليس بعد زمن الصف السابق: اترك التبريد يتقدم أكثر ثم سجّل، فكل صف يجب أن يكون أحدث من الذي قبله)","the time order gate (recording is refused because this row's time is not later than the previous row's time: let the cooling advance further, then record, for every row must be later than the one before it)");
  if(k==="reachedAmbient")return G("بوابة الوصول إلى الوسط (التسجيل مرفوض لأن حرارة السائل وصلت إلى حرارة الوسط: لا صفوف جديدة ممكنة في هذا التشغيل، وابدأ تشغيلًا جديدًا إن احتجت صفوفًا أخرى)","the reaching ambient gate (recording is refused because the liquid has reached the ambient temperature: no new rows are possible in this run, and start a new run if you need more rows)");
  if(k==="aboveInitial")return G("بوابة الحرارة الابتدائية (التسجيل مرفوض لأن قراءة الترمومتر أعلى من الحرارة الابتدائية المعلنة: راجع موضع الترمومتر في السائل)","the initial temperature gate (recording is refused because the thermometer reading is above the stated initial temperature: check the thermometer position in the liquid)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy2(k){
  if(k==="thermoOut")return G("العلاج إجرائي: المس الترمومتر لإنزاله في السائل، ثم سجّل صفوفك وهو مغمور.","The remedy is procedural: tap the thermometer to lower it into the liquid, then record your rows with it immersed.");
  if(k==="notStarted")return G("العلاج إجرائي: شغّل ساعة الإيقاف من زرها المرسوم واترك السائل يبرد قليلًا، ثم سجّل الصف الأول مبكرًا.","The remedy is procedural: start the stopwatch from its drawn button, let the liquid cool a little, then record the first row early.");
  if(k==="timeOrder")return G("العلاج إجرائي: اترك زمن التجربة يتقدم بعد زمن آخر صف، ثم سجّل الصف التالي.","The remedy is procedural: let experiment time advance past the time of the last row, then record the next row.");
  if(k==="reachedAmbient")return G("العلاج إجرائي: هذا التشغيل انتهى عند حرارة الوسط، فابدأ تشغيلًا جديدًا لهذا الوعاء إن كانت بواباتك لم تكتمل.","The remedy is procedural: this run has ended at the ambient temperature, so start a new run for this vessel if your gates are not complete.");
  if(k==="aboveInitial")return G("العلاج إجرائي: تأكد أن الترمومتر مغمور في السائل نفسه، ثم سجّل من جديد.","The remedy is procedural: make sure the thermometer is immersed in the liquid itself, then record afresh.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم سجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then record afresh.");
}
function steps2(sn){
  var steps=[];
  var c=sn.c,g=c.gate;
  var vn=(typeof LANG!=="undefined"&&LANG==="en")?LAB_COOL_VESSELS[c.vessel].en:LAB_COOL_VESSELS[c.vessel].ar;
  var miss=[];
  if(g.n<6)miss.push(G("صفوف ","rows ")+g.n+G(" من 6"," of 6"));
  if(g.n&&!g.firstOk)miss.push(G("صف أول خلال 4 درجات من T0","a first row within 4 degrees of T0"));
  if(g.range<40)miss.push(G("مدى حرارة ","a temperature range of ")+Math.round(g.range)+G(" من 40 درجة"," of 40 degrees"));
  if(g.n&&g.minDiff<12)miss.push(G("حذف أي صف أقرب إلى الوسط من 12 درجة","deleting any row closer than 12 degrees to ambient"));
  steps.push({id:"overview",txt:G(
    "هذه منصة قانون نيوتن للتبريد: وعاء سائل ساخن حرارته الابتدائية T0 معلنة في وسط حرارته Ta معلنة، وترمومتر مرسوم بشريط مكبر يبدأ في حامله خارج السائل، وساعة إيقاف مرسومة تعرض زمن التجربة بمقياس ×٨ وتحكم التبريد من ساعتها نفسها، ورف عينات فيه الأوعية الثلاثة. تغمر الترمومتر، وتشغّل الساعة، وتسجّل صفوفًا متباعدة على مدى واسع، فيخرج ثابت التبريد k لوعائك من ميل خط ln(T ناقص Ta) مقابل الزمن، وإكمال وعاء واحد يكفي.",
    "This is the Newton's law of cooling bench: a vessel of hot liquid of stated initial temperature T0 in surroundings of stated ambient temperature Ta, a drawn thermometer with a magnified strip starting in its stand out of the liquid, a drawn stopwatch displaying experiment time at the x8 scale and governing the cooling from its own clock, and a sample shelf holding the three vessels. You immerse the thermometer, start the watch, and record well separated rows over a wide range, so the cooling constant k of your vessel comes from the slope of your ln(T minus Ta) against time line, and completing one vessel is enough.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من صفوف وعائك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your vessel's rows, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: اكتملت بوابات وعاء "+vn+"، ولوحة الرسم والاستخراج تعرض منحنى تبريدك ورسم اللوغاريتم مع خط أفضل مطابقة وخطوة الميل بأرقامك وثابت التبريد k "+c.k.toFixed(4)+" لكل ثانية مقابل المقبولة لوعائك ونسبة خطئك. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها.",
      "The finishing step: the gates of the "+vn+" vessel are complete, and the graph and extraction panel shows your cooling curve, the logarithm graph with its best fit line, the slope step in your own numbers, and your cooling constant k, "+c.k.toFixed(4)+" per second, against the accepted value for your vessel and your percentage error. Open the Graph and extraction panel, read your result, then press the finish button in it.")});
  }else if(!c.immersed){
    steps.push({id:"stage",txt:G(
      "خطوة غمر الترمومتر: الترمومتر في حامله خارج السائل ويقرأ حرارة الوسط Ta = "+c.Tamb+" °م، والتسجيل مرفوض ما دام خارجًا. وعاؤك الحالي "+vn+" وحرارته الابتدائية المعلنة T0 = "+c.T0+" °م. المس الترمومتر نفسه لإنزاله في السائل عبر الغطاء.",
      "The immersing the thermometer step: the thermometer rests in its stand out of the liquid reading the ambient temperature, Ta = "+c.Tamb+" °C, and recording is refused while it is out. Your current vessel is the "+vn+" and its stated initial temperature is T0 = "+c.T0+" °C. Tap the thermometer itself to lower it into the liquid through the lid.")});
  }else if(!(c.tExp>0.05)){
    steps.push({id:"stage",txt:G(
      "خطوة بدء التشغيل: الترمومتر مغمور في وعاء "+vn+" وساعة الإيقاف لم تبدأ بعد. شغّلها بلمس زر بدء التشغيل على وحدة الساعة، واترك السائل يبرد قليلًا، وسجّل الصف الأول مبكرًا خلال 4 درجات من T0 = "+c.T0+" °م.",
      "The starting the run step: the thermometer is immersed in the "+vn+" vessel and the stopwatch has not started yet. Start it by tapping the Start button on the watch unit, let the liquid cool a little, and record the first row early, within 4 degrees of T0 = "+c.T0+" °C.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة التسجيل: وعاؤك الحالي "+vn+"، وسجلت "+c.n+" صفًا، ومدى حرارة صفوفك "+Math.round(g.range)+" درجة، وساعة الإيقاف "+(c.running?"تعمل وزمن التجربة يمر":"واقفة والتبريد واقف معها")+". اقرأ قمة عمود الترمومتر على مقياسه ودقّقها على الشريط المكبر، وفي لحظة متباعدة اضغط تسجيل الصف، ووزّع صفوفك على مدى واسع من غير أن يقترب أي صف من الوسط بأقل من 12 درجة.",
      "The recording step: your current vessel is the "+vn+", you have recorded "+c.n+" rows, the temperature range of your rows is "+Math.round(g.range)+" degrees, and the stopwatch is "+(c.running?"running and experiment time is passing":"held and the cooling is held with it")+". Read the top of the thermometer column on its scale, check it on the magnified strip, and at a well separated moment press Record row, spreading your rows over a wide range without any row coming closer than 12 degrees to ambient.")});
  }
  if(lastRej2){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName2(lastRej2.gate)+". "+gateRemedy2(lastRej2.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName2(lastRej2.gate)+". "+gateRemedy2(lastRej2.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك في وعاء "+vn+": سجلت "+c.n+" صفًا، ومدى الحرارة "+Math.round(g.range)+" درجة"+(miss.length?("، والناقص الآن: "+miss.join(" · ")):"، واكتملت البوابات")+"، واستخراجك "+(sn.ok?"محسوب من صفوفك":"لم يكتمل بعد")+". صفوف كل وعاء وساعته محفوظة، فتبديل الوعاء لا يمسح عملك.",
    "Your progress on the "+vn+" vessel: you have recorded "+c.n+" rows, the temperature range is "+Math.round(g.range)+" degrees"+(miss.length?(", and still missing: "+miss.join(" · ")):", and the gates are complete")+", and your extraction is "+(sn.ok?"computed from your rows":"not complete yet")+". Every vessel's rows and clock are kept, so changing the vessel does not wipe your work.")});
  if(sn.done){
    steps.push({id:"table",txt:G(
      "عندك "+sn.done+" صفًا مسجلًا لهذا الوعاء: افتح لوحة «الجدول» من شريط الأدوات وراجعها: زمن التجربة وحرارة الترمومتر وفرق الحرارة وln(T ناقص Ta) لكل صف، واحذف أي صف أقرب إلى الوسط من 12 درجة لأنه مستبعد من الخط. كل صف يختم زمن الساعة الواقف وقراءتك الواقفة لحظة التسجيل.",
      "You have "+sn.done+" recorded rows for this vessel: open the Table panel from the tools rail and review them: the experiment time, the thermometer temperature, the temperature excess and ln(T minus Ta) of every row, and delete any row closer than 12 degrees to ambient because it is excluded from the line. Every row stamps the standing watch time and your standing reading at the moment of recording.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوف وعائك الحالي: زمن التجربة وحرارة الترمومتر وفرق الحرارة وln(T ناقص Ta). لا يوجد ما تكتبه بيدك: زمن ساعة الإيقاف الواقف وقراءة الترمومتر الواقفة لحظة التسجيل هما القياس نفسه.",
      "The Table panel in the tools rail gathers the rows of your current vessel: the experiment time, the thermometer temperature, the temperature excess and ln(T minus Ta). There is nothing to type: the standing stopwatch time and the standing thermometer reading at the moment of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بصفوفك: منحنى تبريدك، ورسم اللوغاريتم مع خط أفضل مطابقة، وخطوة الميل من تغيّر اللوغاريتم على مداك الزمني، وثابت التبريد k "+c.k.toFixed(4)+" لكل ثانية مقابل المقبولة لوعاء "+vn+" ونسبة خطئك، بعد أن سجلت كل صف بنفسك على مدى واسع.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your rows: your cooling curve, the logarithm graph with its best fit line, the slope step from the change of the logarithm over your time span, and your cooling constant k, "+c.k.toFixed(4)+" per second, against the accepted value for the "+vn+" vessel and your percentage error, after you recorded every row yourself over a wide range.")
    :G(
    "لوحة الرسم والاستخراج تستخرج ثابت التبريد k متى اكتملت بوابات وعاء واحد، لكنها مقفلة قبل ذلك وتسمّي الناقص، لأن ميلًا من مدى قصير أو من ذيل المنحنى وحده يبقى رهينة تقريب الدرجة الواحدة. الناقص الآن: "+miss.join(" · ")+".",
    "The graph and extraction panel extracts the cooling constant k once the gates of one vessel are complete, but it is locked before that and names what is missing, because a slope from a short span or from the tail of the curve alone stays a hostage to the one degree rounding. Still missing: "+miss.join(" · ")+".")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من صفوفك أنت.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own rows.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين تكتمل بوابات وعاء واحد: 6 صفوف وصف أول قريب من البداية ومدى 40 درجة ولا صف أقرب إلى الوسط من 12 درجة، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when the gates of one vessel are complete: 6 rows, a first row near the start, a range of 40 degrees and no row closer than 12 degrees to ambient, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId2(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej2)return "reject";
  return "stage";
}
function sig2(sn){
  return [sn.c.vessel,sn.c.immersed?1:0,sn.c.running?1:0,sn.c.n,
    Math.round(sn.c.gate.range),sn.c.gate.firstOk?1:0,
    sn.ok?1:0,sn.finished?1:0,rejSeq2].join("|");
}
function scheduleGuide2(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide2(false);});
}
function renderGuide2(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap2();if(!sn)return;
  var sg=sig2(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps2(sn),act=activeId2(sn),actIx=0;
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
  var rb=document.getElementById("fs2OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide2(dir){
  var sn=snap2();if(!sn)return;
  var steps=steps2(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide2(true);
}
function openGuide2(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide2(true);
}
function closeGuide2(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide2(true);
}
function toggleGuide2(){
  if(!gEls)return;
  if(gOpen)closeGuide2("rail");else openGuide2();
}
function openPanel2(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip2(centre,shell){
  var strip=document.createElement("div");strip.className="fs2g-strip";strip.id="fs2Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs2g-img";
  var main=document.createElement("div");main.className="fs2g-main";
  var head=document.createElement("div");head.className="fs2g-head";
  var title=document.createElement("b");title.className="fs2g-title";
  var count=document.createElement("span");count.className="fs2g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs2g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs2g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs2g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs2g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs2g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs2g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs2g-btn fs2g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs2g-scrim";
  scrim.addEventListener("click",function(){closeGuide2("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide2(-1);});
  next.addEventListener("click",function(){navGuide2(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide2(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel2();});
  close.addEventListener("click",function(){closeGuide2("button");});
}
function ensureGuide2(){
  var shell=document.querySelector("#expStage .fs2-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs2OrbiBtn");
  if(rb&&!rb.getAttribute("data-g2")){
    rb.setAttribute("data-g2","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide2();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs2-centre");
  if(centre&&!centre.querySelector("#fs2Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip2(centre,shell);
    renderGuide2(true);
  }
  var stEl=document.getElementById("blState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide2();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#cl2Rec"))return;
  var sn0=snap2();if(!sn0)return;
  var preSig=stateSig2(sn0.s);
  var predicted=sn0.finished?null:gateOf2(sn0.s);
  setTimeout(function(){
    var sn1=snap2();if(!sn1)return;
    if(stateSig2(sn1.s)!==preSig){
      if(lastRej2){lastRej2=null;rejSeq2++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej2={gate:predicted,t:Date.now()};rejSeq2++;
    }
    else if(lastRej2){lastRej2=null;rejSeq2++;}
    scheduleGuide2();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide2();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide2();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide2("escape");
});
try{ensureGuide2();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG2=applyLang;
    applyLang=function(l){
      var r=prevLangG2.apply(this,arguments);
      try{gSig="";ensureGuide2();renderGuide2(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
