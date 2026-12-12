
"use strict";
/* ============================================================
   BATCH 22: Experiment 61, THE WHEATSTONE BRIDGE (قنطرة ويتستون),
   the first SCU addition above the original sixty. A complete
   hands-on null bench: the learner sets the two ratio arms
   R1 and R2 in ohms, closes the tap key in the detector branch,
   and balances the bridge BY HAND on a four-dial decade
   resistance box (finest step 1 ohm) until the centre-zero
   galvanometer needle rests at its smallest deflection. The
   deflection is the real off-balance detector current from
   the actual arm values and the 6 V supply (Thevenin voltage
   between the bridge midpoints over Thevenin resistance plus
   the galvanometer resistance), so it is sensitive near the
   null and reverses sign across it. Recording is accepted
   only with the power on, the tap key closed, and the dial
   position a true local minimum of the detector current at
   the 1 ohm granularity, so the perfect balance is always
   recordable and no other dial position is. The learner
   balances the SAME unknown at at least three different
   ratios, plots R3 against R1/R2, and the slope of the line
   through the origin is Rx, compared with the true value
   (revealed only at extraction) with a percentage error.
   CALIBRATION (enumerated over the full generatable space:
   7 unknowns x 9 ratio-arm pairs x every subset of rows
   with at least three distinct ratios, perfect balances at
   the 1 ohm decade granularity): worst per-row error
   1.16 percent, worst slope error 0.32 percent, both far
   inside the 3.5 percent rule.
   ============================================================ */

/* ---------- Theory, extras and test content for experiment 61 ---------- */
Object.assign(TOPICS_EN,{
"قنطرة ويتستون وشرط الاتزان":"The Wheatstone bridge and the balance condition",
"ذراعا النسبة والمقاومة المعيارية":"The ratio arms and the standard resistance",
"صندوق المقاومات العشري":"The decade resistance box",
"الجلفانومتر ذو الصفر المركزي وتيار الكاشف":"The centre-zero galvanometer and the detector current",
"اشتقاق Rx = R2·R3/R1":"Derivation of Rx = R2·R3/R1",
"الرسم: R3 مقابل R1/R2 والميل يساوي Rx":"The graph: R3 against R1/R2 and the slope equals Rx",
"حساسية القنطرة واختيار النسبة":"Bridge sensitivity and choosing the ratio",
"مصادر الخطأ في قياس المقاومات":"Error sources in resistance measurement"});

THEORY[61]={s:"قنطرة ويتستون شبكة من أربع مقاومات على شكل معيّن: ذراعا نسبة R1 وR2 في جانب، والمقاومة المعيارية R3 والمجهولة Rx في الجانب الآخر، وبطارية على أحد القطرين وجلفانومتر ذو صفر مركزي على القطر الآخر. حين يتساوى جهدا نقطتي الجلفانومتر لا يمر فيه تيار فتستقر إبرته على الصفر، وهذا هو الاتزان. قياس المقاومة هنا قياس صفري: لا نقرأ قيمة Rx من تدريج، بل نوازنها ضد مقاومة معيارية معلومة ونسبة معلومة، فتخرج قيمتها من حاصل ضرب النسبة في المعيارية، ولهذا تبلغ القنطرة دقة لا تبلغها قراءة العدادات المباشرة.",
fx:"R_2 R_3 = R_1 R_x \\qquad R_x = \\frac{R_2 \\cdot R_3}{R_1} \\qquad I_g = \\frac{V_{th}}{R_{th} + R_g}",
fp:"عند الاتزان: Rx = R2 × R3 / R1 ، وخارج الاتزان يسري في الجلفانومتر تيار كاشف يتناسب مع اختلال النسبتين",
d:"R1 وR2 ذراعا النسبة بالأوم، ويضبطهما الطالب من قيم جاهزة (200 أو 500 أو 1000 Ω). R3 هي المقاومة المعيارية من صندوق مقاومات عشري أصغر خطوة فيه 1 Ω. Rx هي المقاومة المجهولة. جهد البطارية (6 V في هذه المنصة) لا يدخل في قيمة Rx، بل في حساسية الكشف فقط. R_g مقاومة الجلفانومتر الداخلية. حدود الطريقة: دقة النتيجة محكومة بدقة المقاومة المعيارية وبخطوة الصندوق الأخيرة (1 Ω)، وبمقاومات الأسلاك والتلامس عند قياس مقاومات صغيرة جدًا، ولهذا تناسب القنطرة المقاومات المتوسطة من أجزاء الأوم إلى مئات الكيلو أوم.",
der:"اشتقاق شرط الاتزان: البطارية تغذي فرعين متوازيين. في الفرع الأول R1 ثم R2، فيكون جهد نقطة الوسط بينهما من قاعدة تقسيم الجهد V_B = V_s × R2/(R1+R2). وفي الفرع الثاني R3 ثم Rx، فيكون جهد نقطة الوسط المقابلة V_D = V_s × Rx/(R3+Rx). عند الاتزان يتساوى الجهدان فلا يسري تيار في الجلفانومتر: R2/(R1+R2) = Rx/(R3+Rx). وبالضرب التبادلي: R2(R3+Rx) = Rx(R1+R2)، وباختصار الحد المشترك من الطرفين يبقى R2·R3 = R1·Rx، ومنها Rx = R2·R3/R1. ولاحظ أن جهد البطارية اختفى من النتيجة: الاتزان يعتمد على النسب فقط، فلا يهم إن ضعفت البطارية قليلًا أثناء القياس.",
exp:"في هذه التجربة توازن القنطرة بيدك عند ثلاث نسب مختلفة على الأقل للمجهولة نفسها. عند كل نسبة تتوقع أن تجد R3 مختلفة، لأن R3 = Rx × (R1/R2): فإذا رسمت قيم R3 التي وازنت بها مقابل النسبة R1/R2 حصلت على خط مستقيم يمر بالأصل، ميله هو Rx نفسها. واتفاق الميل مع قيم الصفوف المنفردة هو الحكم على جودة موازناتك."};

THEORY_EN[61]={s:"The Wheatstone bridge is a network of four resistors in a diamond: two ratio arms R1 and R2 on one side, the standard resistance R3 and the unknown Rx on the other, a battery across one diagonal and a centre-zero galvanometer across the other. When the potentials of the two galvanometer nodes become equal, no current passes through it and its needle rests at zero: this is balance. Resistance measurement here is a null measurement: we do not read Rx off a scale, we balance it against a known standard and a known ratio, so its value comes out as the product of the ratio and the standard, and that is why a bridge reaches an accuracy that direct meter readings do not.",
fx:"R_2 R_3 = R_1 R_x \\qquad R_x = \\frac{R_2 \\cdot R_3}{R_1} \\qquad I_g = \\frac{V_{th}}{R_{th} + R_g}",
d:"R1 and R2 are the ratio arms in ohms, set by the student from ready values (200, 500 or 1000 Ω). R3 is the standard resistance from a decade resistance box whose smallest step is 1 Ω. Rx is the unknown resistance. The battery voltage (6 V on this bench) does not enter the value of Rx, only the sensitivity of detection. R_g is the internal resistance of the galvanometer. Limits of the method: the accuracy of the result is governed by the accuracy of the standard resistance and by the last step of the box (1 Ω), and by lead and contact resistances when measuring very small resistances, which is why the bridge suits medium resistances from fractions of an ohm to hundreds of kilo-ohms.",
der:"Derivation of the balance condition: the battery feeds two parallel branches. In the first branch, R1 then R2, so the potential of the midpoint between them follows from the voltage divider rule: V_B = V_s × R2/(R1+R2). In the second branch, R3 then Rx, and the potential of the opposite midpoint is V_D = V_s × Rx/(R3+Rx). At balance the two potentials are equal and no current flows in the galvanometer: R2/(R1+R2) = Rx/(R3+Rx). Cross multiplying gives R2(R3+Rx) = Rx(R1+R2), the common term cancels from both sides, leaving R2·R3 = R1·Rx, hence Rx = R2·R3/R1. Note that the battery voltage has vanished from the result: balance depends on ratios alone, so it does not matter if the battery weakens slightly during the measurement.",
exp:"In this experiment you balance the bridge by hand at at least three different ratios for the same unknown. At each ratio you should find a different R3, because R3 = Rx × (R1/R2): so if you plot the R3 values you balanced at against the ratio R1/R2 you obtain a straight line through the origin whose slope is Rx itself. The agreement of the slope with the individual row values is the verdict on the quality of your balances."};

TH_PLUS[61]={x:"مثال محلول: قنطرة متزنة عند R1 = 500 Ω وR2 = 1000 Ω وقراءة صندوق المقاومات R3 = 236 Ω. إذن Rx = R2×R3/R1 = 1000×236/500 = 472 Ω. ولو أعدت الموازنة عند نسبة معكوسة، R1 = 1000 وR2 = 500، لوجدت R3 = Rx×(R1/R2) = 944 Ω، وهي قراءة مختلفة تمامًا للمجهولة نفسها، لأن ما يثبت هو حاصل النسبة لا القراءة.",
a:"قنطرة ويتستون هي أداة القياس الدقيق للمقاومات في معامل الفيزياء والهندسة: معايرة المقاومات المعيارية، وقراءة حساسات الحرارة RTD ومقاومات الانفعال في جسور القياس، واكتشاف أعطال الكابلات بنسختها المعدلة (قنطرة موراي). ستقابلها في مقرر القياسات الكهربية بكلية العلوم.",
m:"الخلط الشائع: الظن أن إبرة الجلفانومتر على الصفر تعني أن لا تيار في الدائرة كلها. الحقيقة أن التيار يسري في الأذرع الأربعة طوال الوقت، والصفر يعني فقط أن تيار فرع الكاشف وحده انعدم لتساوي الجهدين عند طرفيه. وخطأ ثان: الظن أن القنطرة تقيس Rx مباشرة، بينما هي تقارنها بمعيارية ونسبة، فدقتها موروثة من دقتهما."};

TH_PLUS_EN[61]={x:"Worked example: a bridge balances at R1 = 500 Ω, R2 = 1000 Ω and a decade box reading of R3 = 236 Ω. Then Rx = R2×R3/R1 = 1000×236/500 = 472 Ω. If you repeated the balance at the reversed ratio, R1 = 1000 and R2 = 500, you would find R3 = Rx×(R1/R2) = 944 Ω, a completely different reading for the same unknown, because what stays fixed is the ratio product, not the reading.",
a:"The Wheatstone bridge is the precision instrument for resistance in physics and engineering laboratories: calibrating standard resistors, reading RTD temperature sensors and strain gauges in measurement bridges, and locating cable faults with its modified form (the Murray loop bridge). You will meet it in the electrical measurements course at the Faculty of Science.",
m:"The common confusion: thinking that a galvanometer needle at zero means no current anywhere in the circuit. In fact current flows in all four arms the whole time; zero means only that the detector branch current alone has vanished because the potentials at its two ends are equal. A second mistake: thinking the bridge measures Rx directly, while it compares it with a standard and a ratio, so its accuracy is inherited from theirs."};

FIG[61]={x:"R1/R2",y:"R3 (Ω)",fn:t=>t,cap:"خط الموازنة: المقاومة المعيارية اللازمة للاتزان تتناسب طرديًا مع النسبة R1/R2، والخط يمر بالأصل وميله هو المقاومة المجهولة Rx نفسها.",capEn:"The balance line: the standard resistance needed for balance is directly proportional to the ratio R1/R2; the line passes through the origin and its slope is the unknown resistance Rx itself."};

QUIZ[61]=[["شرط اتزان قنطرة ويتستون هو؟",["R1 + R2 = R3 + Rx","R1 × Rx = R2 × R3","R1/R3 = Rx/R2"],1,"من تساوي جهدي نقطتي الكاشف: R2/(R1+R2) = Rx/(R3+Rx)، وبالضرب التبادلي واختصار الحد المشترك يبقى R1 × Rx = R2 × R3."],
["ليه قياس القنطرة أدق من قراءة أومميتر مباشرة؟",["لأنها طريقة صفرية: تقارن المجهولة بمعيارية ونسبة معلومتين ولا تعتمد على تدريج عداد","لأن بطاريتها أقوى","لأن جلفانومترها أرخص"],0,"عند الصفر لا تهم معايرة تدريج الجلفانومتر، بل حساسيته فقط، فالدقة تنتقل من دقة المقاومة المعيارية والنسبة."],
["قنطرة متزنة عند R1 = R2 وقراءة الصندوق R3 = 318 Ω. قيمة Rx؟",["159 Ω","318 Ω","636 Ω"],1,"النسبة R2/R1 تساوي 1، فالمجهولة تساوي المعيارية نفسها: Rx = 318 Ω."],
["غيّرت النسبة من R1/R2 = 1 إلى R1/R2 = 5 للمجهولة نفسها. قراءة R3 عند الاتزان الجديد؟",["تقل إلى الخمس","تزيد خمسة أمثال","لا تتغير"],1,"من R3 = Rx × (R1/R2): مضاعفة النسبة خمس مرات تضاعف المعيارية اللازمة للاتزان خمس مرات."]];

QUIZ_EN[61]=[["The balance condition of a Wheatstone bridge is?",["R1 + R2 = R3 + Rx","R1 × Rx = R2 × R3","R1/R3 = Rx/R2"],1,"From the equality of the two detector node potentials: R2/(R1+R2) = Rx/(R3+Rx); cross multiplying and cancelling the common term leaves R1 × Rx = R2 × R3."],
["Why is a bridge measurement more accurate than a direct ohmmeter reading?",["It is a null method: it compares the unknown with a known standard and ratio and does not rely on a meter scale","Its battery is stronger","Its galvanometer is cheaper"],0,"At zero, the calibration of the galvanometer scale does not matter, only its sensitivity; the accuracy is inherited from the standard resistance and the ratio."],
["A bridge balances at R1 = R2 with a box reading R3 = 318 Ω. The value of Rx?",["159 Ω","318 Ω","636 Ω"],1,"The ratio R2/R1 equals 1, so the unknown equals the standard itself: Rx = 318 Ω."],
["You change the ratio from R1/R2 = 1 to R1/R2 = 5 for the same unknown. The new balance reading R3?",["Falls to one fifth","Rises fivefold","Stays the same"],1,"From R3 = Rx × (R1/R2): multiplying the ratio by five multiplies the standard needed for balance by five."]];

NUMGEN[61]=[
()=>{const c=[[200,1000,85],[500,1000,236],[200,500,140],[500,200,140],[1000,200,300]][ri(0,4)];const Rx=c[1]*c[2]/c[0];return _q(T(`قنطرة ويتستون متزنة عند R1 = ${_n(c[0],0)} Ω وR2 = ${_n(c[1],0)} Ω وR3 = ${_n(c[2],0)} Ω. قيمة Rx؟`,`A Wheatstone bridge balances at R1 = ${_n(c[0],0)} Ω, R2 = ${_n(c[1],0)} Ω and R3 = ${_n(c[2],0)} Ω. The value of Rx?`),_n(Rx,0)+" Ω",[_n(Rx*2,0)+" Ω",_n(Rx+100,0)+" Ω",_n(c[2],0)+" Ω"],T("Rx = R2×R3/R1 عند الاتزان.","Rx = R2×R3/R1 at balance."));},
()=>{const c=[[447,1],[318,2],[236,0.5],[562,2.5],[173,5]][ri(0,4)];const R3=c[0]*c[1];return _q(T(`مقاومة مجهولة ${_n(c[0],0)} Ω في قنطرة ويتستون عند نسبة R1/R2 = ${_n(c[1],1)}. قراءة صندوق المقاومات عند الاتزان؟`,`An unknown of ${_n(c[0],0)} Ω sits in a Wheatstone bridge at ratio R1/R2 = ${_n(c[1],1)}. The decade box reading at balance?`),_n(R3,0)+" Ω",[_n(c[0]+50,0)+" Ω",_n(R3+100,0)+" Ω",_n(R3*2,0)+" Ω"],T("R3 = Rx × (R1/R2) عند الاتزان.","R3 = Rx × (R1/R2) at balance."));},
()=>{const c=[[0.5,236],[2,636],[1,447],[2.5,1735],[5,865]][ri(0,4)];const Rx=c[1]/c[0];return _q(T(`على خط موازنة قنطرة يمر بالأصل: عند النسبة ${_n(c[0],1)} كانت R3 تساوي ${_n(c[1],0)} Ω. ميل الخط (وهو Rx)؟`,`On a bridge balance line through the origin: at ratio ${_n(c[0],1)}, R3 was ${_n(c[1],0)} Ω. The slope of the line (which is Rx)?`),_n(Rx,0)+" Ω",[_n(c[1]+90,0)+" Ω",_n(Rx*2,0)+" Ω",_n(Rx+111,0)+" Ω"],T("الميل = R3 ÷ النسبة لأن الخط يمر بالأصل.","The slope = R3 / ratio because the line passes through the origin."));}];

/* ---------- Exp 61 bench code (moved to labs/exp61.v1.js) ----------
   The Wheatstone bridge bench engine (LAB_WS, the detector
   physics and extraction functions, ws2SceneInner,
   buildWsBench, paintWsData) lives in labs/exp61.v1.js (Lab
   System V2) and is loaded on demand by the Lab System V2
   loader for experiment 61 in this file, exactly as Experiment
   50's bench lives in labs/exp50.v1.js. What stays in this
   monolith for Experiment 61, and why: the LAB_DEFS[61]
   descriptor with its init and instructions (platform registry
   data; its init runs only through startBenchLab, which the
   loader wraps, so LAB_WS exists by then), the theory, quiz and
   numeric content for 61, and the fs61 workspace shell, prep
   contract and Orbi guidance blocks, which read the bench's
   functions at run time behind their existing typeof guards,
   exactly as the fs50 shell reads Experiment 50's. No ws helper
   is called directly by any other experiment's bench, so
   nothing else had to stay behind. */
