
"use strict";
/* =====================================================================
   Exp 83 ONLY (Lab System V2, pilot): Orbi inside the lab.
   The compact Orbi entry in the workspace rail now opens a guidance
   strip instead of jumping straight to the chat panel. The strip
   shows ONE step at a time, and every step text is generated at render
   time from the live state of this bench alone (focState and
   focExtract over session.bench): which element and sample are
   fitted, how many runs are counted for the fitted sample, which
   gates are still unmet, whether the last recorded run of the fitted
   sample was excluded and the gate's own named reason for it,
   whether the counted points are enough to plot, and whether the
   extraction of each adopted sample is done. Nothing here writes to
   the bench: opening, navigating and closing the strip only read
   state, so the bench snapshot is untouched by the strip (the only
   writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden true value, never says how far the
   screen stands from the true image position, and never fills or
   suggests a reading; the one number it repeats about sharpness is
   the percentage the bench's own indicator already displays. The
   free-ask button opens the existing Orbi panel (the same shared
   conversation, whose bench-context answers read this same bench
   through the platform's live harvest), and guidance usage is logged
   on the session like other lab events. Only experiment 83 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess83(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===83&&s.bench&&Array.isArray(s.bench.sL))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess83();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap83(){
  var s=sess83();if(!s)return null;
  var b=s.bench;
  if(typeof focState!=="function"||typeof focExtract!=="function")return null;
  var smp=b.mode==="lens"?b.sL[b.ixL]:b.sM[b.ixM];
  if(!smp)return null;
  var st=focState(b),ex=focExtract(smp.runs,smp.f,b.mode);
  var exL=focExtract(b.sL[b.ixL].runs,b.sL[b.ixL].f,"lens");
  var exM=focExtract(b.sM[b.ixM].runs,b.sM[b.ixM].f,"mirror");
  var lastR=smp.runs.length?smp.runs[smp.runs.length-1]:null;
  var lastRej=null;
  for(var i=smp.runs.length-1;i>=0;i--){if(!smp.runs[i].counted){lastRej=smp.runs[i];break;}}
  return {s:s,b:b,smp:smp,st:st,ex:ex,g:ex.gates,exL:exL,exM:exM,lastR:lastR,lastRej:lastRej,
    finished:!!s.finished,ix:(b.mode==="lens"?b.ixL:b.ixM)};
}
function elName83(mode){return mode==="lens"?G("العدسة المحدبة","the convex lens"):G("المرآة المقعرة","the concave mirror");}
function steps83(sn){
  var b=sn.b,st=sn.st,g=sn.g,ex=sn.ex;
  var el=elName83(b.mode),f=st.f;
  var steps=[];
  steps.push({id:"fit",txt:G(
    "المركّب على المنصة الآن: "+el+"، العينة "+(sn.ix+1)+"، بعدها البؤري مخفي حتى الاستخراج، والعنصر ثابت عند الموضع "+st.ex+" cm على القضيب. كل عينة تحتفظ بقياساتها لو بدّلت ورجعت لها.",
    "Fitted on the bench now: "+el+", sample "+(sn.ix+1)+", its focal length hidden until extraction, and the element fixed at the "+st.ex+" cm position on the rail. Every sample keeps its own runs if you swap and come back.")});
  if(!st.real){
    steps.push({id:"object",txt:G(
      "الجسم واقف الآن داخل البعد البؤري: بعده عن العنصر "+st.u+" cm وهو أصغر من البعد البؤري "+f+" cm، فالأشعة الخارجة من العنصر تتباعد ولا تتجمع في صورة حقيقية على الشاشة في أي موضع لها. اسحب قائم الجسم بيدك على القضيب إلى ما وراء البؤرة أولًا، ثم طارد الحدة بالشاشة.",
      "The object now stands inside the focal length: its distance from the element is "+st.u+" cm, smaller than the focal length "+f+" cm, so the rays leaving the element diverge and never gather into a real image on the screen at any position of it. Drag the object upright by hand along the rail to beyond the focus first, then chase the sharpness with the screen.")});
    steps.push({id:"focus",txt:G(
      "طول ما الجسم داخل البؤرة لن تظهر أي صورة حقيقية على الشاشة مهما حرّكتها: خطوتك هي تحريك الجسم أولًا إلى ما وراء البؤرة، وبعدها تتحرك الشاشة لمطاردة الحدة.",
      "While the object is inside the focus, no real image appears on the screen however you move it: your step is to move the object beyond the focus first, and only then does the screen chase the sharpness.")});
  }else{
    steps.push({id:"object",txt:G(
      "اسحب قائم الجسم بيدك إلى موضع جديد في كل قياس. الاستخراج يحتاج ستة أبعاد مختلفة، أكبرها 1.6 مرة أصغرها على الأقل، وواحدًا لا يتجاوز ضعف البعد البؤري ("+(2*f)+" cm).",
      "Drag the object upright by hand to a new position for every run. The extraction needs six different distances, the largest at least 1.6 times the smallest, and one not exceeding twice the focal length ("+(2*f)+" cm).")});
    steps.push({id:"focus",txt:G(
      "حرّك الشاشة بيدك ببطء ذهابًا وإيابًا حتى يبلغ شريط الحدة أقصاه وتستقر الصورة حادة. لا تسجّل وهي ضبابية: القياس الضبابي يتسجل مستبعدًا وسببه مكتوب بجانبه في الجدول.",
      "Move the screen by hand slowly back and forth until the sharpness bar reaches its highest and the image settles sharp. Do not record while it is blurred: a blurred run is filed in the table as excluded, with its reason written beside it.")});
  }
  var inGate=st.real&&Math.abs(st.dv)<=0.5;
  steps.push({id:"record",txt:inGate?G(
    "الصورة حادة الآن كما يريك شريط الحدة في المشهد ("+st.sharp+"٪). اضغط زر «تسجيل القياس» أسفل المشهد فيُكتب القياس الواقف في جدول هذه العينة محسوبًا.",
    "The image is sharp now, as the sharpness bar in the scene shows you ("+st.sharp+"%). Press the Record the run button below the scene and the standing measurement is written into this sample's table as counted.")
    :G(
    "عندما تستقر الصورة حادة اضغط «تسجيل القياس»: القياس يتحسب فقط لو الصورة حقيقية وحادة، وأي قياس غير حاد أو بجسم داخل البؤرة يتسجل في الجدول مستبعدًا وسبب استبعاده مكتوب بجانبه.",
    "When the image settles sharp, press Record the run: a run counts only when the image is real and sharp, and any run that is blurred or taken with the object inside the focus is filed in the table as excluded, with its exclusion reason written beside it.")});
  if(sn.lastRej){
    if(sn.lastRej.cause==="inside"){
      steps.push({id:"reject",txt:G(
        "آخر قياس سجلته لهذه العينة استُبعد، وسبب الاستبعاد هو سبب البوابة نفسها: الجسم كان داخل البعد البؤري، فالأشعة الخارجة من العنصر متباعدة ولا تتكون صورة حقيقية على الشاشة أصلًا. العلاج إجرائي: اسحب الجسم إلى ما وراء البؤرة، ثم طارد الحدة بالشاشة وسجّل من جديد.",
        "The last run you recorded for this sample was excluded, and the exclusion reason is the gate's own: the object was inside the focal length, so the rays leaving the element diverge and no real image forms on the screen at all. The remedy is procedural: drag the object beyond the focus, then chase the sharpness with the screen and record afresh.")});
    }else{
      steps.push({id:"reject",txt:G(
        "آخر قياس لهذه العينة استُبعد لسبب البوابة نفسه: الصورة لم تكن حادة، فالشاشة لم تقف عند موضع الصورة الحقيقي وما حملته بقعة ضبابية لا صورة. العلاج: طارد الحدة بالشاشة ببطء حتى أقصى الشريط ثم سجّل من جديد.",
        "The last run for this sample was excluded for the gate's own reason: the image was not sharp, so the screen was not at the true image position and carried a blurred patch, not an image. The remedy: chase the sharpness with the screen slowly to the top of the bar, then record afresh.")});
    }
  }
  var prog=G("تقدم هذه العينة: قياسات محسوبة "+g.counted+" من 6، عند "+g.distinct+" أبعاد جسم مختلفة من 6.",
    "Progress of this sample: "+g.counted+" counted runs of 6, at "+g.distinct+" different object distances of 6.");
  if(ex.ok)prog+=G(" وبوابات هذه العينة اكتملت كلها."," And every gate of this sample is now met.");
  else{
    if(g.counted<6)prog+=G(" أكمل القياسات المحسوبة أولًا بسلسلة من المطاردات الحادة."," Complete the counted runs first with a series of sharp chases.");
    if(g.distinct<6)prog+=G(" وغيّر بعد الجسم في كل قياس جديد، فتكرار البعد نفسه لا يضيف نقطة جديدة إلى الخط."," And change the object distance in every new run, because repeating the same distance adds no new point to the line.");
    if(!g.spread)prog+=G(" والانتشار لسه ناقص: أكبر بعد محسوب لازم يوصل 1.6 مرة أصغر بعد محسوب على الأقل، فوسّع مدى أبعادك."," And the spread is still short: the largest counted distance must reach at least 1.6 times the smallest counted one, so widen the range of your distances.");
    if(!g.anchor)prog+=G(" ولسه ناقص قياس قريب: بعد جسم واحد على الأقل لا يتجاوز ضعف البعد البؤري."," And a near run is still missing: at least one object distance not exceeding twice the focal length.");
  }
  steps.push({id:"progress",txt:prog});
  if(ex.pts.length>=2){
    steps.push({id:"plot",txt:G(
      "عندك "+ex.pts.length+" نقاط محسوبة، وهي كافية لرسم الخط: افتح لوحة «الرسم» من شريط الأدوات وشاهد مقلوب بعد الصورة ضد مقلوب بعد الجسم وخط التوفيق يتبنيان من قراءاتك أنت.",
      "You have "+ex.pts.length+" counted points, enough to plot the line: open the Graph panel from the tools rail and watch the reciprocal of the image distance against the reciprocal of the object distance, and the fit line, being built from your own readings.")});
  }else{
    steps.push({id:"plot",txt:G(
      "الرسم يبدأ من نقطتين محسوبتين على الأقل عند بعدين مختلفين: سجّل قياسين محسوبين أولًا، ثم افتح لوحة «الرسم» من شريط الأدوات.",
      "The graph starts from at least two counted points at two different distances: record two counted runs first, then open the Graph panel from the tools rail.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه العينة اكتمل من قراءاتك: افتح لوحة «الرسم» واقرأ خطوات الاستخراج والبعد البؤري الذي أنتجته قياساتك، وقارنه بالبعد الاسمي بنفسك.",
    "The extraction of this sample is complete from your readings: open the Graph panel and read the extraction steps and the focal length your measurements produced, and compare it with the nominal value yourself.")
    :G(
    "الاستخراج مقفول لهذه العينة حتى تكتمل بواباتها، وعندما يفتح يُحسب من قراءاتك أنت خطوة بخطوة داخل لوحة الرسم والاستخراج، لا من قيمة جاهزة.",
    "The extraction is locked for this sample until its gates are met, and when it opens it is computed from your own readings, step by step, inside the graph and extraction panel, not from a ready value.")});
  var otherOk=b.mode==="lens"?sn.exM.ok:sn.exL.ok;
  var otherEl=elName83(b.mode==="lens"?"mirror":"lens");
  if(ex.ok&&otherOk){
    steps.push({id:"other",txt:G("العينتان المعتمدتان عند الإنهاء اكتملتا: عينة من العدسة وعينة من المرآة.",
      "The two samples adopted at the finish are both complete: one of the lens and one of the mirror.")});
  }else if(ex.ok){
    steps.push({id:"other",txt:G(
      "العينة المعتمدة من هذا العنصر اكتملت. بدّل العنصر من لوحة التبديل أعلى يمين المشهد وكرر الخطوات نفسها مع عينته المركبة، لأن الإنهاء يعتمد عينة مكتملة من العدسة وعينة مكتملة من المرآة، وهما العينتان المركبتان وقت الضغط على زر الإنهاء.",
      "The adopted sample of this element is complete. Swap the element from the swap panel at the top right of the scene and repeat the same steps with its fitted sample, because the finish adopts one complete sample of the lens and one complete sample of the mirror: the two fitted at the moment you press the finish button.")});
  }else{
    steps.push({id:"other",txt:G(
      "هدف الإنهاء: عينة مكتملة من العدسة المحدبة وعينة مكتملة من المرآة المقعرة، وهما العينتان المركبتان وقت الإنهاء. حالة العينة المركبة من "+otherEl+" الآن: "+(otherOk?"مكتملة":"غير مكتملة بعد")+".",
      "The finish goal: one complete sample of the convex lens and one complete sample of the concave mirror, namely the two fitted at the finish. The state of the fitted sample of "+otherEl+" right now: "+(otherOk?"complete":"not complete yet")+".")});
  }
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :(sn.exL.ok&&sn.exM.ok)?G(
    "العينتان المعتمدتان اكتملتا: افتح لوحة «الرسم» واضغط زر الإنهاء هناك لحفظ نتيجتك.",
    "The two adopted samples are complete: open the Graph panel and press the finish button there to save your result.")
    :G(
    "زر الإنهاء يفتح عندما تكتمل العينة المركبة من العدسة والعينة المركبة من المرآة معًا، ويظهر داخل لوحة الرسم والاستخراج.",
    "The finish button unlocks when the fitted lens sample and the fitted mirror sample are both complete, and it appears inside the graph and extraction panel.")});
  return steps;
}
function activeId83(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return (sn.exL.ok&&sn.exM.ok)?"finish":"other";
  if(!sn.st.real)return "object";
  if(sn.g.counted>=6)return "progress";
  if(sn.lastR&&!sn.lastR.counted)return "reject";
  if(Math.abs(sn.st.dv)<=0.5)return "record";
  return "focus";
}
function sig83(sn){
  return [sn.b.mode,sn.ix,sn.g.counted,sn.g.distinct,sn.g.spread?1:0,sn.g.anchor?1:0,
    sn.ex.ok?1:0,sn.exL.ok?1:0,sn.exM.ok?1:0,sn.finished?1:0,sn.st.real?1:0,
    (sn.st.real&&Math.abs(sn.st.dv)<=0.5)?1:0,sn.smp.runs.length,
    sn.lastR?(sn.lastR.counted?1:0):-1,sn.ex.pts.length>=2?1:0].join("|");
}
function scheduleGuide83(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide83(false);});
}
function renderGuide83(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap83();if(!sn)return;
  var sg=sig83(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps83(sn),act=activeId83(sn),actIx=0;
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
  var rb=document.getElementById("fs83OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide83(dir){
  var sn=snap83();if(!sn)return;
  var steps=steps83(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide83(true);
}
function openGuide83(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide83(true);
}
function closeGuide83(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide83(true);
}
function toggleGuide83(){
  if(!gEls)return;
  if(gOpen)closeGuide83("rail");else openGuide83();
}
function openPanel83(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:992,button:0}));}catch(e){}
  });
}
function buildStrip83(centre,shell){
  var strip=document.createElement("div");strip.className="fs83g-strip";strip.id="fs83Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs83g-img";
  var main=document.createElement("div");main.className="fs83g-main";
  var head=document.createElement("div");head.className="fs83g-head";
  var title=document.createElement("b");title.className="fs83g-title";
  var count=document.createElement("span");count.className="fs83g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs83g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs83g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs83g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs83g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs83g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs83g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs83g-btn fs83g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs83g-scrim";
  scrim.addEventListener("click",function(){closeGuide83("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide83(-1);});
  next.addEventListener("click",function(){navGuide83(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide83(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel83();});
  close.addEventListener("click",function(){closeGuide83("button");});
}
function ensureGuide83(){
  var shell=document.querySelector("#expStage .fs83-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs83OrbiBtn");
  if(rb&&!rb.getAttribute("data-g83")){
    rb.setAttribute("data-g83","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide83();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs83-centre");
  if(centre&&!centre.querySelector("#fs83Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip83(centre,shell);
    renderGuide83(true);
  }
  var stEl=document.getElementById("focState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide83();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide83();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide83();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide83("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#focRec"))scheduleGuide83();
});
try{ensureGuide83();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG83=applyLang;
    applyLang=function(l){
      var r=prevLangG83.apply(this,arguments);
      try{gSig="";ensureGuide83();renderGuide83(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
