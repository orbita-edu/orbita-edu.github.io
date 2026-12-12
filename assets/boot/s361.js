
"use strict";
/* =====================================================================
   Exp 34 ONLY (Lab System V2, thirty-sixth conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 34, like the other fs34 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: switching the bench on, switching the
   gun heater on, clearing a voltmeter overload, measuring the
   beam diameter and recording rows until the sample spans
   120 V, the extraction, and finishing. It also remembers the
   last refused record press: the gate name of the last press
   the bench refused (predicted from the bench state at the
   press itself, by the module's own gate mirror, and confirmed
   by the recorded state not changing). Nothing here writes to
   the bench: opening, navigating and closing the strip only
   read state, so the bench snapshot is untouched by the strip
   (the only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its sample currents, its field constant and its instrument
   grids openly, so the strip may repeat those and the
   learner's own recorded rows and computed extraction; it
   never states the accepted e/m, the true beam diameter, or
   how close the standing marker is to the far edge. The
   free-ask button opens the existing Orbi panel (the same
   shared conversation, whose bench-context answers read this
   same bench through the platform's live harvest), and guidance
   usage is logged on the session like other lab events. Only
   experiment 34 is affected; every other bench keeps its
   existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej34=null,rejSeq34=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess34(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===34&&s.bench&&s.bench.samples)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess34();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf34(b){
  try{
    if(window.ORB_LAB_34&&typeof window.ORB_LAB_34.extract==="function")return window.ORB_LAB_34.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf34(b){
  try{
    if(window.ORB_LAB_34&&typeof window.ORB_LAB_34.calc==="function")return window.ORB_LAB_34.calc(b);
  }catch(e){}
  return null;
}
function gateOf34(s){
  try{
    if(window.ORB_LAB_34&&typeof window.ORB_LAB_34.gateKey==="function")return window.ORB_LAB_34.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig34(s){
  try{var b=s.bench,m=b.samples[b.ix||0];return JSON.stringify({ix:b.ix,p:b.power,h:b.heater,rows:m.rows});}catch(e){return "";}
}
function snap34(){
  var s=sess34();if(!s)return null;
  var c=calcOf34(s.bench);if(!c)return null;
  var ex=exOf34(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,rows:c.rows,span:c.span,ok:!!c.ok};
}
function gateName34(k){
  if(k==="powerOff")return G("بوابة الطاقة أولًا (التسجيل مرفوض والمنصة مطفأة: لا شعاع ولا قراءة على الفولتميتر ولا على لوحة مصدر الملفات، فلا قطر يُقاس حتى تشغّل الطاقة من مفتاح مصدر التسريع المتأرجح)","the power first gate (recording is refused while the bench is off: no beam and no reading on the voltmeter or the coil source panel, so there is no diameter to measure until you switch the power on at the rocker of the accelerating supply)");
  if(k==="heaterOff")return G("بوابة سخّان المسدس (التسجيل مرفوض والسخّان مطفأ: الكاثود بارد فلا إلكترونات تنبعث ولا شعاع في الأنبوبة، فلا قطر يُقاس حتى تشغّل السخّان بضغط جسم المسدس الإلكتروني)","the gun heater gate (recording is refused while the heater is off: the cathode is cold, so no electrons are emitted and there is no beam in the tube, and no diameter to measure until you switch the heater on by tapping the body of the electron gun)");
  if(k==="markerZero")return G("بوابة علامة القياس (التسجيل مرفوض والعلامة ما زالت عند صفر المسطرة: لا قطر عندك بعد، فاسحبها إلى الحافة البعيدة لدائرة الشعاع أولًا)","the measuring marker gate (recording is refused while the marker still stands at the ruler zero: you have no diameter yet, so drag it to the far edge of the beam circle first)");
  if(k==="overload")return G("بوابة مدى الفولتميتر (التسجيل مرفوض وجهد التسريع فوق المدى المختار والإبرة مثبتة عند نهاية التدريج: الإبرة المثبتة ليست قراءة، فبدّل إلى مدى أكبر بضغط جسم الفولتميتر أولًا)","the voltmeter range gate (recording is refused while the accelerating voltage is above the selected range and the needle is pinned at full scale: a pinned needle is not a reading, so switch to a higher range by tapping the voltmeter body first)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy34(k){
  if(k==="powerOff")return G("العلاج إجرائي: اضغط مفتاح مصدر التسريع المتأرجح في المشهد لتشغيل الطاقة، وتأكد أن سخّان المسدس يعمل، ثم اضبط الجهد وقِس القطر وسجّل.","The remedy is procedural: tap the rocker of the accelerating supply in the scene to switch the power on, make sure the gun heater is on, then set the voltage, measure the diameter and record.");
  if(k==="heaterOff")return G("العلاج إجرائي: اضغط جسم المسدس الإلكتروني في المشهد لتشغيل السخّان حتى يظهر الشعاع في الأنبوبة، ثم قِس القطر وسجّل.","The remedy is procedural: tap the body of the electron gun in the scene to switch the heater on until the beam shows in the tube, then measure the diameter and record.");
  if(k==="markerZero")return G("العلاج إجرائي: اسحب علامة القياس الكهرمانية بيدك على مسطرة الأنبوبة حتى يجلس خطها على الحافة البعيدة لدائرة الشعاع، الحافة المقابلة لنقطة الدخول، ثم سجّل.","The remedy is procedural: drag the amber measuring marker by hand along the tube ruler until its line sits on the far edge of the beam circle, the edge opposite the entry point, then record.");
  if(k==="overload")return G("العلاج إجرائي: اضغط جسم الفولتميتر لتبديل مداه إلى 300 V حتى تقع الإبرة داخل التدريج وتقرأ الجهد الحقيقي، ثم قِس وسجّل.","The remedy is procedural: tap the voltmeter body to switch its range to 300 V until the needle is on scale and reads the true voltage, then measure and record.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps34(sn){
  var steps=[];
  var c=sn.c;
  steps.push({id:"overview",txt:G(
    "هذه منصة نسبة شحنة الإلكترون إلى كتلته e/m: صينية ثلاث عينات تيار ملفات A وB وC بتيارات 1.20 و1.50 و1.80 A، وأنبوبة شعاع إلكتروني داخل ملفي هلمهولتز ثابت مجالهما المعلن 0.80 mT/A، ومسدس إلكتروني بسخّان، ومصدر تسريع بمقبض على شبكة 10 V ومفتاح طاقة، وفولتميتر بمدى قابل للتبديل ولوحة مصدر ملفات رقمية وعلامة قياس على مسطرة الأنبوبة. تضبط جهد التسريع بيدك وتقيس قطر دائرة الشعاع عند أربعة جهود على الأقل تمتد 120 V، والاستخراج متوسط e/m من صفوفك وقيمته من ميل خط مربع نصف القطر مقابل الجهد.",
    "This is the electron charge to mass ratio e/m bench: a tray of three coil current samples A, B and C at currents of 1.20, 1.50 and 1.80 A; an electron beam tube inside Helmholtz coils whose stated field constant is 0.80 mT/A; an electron gun with a heater; an accelerating supply with a knob on a 10 V grid and a power rocker; a voltmeter with a switchable range, a digital coil source panel and a measuring marker on the tube ruler. You set the accelerating voltage by hand and measure the beam circle diameter at at least four voltages spanning 120 V, and the extraction is the mean e/m from your rows and its value from the slope of the radius squared against voltage line.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من صفوفك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your rows, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: استخراج عينة "+c.sample+" محسوب من "+sn.rows+" صفوف سجلتها بنفسك بمدى جهد "+sn.span+" V، ولوحة الرسم والاستخراج تعرض رسم مربع نصف قطرك مقابل جهد التسريع وخط أفضل مطابقة وخطوات الاستخراج بأرقامك: متوسط e/m من صفوفك كلها، وقيمة e/m من ميل خط المسح وحده. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها والعينة المكتملة مركّبة.",
      "The finishing step: the extraction of sample "+c.sample+" is computed from "+sn.rows+" rows you recorded yourself spanning "+sn.span+" V, and the graph and extraction panel shows the graph of your radius squared against accelerating voltage, its best fit line and the extraction steps with your numbers: the mean e/m from all your rows, and the e/m from the slope of the sweep line alone. Open the Graph and extraction panel, read your result, then press the finish button in it with the completed sample fitted.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل المنصة: الطاقة مطفأة والعينة المركّبة "+c.sample+" عند "+c.I.toFixed(2)+" A، فلا شعاع ولا قياس ولا تسجيل. اضغط مفتاح مصدر التسريع المتأرجح في المشهد لتشغيل الطاقة، وتأكد أن سخّان المسدس يعمل واضغط جسم المسدس لتبديله إن كان مطفأ، حتى يظهر الشعاع في الأنبوبة.",
      "The switching the bench on step: the power is off and the fitted sample is "+c.sample+" at "+c.I.toFixed(2)+" A, so there is no beam, no measurement and no recording. Tap the rocker of the accelerating supply in the scene to switch the power on, and make sure the gun heater is on, tapping the gun body to switch it if it is off, until the beam shows in the tube.")});
  }else if(!c.heater){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل سخّان المسدس: الطاقة تعمل لكن السخّان مطفأ، فالكاثود بارد ولا إلكترونات تنبعث ولا شعاع في الأنبوبة والتسجيل مرفوض. اضغط جسم المسدس الإلكتروني في المشهد لتشغيل السخّان حتى تتوهج دائرة الشعاع.",
      "The switching the gun heater on step: the power is on but the heater is off, so the cathode is cold, no electrons are emitted, there is no beam in the tube, and recording is refused. Tap the body of the electron gun in the scene to switch the heater on until the beam circle glows.")});
  }else if(c.overload){
    steps.push({id:"stage",txt:G(
      "خطوة مدى الفولتميتر: جهد التسريع "+c.Vset+" V فوق مدى الفولتميتر المختار "+c.range+" V والإبرة مثبتة عند نهاية التدريج، والإبرة المثبتة ليست قراءة والتسجيل مرفوض. اضغط جسم الفولتميتر لتبديل مداه إلى 300 V حتى تقع الإبرة داخل التدريج.",
      "The voltmeter range step: the accelerating voltage "+c.Vset+" V is above the selected voltmeter range "+c.range+" V and the needle is pinned at full scale, and a pinned needle is not a reading and recording is refused. Tap the voltmeter body to switch its range to 300 V until the needle is on scale.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة قياس القطر وتسجيل الصف: الشعاع ظاهر عند جهد "+c.Vset+" V ومجال العينة الثابت "+c.B.toFixed(2)+" mT. اسحب علامة القياس الكهرمانية بيدك على مسطرة الأنبوبة حتى يجلس خطها على الحافة البعيدة لدائرة الشعاع بالضبط، الحافة المقابلة لنقطة الدخول التي عندها صفر المسطرة، فموضعها الواقف هو قطرك على شبكة 0.5 mm، ثم اضغط زر التسجيل فيُلتقط الجهد المضبوط والقطر الواقف نفسهما. غيّر الجهد بسحب مقبض المصدر وكرر، ووزّع جهودك حتى يمتد مداها 120 V على الأقل.",
      "The measuring the diameter and recording the row step: the beam shows at a voltage of "+c.Vset+" V and the fixed sample field of "+c.B.toFixed(2)+" mT. Drag the amber measuring marker by hand along the tube ruler until its line sits exactly on the far edge of the beam circle, the edge opposite the entry point where the ruler zero is, so its standing position is your diameter on a 0.5 mm grid, then press the record button so the set voltage and the standing diameter themselves are captured. Change the voltage by dragging the supply knob and repeat, spreading your voltages until their span is at least 120 V.")});
  }
  if(lastRej34){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName34(lastRej34.gate)+". "+gateRemedy34(lastRej34.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName34(lastRej34.gate)+". "+gateRemedy34(lastRej34.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك على عينة "+c.sample+": سجلت "+sn.rows+" صفًا بمدى جهد "+sn.span+" V، والاستخراج يحتاج أربعة صفوف على الأقل بمدى 120 V على الأقل لهذه العينة، واستخراجك "+(sn.ok?"محسوب من صفوفك":"لم يفتح بعد")+"، والعينات المكتملة "+c.completed+" من 3. صفوف كل عينة محفوظة عند التبديل، وإكمال أي عينة واحدة يكفي.",
    "Your progress on sample "+c.sample+": you have recorded "+sn.rows+" rows spanning "+sn.span+" V, and the extraction needs at least four rows spanning at least 120 V for this sample, and your extraction is "+(sn.ok?"computed from your rows":"not open yet")+", and the completed samples are "+c.completed+" of 3. The rows of every sample are preserved when you switch, and completing any one sample is enough.")});
  if(sn.rows){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows+" صف مسجل لعينة "+c.sample+": افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: الجهد وتيار العينة ومجالها والقطر ونصف قطره كما التقطها زر التسجيل. كل صف مسجل يدخل الاستخراج، فلا صفوف مستبعدة، لأن البوابات ترفض التسجيل الخاطئ قبل وقوعه. واحذف أي صف خاطئ من زره ثم قِس من جديد.",
      "You have "+sn.rows+" recorded rows for sample "+c.sample+": open the Table panel from the tools rail and review every row: the voltage, the sample current and its field, and the diameter and its radius, as the record button captured them. Every recorded row enters the extraction, so there are no excluded rows, because the gates refuse a wrong recording before it lands. Delete any wrong row from its button and measure afresh.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوف العينة المركّبة: كل صف فيه الجهد وتيار العينة ومجالها والقطر ونصف قطره. لا يوجد ما تكتبه بيدك: الجهد المضبوط والقطر الواقف لعلامة القياس لحظة التسجيل هما القياس نفسه.",
      "The Table panel in the tools rail gathers the rows of the fitted sample: every row carries the voltage, the sample current and its field, and the diameter and its radius. There is nothing to type: the set voltage and the standing diameter of the measuring marker at the instant of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: رسم مربع نصف قطرك مقابل جهد التسريع وخط أفضل مطابقة، ومتوسط e/m من صفوفك كلها، وقيمة e/m من ميل خط المسح وحده، ومقارنتهما بالقيمة المقبولة التي لم تظهر إلا هنا، بعد أن قستها بنفسك.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: the graph of your radius squared against accelerating voltage and its best fit line, the mean e/m from all your rows, and the e/m from the slope of the sweep line alone, compared with the accepted value, which appeared only here, after you measured it yourself.")
    :G(
    "لوحة الرسم والاستخراج ترسم مربع نصف قطرك مقابل جهد التسريع وتحسب متوسط e/m وقيمة الميل متى جمعت أربعة صفوف على الأقل بمدى 120 V لهذه العينة، لكنها مقفلة قبل ذلك وتسمّي ما ينقصك، لأن مسحًا قصيرًا لا يحكم على ثابت.",
    "The graph and extraction panel plots your radius squared against accelerating voltage and computes the mean e/m and the slope value once you have gathered at least four rows spanning 120 V for this sample, but it is locked before that and names what you are missing, because a short sweep does not judge a constant.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها والعينة المكتملة مركّبة، فرسمك واستخراجك ودرجتك تُحفَظ من صفوفك أنت.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it with the completed sample fitted, for your graph, your extraction and your score are saved from your own rows.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين يكتمل استخراج العينة المركّبة بأربعة صفوف على الأقل بمدى 120 V، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when the extraction of the fitted sample is complete with at least four rows spanning 120 V, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId34(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej34)return "reject";
  return "stage";
}
function sig34(sn){
  return [sn.c.ix,sn.c.power?1:0,sn.c.heater?1:0,sn.c.Vset,sn.c.range,
    sn.c.overload?1:0,sn.rows,sn.span,sn.ok?1:0,sn.finished?1:0,rejSeq34].join("|");
}
function scheduleGuide34(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide34(false);});
}
function renderGuide34(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap34();if(!sn)return;
  var sg=sig34(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps34(sn),act=activeId34(sn),actIx=0;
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
  var rb=document.getElementById("fs34OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide34(dir){
  var sn=snap34();if(!sn)return;
  var steps=steps34(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide34(true);
}
function openGuide34(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide34(true);
}
function closeGuide34(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide34(true);
}
function toggleGuide34(){
  if(!gEls)return;
  if(gOpen)closeGuide34("rail");else openGuide34();
}
function openPanel34(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip34(centre,shell){
  var strip=document.createElement("div");strip.className="fs34g-strip";strip.id="fs34Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs34g-img";
  var main=document.createElement("div");main.className="fs34g-main";
  var head=document.createElement("div");head.className="fs34g-head";
  var title=document.createElement("b");title.className="fs34g-title";
  var count=document.createElement("span");count.className="fs34g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs34g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs34g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs34g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs34g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs34g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs34g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs34g-btn fs34g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs34g-scrim";
  scrim.addEventListener("click",function(){closeGuide34("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide34(-1);});
  next.addEventListener("click",function(){navGuide34(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide34(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel34();});
  close.addEventListener("click",function(){closeGuide34("button");});
}
function ensureGuide34(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[34])return;
  var shell=document.querySelector("#expStage .fs34-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs34OrbiBtn");
  if(rb&&!rb.getAttribute("data-g34")){
    rb.setAttribute("data-g34","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide34();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs34-centre");
  if(centre&&!centre.querySelector("#fs34Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip34(centre,shell);
    renderGuide34(true);
  }
  var stEl=document.getElementById("emState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide34();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  var isRec=!!t.closest("#emRec");
  if(!isRec)return;
  var sn0=snap34();if(!sn0)return;
  var preSig=stateSig34(sn0.s);
  var predicted=sn0.finished?null:gateOf34(sn0.s);
  setTimeout(function(){
    var sn1=snap34();if(!sn1)return;
    if(stateSig34(sn1.s)!==preSig){
      if(lastRej34){lastRej34=null;rejSeq34++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej34={gate:predicted,t:Date.now()};rejSeq34++;
    }
    else if(lastRej34){lastRej34=null;rejSeq34++;}
    scheduleGuide34();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide34();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide34();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide34("escape");
});
try{ensureGuide34();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG34=applyLang;
    applyLang=function(l){
      var r=prevLangG34.apply(this,arguments);
      try{gSig="";ensureGuide34();renderGuide34(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
