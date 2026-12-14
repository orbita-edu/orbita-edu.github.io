
"use strict";
(function(){
/* ================= helpers ================= */
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function rich(s){
  return esc(s)
    .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
    .replace(/\$([^$]+)\$/g,function(_,tex){
      return '<span class="fxl" dir="ltr" data-tex="'+esc(tex)+'"></span>';});
}
function wc(s){return String(s||"").replace(/\$[^$]*\$/g," ").split(/\s+/).filter(Boolean).length;}
function flat(o){var s="";(function walk(v){
  if(typeof v==="string")s+=" "+v;
  else if(Array.isArray(v))v.forEach(walk);
  else if(v&&typeof v==="object")Object.keys(v).forEach(function(k){walk(v[k]);});
})(o);return s;}
function eqHTML(tex,n){
  return '<div class="th-eq" dir="ltr" data-tex="'+esc(tex)+'"><span class="th-eqn">('+n+')</span></div>';
}
function secH(num,title){
  return '<h3 class="thsec-h"><span class="thnum">'+num+'</span><span>'+title+'</span></h3>';
}
function subH(num,title){
  return '<h4 class="thsub-h"><span class="thsub-num">4.'+num+'</span>'+esc(title)+'</h4>';
}
function logoImgs(){
  return '<img class="lg-l" src="assets/orb-logo-l.webp" alt="">'
       + '<img class="lg-d" src="assets/orb-logo-d.webp" alt="">';
}

/* ================= graph-reading subsections (by graph kind) ================= */
function graphSec(kind,x,y){
  var en=EN(), t, p1, p2;
  var X=x||(en?"the horizontal quantity":"الكمية الأفقية");
  var Y=y||(en?"the vertical quantity":"الكمية الرأسية");
  if(kind==="line0"){
    t=en?"Reading the graph: slope through the origin":"قراءة الرسم: ميل مارّ بنقطة الأصل";
    p1=en?("The graph of "+Y+" against "+X+" is expected to be a straight line through the origin. The origin is not decoration: when "+X+" is zero, "+Y+" must be zero by the law itself, so the line is anchored at a point known before any reading is taken. The measured points scatter slightly around the line because every reading carries the resolution of its instrument, and the best-fit line shares those small errors over all the points instead of trusting one of them.")
      :("رسم "+Y+" ضد "+X+" متوقع أن يكون خطًا مستقيمًا يمر بنقطة الأصل. الأصل هنا ليس زخرفة: حين تنعدم "+X+" تنعدم "+Y+" بالقانون نفسه، فالخط مثبت عند نقطة معلومة قبل أي قراءة. النقاط المقاسة تتشتت قليلًا حول الخط لأن كل قراءة تحمل أصغر تدريج في أداتها، وخط أفضل مطابقة يوزّع هذه الأخطاء الصغيرة على النقاط كلها بدل أن يثق بنقطة واحدة.");
    p2=en?("The slope is taken from two distant points on the fitted line itself, never from two neighbouring measured points: a wide triangle makes the same reading error a far smaller fraction of the rise and the run. A line that clearly misses the origin is a warning, not a result: it means a zero error, a wrong stated value, or a quantity that was not what its label claimed, and the cause is found before extraction.")
      :("الميل يؤخذ من نقطتين بعيدتين على خط المطابقة نفسه، لا من نقطتين مقاستين متجاورتين أبدًا: المثلث الواسع يجعل خطأ القراءة نفسه كسرًا أصغر بكثير من الارتفاع والامتداد. وخط يفوّت الأصل بوضوح إنذار لا نتيجة: معناه خطأ في الصفر أو قيمة معلنة غير صحيحة أو كمية ليست كما يدّعي عنوانها، ويُبحث عن السبب قبل الاستخراج.");
  }else if(kind==="lineNeg"){
    t=en?"Reading the graph: a falling straight line":"قراءة الرسم: خط مستقيم هابط";
    p1=en?("The graph of "+Y+" against "+X+" falls as a straight line: equal steps in "+X+" remove equal amounts from "+Y+". The negative slope is the physics, not a mistake; its magnitude carries the extracted quantity, and its sign records that the two quantities move in opposite directions. The intercept, where the line meets the vertical axis, is the value the law predicts at zero "+X+", and it is checked against the stated data as a free consistency test.")
      :("رسم "+Y+" ضد "+X+" يهبط خطًا مستقيمًا: خطوات متساوية في "+X+" تنقص مقادير متساوية من "+Y+". الميل السالب هو الفيزياء نفسها لا خطأ؛ مقداره يحمل الكمية المستخرجة وإشارته تسجّل أن الكميتين تتحركان في اتجاهين متعاكسين. والمقطع، حيث يلقى الخط المحور الرأسي، هو القيمة التي يتنبأ بها القانون عند انعدام "+X+"، ويُقارن بالمعطيات المعلنة فحصًا مجانيًا للاتساق.");
    p2=en?("Slope and intercept are read from the fitted line over the widest available span. Points crowded at one end fix neither: a short segment can be tilted by one reading error into a very different slope, which is why the settings are spread over the whole range before any line is trusted.")
      :("الميل والمقطع يُقرآن من خط المطابقة على أوسع مدى متاح. النقاط المزدحمة عند طرف واحد لا تثبّت أيًا منهما: قطعة قصيرة يستطيع خطأ قراءة واحد أن يميلها إلى ميل مختلف تمامًا، ولهذا تُوزّع الإعدادات على المدى كله قبل أن يُوثق بأي خط.");
  }else if(kind==="lineInt"||kind==="lineC"||kind==="slope1"){
    t=en?"Reading the graph: slope and intercept together":"قراءة الرسم: الميل والمقطع معًا";
    p1=en?("The graph of "+Y+" against "+X+" is a straight line whose slope and intercept both carry meaning, and the law fixes one of them in advance. That fixed value is a built-in check: the fitted line must honour it within reading error, and if it does not, something in the bench or the readings is wrong before the other quantity is extracted. The free quantity, slope or intercept as the working equation states, is then read from the same line.")
      :("رسم "+Y+" ضد "+X+" خط مستقيم يحمل ميله ومقطعه معنى معًا، والقانون يثبّت أحدهما سلفًا. القيمة المثبتة فحص مدمج: خط المطابقة يجب أن يحترمها في حدود خطأ القراءة، فإن لم يفعل ففي المنصة أو القراءات خطأ قبل استخراج الكمية الأخرى. ثم تُقرأ الكمية الحرة، ميلًا كانت أو مقطعًا كما تنص معادلة العمل، من الخط نفسه.");
    p2=en?("Forcing the line through a point it does not naturally pass is forbidden: it hides the very discrepancy that diagnoses the error and biases the extracted value. The honest line is fitted to the points, the fixed value is compared, and only then is the result reported.")
      :("إجبار الخط على المرور بنقطة لا يمر بها طبيعيًا ممنوع: يخفي التباين نفسه الذي يشخّص الخطأ وينحاز بالقيمة المستخرجة. الخط الصادق يُطابَق على النقاط، والقيمة المثبتة تُقارن، وعندها فقط تُبلَّغ النتيجة.");
  }else if(kind==="peak"||kind==="peaks"){
    t=en?"Reading the graph: locating the peak":"قراءة الرسم: تحديد موضع القمة";
    p1=en?("The graph of "+Y+" against "+X+" rises to a peak and falls again, and the position of that peak, not its height alone, carries the extracted quantity. Near the top the curve is flat, so a single highest reading locates the peak poorly; readings on both shoulders, where the curve is steep, bracket it far more sharply. The peak is therefore hunted from both sides until the two shoulders agree.")
      :("رسم "+Y+" ضد "+X+" يصعد إلى قمة ثم يهبط، وموضع القمة لا ارتفاعها وحده هو الذي يحمل الكمية المستخرجة. قرب القمة المنحنى مسطّح، فقراءة واحدة هي الأعلى تحدّد القمة تحديدًا رديئًا؛ أما القراءات على الكتفين حيث المنحنى حاد فتحاصرانها بدقة أكبر بكثير. لذلك تُصاد القمة من الجانبين حتى يتفق الكتفان.");
    p2=en?("The width of the peak is information too: a narrow peak means a selective, low-loss system, a broad one a lossy system, and the half-height width is read where the curve crosses half its peak value on each side. Settings are therefore concentrated near the peak and on its shoulders, not wasted far away where the curve is flat and silent.")
      :("عرض القمة معلومة أيضًا: القمة الضيقة نظام انتقائي قليل الفقد، والعريضة نظام كثير الفقد، وعرض نصف الارتفاع يُقرأ حيث يعبر المنحنى نصف قيمة قمته على كل جانب. لذلك تُركّز الإعدادات قرب القمة وعلى كتفيها، لا تُهدر بعيدًا حيث المنحنى مسطّح صامت.");
  }else if(kind==="dip"){
    t=en?"Reading the graph: locating the minimum":"قراءة الرسم: تحديد موضع الحد الأدنى";
    p1=en?("The graph of "+Y+" against "+X+" falls into a minimum and rises again, and the position of that minimum carries the extracted quantity. The bottom of the dip is flat, so the single lowest reading is a poor locator; the two steep sides bracket the minimum sharply, and readings are taken on both sides until they agree on where the bottom lies.")
      :("رسم "+Y+" ضد "+X+" يهبط إلى حد أدنى ثم يصعد، وموضع هذا الحد هو الذي يحمل الكمية المستخرجة. قاع الانخفاض مسطّح، فالقراءة الواحدة هي الأدنى محدّد رديء؛ أما الجانبان الحادان فيحاصران الحد بدقة، وتؤخذ القراءات على الجانبين حتى يتفقا على موضع القاع.");
    p2=en?("How close the minimum comes to zero is also a result: a deep minimum means the two cancelling contributions are well balanced, a shallow one means imbalance, stray light, or a mis-set analyser. The depth is reported with the position, because together they judge the quality of the measurement.")
      :("ومدى اقتراب الحد الأدنى من الصفر نتيجة أيضًا: الحد العميق يعني أن المساهمتين الملغيتين متوازنتان جيدًا، والضحل يعني اختلالًا أو ضوءًا شاردًا أو محلّلًا مضبوطًا خطأ. العمق يُبلَّغ مع الموضع، لأنهما معًا يحكمان على جودة القياس.");
  }else if(kind==="decay"){
    t=en?"Reading the graph: the exponential fall":"قراءة الرسم: الهبوط الأسي";
    p1=en?("The graph of "+Y+" against "+X+" falls exponentially: equal steps remove equal fractions, not equal amounts, so the curve drops steeply at first and then crawls. The half-life, the step that halves the value, is the same wherever it is measured on the curve, and that constancy is the signature of the exponential law.")
      :("رسم "+Y+" ضد "+X+" يهبط أسيًا: الخطوات المتساوية تنقص كسورًا متساوية لا مقادير متساوية، فيسقط المنحنى حادًا أولًا ثم يزحف. عمر النصف، الخطوة التي تنصّف القيمة، واحد أينما قيس على المنحنى، وهذا الثبات بصمة القانون الأسي.");
    p2=en?("A logarithm straightens the fall into a line whose slope is the decay constant, which is why the extraction is done on the logarithmic graph: every reading then counts equally, instead of the early large readings drowning the late small ones. Background counts are subtracted first, or the tail of the curve bends upward and lies.")
      :("اللوغاريتم يستقيم بالهبوط خطًا ميله ثابت الاضمحلال، ولهذا يتم الاستخراج على الرسم اللوغاريتمي: كل قراءة عندها تُحسب بالتساوي، بدل أن تغرق القراءات المبكرة الكبيرة القراءات المتأخرة الصغيرة. وعدّ الخلفية يُطرح أولًا، وإلا انحنى ذيل المنحنى صاعدًا وكذب.");
  }else if(kind==="mean"){
    t=en?"Reading the graph: repeats and the mean":"قراءة الرسم: التكرار والمتوسط";
    p1=en?("Here the graph of "+Y+" against "+X+" is not a line to be sloped but a scatter to be averaged. Repeated readings of the same quantity disagree by the resolution of the instrument and the steadiness of the hand, and their mean is a better estimate than any one of them because the random errors partly cancel.")
      :("هنا رسم "+Y+" ضد "+X+" ليس خطًا يُؤخذ ميله بل تشتتًا يُؤخذ متوسطه. القراءات المكررة للكمية نفسها تختلف بمقدار أصغر تدريج في الأداة وثبات اليد، ومتوسطها تقدير أفضل من أي واحدة منها لأن الأخطاء العشوائية تلغي بعضها جزئيًا.");
    p2=en?("The spread of the repeats is reported with the mean, because a mean without its scatter claims a precision it has not earned. A reading far from its companions is investigated, not silently deleted: either a cause is found and named, or it stays in the average.")
      :("تشتت التكرارات يُبلَّغ مع المتوسط، لأن متوسطًا بلا تشتته يدّعي دقة لم يكسبها. والقراءة البعيدة عن رفيقاتها تُحقَّق لا تُحذف صامتة: إما وُجد سبب وسُمّي، أو بقيت في المتوسط.");
  }else if(kind==="cos"||kind==="cos2"){
    t=en?"Reading the graph: the cosine law":"قراءة الرسم: قانون جيب التمام";
    p1=en?("The graph of "+Y+" against "+X+" follows a cosine law: maximum when the two directions agree, falling smoothly to its minimum a quarter or half turn later, and symmetric about the peak. The symmetry is the check: readings at equal angles on the two sides of the maximum must match, and any mismatch is a zero error in the angle scale.")
      :("رسم "+Y+" ضد "+X+" يتبع قانون جيب تمام: أقصى ما يكون حين يتفق الاتجاهان، ويهبط بسلاسة إلى أدناه بعد ربع دورة أو نصفها، ومتماثل حول القمة. التماثل هو الفحص: القراءات عند زوايا متساوية على جانبي الأقصى يجب أن تتطابق، وأي اختلاف خطأ في صفر مقياس الزاوية.");
    p2=en?("Because the cosine is flat near its peak and steep halfway down, the law is tested most sharply at the intermediate angles, and settings are spread over the whole turn instead of crowded near the maximum where the curve barely changes.")
      :("ولأن جيب التمام مسطّح قرب قمته وحاد في منتصف هبوطه، يُختبر القانون بأحدّ صورة عند الزوايا الوسيطة، وتُوزّع الإعدادات على الدورة كلها بدل ازدحامها قرب الأقصى حيث المنحنى بالكاد يتغير.");
  }else if(kind==="diode"||kind==="sigmoid"||kind==="plateau"||kind==="stepDown"||kind==="friction"||kind==="multi"||kind==="devcurve"||kind==="lineCross"){
    t=en?"Reading the graph: the characteristic curve":"قراءة الرسم: منحنى الخاصية";
    p1=en?("The graph of "+Y+" against "+X+" is a characteristic curve, not a straight line: its shape is the result. Each region of the curve is a different physical regime, and the extracted quantity is read from the feature the working equation names, a threshold, a knee, a plateau, or a crossing point, not from a slope fitted blindly across the whole curve.")
      :("رسم "+Y+" ضد "+X+" منحنى خاصية لا خط مستقيم: شكله هو النتيجة. كل منطقة من المنحنى نظام فيزيائي مختلف، والكمية المستخرجة تُقرأ من السمة التي تسميها معادلة العمل، عتبة أو ركبة أو هضبة أو نقطة تقاطع، لا من ميل يُطابَق أعمى عبر المنحنى كله.");
    p2=en?("Settings are therefore concentrated where the curve bends, because that is where the information lives, with enough points on the flat regions to prove they are flat. A curve drawn from points in one region only can look like any law at all, which is why the whole range is swept before the feature is read.")
      :("لذلك تُركّز الإعدادات حيث ينحني المنحنى، لأن هناك تعيش المعلومة، مع نقاط كافية على المناطق المسطّحة لإثبات أنها مسطّحة. منحنى مرسوم من نقاط في منطقة واحدة قد يشبه أي قانون، ولهذا يُمسح المدى كله قبل قراءة السمة.");
  }else{
    t=en?"Reading the graph":"قراءة الرسم البياني";
    p1=en?("The graph of "+Y+" against "+X+" turns the table of readings into a shape the eye can judge. Points that follow the expected shape confirm the law; a point off the shape is a reading to be investigated, with its cause named, not a point to be quietly dropped.")
      :("رسم "+Y+" ضد "+X+" يحوّل جدول القراءات إلى شكل تحكم عليه العين. النقاط التي تتبع الشكل المتوقع تؤكد القانون؛ والنقطة الخارجة عن الشكل قراءة تُحقَّق وسببها يُسمّى، لا نقطة تُسقَط بهدوء.");
    p2=en?("The extracted quantity is read from the whole set of points together, so that the resolution error of each reading is shared over all of them. Settings spread over the full range fix the shape far more firmly than settings crowded in one corner.")
      :("الكمية المستخرجة تُقرأ من مجموعة النقاط كلها معًا، فيتوزع خطأ أصغر تدريج في كل قراءة عليها جميعًا. والإعدادات الموزعة على المدى الكامل تثبّت الشكل بأقوى بكثير من إعدادات مزدحمة في ركن واحد.");
  }
  return [t,[p1,p2]];
}

/* measurement-discipline subsection, parameterised by the axes */
function measureSec(x,y){
  var en=EN();
  var X=x||(en?"the setting":"الإعداد"), Y=y||(en?"the reading":"القراءة");
  var t=en?"Measurement discipline in this experiment":"انضباط القياس في هذه التجربة";
  var p1=en?("Every reading of "+Y+" is written exactly as the instrument shows it, to its least count and no finer: digits beyond the least count are invention, not precision. The setting "+X+" is changed by hand over well-spread values, because a result extracted from a wide span survives the error of any single reading, while a result from a narrow cluster is overturned by one. Repeating a setting does not add information about the law, which is why repeated settings are excluded with their cause named.")
    :("كل قراءة من "+Y+" تُكتب كما يعرضها الجهاز بالضبط، حتى أصغر تدريج فيه ولا أدق: أرقام بعد أصغر تدريج اختراع لا دقة. والإعداد "+X+" يُغيَّر باليد على قيم متباعدة، لأن نتيجة مستخرجة من مدى واسع تنجو من خطأ أي قراءة مفردة، بينما نتيجة من عنقود ضيق يقلبها خطأ واحد. وتكرار الإعداد نفسه لا يضيف معلومة عن القانون، ولهذا تُستبعد الإعدادات المكررة وسببها مسمّى.");
  var p2=en?("Two kinds of error must be kept apart. Random error scatters the points around the expected shape and is beaten by many spread readings and a fitted line. Systematic error shifts every point the same way, a wrong zero, a mis-stated value, a scale read from the wrong mark, and no amount of repetition removes it; it is found by the checks built into the graph, the origin, the intercept, the symmetry, and by asking whether the extracted value is physically reasonable before it is compared with the accepted one.")
    :("نوعا الخطأ يجب فصلهما. الخطأ العشوائي يشتّت النقاط حول الشكل المتوقع ويُهزم بقراءات كثيرة متباعدة وخط مطابقة. والخطأ المنهجي يزيح كل نقطة في الاتجاه نفسه، صفر خاطئ أو قيمة معلنة غير صحيحة أو تدريج قُرئ من علامة غير علامته، ولا يزيله أي تكرار؛ يُكتشف بالفحوص المدمجة في الرسم، الأصل والمقطع والتماثل، وبسؤال هل القيمة المستخرجة معقولة فيزيائيًا قبل مقارنتها بالمقبولة.");
  return [t,[p1,p2]];
}

/* generic common-mistakes subsection */
function mistakesSec(kind,x,y){
  var en=EN();
  var X=x||(en?"the horizontal quantity":"الكمية الأفقية");
  var Y=y||(en?"the vertical quantity":"الكمية الرأسية");
  var t=en?"Common mistakes and how they show":"أخطاء شائعة وكيف تظهر";
  var slopeKind=["line0","lineNeg","lineInt","lineC","slope1","lineCross"].indexOf(kind)>=0;
  var p1=slopeKind
    ?(en?("The first mistake is computing the result from one row: a single pair of "+X+" and "+Y+" carries its full reading error into the answer, while the slope of the fitted line shares the errors of all rows. The second is taking the slope from two neighbouring points, where a small reading error is a large fraction of a small rise. The third is swapping the axes, which inverts the slope and produces a quantity with the wrong units; the units of the slope are always checked against the working equation before any number is reported.")
      :("الخطأ الأول حساب النتيجة من صف واحد: زوج واحد من "+X+" و"+Y+" يحمل خطأ قراءته كاملًا إلى الجواب، بينما ميل خط المطابقة يوزّع أخطاء الصفوف كلها. والثاني أخذ الميل من نقطتين متجاورتين، حيث خطأ قراءة صغير كسر كبير من ارتفاع صغير. والثالث تبديل المحورين، فينقلب الميل وتخرج كمية بوحدات خاطئة؛ وحدات الميل تُفحص دائمًا ضد معادلة العمل قبل إبلاغ أي رقم."))
    :(en?("The first mistake is reading the feature of the curve, its peak, minimum, threshold or plateau, from a single point: the feature is located by the points around it, on both sides, never by one reading. The second is sweeping only part of the range and mistaking a local shape for the whole law. The third is mixing the units of "+X+" and "+Y+" when the extracted quantity is computed; the units are checked against the working equation before any number is reported.")
      :("الخطأ الأول قراءة سمة المنحنى، قمته أو حده الأدنى أو عتبته أو هضبته، من نقطة واحدة: السمة تُحدَّد بالنقاط حولها على الجانبين، لا بقراءة واحدة أبدًا. والثاني مسح جزء من المدى فقط واعتبار شكل محلي قانونًا كاملًا. والثالث خلط وحدات "+X+" و"+Y+" عند حساب الكمية المستخرجة؛ الوحدات تُفحص ضد معادلة العمل قبل إبلاغ أي رقم."));
  var p2=en?("A result far from the accepted value is not repaired by adjusting readings. The table is re-read for a copied digit, the settings for a repeated or mis-set value, and the graph for a point off the shape; the cause, when found, is named, and the measurement is repeated honestly.")
    :("نتيجة بعيدة عن المقبولة لا تُصلَح بتعديل القراءات. الجدول يُعاد قراءته بحثًا عن رقم منسوخ خطأ، والإعدادات عن قيمة مكررة أو مضبوطة خطأ، والرسم عن نقطة خارجة عن الشكل؛ والسبب حين يوجد يُسمّى، والقياس يُعاد بصدق.");
  return [t,[p1,p2]];
}

function secHTML(sec,num){
  var h=subH(num,sec[0]);
  sec[1].forEach(function(p){h+="<p>"+rich(p)+"</p>";});
  return h;
}

/* ================= enrich experiments 1-100 ================= */
function thEntry(n){
  var layers=["__OPT_TH","__HM_TH","__NW_TH","__FM_TH","__EM_TH"];
  for(var i=0;i<layers.length;i++){
    var o=window[layers[i]];
    if(o&&o[n])return o[n];
  }
  return null;
}
function enrichHTML(e,html){
  var en=EN(), entry=thEntry(e.n);
  var doc=new DOMParser().parseFromString(html,"text/html");
  var root=doc.body.querySelector(".thdoc")||doc.body;
  /* logo exactly once visible: one light + one dark img, CSS shows one */
  var head=root.querySelector(".thdoc-head");
  if(head&&!head.querySelector("img.lg-l")){
    head.insertAdjacentHTML("afterbegin",logoImgs());
  }
  var pilot=window.__PILOT_TH&&window.__PILOT_TH[e.n];
  if(pilot&&root.querySelectorAll("h4.thsub-h").length<5){
    var g=pilot.graph||{};
    var extra=secHTML(measureSec(en?g.xEn:g.xAr,en?g.yEn:g.yAr),90);
    var heads0=root.querySelectorAll("h3.thsec-h"),target0=null;
    heads0.forEach(function(h){var num=h.querySelector(".thnum");
      if(num&&num.textContent.trim()==="5")target0=h;});
    if(target0)target0.insertAdjacentHTML("beforebegin",extra);
    var subs0=root.querySelectorAll("h4.thsub-h .thsub-num");
    subs0.forEach(function(el,i){el.textContent="4."+(i+1);});
  }
  if(entry&&!pilot){
    var kind=entry.graph, x=en?entry.xEn:entry.xAr, y=en?entry.yEn:entry.yAr;
    var base=wc(flat(en?entry.en:entry.ar));
    var secs=[graphSec(kind,x,y)];
    var added=wc(flat(secs));
    var plus=en?((typeof TH_PLUS_EN!=="undefined")?TH_PLUS_EN[e.n]:null)
               :((typeof TH_PLUS!=="undefined")?TH_PLUS[e.n]:null);
    var th=en?((typeof THEORY_EN!=="undefined")?THEORY_EN[e.n]:null)
             :((typeof THEORY!=="undefined")?THEORY[e.n]:null);
    if(e.n>=61&&e.n<=92&&plus&&plus.a){
      secs.push([en?"Where this is used":"أين يُستعمل هذا",[plus.a]]);
      added+=wc(plus.a);
      if(plus.m){secs.push([en?"Common mistakes":"أخطاء شائعة",[plus.m]]);added+=wc(plus.m);}
    }else if(e.n>=95&&th&&th.a){
      secs.push([en?"Assumptions and limits of the law":"افتراضات القانون وحدوده",[th.a]]);
      added+=wc(th.a);
      if(th.m){secs.push([en?"Common mistakes":"أخطاء شائعة",[th.m]]);added+=wc(th.m);}
    }else{
      secs.push(mistakesSec(kind,x,y));added+=wc(flat(secs[secs.length-1]));
    }
    if(base+added<800||secs.length<3){
      var ms=measureSec(x,y);secs.push(ms);added+=wc(flat(ms));
    }
    if(base+added<800){
      var gs2=mistakesSec(kind,x,y);
      if(secs[1][0]!==gs2[0]){secs.push(gs2);added+=wc(flat(gs2));}
    }
    /* insert before section 5 heading */
    var heads=root.querySelectorAll("h3.thsec-h");
    var target=null;
    heads.forEach(function(h){
      var num=h.querySelector(".thnum");
      if(num&&num.textContent.trim()==="5")target=h;
    });
    var insert=secs.map(function(s,i){return secHTML(s,90+i);}).join("");
    if(target)target.insertAdjacentHTML("beforebegin",insert);
    else root.insertAdjacentHTML("beforeend",insert);
    /* renumber theory subsections sequentially */
    var subs=root.querySelectorAll("h4.thsub-h .thsub-num");
    subs.forEach(function(el,i){el.textContent="4."+(i+1);});
  }
  return root.outerHTML;
}

/* ================= experiments 101-120: full rich document ================= */
function graphSVG(cfg,en){
  var x0=84,y0=252,x1=592,y1=44,s="";
  var INK="var(--ink)",MUT="var(--muted)",TEAL="var(--teal-d)",AMB="var(--amber)";
  function ln(a,b,c,d,col,w,dash){return '<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+col+'" stroke-width="'+(w||1.8)+'"'+(dash?' stroke-dasharray="5 4"':"")+'/>';}
  function tx(x,y,t,anchor,col,size){return '<text x="'+x+'" y="'+y+'" font-size="'+(size||14)+'" fill="'+(col||INK)+'" text-anchor="'+(anchor||"middle")+'">'+esc(t)+'</text>';}
  s+=ln(x0,y0,x1,y0,INK)+ln(x0,y0,x0,y1,INK);
  for(var i=1;i<=5;i++){var gx=x0+(x1-x0)*i/5,gy=y0-(y0-y1)*i/5;
    s+=ln(gx,y0,gx,y1,MUT,.7)+ln(x0,gy,x1,gy,MUT,.7)+ln(gx,y0,gx,y0+6,INK,1.4)+ln(x0-6,gy,x0,gy,INK,1.4);}
  var kind="line",slope=1;
  try{
    var sm=cfg.samples[0],S=cfg.settings;
    var pA=cfg.pt({x:S[0],read:cfg.trueRead(sm,S[0])},sm);
    var pB=cfg.pt({x:S[S.length-1],read:cfg.trueRead(sm,S[S.length-1])},sm);
    slope=(pB.y-pA.y)/(pB.x-pA.x);
  }catch(err){}
  if(cfg.n===118)kind="peak";
  else if(cfg.n===106)kind="step";
  else if(cfg.n===104)kind="plateau";
  if(kind==="peak"){
    var p="M"+x0+","+y0+" ";
    for(var px=x0;px<=x1;px+=4){var u=(px-(x0+x1)/2)/86;
      var py=y0-190/Math.sqrt(Math.pow(1-Math.pow((px-x0)/(x1-x0)*1.6,2),2)+0.03);
      py=Math.max(y1+8,Math.min(y0,py));p+="L"+px+","+py.toFixed(1)+" ";}
    s+='<path d="'+p+'" fill="none" stroke="'+TEAL+'" stroke-width="2.6"/>'
      +ln((x0+x1)/2,y0,(x0+x1)/2,y1+18,MUT,1.3,1)
      +tx((x0+x1)/2,y1+6,"f₀",null,TEAL,15);
  }else if(kind==="step"){
    s+='<path d="M'+x0+','+(y0-30)+' L'+(x0+120)+','+(y0-30)+' L'+(x0+120)+','+(y1+50)
      +' L'+(x0+250)+','+(y1+50)+' L'+(x0+250)+','+(y0-30)+' L'+(x1-30)+','+(y0-30)
      +'" fill="none" stroke="'+TEAL+'" stroke-width="2.6"/>'
      +tx(330,84,en?"output 0 or 1 at each combination":"الخرج 0 أو 1 عند كل تركيبة",null,TEAL,14);
  }else if(kind==="plateau"){
    var q="M"+x0+","+y0+" ";
    for(var qx=x0;qx<=x1;qx+=4){var t=(qx-x0)/(x1-x0);
      var qy=y0-185*Math.min(1,t*1.55);q+="L"+qx+","+qy.toFixed(1)+" ";}
    s+='<path d="'+q+'" fill="none" stroke="'+TEAL+'" stroke-width="2.6"/>'
      +ln(x0+330,y0-185,x1-20,y0-185,AMB,1.4,1)
      +tx(430,y0-200,en?"saturation limit":"حد التشبع",null,AMB,14)
      +tx(220,120,en?"linear region: slope is the gain":"المنطقة الخطية: الميل هو الكسب",null,TEAL,14);
  }else if(slope<0){
    s+=ln(x0+16,y1+34,x1-46,y0-40,TEAL,2.6)
      +ln(300,120,452,120,MUT,1.5,1)+ln(452,120,452,182,MUT,1.5,1)
      +tx(376,108,"Δx",null,MUT,14)+tx(464,156,"Δy","start",MUT,14)
      +tx(330,84,en?"best-fit line, negative slope":"خط أفضل مطابقة بميل سالب",null,TEAL,14);
  }else{
    s+=ln(x0,y0-6,x1-46,y1+30,TEAL,2.6)
      +ln(300,182,452,182,MUT,1.5,1)+ln(452,182,452,118,MUT,1.5,1)
      +tx(376,204,"Δx",null,MUT,14)+tx(464,154,"Δy","start",MUT,14)
      +tx(330,84,en?"best-fit line through the readings":"خط أفضل مطابقة عبر القراءات",null,TEAL,14);
  }
  s+=tx((x0+x1)/2,292,en?cfg.graph.xEn:cfg.graph.xAr,null,INK,14);
  s+='<text x="26" y="'+((y0+y1)/2)+'" font-size="14" fill="'+INK
    +'" text-anchor="middle" transform="rotate(-90 26 '+((y0+y1)/2)+')">'
    +esc(en?cfg.graph.yEn:cfg.graph.yAr)+'</text>';
  return '<svg viewBox="0 0 640 306" role="img" aria-hidden="true">'+s+'</svg>';
}
function apparatusSVG(cfg,en){
  var INK="var(--ink)",MUT="var(--muted)",TEAL="var(--teal-d)",AMB="var(--amber)";
  function tx(x,y,t,anchor,col,size){return '<text x="'+x+'" y="'+y+'" font-size="'+(size||13)+'" fill="'+(col||INK)+'" text-anchor="'+(anchor||"middle")+'">'+esc(t)+'</text>';}
  function bx(x,y,w,h,label,sub){
    return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="none" stroke="'+INK+'" stroke-width="1.8"/>'
      +tx(x+w/2,y+28,label,null,INK,13)
      +(sub?tx(x+w/2,y+h-16,sub,null,MUT,11.5):"");}
  function ar(x1,y1,x2,y2,col){
    var a=Math.atan2(y2-y1,x2-x1);
    return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(col||TEAL)+'" stroke-width="2.4"/>'
      +'<path d="M'+x2+','+y2+' L'+(x2-11*Math.cos(a-.42))+','+(y2-11*Math.sin(a-.42))
      +' L'+(x2-11*Math.cos(a+.42))+','+(y2-11*Math.sin(a+.42))+' Z" fill="'+(col||TEAL)+'"/>';}
  var s="";
  s+=bx(36,96,150,92,en?cfg.setTitleEn:cfg.setTitleAr,
        cfg.fmtX(cfg.settings[0])+" … "+cfg.fmtX(cfg.settings[cfg.settings.length-1]));
  s+=ar(186,142,252,142);
  s+=bx(252,82,168,120,en?"Bench / sample":"المنصة / العينة",
        (cfg.samples.map(function(sm){return en?sm.nameEn:sm.nameAr;}).join(" · ")).slice(0,34));
  s+=ar(420,142,486,142);
  s+=bx(486,96,150,92,cfg.readTitle,cfg.readUnit+" · LC "+cfg.res);
  s+=tx(320,246,en?"You set the bench by hand, read the instrument by eye, and type the reading yourself."
                   :"تضبط المنصة بيدك، وتقرأ الجهاز بعينك، وتكتب القراءة بنفسك.",null,MUT,13);
  s+=ar(320,262,320,292,AMB);
  s+=bx(190,292,260,44,en?"Table → graph → extraction":"جدول ← رسم ← استخراج",null);
  return '<svg viewBox="0 0 640 356" role="img" aria-hidden="true">'+s+'</svg>';
}
function doc101(e,cfg){
  var en=EN(), ins=cfg.instr, th=cfg.theory, prep=cfg.prep||{};
  var need=cfg.need||6;
  var title=en?cfg.titleEn:cfg.titleAr;
  var lab=en?((typeof LAB_EN!=="undefined"&&LAB_EN[e.lab])||cfg.lab):cfg.lab;
  var brand=(en?"Orbita · ":"أوربيتا · ")+lab+" · "+cfg.bookTag;
  var aim=en?ins.aimEn:ins.aimAr;
  var sampleNames=cfg.samples.map(function(sm){return en?sm.nameEn:sm.nameAr;}).join(en?", ":"، ");
  var tools=en?[
      "Three samples on the bench: "+sampleNames+". Completing any one of them meets the goal, and each keeps its own rows.",
      "The bench power switch, in the scene or in the side menu; with the power off the instrument shows nothing and recording is refused with its cause named.",
      (cfg.setTitleEn)+" stepped by hand from "+cfg.fmtX(cfg.settings[0])+" to "+cfg.fmtX(cfg.settings[cfg.settings.length-1])+", from the scene pads, by dragging, or from the side menu.",
      "The instrument display, read by eye to the nearest "+cfg.res+" "+cfg.readUnit+"; this display is the only source of readings.",
      "The typing keypad: you type the reading exactly as you read it, and it is recorded exactly as typed.",
      "The readings table and the graph of "+cfg.graph.yEn+" against "+cfg.graph.xEn+", drawn from your own rows."]
    :[
      "ثلاث عينات على المنصة: "+sampleNames+". إكمال أي واحدة منها يحقق الهدف، ولكل عينة صفوفها المحفوظة.",
      "مفتاح طاقة المنصة، في المشهد أو في القائمة الجانبية؛ والطاقة مطفأة لا يعرض الجهاز شيئًا ويُرفض التسجيل وسببه مسمّى.",
      cfg.setTitleAr+" يُضبط باليد من "+cfg.fmtX(cfg.settings[0])+" إلى "+cfg.fmtX(cfg.settings[cfg.settings.length-1])+"، من وسادات المشهد أو بالسحب أو من القائمة الجانبية.",
      "شاشة الجهاز، تُقرأ بالعين لأقرب "+cfg.res+" "+cfg.readUnit+"؛ هذه الشاشة هي مصدر القراءات الوحيد.",
      "كيباد الكتابة: تكتب القراءة كما قرأتها بالضبط، وتتسجل كما كتبتها بالضبط.",
      "جدول القراءات ورسم "+cfg.graph.yAr+" ضد "+cfg.graph.xAr+"، يُرسمان من صفوفك أنت."];
  var steps=en?ins.stepsEn:ins.stepsAr;
  var figcap=en?cfg.ariaEn:cfg.ariaAr;
  var secs=[];
  secs.push([en?"The physical idea":"الفكرة الفيزيائية",
    [en?ins.ideaEn:ins.ideaAr, en?th.sEn:th.sAr]]);
  secs.push([en?"Derivation, step by step":"الاشتقاق خطوة خطوة",
    [en?th.derEn:th.derAr, ["eq",th.fx||cfg.formula],
     en?th.fpEn:th.fpAr]]);
  secs.push([en?"Symbols, stated values and limits":"الرموز والقيم المعلنة والحدود",
    [en?th.dEn:th.dAr, en?th.aEn:th.aAr]]);
  secs.push([en?"The working equation and the extraction":"معادلة العمل والاستخراج",
    [(en?prep.princEn:prep.princAr)||"", en?ins.extractEn:ins.extractAr,
     en?ins.worksEn:ins.worksAr].filter(Boolean)]);
  var gsec=graphSec(cfg.n===118?"peak":(cfg.n===106?"step":(cfg.n===104?"plateau":"line0")),
                    en?cfg.graph.xEn:cfg.graph.xAr, en?cfg.graph.yEn:cfg.graph.yAr);
  secs.push(gsec);
  secs.push([en?"Common mistakes":"أخطاء شائعة",
    [en?ins.watchEn:ins.watchAr, en?th.mEn:th.mAr]]);
  var h='<div class="thdoc">';
  h+='<div class="thdoc-head">'+logoImgs()
    +'<div class="thdoc-brand">'+esc(brand)+'</div>'
    +'<div class="thdoc-title">'+(en?"Experiment ":"تجربة ")+e.n+": "+esc(title)+'</div></div>';
  h+=secH(1,en?"Aim":"الهدف (Aim)")+"<p>"+rich(aim)+"</p>";
  h+=secH(2,en?"Tools":"الأدوات (Tools)")+'<ul class="thtools">'
    +tools.map(function(t){return "<li>"+rich(t)+"</li>";}).join("")+"</ul>";
  h+=secH(3,en?"Steps":"الخطوات (Steps)")+'<ol class="thsteps thsteps-pilot">'
    +steps.map(function(t,i){return '<li><span class="thstep-n">'+(i+1)+'.</span><span class="thstep-t">'+rich(t)+"</span></li>";}).join("")+"</ol>";
  h+='<figure class="thfig2">'+apparatusSVG(cfg,en)
    +"<figcaption><b>"+(en?"Figure 1.":"شكل 1.")+"</b> "+rich(figcap)+"</figcaption></figure>";
  h+=secH(4,en?"Theory":"النظرية (Theory)");
  var eqN=0;
  secs.forEach(function(sec,i){
    h+=subH(i+1,sec[0]);
    sec[1].forEach(function(b){
      if(typeof b==="string"){if(b)h+="<p>"+rich(b)+"</p>";}
      else if(b[0]==="eq"){eqN++;h+=eqHTML(b[1],eqN);}
    });
  });
  h+=secH(5,en?"Experimentally":"عمليًا (Experimentally)");
  h+="<p>"+rich(en
    ?("Readings are taken at at least "+need+" different settings spread over the whole range. "+cfg.gateHintEn+" The readings are recorded in Table 1.")
    :("تؤخذ القراءات عند "+need+" إعدادات مختلفة على الأقل موزعة على المدى كله. "+cfg.gateHintAr+" وتُسجَّل القراءات في جدول 1."))+"</p>";
  var cols=(en?cfg.colsEn:cfg.colsAr).filter(function(c){return c&&c.trim();});
  h+='<p class="thtab-cap"><b>'+(en?"Table 1.":"جدول 1.")+"</b> "
    +rich(en?(cfg.graph.yEn+" at each "+cfg.setTitleEn.toLowerCase()+" setting.")
             :(cfg.graph.yAr+" عند كل إعداد من "+cfg.setTitleAr+"."))+"</p>";
  h+='<table class="thtab"><thead><tr>'
    +cols.map(function(c){return "<th>"+rich(c)+"</th>";}).join("")
    +"</tr></thead><tbody>";
  var rows=Math.min(cfg.settings.length,need+2);
  for(var r=0;r<rows;r++){
    h+="<tr>"+cols.map(function(){return "<td></td>";}).join("")+"</tr>";
  }
  h+="</tbody></table>";
  h+='<p class="thnote">'+rich(en
    ?("The cells are empty for your own readings as you read and typed them"+cfg.tableEn)
    :("الخلايا فارغة لقراءاتك أنت كما قرأتها وكتبتها"+cfg.tableAr))+"</p>";
  h+="<p>"+rich(en?ins.movesEn:ins.movesAr)+"</p>";
  h+='<figure class="thfig2">'+graphSVG(cfg,en)
    +"<figcaption><b>"+(en?"Figure 2.":"شكل 2.")+"</b> "
    +rich(en?("The expected graph of "+cfg.graph.yEn+" against "+cfg.graph.xEn
               +" from the recorded readings. The shape is the law made visible, and the extracted quantity is read from it as the working equation states.")
             :("الرسم المتوقع لـ"+cfg.graph.yAr+" ضد "+cfg.graph.xAr
               +" من القراءات المسجلة. الشكل هو القانون وقد صار مرئيًا، والكمية المستخرجة تُقرأ منه كما تنص معادلة العمل."))
    +"</figcaption></figure>";
  h+="<p>"+rich(en?cfg.gateHintEn:cfg.gateHintAr)+"</p>";
  h+=secH(6,en?"Conclusion":"الاستنتاج (Conclusion)");
  h+="<p>"+rich(en
    ?("The goal was met from the student's own readings: "+ins.aimEn+" The extracted value is compared with the accepted value for the sample at extraction, with its percentage error and grading out of 100.")
    :("تحقق الهدف من قراءات الطالب نفسه: "+ins.aimAr+" والقيمة المستخرجة تُقارن بالمقبولة للعينة عند الاستخراج، مع نسبة خطأها وتصحيحها من 100."))+"</p>";
  h+="<p>"+rich(en
    ?("There are three main sources of error. First, reading the instrument below its least count of "+cfg.res+" "+cfg.readUnit+" invents digits the bench never showed. Second, settings crowded in one part of the range leave the graph shape unfixed, however careful each reading. Third, recording with the power off, repeating a setting, or typing a value other than the one displayed puts a false point in the table; the bench excludes such rows with their cause named, and the cause is read, not ignored.")
    :("هناك ثلاثة مصادر رئيسية للخطأ. أولًا، قراءة الجهاز أدق من أصغر تدريج فيه، "+cfg.res+" "+cfg.readUnit+"، تخترع أرقامًا لم يعرضها الجهاز أصلًا. ثانيًا، إعدادات مزدحمة في جزء واحد من المدى تترك شكل الرسم غير مثبت، مهما دقّت كل قراءة. ثالثًا، التسجيل والطاقة مطفأة أو تكرار إعداد أو كتابة قيمة غير المعروضة يضع نقطة كاذبة في الجدول؛ المنصة تستبعد هذه الصفوف وسببها مسمّى، والسبب يُقرأ لا يُتجاهل."))+"</p>";
  h+="<p>"+rich(en
    ?("The accuracy of this experiment therefore depends mainly on two things: settings spread over the whole range, and readings typed exactly as displayed. The graph then takes the shape the law predicts, and the extracted quantity comes from all the points together, not from one fortunate row.")
    :("دقة هذه التجربة إذن تتوقف أساسًا على أمرين: إعدادات موزعة على المدى كله، وقراءات مكتوبة كما عُرضت بالضبط. عندها يأخذ الرسم الشكل الذي يتنبأ به القانون، وتأتي الكمية المستخرجة من النقاط كلها معًا، لا من صف واحد محظوظ."))+"</p>";
  h+="</div>";
  return h;
}

/* ================= wrap theoryBlock LAST ================= */
if(typeof theoryBlock==="function"){
  var _finalPrev=theoryBlock;
  theoryBlock=function(e,forPrint){
    try{
      if(e&&e.n>=101&&e.n<=120){
        var cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===e.n;});
        if(cfg)return doc101(e,cfg);
      }
      var html=_finalPrev(e,forPrint);
      if(e&&e.n>=1&&e.n<=100&&typeof html==="string"&&html.indexOf("thdoc")>=0){
        return enrichHTML(e,html);
      }
      return html;
    }catch(err){
      return _finalPrev(e,forPrint);
    }
  };
  try{
    if(typeof curExp!=="undefined"&&curExp){
      var tb=document.getElementById("theoryBody");
      if(tb)tb.innerHTML=theoryBlock(curExp,false);
    }
    if(typeof renderTheory==="function"){
      var ts=document.getElementById("thSearch");
      renderTheory(ts?ts.value.trim():"");
    }
  }catch(err){/* refresh is a courtesy, never a blocker */}
}
})();
