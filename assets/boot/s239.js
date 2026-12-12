
"use strict";
/* =====================================================================
   Exp 47 ONLY (Lab System V2, twelfth conversion after the Exp 83
   pilot, Exp 62, Exp 40, Exp 86, Exp 84, Exp 85, Exp 31, Exp 32,
   Exp 45, Exp 88 and Exp 46): prep contract + prediction. Additive
   and confined to experiment 47: it restructures ONLY 47's prep
   screen into Aim, Method, Learning objectives, Theory, Principle
   (content re-sectioned from 47's own goal, instructions and theory
   entry, physics untouched), and locks 47's enter-lab action behind
   one committed prediction, stored with the lab session and shown
   back on the result screen next to the measured outcome. The bench,
   its generator, gates, tolerances, tables, graph, extraction and
   scoring are not touched, and no other experiment's prep screen
   changes. The prediction numbers are recomputed from the bench's
   own two formulas and sit inside its own generator grids: spot
   diameters of 9.0, 21.0, 33.0 and 45.0 mm at screen
   distances 0.50, 1.50, 2.50 and 3.50 m give a diameter
   slope of 12.0 mm per metre, a divergence of 12 mrad (a
   grid divergence, with the grid starting diameter 3 mm),
   and visibilities of 100, 75, 50 and 25 percent at mirror
   travels of 0, 1.0, 2.0 and 3.0 mm fall to zero at a
   washout travel of 4.0 mm (a grid travel), giving a
   coherence length of 2 x 4.0 = 8.0 mm.
   ===================================================================== */
(function(){
var PRED47=null;
var PRED_Q={
  ar:"وحدة ليزر مركّبة على هذه المنصة: أقطار بقعته المقاسة عند مسافات الشاشة 0.50 و1.50 و2.50 و3.50 m هي 9.0 و21.0 و33.0 و45.0 mm على الترتيب. وفي مرحلة مايكلسون كانت رؤية الأهداب 100٪ و75٪ و50٪ و25٪ عند انتقالات مرآة 0 و1.0 و2.0 و3.0 mm من موضع أفضل رؤية. فما انحراف الشعاع وطول التماسك؟",
  en:"A laser unit is fitted on this bench: its measured spot diameters at screen distances 0.50, 1.50, 2.50 and 3.50 m are 9.0, 21.0, 33.0 and 45.0 mm respectively. In the Michelson stage the fringe visibility was 100%, 75%, 50% and 25% at mirror travels of 0, 1.0, 2.0 and 3.0 mm from the position of best visibility. What are the beam divergence and the coherence length?"};
var PRED_OPTS=[
  {ar:"الانحراف θ يساوي 12 mrad، وطول التماسك Lc يساوي 8.0 mm",en:"The divergence θ is 12 mrad, and the coherence length Lc is 8.0 mm"},
  {ar:"الانحراف θ يساوي 12 mrad، وطول التماسك Lc يساوي 4.0 mm",en:"The divergence θ is 12 mrad, and the coherence length Lc is 4.0 mm"},
  {ar:"الانحراف θ يساوي 12.9 mrad، وطول التماسك Lc يساوي 8.0 mm",en:"The divergence θ is 12.9 mrad, and the coherence length Lc is 8.0 mm"}];
function L47(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is47(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===47);}catch(e){return false;}}
function isConverted47(n){return n===31||n===32||n===40||n===45||n===46||n===47||n===62||n===83||n===84||n===85||n===86||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN47(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c47-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c47-opt'+(PRED47&&PRED47.i===i?" sel":"")+'" data-pred47="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L47("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L47("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c47-locknote" id="exp47LockNote"></p>';
}
function render47(){
  if(!is47()){hide47();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp47Method"),obj=mkCard("exp47Objectives"),princ=mkCard("exp47Principle"),pred=mkCard("exp47Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L47("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L47("اختر وحدة ليزر من قائمة العينات في الدوك: ثلاث وحدات A وB وC، انحراف كل منها وطول تماسكها مخفيان حتى استخراجها، ولكل منها قراءاتها ورسمها واستخراجها المحفوظة وحدها.","Choose a laser unit from the dock sample popover: three units, A, B and C, the divergence and coherence length of each hidden until its extraction, and each keeping its own preserved readings, graph and extraction.")+"</li>"
    +"<li>"+L47("شغّل الليزر بضغط جسمه في المشهد: لا بقعة ولا أهداب ولا تسجيل وهو مطفأ.","Switch the laser on by tapping its body in the scene: no spot, no fringes and no recording while it is off.")+"</li>"
    +"<li>"+L47("المرحلة 1: اسحب الشاشة على السكة إلى محطة المسافة الأولى 0.50 m، واسحب علامتي القياس بيدك في منظر الشاشة الأمامي على حافتي البقعة حيث يخبو التوهج، واقرأ موضعيهما لأقرب 0.1 mm وسجّل القطر. القياس وعلامة خارج حافة البقعة يُستبعد ويُسمّى.","Stage 1: drag the screen along the rail to the first distance station, 0.50 m, drag the two measuring markers by hand in the front view of the screen onto the two edges of the spot, where the glow fades out, read their positions to the nearest 0.1 mm and record the diameter. A row with a marker off the edge of the spot is excluded and named.")+"</li>"
    +"<li>"+L47("انقل الشاشة إلى المحطات التالية 1.00 و1.50 و2.00 و2.50 و3.00 و3.50 m وسجّل القطر عند كل منها: ستة أقطار محسوبة على الأقل بمدى مسافة مترين على الأقل، ورسم القطر ضد المسافة يترسم تلقائيًا وميله هو الانحراف.","Move the screen to the next stations, 1.00, 1.50, 2.00, 2.50, 3.00 and 3.50 m, and record the diameter at each: at least six counted diameters spanning at least two metres, and the graph of diameter against distance draws itself automatically, its slope being the divergence.")+"</li>"
    +"<li>"+L47("المرحلة 2: المرآة تبدأ عند أفضل رؤية للأهداب وقراءتها معلنة في شريط الميكرومتر. سجّل رؤية الأهداب عند انتقال صفر، ثم اسحب عربة المرآة أو الشريط إلى الخارج بخطوات 0.05 mm وسجّل الرؤية عند انتقالات متزايدة وهي تهبط: ست رؤى محسوبة على الأقل بمدى انتقال 2.5 mm على الأقل حتى تهبط إلى النصف أو أقل، ورسم الرؤية ضد الانتقال يترسم تلقائيًا.","Stage 2: the mirror starts at best fringe visibility, its reading stated in the micrometer strip. Record the fringe visibility at zero travel, then drag the mirror carriage or the strip outward in steps of 0.05 mm and record the visibility at increasing travels as it falls: at least six counted visibilities spanning at least 2.5 mm of travel, until it falls to half or less, and the graph of visibility against travel draws itself automatically.")+"</li>"
    +"<li>"+L47("افتح الاستخراج: انحرافك من ميل خط أقطارك ضد المسافة، وطول تماسكك ضعف تقاطع خط رؤيتك مع محور الانتقال، كلاهما مقابل المقبول ونسبة خطئه. إكمال أي وحدة واحدة يحقق هدف التجربة.","Open the extraction: your divergence from the slope of the line of your diameters against distance, and your coherence length as twice the intercept of your visibility line with the travel axis, each against the accepted value and its percentage error. Completing any one unit satisfies the goal of the experiment.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L47("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L47("تشرح الانحراف: قطر البقعة ينمو خطيًا مع المسافة، وميل خط القطر مقابل المسافة هو الانحراف نفسه، والخط لا يمر بنقطة الأصل لأن للبقعة قطرًا ابتدائيًا حقيقيًا عند فتحة الليزر.","Explain divergence: the spot diameter grows linearly with distance, the slope of the line of diameter against distance is the divergence itself, and the line does not pass through the origin because the spot has a real starting diameter at the laser aperture.")+"</li>"
    +"<li>"+L47("تشرح طول التماسك: رؤية الأهداب تهبط خطيًا مع انتقال المرآة حتى الصفر عند انتقال الانغسال، وطول التماسك ضعف ذلك الانتقال لأن الضوء يذهب إلى المرآة ويعود منها، فيُستخرج من تقاطع خط الرؤية كله لا من موضع وحيد.","Explain the coherence length: the fringe visibility falls linearly with mirror travel to zero at the washout travel, and the coherence length is twice that travel because the light travels to the mirror and back, so it is extracted from the intercept of the whole visibility line, not from a single position.")+"</li>"
    +"<li>"+L47("تشغّل المنصة بترتيبها وتحترم بواباتها: الليزر يعمل قبل أي تسجيل، والعلامتان على حافتي البقعة بالضبط وإلا استُبعد القطر، وستة أقطار وست رؤى محسوبة على الأقل بمديين حقيقيين، ثم تحسب الانحراف وطول التماسك من الميول والتقاطع وتقارنهما بالمقبول ونسبتي الخطأ.","Work the bench in its order and respect its gates: the laser on before any recording, the two markers exactly on the two edges of the spot or the diameter is excluded, and at least six counted diameters and six counted visibilities over real spans, then compute the divergence and the coherence length from the slopes and the intercept and compare them with the accepted values and the two percentage errors.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L47("مبدأ العمل","Principle of work")+"</h2><p>"
    +L47("شعاع الليزر شبه متوازٍ لكنه ليس متوازيًا تمامًا: بقعته تنمو بثبات مع المسافة، وقطرها عند أي مسافة هو قطرها الابتدائي عند الفتحة زائد الانحراف في المسافة، فخط القطر مقابل المسافة مستقيم وميله هو الانحراف، زاوية كاملة صغيرة بالملي راديان، وهذا النمو هو التماسك المكاني من طرفه العملي. أما التماسك الزمني فيظهر في التداخل: في مقياس مايكلسون ينقسم الشعاع إلى ذراعين ويعاد جمعهما، فتبقى الأهداب مرئية ما دام فرق المسار بينهما أصغر من طول التماسك، وهو المسافة التي يحافظ الضوء عبرها على علاقة طور يمكن التنبؤ بها. تبدأ المرآة عند تساوي الذراعين حيث الرؤية أفضل ما تكون، وكلما ابتعدت زاد فرق المسار وهبطت الرؤية خطيًا على هذه المنصة حتى تبلغ الصفر عند انتقال الانغسال، ولأن الضوء يذهب إلى المرآة المتحركة ويعود منها فإن طول التماسك ضعف ذلك الانتقال، ويُقرأ من تقاطع خط الرؤية ضد الانتقال مع محور الانتقال.",
    "A laser beam is nearly parallel but not perfectly parallel: its spot grows steadily with distance, and its diameter at any distance is its starting diameter at the aperture plus the divergence times the distance, so the line of diameter against distance is straight and its slope is the divergence, a small full angle in milliradians; this growth is spatial coherence seen from its practical side. Temporal coherence shows itself in interference: in a Michelson interferometer the beam is split into two arms and recombined, and the fringes stay visible while the path difference between the arms stays smaller than the coherence length, the distance over which the light keeps a predictable phase relation. The mirror starts at the equal arms position, where the visibility is at its best, and as it moves away the path difference grows and on this bench the visibility falls linearly to zero at the washout travel; because the light travels to the movable mirror and back, the coherence length is twice that travel, read from where the line of visibility against travel meets the travel axis.")
    +'</p><div class="c47-formula" dir="ltr">D = D<sub>0</sub> + &theta;L &nbsp;&nbsp; , &nbsp;&nbsp; V = 100(1 &minus; &Delta;x / (L<sub>c</sub>/2))</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred47]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred47"));};});
  syncGate();
}
function hide47(){
  ["exp47Method","exp47Objectives","exp47Principle","exp47Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted47(curN47())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c47-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is47()){
    var ok=!!PRED47;
    btn.disabled=!ok;btn.classList.toggle("c47-locked",!ok);
    var note=document.getElementById("exp47LockNote");
    if(note)note.textContent=ok
      ?L47("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L47("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted47(curN47())){btn.disabled=false;btn.classList.remove("c47-locked");}
}
function flashPred(){
  var p=document.getElementById("exp47Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c47-flash");void p.offsetWidth;p.classList.add("c47-flash");
}
function choosePred(i){
  PRED47={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred47=PRED47;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred47=PRED47;}catch(e){}
  render47();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp47Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[47]:null;}catch(e){}
  if(rep){try{rep.pred47={i:PRED47.i,correct:PRED47.correct,choiceAr:PRED47.choiceAr,choiceEn:PRED47.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred47=PRED47;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench&&Array.isArray(s.bench.units)&&typeof lz2Extract==="function"&&typeof lzUnit==="function"){
      var b=s.bench,u=lzUnit(b),ex=lz2Extract(b,u);
      if(ex&&ex.ok){
        var un=["A","B","C"][b.ix||0];
        meas=L47("نتيجتك المقاسة في الجلسة دي: على وحدة الليزر "+un+" جاء انحرافك "+ex.thHat.toFixed(2)+" mrad مقابل المقبول "+u.th.toFixed(1)+" mrad، بنسبة خطأ "+ex.divErr.toFixed(1)+"٪، وجاء طول تماسكك "+ex.LcHat.toFixed(1)+" mm مقابل المقبول "+u.Lc.toFixed(1)+" mm، بنسبة خطأ "+ex.lcErr.toFixed(1)+"٪.",
          "Your measured outcome in this session: on laser unit "+un+" your divergence came out as "+ex.thHat.toFixed(2)+" mrad against the accepted "+u.th.toFixed(1)+" mrad, with an error of "+ex.divErr.toFixed(1)+"%, and your coherence length came out as "+ex.LcHat.toFixed(1)+" mm against the accepted "+u.Lc.toFixed(1)+" mm, with an error of "+ex.lcErr.toFixed(1)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED47.correct
    ?L47("والحكم على توقعك: اتفق مع قانوني المنصة فعلًا. الانحراف هو ميل خط القطر ضد المسافة: القطر يكبر 12.0 mm كل متر فيساوي 12 mrad، وخط الرؤية يهبط 25٪ كل مليمتر فيبلغ الصفر عند انتقال 4.0 mm، وطول التماسك ضعفه 8.0 mm، وهما الحسابان نفسهما اللذان استخرجت بهما نتيجتك على المنصة من جدوليك.",
      "Verdict on your prediction: it agrees with the two laws of the bench. The divergence is the slope of the line of diameter against distance: the diameter grows by 12.0 mm every metre, giving 12 mrad, and the visibility line falls by 25% every millimetre, reaching zero at a travel of 4.0 mm, twice which is the coherence length, 8.0 mm, and they are the same two computations by which you extracted your result on the bench from your two tables.")
    :PRED47.i===1
    ?L47("والحكم على توقعك: طول التماسك ليس انتقال المرآة نفسه. الضوء يذهب إلى المرآة المتحركة ويعود منها، فانتقال الانغسال 4.0 mm يغيّر فرق المسار بمقدار 8.0 mm، وطول التماسك هو فرق المسار الذي تنجو الأهداب عبره: 8.0 mm لا 4.0 mm. أما الانحراف فأصبته: ميل خط القطر 12 mrad.",
      "Verdict on your prediction: the coherence length is not the mirror travel itself. The light travels to the movable mirror and back, so a washout travel of 4.0 mm changes the path difference by 8.0 mm, and the coherence length is the path difference over which the fringes survive: 8.0 mm, not 4.0 mm. Your divergence was right: the slope of the diameter line is 12 mrad.")
    :L47("والحكم على توقعك: 12.9 mrad تأتي من قسمة القطر الأخير 45.0 mm على مسافته 3.50 m، لكن للبقعة قطرًا ابتدائيًا عند الفتحة لا يمر به الخط من الأصل: الانحراف ميل الخط، والقطر يكبر 12.0 mm كل متر فيساوي 12 mrad. أما طول التماسك فأصبته: ضعف انتقال الانغسال، 2 في 4.0 يساوي 8.0 mm.",
      "Verdict on your prediction: 12.9 mrad comes from dividing the last diameter, 45.0 mm, by its distance, 3.50 m, but the spot has a starting diameter at the aperture and the line does not pass through the origin: the divergence is the slope of the line, and the diameter grows by 12.0 mm every metre, giving 12 mrad. Your coherence length was right: twice the washout travel, 2 times 4.0 is 8.0 mm.");
  var div=document.createElement("div");
  div.className="c47-result";div.id="exp47Result";
  div.innerHTML="<b>"+L47("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED47.choiceEn:PRED47.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L47("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 47 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn47=btn.onclick;
    btn.onclick=function(){
      if(is47()&&!PRED47){flashPred();return;}
      var r=prevBtn47.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED47)LAB_SESSION.pred47=PRED47;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter47=enterLab;
    enterLab=function(){
      if(is47()&&!PRED47){try{render47();}catch(e){}flashPred();return;}
      return prevEnter47.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen47=openExp;
    openExp=function(n){
      var r=prevOpen47.apply(this,arguments);
      try{if(+n===47)render47();else hide47();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang47=applyLang;
    applyLang=function(l){
      var r=prevLang47.apply(this,arguments);
      try{if(is47())render47();else hide47();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp47=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp47.apply(this,arguments);
      try{if(exp&&exp.n===47&&PRED47)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is47())render47();}catch(e){}
})();
