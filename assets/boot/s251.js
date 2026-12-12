
"use strict";
/* =====================================================================
   Exp 48 ONLY (Lab System V2, fourteenth conversion): Orbi inside
   the lab. The compact Orbi entry in the workspace rail now opens a
   guidance strip instead of jumping straight to the chat panel. The
   strip shows ONE step at a time, and every step text is generated
   at render time from the live state of this bench alone (the
   bench's own pure helpers over session.bench): which fibre
   cartridge is fitted, whether the laser is on, which target is
   selected, where the measuring marker stands, which cone edges
   and which cut lengths the learner has recorded, whether the
   extraction of the fitted cartridge is open, and the gate name of
   the last record press the bench refused (predicted from the
   bench state at the press itself, by the bench's own record
   conditions, and confirmed by the recorded data not changing).
   Nothing here writes to the bench: opening, navigating and
   closing the strip only read state, so the bench snapshot is
   untouched by the strip (the only writes are the guidance usage
   events appended to session.guideLog, beside the bench state,
   never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden value (the numerical aperture
   or the attenuation of any cartridge), never says how far the
   standing marker is from a cone edge, and never fills or
   suggests a reading; the only values it repeats are the ones the
   bench itself states openly (the fitted cartridge's tray letter,
   the stated laser wavelength of 650 nm, the stated screen
   distance stations 25 to 100 mm, the stated launched power of the session,
   the stated cut lengths, the standing marker position the ruler
   itself draws, the panel power the panel itself displays at the
   selected length, and the learner's own recorded edges, powers
   and counts). The free-ask button opens the existing Orbi panel
   (the same shared conversation, whose bench-context answers read
   this same bench through the platform's live harvest), and
   guidance usage is logged on the session like other lab events.
   Only experiment 48 is affected; every other bench keeps its
   existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej48=null,rejSeq48=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess48(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===48&&s.bench&&Array.isArray(s.bench.carts))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess48();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function cartSig48(cart){return JSON.stringify({n:cart.naRows,r:cart.rows});}
function snap48(){
  var s=sess48();if(!s)return null;
  var b=s.bench;
  if(typeof fib2Extract!=="function"||typeof fibreCart!=="function"||typeof fibreP!=="function")return null;
  var cart=fibreCart(b),ex=fib2Extract(b,cart);
  var recLens=cart.rows.map(function(r){return r.L;});
  var missLens=(typeof LAB_FIBRE!=="undefined"?LAB_FIBRE.lens:[5,10,20,30,40]).filter(function(L){return recLens.indexOf(L)<0;});
  return {s:s,b:b,cart:cart,ex:ex,
    finished:!!s.finished,fib:b.fib||0,
    power:!!b.power,target:b.target||"E",
    L:cart.L,mkL:cart.mkL,mkR:cart.mkR,lenSel:cart.lenSel,
    naCount:ex.naCount,rows:cart.rows.length,recLens:recLens,missLens:missLens,fitOk:!!ex.fitOk,
    doneN:b.carts.filter(function(cc,i){return fib2Extract(i===(b.fib||0)?b:Object.assign({},b,{NA:cc.NA,alpha:cc.alpha}),cc).ok;}).length};
}
function gateName48(k){
  if(k==="laser")return G("بوابة الليزر المطفأ (الليزر مطفأ فلا بقعة تُقاس ولا قدرة تُقرأ، والتسجيل مرفوض حتى يُشغَّل الليزر بضغط جسمه في المشهد)","the laser off gate (the laser is off, so there is no spot to measure and no power to read, and recording is refused until the laser is switched on by tapping its body in the scene)");
  if(k==="align")return G("بوابة محاذاة العلامتين (علامة واقفة خارج حافة قرص مخروط الخروج، فالقطر المقاس ليس قطر المخروط ومستبعد من ميل الفتحة العددية)","the marker alignment gate (a marker stands off the edge of the output cone disc, so the measured diameter is not the cone diameter and is excluded from the numerical aperture slope)");
  if(k==="crossed")return G("بوابة تقاطع العلامتين (العلامة اليمنى ليست يمين اليسرى، فلا قطر يُقاس)","the crossed markers gate (the right marker does not stand to the right of the left one, so no diameter is measured)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy48(k){
  if(k==="laser")return G("العلاج إجرائي: اضغط جسم الليزر في المشهد لتشغيله، ولمبته الخضراء وبقعة المخروط ولوحة القدرة المضيئة تؤكد أنه يعمل، ثم أكمل القياس وسجّل.","The remedy is procedural: tap the body of the laser in the scene to switch it on, and its green lamp, the cone spot and the lit power panel confirm it is on, then continue measuring and record.");
  if(k==="align")return G("العلاج إجرائي: اسحب كل علامة حتى يجلس خطها على الحافة الخارجية لقرص المخروط حيث تنتهي حلقته، اليسرى على الحافة اليسرى واليمنى على اليمنى، ثم سجّل من جديد فيحل القطر المحسوب محل المستبعد.","The remedy is procedural: drag each marker until its line sits on the outer edge of the cone disc, where its rim ring ends, the left marker on the left edge and the right marker on the right edge, then record again and the counted diameter replaces the excluded one.");
  if(k==="crossed")return G("العلاج إجرائي: أعد العلامة اليسرى إلى يسار مركز القرص واليمنى إلى يمينه، كل واحدة على حافتها، ثم سجّل.","The remedy is procedural: put the left marker back to the left of the disc centre and the right marker to its right, each on its own edge, then record.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps48(sn){
  var ex=sn.ex;
  var steps=[];
  var un=["A","B","C"][sn.fib];
  steps.push({id:"overview",txt:G(
    "الخرطوشة قيد القياس الآن هي خرطوشة الليف "+un+" من 3، ولكل خرطوشة فتحتها وتوهينها المخفيان وجدولاها ورسماها واستخراجها المحفوظة وحدها. محطات مسافة الشاشة ست من 25 إلى 100 mm، والقدرة المدخلة معلنة على المنصة. هدف التجربة يتحقق بإكمال أي خرطوشة واحدة: خمسة أقطار محسوبة وقدرات أربعة أطوال على الأقل بها، والخرطوشة المعتمدة عند الإنهاء هي قيد القياس وقت الضغط على زر الإنهاء.",
    "The cartridge in use now is fibre cartridge "+un+" of 3, and every cartridge keeps its own hidden numerical aperture and attenuation and its own preserved tables, graphs and extraction. The screen distance stations are six, from 25 to 100 mm, and the launched power is stated on the bench. The goal of the experiment is satisfied by completing any one cartridge: five counted diameters and the powers of at least four lengths recorded with it, and the cartridge adopted at the finish is the one in use when you press the finish button.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: بيانات خرطوشة الليف "+un+" كما تركتها، وأقطارها المحسوبة "+sn.naCount+" وقدراتها "+sn.rows+". ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the data of fibre cartridge "+un+" is as you left it, its counted diameters "+sn.naCount+" and its powers "+sn.rows+". To redo the experiment, leave the lab and enter it afresh.")});
  }else if(!sn.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل الليزر: الليزر مطفأ الآن، فلا مخروط ولا بقعة ولوحة القدرة مظلمة، والتسجيل مرفوض. اضغط جسم الليزر في المشهد حتى تضيء لمبته ويظهر قرص المخروط وتضاء لوحة القدرة، ثم ابدأ القياس.",
      "The laser switch-on step: the laser is off now, so there is no cone, no spot and the power panel is dark, and recording is refused. Tap the body of the laser in the scene until its lamp lights, the cone disc appears and the power panel is lit, then start measuring.")});
  }else if(!ex.naDone){
    steps.push({id:"stage",txt:G(
      "خطوة المرحلة الأولى (قطر مخروط الخروج ضد مسافة الشاشة): الليزر يعمل، والشاشة واقفة الآن عند L = "+sn.L+" mm، وعلامتا القياس عند "+sn.mkL.toFixed(1)+" و"+sn.mkR.toFixed(1)+" mm. اسحب الشاشة إلى محطة المسافة التي تعمل عليها، واسحب كل علامة في منظر الشاشة الأمامي حتى يجلس خطها على الحافة الخارجية لقرص المخروط حيث تنتهي حلقته، ثم اضغط زر تسجيل القطر. أقطار هذه الخرطوشة المحسوبة الآن "+sn.naCount+" من 5 بمدى مسافة "+ex.spanL+" mm، والمطلوب خمسة على الأقل بمدى 60 mm على الأقل، فميل خط القطر ضد المسافة يعطي الفتحة العددية.",
      "The stage 1 step (output cone diameter against screen distance): the laser is on, the screen stands now at L = "+sn.L+" mm, and the two measuring markers stand at "+sn.mkL.toFixed(1)+" and "+sn.mkR.toFixed(1)+" mm. Drag the screen to the distance station you are working at, and drag each marker in the front view of the screen until its line sits on the outer edge of the cone disc, where its rim ring ends, then press the record diameter button. The counted diameters of this cartridge now number "+sn.naCount+" of 5 spanning "+ex.spanL+" mm, and at least five spanning at least 60 mm are needed, for the slope of the line of diameter against distance gives the numerical aperture.")});
  }else if(sn.rows<4){
    steps.push({id:"stage",txt:G(
      "خطوة المرحلة الثانية (قدرات الأطوال المقطوعة): جدول الأقطار مكتمل لهذه الخرطوشة، والطول المختار الآن "+sn.lenSel+" m ولوحة القدرة تقرأ "+fibreP(sn.b,sn.lenSel).toFixed(2)+" mW. اختر الأطوال المقطوعة واحدًا واحدًا من القائمة الجانبية وسجّل قدرة الخروج عند كل منها، والأطوال الناقصة بعد: "+sn.missLens.join("، ")+" m، والمطلوب أربعة أطوال على الأقل فميل خط لوغاريتم القدرة يعطي التوهين.",
      "The stage 2 step (the powers of the cut lengths): the diameter table is complete for this cartridge, the length selected now is "+sn.lenSel+" m and the power panel reads "+fibreP(sn.b,sn.lenSel).toFixed(2)+" mW. Choose the cut lengths one by one in the side menu and record the output power at each; the lengths still missing are "+sn.missLens.join(", ")+" m, and at least four lengths are needed, for the slope of the log power line gives the attenuation.")});
  }else if(!ex.ok){
    steps.push({id:"stage",txt:G(
      "بيانات هذه الخرطوشة شبه مكتملة: جدول الأقطار محسوب وقدرات "+sn.rows+" أطوال مسجلة، لكن خط استخراج التوهين لم يصلح بعد من نقاطك. افتح لوحة الجدول وراجع قدراتك، وسجّل طولًا آخر أو أعد تسجيل قدرة تبدو في غير موضعها.",
      "The data of this cartridge is nearly complete: the diameter table is counted and the powers of "+sn.rows+" lengths are recorded, but the attenuation extraction line is not yet usable from your points. Open the Table panel and review your powers, and record another length or re-record a power that looks out of place.")});
  }else{
    steps.push({id:"stage",txt:G(
      "بيانات هذه الخرطوشة مكتملة: أقطارها المحسوبة وقدرات "+sn.rows+" أطوال من قياساتك، فاستخراجها مفتوح في لوحة الرسم والاستخراج. ولو أردت تحسين أي قراءة، أعد ضبط العلامتين أو اختر الطول واضغط زر التسجيل من جديد فيحل محل قراءتها القديمة.",
      "The data of this cartridge is complete: its counted diameters and the powers of "+sn.rows+" lengths from your measurements, so its extraction is open in the graph and extraction panel. If you want to improve any reading, reset the two markers or choose the length and press the record button again, and it replaces its old reading.")});
  }
  if(lastRej48){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل لم تدخل جداول هذه الخرطوشة محسوبة، والسبب هو سبب البوابة نفسها: "+gateName48(lastRej48.gate)+". "+gateRemedy48(lastRej48.gate),
      "The last record press did not enter the tables of this cartridge counted, and the reason is the gate's own: "+gateName48(lastRej48.gate)+". "+gateRemedy48(lastRej48.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم خرطوشة الليف "+un+": أقطارها المحسوبة "+sn.naCount+" من 5، وقدراتها المسجلة "+sn.rows+" من 5 أطوال، واستخراجها "+(ex.ok?"مفتوح من قراءاتك":"مقفول حتى يكتمل الجدولان")+". والخراطيش المكتملة الآن: "+sn.doneN+" من 3، ويكفي أي واحد منها لهدف التجربة.",
    "Progress of fibre cartridge "+un+": its counted diameters are "+sn.naCount+" of 5, its recorded powers "+sn.rows+" of 5 lengths, and its extraction is "+(ex.ok?"open from your readings":"locked until both tables are complete")+". And the cartridges complete now: "+sn.doneN+" of 3, and any one of them is enough for the goal of the experiment.")});
  if(sn.naCount>=1||sn.rows>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.naCount+" أقطار محسوبة و"+sn.rows+" قدرات لهذه الخرطوشة في الجدولين: افتح لوحة «الجدول» من شريط الأدوات وراجع أقطارك عند محطات المسافة وقدراتك عند الأطوال وحالة كل صف، وأعد تسجيل أي صف مستبعد بمحاذاته والضغط على زر التسجيل من جديد، أو امسح قراءات الخرطوشة كلها من الجدول وابدأ من جديد.",
      "You have "+sn.naCount+" counted diameters and "+sn.rows+" powers of this cartridge in the two tables: open the Table panel from the tools rail and review your diameters at the distance stations, your powers at the lengths and the status of each row, and re-record any excluded row by aligning it and pressing the record button again, or clear all the readings of the cartridge from the table and start afresh.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قراءات الخرطوشة قيد القياس: ستجد فيها جدول قطر مخروط الخروج ضد مسافة الشاشة وجدول القدرة بطول كل ليف وقدرته، وزرًا لمسح قراءات الخرطوشة كلها والبدء من جديد.",
      "The Table panel in the tools rail gathers the readings of the cartridge in use: there you will find the table of output cone diameter against screen distance and the power table with the length and power of each fibre, and a button to clear all the readings of the cartridge and start afresh.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه الخرطوشة مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأ رسم القطر ضد المسافة وميله وزاوية قبولك وفتحتك العددية مقابل المقبولة، ورسم لوغاريتم القدرة وميله وتوهينك مقابل المقبول ونسبتي الخطأ.",
    "The extraction of this cartridge is open from your readings: open the Graph panel and read the graph of diameter against distance, its slope, your acceptance angle and your numerical aperture against the accepted value, and the log power graph, its slope and your attenuation against the accepted value and the two percentage errors.")
    :G(
    "استخراج هذه الخرطوشة مقفول حتى يكتمل جدولاها: خمسة أقطار محسوبة بمدى مسافة 60 mm على الأقل يعطي ميلها الفتحة العددية، وقدرات أربعة أطوال على الأقل يعطي ميل خط لوغاريتمها التوهين، وكل ذلك يُحسَب من قراءاتك أنت داخل لوحة الرسم والاستخراج عندما يفتح.",
    "The extraction of this cartridge is locked until both its tables are complete: five counted diameters spanning at least 60 mm, whose slope gives the numerical aperture, and the powers of at least four lengths, whose log line slope gives the attenuation, and all of it is computed from your own readings inside the graph and extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذه الخرطوشة مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمدة هي الخرطوشة المركّبة وقت الضغط، فلو أردت اعتماد خرطوشة أخرى ركّبها أولًا.",
    "This cartridge is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the cartridge fitted when you press it, so if you want another cartridge adopted, fit it first.")
    :G(
    "زر الإنهاء يظهر داخل استخراج الخرطوشة حين يكتمل جدولاها، فركّب الخرطوشة المكتملة التي تريد اعتماد نتيجتها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a cartridge when both its tables are complete, so fit the completed cartridge whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId48(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej48)return "reject";
  return "stage";
}
function sig48(sn){
  return [sn.fib,sn.power?1:0,sn.target,sn.naCount,sn.rows,sn.lenSel,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq48].join("|");
}
function scheduleGuide48(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide48(false);});
}
function renderGuide48(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap48();if(!sn)return;
  var sg=sig48(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps48(sn),act=activeId48(sn),actIx=0;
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
  var rb=document.getElementById("fs48OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide48(dir){
  var sn=snap48();if(!sn)return;
  var steps=steps48(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide48(true);
}
function openGuide48(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide48(true);
}
function closeGuide48(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide48(true);
}
function toggleGuide48(){
  if(!gEls)return;
  if(gOpen)closeGuide48("rail");else openGuide48();
}
function openPanel48(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function buildStrip48(centre,shell){
  var strip=document.createElement("div");strip.className="fs48g-strip";strip.id="fs48Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs48g-img";
  var main=document.createElement("div");main.className="fs48g-main";
  var head=document.createElement("div");head.className="fs48g-head";
  var title=document.createElement("b");title.className="fs48g-title";
  var count=document.createElement("span");count.className="fs48g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs48g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs48g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs48g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs48g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs48g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs48g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs48g-btn fs48g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs48g-scrim";
  scrim.addEventListener("click",function(){closeGuide48("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide48(-1);});
  next.addEventListener("click",function(){navGuide48(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide48(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel48();});
  close.addEventListener("click",function(){closeGuide48("button");});
}
function ensureGuide48(){
  var shell=document.querySelector("#expStage .fs48-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs48OrbiBtn");
  if(rb&&!rb.getAttribute("data-g48")){
    rb.setAttribute("data-g48","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide48();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs48-centre");
  if(centre&&!centre.querySelector("#fs48Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip48(centre,shell);
    renderGuide48(true);
  }
  var stEl=document.getElementById("fibState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide48();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: the gate of a refused press is
   predicted from the bench state at the press itself, by the
   bench's own record conditions (the laser off, or an edge
   marker standing on the wrong side of zero for the edge it
   would record), and confirmed by the fitted cartridge's
   recorded edges and powers not changing across the press. A
   press that changed either landed, and clears any earlier
   refusal. The learner's own recorded readings and openly
   drawn state only: no numerical aperture and no attenuation
   of any cartridge is read for display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#fibRec"))return;
  var sn0=snap48();if(!sn0)return;
  var preSig=cartSig48(sn0.cart);
  var predicted=null;
  if(!sn0.finished&&!sn0.power)predicted="laser";
  setTimeout(function(){
    var sn1=snap48();if(!sn1)return;
    var just=null;
    (sn1.cart.naRows||[]).forEach(function(r){if(r.L===sn1.L)just=r;});
    if(just&&!just.counted){
      lastRej48={gate:just.cause||"align",t:Date.now()};rejSeq48++;
    }
    else if(cartSig48(sn1.cart)!==preSig){
      if(lastRej48){lastRej48=null;rejSeq48++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej48={gate:predicted,t:Date.now()};rejSeq48++;
    }
    else if(lastRej48){lastRej48=null;rejSeq48++;}
    scheduleGuide48();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide48();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide48();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide48("escape");
});
try{ensureGuide48();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG48=applyLang;
    applyLang=function(l){
      var r=prevLangG48.apply(this,arguments);
      try{gSig="";ensureGuide48();renderGuide48(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
