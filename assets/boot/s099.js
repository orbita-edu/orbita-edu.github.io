
"use strict";
/* ---------- Batch 38 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 77: ELECTRICAL CONDUCTIVITY OF SOLUTIONS.
     A conductivity cell bench: the learner first calibrates
     the cell constant himself, immersing the cell in a
     certified 0.01 M KCl standard whose stated conductivity
     is 0.1413 S/m at 25 C, reading its resistance on the
     digital resistance meter and the solution temperature on
     the thermometer, so the working cell constant comes from
     his own readings. Then he prepares KCl solutions by
     dilution from a 0.100 M stock (his own choice of pipette
     volume made up to 100 mL), rinses the cell with distilled
     water, immerses it, reads the resistance and temperature
     by hand and records the run. From the cell constant over
     his resistance the bench computes the specific
     conductivity, corrects it to 25 C with his temperature,
     and from it the molar conductivity. Plotting the molar
     conductivity against the square root of the concentration
     gives the Kohlrausch straight line for a strong
     electrolyte, and its intercept at zero concentration is
     the molar conductivity at infinite dilution, compared
     with the accepted 149.9 S cm^2/mol for KCl. The
     interactive heart is the learner's own hands: he prepares
     every concentration himself and must rinse the cell
     between different solutions, and skipping the rinse
     leaves a film of the previous solution on the plates
     that falsifies the next reading, so the stated honesty
     gate excludes such a run, names the skipped rinse as the
     cause and the rinse and repeat as the remedy. Distinct
     from experiment 76 (Faraday deposition): there the
     charge deposited metal and the quantity was a mass per
     unit charge; here no chemistry happens at the plates,
     the ions only carry the current, and the quantity is a
     molar conductivity extrapolated to infinite dilution. */
  77:{
    n:77,kind:"bench",
    formula:"\\kappa = \\frac{K}{R} \\qquad \\Lambda_m = \\frac{1000\\,\\kappa}{c} \\qquad \\Lambda_m = \\Lambda^\\circ - k\\sqrt{c}",
    init(session){
      const B={cur:0,cells:kc2GenCells(),tab:"t",lastMs:Date.now()};
      session.bench=B;
    },
    instructions:{
      ar:{
        aim:"قياس التوصيلية المولية عند التخفيف اللانهائي Λ° لكلوريد البوتاسيوم من قياساتك أنت: تعاير خلية توصيلية بمحلول قياسي 0.01 M لاستخراج ثابت الخلية، ثم تحضّر محاليل KCl بالتخفيف وتقيس مقاومة كل محلول وحرارته. ترسم التوصيلية المولية ضد الجذر التربيعي للتركيز فيخرج خط كولراوش، ومقطعه عند الجذر صفر هو Λ° فتقارنه بالمقبول 149.9 S·cm²/mol. قيمة Λ° لا تُقاس مباشرة أبدًا، فاستخراجها بالاستكمال الخطي هو قلب التجربة.",
        idea:"الفكرة أن الأيونات هي التي تحمل التيار في المحلول. حين يوضع جهد متردد صغير بين لوحي خلية التوصيلية تتحرك الأيونات الموجبة إلى اللوح السالب والسالبة إلى اللوح الموجب، فيمر تيار تتناسب شدته مع عدد الأيونات وسرعتها، ومقاومة المحلول بين اللوحين هي ما يقيسه مقياس المقاومة. والتوصيلية النوعية κ هي مقلوب المقاومة مضروبًا في ثابت الخلية، وثابت الخلية رقم هندسي يخص الخلية نفسها (البعد بين اللوحين على مساحتهما) ولا يُعرف بدقة إلا بالمعايرة بمحلول قياسي معلوم التوصيلية. أما التوصيلية المولية Λm فهي نصيب المول الواحد من المذاب من التوصيلية، وتساوي 1000κ على التركيز، وهي تكبر كلما خف المحلول لأن الأيونات تتحرر من جذب جيرانها، لكنها لا تكبر بلا نهاية: عند التخفيف اللانهائي تتحرك الأيونات مستقلة تمامًا وتصل Λm إلى حدها الأقصى Λ°. وللإلكتروليت القوي مثل KCl ينقص Λm خطيًا مع الجذر التربيعي للتركيز (قانون كولراوش)، لأن التجاذب بين الأيونات الذي يعيق حركتها يتناسب مع جذر التركيز، فإذا رسمت Λm ضد جذر التركيز حصلت على خط مستقيم يمتد بامتداده إلى الجذر صفر فيقطع المحور عند Λ° نفسها، وهي قيمة لا تُقاس مباشرة أبدًا لأن المحلول اللانهائي التخفيف غير موجود عمليًا، بل تُستخرج بالاستكمال الخطي وحده. وتتغير التوصيلية مع الحرارة بنحو 2 بالمئة لكل درجة، فقراءة الترمومتر جزء من القياس والتصحيح إلى 25 °C جزء من الحساب.",
        steps:[
          "على الصينية ثلاث خلايا توصيلية (أ، ب، ج) لكل منها ثابتها الحقيقي المختلف: المس خلية في المشهد لتركيبها على الحامل، ولكل خلية معايرتها وقياساتها ورسمها واستخراجها المحفوظة عند التبديل، وإكمال خلية واحدة يحقق هدف التجربة.",
          "المس الخلية المركبة في المشهد: تنزل إلى كأس المحلول القياسي 0.01 M الذي توصيليته المعلنة 0.1413 S/m عند 25 °C، فيعرض مقياس المقاومة مقاومة المحلول القياسي على شاشته ويعرض الترمومتر حرارته على شاشته.",
          "اضغط زر «تسجيل القراءة»: يلتقط الزر مقاومة الشاشة وحرارتها كما يعرضان بالضبط، وتحسب المنصة ثابت الخلية من K تساوي κ في R وتعرضه مع فرقه عن القيمة الاسمية المطبوعة على الخلية 1.00 cm⁻¹، ولا يبدأ تحضير المحاليل قبل إتمام هذه المعايرة.",
          "حضّر محلولًا بلمس وعاء تحضيره في المشهد: زجاجة المحلول الأصلي 0.100 M بلا تخفيف، أو أحد الدوارق الحجمية فيُؤخذ حجم من المحلول الأصلي 50 أو 20 أو 10 أو 5 mL ويُكمل بالماء المقطر إلى 100 mL، فيكون التركيز 0.050 أو 0.020 أو 0.010 أو 0.005 M.",
          "المس زجاجة الماء المقطر في المشهد لشطف الخلية قبل نزولها إلى أي محلول يختلف تركيزه عن المحلول السابق: الشطف يزيل غشاء المحلول السابق عن لوحي الخلية، وتخطيه يترك غشاءً من السابق يختلط بالمحلول الجديد فيكذب قياسه، وسيُستبعد ذلك القياس من الاستخراج بسبب معلن.",
          "المس الخلية في المشهد: تنزل إلى الكأس، فيعرض مقياس المقاومة مقاومة المحلول ويعرض الترمومتر حرارته.",
          "اضغط زر «تسجيل القراءة»: يلتقط الزر المقاومة والحرارة كما يعرضان على الشاشتين بالضبط، وتُحسب للقياس التوصيلية النوعية κ من ثابت الخلية على المقاومة الملتقطة، وتُصحح إلى 25 °C بالحرارة المعروضة، ومنها التوصيلية المولية Λm، وتظهر حالة القياس محسوبًا أو مستبعدًا وسبب استبعاده.",
          "كرر التحضير والشطف والنزول حتى تحصل على 4 قياسات محسوبة على الأقل بأربعة تركيزات مختلفة على الخلية نفسها، وغيّر التركيز من قياس لآخر حتى تتعدد نقاط رسمك عبر مدى التركيزات كله.",
          "افتح تبويب «الرسم والاستخراج» واقرأ خطوات الاستخراج بأرقامك: التوصيلية النوعية والمولية لكل قياس محسوب، ثم ميل خط كولراوش من نقاطك ومقطعه على محور Λm عند الجذر صفر وهو Λ° عند التخفيف اللانهائي، ثم نسبة خطئك عن المقبولة 149.9 S·cm²/mol، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت: ثابت الخلية أولًا من معايرتك، K تساوي توصيلية المحلول القياسي عند حرارتك في مقاومته التي قرأتها. ثم لكل قياس محسوب تحسب المنصة التوصيلية النوعية κ من ثابت الخلية على المقاومة التي قرأتها، وتصححها إلى 25 °C بقسمة أثر الحرارة بحرارتك المقروءة (نحو 2 بالمئة لكل درجة فوق 25 °C أو تحتها)، ثم التوصيلية المولية Λm تساوي 1000κ على التركيز الذي حضّرته. بعدها ترسم المنصة Λm ضد الجذر التربيعي للتركيز لقياساتك المحسوبة وتستخرج بأقل المربعات ميل خط كولراوش ومقطعه، والمقطع عند الجذر صفر هو Λ° المستخرجة، وتُقارن بالمقبولة لكلوريد البوتاسيوم 149.9 S·cm²/mol وتُعرض نسبة الخطأ. والبوابات معلنة وصادقة: لا استخراج قبل إتمام المعايرة، ولا يُحسب قياس غُمرت فيه الخلية في محلول مختلف التركيز دون شطف بالماء المقطر لأن غشاء المحلول السابق لوّثه، ولا استخراج قبل 4 قياسات محسوبة بأربعة تركيزات مختلفة، لأن مقطع خط من نقطة أو نقطتين ليس استخراجًا لتخفيف لانهائي.",
        watch:"أخطاء شائعة: تخطي شطف الخلية بالماء المقطر بين محلولين مختلفين، فيختلط غشاء السابق بالمحلول الجديد وتأتي التوصيلية منحازة نحو السابق، فيستبعد الاستخراج القياس ويسمي السبب والمطلوب. ومحاولة تسجيل قراءة قبل غمر الخلية والمقياس لا يعرض قراءة أصلًا، فزر «تسجيل القراءة» لا يلتقط إلا ما تعرضه الشاشات في تلك اللحظة. وإهمال قراءة الترمومتر، فالتوصيلية تتغير بنحو 2 بالمئة لكل درجة والتصحيح الحراري مبني على حرارتك أنت. واستعمال ثابت الخلية الاسمي 1.00 بدل ثابت معايرتك، فالاسمي تقريبي والمعايرة هي القياس. والظن أن التوصيلية المولية ثابتة لا تتغير بالتركيز، والحقيقة أنها تنقص مع جذر التركيز بخط كولراوش وتبلغ حدها Λ° عند التخفيف اللانهائي فقط. وقياس التركيز نفسه أربع مرات وانتظار استخراج، فالاستخراج يشترط أربعة تركيزات مختلفة. وحذف قياسات من الجدول حتى تسقط بوابات الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"To measure the molar conductivity at infinite dilution, Lambda degree, of potassium chloride from your own measurements: you calibrate a conductivity cell with a 0.01 M standard to extract the cell constant, then prepare KCl solutions by dilution and measure the resistance and temperature of each. You plot the molar conductivity against the square root of the concentration to obtain the Kohlrausch line, whose intercept at root zero is Lambda degree, and compare it with the accepted 149.9 S cm squared per mol. Lambda degree is never measured directly, so extracting it by linear extrapolation is the heart of the experiment.",
        idea:"The idea is that the ions are what carry the current in a solution. When a small alternating voltage is placed between the two plates of the conductivity cell, the positive ions move to the negative plate and the negative ions to the positive plate, so a current passes whose size is proportional to the number of ions and their speed, and the resistance of the solution between the plates is what the resistance meter measures. The specific conductivity kappa is the cell constant divided by the measured resistance, and the cell constant is a geometrical number belonging to the cell itself (the distance between the plates over their area) that is only known accurately by calibration against a standard solution of known conductivity. The molar conductivity Lambda m is the share of one mole of solute in the conductivity, equal to 1000 kappa over the concentration, and it grows as the solution is diluted because the ions are freed from the pull of their neighbours, but it does not grow without limit: at infinite dilution the ions move completely independently and Lambda m reaches its maximum, Lambda degree. For a strong electrolyte such as KCl, Lambda m decreases linearly with the square root of the concentration (the Kohlrausch law), because the interionic attraction that hinders their motion is proportional to the square root of the concentration, so plotting Lambda m against the root of the concentration gives a straight line whose extension to root zero cuts the axis at Lambda degree itself, a value that is never measured directly because an infinitely dilute solution does not exist in practice, but is extracted by linear extrapolation alone. The conductivity also changes with temperature by about 2 percent per degree, so reading the thermometer is part of the measurement and correcting to 25 °C is part of the computation.",
        steps:[
          "On the tray there are three conductivity cells (A, B, C), each with its own different true constant: touch a cell in the scene to fit it on the stand, and every cell keeps its own calibration, runs, graph and extraction preserved when you switch, and completing any one cell achieves the aim of the experiment.",
          "Touch the fitted cell in the scene: it lowers into the beaker of the 0.01 M standard solution whose stated conductivity is 0.1413 S/m at 25 °C, and the resistance meter displays the resistance of the standard on its screen and the thermometer displays its temperature on its screen.",
          "Press the «Record reading» button: the button captures the resistance and the temperature of the displays exactly as they stand, and the bench computes the cell constant from K equals kappa times R and displays it with its difference from the nominal value printed on the cell, 1.00 per cm, and preparing the solutions does not begin before this calibration is complete.",
          "Prepare a solution by touching its preparation vessel in the scene: the stock bottle, 0.100 M undiluted, or one of the volumetric flasks, so a volume of the stock, 50, 20, 10 or 5 mL, is made up with distilled water to 100 mL, giving a concentration of 0.050, 0.020, 0.010 or 0.005 M.",
          "Touch the distilled water bottle in the scene to rinse the cell before it goes down into any solution whose concentration differs from the previous one: the rinse removes the film of the previous solution from the plates of the cell, and skipping it leaves a film of the previous one that mixes with the new solution and falsifies its measurement, and that run will be excluded from the extraction for a stated cause.",
          "Touch the cell in the scene: it lowers into the beaker, and the resistance meter displays the resistance of the solution and the thermometer displays its temperature.",
          "Press the «Record reading» button: the button captures the resistance and the temperature exactly as displayed on the two screens, and the run's specific conductivity kappa is computed from the cell constant over the captured resistance, corrected to 25 °C with the displayed temperature, and from it the molar conductivity Lambda m, and the status of the run appears, counted or excluded and the cause of its exclusion.",
          "Repeat the preparation, the rinse and the descent until you have at least 4 counted runs at four different concentrations on the one cell, and change the concentration from run to run so your graph gains points across the whole concentration range.",
          "Open the graph and extraction tab and read the extraction steps with your numbers: the specific and molar conductivity of each counted run, then the slope of the Kohlrausch line from your points and its intercept on the Lambda m axis at root zero, which is Lambda degree at infinite dilution, then your percentage error against the accepted 149.9 S cm squared per mol, then press the «Finish the experiment and save my result» button."
        ],
        extract:"From your own numbers: first the cell constant from your calibration, K equals the conductivity of the standard solution at your temperature times its resistance as you read it. Then for each counted run the bench computes the specific conductivity kappa from the cell constant over the resistance you read, corrects it to 25 °C by dividing out the temperature effect with your read temperature (about 2 percent for each degree above or below 25 °C), then the molar conductivity Lambda m equals 1000 kappa over the concentration you prepared. Then the bench plots Lambda m against the square root of the concentration for your counted runs and extracts by least squares the slope of the Kohlrausch line and its intercept, and the intercept at root zero is the extracted Lambda degree, compared with the accepted value for potassium chloride of 149.9 S cm squared per mol, with the percentage error displayed. The gates are stated and honest: no extraction before the calibration is complete; a run in which the cell was immersed in a solution of a different concentration without a distilled water rinse does not count, because the film of the previous solution contaminated it; and no extraction before 4 counted runs at four different concentrations, because the intercept of a line from one or two points is not an extraction of an infinite dilution limit.",
        watch:"Common mistakes: skipping the rinse of the cell with distilled water between two different solutions, so the film of the previous one mixes with the new solution and the conductivity comes out biased toward the previous one, and the extraction excludes the run and names the cause and the remedy. Trying to record a reading before immersing the cell while the meter displays no reading at all, for the record button captures only what the displays show at that moment. Neglecting the thermometer reading, for the conductivity changes by about 2 percent per degree and the temperature correction is built on your own temperature. Using the nominal cell constant 1.00 instead of your calibrated constant, for the nominal is approximate and the calibration is the measurement. Thinking the molar conductivity is a constant that does not change with the concentration, when in truth it decreases with the root of the concentration along the Kohlrausch line and reaches its limit Lambda degree only at infinite dilution. Measuring the same concentration four times and expecting an extraction, for the extraction requires four different concentrations. And deleting runs from the table until the extraction gates fall after they were complete."
      }
    }
  }
});

/* Exp 77 bench registration lives in labs/exp77.v1.js (Lab System V2 module split). */
Object.assign(EN_T,{"77":"Electrical Conductivity of Solutions"});
Object.assign(EN_G,{"77":"To measure the molar conductivity at infinite dilution, Lambda degree, of potassium chloride from your own measurements: you calibrate a conductivity cell with a 0.01 M standard to extract the cell constant, then prepare KCl solutions by dilution and measure the resistance and temperature of each. You plot the molar conductivity against the square root of the concentration to obtain the Kohlrausch line, whose intercept at root zero is Lambda degree, and compare it with the accepted 149.9 S cm squared per mol. Lambda degree is never measured directly, so extracting it by linear extrapolation is the heart of the experiment."});
