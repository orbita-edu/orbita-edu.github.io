
"use strict";
/* =====================================================================
   Exp 70 ONLY (Lab System V2, twentieth conversion): Orbi inside
   the lab. The compact Orbi entry in the workspace rail now opens
   a guidance strip instead of jumping straight to the chat
   panel. The strip shows ONE step at a time, and every step text
   is generated at render time from the live state of this bench
   alone: the current pair and configuration, the required
   configuration the bench's own set order imposes, whether the
   pointer stands settled, whether the zero of the current set is
   recorded, the learner's own recorded rows and their spread
   over the three sets and the three pairs, whether the
   extraction is open, and the gate name of the last record press
   the bench refused (predicted from the bench state at the press
   itself, by the bench's own gate conditions, and confirmed for
   the record press by the recorded rows not changing). Nothing
   here writes to the bench: opening, navigating and closing the
   strip only read state, so the bench snapshot is untouched by
   the strip (the only writes are the guidance usage events
   appended to session.guideLog, beside the bench state, never
   inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: the true constants
   of the three pairs are the unknowns of this experiment until
   the bench's own extraction reveals them, so the strip never
   names them and never says how close a result is to them; the
   only values it repeats are the ones the bench itself states
   openly (the current configuration and load, the standing
   pointer position the magnifier shows, the stated load sets,
   and the learner's own recorded rows and counts). The free-ask
   button opens the existing Orbi panel (the same shared
   conversation, whose bench-context answers read this same
   bench through the platform's live harvest), and guidance
   usage is logged on the session like other lab events. Only
   experiment 70 is affected; every other bench keeps its
   existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej70=null,rejSeq70=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess70(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===70&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess70();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf70(s){
  try{
    if(window.ORB_LAB_70&&typeof window.ORB_LAB_70.extract==="function")return window.ORB_LAB_70.extract(s.rows);
  }catch(e){}
  return {ok:false,pairsCompleted:0};
}
function rowsOf70(s,pi,cfg){return (s.rows||[]).filter(function(r){return r.pair===pi&&r.cfg===cfg;});}
function setDone70(s,pi,cfg){
  var rows=rowsOf70(s,pi,cfg);
  return hkLoads(cfg).every(function(m){return rows.some(function(r){return r.m===m;});});
}
function reqCfg70(s,pi){
  if(!setDone70(s,pi,"s1"))return "s1";
  if(!setDone70(s,pi,"s2"))return "s2";
  if(!setDone70(s,pi,"ser"))return "ser";
  return null;
}
function rowsSig70(s){
  return (s.rows||[]).map(function(r){return r.pair+","+r.cfg+","+r.m+","+r.pos;}).join(";");
}
function snap70(){
  var s=sess70();if(!s||!s.bench.pairs)return null;
  var b=s.bench,p=b.pairs[b.cur],ex=exOf70(s);
  var settled=true;try{settled=hkSettled(p);}catch(e){}
  var curRows=rowsOf70(s,b.cur,p.cfg);
  return {s:s,b:b,p:p,rows:s.rows,ex:ex,
    finished:!!s.finished,cur:b.cur,cfg:p.cfg,load:p.load,settled:settled,
    req:reqCfg70(s,b.cur),zero:curRows.some(function(r){return r.m===0;}),
    dup:curRows.some(function(r){return r.m===p.load;}),curRows:curRows.length,
    setsDone:["s1","s2","ser"].filter(function(c){return setDone70(s,b.cur,c);}).length};
}
function gateName70(k){
  if(k==="cfg")return G("بوابة ترتيب التشكيلات (التسجيل يعمل فقط في التشكيلة المطلوبة الآن لهذا الزوج: مجموعات الزوج تُقاس بترتيبها، الأول وحده ثم الثاني وحده ثم التوالي، لأن تنبؤ التوالي يُبنى على ثابتَيك المستخرجين)","the configuration order gate (recording acts only in the configuration required now for this pair: the sets of a pair are measured in their order, the first spring alone, then the second alone, then the series, because the series prediction is built on your two extracted constants)");
  if(k==="settle")return G("بوابة الاستقرار (الختم مرفوض والمؤشر يهتز: الموضع أثناء الاهتزاز موضع عابر لا موضع اتزان، وصف واحد مختوم أثناء الحركة يفسد ميل خطه كله)","the settling gate (stamping is refused while the pointer oscillates: a position during the oscillation is a passing position, not an equilibrium one, and one row stamped in motion corrupts the slope of its whole line)");
  if(k==="zero")return G("بوابة قراءة الصفر (لا صف حمل قبل صفر تشكيلته: الاستطالة فرق بين قراءتين، وبلا صفر مسجل من قراءاتك لا معنى لأي صف في المجموعة)","the zero reading gate (no load row before the zero of its configuration: the extension is a difference between two readings, and without a zero recorded from your readings no row of the set has meaning)");
  if(k==="dup")return G("بوابة تكرار الحمل (هذا الحمل مسجل في هذه التشكيلة من قبل: الصف الواحد لكل حمل، وإعادة القياس تكون بحذف الصف من الجدول أولًا)","the repeated load gate (this load is already recorded in this configuration: one row per load, and remeasuring starts by deleting the row from the table)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy70(k){
  if(k==="cfg")return G("العلاج إجرائي: بدّل إلى التشكيلة المطلوبة من رقائق التشكيلات أو بلمس الزنبرك الثاني في المشهد حين تنفتح بوابته، ثم اختم.","The remedy is procedural: switch to the required configuration from the configuration chips or by tapping the second spring in the scene when its gate opens, then stamp.");
  if(k==="settle")return G("العلاج إجرائي: انتظر حتى يقف المؤشر تمامًا على موضعه، واقرأه من التكبير، ثم اختم.","The remedy is procedural: wait until the pointer stops completely at its position, read it from the magnifier, then stamp.");
  if(k==="zero")return G("العلاج إجرائي: ارفع الكتل كلها بلمس العلّاقة، واقرأ موضع الصفر واختمه، ثم علّق أحمالك من جديد.","The remedy is procedural: lift all the masses off by tapping the hanger, read the zero position and stamp it, then hang your loads afresh.");
  if(k==="dup")return G("العلاج إجرائي: غيّر الحمل بلمس الصينية أو العلّاقة لقياس صف آخر، أو احذف صف هذا الحمل من الجدول إن أردت إعادة قياسه.","The remedy is procedural: change the load by tapping the tray or the hanger to measure another row, or delete this load's row from the table if you want to remeasure it.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps70(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "هذه منصة قانون هوك: ثلاثة أزواج من الزنبركات الحلزونية بثوابت مخفية. لكل زوج ثلاث مجموعات بترتيب ثابت: الزنبرك الأول وحده (الصفر وخمسة أحمال حتى 500 g)، ثم الزنبرك الثاني الأقسى وحده (الصفر وخمسة أحمال حتى 500 g)، ثم الزنبركان على التوالي (الصفر وأربعة أحمال حتى 400 g). كل صف يُختم من موضع المؤشر الواقف مستقرًا على المسطرة الملليمترية كما يقرأ من نافذة التكبير، والاستطالة تُحسب من قراءة صفرك أنت، وثابت كل تشكيلة هو مقلوب ميل خط استطالتها مقابل القوة.",
    "This is the Hooke's law bench: three pairs of helical springs with hidden constants. Each pair has three sets in a fixed order: the first spring alone (the zero and five loads up to 500 g), then the stiffer second spring alone (the zero and five loads up to 500 g), then the two springs in series (the zero and four loads up to 400 g). Every row is stamped from the pointer position standing settled on the millimetre ruler, as read from the magnified window; the extension is computed from your own zero reading, and the constant of each configuration is the reciprocal of the slope of its extension against force line.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: صفوفك "+sn.rows.length+" كما تركتها، وأزواجك المكتملة "+ex.pairsCompleted+" من ثلاثة. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your rows are "+sn.rows.length+", as you left them, and your completed pairs are "+ex.pairsCompleted+" of three. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.req&&sn.cfg!==sn.req){
    steps.push({id:"stage",txt:G(
      "خطوة تبديل التشكيلة: التشكيلة المطلوبة الآن للزوج "+(sn.cur+1)+" هي "+hkCfgName(sn.req)+"، وعلى الحامل الآن "+hkCfgName(sn.cfg)+". مجموعات الزوج تُقاس بترتيبها لأن تنبؤ التوالي يُبنى على ثابتَيك معًا: بدّل من رقائق التشكيلات بالأعلى أو بلمس الزنبرك الثاني في المشهد حين تنفتح بوابته.",
      "The configuration switch step: the configuration required now for pair "+(sn.cur+1)+" is "+hkCfgName(sn.req)+", and the stand currently carries "+hkCfgName(sn.cfg)+". The sets of a pair are measured in their order because the series prediction is built on your two constants together: switch from the configuration chips above or by tapping the second spring in the scene when its gate opens.")});
  }else if(!sn.settled){
    steps.push({id:"stage",txt:G(
      "خطوة الانتظار: غيّرت الحمل والمؤشر يهتز حول موضعه الجديد في تشكيلة "+hkCfgName(sn.cfg)+". لا تختم الآن: الموضع أثناء الاهتزاز موضع عابر. انتظر الاستقرار الكامل، وستلاحظ أن المنصة نفسها تفتح زر الختم حين يقف المؤشر.",
      "The waiting step: you changed the load and the pointer is oscillating about its new position in the configuration "+hkCfgName(sn.cfg)+". Do not stamp now: a position during the oscillation is a passing one. Wait for complete settling, and note that the bench itself opens the stamp button when the pointer stops.")});
  }else if(sn.load>0&&!sn.zero){
    steps.push({id:"stage",txt:G(
      "خطوة الصفر أولًا: علّقت حملًا في تشكيلة "+hkCfgName(sn.cfg)+" قبل تسجيل قراءة صفرها، وبلا صفر لا استطالة لأي صف. ارفع الكتل كلها بلمس العلّاقة، واقرأ موضع المؤشر بلا حمل من التكبير واختمه، ثم علّق أحمالك من جديد.",
      "The zero first step: you hung a load in the configuration "+hkCfgName(sn.cfg)+" before recording its zero reading, and without a zero no row has an extension. Lift all the masses off by tapping the hanger, read the pointer position with no load from the magnifier and stamp it, then hang your loads afresh.")});
  }else if(sn.dup){
    steps.push({id:"stage",txt:G(
      "خطوة تغيير الحمل: حمل "+sn.load+" g مسجل في تشكيلة "+hkCfgName(sn.cfg)+" من قبل، وصف واحد يكفي لكل حمل. المس صينية الكتل لتعليق كتلة أخرى، أو العلّاقة لرفع العليا، أو احذف صف هذا الحمل من الجدول إن أردت إعادة قياسه.",
      "The load change step: the load of "+sn.load+" g is already recorded in the configuration "+hkCfgName(sn.cfg)+", and one row per load is enough. Tap the mass tray to hang another mass, or the hanger to lift the top one off, or delete this load's row from the table if you want to remeasure it.")});
  }else if(sn.load===0){
    steps.push({id:"stage",txt:G(
      "خطوة قراءة الصفر: العلّاقة فارغة في تشكيلة "+hkCfgName(sn.cfg)+" والمؤشر مستقر. اقرأ موضعه من نافذة التكبير إلى أقرب ملليمتر، عند خط المؤشر الأحمر، ثم اختمه من زر التسجيل: هذا صفر التشكيلة الذي ستُحسب منه استطالات مجموعتها كلها، فدقّق فيه.",
      "The zero reading step: the hanger is empty in the configuration "+hkCfgName(sn.cfg)+" and the pointer is settled. Read its position from the magnified window to the nearest millimetre, at the red pointer line, then stamp it from the record button: this is the zero of the configuration from which all the extensions of its set will be computed, so be careful with it.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة الختم: الحمل الحالي "+sn.load+" g في تشكيلة "+hkCfgName(sn.cfg)+" والمؤشر مستقر. اقرأ موضعه من التكبير إلى أقرب ملليمتر واختم الصف من زر التسجيل، فيُسجل الموضع كما يقف على مسطرتك وتُحسب استطالته من صفرك. ثم علّق الكتلة التالية بلمس الصينية.",
      "The stamping step: the current load is "+sn.load+" g in the configuration "+hkCfgName(sn.cfg)+" and the pointer is settled. Read its position from the magnifier to the nearest millimetre and stamp the row from the record button; the position is recorded exactly as it stands on your ruler and its extension is computed from your zero. Then hang the next mass by tapping the tray.")});
  }
  if(lastRej70){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل جدولك، والسبب هو سبب البوابة نفسها: "+gateName70(lastRej70.gate)+". "+gateRemedy70(lastRej70.gate),
      "The last press did not enter your table, and the reason is the gate's own: "+gateName70(lastRej70.gate)+". "+gateRemedy70(lastRej70.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: في الزوج الحالي سجلت "+sn.curRows+" صفوف في تشكيلة "+hkCfgName(sn.cfg)+"، ومجموعات هذا الزوج المكتملة "+sn.setsDone+" من ثلاث، وأزواجك المكتملة "+ex.pairsCompleted+" من ثلاثة (واحد يكفي للإنهاء)، والاستخراج "+(ex.ok?"مفتوح من قراءاتك":"مقفول حتى يكتمل زوج بمجموعاته الثلاث وخطوطه صالحة")+".",
    "Your progress: in the current pair you recorded "+sn.curRows+" rows in the configuration "+hkCfgName(sn.cfg)+"; the completed sets of this pair are "+sn.setsDone+" of three, your completed pairs are "+ex.pairsCompleted+" of three (one is enough to finish), and the extraction is "+(ex.ok?"open from your readings":"locked until a pair is complete with its three sets and its lines are valid")+".")});
  if(sn.rows.length){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows.length+" صفوف في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف بزوجة وتشكيلته وكتلته وقوته وموضع مؤشره واستطالته من صفرك، واحذف أي صف من زر حذفه إن كان موضعه مشكوكًا فيه ثم أعد قياسه. صف واحد مختوم أثناء الاهتزاز يلوث ميل خطه كله.",
      "You have "+sn.rows.length+" rows in the table: open the Table panel from the tools rail and review every row with its pair, configuration, mass, force, pointer position and extension from your zero, deleting any row from its delete button if its position is doubtful, then measure it again. One row stamped during the oscillation pollutes the slope of its whole line.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوفك: ستجد فيها لكل قياس زوجَه وتشكيلته وكتلته وقوته F = mg وموضع مؤشره كما خُتم من المسطرة واستطالته من صفر التشكيلة نفسها، وزرًا لحذف أي صف. لا يوجد ما تكتبه بيدك: الصف يختم الموضع الواقف كما يظهر في التكبير.",
      "The Table panel in the tools rail gathers your rows: for every measurement you will find its pair, configuration, mass, force F = mg, pointer position exactly as stamped from the ruler, and extension from the zero of the same configuration, with a button to delete any row. There is nothing to type: the row stamps the standing position as it appears in the magnifier.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراجك مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأه بأرقامك: لكل تشكيلة خط أفضل مطابقة مارّ بالأصل على نقاط x مقابل F، وثابتها مقلوب ميله، فتقرأ k1 وk2 وثوابتهما الحقيقية التي تُكشف هناك ونسبتا خطئك، وثابت التوالي المستخرج مقابل التنبؤ المبني على ثابتَيك بعلاقة المقلوبات وانحرافه عنه وحكم فحص التوالي.",
    "Your extraction is open from your readings: open the Graph panel and read it with your numbers: for each configuration a best fit line through the origin over your points of x against F, its constant the reciprocal of its slope, so you read k1 and k2, their true constants revealed there and your two percentage errors, and the extracted series constant against the prediction built on your two constants by the reciprocal relation, its deviation from it and the series check verdict.")
    :G(
    "الاستخراج مقفول حتى يكتمل زوج واحد بمجموعاته الثلاث كلها وبخطوط صالحة (استطالات موجبة وميول موجبة): الميل يحتاج خط المجموعة كاملة، صفرًا وأحمالها كلها، وبنقاط أقل لا يثبت أن خطك هو خط هوك ولا تتوسّط أخطاء الملليمتر الواحد. وكل ذلك يُحسَب من قراءاتك أنت داخل لوحة الرسم والاستخراج عندما يفتح.",
    "The extraction is locked until one pair is complete with all three of its sets and with valid lines (positive extensions and positive slopes): the slope needs the line of the whole set, the zero and all its loads, and with fewer points it is not established that your line is the Hooke line, nor do the single millimetre errors average out. All of it is computed from your own readings inside the graph and extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، فرسمك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete: open the Graph panel and press the Finish the experiment and save my result button there, for your graph, extraction and score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل الاستخراج حين يكتمل زوج واحد بمجموعاته الثلاث، فأكمل ما تبقى واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction when one pair is complete with its three sets, so complete what remains and press it from the graph and extraction panel.")});
  return steps;
}
function activeId70(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej70)return "reject";
  return "stage";
}
function sig70(sn){
  return [sn.cur,sn.cfg,sn.load,sn.settled?1:0,sn.zero?1:0,sn.dup?1:0,sn.req||"-",sn.rows.length,sn.setsDone,
    sn.ex.ok?1:0,sn.finished?1:0,rejSeq70].join("|");
}
function scheduleGuide70(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide70(false);});
}
function renderGuide70(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap70();if(!sn)return;
  var sg=sig70(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps70(sn),act=activeId70(sn),actIx=0;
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
  var rb=document.getElementById("fs70OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide70(dir){
  var sn=snap70();if(!sn)return;
  var steps=steps70(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide70(true);
}
function openGuide70(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide70(true);
}
function closeGuide70(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide70(true);
}
function toggleGuide70(){
  if(!gEls)return;
  if(gOpen)closeGuide70("rail");else openGuide70();
}
function openPanel70(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:971,button:0}));}catch(e){}
  });
}
function buildStrip70(centre,shell){
  var strip=document.createElement("div");strip.className="fs70g-strip";strip.id="fs70Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs70g-img";
  var main=document.createElement("div");main.className="fs70g-main";
  var head=document.createElement("div");head.className="fs70g-head";
  var title=document.createElement("b");title.className="fs70g-title";
  var count=document.createElement("span");count.className="fs70g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs70g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs70g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs70g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs70g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs70g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs70g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs70g-btn fs70g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs70g-scrim";
  scrim.addEventListener("click",function(){closeGuide70("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide70(-1);});
  next.addEventListener("click",function(){navGuide70(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide70(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel70();});
  close.addEventListener("click",function(){closeGuide70("button");});
}
function ensureGuide70(){
  var shell=document.querySelector("#expStage .fs70-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs70OrbiBtn");
  if(rb&&!rb.getAttribute("data-g70")){
    rb.setAttribute("data-g70","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide70();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs70-centre");
  if(centre&&!centre.querySelector("#fs70Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip70(centre,shell);
    renderGuide70(true);
  }
  var stEl=document.getElementById("hk2State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide70();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#hk2RecBtn"))return;
  var sn0=snap70();if(!sn0)return;
  var preSig=rowsSig70(sn0.s);
  var predicted=null;
  if(!sn0.finished){
    if(sn0.req&&sn0.cfg!==sn0.req)predicted="cfg";
    else if(!sn0.settled)predicted="settle";
    else if(sn0.load>0&&!sn0.zero)predicted="zero";
    else if(sn0.dup)predicted="dup";
  }
  setTimeout(function(){
    var sn1=snap70();if(!sn1)return;
    if(rowsSig70(sn1.s)!==preSig){
      if(lastRej70){lastRej70=null;rejSeq70++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej70={gate:predicted,t:Date.now()};rejSeq70++;
    }
    else if(lastRej70){lastRej70=null;rejSeq70++;}
    scheduleGuide70();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide70();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide70();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide70("escape");
});
try{ensureGuide70();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG70=applyLang;
    applyLang=function(l){
      var r=prevLangG70.apply(this,arguments);
      try{gSig="";ensureGuide70();renderGuide70(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
