
"use strict";
/* =====================================================================
   Exp 32 ONLY (Lab System V2, eighth conversion): Orbi inside the
   lab. The compact Orbi entry in the workspace rail now opens a
   guidance strip instead of jumping straight to the chat panel. The
   strip shows ONE step at a time, and every step text is generated
   at render time from the live state of this bench alone (the
   bench's own pure helpers over session.bench): which wedge sample
   is fitted and its stated liquid, index, base length and asked
   distance, whether the lamp shutter stands open or closed, how
   many fringes the learner recorded for the fitted sample and
   whether its micrometer reading stands fixed, and the gate name of
   the last record press the bench refused (tracked by comparing
   the bench state before and after the press, never by reading a
   hidden value). Nothing here writes to the bench: opening,
   navigating and closing the strip only read state, so the bench
   snapshot is untouched by the strip (the only writes are the
   guidance usage events appended to session.guideLog, beside the
   bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden value (the accepted thickness
   of any sample, its true fringe spacing or its wedge angle), never
   says how far the standing crosshair is from the next fringe, and
   never fills or suggests a reading; the only values it repeats are
   the ones the bench itself states openly (the fitted sample and
   its stated constants, and the learner's own recorded counts and
   fixed reading, which the bench's own state line states). The free-ask button opens the existing Orbi panel
   (the same shared conversation, whose bench-context answers read
   this same bench through the platform's live harvest), and
   guidance usage is logged on the session like other lab events.
   Only experiment 32 is affected; every other bench keeps its
   existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej32=null,rejSeq32=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess32(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===32&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess32();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap32(){
  var s=sess32();if(!s)return null;
  var b=s.bench;
  if(typeof wedgeExtract!=="function"||typeof wedge2Smp!=="function")return null;
  var sm=wedge2Smp(b),ex=wedgeExtract(sm);
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,shut:!!b.shut,
    rowsN:sm.rows.length,microFixed:!!ex.hasMicro,
    doneN:b.samples.filter(function(s2){return wedgeExtract(s2).ok;}).length};
}
function gateName32(k){
  if(k==="order")return G("بوابة ترتيب الأهداب (لا يُسجَّل موضع إلا متجاوزًا آخر موضع مسجل، لأن الأهداب تُقاس بالترتيب من غير تخطٍّ)","the fringe order gate (no position is recorded unless it passes the last recorded position, because the fringes are measured in order without skipping)");
  if(k==="cap")return G("بوابة اكتمال الأهداب (سجّلت أهدابًا كافية لهذه العينة، فالمطلوب إكمال قراءة الميكرومتر والانتقال إلى الاستخراج)","the fringe completion gate (you have recorded enough fringes for this sample, so what remains is to complete the micrometer reading and move to the extraction)");
  return G("بوابة المصراع المغلق (لا أهداب تُرى لأنه لا ضوء يصل إلى الغشاء، فلا موضع يُقاس)","the closed shutter gate (no fringes can be seen because no light reaches the film, so no position can be measured)");
}
function steps32(sn){
  var ex=sn.ex,sm=sn.sm;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "العينة قيد القياس: غشاء "+G(sm.liq.ar,sm.liq.en)+" الإسفيني، العينة "+(sn.ix+1)+" من 3، معامل انكسارها n يساوي "+sm.liq.n.toFixed(2)+"، وطول قاعدتها L يساوي "+sm.L+" mm، وسماكتها مطلوبة عند "+sm.xs+" mm من الحافة، والطول الموجي الغالب 550 nm، وزاويتها وسماكتها المقبولة مخفيتان. يكفي إكمال أي عينة واحدة: ستة أهداب داكنة متتالية مسجلة على الأقل وقراءة ميكرومتر مثبتة، والمعتمدة عند الإنهاء هي قيد القياس وقت الضغط.",
    "The sample in use: the wedge film of "+G(sm.liq.ar,sm.liq.en)+", sample "+(sn.ix+1)+" of 3, its refractive index n is "+sm.liq.n.toFixed(2)+", its base length L is "+sm.L+" mm, its thickness is asked at "+sm.xs+" mm from the edge, the dominant wavelength is 550 nm, and its angle and accepted thickness are hidden. Completing any one sample is enough: at least six successive recorded dark fringes and a fixed micrometer reading, and the sample adopted at the finish is the one in use when you press.")});
  if(sn.shut){
    steps.push({id:"shutter",txt:G(
      "مصراع المصباح مغلق الآن: الإضاءة مقطوعة عن الغشاء والأهداب غائبة عن المشهد، وأي تسجيل يُرفض. اضغط مقبض المصراع الأحمر على جسم المصباح في المشهد لفتحه، ثم ابدأ القياس.",
      "The lamp shutter is closed now: the illumination is cut from the film and the fringes are absent from the scene, and any recording is refused. Tap the red shutter knob on the body of the lamp in the scene to open it, then start measuring.")});
  }else if(sn.rowsN===0){
    steps.push({id:"stage",txt:G(
      "اسحب شعيرة المسطرة المتنقلة بيدك حتى يجلس مركز خطها على مركز أول هدب داكن ستستخدمه، واقرأ موضعها على التدريج تحت الغشاء وتحقق منه على التدريج المكبر أسفل المشهد وعلى نافذة القراءة، ثم اضغط «تسجيل هذا الهدب». وبعدها انتقل إلى الهدب الداكن التالي بالترتيب من غير تخطٍّ وحاذِ وسجّل.",
      "Drag the crosshair of the travelling scale by your hand until the centre of its line sits on the centre of the first dark fringe you will use; read its position on the scale under the film and confirm it on the magnified scale at the bottom of the scene and on the readout window, then press Record this fringe. After that, move to the next dark fringe in order, without skipping, align and record.")});
  }else if(!ex.ok){
    var miss=[];
    if(ex.count<6)miss.push(G("أهداب مسجلة "+ex.count+" من 6","recorded fringes "+ex.count+" of 6"));
    if(!ex.hasMicro)miss.push(G("قراءة الميكرومتر المثبتة لسماكة فاصل الطرف","the fixed micrometer reading of the end spacer thickness"));
    steps.push({id:"stage",txt:G(
      "عندك "+sn.rowsN+" هدبًا مسجلًا لهذه العينة"+(ex.hasMicro?"، وقراءتك على الميكرومتر مثبتة":"، وقراءة الميكرومتر غير مثبتة بعد")+". الناقص لفتح الاستخراج: "+miss.join(" · ")+". واصل سحب الشعيرة إلى الهدب الداكن التالي بالترتيب وسجّله، واقرأ الميكرومتر المرسوم واسحب علامة القراءة إلى قراءتك ثم اضغط جسمه لتثبيتها.",
      "You hold "+sn.rowsN+" recorded fringes for this sample"+(ex.hasMicro?", and your micrometer reading is fixed":", and the micrometer reading is not fixed yet")+". Still missing to open the extraction: "+miss.join(" · ")+". Keep dragging the crosshair to the next dark fringe in order and record it, and read the drawn micrometer, drag the reading marker to your reading, then tap its body to fix it.")});
  }else{
    steps.push({id:"stage",txt:G(
      "بيانات هذه العينة مكتملة: "+sn.rowsN+" هدبًا مسجلًا وقراءة ميكرومتر مثبتة، فاستخراجها مفتوح في لوحة الرسم والاستخراج. ولتحسين تباعدك أكثر أضف أهدابًا متتالية وسجّلها.",
      "The data of this sample is complete: "+sn.rowsN+" recorded fringes and a fixed micrometer reading, so its extraction is open in the graph and extraction panel. To refine your spacing further, add successive fringes and record them.")});
  }
  if(lastRej32){
    var remedy=lastRej32.gate==="shutter"
      ?G("العلاج: افتح المصراع بضغط مقبضه الأحمر في المشهد حتى يصير مؤشره أخضر وتعود الأهداب، ثم سجّل من جديد.","The remedy: open the shutter by tapping its red knob in the scene until its indicator turns green and the fringes are back, then record afresh.")
      :lastRej32.gate==="cap"
      ?G("العلاج: أهدابك كافية، فاقرأ الميكرومتر المرسوم واسحب علامة القراءة إلى قراءتك واضغط جسمه لتثبيتها، ثم افتح لوحة الرسم والاستخراج.","The remedy: your fringes are enough, so read the drawn micrometer, drag the reading marker to your reading and tap its body to fix it, then open the graph and extraction panel.")
      :G("العلاج: اسحب الشعيرة حتى يتجاوز مركز خطها آخر موضع سجّلته ويجلس على مركز الهدب الداكن التالي بالترتيب، ثم سجّل من جديد.","The remedy: drag the crosshair until the centre of its line passes your last recorded position and sits on the centre of the next dark fringe in order, then record afresh.");
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل في هذه العينة رُفضت، والسبب هو سبب البوابة نفسها: "+gateName32(lastRej32.gate)+". "+remedy,
      "The last record press in this sample was refused, and the reason is the gate's own: "+gateName32(lastRej32.gate)+". "+remedy)});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم العينة "+(sn.ix+1)+": أهداب مسجلة "+sn.rowsN+" من 6 على الأقل، وقراءة ميكرومترها "+(ex.hasMicro?"مثبتة":"غير مثبتة بعد")+"، واستخراجها "+(ex.ok?"مفتوح من بياناتك":"مقفول حتى تكتمل البيانات")+"، والمصراع "+(sn.shut?"مغلق الآن":"مفتوح")+". العينات المكتملة: "+sn.doneN+" من 3، ويكفي أي واحدة لهدف التجربة.",
    "Progress of sample "+(sn.ix+1)+": "+sn.rowsN+" recorded fringes of at least 6, its micrometer reading is "+(ex.hasMicro?"fixed":"not fixed yet")+", its extraction is "+(ex.ok?"open from your data":"locked until the data is complete")+", and the shutter is "+(sn.shut?"closed now":"open")+". Completed samples: "+sn.doneN+" of 3, and any one is enough for the goal.")});
  if(sn.rowsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rowsN+" صفًا مسجلًا: افتح لوحة «الجدول» من شريط الأدوات وراجع مواضع أهدابك، وانظر هل تتقدم بانتظام بتباعد شبه ثابت، واحذف أي صف يكسر هذا الانتظام من زره وقِسه من جديد.",
      "You have "+sn.rowsN+" recorded rows: open the Table panel from the tools rail and review your fringe positions, check that they advance regularly at a nearly constant spacing, and delete any row that breaks this regularity from its button and remeasure it.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوف العينة قيد القياس مع زر حذف لكل صف، وبوابات استخراج العينة معروضة تحت الجدول بعدّاداتها دائمًا.",
      "The Table panel in the tools rail gathers the rows of the sample in use, with a delete button for every row, and the extraction gates of the sample are always shown under the table with their counts.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه العينة مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأ تباعدك من ميل خط أفضل مطابقة عبر مواضعك، وزاويتك منه بالعلاقة المعلنة، وزاوية ثانية من قراءتك المثبتة على طول القاعدة ونسبة الفرق بينهما، وسماكتك عند المسافة المعلنة مقابل المقبولة ونسبة خطئك.",
    "The extraction of this sample is open from your readings: open the Graph panel and read your fringe spacing from the slope of the best fit line through your positions, your wedge angle from it by the stated relation, the second angle from your fixed micrometer reading over the base length with the percentage difference between them, and your thickness at the stated distance against the accepted value and your percentage error.")
    :G(
    "الاستخراج مقفول حتى تكتمل بيانات العينة: ستة أهداب داكنة متتالية مسجلة على الأقل وقراءة ميكرومتر مثبتة. وعندما يفتح يُحسب من قراءاتك أنت في لوحة الرسم والاستخراج: التباعد من ميل الخط، والزاوية من الأهداب، وزاوية ثانية مستقلة من الميكرومتر، والسماكة عند المسافة المعلنة.",
    "The extraction is locked until the data of the sample is complete: at least six successive recorded dark fringes and a fixed micrometer reading. When it opens it is computed from your own readings in the graph and extraction panel: the spacing from the slope of the line, the angle from the fringes, a second independent angle from the micrometer, and the thickness at the stated distance.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذه العينة مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، والمعتمد هو العينة المركّبة وقت الضغط، فلو أردت اعتماد عينة أخرى ركّبها أولًا.",
    "This sample is complete: open the Graph panel and press the Finish the experiment and save my result button there; what is adopted is the sample fitted when you press it, so fit another sample first if you want it adopted.")
    :G(
    "زر الإنهاء يظهر داخل استخراج العينة حين تكتمل بياناتها، فركّب العينة المكتملة التي تريد اعتماد نتيجتها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a sample when its data is complete, so fit the completed sample whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}

function activeId32(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej32)return "reject";
  if(sn.shut)return "shutter";
  return "stage";
}
function sig32(sn){
  return [sn.ix,sn.shut?1:0,sn.rowsN,sn.microFixed?1:0,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq32].join("|");
}
function scheduleGuide32(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide32(false);});
}
function renderGuide32(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap32();if(!sn)return;
  var sg=sig32(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps32(sn),act=activeId32(sn),actIx=0;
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
  var rb=document.getElementById("fs32OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide32(dir){
  var sn=snap32();if(!sn)return;
  var steps=steps32(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide32(true);
}
function openGuide32(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide32(true);
}
function closeGuide32(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide32(true);
}
function toggleGuide32(){
  if(!gEls)return;
  if(gOpen)closeGuide32("rail");else openGuide32();
}
function openPanel32(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:933,button:0}));}catch(e){}
  });
}
function buildStrip32(centre,shell){
  var strip=document.createElement("div");strip.className="fs32g-strip";strip.id="fs32Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs32g-img";
  var main=document.createElement("div");main.className="fs32g-main";
  var head=document.createElement("div");head.className="fs32g-head";
  var title=document.createElement("b");title.className="fs32g-title";
  var count=document.createElement("span");count.className="fs32g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs32g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs32g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs32g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs32g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs32g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs32g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs32g-btn fs32g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs32g-scrim";
  scrim.addEventListener("click",function(){closeGuide32("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide32(-1);});
  next.addEventListener("click",function(){navGuide32(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide32(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel32();});
  close.addEventListener("click",function(){closeGuide32("button");});
}
function ensureGuide32(){
  var shell=document.querySelector("#expStage .fs32-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs32OrbiBtn");
  if(rb&&!rb.getAttribute("data-g32")){
    rb.setAttribute("data-g32","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide32();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs32-centre");
  if(centre&&!centre.querySelector("#fs32Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip32(centre,shell);
    renderGuide32(true);
  }
  var stEl=document.getElementById("wedgeState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide32();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted sample's recorded
   state before and after a press of the bench's own record button.
   A press that changed the rows landed; a press that changed
   nothing was refused by one of this bench's three record gates,
   named from the bench state at the press itself: the closed
   shutter gate when the shutter stood closed, the fringe
   completion gate when fourteen fringes already stand recorded,
   and the fringe order gate otherwise (the standing crosshair not
   past the last recorded position). Booleans, counts and the
   learner's own recorded rows only: no thickness, spacing, angle
   or hidden value is read for display here. */
function benchSig32(sn){
  return [sn.ix,sn.shut?1:0,sn.rowsN,
    sn.sm.rows.map(function(r){return r.k+"="+r.x;}).join(",")].join("|");
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#wedgeRec"))return;
  var sn0=snap32();if(!sn0)return;
  var pre=benchSig32(sn0);
  setTimeout(function(){
    var sn1=snap32();if(!sn1)return;
    var changed=benchSig32(sn1)!==pre;
    if(changed){
      if(lastRej32){lastRej32=null;rejSeq32++;}
    }
    else if(!sn1.finished){
      lastRej32={gate:sn0.shut?"shutter":(sn0.rowsN>=14?"cap":"order"),t:Date.now()};
      rejSeq32++;
    }
    else if(lastRej32){lastRej32=null;rejSeq32++;}
    scheduleGuide32();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide32();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide32();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide32("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#wedgeRec"))scheduleGuide32();
});
try{ensureGuide32();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG32=applyLang;
    applyLang=function(l){
      var r=prevLangG32.apply(this,arguments);
      try{gSig="";ensureGuide32();renderGuide32(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
