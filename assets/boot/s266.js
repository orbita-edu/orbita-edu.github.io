
"use strict";
/* =====================================================================
   Exp 23 ONLY (Lab System V2, seventeenth conversion): Orbi inside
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
var lastRej23=null,rejSeq23=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess23(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===23&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess23();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf23(rows){
  try{
    if(window.ORB_LAB_23&&typeof window.ORB_LAB_23.extract==="function")return window.ORB_LAB_23.extract(rows);
  }catch(e){}
  var best=null;
  ["wood","glass","rough"].forEach(function(sk){
    var rs=(rows||[]).filter(function(r){return r.surf===sk;});
    var seen={},distinct=0;
    rs.forEach(function(r){if(!seen[r.added]){seen[r.added]=1;distinct++;}});
    if(distinct<4)return;
    var sS=0,sK=0,sxx=0;
    rs.forEach(function(r){sS+=r.N*r.Fs;sK+=r.N*r.Fk;sxx+=r.N*r.N;});
    var mus=sxx?sS/sxx:0,muk=sxx?sK/sxx:0;
    if(!(mus>0)||!(muk>0))return;
    if(!best||distinct>best.distinct)best={ok:true,surf:sk,distinct:distinct,mus:mus,muk:muk};
  });
  return best||{ok:false,distinct:0};
}
function rowsSig23(rows){return (rows||[]).map(function(r){return r.surf+","+r.added;}).join(";");}
function snap23(){
  var s=sess23();if(!s)return null;
  var b=s.bench,rows=s.rows,ex=exOf23(rows);
  var distCur=0,seen={};
  rows.forEach(function(r){if(r.surf===b.surf&&!seen[r.added]){seen[r.added]=1;distCur++;}});
  return {s:s,b:b,rows:rows,ex:ex,dist:distCur,best:ex&&ex.ok?ex.distinct:0,
    finished:!!s.finished,surf:b.surf,added:b.added,trayBusy:!!b.trayBusy,held:!!b.held};
}
function gateName23(k){
  if(k==="tray")return G("بوابة الصينية المنزلقة (زر التسجيل لا يعمل والصينية ما زالت تنزلق بين سطحين، لأن كل صف يجب أن يحمل السطح الذي قيست قواه عليه فعلًا، والسطح لم يستقر بعد)","the sliding tray gate (the record button does not act while the tray is still sliding between two surfaces, because every row must carry the surface its forces were actually measured on, and the surface has not settled yet)");
  if(k==="noheld")return G("بوابة غياب القراءات الواقفة (لا شيء يُختم قبل أن تثبت قمة المقياس وقيمته المستقرة واقفتين عليه: التسجيل يختم القراءتين الواقفتين كما تظهران، فلا قراءة من الذاكرة ولا من شد لم يكتمل)","the no held readings gate (nothing is stamped before the meter peak and its steady value stand held on it: recording stamps the two standing readings exactly as displayed, so there is no reading from memory and none from an incomplete pull)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy23(k){
  if(k==="tray")return G("العلاج إجرائي: انتظر نحو ثانية حتى تستقر الصينية على سطحك، ثم اسحب القالب وسجّل.","The remedy is procedural: wait about a second until the tray settles on your surface, then drag the block and record.");
  if(k==="noheld")return G("العلاج إجرائي: اسحب القالب نفسه يمينًا حتى ينزلق، واتركه ينساب مسافة واضحة (20 وحدة على الأقل على الصينية)، ثم أفلته فتثبت القراءتان، وبعدها اضغط زر التسجيل.","The remedy is procedural: drag the block itself to the right until it slips, let it slide a clear distance (at least 20 units along the tray), then release it so the two readings stand held, and only then press the record button.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function surfNameG23(sk){return G(sk==="wood"?"الخشب":sk==="glass"?"الزجاج":"اللوح الخشن",sk==="wood"?"wood":sk==="glass"?"glass":"the rough board");}
function steps23(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "هذه منصة الاحتكاك: قالب يرقد على سطح في صينية منزلقة، تسحبه بيدك في المشهد فيمتد الحبل وتصعد قراءة مقياس القوة الزنبركي حتى ينزلق القالب، فيثبت مؤشر القمة الأحمر عند قوة الاحتكاك الساكن، ويستقر المؤشر عند قوة الاحتكاك الحركي الأصغر ما دام القالب ينساب. الميزان القرصي يزن القالب وحده، والكتلة الكلية هي قراءته زائد القيمة المختومة على الكتلة المضافة، وقوة التماس N تساوي الكتلة الكلية في g المعلنة. يلزم أربع كتل مختلفة لسطح واحد حتى يفتح رسم القوتين مقابل N واستخراج μs وμk من ميلي خطيه المارين بنقطة الأصل. الأسطح الثلاثة هي عينات التجربة، ولكل سطح زوج معامله المخفي الخاص وصفوفه المحفوظة.",
    "This is the friction bench: a block rests on a surface in a sliding tray; you drag it by hand in the scene, the cord stretches and the spring force meter reading climbs until the block slips, the red peak marker stands at the static friction force, and the pointer settles at the smaller kinetic friction force while the block slides. The dial balance weighs the block alone, the total mass is its reading plus the value stamped on the added mass, and the normal force N equals the total mass times the stated g. Four different masses for one surface are required before the graph of both forces against N opens and mus and muk are extracted from the slopes of its two lines through the origin. The three surfaces are the samples of this experiment, and each surface has its own hidden coefficient pair and its own preserved rows.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: صفوفك "+sn.rows.length+" كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your rows are "+sn.rows.length+", as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.trayBusy){
    steps.push({id:"stage",txt:G(
      "خطوة انتظار الصينية: الصينية تنزلق الآن بين سطحين، فلا يمكن شد القالب ولا تسجيل أي صف حتى تستقر على سطح "+surfNameG23(sn.surf)+". أي قراءات واقفة كانت عندك امّحت مع بدء التبديل، لأن كل صف يحمل السطح الذي قيس عليه.",
      "The tray waiting step: the tray is now sliding between two surfaces, so the block cannot be dragged and no row can be recorded until it settles on the "+surfNameG23(sn.surf)+" surface. Any held readings you had were cleared when the change started, because every row carries the surface it was measured on.")});
  }else if(sn.held){
    steps.push({id:"stage",txt:G(
      "خطوة التسجيل: القراءتان واقفتان على المقياس الآن لسطح "+surfNameG23(sn.surf)+" عند كتلة مضافة "+sn.added+" g: المؤشر الأحمر عند قمة الاحتكاك الساكن والمؤشر عند القيمة الحركية المستقرة، وسطر الحالة يعرض الكتلة الكلية من الميزان والقيمة المختومة. اضغط «تسجيل الصف» فيُختم الصف بهذه القيم الظاهرة نفسها، أو اسحب من جديد لإعادة الشد بالقيم نفسها.",
      "The recording step: the two readings now stand on the meter for the "+surfNameG23(sn.surf)+" surface at an added mass of "+sn.added+" g: the red marker at the static friction peak and the pointer at the steady kinetic value, and the state line shows the total mass from the balance and the stamped value. Press Record row and the row is stamped with exactly these displayed values, or drag again to repeat the pull with the same values.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة الشد: سطحك الحالي هو "+surfNameG23(sn.surf)+" وكتلتك المضافة "+sn.added+" g. اسحب القالب نفسه في المشهد إلى اليمين بإصبعك وراقب مقياس القوة: القوة تصعد والقالب ساكن حتى لحظة الانزلاق، وهي لحظة القمة التي يثبت عندها المؤشر الأحمر، ثم يهبط المؤشر إلى القيمة الحركية الثابتة. اترك القالب ينساب مسافة واضحة ثم أفلته، فتثبت القراءتان ولا تُسجَّل أي قراءة من شد أفلتّه قبل الانزلاق أو قبل انسياب واضح.",
      "The pulling step: your current surface is "+surfNameG23(sn.surf)+" and your added mass is "+sn.added+" g. Drag the block itself in the scene to the right with your finger and watch the force meter: the force climbs while the block stays still until the instant of slipping, the peak instant at which the red marker stands, then the pointer drops to the steady kinetic value. Let the block slide a clear distance, then release it so the two readings stand held; no reading is ever recorded from a pull released before the slip or before a clear slide.")});
  }
  if(lastRej23){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل جدولك، والسبب هو سبب البوابة نفسها: "+gateName23(lastRej23.gate)+". "+gateRemedy23(lastRej23.gate),
      "The last press did not enter your table, and the reason is the gate's own: "+gateName23(lastRej23.gate)+". "+gateRemedy23(lastRej23.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: صفوف مسجلة "+sn.rows.length+"، وسطحك الحالي "+surfNameG23(sn.surf)+" عنده "+sn.dist+" من أربع كتل مختلفة يلزمها استخراجه، واستخراج أفضل أسطحك "+(ex.ok?"مفتوح من قراءاتك":"مقفول حتى تكتمل أربع كتل مختلفة لسطح واحد")+". ولاحظ أن تسجيل صف عند سطح وكتلة سجلتهما من قبل يستبدل ذلك الصف، فكتلّك الأربع المختلفة لسطح واحد هي صفوفه نفسها، وتغيير السطح أو الكتلة المضافة يمسح أي قراءات واقفة لم تسجلها.",
    "Your progress: "+sn.rows.length+" rows recorded, and your current surface, "+surfNameG23(sn.surf)+", has "+sn.dist+" of the four different masses its extraction requires, and the extraction of your best surface is "+(ex.ok?"open from your readings":"locked until four different masses for one surface are complete")+". Note that recording a row at a surface and mass you already recorded replaces that row, so your four different masses for one surface are its rows themselves, and changing the surface or the added mass clears any held readings you have not recorded.")});
  if(sn.rows.length){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows.length+" صفوف في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف بسطحه وكتلته الكلية وقوة تماسه وقوتي احتكاكه، واحذف أي صف من زر حذفه إن شددتّه على سطح غير سطحه أو بكتلة غير كتلته، ثم أعد قياسه. صف واحد بسطح خاطئ يلوث خطي سطحه.",
      "You have "+sn.rows.length+" rows in the table: open the Table panel from the tools rail and review every row with its surface, its total mass, its normal force and its two friction forces, deleting any row from its delete button if you pulled it on a surface other than its own or at a different mass, then measure it again. One row with a wrong surface pollutes that surface's two lines.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوفك: ستجد فيها لكل قياس سطحه وكتلته الكلية وقوة التماس N المحسوبة منها وقوتي الاحتكاك الساكن والحركي كما وقفتا على المقياس بدقة 0.1 N، وزرًا لحذف أي صف. لا يوجد ما تكتبه بيدك: الصف يختم القراءات الواقفة كما تظهر.",
      "The Table panel in the tools rail gathers your rows: for every measurement you will find its surface, its total mass, the normal force N computed from it, and the static and kinetic friction forces exactly as they stood on the meter at 0.1 N, with a button to delete any row. There is nothing to type: the row stamps the standing readings as displayed.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراجك مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأ خطواته بأرقامك: خطا أفضل مطابقة بالمربعات الصغرى يمران بنقطة الأصل على نقاط قوتي الاحتكاك مقابل N، وخطوة كل ميل صريحة بتغيّر قوته على خطه عبر مدى قوى تماس صفوفك مقسومًا على هذا المدى، والميل نفسه هو المعامل، مقابل الزوج المقبول لسطحك ونسبتي خطئك ودرجتك.",
    "Your extraction is open from your readings: open the Graph panel and read its steps with your numbers: two least squares best fit lines through the origin over your points of both friction forces against N, the step of each slope made explicit as the change of its force along its line across the span of the normal forces of your rows divided by that span, and the slope itself is the coefficient, against the accepted pair for your surface, your two percentage errors and your score.")
    :G(
    "الاستخراج مقفول حتى تسجل صفوفًا عند أربع كتل مختلفة لسطح واحد: كل معامل يأتي من ميل خط واحد يلائم نقاط سلسلته كلها معًا ويمر بنقطة الأصل، فلا استخراج من كتلة أو كتلتين، وكل ذلك يُحسَب من قراءاتك أنت داخل لوحة الرسم والاستخراج عندما يفتح.",
    "The extraction is locked until you record rows at four different masses for one surface: each coefficient comes from the slope of one line fitted to all the points of its series together and passing through the origin, so there is no extraction from one or two masses, and all of it is computed from your own readings inside the graph and extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، فرسمك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete: open the Graph panel and press the Finish the experiment and save my result button there, for your graph, extraction and score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل الاستخراج حين تكتمل صفوف أربع كتل مختلفة لسطح واحد، فأكمل كتلك المتبقية واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction when rows at four different masses for one surface are complete, so complete your remaining masses and press it from the graph and extraction panel.")});
  return steps;
}
function activeId23(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej23)return "reject";
  return "stage";
}
function sig23(sn){
  return [sn.surf,sn.added,sn.trayBusy?1:0,sn.held?1:0,sn.rows.length,sn.dist,
    sn.ex.ok?1:0,sn.finished?1:0,rejSeq23].join("|");
}
function scheduleGuide23(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide23(false);});
}
function renderGuide23(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap23();if(!sn)return;
  var sg=sig23(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps23(sn),act=activeId23(sn),actIx=0;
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
  var rb=document.getElementById("fs23OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide23(dir){
  var sn=snap23();if(!sn)return;
  var steps=steps23(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide23(true);
}
function openGuide23(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide23(true);
}
function closeGuide23(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide23(true);
}
function toggleGuide23(){
  if(!gEls)return;
  if(gOpen)closeGuide23("rail");else openGuide23();
}
function openPanel23(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function buildStrip23(centre,shell){
  var strip=document.createElement("div");strip.className="fs23g-strip";strip.id="fs23Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs23g-img";
  var main=document.createElement("div");main.className="fs23g-main";
  var head=document.createElement("div");head.className="fs23g-head";
  var title=document.createElement("b");title.className="fs23g-title";
  var count=document.createElement("span");count.className="fs23g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs23g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs23g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs23g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs23g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs23g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs23g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs23g-btn fs23g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs23g-scrim";
  scrim.addEventListener("click",function(){closeGuide23("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide23(-1);});
  next.addEventListener("click",function(){navGuide23(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide23(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel23();});
  close.addEventListener("click",function(){closeGuide23("button");});
}
function ensureGuide23(){
  var shell=document.querySelector("#expStage .fs23-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs23OrbiBtn");
  if(rb&&!rb.getAttribute("data-g23")){
    rb.setAttribute("data-g23","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide23();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs23-centre");
  if(centre&&!centre.querySelector("#fs23Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip23(centre,shell);
    renderGuide23(true);
  }
  var stEl=document.getElementById("fricState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide23();});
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
  if(!t.closest("#fricRecord"))return;
  var sn0=snap23();if(!sn0)return;
  var preSig=rowsSig23(sn0.rows);
  var predicted=null;
  if(!sn0.finished){
    if(sn0.trayBusy)predicted="tray";
    else if(!sn0.held)predicted="noheld";
  }
  setTimeout(function(){
    var sn1=snap23();if(!sn1)return;
    if(rowsSig23(sn1.rows)!==preSig){
      if(lastRej23){lastRej23=null;rejSeq23++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej23={gate:predicted,t:Date.now()};rejSeq23++;
    }
    else if(lastRej23){lastRej23=null;rejSeq23++;}
    scheduleGuide23();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide23();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide23();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide23("escape");
});
try{ensureGuide23();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG23=applyLang;
    applyLang=function(l){
      var r=prevLangG23.apply(this,arguments);
      try{gSig="";ensureGuide23();renderGuide23(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
