
"use strict";
/* ---------- Batch 49 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 88: SINGLE-SLIT LASER DIFFRACTION, rebuilt to
     the flagship paradigm of experiment 45: one unified
     workspace (the realistic optical bench scene and a slim
     toolbar whose record button records the standing screen
     distance and the standing cursor separation), the
     readings table as an overlay panel behind the table
     button, and the graph and extraction below the workspace,
     updating automatically. The shipped method, generator
     values, gates, tolerances and scoring are kept exactly:
     the wavelength of a helium-neon laser (accepted 632.8 nm,
     hidden until the extraction) is measured from the width
     of the central maximum of the Fraunhofer pattern of a
     single slit, W = 2 lambda L / a, the extraction plotting
     W against L from the learner's own runs and fitting the
     line through the origin, the wavelength being the slope
     times a over 2; a run recorded with the room lights on is
     excluded, a run with the cursors on the second minima is
     excluded as a misidentified central maximum, a run with a
     cursor off its first-minimum edge beyond the stated
     0.15 mm tolerance is excluded, and with the laser off or
     its shutter closed there is no pattern and recording is
     impossible. The samples rule of the flagship paradigm
     applies to the slits: the three slit cartridges (a = 0.04,
     0.08 and 0.16 mm) are three samples, each keeping its own
     preserved runs, screen distance, cursor positions, graph
     and extraction, and completing any one cartridge
     satisfies the goal. Direct manipulation only: the screen
     is dragged by hand along the rail and read on the
     magnified rail scale, the two cursors are dragged by hand
     on the live sinc-squared pattern drawn from the same
     function the extraction is built on; there are no sliders
     and no typed readings anywhere, and every record captures
     the standing distance and the standing cursor separation
     themselves. The generator and the instrument granularity
     are constrained at build time so that the readings of a
     perfect learner always extract within the standing
     3.5 percent rule, audited exhaustively over the whole
     generation space (see LAB_SLD). Distinct from experiments
     83 to 87 (lens benches, combined lenses, the travelling
     microscope and the polarimeter): here the measured
     quantity is a wavelength, the instrument is a diffraction
     bench whose screen the learner drags along a rail, and
     the width is hunted with two cursors on a live
     sinc-squared pattern. */
  88:{
    n:88,kind:"bench",
    formula:"W = \\dfrac{2\\lambda L}{a} \\qquad \\lambda = \\dfrac{slope \\cdot a}{2} \\qquad slope = \\dfrac{\\sum W L}{\\sum L^{2}}",
    init(session){
      const B={
        slit:0.08,power:false,shutter:true,lights:true,
        L:1.70,c1:-8,c2:8,runs:[],tab:"t"
      };
      session.bench=B;
    },
    instructions:{
      ar:{
        aim:"قياس الطول الموجي لليزر هيليوم نيون من عرض النطاق المركزي في حيود شق مفرد: يسطع الليزر (طوله الموجي المقبول 632.8 nm ويبقى مخفيًا عنك حتى الاستخراج) عبر شق مفرد عرضه a، فيظهر على الشاشة التي على بعد L نمط حيود فراونهوفر نطاقه المركزي العريض عرضه بين الصفرين الأولين W يساوي 2λL/a. على صينية المنصة ثلاث خراطيش شق (a يساوي 0.04 أو 0.08 أو 0.16 mm)، لكل منها قياساتها ورسمها واستخراجها المحفوظة وحدها. تركّب خرطوشة من اختيارك، وتشغّل الليزر، وتسحب الشاشة على السكة إلى مسافة L من اختيارك وتقرأها بعينك من مسطرة السكة المكبرة، وتظلم الغرفة، وتقيس W بوضع مؤشرين بيدك على حافتي الصفرين الأولين للنمط الحي. ومن خمسة قياسات محسوبة على الأقل عند خمس مسافات مختلفة وبخرطوشة واحدة ترسم W ضد L فيخرج خط مستقيم يمر بالأصل ميله يساوي 2λ/a، فتستخرج الطول الموجي من الميل في a على 2 وتقارنه بالمقبول 632.8 nm. إكمال أي خرطوشة واحدة يكفي هدف التجربة.",
        idea:"الفكرة أن كل نقطة في الشق مصدر لموجات ثانوية بحسب مبدأ هيجنز، فتتداخل هذه الموجات على الشاشة: في الاتجاه الأمامي تمامًا تصل كلها متفقة الطور فيتكوّن نطاق مركزي ساطع عريض، وكلما مالت الزاوية ازداد فرق المسار بين أشعة حافتي الشق حتى يبلغ طولًا موجيًا كاملًا عند زاوية يحقق فيها a sinθ تساوي λ، فتلغي الموجات بعضها إلغاءً تامًا ويظهر أول صفر. وبين الصفرين الأولين المتقابلين يقع النطاق المركزي، وعرضه ضعف عرض أي نطاق جانبي لأن الصفرين الأولين على بعد خطوة واحدة من المركز بينما بقية الأصفار متباعدة بخطوة واحدة عن بعضها. ولأن المسافات هنا كبيرة والزوايا صغيرة، يحل تقريب الزاوية الصغيرة sinθ بالزاوية نفسها، فيصير موضع الصفر الأول على الشاشة x يساوي λL/a، والعرض الكلي بين الصفرين W يساوي 2λL/a: علاقة خطية في L ميلها يحمل الطول الموجي نفسه.",
        steps:[
          "انظر إلى صينية خراطيش الشق أعلى يسار مساحة العمل: عليها ثلاث خراطيش عروضها مطبوعة عليها (0.04 و0.08 و0.16 mm) وحالة كل منها. اضغط أي خرطوشة لتصير هي المركّبة قيد القياس، فلكل خرطوشة قياساتها ومسافة شاشتها وموضعا مؤشريها ورسمها واستخراجها المحفوظة كما تركتها، وإكمال أي خرطوشة واحدة يكفي هدف التجربة. ابدأ بالخرطوشة المركّبة الآن.",
          "من لوحة مفاتيح المنصة أعلى يمين المشهد شغّل «طاقة الليزر» حتى تصير تعمل، وتأكد أن «مصراع الليزر» مفتوح: بلا طاقة أو بمصراع مغلق لا يوجد نمط على الشاشة أصلًا والتسجيل مستحيل.",
          "أظلم الغرفة من مفتاح «إضاءة الغرفة» في اللوحة نفسها حتى يصير مطفأً، فمع الإضاءة مضاءة يبدو النمط على وجه الشاشة باهتًا مغسولًا ولا تُحدَّد حافتا الصفرين الأولين بصدق، وأي قياس تسجّله والإضاءة مضاءة يُستبعد من الاستخراج ويُسمّى سببه.",
          "اسحب الشاشة على السكة في المشهد بيدك إلى مسافة L من اختيارك، ثم اقرأ L بعينك من مسطرة السكة المكبرة أسفل المشهد عند العلامة الخضراء: المسطرة بالسنتيمتر وقراءتها لأقرب سنتيمتر، ولا تظهر L رقميًا في أي مكان آخر. ويمكنك أيضًا الضغط على الشاشة لتحديدها ثم تحريكها بأسهم لوحة المفاتيح سنتيمترًا في كل ضغطة.",
          "راقب وجه الشاشة أسفل السكة: النمط الحي مرسوم بدالة سنك تربيع الحقيقية وأصفاره حيث تضعها الفيزياء بالضبط. اسحب المؤشر الأيسر والمؤشر الأيمن بيدك على وجه الشاشة، أو حدّد أحدهما بضغطه ثم حرّكه بأسهم لوحة المفاتيح بخطوات 0.05 mm، حتى يقف كل مؤشر على حافة صفر أول من صفرَي النطاق المركزي العريض، في حدود التسامح المعلن 0.15 mm من الحافة الحقيقية. والعرض W هو المسافة بين موضعي المؤشرين على مسطرة الملليمتر أسفل النمط.",
          "اضغط زر «تسجيل هذا القياس» أسفل مساحة العمل: يُسجَّل القياس بالمسافة الواقفة والعرض الواقف بين مؤشريك نفسيهما، محسوبًا إن كانت الغرفة مظلمة والمؤشران على الصفرين الأولين في حدود التسامح، أو مستبعدًا بسبب معلن إن سجّلت والإضاءة مضاءة أو وقف المؤشران على الصفرين الثانيين بدل الأولين فيُسمّى النطاق المركزي مُعرَّفًا خطأً، أو وقف مؤشر بعيدًا عن حافة صفره الأول. لا يُكتب أي رقم بيدك في هذه المنصة: كل ما يُسجَّل مواضع واقفة قرأتها على مسطرتيها.",
          "كرر القياس عند خمس مسافات مختلفة على الأقل بالخرطوشة نفسها: غيّر L بسحب الشاشة، وأعد مطاردة الحافتين بالمؤشرين لأن العرض يكبر مع المسافة، وسجّل في كل مرة، فهذا هو شرط الاستخراج المعلن. وافتح جدول القراءات بزر الجدول لمراجعة قياسات هذه الخرطوشة وحالة كل قياس وسبب استبعاد ما استُبعد، واحذف أي قياس من الجدول إن أردت.",
          "انظر أسفل مساحة العمل: نقاط العرض W ضد المسافة L من قياساتك المحسوبة وخط القانون المار بالأصل، وخطوات الاستخراج بأرقامك: مجموعا حواصل الضرب والمربعات، وميل الخط، والطول الموجي المستخرج من الميل في a على 2، ومقارنته بالقيمة المقبولة لليزر الهيليوم نيون التي تُكشف هناك. وحين تكتمل خرطوشة يظهر في استخراجها زر «إنهاء التجربة وحفظ النتيجة»: ركّب الخرطوشة المكتملة التي تريد اعتماد نتيجتها ثم اضغط الزر."
        ],
        extract:"من أرقامك أنت: تجمع المنصة قياساتك المحسوبة للخرطوشة قيد القياس، وتتوسط القياسات المتكررة عند المسافة الواحدة، ثم ترسم نقاط W ضد L. والخط الذي يفرضه القانون يمر بالأصل حتمًا لأن عرض النطاق يصفر عند مسافة صفرية، وميله هو 2λ/a، فالاستخراج يلائم هذا الخط بنقاطك: الميل يساوي مجموع حواصل ضرب W في L مقسومًا على مجموع مربعات L عبر نقاطك، والطول الموجي المستخرج هو هذا الميل مضروبًا في عرض الشق a مقسومًا على 2، ويُقارن بالقيمة المقبولة لليزر الهيليوم نيون 632.8 nm. والبوابات معلنة وصادقة: قياس سُجّل وإضاءة الغرفة مضاءة لا يُحسب، لأن النمط المغسول لا حافتين صادقتين له فأي عرض يُقرأ منه مواضع مؤشرات خمّنها صاحبها لا أصفارًا وجدها؛ وقياس وقف مؤشراه على الصفرين الثانيين لا يُحسب، لأن عرضه ضعف عرض النطاق المركزي فيدخل في الخط ضعف القيمة ويُسمّى تعريفًا خاطئًا للنطاق المركزي؛ وقياس وقف فيه مؤشر بعيدًا عن حافة صفره الأول بما يتجاوز التسامح المعلن 0.15 mm لا يُحسب، لأن عرضه عندئذ ليس عرض ما بين الصفرين الأولين؛ ولا استخراج قبل 5 قياسات محسوبة عند خمس مسافات مختلفة وبخرطوشة واحدة ثابتة.",
        watch:"أخطاء شائعة: التسجيل وإضاءة الغرفة مضاءة لأن النمط بدا مرئيًا، فالنمط المغسول حافتاه وهميتان والقياس مستبعد ولو بدا رقمه معقولًا. ووضع المؤشرين على الصفرين الثانيين لأن النطاق الأوسع أسهل في الإمساك، فيتضاعف العرض ويخرج طول موجي مضاعف. والاكتفاء بمسافة واحدة أو مسافات متقاربة جدًا، فالميل يحتاج مدى من المسافات ليثبت. وتبديل خرطوشة الشق في منتصف القياسات ونسيان أن الاستخراج لكل خرطوشة على حدة، فلكل خرطوشة قياساتها المحفوظة وحدها. وقراءة مسطرة الشاشة من صفرها الخاطئ بدل طرح موضع المؤشر الأيسر من الأيمن، فالعرض فرق بين موضعين لا قراءة عند مؤشر واحد. والظن أن النطاق المركزي عرضه كعرض النطاق الجانبي، والحقيقة أنه ضعفه لأن صفرَيه على بعدي خطوة واحدة من المركز في الاتجاهين. وحذف قياسات من الجدول حتى تسقط بوابة الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"To measure the wavelength of a helium-neon laser from the width of the central maximum in single-slit diffraction: the laser (its accepted wavelength 632.8 nm stays hidden from you until the extraction) shines through a single slit of width a, and the Fraunhofer pattern on a screen at distance L has a broad central maximum whose width between the first minima is W equal to 2 lambda L over a. The bench tray holds three slit cartridges (a equal to 0.04, 0.08 or 0.16 mm), each keeping its own preserved runs, graph and extraction. You mount a cartridge of your choice, switch the laser on, drag the screen along the rail to a distance L of your choice and read it with your eye from the magnified rail scale, darken the room, and measure W by placing two cursors by hand on the two first-minimum edges of the live pattern. From at least five counted runs at five different distances with one cartridge you plot W against L, obtaining a straight line through the origin whose slope is 2 lambda over a, extract the wavelength as the slope times a over 2, and compare it with the accepted 632.8 nm. Completing any one cartridge is enough for the goal of the experiment.",
        idea:"The idea is that every point of the slit is a source of secondary wavelets by the Huygens principle, and these wavelets interfere on the screen: exactly in the forward direction they all arrive in phase and build the bright broad central maximum, and as the angle grows the path difference between the rays from the two edges of the slit grows until it reaches one full wavelength at an angle where a sin theta equals lambda, the wavelets cancel completely, and the first minimum appears. Between the two opposed first minima lies the central maximum, and its width is twice that of any side maximum, because the first minima stand one step from the centre while the remaining minima are spaced one step from each other. Because the distances here are large and the angles small, the small-angle approximation replaces sin theta by the angle itself, so the first minimum stands on the screen at x equal to lambda L over a, and the full width between the minima is W equal to 2 lambda L over a: a linear relation in L whose slope carries the wavelength itself.",
        steps:[
          "Look at the slit cartridges tray at the top left of the workspace: it holds three cartridges with their widths printed on them (0.04, 0.08 and 0.16 mm) and the state of each. Tap any cartridge to make it the mounted one in use, for every cartridge keeps its own runs, its screen distance, its cursor positions, its graph and its extraction exactly as you left them, and completing any one cartridge is enough for the goal of the experiment. Start with the cartridge mounted now.",
          "From the bench switches panel at the top right of the scene, switch the laser power on until it reads on, and make sure the laser shutter reads open: with no power or a closed shutter there is no pattern on the screen at all and recording is impossible.",
          "Darken the room at the room lights switch in the same panel until it reads off, for with the lights on the pattern on the face of the screen looks washed out and faded and the edges of the two first minima cannot be located honestly, and any run you record with the lights on is excluded from the extraction with its cause named.",
          "Drag the screen along the rail in the scene by hand to a distance L of your choice, then read L with your eye from the magnified rail scale at the bottom of the scene at the teal mark: the scale is in centimetres and is read to the nearest centimetre, and L is shown digitally nowhere else. You can also tap the screen to select it, then move it with the keyboard arrow keys, one centimetre per press.",
          "Watch the face of the screen below the rail: the live pattern is drawn from the real sinc-squared function and its minima stand exactly where the physics puts them. Drag the left cursor and the right cursor by hand on the face of the screen, or select one by tapping it and move it with the keyboard arrow keys in 0.05 mm steps, until each cursor stands on the edge of a first minimum of the broad central maximum, within the stated tolerance of 0.15 mm of the true edge. The width W is the distance between the positions of the two cursors on the millimetre ruler under the pattern.",
          "Press the record this run button below the workspace: the run is recorded with the standing distance and the standing width between your cursors themselves, counted if the room is dark and the cursors stand on the two first minima within the tolerance, or excluded with a stated cause if you recorded with the lights on, or the cursors stood on the second minima instead of the first so the central maximum is named as misidentified, or a cursor stood away from the edge of its first minimum. No number is typed by hand on this bench: everything recorded is standing positions you read on its two scales.",
          "Repeat the run at at least five different distances with the same cartridge: change L by dragging the screen, hunt the two edges with the cursors again because the width grows with the distance, and record every time, for this is the stated extraction gate. Open the readings table with the table button to review the runs of this cartridge, the status of every run and the cause of any exclusion, and delete any run from the table if you wish.",
          "Look below the workspace: the points of the width W against the distance L from your counted runs and the line of the law through the origin, and the extraction steps with your numbers: the two sums of products and squares, the slope of the line, the extracted wavelength from the slope times a over 2, and its comparison with the accepted value of the helium-neon laser, revealed there. When a cartridge is complete, its extraction shows the finish the experiment and save my result button: mount the completed cartridge whose result you want adopted, then press the button."
        ],
        extract:"From your own numbers: the bench gathers your counted runs for the cartridge in use, averages repeated runs at one distance, then plots your points of W against L. The line the law imposes must pass through the origin, because the width of the maximum vanishes at zero distance, and its slope is 2 lambda over a, so the extraction fits this line to your points: the slope equals the sum of the products of W times L divided by the sum of the squares of L across your points, and the extracted wavelength is this slope multiplied by the slit width a and divided by 2, compared with the accepted value of the helium-neon laser, 632.8 nm. The gates are stated and honest: a run recorded with the room lights on does not count, because the washed-out pattern has no honest edges, so any width read from it is positions of cursors its owner guessed, not minima he found; a run whose cursors stood on the second minima does not count, because its width is twice the width of the central maximum and would enter the line doubled, named as a misidentified central maximum; a run in which a cursor stood away from the edge of its first minimum beyond the stated tolerance of 0.15 mm does not count, because its width then is not the width between the first minima; and there is no extraction before 5 counted runs at five different distances with one fixed cartridge.",
        watch:"Common mistakes: recording with the room lights on because the pattern looked visible, for the edges of the washed-out pattern are imaginary and the run is excluded however reasonable its number looks. Placing the cursors on the second minima because the wider band is easier to catch, doubling the width and producing a doubled wavelength. Settling for one distance or for distances very close together, for the slope needs a range of distances to be pinned down. Swapping the slit cartridge in the middle of the runs and forgetting that the extraction is for each cartridge separately, for every cartridge keeps its own preserved runs alone. Reading the screen ruler from a wrong zero instead of subtracting the position of the left cursor from that of the right, for the width is a difference between two positions, not a reading at one cursor. Thinking the central maximum is as wide as a side maximum, when in truth it is twice as wide, because its two minima stand one step from the centre in the two directions. And deleting runs from the table until the extraction gate falls after it was complete."
      }
    }
  }
});

/* The batch 49 builder is registered after its definition below. */
Object.assign(EN_T,{"88":"Single-Slit Laser Diffraction"});
Object.assign(EN_G,{"88":"You measure the wavelength of a helium-neon laser yourself from the width of the central maximum in single-slit diffraction: you measure the width W between the first minima at five different distances L for one fixed slit, plot W against L, and the slope times the slit width over 2 is your wavelength, compared with the accepted 632.8 nm, hidden from you until the extraction."});
