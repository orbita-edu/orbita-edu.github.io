
"use strict";
/* Book worlds lesson-by-lesson development (2026-12-13): every one of
   the 116 book lessons gains a real lesson layer inside its detail —
   goal, law, a deeper idea and a common mistake written for that
   exact lesson, a computed example from the law's shape, a predict-
   before-you-measure check saved with book progress, and the four
   steps read/predict/measure/interpret. Each world and unit shows
   live lesson progress with a continue button, and the lesson bench
   gains an interpretation guide plus a next-lesson button that
   respects the unit-exam lock. Additive only: no screen, bench,
   quiz, gate or saved field is removed or renamed. */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){
 return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
var DATA={"scr-serway:0:0": ["التحليل البُعدي يفحص أي معادلة قبل حسابها: طرفاها يجب أن يحملا البُعد نفسه، وإلا فالمعادلة خاطئة مهما بدت مقنعة.", "Dimensional analysis checks any equation before computing: both sides must carry the same dimension, or the equation is wrong however convincing it looks.", "مساواة الوحدة بالبُعد: المتر والقدم وحدتان مختلفتان لبُعد واحد هو الطول.", "Confusing unit with dimension: metre and foot are different units of one dimension, length."], "scr-serway:0:1": ["القراءة الصادقة تُكتب بقيمة وعدم يقين معًا، وعدد الأرقام المعنوية يأتي من الأداة لا من رغبتنا في الدقة.", "An honest reading is written as value plus uncertainty; significant figures come from the instrument, not from our wish for precision.", "كتابة أرقام عشرية كثيرة من آلة حاسبة وكأن الأداة قاستها فعلًا.", "Writing many calculator decimals as if the instrument really measured them."], "scr-serway:0:2": ["اختر محاور مناسبة أولًا؛ المركبات تتغير بتغير المحاور لكن المتجه نفسه لا يتغير.", "Choose convenient axes first; components change with the axes but the vector itself does not.", "جمع مقداري متجهين متعامدين جمعًا عاديًا بدل فيثاغورس.", "Adding magnitudes of perpendicular vectors directly instead of using Pythagoras."], "scr-serway:0:3": ["القياسي يقيس التوازي وينعدم عند التعامد، والاتجاهي يقيس التعامد وينعدم عند التوازي؛ هما سؤالان متكاملان.", "The dot product measures parallelism and vanishes at 90 degrees; the cross product measures perpendicularity and vanishes when parallel. They are complementary questions.", "نسيان أن ناتج الضرب الاتجاهي متجه له اتجاه بقاعدة اليد اليمنى، لا عدد.", "Forgetting the cross product is a vector with a right-hand-rule direction, not a number."], "scr-serway:1:0": ["السرعة اللحظية ميل المماس لمنحنى الموضع-الزمن، والمتوسطة ميل الوتر بين نقطتين؛ الخلط بينهما يفسد قراءة أي رسم.", "Instantaneous velocity is the tangent slope of x-t; average velocity is the chord slope between two points. Mixing them ruins any graph reading.", "اعتبار الإزاحة هي المسافة المقطوعة دائمًا، مع أنها الفرق بين النهاية والبداية فقط.", "Treating displacement as distance travelled; it is only end minus start."], "scr-serway:1:1": ["معادلات التسارع الثابت لا تصلح إلا إذا كان التسارع ثابتًا فعلًا طوال الحركة.", "Constant-acceleration equations work only when acceleration truly stays constant throughout the motion.", "استخدامها مع مقاومة هواء أو قوة متغيرة وكأن التسارع ثابت.", "Using them with air drag or a varying force as if acceleration were constant."], "scr-serway:1:2": ["كل الأجسام تسقط بالتسارع نفسه في غياب الهواء؛ الكتلة لا تدخل في زمن السقوط.", "All bodies fall with the same acceleration without air; mass does not enter the fall time.", "الظن أن الجسم الأثقل يصل أولًا دائمًا، وهو أثر مقاومة الهواء لا الجاذبية.", "Thinking heavier bodies always land first; that is air drag, not gravity."], "scr-serway:1:3": ["الحركة الأفقية والرأسية مستقلتان ويجمعهما الزمن وحده؛ عند القمة السرعة الرأسية صفر والتسارع g كامل.", "Horizontal and vertical motions are independent, linked only by time; at the top vertical velocity is zero while acceleration is full g.", "الظن أن التسارع ينعدم عند أعلى نقطة لأن السرعة الرأسية صفر.", "Thinking acceleration vanishes at the top because vertical velocity is zero."], "scr-serway:2:0": ["القانون الأول حالة خاصة من الثاني عندما تنعدم المحصلة، ومخطط الجسم الحر يرسم القوى المؤثرة في الجسم فقط.", "The first law is the second with zero net force; a free-body diagram draws only forces acting on the body.", "رسم قوى يؤثر بها الجسم في غيره داخل مخطط الجسم الحر نفسه.", "Drawing forces the body exerts on others inside its own free-body diagram."], "scr-serway:2:1": ["الفعل ورد الفعل يؤثران في جسمين مختلفين، لذلك لا يلغيان بعضهما أبدًا على جسم واحد.", "Action and reaction act on different bodies, so they never cancel on one body.", "إلغاؤهما لأنهما متساويان ومتعاكسان رغم اختلاف الجسمين.", "Cancelling them because they are equal and opposite despite acting on different bodies."], "scr-serway:2:2": ["الاحتكاك الساكن يتكيف حتى حد أقصى، والحركي أصغر منه عادة؛ لذلك يصعب بدء الحركة أكثر من استمرارها.", "Static friction adapts up to a maximum and kinetic friction is usually smaller; starting motion is harder than keeping it.", "اعتبار الاحتكاك الساكن قيمة ثابتة دائمًا تساوي μsN.", "Treating static friction as always equal to μsN instead of up to that limit."], "scr-serway:2:3": ["الطفو هو محصلة ضغط السائل على الجسم، ويساوي وزن السائل المزاح سواء طفا الجسم أم غاص.", "Buoyancy is the net fluid pressure force and equals displaced fluid weight whether the body floats or sinks.", "ربط الطفو بوزن الجسم نفسه بدل حجم الجزء المغمور وكثافة السائل.", "Tying buoyancy to the body's weight instead of submerged volume and fluid density."], "scr-serway:3:0": ["الشغل ينقل الطاقة، ونظرية الشغل-الطاقة تختصر قوانين نيوتن عندما تهم السرعة لا الزمن.", "Work transfers energy; the work-energy theorem shortcuts Newton's laws when speed matters, not time.", "حساب شغل قوة عمودية على الإزاحة وكأنه غير صفري.", "Counting work by a force perpendicular to displacement as non-zero."], "scr-serway:3:1": ["طاقة الوضع تنتمي لمنظومة الجسم والأرض معًا، ونقطة الصفر اختيار حر لا يغير الفروق.", "Potential energy belongs to the body-Earth system; the zero point is a free choice that does not change differences.", "الخوف من طاقة وضع سالبة، وهي تعني فقط تحت مستوى الصفر المختار.", "Fearing negative potential energy; it only means below the chosen zero."], "scr-serway:3:2": ["القدرة معدل نقل الطاقة: نفس الشغل في زمن أقصر يعني قدرة أكبر، لا طاقة أكبر.", "Power is the rate of energy transfer: same work in less time means more power, not more energy.", "الخلط بين القدرة والطاقة وبين وحدتيهما الواط والجول.", "Confusing power with energy and their units, watt and joule."], "scr-serway:3:3": ["الدفع هو القوة مضروبة في زمن تأثيرها؛ إطالة زمن التصادم تخفض القوة القصوى، وهو مبدأ الوسائد الهوائية.", "Impulse is force times its duration; stretching collision time lowers peak force, the airbag principle.", "الظن أن الزخم يُحفظ في كل تصادم حتى مع دفع خارجي كبير.", "Assuming momentum is conserved even with a large external impulse."], "scr-serway:4:0": ["كل نقطة في الجسم الدوار لها السرعة الزاوية نفسها، لكن سرعتها الخطية تكبر مع بعدها عن المحور.", "Every point of a rotating body shares the angular velocity, but linear speed grows with distance from the axis.", "مساواة السرعة الخطية لكل نقاط العجلة الدوارة.", "Giving every point of a rotating wheel the same linear speed."], "scr-serway:4:1": ["عزم القصور يعتمد على توزيع الكتلة حول المحور لا على الكتلة وحدها؛ كتلة بعيدة عن المحور أصعب تدويرًا.", "Moment of inertia depends on mass distribution about the axis, not mass alone; mass far from the axis is harder to spin.", "استخدام كتلة الجسم وحدها للحكم على صعوبة تدويره.", "Judging rotational difficulty from mass alone."], "scr-serway:4:2": ["العزم هو القوة مضروبة في ذراعها العمودية؛ قوة كبيرة على خط المحور لا تدير شيئًا.", "Torque is force times its perpendicular lever arm; a large force through the axis turns nothing.", "حساب العزم بالقوة وحدها دون زاوية تأثيرها وذراعها.", "Computing torque from force alone, ignoring angle and lever arm."], "scr-serway:4:3": ["عند انعدام العزم الخارجي يبقى الزخم الزاوي ثابتًا، فتقصير نصف القطر يسرّع الدوران كما تفعل المتزلجة.", "With no external torque angular momentum stays constant, so pulling mass inward speeds rotation, as a skater does.", "الظن أن الطاقة الحركية الدورانية محفوظة أيضًا عند ضم الذراعين، وهي تزيد بشغل العضلات.", "Assuming rotational kinetic energy is also conserved when arms pull in; muscle work increases it."], "scr-serway:5:0": ["زمن البندول لا يعتمد على كتلته ولا على سعة صغيرة، بل على الطول وg فقط.", "Pendulum period depends only on length and g, not on mass or small amplitude.", "تعليق كتلة أثقل لتسريع البندول.", "Hanging a heavier mass to speed up a pendulum."], "scr-serway:5:1": ["سرعة الموجة يحددها الوسط وشد الوتر، والتردد يحدده المصدر؛ الطول الموجي يتكيف بينهما.", "Wave speed is set by the medium and tension, frequency by the source; wavelength adapts between them.", "الظن أن رفع التردد يرفع سرعة الموجة في الوسط نفسه.", "Thinking higher frequency raises wave speed in the same medium."], "scr-serway:5:2": ["الرنين يحدث عندما يقود التردد الخارجي المنظومة عند ترددها الطبيعي فتتراكم السعة.", "Resonance occurs when driving matches the natural frequency and amplitude builds up.", "اعتبار الرنين مجرد اهتزاز كبير دون شرط تطابق التردد.", "Calling any large vibration resonance without frequency matching."], "scr-serway:5:3": ["سرعة الصوت في الهواء تكبر مع حرارة الهواء، ولا تعتمد عمليًا على تردد الصوت أو شدته.", "Sound speed in air rises with air temperature and practically not with pitch or loudness.", "الظن أن الصوت الأعلى ترددًا يصل أسرع.", "Thinking higher-pitched sound arrives faster."], "scr-serway:6:0": ["المقاومة خاصية للمادة والأبعاد والحرارة، وقانون أوم علاقة خطية لا تصف كل المواد.", "Resistance is a property of material, geometry and temperature; Ohm's law is a linear relation not every material obeys.", "اعتبار قانون أوم قانون طبيعة عامًا ينطبق على الدايود والمصباح المتوهج بنفس الخطية.", "Treating Ohm's law as universal, linear even for diodes and hot filaments."], "scr-serway:6:1": ["قانونا كيرشوف هما حفظ الشحنة وحفظ الطاقة في صورة دوائر.", "Kirchhoff's laws are charge and energy conservation written for circuits.", "تطبيق مقسم الجهد على مقاومات متوازية أو محملة بحمل يغير النسبة.", "Applying the voltage divider to parallel or loaded resistors that change the ratio."], "scr-serway:6:2": ["المجال حول سلك مستقيم دوائر مغلقة حوله، واتجاهه بقاعدة اليد اليمنى لا باتجاه التيار نفسه.", "The field around a straight wire forms closed circles; its direction follows the right-hand rule, not the current direction.", "رسم خطوط المجال موازية للسلك بدل دوائر حوله.", "Drawing field lines parallel to the wire instead of circles around it."], "scr-serway:6:3": ["الحث يحتاج تغيرًا في التدفق المغناطيسي، لا مجرد وجود مجال قوي ثابت.", "Induction needs changing magnetic flux, not merely a strong steady field.", "توقع تيار مستحث من مغناطيس ساكن قوي داخل ملف.", "Expecting induced current from a strong stationary magnet inside a coil."], "scr-serway:7:0": ["التداخل والحيود وجهان لمبدأ واحد: تراكب موجات متماسكة بفروق مسار.", "Interference and diffraction are two faces of one principle: superposition of coherent waves with path differences.", "اعتبار الحيود انكسارًا عند حافة الشق.", "Treating diffraction as refraction at the slit edge."], "scr-serway:7:1": ["شدة الضوء تحدد عدد الإلكترونات، وتردده يحدد طاقة كل إلكترون؛ الخلط بينهما أسقط النظرية الموجية الكلاسيكية.", "Intensity sets electron count, frequency sets each electron's energy; confusing them sank the classical wave theory.", "زيادة شدة ضوء تحت تردد العتبة لانتزاع إلكترونات.", "Raising intensity below threshold frequency to eject electrons."], "scr-serway:7:2": ["خطوط الطيف بصمة مستويات طاقة مكماة، وكل خط انتقال بين مستويين لا مدار كامل.", "Spectral lines fingerprint quantized energy levels; each line is a transition between two levels.", "اعتبار الخط الطيفي صورة للمدار نفسه.", "Treating a spectral line as a picture of an orbit."], "scr-serway:7:3": ["معظم جسيمات ألفا مرت مستقيمة وقليلها ارتد بعنف، فاستنتج رذرفورد نواة صغيرة كثيفة موجبة.", "Most alpha particles passed straight and a few bounced violently, so Rutherford inferred a tiny dense positive nucleus.", "الظن أن الذرة كرة مصمتة موزعة الشحنة بالتساوي.", "Imagining the atom as a solid ball of evenly spread charge."], "scr-hecht:0:0": ["سنيل يحفظ مركبة متجه الموجة الموازية للسطح، لذلك ينحني الشعاع نحو العمودي عند دخول وسط أعلى معاملًا.", "Snell conserves the wave-vector component parallel to the surface, so rays bend toward the normal entering a higher index.", "قياس الزوايا من السطح بدل من العمودي على السطح.", "Measuring angles from the surface instead of from the normal."], "scr-hecht:0:1": ["الانعكاس الكلي يحتاج شرطين معًا: من أعلى إلى أقل معاملًا، وزاوية أكبر من الحرجة.", "Total internal reflection needs both conditions: higher to lower index, and angle beyond critical.", "توقعه عند الانتقال من الهواء إلى الزجاج.", "Expecting it going from air into glass."], "scr-hecht:0:2": ["معامل الانكسار يعتمد على الطول الموجي، لذلك يفرق المنشور الألوان ولكل لون زاوية انحرافه.", "Index depends on wavelength, so a prism spreads colours, each with its own deviation.", "اعتبار انحراف المنشور واحدًا لكل الألوان.", "Giving a prism one deviation for all colours."], "scr-hecht:0:3": ["الفتحة العددية تحدد مخروط القبول الذي يدخل الليف ويبقى محبوسًا بالانعكاس الكلي.", "Numerical aperture sets the acceptance cone that enters the fibre and stays trapped by total internal reflection.", "إدخال شعاع بزاوية كبيرة جدًا وتوقع بقائه داخل الليف.", "Launching at too steep an angle and expecting guidance."], "scr-hecht:1:0": ["معادلة العدسة الرقيقة تقريب يصلح قرب المحور، وإشارات المسافات جزء من القانون لا زخرفة.", "The thin-lens equation is a near-axis approximation, and sign conventions are part of the law, not decoration.", "إهمال إشارة مسافة الصورة التقديرية في العدسة المقعرة.", "Dropping the sign of a virtual image distance for a diverging lens."], "scr-hecht:1:1": ["الأشعة الثلاثة الرئيسية: الموازي يمر بالبؤرة، والمار بالمركز يستقيم، والمار بالبؤرة يخرج موازيًا.", "Three principal rays: parallel through the focus, through the centre straight, through the focus out parallel.", "رسم شعاع مار بمركز العدسة منحنيًا.", "Bending the ray through the lens centre."], "scr-hecht:1:2": ["قدرات العدسات المتلاصقة تجمع بالديوبتر، لذلك نظارة أقوى تعني بعدًا بؤريًا أقصر.", "Powers of lenses in contact add in dioptres, so stronger glasses mean shorter focal length.", "جمع الأبعاد البؤرية بدل جمع القدرات.", "Adding focal lengths instead of powers."], "scr-hecht:1:3": ["الزيغ الكروي من أشعة الحافة واللوني من اختلاف المعامل مع اللون، وتصغير الفتحة يخفف الأول.", "Spherical aberration comes from edge rays, chromatic from index varying with colour; stopping down eases the first.", "الظن أن عدسة واحدة مثالية تلغي كل العيوب عند كل الفتحات.", "Expecting one perfect lens to remove all aberrations at every aperture."], "scr-hecht:2:0": ["الطور هو ما يقرر التداخل: فرق مسار بمضاعفات الطول الموجي بناء، وبأنصافه هدام.", "Phase decides interference: path difference of whole wavelengths is constructive, half wavelengths destructive.", "جمع الشدات مباشرة بدل جمع السعات ثم تربيعها.", "Adding intensities directly instead of adding amplitudes then squaring."], "scr-hecht:2:1": ["انعكاس واحد من وسط أعلى يقلب الطور نصف موجة، وهو سر ألوان فقاعات الصابون وطبقات منع الانعكاس.", "One reflection from a higher index flips phase by half a wave, the secret of soap-film colours and anti-reflection coatings.", "نسيان قلب الطور عند الانعكاس من سطح أعلى معاملًا.", "Forgetting the phase flip on reflection from a higher index."], "scr-hecht:2:2": ["كل هدبة تعبر في ميكلسون تعني تغير مسار بمقدار طول موجي واحد، فيقيس الإزاحات بدقة النانومتر.", "Each fringe crossing in Michelson means one wavelength of path change, measuring displacements to nanometres.", "اعتبار كل هدبة طولًا موجيًا كاملًا في إزاحة المرآة بدل نصفه.", "Counting each fringe as a full wavelength of mirror motion instead of half."], "scr-hecht:2:3": ["حلقات نيوتن تتزاحم للخارج لأن سمك فجوة الهواء ينمو تربيعيًا مع نصف القطر.", "Newton's rings crowd outward because air-gap thickness grows quadratically with radius.", "توقع حلقات متساوية التباعد كهدب الشق المزدوج.", "Expecting equally spaced rings like double-slit fringes."], "scr-hecht:3:0": ["عرض الشق الأضيق يعطي نمط حيود أوسع، علاقة عكسية تحكم كل أجهزة التصوير.", "A narrower slit gives a wider diffraction pattern, an inverse relation governing all imaging.", "الظن أن شقًا أضيق يعطي بقعة أضيق دائمًا.", "Thinking a narrower slit always gives a narrower spot."], "scr-hecht:3:1": ["هدب يونج تداخل بين شقين داخل غلاف حيود كل شق، فتختفي هدب عند حدود الغلاف.", "Young fringes are two-slit interference inside each slit's diffraction envelope, so fringes vanish at envelope minima.", "تجاهل غلاف الحيود عند تفسير شدات الهدب.", "Ignoring the diffraction envelope when explaining fringe intensities."], "scr-hecht:3:2": ["قدرة تحليل المحزوز تكبر مع عدد الشقوق المضيئة ورتبة الطيف، لا مع تباعد الشقوق وحده.", "Grating resolving power grows with illuminated grooves and order, not groove spacing alone.", "الحكم على المحزوز بعدد خطوطه في المليمتر فقط.", "Judging a grating only by lines per millimetre."], "scr-hecht:3:3": ["قرص آيري حد فيزيائي لدقة أي تلسكوب أو مجهر: فتحة أكبر وطول موجي أقصر يعني تفاصيل أدق.", "The Airy disk is a physical resolution limit for any telescope or microscope: larger aperture and shorter wavelength mean finer detail.", "الظن أن تكبير الصورة بلا حد يكشف تفاصيل جديدة دائمًا.", "Thinking unlimited magnification always reveals new detail."], "scr-hecht:4:0": ["المحلل الثاني يمرر مركبة المجال الموازية لمحوره، لذلك الشدة تتبع مربع جيب التمام.", "The second polarizer passes the field component along its axis, so intensity follows cos squared.", "توقع انعدام الضوء عند 45 درجة بدل نقصه للنصف.", "Expecting darkness at 45 degrees instead of half intensity."], "scr-hecht:4:1": ["عند زاوية بروستر ينعكس الضوء مستقطبًا تمامًا، وهي فكرة نظارات الشمس المستقطبة ضد وهج الطرق والماء.", "At Brewster's angle reflected light is fully polarized, the idea behind polarized sunglasses against road and water glare.", "اعتبار الانعكاس عن أي سطح مستقطبًا تمامًا عند أي زاوية.", "Treating reflection from any surface as fully polarized at any angle."], "scr-hecht:4:2": ["الصفيحة ربع الموجية تحول الخطي إلى دائري لأنها تؤخر مركبة عن أخرى بربع دورة.", "A quarter-wave plate turns linear into circular by delaying one component a quarter cycle.", "الظن أن الصفيحة الموجية تمتص أحد الاستقطابين كالمستقطب.", "Thinking a wave plate absorbs one polarization like a polarizer."], "scr-hecht:4:3": ["زاوية دوران الاستقطاب تتناسب مع التركيز وطول المسار، فيقيس البولاريمتر تركيز السكر دون لمس العينة كيميائيًا.", "Rotation angle scales with concentration and path length, so a polarimeter measures sugar concentration without chemistry.", "نسيان أن اتجاه الدوران يميز بين صورتين مرآويتين للجزيء.", "Forgetting rotation direction distinguishes mirror-image molecules."], "scr-hecht:5:0": ["الليزر انبعاث محفز منظم: فوتون واحد يستنسخ فوتونات متماثلة الطور والاتجاه داخل تجويف رنيني.", "A laser is organized stimulated emission: one photon clones identical in-phase photons inside a resonant cavity.", "اعتبار الليزر مجرد مصباح شديد السطوع.", "Treating a laser as merely a very bright lamp."], "scr-hecht:5:1": ["طول التماسك يحدد أكبر فرق مسار تبقى عنده الهدب واضحة، ويرتبط بعرض الخط الطيفي عكسيًا.", "Coherence length sets the largest path difference with clear fringes and is inverse to spectral linewidth.", "توقع هدب واضحة عند فروق مسار أكبر بكثير من طول التماسك.", "Expecting clear fringes far beyond the coherence length."], "scr-hecht:5:2": ["المعايرة بخطوط معروفة تحول زوايا المطياف إلى أطوال موجية، وبدونها الأرقام بلا معنى.", "Calibration with known lines turns spectrometer angles into wavelengths; without it numbers mean nothing.", "قراءة الطول الموجي من الزاوية مباشرة دون معايرة.", "Reading wavelength straight from angle without calibration."], "scr-hecht:5:3": ["تعريف مصباح مجهول مطابقة بصمته الطيفية بخطوط عناصر معروفة، لا بلون ضوئه الظاهر.", "Identifying an unknown lamp matches its spectral fingerprint to known element lines, not its apparent colour.", "الحكم على المصباح من لونه بالعين فقط.", "Judging a lamp by eye colour alone."], "scr-cengel:0:0": ["اختيار حدود النظام أول خطوة: ما يعبر الحدود طاقة أو كتلة، وما يبقى داخلها حالة.", "Choosing system boundaries is step one: what crosses is energy or mass, what stays is state.", "بدء الحل قبل تحديد النظام وحدوده.", "Starting a solution before defining the system and its boundary."], "scr-cengel:0:1": ["الضغط المطلق هو المقياسي زائد الجوي، وقوانين الغاز تستخدم المطلق دائمًا.", "Absolute pressure is gauge plus atmospheric, and gas laws always use absolute.", "إدخال الضغط المقياسي في قانون الغاز المثالي.", "Putting gauge pressure into the ideal-gas law."], "scr-cengel:0:2": ["الحجم النوعي مقلوب الكثافة، ويظهر في جداول البخار أكثر من الكثافة نفسها.", "Specific volume is the reciprocal of density and appears in steam tables more than density itself.", "الخلط بين الحجم النوعي والحجم الكلي.", "Confusing specific volume with total volume."], "scr-cengel:0:3": ["بويل حالة خاصة من الغاز المثالي عند ثبات الحرارة والكتلة، لا قانون مستقل عنهما.", "Boyle is the ideal-gas law at fixed temperature and mass, not independent of them.", "تطبيقه مع تغير الحرارة أو تسرب الغاز.", "Applying it while temperature changes or gas leaks."], "scr-cengel:1:0": ["الطاقة الداخلية خاصية حالة تعتمد على الحرارة أساسًا للغاز المثالي، لا على الطريق.", "Internal energy is a state property depending mainly on temperature for an ideal gas, not on path.", "اعتبار الحرارة والشغل خاصيتي حالة مثلهما.", "Treating heat and work as state properties like it."], "scr-cengel:1:1": ["فورييه: معدل التوصيل يتناسب مع المساحة وفرق الحرارة ويعكس مع السمك.", "Fourier: conduction rate scales with area and temperature difference and inversely with thickness.", "الظن أن عازلًا أسمك ينقل حرارة أكثر.", "Thinking thicker insulation conducts more heat."], "scr-cengel:1:2": ["الحمل يجمع التوصيل عند السطح مع حركة المائع، ومعامله h يلخص سرعة المائع وطبيعته.", "Convection combines surface conduction with fluid motion; coefficient h summarises fluid speed and nature.", "اعتبار h خاصية مادة ثابتة كالتوصيلية.", "Treating h as a fixed material property like conductivity."], "scr-cengel:1:3": ["الإشعاع لا يحتاج وسطًا ويتبع القوة الرابعة للحرارة المطلقة، لذلك تسخن الأجسام المتوهجة بسرعة.", "Radiation needs no medium and follows absolute temperature to the fourth power, so glowing bodies heat fast.", "إدخال الحرارة بالسيليزيوس في قانون ستيفان-بولتزمان.", "Putting Celsius temperature into Stefan-Boltzmann."], "scr-cengel:2:0": ["شغل الحد مساحة تحت منحنى P-V، وشغل العمود عزم في زاوية؛ كلاهما عبور طاقة لا خاصية.", "Boundary work is area under P-V, shaft work is torque times angle; both are energy crossing, not properties.", "حساب شغل الحد في حجم ثابت وكأنه غير صفري.", "Counting boundary work at constant volume as non-zero."], "scr-cengel:2:1": ["الإنثالبي يجمع الطاقة الداخلية وشغل التدفق، لذلك يحكم عمليات التدفق المستقر كالتوربينات.", "Enthalpy bundles internal energy with flow work, so it governs steady-flow devices like turbines.", "استخدام الطاقة الداخلية وحدها في توربين متدفق.", "Using internal energy alone for a flowing turbine."], "scr-cengel:2:2": ["أثناء تغير الطور تذهب الحرارة لفك الروابط لا لرفع الحرارة، فيثبت مقياس الحرارة رغم التسخين.", "During phase change heat breaks bonds instead of raising temperature, so the thermometer holds steady while heating.", "توقع ارتفاع الحرارة باستمرار أثناء الغليان.", "Expecting temperature to keep rising during boiling."], "scr-cengel:2:3": ["تجربة جول أثبتت أن الشغل الميكانيكي والحرارة صورتان لطاقة واحدة بمكافئ ثابت.", "Joule's experiment proved mechanical work and heat are one energy with a fixed equivalent.", "اعتبار الحرارة مادة سائلة تنتقل بين الأجسام.", "Treating heat as a fluid substance moving between bodies."], "scr-cengel:3:0": ["في العملية متساوية الحرارة للغاز المثالي الطاقة الداخلية ثابتة، فكل الشغل يأتي من حرارة داخلة.", "In isothermal ideal-gas expansion internal energy is constant, so all work comes from heat in.", "الظن أن ثبات الحرارة يعني انعدام انتقال الحرارة.", "Thinking constant temperature means no heat transfer."], "scr-cengel:3:1": ["الأديباتية تعني لا حرارة تعبر، لا ثبات الحرارة؛ التمدد الأديباتي يبرد الغاز.", "Adiabatic means no heat crosses, not constant temperature; adiabatic expansion cools the gas.", "مساواة الأديباتية بمتساوية الحرارة.", "Equating adiabatic with isothermal."], "scr-cengel:3:2": ["مساحة الدورة المغلقة على P-V هي الشغل الصافي، واتجاه الدورة يقرر محركًا أم ثلاجة.", "Enclosed P-V area is net work, and cycle direction decides engine or refrigerator.", "قراءة الشغل من نقطة واحدة على المنحنى بدل المساحة.", "Reading work from one point on the curve instead of area."], "scr-cengel:3:3": ["التمدد الحراري كسري: كل جزء يتمدد بالنسبة نفسها، لذلك تكبر الفجوات مع الأجسام.", "Thermal expansion is fractional: every part expands by the same ratio, so holes grow with the body.", "الظن أن ثقبًا في صفيحة ساخنة يضيق.", "Thinking a hole in a heated plate shrinks."], "scr-cengel:4:0": ["المحرك الحراري يحول جزءًا من الحرارة لشغل ويرفض الباقي لمخزن بارد، ولا مفر من الرفض.", "A heat engine converts part of heat to work and rejects the rest to a cold sink; rejection is unavoidable.", "تصميم محرك يحول كل الحرارة لشغل دون رفض.", "Designing an engine converting all heat to work with no rejection."], "scr-cengel:4:1": ["كفاءة كارنو حد أعلى تفرضه حرارتا المخزنين بالمطلق، ولا محرك حقيقي يبلغها.", "Carnot efficiency is an upper bound set by absolute reservoir temperatures; no real engine reaches it.", "حسابها بحرارات سيليزيوس.", "Computing it with Celsius temperatures."], "scr-cengel:4:2": ["الإنتروبيا تقيس انتشار الطاقة واتجاه العمليات: الكون يتجه لزيادة إنتروبيته الكلية.", "Entropy measures energy dispersal and process direction: total entropy of the universe increases.", "الظن أن إنتروبيا أي جزء لا تنقص أبدًا، وهي تنقص محليًا على حساب الخارج.", "Thinking any part's entropy never decreases; it can locally at the surroundings' expense."], "scr-cengel:4:3": ["رانكين للبخار وأوتو للبنزين وديزل للضغط العالي، وكلها كارنو مشوهة بقيود عملية.", "Rankine for steam, Otto for petrol, Diesel for high compression: all Carnot deformed by practical limits.", "مقارنة كفاءاتها دون ذكر حدود الحرارة والضغط لكل دورة.", "Comparing efficiencies without each cycle's temperature and pressure limits."], "scr-cengel:5:0": ["الثلاجة تنقل الحرارة من بارد لساخن بشغل داخل، ولا تخلق البرودة من العدم.", "A refrigerator moves heat from cold to hot with work input; it does not create cold from nothing.", "اعتبار فتح باب الثلاجة تبريدًا للغرفة.", "Thinking an open fridge door cools the room."], "scr-cengel:5:1": ["معامل أداء الثلاجة قد يتجاوز واحدًا لأنه نسبة نقل لا كفاءة تحويل.", "Refrigerator COP can exceed one because it is a transfer ratio, not a conversion efficiency.", "رفض COP أكبر من واحد وكأنه يخالف حفظ الطاقة.", "Rejecting COP above one as violating energy conservation."], "scr-cengel:5:2": ["المضخة الحرارية ثلاجة معكوسة الهدف: تسلم للبيت حرارة أكبر من الشغل المستهلك.", "A heat pump is a refrigerator with reversed purpose: it delivers more heat than the work consumed.", "الظن أنها تولد حرارة من لا شيء.", "Thinking it generates heat from nothing."], "scr-cengel:5:3": ["العزل يبطئ التسرب ولا يمنعه، وأكبر مكسب من أول سماكة ثم يتناقص العائد.", "Insulation slows leakage, never stops it; the first thickness gains most, then returns diminish.", "مضاعفة السمك وتوقع نصف التسرب كل مرة بلا حد عملي.", "Doubling thickness expecting half the leak forever with no practical limit."], "scr-floyd:0:0": ["الجهد فرق بين نقطتين دائمًا، والتيار تدفق شحنة، والمقاومة نسبة بينهما لا مادة تستهلك التيار.", "Voltage is always a difference between two points, current is charge flow, resistance their ratio, not a material consuming current.", "قول جهد نقطة واحدة دون مرجع، أو أن المقاومة تستهلك التيار.", "Speaking of one point's voltage with no reference, or resistance consuming current."], "scr-floyd:0:1": ["القدرة المبددة حرارة في المقاومة تتبع مربع الجهد، فمضاعفة الجهد تربع الحرارة.", "Power dissipated as heat in a resistor follows voltage squared, so doubling voltage quadruples heating.", "مضاعفة الجهد وتوقع ضعف القدرة فقط.", "Doubling voltage and expecting only double power."], "scr-floyd:0:2": ["التوالي تيار واحد وجهود تتقسم، والتوازي جهد واحد وتيارات تتقسم؛ احفظ أيهما ثابت.", "Series shares one current and splits voltage; parallel shares one voltage and splits current. Remember which is common.", "تقسيم التيار بالتساوي على فروع متوازية مختلفة المقاومة.", "Splitting current equally among unequal parallel branches."], "scr-floyd:0:3": ["كيرشوف حفظ شحنة عند العقدة وحفظ طاقة حول الحلقة، ويعملان في أي دائرة مهما تعقدت.", "Kirchhoff is charge conservation at a node and energy around a loop, valid in any circuit however complex.", "نسيان إشارة الجهد حسب اتجاه عبور العنصر في الحلقة.", "Forgetting voltage sign by traversal direction in a loop."], "scr-floyd:1:0": ["مقسم الجهد نسبة مقاومات، وأي حمل يوصل بالخرج يغير النسبة لأنه يوازي المقاومة السفلية.", "A divider is a resistance ratio; any load on the output changes it by paralleling the lower resistor.", "استخدام المقسم مصدر قدرة لحمل يسحب تيارًا كبيرًا.", "Using a divider as a power source for a heavy load."], "scr-floyd:1:1": ["المقاومة المتغيرة وحساسات الضوء والحرارة تحول الكمية الفيزيائية لجهد يقرأه المتحكم.", "Potentiometers and light/temperature sensors turn a physical quantity into a voltage a controller can read.", "توقع علاقة خطية من حساس LDR وهو لوغاريتمي تقريبًا.", "Expecting a linear response from an LDR, which is roughly logarithmic."], "scr-floyd:1:2": ["القنطرة تقيس بدقة لأنها تبحث عن صفر، والصفر أسهل كشفًا من قيمة كبيرة.", "A bridge measures precisely because it seeks zero, and zero is easier to detect than a large value.", "قراءة القنطرة وهي غير متوازنة وكأنها قياس نهائي.", "Reading an unbalanced bridge as a final measurement."], "scr-floyd:1:3": ["الفولتميتر نفسه حمل يوازي ما يقيسه، فمقاومته الداخلية المنخفضة تخفض الجهد المقاس.", "A voltmeter is itself a load in parallel with what it measures; low internal resistance drags the measured voltage down.", "الظن أن القياس لا يغير الدائرة المقاسة أبدًا.", "Assuming measurement never changes the circuit measured."], "scr-floyd:2:0": ["المكثف يقاوم تغير جهده: عند ثابت زمن واحد يصل 63% من النهاية، وبعد خمسة يعد مشحونًا عمليًا.", "A capacitor resists voltage change: at one time constant it reaches 63% of final, after five it counts as charged.", "اعتبار الشحن خطيًا مع الزمن.", "Treating charging as linear in time."], "scr-floyd:2:1": ["الملف يقاوم تغير تياره ويخزن الطاقة مغناطيسيًا، ومفاعلته تكبر مع التردد عكس المكثف.", "An inductor resists current change and stores energy magnetically; its reactance grows with frequency, opposite a capacitor.", "فتح دائرة ملف فجأة دون مسار لتياره فتتولد شرارة جهد عال.", "Opening an inductor circuit suddenly with no path for its current, sparking a voltage spike."], "scr-floyd:2:2": ["الدايود لا يفتح فجأة عند 0.7 فولت؛ التيار ينمو أسيًا وجهد الركبة تقريب عملي.", "A diode does not switch suddenly at 0.7 V; current grows exponentially and the knee is a practical approximation.", "رسم خاصية الدايود خطًا عموديًا عند 0.7 فولت.", "Drawing the diode characteristic as a vertical line at 0.7 V."], "scr-floyd:2:3": ["التنعيم مكثف يملأ فجوات التقويم، وتموجه يقل بكبر السعة ويزيد بتيار الحمل.", "Smoothing is a capacitor filling rectifier gaps; ripple falls with capacitance and rises with load current.", "توقع خرج مستمر تمامًا من مقوم ومكثف صغير تحت حمل كبير.", "Expecting perfectly smooth DC from a rectifier and small capacitor under heavy load."], "scr-floyd:3:0": ["الترانزستور كمفتاح يعمل بين القطع والتشبع، وتيار قاعدة صغير يتحكم في تيار مجمع كبير.", "A transistor switch works between cutoff and saturation; small base current controls large collector current.", "تشغيله في المنطقة الخطية كمفتاح فيسخن ويهدر قدرة.", "Running it in the linear region as a switch, wasting power as heat."], "scr-floyd:3:1": ["الكسب نسبة خرج لدخل، وحدوده التغذية: الخرج لا يتجاوز جهد التغذية مهما كبر الكسب.", "Gain is output over input, bounded by supply: output cannot exceed supply voltage however large the gain.", "توقع خرج أكبر من جهد التغذية بكسب عال.", "Expecting output beyond the supply rails from high gain."], "scr-floyd:3:2": ["الزينر يعمل في الانهيار العكسي المنظم، ومقاومة على التوالي تحد تياره وتحميه.", "A zener works in controlled reverse breakdown, with a series resistor limiting and protecting its current.", "توصيل الزينر مباشرة بمصدر دون مقاومة تحديد تيار.", "Connecting a zener straight to a supply with no current-limiting resistor."], "scr-floyd:3:3": ["نقطة التشغيل تحدد أين يقف الترانزستور بين القطع والتشبع، وانحرافها يقص الإشارة من جهة.", "The Q-point sets where the transistor sits between cutoff and saturation; drifting it clips the signal on one side.", "تضخيم إشارة كبيرة حول نقطة قريبة من التشبع دون قص.", "Amplifying a large signal around a Q-point near saturation without clipping."], "scr-floyd:4:0": ["الفيوز أضعف حلقة مقصودة تنصهر قبل الأسلاك، وقيمته تختار فوق تيار التشغيل ودون تيار الخطر.", "A fuse is a deliberate weakest link melting before wiring; its rating sits above operating current and below danger.", "استبدال فيوز محترق بآخر أكبر دون علاج سبب القصر.", "Replacing a blown fuse with a larger one without fixing the short."], "scr-floyd:4:1": ["PWM يبدل بسرعة فيرى الحمل متوسط الجهد، وكفاءته عالية لأن المفتاح إما مفتوح أو مغلق.", "PWM switches fast so the load sees average voltage; efficiency is high because the switch is fully on or off.", "خفض جهد محرك بمقاومة متغيرة وإهدار الفرق حرارة.", "Dropping motor voltage with a variable resistor and wasting the difference as heat."], "scr-floyd:4:2": ["المحول ينقل قدرة مترددة بنسبة لفات، ولا يعمل مع مستمر ثابت لأنه يحتاج تدفقًا متغيرًا.", "A transformer transfers AC power by turns ratio and cannot work on steady DC because it needs changing flux.", "تغذية محول ببطارية وتوقع خرج مستمر مضاعف.", "Feeding a transformer from a battery expecting stepped DC out."], "scr-floyd:4:3": ["الكفاءة خرج على دخل، وكل فرق بينهما حرارة في مكان ما يجب تتبعها.", "Efficiency is output over input; every difference is heat somewhere to be traced.", "حساب كفاءة فوق 100% بنسيان قدرة دخل مساعدة.", "Computing over 100% efficiency by forgetting an auxiliary input."], "scr-floyd:5:0": ["البوابات المنطقية قرارات بجهود: عال ومنخفض، وجدول الحقيقة عقدها الكامل.", "Logic gates are decisions made of voltages, high and low; the truth table is their full contract.", "ترك مدخل بوابة عائمًا دون مستوى محدد.", "Leaving a gate input floating with no defined level."], "scr-floyd:5:1": ["جدول الحقيقة يعدد كل الاحتمالات، ومنه تبنى الدالة والدائرة دون تخمين.", "A truth table lists every combination; function and circuit are built from it without guessing.", "اختبار حالة واحدة والحكم على البوابة كلها.", "Testing one case and judging the whole gate."], "scr-floyd:5:2": ["الموسفت مفتاح يتحكم فيه الجهد لا التيار، وهو قلب كل معالج حديث بمليارات الترانزستورات.", "A MOSFET is a voltage-controlled switch, the heart of every modern processor with billions of transistors.", "سحب تيار كبير من بوابة الموسفت وكأنها قاعدة ترانزستور ثنائي.", "Drawing large gate current as if it were a bipolar base."], "scr-floyd:5:3": ["المحول الرقمي-التناظري يحول كودًا لجهد بدرجات، ودقته بعدد البتات وجهد المرجع.", "A DAC turns a code into stepped voltage; its resolution is set by bits and reference voltage.", "توقع خرج تناظري ناعم تمامًا من محول قليل البتات.", "Expecting perfectly smooth analog output from a low-bit DAC."], "scr-arduino:0:0": ["الأطراف الرقمية تقرأ وتكتب عال ومنخفض، والتناظرية تقيس جهدًا بعدد من 0 إلى 1023.", "Digital pins read and write high/low; analog pins measure voltage as a count from 0 to 1023.", "توصيل جهد أعلى من 5 فولت بطرف تناظري مباشرة.", "Feeding more than 5 V straight into an analog pin."], "scr-arduino:0:1": ["setup تعمل مرة للتهيئة وloop تتكرر للأبد، وكل برنامج أردوينو هاتان الدالتان.", "setup runs once for initialization and loop repeats forever; every Arduino sketch is these two functions.", "وضع كود التهيئة داخل loop فيعيد ضبط الأطراف كل دورة.", "Putting initialization inside loop, resetting pins every cycle."], "scr-arduino:0:2": ["الليد يحتاج مقاومة تحديد تيار دائمًا، والطرف الرقمي مصدر تيار محدود لا بطارية.", "An LED always needs a current-limiting resistor, and a digital pin is a limited current source, not a battery.", "توصيل ليد مباشرة بين الطرف والأرضي دون مقاومة.", "Wiring an LED straight from pin to ground with no resistor."], "scr-arduino:1:0": ["المدخل العائم يقرأ ضجيجًا، والمقاومة الساحبة تثبت مستواه عند عدم الضغط.", "A floating input reads noise; a pull resistor fixes its level when the button is unpressed.", "ترك زر دون مقاومة ساحبة وتوقع قراءة مستقرة.", "Leaving a button without a pull resistor and expecting stable reads."], "scr-arduino:1:1": ["analogWrite ليست جهدًا تناظريًا حقيقيًا بل PWM سريع يراه الليد والمحرك متوسطًا.", "analogWrite is not true analog voltage but fast PWM that LEDs and motors see as an average.", "قياس خرج PWM بفولتميتر وتوقع جهد ثابت ناعم على الأوسيلوسكوب.", "Measuring PWM expecting smooth constant voltage on a scope."], "scr-arduino:1:2": ["المقاومة المتغيرة مقسم جهد يدوي، وقراءتها التناظرية زاوية تحولت لعدد.", "A potentiometer is a hand-turned voltage divider; its analog reading is angle turned into a count.", "توصيل طرفي المقاومة المتغيرة بمصدر وقصر متحركها.", "Shorting a potentiometer wiper across the supply."], "scr-arduino:2:0": ["LDR مقاومته تسقط مع الضوء، ومع مقاومة ثابتة يصير مقسمًا يقرأه الطرف التناظري.", "An LDR's resistance falls with light; with a fixed resistor it becomes a divider the analog pin reads.", "توقع قراءة خطية مع شدة الضوء من LDR.", "Expecting a linear reading with light level from an LDR."], "scr-arduino:2:1": ["الحساس فوق الصوتي يقيس زمن ذهاب النبضة وعودتها، والمسافة نصف حاصل ضرب الزمن في سرعة الصوت.", "The ultrasonic sensor times an echo round trip; distance is half time times sound speed.", "نسيان قسمة الزمن على اثنين لرحلة الذهاب والعودة.", "Forgetting to halve the time for the round trip."], "scr-arduino:2:2": ["الشاشة التسلسلية عينك داخل البرنامج: اطبع القيم بدل تخمين سبب العطل.", "The serial monitor is your eye inside the program: print values instead of guessing the fault.", "إغراق التسلسلي بطباعة بلا تأخير فتختنق الحلقة.", "Flooding serial with prints and no delay, choking the loop."], "scr-arduino:3:0": ["السيرفو يقرأ عرض نبضة لا جهدًا: نبضة أطول زاوية أكبر، ويحتاج تغذية تكفي تياره.", "A servo reads pulse width, not voltage: longer pulse, larger angle; it needs a supply that can feed its current.", "تغذية سيرفو كبير من طرف 5V في اللوحة حتى تنهار اللوحة.", "Powering a large servo from the board 5V pin until it browns out."], "scr-arduino:3:1": ["فرق سرعتي العجلتين يدير الروبوت: تساويهما مستقيم واختلافهما انعطاف.", "Wheel speed difference steers the robot: equal goes straight, different turns.", "توقع انعطاف حاد بسرعتي عجلتين متساويتين.", "Expecting a sharp turn with equal wheel speeds."], "scr-arduino:3:2": ["تتبع الخط مقارنة مستمرة بين حساسين وتصحيح متناسب مع الخطأ، لا قرار واحد نهائي.", "Line following is continuous comparison of two sensors with correction proportional to error, not one final decision.", "تصحيح كامل فجائي عند كل انحراف صغير فيتذبذب الروبوت.", "Full sudden correction at every small deviation, making the robot oscillate."]};
var TOTALS={"scr-serway":32,"scr-hecht":24,"scr-cengel":24,"scr-floyd":24,"scr-arduino":12};
var SCREENS=Object.keys(TOTALS);
function state(){return window.__ORB_BOOK_BENCH_STATE=window.__ORB_BOOK_BENCH_STATE||{};}
function checks(){var s=state();if(!s._checks||typeof s._checks!=="object")s._checks={};return s._checks;}
function save(){try{if(window.__ORB_SAVE_BOOK_PROGRESS)window.__ORB_SAVE_BOOK_PROGRESS();}catch(e){}}
if(!document.getElementById("orbLessonCss")){
 var st=document.createElement("style");st.id="orbLessonCss";
 st.textContent=
 ".lsn-panel{margin:4px 0 10px;line-height:1.85}"+
 ".lsn-panel h5{margin:12px 0 4px;font-size:.95rem;color:var(--teal-d)}"+
 ".lsn-panel p{margin:0 0 6px}"+
 ".lsn-formula{font-family:monospace;font-size:1.05rem;text-align:center;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:8px;margin:6px 0}"+
 ".lsn-steps{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}"+
 ".lsn-steps span{background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:.85rem;font-weight:700}"+
 ".lsn-opts{display:flex;flex-direction:column;gap:8px;margin:8px 0}"+
 ".lesson-detail .lsn-opts button{background:var(--surface);color:var(--ink);border:1px solid var(--line);text-align:start;margin:0}"+
 ".lesson-detail .lsn-opts button.lsn-ok{border-color:var(--good);color:var(--good);font-weight:800}"+
 ".lesson-detail .lsn-opts button.lsn-no{border-color:#c0392b;color:#c0392b}"+
 ".lsn-feed{font-weight:700}"+
 ".lsn-worldprog{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:14px 16px;margin:14px 0}"+
 ".lsn-bar{height:10px;border-radius:999px;background:var(--chip);overflow:hidden;margin:8px 0}"+
 ".lsn-bar i{display:block;height:100%;background:var(--teal);border-radius:999px;transition:width .4s}"+
 ".lsn-unitprog{font-size:.85rem;font-weight:800;color:var(--teal-d);margin:2px 0 8px}"+
 ".lsn-benchfoot{background:rgba(18,38,42,.7);border:1px solid var(--line);border-radius:16px;padding:16px;margin-top:14px;line-height:1.85;color:var(--ink)}"+
 "@media (prefers-reduced-motion:reduce){.lsn-bar i{transition:none}}";
 document.head.appendChild(st);
}
function f(model,x){
 switch(model){
  case "inv":return 1/x;case "inv2":return 1/(x*x);case "inv4":return Math.pow(x,-4);
  case "sq":return x*x;case "sqrt":return Math.sqrt(x);
  case "expdecay":return Math.exp(-x/2.2);case "expris":return 1-Math.exp(-x/0.55);
  case "cos":return Math.cos(x*Math.PI/180);case "cos2":return Math.pow(Math.cos(x*Math.PI/180),2);
  case "cos2deg":return Math.pow(Math.cos(Math.asin(Math.min(1,x))),2);
  case "cos2pi":return Math.pow(Math.cos(Math.PI*x),2);
  case "sin":return Math.sin(x*Math.PI/180);case "log":return Math.log10(Math.max(1,x));
  case "t4":return Math.pow(x,4);case "pow04":return Math.pow(x,-0.4);
  case "carnot600":return -x/600;case "cop300":return x/(300-x);
  case "load":return 10/(10+x);case "diode":return Math.exp((x-0.65)/0.05);
  case "step45":return x>2.5?1:0;case "xor":return [0,1,1,0,0,1,1][x]||0;
  case "mosfet":return Math.pow(Math.max(0,x-2),2);
  default:return x;
 }
}
function catOf(model){
 if(model==="lin")return "A";
 if(["sq","t4","mosfet","diode","cop300"].indexOf(model)>=0)return "B";
 if(["inv","inv2","inv4","pow04","carnot600","cos","cos2","cos2deg","expdecay","load"].indexOf(model)>=0)return "C";
 if(["log","expris","sqrt"].indexOf(model)>=0)return "D";
 return "E";
}
function optText(c){
 switch(c){
  case "A":return L("تزيد بنفس نسبة زيادة المتغير","Increases in the same proportion as the variable");
  case "B":return L("تزيد أسرع من التناسب المباشر","Increases faster than direct proportion");
  case "C":return L("تقل كلما زاد المتغير","Decreases as the variable increases");
  case "D":return L("تزيد لكن بمعدل يتباطأ ويقترب من حد","Increases, but ever more slowly toward a limit");
  default:return L("تتبدل بين قيم دون نمو مستمر","Switches between values with no steady growth");
 }
}
function num(v){return String(Math.round(v*1000)/1000);}
function fillLesson(detail){
 if(!detail||detail.querySelector(".lsn-panel"))return;
 var btn=detail.querySelector("[data-book-lesson]");if(!btn)return;
 var key=btn.dataset.bookLesson,parts=key.split(":");
 var panel=document.createElement("div");panel.className="lsn-panel";
 panel.innerHTML="<p class=\"small\">"+L("جارٍ تجهيز الدرس…","Preparing the lesson…")+"</p>";
 detail.insertBefore(panel,detail.firstChild);
 if(!window.__ORB_LOAD_BOOK_BENCH){panel.remove();return;}
 window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
  if(!ok||!window.__ORB_BOOK_BENCH){panel.innerHTML="";return;}
  var list=window.__ORB_BOOK_BENCH.books[parts[0]]||[];
  var d=list.find(function(x){return x.u===+parts[1]&&x.l===+parts[2];});
  if(!d){panel.innerHTML="";return;}
  var cur=DATA[key]||["","","",""];
  var x1=d.set[1],x2=d.set[4],v1=f(d.model,x1),v2=f(d.model,x2);
  var ratio=(v1!==0&&isFinite(v2/v1))?(" (×"+num(v2/v1)+")"):"";
  var correct=catOf(d.model);
  var cats=["A","B","C","D","E"].filter(function(c){return c!==correct;});
  var h=0;for(var i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))>>>0;
  var opts=[correct,cats[h%4],cats[(h+1)%4],cats[(h+2)%4]];
  /* deterministic shuffle so the answer is not always first */
  for(var j=opts.length-1;j>0;j--){var k=(h>>j)%(j+1);var t=opts[j];opts[j]=opts[k];opts[k]=t;}
  var done=!!checks()[key];
  panel.innerHTML=
   "<div class=\"lsn-steps\"><span>"+L("١ توقّع","1 Predict")+"</span><span>"+
   L("٢ قِس ست درجات","2 Measure six settings")+"</span><span>"+
   L("٣ ارسم واستخرج","3 Plot and extract")+"</span><span>"+
   L("٤ قارن وفسّر","4 Compare and interpret")+"</span></div>"+
   "<h5>"+L("هدف الدرس","Lesson goal")+"</h5><p>"+
   L("تستخرج ","Extract ")+"<b>"+esc(EN()?d.extEn:d.extAr)+"</b>"+
   L(" من علاقة "," from how ")+esc(EN()?d.yEn:d.yAr)+
   L(" بـ"," depends on ")+esc(EN()?d.xEn:d.xAr)+
   L(" بقراءات تكتبها بنفسك."," using readings you type yourself.")+"</p>"+
   "<h5>"+L("الفكرة والقانون","Idea and law")+"</h5><p>"+esc(EN()?d.lawEn:d.lawAr)+"</p>"+
   "<div class=\"lsn-formula\" dir=\"ltr\">"+esc(d.formula)+"</div>"+
   (cur[0]?"<h5>"+L("فكرة أعمق","Deeper idea")+"</h5><p>"+esc(EN()?cur[1]:cur[0])+"</p>":"")+
   (cur[2]?"<h5>"+L("خطأ شائع في هذا الدرس","Common mistake in this lesson")+"</h5><p>"+esc(EN()?cur[3]:cur[2])+"</p>":"")+
   "<h5>"+L("مثال محسوب من شكل القانون","Worked example from the law's shape")+"</h5><p>"+
   L("لو تغير ","If ")+esc(EN()?d.xEn:d.xAr)+L(" من "," goes from ")+
   "<b dir=\"ltr\">"+x1+" "+esc(d.xu)+"</b>"+L(" إلى "," to ")+
   "<b dir=\"ltr\">"+x2+" "+esc(d.xu)+"</b>"+
   L(" فالقيمة النسبية لشكل القانون تنتقل من "," the law-shape value moves from ")+
   "<b dir=\"ltr\">"+num(v1)+"</b>"+L(" إلى "," to ")+"<b dir=\"ltr\">"+num(v2)+"</b>"+ratio+
   L("، قبل ثابت العينة الذي ستستخرجه أنت من الرسم."," before the sample constant you will extract from the graph.")+"</p>"+
   "<h5>"+L("توقّع قبل ما تقيس","Predict before you measure")+"</h5><p>"+
   L("لو زوّدت ","If you increase ")+esc(EN()?d.xEn:d.xAr)+
   L("، تتوقع "," what do you expect ")+esc(EN()?d.yEn:d.yAr)+L(" تعمل إيه؟"," to do?")+"</p>"+
   "<div class=\"lsn-opts\">"+opts.map(function(c){
     return "<button type=\"button\" data-lsn-opt=\""+c+"\""+
      (done&&c===correct?" class=\"lsn-ok\"":"")+">"+esc(optText(c))+"</button>";}).join("")+"</div>"+
   "<p class=\"lsn-feed\" role=\"status\">"+(done?L("أجبت سؤال التوقع صح. دلوقتي افتح تجربة الدرس واختبر توقعك بالقياس.",
     "Prediction answered correctly. Now open the lesson experiment and test it by measuring."):"")+"</p>";
  panel.querySelectorAll("[data-lsn-opt]").forEach(function(b){
   b.onclick=function(){
    var feed=panel.querySelector(".lsn-feed");
    if(b.dataset.lsnOpt===correct){
     b.classList.add("lsn-ok");b.classList.remove("lsn-no");
     checks()[key]=1;save();
     feed.textContent=L("صح. توقعك مطابق لشكل القانون — افتح التجربة وقِس بنفسك لتثبته بالأرقام.",
      "Correct. Your prediction matches the law's shape — open the experiment and prove it with numbers.");
    }else{
     b.classList.add("lsn-no");
     feed.textContent=L("مش دي. راجع شكل القانون فوق وفكّر: العلاقة دي طردية ولا عكسية ولا أسرع من التناسب؟ وحاول تاني.",
      "Not that one. Look at the law's shape above: is it direct, inverse, or faster than proportion? Try again.");
    }
   };
  });
 });
}
document.addEventListener("click",function(e){
 var row=e.target.closest?e.target.closest(".lesson-row"):null;
 if(row){var det=row.nextElementSibling;
  if(det&&det.classList.contains("lesson-detail"))fillLesson(det);}
 var lb=e.target.closest?e.target.closest("[data-book-lesson]"):null;
 if(lb)window.__orbCurLesson=lb.dataset.bookLesson;
},true);
function doneCount(scr){
 var s=state(),n=0;
 Object.keys(s).forEach(function(k){
  if(k.indexOf(scr+":")===0&&k.indexOf(scr+":6:")!==0&&s[k]&&typeof s[k].best==="number")n++;});
 return n;
}
function checkCount(scr){
 var c=checks(),n=0;
 Object.keys(c).forEach(function(k){if(k.indexOf(scr+":")===0&&c[k])n++;});
 return n;
}
function refreshWorld(scrId){
 var scr=document.getElementById(scrId);if(!scr)return;
 var total=TOTALS[scrId],done=doneCount(scrId),chk=checkCount(scrId);
 var box=scr.querySelector(".lsn-worldprog");
 if(!box){
  box=document.createElement("div");box.className="lsn-worldprog";
  box.innerHTML="<b data-lsn-title></b><div class=\"lsn-bar\"><i data-lsn-bar></i></div>"+
   "<p class=\"small\" style=\"margin:0 0 10px\" data-lsn-text></p>"+
   "<button type=\"button\" class=\"btn primary\" data-lsn-continue style=\"min-height:50px\"></button>";
  var anchor=scr.querySelector(".w2-sec");
  if(anchor)anchor.parentNode.insertBefore(box,anchor);
  else scr.querySelector(".w2-wrap").appendChild(box);
  box.querySelector("[data-lsn-continue]").onclick=function(){
   var target=box.dataset.target;if(!target)return;
   var parts=target.split(":");
   var card=scr.querySelector("[data-unit-card][data-unit-index=\""+parts[1]+"\"]");
   if(card)card.classList.add("unit-open");
   var btn=scr.querySelector("[data-book-lesson=\""+target+"\"]");
   if(btn){
    var det=btn.closest(".lesson-detail");
    if(det){det.classList.add("show");fillLesson(det);
     det.scrollIntoView({behavior:"smooth",block:"center"});}
   }
  };
 }
 box.querySelector("[data-lsn-title]").textContent=
  L("تقدمك في هذا العالم","Your progress in this world");
 box.querySelector("[data-lsn-bar]").style.width=Math.round(done/total*100)+"%";
 var freeTxt="";
 if(scrId==="scr-hecht"||scrId==="scr-cengel"||scrId==="scr-floyd"){
  var fe=state()[scrId+":6:0"];
  if(fe&&typeof fe.best==="number")freeTxt=L(" · العالم الحر: درجتك "," · Free world grade ")+fe.best+"/100";
  else if(fe&&fe.rows&&fe.rows.length)freeTxt=L(" · العالم الحر: "," · Free world: ")+new Set(fe.rows.map(function(r){return r[0];})).size+"/6 "+L("قراءات محفوظة","saved readings");
 }
 box.querySelector("[data-lsn-text]").textContent=
  L("دروس مكتملة بدرجة: ","Lessons completed with a grade: ")+done+" / "+total+
  L(" · أسئلة توقع صحيحة: "," · Correct predictions: ")+chk+" / "+total+freeTxt;
 /* continue target: first unfinished lesson in an unlocked unit */
 var target=null;
 scr.querySelectorAll("[data-book-lesson]").forEach(function(b){
  if(target)return;
  var card=b.closest("[data-unit-card]");
  if(card&&card.classList.contains("unit-locked"))return;
  var e=state()[b.dataset.bookLesson];
  if(!e||typeof e.best!=="number")target=b.dataset.bookLesson;
 });
 var cbtn=box.querySelector("[data-lsn-continue]");
 if(target){box.dataset.target=target;cbtn.style.display="";
  cbtn.textContent=L("كمّل من الدرس التالي","Continue with the next lesson");}
 else{box.dataset.target="";cbtn.style.display="none";
  if(done>=total)box.querySelector("[data-lsn-text]").textContent+=
   L(" — أكملت كل دروس العالم."," — You completed every lesson in this world.");}
 /* per-unit progress chips */
 scr.querySelectorAll("[data-unit-card]").forEach(function(card){
  var lessons=card.querySelectorAll("[data-book-lesson]");
  if(!lessons.length)return;
  var d=0;lessons.forEach(function(b){
   var e=state()[b.dataset.bookLesson];
   if(e&&typeof e.best==="number")d++;});
  var chip=card.querySelector(".lsn-unitprog");
  if(!chip){chip=document.createElement("div");chip.className="lsn-unitprog";
   var body=card.querySelector(".unit-body");
   if(body)card.insertBefore(chip,body);else card.appendChild(chip);}
  var txt=L("دروس الوحدة المكتملة: ","Unit lessons completed: ")+d+" / "+lessons.length;
  if(chip.textContent!==txt)chip.textContent=txt;
 });
}
function refreshAll(){SCREENS.forEach(refreshWorld);}
setInterval(refreshAll,1600);
refreshAll();
/* bench footer: interpretation guide + next lesson (lock-respecting) */
var injecting=false;
function benchFoot(){
 if(injecting)return;
 var ov=document.getElementById("bookBenchOverlay");if(!ov)return;
 if(ov.querySelector(".lsn-benchfoot"))return;
 var key=window.__orbCurLesson;if(!key)return;
 if(!window.__ORB_BOOK_BENCH)return;
 var parts=key.split(":"),scrId=parts[0];
 var list=(window.__ORB_BOOK_BENCH.books[scrId]||[]).slice()
  .sort(function(a,b){return a.u-b.u||a.l-b.l;});
 var ix=list.findIndex(function(x){return x.u===+parts[1]&&x.l===+parts[2];});
 if(ix<0)return;
 var next=list[ix+1]||null;
 var cur=DATA[key]||["","","",""];
 var foot=document.createElement("div");foot.className="lsn-benchfoot";
 var nextHTML="";
 if(next&&next.u>=6){
  nextHTML="<button type=\"button\" class=\"btn primary\" data-lsn-next style=\"min-height:52px\">"+
   L("افتح العالم الحر الختامي: ","Open the final free world: ")+esc(EN()?next.tEn:next.tAr)+"</button>";
 }else if(next&&next.u===+parts[1]){
  nextHTML="<button type=\"button\" class=\"btn primary\" data-lsn-next style=\"min-height:52px\">"+
   L("الدرس التالي: ","Next lesson: ")+esc(EN()?next.tEn:next.tAr)+"</button>";
 }else if(next){
  var card=document.querySelector("#"+scrId+" [data-unit-card][data-unit-index=\""+parts[1]+"\"]");
  var passed=card&&window.__ORB_BOOK_PASS&&window.__ORB_BOOK_PASS[card.dataset.quizUid];
  nextHTML=passed
   ?"<button type=\"button\" class=\"btn primary\" data-lsn-next style=\"min-height:52px\">"+
     L("الدرس التالي: ","Next lesson: ")+esc(EN()?next.tEn:next.tAr)+"</button>"
   :"<p class=\"small\"><b>"+L("الدرس التالي في وحدة جديدة مقفلة: اجتز امتحان هذه الوحدة أولًا لتفتحها.",
     "The next lesson is in a locked new unit: pass this unit's exam first to open it.")+"</b></p>";
 }else{
  nextHTML="<p class=\"small\"><b>"+L("ده آخر درس في الكتاب. ارجع لقائمة الدروس وراجع درجاتك أو جرّب العالم الحر في نهاية الكتاب.",
   "This is the book's last lesson. Return to the lesson list, review your grades, or try the free world at the end of the book.")+"</b></p>";
 }
 foot.innerHTML="<h4 style=\"margin:0 0 8px\">"+L("فسّر نتيجتك قبل ما تمشي","Interpret your result before you leave")+"</h4>"+
  "<p style=\"margin:0 0 8px\">"+L("قارن القيمة المستخرجة بالمقبولة للعينة. لو الخطأ كبير، راجع أولًا: هل كتبت قراءة العداد كما ظهرت؟ هل الوحدة صح؟ هل درجاتك الست متباعدة كفاية؟ بعدها أعد القياس عند الدرجة المشكوك فيها فقط.",
   "Compare the extracted value with the sample's accepted value. If the error is large, first check: did you type the instrument reading as shown? Is the unit right? Are your six settings spread enough? Then re-measure only the doubtful setting.")+"</p>"+
  (cur[2]?"<p style=\"margin:0 0 12px\"><b>"+L("انتبه: ","Watch out: ")+"</b>"+esc(EN()?cur[3]:cur[2])+"</p>":"")+
  "<div style=\"display:flex;gap:8px;flex-wrap:wrap\">"+nextHTML+
  "<button type=\"button\" class=\"btn\" data-lsn-back style=\"min-height:52px\">"+
  L("ارجع لقائمة الدروس","Back to the lesson list")+"</button></div>";
 injecting=true;
 var host=ov.querySelector(".bb-result-host");
 if(!host&&ov.classList.contains("ww-shell")){injecting=false;return;}
 if(!host)host=ov.querySelector(":scope > div")||ov;
 host.appendChild(foot);
 injecting=false;
 var nb=foot.querySelector("[data-lsn-next]");
 if(nb&&next)nb.onclick=function(){
  window.__orbCurLesson=scrId+":"+next.u+":"+next.l;
  window.__ORB_BOOK_BENCH.open(scrId,next.u,next.l);
 };
 foot.querySelector("[data-lsn-back]").onclick=function(){
  var c=ov.querySelector("#bbClose");if(c)c.click();};
}
new MutationObserver(function(){benchFoot();})
 .observe(document.body,{childList:true,subtree:true});
window.__ORB_LESSON_LAYER={count:Object.keys(DATA).length,fill:fillLesson,refresh:refreshAll};
})();
