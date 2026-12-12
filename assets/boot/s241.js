
"use strict";
/* =====================================================================
   Exp 47 ONLY (Lab System V2, twelfth conversion): Orbi inside the
   lab. The compact Orbi entry in the workspace rail now opens a
   guidance strip instead of jumping straight to the chat panel. The
   strip shows ONE step at a time, and every step text is generated
   at render time from the live state of this bench alone (the
   bench's own pure helpers over session.bench): which laser unit
   is fitted, the laser switch state, the screen's standing
   distance, the standing marker and mirror positions and the
   fringe visibility the bench itself displays, how many of the six
   readings of the fitted unit are recorded and which are still
   missing, and the gate name of the last record press the bench
   refused (tracked by comparing the bench state before and after
   the press, never by reading a hidden value). Nothing here writes
   to the bench: opening, navigating and closing the strip only read
   state, so the bench snapshot is untouched by the strip (the only
   writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden value (the divergence, starting
   diameter or coherence travel of any unit), never says how far
   the standing mirror position is from the washout point, and never
   fills or suggests a reading; the only values it repeats are the
   ones the bench itself states openly (the fitted unit's tray
   letter, the distance stations from 0.50 to 3.50 m, the stated
   best-visibility position, the switch state, the standing marker
   and mirror positions and the displayed fringe visibility, and the
   learner's own recorded readings and counts). The free-ask button
   opens the existing Orbi panel (the same shared conversation,
   whose bench-context answers read this same bench through the
   platform's live harvest), and guidance usage is logged on the
   session like other lab events. Only experiment 47 is affected;
   every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej47=null,rejSeq47=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess47(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===47&&s.bench&&Array.isArray(s.bench.units))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess47();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function unitSig47(u){
  return (u.rows||[]).map(function(r){return r.L+":"+r.D+(r.counted?"":"x");}).join(",")
    +"|"+(u.vrows||[]).map(function(r){return r.travel+":"+r.V+(r.counted?"":"x");}).join(",");
}
function snap47(){
  var s=sess47();if(!s)return null;
  var b=s.bench;
  if(typeof lz2Extract!=="function"||typeof michV!=="function")return null;
  var u=b.units[b.ix||0],ex=lz2Extract(b,u);
  return {s:s,b:b,u:u,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    power:!!b.power,target:b.target||"E",
    L:u.L,mkL:u.mkL,mkR:u.mkR,mx:u.mx,x0:u.x0,
    V:michV(u,u.mx),cnt:ex.total,dCount:ex.dCount,vCount:ex.vCount,
    doneN:b.units.filter(function(uu){return lz2Extract(b,uu).ok;}).length};
}
function gateName47(k){
  if(k==="power")return G("بوابة الليزر المطفأ (الليزر مطفأ: لا بقعة على الشاشة ولا أهداب في النافذة، فلا قراءة تُسجَّل)","the laser-off gate (the laser is off: there is no spot on the screen and no fringes in the window, so no reading is recorded)");
  if(k==="align")return G("بوابة محاذاة العلامتين (علامة واقفة خارج حافة البقعة، فالقطر المقاس ليس قطر البقعة ومستبعد من ميل الانحراف)","the marker alignment gate (a marker stands off the edge of the spot, so the measured diameter is not the diameter of the spot and is excluded from the divergence slope)");
  if(k==="crossed")return G("بوابة تقاطع العلامتين (العلامة اليمنى ليست يمين اليسرى، فلا قطر يُقاس)","the crossed markers gate (the right marker does not stand to the right of the left one, so no diameter is measured)");
  if(k==="washout")return G("بوابة الانغسال التام (رؤية الأهداب صفر هنا، وهي لا تحمل معلومة عن ميل خط الرؤية ومستبعدة من الاستخراج)","the complete washout gate (the fringe visibility is zero here, and it carries no information about the slope of the visibility line and is excluded from the extraction)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy47(k){
  if(k==="power")return G("العلاج إجرائي: شغّل الليزر بضغط جسمه في مشهد المرحلة الأولى، وانتبه للمبته، ثم أكمل القياس وسجّل.","The remedy is procedural: switch the laser on by tapping its body in the stage 1 scene, mind its lamp, then continue measuring and record.");
  if(k==="align")return G("العلاج إجرائي: اسحب كل علامة حتى يجلس خطها على حافة البقعة حيث يخبو التوهج تمامًا، اليسرى على الحافة اليسرى واليمنى على اليمنى، ثم سجّل من جديد فيحل القطر المحسوب محل المستبعد.","The remedy is procedural: drag each marker until its line sits on the edge of the spot, where the glow fades out completely, the left marker on the left edge and the right marker on the right edge, then record again and the counted diameter replaces the excluded one.");
  if(k==="crossed")return G("العلاج إجرائي: أعد العلامة اليسرى إلى يسار مركز البقعة واليمنى إلى يمينه، كل واحدة على حافتها، ثم سجّل.","The remedy is procedural: put the left marker back to the left of the spot centre and the right marker to its right, each on its own edge, then record.");
  if(k==="washout")return G("العلاج إجرائي: ارجع بالمرآة إلى انتقالات أصغر وسجّل الرؤية وهي تهبط من أفضل رؤية إلى النصف أو أقل، فخط الرؤية يحتاج نقاطًا حية لا نقطة صفر.","The remedy is procedural: move the mirror back to smaller travels and record the visibility as it falls from best visibility to half or less, for the visibility line needs living points, not a zero point.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps47(sn){
  var ex=sn.ex;
  var steps=[];
  var un=["A","B","C"][sn.ix];
  steps.push({id:"overview",txt:G(
    "الوحدة قيد القياس الآن هي وحدة الليزر "+un+" من 3، وانحرافها وطول تماسكها مخفيان لا يُعلنان حتى استخراجها، ولكل وحدة جدولاها ورسماها واستخراجها المحفوظة وحدها. محطات مسافة الشاشة سبع من 0.50 إلى 3.50 m، وموضع أفضل رؤية للأهداب معلن في شريط الميكرومتر. هدف التجربة يتحقق بإكمال أي وحدة واحدة: ستة أقطار محسوبة وست رؤى محسوبة بها، والوحدة المعتمدة عند الإنهاء هي قيد القياس وقت الضغط على زر الإنهاء.",
    "The unit in use now is laser unit "+un+" of 3, its divergence and coherence length hidden and not stated until its extraction, and every unit keeps its own preserved tables, graphs and extraction. The screen distance stations are seven, from 0.50 to 3.50 m, and the position of best fringe visibility is stated in the micrometer strip. The goal of the experiment is satisfied by completing any one unit: six counted diameters and six counted visibilities recorded with it, and the unit adopted at the finish is the one in use when you press the finish button.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: بيانات وحدة الليزر "+un+" كما تركتها، وقراءاتها المحسوبة "+sn.cnt+" من 12. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the data of laser unit "+un+" is as you left it, its counted readings "+sn.cnt+" of 12. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(!sn.power){
    steps.push({id:"stage",txt:G(
      "خطوة التشغيل: الليزر مطفأ الآن، فلا بقعة على الشاشة ولا أهداب في نافذة مايكلسون والتسجيل مستحيل في هذه الحالة. اضغط جسم الليزر في مشهد المرحلة الأولى حتى يعمل وانتبه للمبته، ثم ابدأ القياس.",
      "The switching-on step: the laser is off now, so there is no spot on the screen and no fringes in the Michelson window, and recording is impossible in this state. Tap the body of the laser in the stage 1 scene until it is on, mind its lamp, then start measuring.")});
  }else if(!ex.stage1Done){
    steps.push({id:"stage",txt:G(
      "خطوة المرحلة الأولى (انحراف الشعاع): الليزر يعمل، والشاشة واقفة الآن عند L = "+sn.L.toFixed(2)+" m، وعلامتا القياس عند "+sn.mkL.toFixed(1)+" و"+sn.mkR.toFixed(1)+" mm. اسحب الشاشة على السكة إلى محطة المسافة التي تعمل عليها، واسحب كل علامة في منظر الشاشة الأمامي حتى يجلس خطها على حافة البقعة حيث يخبو التوهج تمامًا، ثم اضغط زر تسجيل القطر. أقطار هذه الوحدة المحسوبة الآن "+sn.dCount+" من 6 بمدى مسافة "+ex.spanL.toFixed(1)+" m، والمطلوب ستة على الأقل بمدى مترين على الأقل، فميل خط القطر ضد المسافة هو الانحراف.",
      "The stage 1 step (beam divergence): the laser is on, the screen stands now at L = "+sn.L.toFixed(2)+" m, and the two measuring markers stand at "+sn.mkL.toFixed(1)+" and "+sn.mkR.toFixed(1)+" mm. Drag the screen along the rail to the distance station you are working at, and drag each marker in the front view of the screen until its line sits on the edge of the spot, where the glow fades out completely, then press the record diameter button. The counted diameters of this unit now number "+sn.dCount+" of 6 spanning "+ex.spanL.toFixed(1)+" m, and at least six spanning at least two metres are needed, for the slope of the line of diameter against distance is the divergence.")});
  }else if(!ex.stage2Done){
    steps.push({id:"stage",txt:G(
      "خطوة المرحلة الثانية (طول التماسك): جدول الأقطار مكتمل، ومرآة مايكلسون واقفة الآن عند x = "+sn.mx.toFixed(2)+" mm، انتقالها "+(sn.mx-sn.x0).toFixed(2)+" mm من أفضل رؤية x0 = "+sn.x0.toFixed(2)+" mm، ورؤية الأهداب المعروضة "+Math.round(sn.V*100)+"%. اختر مرحلة رؤية الأهداب من القائمة الجانبية وسجّل الرؤية عند انتقالات متزايدة وهي تهبط، باسحب عربة المرآة أو شريط الميكرومتر المكبّر. رؤى هذه الوحدة المحسوبة الآن "+sn.vCount+" من 6 بمدى انتقال "+ex.spanV.toFixed(2)+" mm، والمطلوب ست على الأقل بمدى 2.5 mm على الأقل حتى تهبط الرؤية إلى النصف أو أقل، فتقاطع خط الرؤية مع محور الانتقال هو انتقال الانغسال وطول التماسك ضعفه.",
      "The stage 2 step (coherence length): the diameter table is complete, and the Michelson mirror stands now at x = "+sn.mx.toFixed(2)+" mm, its travel "+(sn.mx-sn.x0).toFixed(2)+" mm from best visibility x0 = "+sn.x0.toFixed(2)+" mm, with a displayed fringe visibility of "+Math.round(sn.V*100)+"%. Choose the fringe visibility stage in the side menu and record the visibility at increasing travels as it falls, dragging the mirror carriage or the magnified micrometer strip. The counted visibilities of this unit now number "+sn.vCount+" of 6 spanning "+ex.spanV.toFixed(2)+" mm of travel, and at least six spanning at least 2.5 mm are needed, until the visibility falls to half or less, for where the visibility line meets the travel axis is the washout travel and the coherence length is twice it.")});
  }else{
    steps.push({id:"stage",txt:G(
      "بيانات هذه الوحدة مكتملة: جدولاها محسوبان من قياساتك، فاستخراجها مفتوح في لوحة الرسم والاستخراج. ولو أردت إعادة تسجيل أي قراءة، أعد ضبط العلامتين أو المرآة واختر مرحلتها واضغط زر التسجيل من جديد فيحل محل قراءتها القديمة.",
      "The data of this unit is complete: its two tables are counted from your measurements, so its extraction is open in the graph and extraction panel. If you want to re-record any reading, reset the two markers or the mirror, choose its stage and press the record button again, and it replaces its old reading.")});
  }
  if(lastRej47){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل لم تدخل جداول هذه الوحدة محسوبة، والسبب هو سبب البوابة نفسها: "+gateName47(lastRej47.gate)+". "+gateRemedy47(lastRej47.gate),
      "The last record press did not enter the tables of this unit counted, and the reason is the gate's own: "+gateName47(lastRej47.gate)+". "+gateRemedy47(lastRej47.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم وحدة الليزر "+un+": أقطارها المحسوبة "+sn.dCount+" من 6، ورؤاها المحسوبة "+sn.vCount+" من 6، واستخراجها "+(ex.ok?"مفتوح من قراءاتك":"مقفول حتى يكتمل الجدولان")+". والوحدات المكتملة الآن: "+sn.doneN+" من 3، ويكفي أي واحدة منها لهدف التجربة.",
    "Progress of laser unit "+un+": its counted diameters are "+sn.dCount+" of 6, its counted visibilities "+sn.vCount+" of 6, and its extraction is "+(ex.ok?"open from your readings":"locked until both tables are complete")+". And the units complete now: "+sn.doneN+" of 3, and any one of them is enough for the goal of the experiment.")});
  if(sn.cnt>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.cnt+" من القراءات المحسوبة لهذه الوحدة في الجدولين: افتح لوحة «الجدول» من شريط الأدوات وراجع أقطارك عند محطات المسافة ورؤاك عند انتقالات المرآة وحالة كل صف، وأعد تسجيل أي صف مستبعد بمحاذاته والضغط على زر التسجيل من جديد، أو امسح قراءات الوحدة كلها من الجدول وابدأ من جديد.",
      "You have "+sn.cnt+" counted readings of this unit in the two tables: open the Table panel from the tools rail and review your diameters at the distance stations, your visibilities at the mirror travels and the status of each row, and re-record any excluded row by aligning it and pressing the record button again, or clear all the readings of the unit from the table and start afresh.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قراءات الوحدة قيد القياس: ستجد فيها جدول قطر البقعة ضد مسافة الشاشة وجدول رؤية الأهداب ضد انتقال المرآة، وزرًا لمسح قراءات الوحدة كلها والبدء من جديد.",
      "The Table panel in the tools rail gathers the readings of the unit in use: there you will find the table of spot diameter against screen distance and the table of fringe visibility against mirror travel, and a button to clear all the readings of the unit and start afresh.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه الوحدة مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأ رسم القطر ضد المسافة وميله انحرافك مقابل المقبول، ورسم الرؤية ضد الانتقال وتقاطعه وطول تماسكك ضعفه مقابل المقبول ونسبتي الخطأ.",
    "The extraction of this unit is open from your readings: open the Graph panel and read the graph of diameter against distance, its slope your divergence against the accepted value, and the graph of visibility against travel, its intercept and your coherence length, twice it, against the accepted value and the two percentage errors.")
    :G(
    "استخراج هذه الوحدة مقفول حتى يكتمل جدولاها: ستة أقطار محسوبة بمدى مسافة مترين على الأقل يعطي ميلها الانحراف، وست رؤى محسوبة بمدى انتقال 2.5 mm على الأقل تهبط فيها الرؤية إلى النصف أو أقل يعطي تقاطع خطها طول التماسك، وكل ذلك يُحسَب من قراءاتك أنت داخل لوحة الرسم والاستخراج عندما يفتح.",
    "The extraction of this unit is locked until both its tables are complete: six counted diameters spanning at least two metres, whose slope gives the divergence, and six counted visibilities spanning at least 2.5 mm of travel in which the visibility falls to half or less, whose line intercept gives the coherence length, and all of it is computed from your own readings inside the graph and extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذه الوحدة مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو الوحدة المركّبة وقت الضغط، فلو أردت اعتماد وحدة أخرى ركّبها أولًا.",
    "This unit is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the unit fitted when you press it, so if you want another unit adopted, fit it first.")
    :G(
    "زر الإنهاء يظهر داخل استخراج الوحدة حين يكتمل جدولاها، فركّب الوحدة المكتملة التي تريد اعتماد نتيجتها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a unit when both its tables are complete, so fit the completed unit whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId47(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej47)return "reject";
  return "stage";
}
function sig47(sn){
  return [sn.ix,sn.power?1:0,sn.target,sn.cnt,sn.dCount,sn.vCount,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq47].join("|");
}
function scheduleGuide47(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide47(false);});
}
function renderGuide47(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap47();if(!sn)return;
  var sg=sig47(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps47(sn),act=activeId47(sn),actIx=0;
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
  var rb=document.getElementById("fs47OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide47(dir){
  var sn=snap47();if(!sn)return;
  var steps=steps47(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide47(true);
}
function openGuide47(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide47(true);
}
function closeGuide47(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide47(true);
}
function toggleGuide47(){
  if(!gEls)return;
  if(gOpen)closeGuide47("rail");else openGuide47();
}
function openPanel47(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:949,button:0}));}catch(e){}
  });
}
function buildStrip47(centre,shell){
  var strip=document.createElement("div");strip.className="fs47g-strip";strip.id="fs47Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs47g-img";
  var main=document.createElement("div");main.className="fs47g-main";
  var head=document.createElement("div");head.className="fs47g-head";
  var title=document.createElement("b");title.className="fs47g-title";
  var count=document.createElement("span");count.className="fs47g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs47g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs47g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs47g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs47g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs47g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs47g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs47g-btn fs47g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs47g-scrim";
  scrim.addEventListener("click",function(){closeGuide47("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide47(-1);});
  next.addEventListener("click",function(){navGuide47(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide47(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel47();});
  close.addEventListener("click",function(){closeGuide47("button");});
}
function ensureGuide47(){
  var shell=document.querySelector("#expStage .fs47-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs47OrbiBtn");
  if(rb&&!rb.getAttribute("data-g47")){
    rb.setAttribute("data-g47","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide47();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs47-centre");
  if(centre&&!centre.querySelector("#fs47Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip47(centre,shell);
    renderGuide47(true);
  }
  var stEl=document.getElementById("lzState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide47();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted unit's recorded
   readings before and after a press of the bench's own record
   button. A press that changed the recorded readings landed; a
   press that changed nothing while the session is unfinished was
   refused before recording, and the gate is named from the bench
   state at the press itself (the laser off, the marker on the
   wrong side of zero for the chosen edge, the fringe visibility
   below half for the clarity target, or the fringes still visible
   for the washout target). A press that re-records the standing
   value over the identical stored value changes nothing and is a
   landed re-record, not a refusal, so it clears any old rejection.
   Switch booleans and the learner's own recorded readings only: no
   divergence, starting diameter or coherence travel is read for
   display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#lzRec"))return;
  var sn0=snap47();if(!sn0)return;
  var preSig=unitSig47(sn0.u),prePower=sn0.power,preTarget=sn0.target;
  setTimeout(function(){
    var sn1=snap47();if(!sn1)return;
    if(unitSig47(sn1.u)!==preSig){
      var rows47=preTarget==="V"?(sn1.u.vrows||[]):(sn1.u.rows||[]);
      var last47=rows47[rows47.length-1];
      /* the row just written is the one at the standing station/travel */
      var just47=preTarget==="V"
        ?rows47.filter(function(r){return Math.abs(r.travel-(sn1.mx-sn1.x0))<0.011;})[0]
        :rows47.filter(function(r){return r.L===sn1.L;})[0];
      var row47=just47||last47;
      if(row47&&!row47.counted){lastRej47={gate:row47.cause||"align",t:Date.now()};rejSeq47++;}
      else if(lastRej47){lastRej47=null;rejSeq47++;}
    }
    else if(!sn1.finished){
      if(!prePower){lastRej47={gate:"power",t:Date.now()};rejSeq47++;}
      else if(lastRej47){lastRej47=null;rejSeq47++;}
    }
    else if(lastRej47){lastRej47=null;rejSeq47++;}
    scheduleGuide47();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide47();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide47();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide47("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#lzRec"))scheduleGuide47();
});
try{ensureGuide47();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG47=applyLang;
    applyLang=function(l){
      var r=prevLangG47.apply(this,arguments);
      try{gSig="";ensureGuide47();renderGuide47(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
