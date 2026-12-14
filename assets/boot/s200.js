
"use strict";
/* =====================================================================
   Exp 86 ONLY (Lab System V2, fourth conversion): Orbi inside the lab.
   The compact Orbi entry in the workspace rail now opens a guidance
   strip instead of jumping straight to the chat panel. The strip
   shows ONE step at a time, and every step text is generated at render
   time from the live state of this bench alone (the bench's own pure
   helpers over session.bench): which liquid sample is in use, whether
   its bottom reading B is recorded, the poured depth the bench's own
   state line displays, whether the surface reading S of the run in
   progress is recorded and whether it was taken blurred, how many
   runs are recorded, counted and at how many distinct depths, and the
   gate name of the last record press the bench declined or the last
   run it excluded (tracked by comparing the bench state before and
   after the press, never by reading a hidden value). Nothing here
   writes to the bench: opening, navigating and closing the strip only
   read state, so the bench snapshot is untouched by the strip (the
   only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden true value (a liquid's accepted
   refractive index, or the true focus position of the bottom mark,
   the surface or the image), never says how far the standing carriage
   is from any focus target, and never fills or suggests a reading;
   the only standing values it repeats are the ones the bench's own
   state line already displays (the fitted sample's name, its recorded
   B, the poured depth and the counted runs), and the only recorded
   values it repeats are the learner's own runs. The free-ask button
   opens the existing Orbi panel (the same shared conversation, whose
   bench-context answers read this same bench through the platform's
   live harvest), and guidance usage is logged on the session like
   other lab events. Only experiment 86 is affected; every other bench
   keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej86=null,rejSeq86=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess86(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===86&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess86();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap86(){
  var s=sess86();if(!s)return null;
  var b=s.bench;
  if(typeof ridxExtract!=="function"||typeof LAB_RIDX==="undefined")return null;
  var sm=b.samples[b.ix||0];if(!sm)return null;
  var ex=ridxExtract(sm.runs,LAB_RIDX.LIQ[sm.liq].n);
  var lastRun=sm.runs.length?sm.runs[sm.runs.length-1]:null;
  return {s:s,b:b,sm:sm,ex:ex,finished:!!s.finished,ix:b.ix||0,
    liqName:G(LAB_RIDX.LIQ[sm.liq].ar,LAB_RIDX.LIQ[sm.liq].en),
    runsN:sm.runs.length,lastRun:lastRun,
    doneN:b.samples.filter(function(s2){return ridxExtract(s2.runs,LAB_RIDX.LIQ[s2.liq].n).ok;}).length};
}
function gateName86(k){
  return k==="focus"?G("بوابة تركيز قراءة القاع","the focus gate of the bottom reading")
    :k==="empty"?G("بوابة الخزان الفارغ","the empty tank gate")
    :k==="maxruns"?G("بوابة حد الجدول (16 قياسًا للعينة)","the table limit gate (16 runs per sample)")
    :k==="bottom"?G("بوابة قراءة الصورة (سُجّلت العلامة نفسها بدل صورتها)","the image reading gate (the mark itself was recorded instead of its image)")
    :k==="blur"?G("بوابة حدة التركيز","the focus sharpness gate")
    :G("بوابة عمق الصب الأدنى 2.5 cm","the minimum poured depth gate of 2.5 cm");
}
function steps86(sn){
  var sm=sn.sm,ex=sn.ex;
  var steps=[];
  steps.push({id:"sample",txt:G(
    "العينة قيد القياس الآن: "+sn.liqName+"، العينة "+(sn.ix+1)+" من 3 على الصينية، وقيمتها المقبولة مخفية عنك حتى استخراجها. كل عينة تحتفظ بقراءة قاعها وقياساتها لو بدّلت بين العينات ورجعت لها بعد ذلك، وإكمال أي عينة واحدة يحقق هدف التجربة، والعينة المعتمدة عند الإنهاء هي قيد القياس وقت الضغط على زر الإنهاء.",
    "The sample in use now: "+sn.liqName+", sample "+(sn.ix+1)+" of 3 on the tray, its accepted value hidden from you until its extraction. Every sample keeps its bottom reading and its runs if you swap samples and come back to it later, completing any one sample satisfies the goal of the experiment, and the sample adopted at the finish is the one in use when you press the finish button.")});
  if(sm.bRec==null){
    steps.push({id:"bottom",txt:G(
      "المرحلة الأولى لهذه العينة: الخزان فارغ. اسحب عربة المجهر إلى أعلى وأسفل على عمودها وأنت تراقب منظر المجهر الدائري وشريط الحدة، حتى تحتد علامة القاع تمامًا، واقرأ موضع العربة من المقياس والورنية المكبرين، ثم اضغط زر «تسجيل قراءة القاع B». التسجيل مرفوض والعلامة خارج البؤرة بما يتجاوز تسامح 0.01 cm، لأن كل أعماق هذه العينة تُبنى على B.",
      "Phase one of this sample: the tank is empty. Drag the microscope carriage up and down on its column, watching the circular view and the sharpness bar, until the bottom mark is fully sharp; read the carriage position from the magnified scale and vernier, then press the \"Record the bottom reading B\" button. A recording is refused while the mark is out of focus by more than the stated 0.01 cm tolerance, because every depth of this sample builds on B.")});
  }
  if(sm.bRec!=null&&sm.sRec==null){
    steps.push({id:"pour",txt:G(
      "قراءة قاع هذه العينة ثابتة عند "+sm.bRec.toFixed(2)+" cm. اسكب السائل بنفسك: اسحب سطحه داخل الخزان بيدك إلى عمق تختاره على تدريج جانب الخزان (عمق الصب الحالي "+sm.depth.toFixed(1)+" cm)، واختر أعماقًا لا تقل عن 2.5 cm ووزّع قياساتك عليها متباعدة، فما دون 2.5 cm مستبعد لأن خطأ القراءة يغلب عنده.",
      "The bottom reading of this sample is fixed at "+sm.bRec.toFixed(2)+" cm. Pour the liquid yourself: drag its surface inside the tank by hand to a depth of your choice on the graduated side of the tank (the current poured depth is "+sm.depth.toFixed(1)+" cm), choose depths of not less than 2.5 cm and spread your runs over them, well separated, for anything shallower is excluded because the reading error dominates there.")});
    steps.push({id:"surface",txt:G(
      "ركّز المجهر على سطح السائل: اسحب العربة ببطء حتى تحتد الحبة العائمة في المنظر وتبلغ الحدة أقصاها، ثم اضغط زر «تسجيل قراءة السطح S». لو سجّلت والمنظر ضبابي عُلّمت القراءة بعدم الحدة واستُبعد القياس كله، لكن زر «إعادة تركيز قراءة السطح S» يمسحها لتسجيلها من جديد قبل إتمام القياس.",
      "Focus the microscope on the surface of the liquid: drag the carriage slowly until the floating speck is sharp in the view and the sharpness is at its highest, then press the \"Record the surface reading S\" button. A blurred recording is marked unsharp and excludes the whole run, but the refocus S button wipes it so you can record it afresh before completing the run.")});
  }
  if(sm.sRec){
    steps.push({id:"surfaceDone",txt:sm.sRec.blur?G(
      "قراءة السطح S لهذا القياس مسجلة لكنها أُخذت خارج البؤرة، فالقياس سيُستبعد لعدم الحدة ما لم تصححها الآن: اضغط زر «إعادة تركيز قراءة السطح S» الظاهر تحت المشهد، وركّز حتى أقصى حدة، وسجّل S من جديد.",
      "The surface reading S of this run is recorded, but it was taken out of focus, so the run will be excluded for lack of sharpness unless you correct it now: press the refocus the surface reading S button shown under the scene, focus to the highest sharpness, and record S afresh.")
      :G(
      "قراءة السطح S لهذا القياس مسجلة وداخل البؤرة عند "+sm.sRec.S.toFixed(2)+" cm. تنبيه إجرائي: لو غيّرت عمق الصب الآن تُمسح هذه القراءة تلقائيًا، لأن قراءتي القياس الواحد يجب أن تكونا لطبقة السائل نفسها.",
      "The surface reading S of this run is recorded, in focus, at "+sm.sRec.S.toFixed(2)+" cm. A procedural note: if you change the poured depth now, this reading is wiped automatically, because the two readings of one run must belong to the same layer of liquid.")});
    steps.push({id:"image",txt:G(
      "ركّز المجهر نزولًا على صورة العلامة المرتفعة: اسحب العربة ببطء إلى أسفل من قراءة السطح حتى تحتد الصورة في المنظر، ثم اضغط زر «تسجيل قراءة الصورة I وإتمام القياس». احذر النزول حتى قراءة القاع B نفسها: هناك ترى العلامة ذاتها ضبابية لا صورتها، وتسجيل I مساوية لـB مستبعد، فالصورة فوق B دائمًا.",
      "Focus the microscope down onto the raised image of the mark: drag the carriage slowly downward from the surface reading until the image is sharp in the view, then press the \"Record the image reading I and complete the run\" button. Beware descending all the way to B itself: there you see the mark itself, blurred, not its image, and an I equal to B is excluded, for the image always stands above B.")});
  }
  if(lastRej86){
    var rk=lastRej86.gate;
    var remedy=rk==="focus"?G("العلاج إجرائي: اسحب العربة ببطء ذهابًا وإيابًا وأنت تراقب شريط الحدة حتى تبلغ الحدة أقصاها وتستقر العلامة حادة، ثم أعد المحاولة.","The remedy is procedural: drag the carriage slowly back and forth while watching the sharpness bar until the sharpness is at its highest and the mark settles sharp, then try again.")
      :rk==="empty"?G("العلاج إجرائي: اسكب السائل أولًا بسحب سطحه داخل الخزان إلى عمق لا يقل عن 2.5 cm، ثم ركّز على السطح وسجّل.","The remedy is procedural: pour the liquid first by dragging its surface inside the tank to a depth of not less than 2.5 cm, then focus on the surface and record.")
      :rk==="maxruns"?G("العلاج إجرائي: جدول هذه العينة ممتلئ، فاحذف قياسًا منه من لوحة الجدول، أو أكمل من الرسم والاستخراج، أو بدّل إلى عينة أخرى.","The remedy is procedural: the table of this sample is full, so delete a run from it in the table panel, or continue from the graph and extraction, or switch to another sample.")
      :rk==="bottom"?G("العلاج إجرائي: من قراءة السطح انزل بالعربة ببطء وتوقف عند أول موضع تحتد فيه صورة العلامة، وهي فوق B دائمًا، ثم سجّل I من جديد في قياس جديد.","The remedy is procedural: from the surface reading, descend slowly with the carriage and stop at the first position where the image of the mark sharpens, which is always above B, then record I afresh in a new run.")
      :rk==="blur"?G("العلاج إجرائي: عند كل تركيز اسحب العربة ببطء ذهابًا وإيابًا حتى تبلغ الحدة أقصاها ويستقر المنظر حادًا، ثم سجّل، وكرر القياس بتركيزين حادين.","The remedy is procedural: at every focusing, drag the carriage slowly back and forth until the sharpness is at its highest and the view settles sharp, then record, and repeat the run with two sharp focusings.")
      :G("العلاج إجرائي: اسكب إلى عمق أكبر، 2.5 cm على الأقل، وركّز وسجّل القياس من جديد.","The remedy is procedural: pour to a greater depth, at least 2.5 cm, focus and record the run afresh.");
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل لك لم تُحفَظ كقياس محسوب، والسبب هو سبب البوابة نفسها: "+gateName86(rk)+". "+remedy,
      "Your last record press was not saved as a counted measurement, and the reason is the gate's own: "+gateName86(rk)+". "+remedy)});
  }
  steps.push({id:"progress",txt:G(
    "تقدم هذه العينة: قياسات مسجلة "+sn.runsN+"، محسوبة منها "+ex.gates.counted+" عند أعماق صب مختلفة عددها "+ex.gates.distinct+"، والمطلوب 5 محسوبة عند 5 أعماق مختلفة لفتح استخراجها. والعينات المكتملة على الصينية الآن: "+sn.doneN+" من 3.",
    "Progress of this sample: "+sn.runsN+" recorded runs, "+ex.gates.counted+" of them counted at "+ex.gates.distinct+" distinct poured depths, and 5 counted at 5 different depths are required to open its extraction. And the completed samples on the tray now: "+sn.doneN+" of 3.")});
  if(sn.runsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.runsN+" قياسًا مسجلًا لهذه العينة: افتح لوحة «الجدول» من شريط الأدوات وراجع صفوفك وقراءات S وI والعمقين الحقيقي والظاهري وحالة كل قياس، واحذف أي صف من زره إن احتجت.",
      "You have "+sn.runsN+" recorded runs for this sample: open the Table panel from the tools rail and review your rows, the readings S and I, the real and apparent depths and the state of every run, and delete any row from its button if you need to.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات العينة قيد القياس: ستجد فيها قراءاتك S وI والعمقين الحقيقي والظاهري وحالة كل قياس وسبب استبعاده إن وُجد، وزر حذف لكل صف.",
      "The Table panel in the tools rail gathers the runs of the sample in use: there you will find your readings S and I, the real and apparent depths, the state of every run and its stated cause of exclusion if any, and a delete button for every row.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه العينة اكتمل من قراءاتك: افتح لوحة «الرسم» واقرأ ميل خطك وهو معامل انكسارك المستخرج، وقارنه بالقيمة المقبولة للسائل التي تُكشف هناك، مع نسبة خطئك.",
    "The extraction of this sample is complete from your readings: open the Graph panel and read the slope of your line, which is your extracted refractive index, and compare it with the accepted value of the liquid, revealed there, with your percentage error.")
    :G(
    "الاستخراج مقفول لهذه العينة حتى تجمع 5 قياسات محسوبة عند 5 أعماق صب مختلفة، وعندما يفتح يُحسب من قراءاتك أنت داخل لوحة الرسم والاستخراج: ميل خط العمق الحقيقي ضد العمق الظاهري المار بالأصل يُقارن بالقيمة المقبولة للسائل، لا بقيمة جاهزة.",
    "The extraction is locked for this sample until you gather 5 counted runs at 5 different poured depths, and when it opens it is computed from your own readings inside the graph and extraction panel: the slope of the line of real depth against apparent depth through the origin is compared with the accepted value of the liquid, not with a ready value.")});
  steps.push({id:"other",txt:G(
    "العينات المكتملة على الصينية الآن: "+sn.doneN+" من 3. هدف التجربة يتحقق بإكمال أي عينة واحدة، وزر الإنهاء في استخراج العينة المكتملة يعتمد العينة قيد القياس وقت الضغط عليه، فركّب العينة التي تريد اعتماد نتيجتها قبل الإنهاء.",
    "The completed samples on the tray now: "+sn.doneN+" of 3. The goal of the experiment is satisfied by completing any one sample, and the finish button in a completed sample's extraction adopts the sample in use at the moment you press it, so fit the sample whose result you want adopted before finishing.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذه العينة مكتملة واستخراجها مفتوح: افتح لوحة «الرسم» واضغط زر الإنهاء هناك لحفظ نتيجتك، وتذكّر أن المعتمدة هي العينة قيد القياس وقت الضغط.",
    "This sample is complete and its extraction is open: open the Graph panel and press the finish button there to save your result, remembering that the adopted sample is the one in use when you press it.")
    :G(
    "زر الإنهاء يظهر داخل استخراج أي عينة تكتمل قياساتها الخمسة المحسوبة عند ستة أعماق مختلفة بمدى 3 cm على الأقل، فركّب العينة المكتملة التي تريد اعتمادها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of any sample whose six counted runs at five different depths are complete, so fit the completed sample you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId86(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej86)return "reject";
  if(sn.sm.bRec==null)return "bottom";
  if(sn.sm.sRec==null)return sn.sm.depth>0?"surface":"pour";
  return "image";
}
function sig86(sn){
  return [sn.ix,sn.sm.bRec==null?0:1,sn.sm.sRec?1:0,sn.sm.sRec&&sn.sm.sRec.blur?1:0,sn.sm.depth,
    sn.runsN,sn.ex.gates.counted,sn.ex.gates.distinct,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq86].join("|");
}
function scheduleGuide86(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide86(false);});
}
function renderGuide86(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap86();if(!sn)return;
  var sg=sig86(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps86(sn),act=activeId86(sn),actIx=0;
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
  var rb=document.getElementById("fs86OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide86(dir){
  var sn=snap86();if(!sn)return;
  var steps=steps86(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide86(true);
}
function openGuide86(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide86(true);
}
function closeGuide86(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide86(true);
}
function toggleGuide86(){
  if(!gEls)return;
  if(gOpen)closeGuide86("rail");else openGuide86();
}
function openPanel86(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:988,button:0}));}catch(e){}
  });
}
function buildStrip86(centre,shell){
  var strip=document.createElement("div");strip.className="fs86g-strip";strip.id="fs86Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs86g-img";
  var main=document.createElement("div");main.className="fs86g-main";
  var head=document.createElement("div");head.className="fs86g-head";
  var title=document.createElement("b");title.className="fs86g-title";
  var count=document.createElement("span");count.className="fs86g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs86g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs86g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs86g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs86g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs86g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs86g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs86g-btn fs86g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs86g-scrim";
  scrim.addEventListener("click",function(){closeGuide86("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide86(-1);});
  next.addEventListener("click",function(){navGuide86(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide86(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel86();});
  close.addEventListener("click",function(){closeGuide86("button");});
}
function ensureGuide86(){
  var shell=document.querySelector("#expStage .fs86-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs86OrbiBtn");
  if(rb&&!rb.getAttribute("data-g86")){
    rb.setAttribute("data-g86","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide86();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs86-centre");
  if(centre&&!centre.querySelector("#fs86Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip86(centre,shell);
    renderGuide86(true);
  }
  var stEl=document.getElementById("ridxState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide86();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted sample's recorded
   state before and after a press of the bench's own record button.
   A press that changed nothing was declined by one of the bench's
   gates, named by re-checking the bench's own public gate conditions
   in the bench's own order (the bottom focus gate while B is
   unrecorded, then the empty tank gate on the surface press, then
   the table limit on the image press). A press that appended a run
   the bench excluded names that run's own stated cause. Booleans
   and the learner's own recorded values only: no focus position,
   index or hidden value is read for display here. */
function benchSig86(sn){
  var sm=sn.sm,last=sn.lastRun;
  return [sn.ix,sm.bRec==null?"-":sm.bRec,sm.sRec?sm.sRec.S:"-",sm.runs.length,
    last?(last.counted?"1":"0")+(last.cause||""):""].join("|");
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#ridxRec"))return;
  var sn0=snap86();if(!sn0)return;
  var pre=benchSig86(sn0);
  setTimeout(function(){
    var sn1=snap86();if(!sn1)return;
    var changed=benchSig86(sn1)!==pre;
    if(changed){
      var last=sn1.lastRun;
      if(sn1.runsN>sn0.runsN&&last&&!last.counted){lastRej86={gate:last.cause||"blur",t:Date.now()};rejSeq86++;}
      else if(lastRej86){lastRej86=null;rejSeq86++;}
    }
    else if(!sn1.finished){
      var gate=sn1.sm.bRec==null?"focus"
        :sn1.sm.sRec==null?"empty"
        :"maxruns";
      lastRej86={gate:gate,t:Date.now()};rejSeq86++;
    }
    scheduleGuide86();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide86();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide86();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide86("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#ridxRec"))scheduleGuide86();
});
try{ensureGuide86();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG86=applyLang;
    applyLang=function(l){
      var r=prevLangG86.apply(this,arguments);
      try{gSig="";ensureGuide86();renderGuide86(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
