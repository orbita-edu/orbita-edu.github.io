
"use strict";
/* The Exp 62 bench builder and paint path (buildPrBench,
   paintPrData) moved to labs/exp62.v1.js with the rest of the
   prism engine; the descriptor below stays in the monolith,
   as Experiment 83's descriptor does. */

/* ---------- Batch 23 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 62: THE GLASS PRISM, rebuilt to the flagship
     paradigm of experiments 83 to 86: one unified workspace
     (the realistic spectrometer scene and a slim toolbar whose
     record button follows the current target), the readings
     table as an overlay panel behind the table button, and
     the graph and extraction below the workspace, updating
     automatically. The shipped method, generator values,
     gates, tolerances and scoring are kept exactly: the apex
     angle is measured from the two face reflections on the
     telescope vernier (0.1 degree), then the minimum deviation
     is hunted by hand on the prism table fine vernier (0.1
     degree steps) from three different starting orientations,
     with survey points noted along the way; the extraction is
     the mean of the three per-hunt indices against the true
     index of the glass. The samples rule of the flagship
     paradigm applies to the prisms: the tray holds three
     prism samples from the generator range (three different
     glasses of the four calibrated glasses, with the three
     whole-degree apex values 59, 60 and 61 between them, in an
     order that changes every session), each keeping its own
     preserved face readings, survey points, hunts, graph and
     extraction, its glass and true apex hidden until its
     extraction, and completing any one sample satisfies the
     goal. Direct manipulation only: the telescope and the
     prism table are dragged by hand around the pivot, the
     power switch, the shutter, the targets and the hunt starts
     are tapped in the scene; there are no sliders and no typed
     readings anywhere, and every record captures the standing
     telescope angle itself, the very angle the magnified
     circle and vernier strip in the scene draws. Generation
     audit over the full generatable space, run at build time
     against the shipped extractor: every glass crossed with
     every apex (12 combinations), the apex read exactly (its
     targets are whole degrees on the 0.1 degree vernier) and
     the bottom hunted on the 0.1 degree table grid from each
     start, gives a worst extracted index error of 0.04
     percent, inside the standing 3.5 percent rule, and the
     ray emerges at every hunt start in every combination. */
  62:{
    n:62,kind:"bench",
    formula:"n = \\frac{\\sin\\left(\\dfrac{A + D_m}{2}\\right)}{\\sin\\left(\\dfrac{A}{2}\\right)}",
    init(session){
      const perm=(a)=>{for(let i=a.length-1;i>0;i--){const j=ri(0,i),t2=a[i];a[i]=a[j];a[j]=t2;}return a;};
      const glasses=perm([0,1,2,3]),apexes=perm([59,60,61]);
      const mk=s=>({gi:glasses[s],glassN:LAB_PRISM.GLASSES[glasses[s]].n,A:apexes[s],target:"f1",tel:0,rho:2,hunt:null,T1:null,T2:null,survey:{},rows:[]});
      session.bench={ix:0,tblOpen:false,sel:"tel",power:false,shutter:false,samples:[mk(0),mk(1),mk(2)]};
    },
    instructions:{
      ar:{
        aim:"تقيس معامل انكسار زجاج منشور بمطياف: تقيس زاوية رأس العينة A بنفسك من انعكاس وجهيها على ورنية التلسكوب، وتصطاد أصغر انحراف Dm بيدك من ثلاث بدايات مختلفة لطاولة المنشور، وتستخرج n من متوسط صيودك بالصيغة المعلنة وتقارنه بمعامل انكسار الزجاج الحقيقي عند الاستخراج. إكمال أي عينة واحدة يحقق الهدف.",
        idea:"شعاع يعبر منشورًا ينكسر عند وجهيه فينحرف عن اتجاهه الأصلي بزاوية δ = i1 + i2 − A. وبتدوير المنشور تتغير زاوية السقوط فيهبط الانحراف إلى قاع وحيد ثم يصعد: هذا القاع هو أصغر انحراف Dm، ويحدث عند مسار متماثل تمامًا داخل المنشور (i1 = i2 وr1 = r2 = A/2)، وعنده يعطي قانون سنل معامل الانكسار بصيغة مغلقة: n = sin((A + Dm)/2) / sin(A/2). فكل ما تحتاجه قراءتان على الورنية: زاوية الرأس A من انعكاس الوجهين (نصف الفرق بين موضعي التلسكوب)، وDm من موضع التلسكوب عند القاع. وعلى هذه المنصة يُحسب الانحراف عند كل موضع للطاولة بقانون سنل نفسه، فالقاع الذي تصطاده حقيقي لا مرسوم.",
        steps:[
          "انظر إلى صينية المناشير أعلى يسار مساحة العمل: عليها ثلاث عينات وحالة كل منها، وزجاج كل عينة وزاوية رأسها الحقيقية مخفيان عنك حتى استخراجها. اضغط أي عينة لتصير هي قيد القياس، فلكل عينة قراءتاها وصيودها واستخراجها المحفوظة كما تركتها، وإكمال أي عينة واحدة يكفي هدف التجربة. ابدأ بالعينة المركبة الآن.",
          "شغّل مصدر الضوء بضغط مفتاح الطاقة على المسدد في المشهد، ثم افتح الغالق بضغط ذراعه الحمراء بجانب فم المسدد: الغالق مغلقًا لا يصل أي شعاع إلى المنشور ولا يُقبل أي تسجيل، والمصدر مطفأً لا شعاع أصلًا والمنظر مظلم.",
          "ابدأ بزاوية الرأس: اختر هدف «انعكاس الوجه الأول» من القائمة الجانبية، واسحب التلسكوب بيدك حول محور الدائرة حتى يجلس خط الانعكاس تمامًا على شعيرة التصويب في منظر التلسكوب أعلى يمين المشهد، واقرأ الزاوية على الدائرة والورنية المكبرين أسفل المشهد المرسومين عند موضع وقوف التلسكوب نفسه، ثم اضغط زر التسجيل. كرر مع هدف «انعكاس الوجه الثاني». زاوية رأسك A هي نصف الفرق بين القراءتين وتظهر في جدول القراءات. ويمكنك أيضًا الضغط على التلسكوب لتحديده ثم تحريكه بأسهم لوحة المفاتيح 0.1 درجة في كل ضغطة.",
          "اختر هدف «الشعاع المنحرف» من القائمة الجانبية، ثم اختر إحدى بدايات الصيد الثلاث منها: ينتقل المنشور إلى اتجاه البداية على ورنية الطاولة، ومن هناك يبدأ صيدك.",
          "اصطد القاع بيدك: اسحب طاولة المنشور بيدك حول المحور خطوة صغيرة على ورنيتها الدقيقة (خطوات 0.1 درجة)، واتبع الشعاع المنحرف بسحب التلسكوب حتى يجلس خطه على الشعيرة، واضغط زر التسجيل فيسجل نقطة مسح بزاوية السقوط والانحراف الواقفين. كرر: الانحراف الذي تقرؤه على التلسكوب يتناقص خطوة بعد خطوة، ثم يقف، ثم ينعكس متزايدًا. ارجع إلى موضع أصغر قراءة: هذا هو القاع، وعنده يتحول زر التسجيل إلى تسجيل أصغر انحراف Dm لهذا الصيد.",
          "عند القاع والخط على الشعيرة اضغط زر تسجيل Dm: يحفظ الصف Dm ومعامل الانكسار n المحسوب منه بزاوية رأسك المقاسة. المنصة لا تقبل تسجيل Dm إلا عند موضع قاع حقيقي عند خطوة الورنية، أي الموضع الذي يكبر عنده الانحراف في الاتجاهين معًا.",
          "كرر الصيد من البدايتين الباقيتين حتى تكتمل ثلاثة صفوف لهذه العينة، ثم انظر أسفل مساحة العمل: منحنى الانحراف مقابل زاوية السقوط من نقاط مسحك وصفوفك وقاعه المعلَّم، وقيم n الثلاث ومتوسطها بخطواته الصريحة، وزجاج العينة الحقيقي الذي يُكشف عند الاستخراج ونسبة خطئك. وحين تكتمل أي عينة يظهر زر إنهاء التجربة وحفظ النتيجة في استخراجها: ركّب العينة المكتملة التي تريد اعتماد نتيجتها ثم اضغطه."
        ],
        extract:"من قراءتي الانعكاس تحسب المنصة زاوية رأسك A = |الفرق| / 2 أمامك في الجدول. ولكل صيد تحسب n من Dm التي سجلتها وزاوية رأسك بالصيغة n = sin((A + Dm)/2) / sin(A/2)، فيعرض الجدول n لكل صف. والاستخراج هو متوسط القيم الثلاث، يُعرض بمجموعه وقسمته على 3 من أرقامك، ثم يُكشف زجاج العينة الحقيقي ومعامل انكساره وتُعرض نسبة خطئك أمامها. ويرسم قسم الرسم نقاط مسحك وصفوفك انحرافًا مقابل زاوية سقوط، فيظهر منحنى الانحراف وقاعه عند المسار المتماثل من قياساتك أنت. والبوابات معلنة وصادقة: لا تسجيل والمصدر مطفأ أو الغالق مغلق لأنه لا خط في المنظر أصلًا؛ ولا قراءة إلا والخط جالس على الشعيرة تمامًا بدقة ورنية التلسكوب 0.1 درجة؛ ولا تسجيل Dm قبل قياس زاوية الرأس واختيار بداية صيد؛ ولا Dm إلا عند قاع حقيقي عند خطوة الورنية؛ ولا استخراج قبل ثلاثة صيود من ثلاث بدايات مختلفة.",
        watch:"أخطاء شائعة: التسجيل والغالق مغلق أو المصدر مطفأ، فلا خط في المنظر أصلًا والمنصة ترفض التسجيل في الحالتين. وتسجيل Dm عند أول موضع يبدو فيه الانحراف صغيرًا من غير تجربة الخطوة المجاورة في الاتجاهين: القاع هو الموضع الذي يكبر عنده الانحراف في الاتجاهين معًا، والمنصة تشترط ذلك عند خطوة الورنية وتسجل نقطة مسح بدل Dm في غير القاع. وقراءة التلسكوب والخط قريب من الشعيرة لا عليها: القراءة تؤخذ والخط جالس على الشعيرة تمامًا، فدقة الورنية 0.1 درجة لا تعني التساهل في المحاذاة. وتكرار الصيد من البداية نفسها ثلاث مرات: الاستخراج يشترط ثلاث بدايات مختلفة، وتسجيل الصيد نفسه من جديد يحدّث صفه لا يضيف صفًا. ونسيان أن Dm فرق بين موضعين: موضع الشعاع المنحرف وموضع الشعاع المباشر صفر الدائرة، فقراءة التلسكوب عند القاع هي Dm نفسها لأن الصفر مضبوط على الاتجاه المباشر. والخلط بين العينات: لكل عينة زجاجها وزاوية رأسها وقراءتاها وصيودها وحدها، فتأكد أن العينة قيد القياس هي التي تقيسها قبل التسجيل."
      },
      en:{
        aim:"You measure the refractive index of a prism's glass with a spectrometer: you measure the sample's apex angle A yourself from the reflection of its two faces on the telescope vernier, hunt the minimum deviation Dm by hand from three different starts of the prism table, and extract n as the mean of your hunts by the stated formula, comparing it with the true index of the glass at the extraction. Completing any one sample meets the goal.",
        idea:"A ray crossing a prism refracts at its two faces and deviates from its original direction by δ = i1 + i2 − A. As the prism is turned, the incidence angle changes and the deviation falls to a single bottom and then rises: this bottom is the minimum deviation Dm, and it occurs on a perfectly symmetric path inside the prism (i1 = i2 and r1 = r2 = A/2), where Snell's law gives the refractive index in a closed formula: n = sin((A + Dm)/2) / sin(A/2). So all you need is two vernier readings: the apex angle A from the two face reflections (half the difference of the two telescope positions), and Dm from the telescope position at the bottom. On this bench the deviation at every table position is computed by Snell's law itself, so the bottom you hunt is real, not drawn.",
        steps:[
          "Look at the prisms tray at the top left of the workspace: it holds three samples and the state of each, and the glass of every sample and its true apex angle are hidden from you until its extraction. Tap any sample to make it the one in use, for every sample keeps its own readings, hunts and extraction exactly as you left them, and completing any one sample is enough for the goal of the experiment. Start with the sample fitted now.",
          "Switch the light source on by tapping the power switch on the collimator in the scene, then open the shutter by tapping its red lever beside the mouth of the collimator: with the shutter closed no beam reaches the prism and no recording is accepted, and with the source off there is no beam at all and the field is dark.",
          "Start with the apex angle: choose the Face 1 reflection target from the side menu, and drag the telescope by your hand around the pivot of the circle until the reflected line sits exactly on the crosshair in the telescope view at the top right of the scene, and read the angle on the magnified circle and vernier at the bottom of the scene, drawn at the standing position of the telescope itself, then press the record button. Repeat with the Face 2 reflection target. Your apex angle A is half the difference of the two readings and appears in the readings table. You can also tap the telescope to select it, then move it with the keyboard arrow keys, 0.1 degree per press.",
          "Choose the Deviated ray target from the side menu, then choose one of the three hunt starts there: the prism moves to the start orientation on the table vernier, and your hunt begins there.",
          "Hunt the bottom by hand: drag the prism table by your hand around the pivot one small step on its fine vernier (steps of 0.1 degree), follow the deviated ray by dragging the telescope until its line sits on the crosshair, and press the record button, which notes a survey point with the standing incidence angle and deviation. Repeat: the deviation you read on the telescope decreases step by step, then stops, then reverses and grows. Go back to the position of the smallest reading: that is the bottom, and there the record button turns into the recording of Dm, the minimum deviation of this hunt.",
          "At the bottom, with the line on the crosshair, press the record Dm button: the row stores Dm and the refractive index n computed from it with your measured apex angle. The bench accepts a Dm recording only at a true bottom position at the vernier step, that is, the position where the deviation grows in both directions.",
          "Repeat the hunt from the two remaining starts until three rows are complete for this sample, then look below the workspace: the deviation curve against incidence angle from your survey points and rows with its marked bottom, the three n values and their mean with its explicit steps, the true glass of the sample, revealed at extraction, and your percentage error. When any sample is complete, the finish the experiment and save my result button appears in its extraction: fit the completed sample whose result you want to adopt, then press it."
        ],
        extract:"From your two reflection readings the bench computes your apex angle A = |difference| / 2 in front of you in the table. For each hunt it computes n from the Dm you recorded and your apex angle with the formula n = sin((A + Dm)/2) / sin(A/2), and the table shows n for each row. The extraction is the mean of the three values, shown with its sum and its division by 3 from your own numbers; then the true glass of the sample and its refractive index are revealed and your percentage error against it is shown. The graph section plots your survey points and rows as deviation against incidence angle, so the deviation curve and its bottom at the symmetric path appear from your own measurements. The gates are stated and honest: no recording with the source off or the shutter closed, for there is no line in the field at all then; no reading except with the line sitting exactly on the crosshair, at the telescope vernier accuracy of 0.1 degree; no Dm recording before the apex angle is measured and a hunt start is chosen; no Dm except at a true bottom at the vernier step; and no extraction before three hunts from three different starts.",
        watch:"Common mistakes: recording with the shutter closed or the source off, for there is no line in the field at all then, and the bench refuses recording in both cases. Recording Dm at the first position where the deviation looks small without trying the neighbouring step in both directions: the bottom is the position where the deviation grows in both directions, and the bench requires exactly that at the vernier step and notes a survey point instead of a Dm away from the bottom. Reading the telescope with the line near the crosshair but not on it: the reading is taken with the line sitting exactly on the crosshair, for the vernier's 0.1 degree accuracy is no licence for loose alignment. Repeating the hunt from the same start three times: the extraction requires three different starts, and recording the same hunt again updates its row rather than adding a row. And forgetting that Dm is a difference of two positions: the position of the deviated ray and the position of the direct ray at the circle's zero, so the telescope reading at the bottom is Dm itself because the zero is set on the direct direction. And mixing up the samples: every sample has its own glass, apex angle, two readings and hunts alone, so make sure the sample in use is the one you are measuring before you record."
      }
    }
  }
});

