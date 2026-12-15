
"use strict";
(function(){
var W2=window.__ORB_W2,L=W2.L;
/* ============ WORLD 1: Serway, Physics Fundamentals ============ */
var SERWAY=[
{t:L("القياس والمتجهات","Measurement and vectors"),ch:"Serway & Jewett, Ch. 1–3",
 read:L("الفيزياء تبدأ من قياس صادق: كل كمية لها وحدة وبُعد وعدم يقين، والمتجه له مقدار واتجاه. في هذه الوحدة تتعلم قراءة الأدوات الحقيقية وحساب أصغر تدريج، ثم جمع المتجهات وتحليلها إلى مركبات.",
        "Physics begins with honest measurement: every quantity has a unit, a dimension and an uncertainty, and a vector has magnitude and direction."),
 lessons:[L("الوحدات والأبعاد والتحليل البُعدي","Units, dimensions and dimensional analysis"),
   L("أصغر تدريج وعدم اليقين في القياس","Least count and measurement uncertainty"),
   L("جمع المتجهات والمركبات","Vector addition and components"),
   L("الضرب القياسي والاتجاهي","Dot and cross products")],
 exps:[1,6],
 quiz:[{q:L("أداة أصغر تدريج لها 0.01 مم، فما عدم اليقين التقريبي في قراءة واحدة؟","An instrument's least count is 0.01 mm. The approximate uncertainty of one reading is?"),
   o:[L("0.01 مم","0.01 mm"),L("1 مم","1 mm"),L("0.1 مم","0.1 mm"),L("لا يوجد عدم يقين","No uncertainty")],a:0,
   why:L("عدم يقين القراءة الواحدة في حدود أصغر تدريج للأداة نفسها.","Single-reading uncertainty is of the order of the least count itself.")},
  {q:L("متجهان متعامدان مقدارهما 3 و4، مقدار محصلتهما؟","Two perpendicular vectors of magnitudes 3 and 4 have a resultant of?"),
   o:["7","5","1","12"],a:1,why:L("بفيثاغورس: جذر(9+16)=5.","By Pythagoras: sqrt(9+16)=5.")}]},
{t:L("الحركة في بُعد وبُعدين","Motion in one and two dimensions"),ch:"Serway & Jewett, Ch. 2–4",
 read:L("السرعة والتسارع مشتقات الموضع بالنسبة للزمن، والسقوط الحر حالة خاصة بتسارع ثابت. ستقرأ الرسوم البيانية للحركة وتستخرج g من قياساتك أنت.",
        "Velocity and acceleration are derivatives of position; free fall is the constant-acceleration special case."),
 lessons:[L("الموضع والإزاحة والسرعة المتوسطة واللحظية","Position, displacement, average and instantaneous velocity"),
   L("التسارع الثابت ومعادلات الحركة","Constant acceleration and equations of motion"),
   L("السقوط الحر وقياس g","Free fall and measuring g"),
   L("حركة المقذوفات","Projectile motion")],
 exps:[22,21],
 quiz:[{q:L("جسم سقط من السكون، بعد ثانيتين سرعته تقريبًا؟ (g=9.8)","Dropped from rest, after 2 s its speed is about? (g=9.8)"),
   o:[L("9.8 م/ث","9.8 m/s"),L("19.6 م/ث","19.6 m/s"),L("4.9 م/ث","4.9 m/s"),L("39.2 م/ث","39.2 m/s")],a:1,
   why:"v = g·t = 9.8×2 = 19.6 m/s."},
  {q:L("ميل منحنى الموضع-الزمن يمثل؟","The slope of a position–time graph is?"),
   o:[L("التسارع","Acceleration"),L("السرعة","Velocity"),L("القوة","Force"),L("الطاقة","Energy")],a:1,
   why:L("السرعة هي معدل تغير الموضع، أي ميل المنحنى.","Velocity is the rate of change of position, the slope.")}]},
{t:L("قوانين نيوتن والاحتكاك","Newton's laws and friction"),ch:"Serway & Jewett, Ch. 5–6",
 read:L("القوة المحصلة تساوي الكتلة في التسارع، والاحتكاك قوة حقيقية بمعاملين ساكن وحركي. ستقيس معامل الاحتكاك بنفسك وتفهم قوة الطفو كتطبيق لقوانين نيوتن في السوائل.",
        "Net force equals mass times acceleration; friction is a real force with static and kinetic coefficients."),
 lessons:[L("القانونان الأول والثاني ومخطط الجسم الحر","First and second laws, free-body diagrams"),
   L("القانون الثالث وأزواج الفعل ورد الفعل","Third law and action–reaction pairs"),
   L("الاحتكاك الساكن والحركي","Static and kinetic friction"),
   L("قوة الطفو وقاعدة أرخميدس","Buoyancy and Archimedes' principle")],
 exps:[23,24],
 quiz:[{q:L("كتلة 2 كجم بتسارع 3 م/ث² تحتاج قوة محصلة؟","A 2 kg mass accelerating at 3 m/s² needs a net force of?"),
   o:["6 N","1.5 N","5 N","0.67 N"],a:0,why:"F = m·a = 2×3 = 6 N."},
  {q:L("جسم يطفو ساكنًا، قوة الطفو تساوي؟","A floating body at rest: buoyant force equals?"),
   o:[L("صفر","Zero"),L("وزنه","Its weight"),L("ضعف وزنه","Twice its weight"),L("كتلته","Its mass")],a:1,
   why:L("في الاتزان تتساوى القوتان المتعاكستان: الطفو والوزن.","In equilibrium the opposing forces balance: buoyancy and weight.")}]},
{t:L("الشغل والطاقة والزخم","Work, energy and momentum"),ch:"Serway & Jewett, Ch. 7–9",
 read:L("نظرية الشغل والطاقة تربط القوة بالحركة عبر المسافة، وحفظ الطاقة الميكانيكية يختصر مسائل كاملة. الزخم محفوظ في التصادمات حتى حين لا تُحفظ الطاقة الحركية.",
        "The work–energy theorem links force to motion over distance; momentum is conserved in collisions even when kinetic energy is not."),
 lessons:[L("الشغل والطاقة الحركية ونظرية الشغل-الطاقة","Work, kinetic energy, work–energy theorem"),
   L("طاقة الوضع وحفظ الطاقة الميكانيكية","Potential energy and conservation of mechanical energy"),
   L("القدرة","Power"),
   L("الزخم والدفع والتصادمات","Momentum, impulse and collisions")],
 exps:[70,19],
 quiz:[{q:L("جسم كتلته 1 كجم وسرعته 4 م/ث، طاقته الحركية؟","A 1 kg body at 4 m/s has kinetic energy?"),
   o:["4 J","8 J","16 J","2 J"],a:1,why:"KE = ½mv² = ½×1×16 = 8 J."},
  {q:L("في تصادم غير مرن تمامًا، المحفوظ دائمًا هو؟","In a perfectly inelastic collision, what is always conserved?"),
   o:[L("الطاقة الحركية","Kinetic energy"),L("الزخم","Momentum"),L("السرعة","Velocity"),L("لا شيء","Nothing")],a:1,
   why:L("الزخم محفوظ لغياب دفع خارجي، أما الطاقة الحركية فتتحول جزئيًا لحرارة وتشوه.","Momentum is conserved without external impulse; kinetic energy partly becomes heat and deformation.")}]},
{t:L("الحركة الدورانية","Rotational motion"),ch:"Serway & Jewett, Ch. 10–11",
 read:L("الدوران له نظائره الكاملة للحركة الخطية: عزم القصور يقابل الكتلة، والعزم يقابل القوة، والزخم الزاوي محفوظ. ستقيس عزم القصور بعجلة طيارة وبندول مركب.",
        "Rotation mirrors linear motion: moment of inertia for mass, torque for force, conserved angular momentum."),
 lessons:[L("السرعة والتسارع الزاويان","Angular velocity and acceleration"),
   L("عزم القصور الذاتي وطاقته الحركية الدورانية","Moment of inertia and rotational kinetic energy"),
   L("العزم والقانون الثاني للدوران","Torque and the second law for rotation"),
   L("الزخم الزاوي وحفظه","Angular momentum and its conservation")],
 exps:[65,66],
 quiz:[{q:L("عزم قصور قرص مصمت حول محوره؟","Moment of inertia of a solid disk about its axis?"),
   o:["MR²","½MR²","⅖MR²","2MR²"],a:1,why:L("للقرص المصمت: I=½MR².","For a solid disk I=½MR².")},
  {q:L("متزلجة تضم ذراعيها فتزداد سرعتها الزاوية بسبب؟","A skater pulling her arms in spins faster because of?"),
   o:[L("حفظ الطاقة","Energy conservation"),L("حفظ الزخم الزاوي","Angular momentum conservation"),
      L("الاحتكاك","Friction"),L("الجاذبية","Gravity")],a:1,
   why:L("يقل عزم القصور فيزداد ω حتى يبقى L=Iω ثابتًا.","I decreases so ω rises to keep L=Iω constant.")}]},
{t:L("الاهتزازات والموجات والصوت","Oscillations, waves and sound"),ch:"Serway & Jewett, Ch. 15–17",
 read:L("الحركة التوافقية البسيطة هي لغة الطبيعة في الاهتزاز، والموجة تنقل طاقة دون نقل مادة. الموجات الواقفة في وتر وأنبوبة كوندت تجعلان الطول الموجي شيئًا تقيسه بمسطرة.",
        "Simple harmonic motion is nature's language of vibration; waves carry energy without carrying matter."),
 lessons:[L("الحركة التوافقية والبندول البسيط","Harmonic motion and the simple pendulum"),
   L("الموجات الميكانيكية وسرعتها","Mechanical waves and their speed"),
   L("الموجات الواقفة والرنين","Standing waves and resonance"),
   L("الصوت وسرعته في الهواء والمعادن","Sound and its speed in air and metals")],
 exps:[21,25,63,64,90],
 quiz:[{q:L("زمن بندول طوله 1 م تقريبًا؟","Period of a 1 m pendulum is about?"),
   o:["1 s","2 s","0.5 s","6.28 s"],a:1,why:"T=2π√(L/g)=2π√(1/9.8)≈2.0 s."},
  {q:L("في وتر مشدود، سرعة الموجة تزداد بزيادة؟","Wave speed on a stretched string increases with?"),
   o:[L("طول الوتر","String length"),L("قوة الشد","Tension"),L("الكثافة الخطية","Linear density"),L("السعة","Amplitude")],a:1,
   why:"v=√(T/μ): تزداد مع الشد وتقل مع الكثافة الخطية."}]},
{t:L("الكهرباء والمغناطيسية","Electricity and magnetism"),ch:"Serway & Jewett, Ch. 23–32",
 read:L("من قانون أوم وكيرشوف إلى المجال المغناطيسي والحث: هذه الوحدة هي جسرك من فيزياء الأساسيات إلى عالم الدوائر والإلكترونيات عند فلويد.",
        "From Ohm's and Kirchhoff's laws to magnetic fields and induction: your bridge to Floyd's circuit world."),
 lessons:[L("التيار والمقاومة وقانون أوم","Current, resistance and Ohm's law"),
   L("التوالي والتوازي وقانونا كيرشوف","Series, parallel and Kirchhoff's laws"),
   L("المجال المغناطيسي حول سلك وملف","Magnetic field around wire and coil"),
   L("الحث الكهرومغناطيسي وقانون فاراداي","Electromagnetic induction and Faraday's law")],
 exps:[11,12,17,13,15,18],
 quiz:[{q:L("مقاومتان 6 و3 أوم على التوازي، المكافئة؟","6 Ω and 3 Ω in parallel give?"),
   o:["9 Ω","2 Ω","4.5 Ω","18 Ω"],a:1,why:"1/R=1/6+1/3=1/2 → R=2 Ω."},
  {q:L("قانون فاراداي: القوة الدافعة المستحثة تتناسب مع؟","Faraday's law: induced emf is proportional to?"),
   o:[L("المجال نفسه","The field itself"),L("معدل تغير الفيض المغناطيسي","Rate of change of magnetic flux"),
      L("المقاومة","Resistance"),L("الكتلة","Mass")],a:1,
   why:L("ε = −dΦ/dt: المعدل لا القيمة.","ε = −dΦ/dt: the rate, not the value.")}]},
{t:L("الضوء والفيزياء الحديثة","Light and modern physics"),ch:"Serway & Jewett, Ch. 35–42",
 read:L("حيود الشق المزدوج يثبت الطبيعة الموجية، والتأثير الكهروضوئي يثبت الطبيعة الجسيمية، وبينهما وُلدت ميكانيكا الكم. تجارب هذه الوحدة هي نفس تجارب تاريخ الفيزياء الحديثة.",
        "Double-slit diffraction proves the wave nature, the photoelectric effect the particle nature; quantum mechanics was born between them."),
 lessons:[L("التداخل والحيود","Interference and diffraction"),
   L("التأثير الكهروضوئي والفوتون","Photoelectric effect and the photon"),
   L("نموذج بور والأطياف الخطية","Bohr model and line spectra"),
   L("تجربة رذرفورد ونواة الذرة","Rutherford scattering and the nucleus")],
 exps:[45,33,37,36,35],
 quiz:[{q:L("في التأثير الكهروضوئي، زيادة شدة الضوء عند تردد ثابت تزيد؟","In the photoelectric effect, raising intensity at fixed frequency increases?"),
   o:[L("طاقة الإلكترون الواحد","Energy per electron"),L("عدد الإلكترونات المنبعثة","Number of emitted electrons"),
      L("تردد العتبة","Threshold frequency"),L("سرعة الضوء","Speed of light")],a:1,
   why:L("الشدة عدد فوتونات، والطاقة لكل فوتون يحددها التردد وحده.","Intensity is photon count; energy per photon is set by frequency alone.")},
  {q:L("طاقة فوتون طوله الموجي 500 نانومتر تقريبًا؟","Energy of a 500 nm photon is about?"),
   o:["2.48 eV","0.5 eV","5 eV","1240 eV"],a:0,why:"E=hc/λ=1240/500≈2.48 eV."}]}
,
{t:L("السوائل والديناميكا الحرارية","Fluids and thermodynamics"),ch:"Serway & Jewett, Ch. 14, 19–22",
 read:L("من ضغط العمق وباسكال إلى برنولي، ثم الحرارة والغاز المثالي والمحركات: فصول الكتاب التي تربط الميكانيكا بالحرارة وتفسر الطفو والطيران وكفاءة المحرك.",
        "From depth pressure and Pascal to Bernoulli, then heat, the ideal gas and engines: the chapters linking mechanics to heat, explaining buoyancy, flight and engine efficiency."),
 lessons:[L("ضغط السائل والعمق ومبدأ باسكال","Fluid pressure, depth and Pascal's principle"),
   L("الاستمرارية ومعادلة برنولي","Continuity and Bernoulli's equation"),
   L("الحرارة والسعة الحرارية والمسعر","Heat, specific heat and calorimetry"),
   L("الغاز المثالي والقانون الأول والمحركات","Ideal gas, first law and heat engines")],
 exps:[24,70],
 quiz:[{q:L("ضغط الماء القياسي عند عمق 10 m تقريبًا؟","Gauge pressure of water at 10 m depth is about?"),
   o:[L("98 kPa","98 kPa"),L("9.8 kPa","9.8 kPa"),L("980 kPa","980 kPa"),L("1 kPa","1 kPa")],a:0,
   why:L("P=ρgh=1000×9.8×10=98 kPa، أي نحو ضغط جوي كامل.","P=ρgh=1000×9.8×10=98 kPa, about one atmosphere.")},
  {q:L("غاز مثالي عند حجم ثابت ارتفعت حرارته من 300 K إلى 600 K، ضغطه؟","Ideal gas at fixed volume heated from 300 K to 600 K: pressure?"),
   o:[L("يتضاعف","Doubles"),L("يبقى ثابتًا","Stays"),L("ينقص للنصف","Halves"),L("يزيد أربع مرات","Quadruples")],a:0,
   why:L("الضغط يتناسب مع الحرارة المطلقة عند ثبات الحجم.","Pressure is proportional to absolute temperature at fixed volume.")}]},
{t:L("التيار المتردد والموجات الكهرومغناطيسية والنسبية والنواة","AC, electromagnetic waves, relativity and the nucleus"),ch:"Serway & Jewett, Ch. 33, 34, 39, 44",
 read:L("ختام الكتاب: رنين دوائر AC، وموجات ماكسويل بسرعة الضوء، وتمدد زمن النسبية كما تشهد الميونات، واضمحلال الأنوية ونصف العمر.",
        "The book's finale: AC resonance, Maxwell waves at light speed, relativistic time dilation witnessed by muons, and nuclear decay with half-life."),
 lessons:[L("دوائر التيار المتردد والرنين","AC circuits and resonance"),
   L("الموجات الكهرومغناطيسية وسرعة الضوء","Electromagnetic waves and the speed of light"),
   L("النسبية الخاصة وتمدد الزمن والميونات","Special relativity, time dilation and muons"),
   L("الاضمحلال النووي ونصف العمر","Nuclear decay and half-life")],
 exps:[28,45],
 quiz:[{q:L("في رنين دائرة RLC توالي، التيار يكون؟","At series RLC resonance, current is?"),
   o:[L("أقصى ما يمكن","Maximum"),L("صفرًا","Zero"),L("نصف الأقصى دائمًا","Always half maximum"),L("لا يتأثر بالتردد","Unaffected by frequency")],a:0,
   why:L("عند XL=XC تلغي المفاعلتان بعضهما وتبقى المقاومة وحدها.","At XL=XC the reactances cancel and only resistance remains.")},
  {q:L("عينة نشاطها 640 Bq ونصف عمرها يومان، نشاطها بعد 4 أيام؟","Sample activity 640 Bq, half-life 2 days; after 4 days?"),
   o:[L("160 Bq","160 Bq"),L("320 Bq","320 Bq"),L("80 Bq","80 Bq"),L("صفر","Zero")],a:0,
   why:L("عمران نصفيان: 640 ثم 320 ثم 160.","Two half-lives: 640 then 320 then 160.")}]}
];
function serwaySim(){
 return '<div class="ms-card" style="margin-bottom:20px"><h3>'+
  L("منضدة ميكانيكا مفتوحة: ابنِ وقِس بنفسك","Open mechanics bench: build and measure yourself")+'</h3>'+
  '<p>'+L("ركّب دفعًا وحملًا وحساسًا من خانات المنضدة داخل النطاق المعلن، وقِس العجلة ضد قوة الدفع واستخرج الكتلة المتحركة الكلية. البناء غير المتوافق بيترفض بصوت واضح ومش بيتلعب بيه.",
          "Build a drive, load and sensor from the bench slots inside the published domain, measure acceleration against drive force, and extract total moving mass. Incompatible builds are refused visibly, never faked.")+'</p>'+
  '<button type="button" class="btn primary" id="swFreeBench" style="min-height:52px">'+
  L("افتح العالم الحر: منضدة الميكانيكا","Open the free world: mechanics bench")+'</button>'+
  '<p class="small" id="swFreeMsg" role="status"></p></div>'+
  '<div class="ms-card" style="margin-bottom:20px"><h3>'+
  L("مختبر الوحدة التفاعلي: البندول والمقذوف","Interactive lab: pendulum and projectile")+'</h3>'+
  '<p>'+L("غيّر طول البندول وزاوية إطلاق المقذوف (سرعته ثابتة)، ولاحظ أن زمن البندول يعتمد على الطول لا على الكتلة، وأن مدى المقذوف أقصى عند ٤٥ درجة.",
          "Change the pendulum length and the projectile launch angle (its speed is fixed): period depends on length, not mass; projectile range peaks at 45°.")+'</p>'+
  '<canvas id="swCanvas" width="920" height="320" style="width:100%;height:auto;background:#071114;border-radius:14px"></canvas>'+
  '<div class="ms-two" style="margin-top:12px"><div><label>'+L("طول البندول (م)","Pendulum length (m)")+
  ' <b id="swLv">1.00</b></label><input type="range" id="swL" min="0.3" max="2" step="0.05" value="1"></div>'+
  '<div><label>'+L("زاوية المقذوف (درجة)","Projectile angle (°)")+' <b id="swAv">45</b></label>'+
  '<input type="range" id="swA" min="10" max="80" step="1" value="45"></div></div>'+
  '<p class="small" id="swOut" dir="ltr" style="text-align:left"></p></div>';
}
W2.buildSerway=function(){
 W2.bookWorld("scr-serway",{
  title:L("العالم الأول: أساسيات الفيزياء","World 1: Physics Fundamentals"),
  sub:L("كتاب Serway & Jewett كاملًا داخل كورس واحد: كل عنوان درس له تجربة قياس خاصة، وامتحان وحدة يفتح اللي بعدها، ودرجة كورس تتجمع من شغلك.",
        "The whole Serway & Jewett book in one course: every lesson title has its own measurement bench, a unit exam opens the next unit, and your course grade aggregates from your work."),
  cls:"bk-serway",kicker:"Orbita Book World 1",book:"Physics for Scientists and Engineers",
  bookSub:L("أساسيات الفيزياء: ميكانيكا وكهرباء وضوء وفيزياء حديثة","Physics fundamentals: mechanics, electricity, light and modern physics"),
  author:"Raymond A. Serway · John W. Jewett",
  about:L("هذا هو كتاب الأساسيات الذي تبني عليه بقية العوالم: كل عالم لاحق يتعمق في فرع بدأته هنا. اقرأ الوحدة، طبّق في تجاربها، وامتحن نفسك، وستجد أن تجارب المنصة المائة والعشرين ليست قائمة عشوائية بل فصول كتاب حي.",
          "The foundation book for every later world: each following world deepens a branch you start here."),
  note:L("الكتاب كاملًا في ١٠ وحدات · ٤٠ عنوان درس · ٤١ تجربة قياس داخل الكتاب منها العالم الحر الختامي · امتحان لكل وحدة · من القياس إلى النسبية والنواة.",
         "The whole book in 10 units · 40 lesson titles · 41 book-internal measurement benches including the final free world · exam per unit · from measurement to relativity and the nucleus."),
  prefix:"sw",units:SERWAY,simHTML:serwaySim(),
  onBuild:function(scr){
    var freeBtn=scr.querySelector("#swFreeBench"),freeMsg=scr.querySelector("#swFreeMsg");
    if(freeBtn)freeBtn.onclick=function(){
      if(window.__ORB_BOOK_GATE&&!window.__ORB_BOOK_GATE.isUnlocked("scr-serway")){
        window.__ORB_BOOK_GATE.openGate("scr-serway","");return;}
      freeBtn.disabled=true;
      if(freeMsg)freeMsg.textContent=L("جارٍ فتح ورشة العالم الحر…","Opening the free-world workspace…");
      window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
        freeBtn.disabled=false;
        if(ok&&window.__ORB_BOOK_BENCH){
          if(freeMsg)freeMsg.textContent="";
          window.__ORB_BOOK_BENCH.open("scr-serway",10,0);
        }else if(freeMsg){
          freeMsg.textContent=L("تعذّر تحميل الورشة دلوقتي. راجع الاتصال وحاول تاني، وباقي الكتاب شغال زي ما هو.","The workspace could not load just now. Check the connection and retry; the rest of the book still works.");
        }
      });
    };
    var cv=scr.querySelector("#swCanvas"),ctx=cv.getContext("2d");
    var sL=scr.querySelector("#swL"),sA=scr.querySelector("#swA");
    var t0=performance.now();
    function draw(now){
      var t=(now-t0)/1000,Lv=parseFloat(sL.value),ang=parseFloat(sA.value);
      scr.querySelector("#swLv").textContent=Lv.toFixed(2);
      scr.querySelector("#swAv").textContent=ang;
      var T=2*Math.PI*Math.sqrt(Lv/9.8);
      var v0=26,th=ang*Math.PI/180,R=v0*v0*Math.sin(2*th)/9.8,H=(v0*Math.sin(th))**2/(2*9.8);
      scr.querySelector("#swOut").textContent="T = "+T.toFixed(2)+" s · Range = "+R.toFixed(1)+" m · Max height = "+H.toFixed(1)+" m";
      ctx.fillStyle="#071114";ctx.fillRect(0,0,920,320);
      ctx.strokeStyle="rgba(140,210,198,.18)";
      for(var i=0;i<10;i++){ctx.beginPath();ctx.moveTo(i*92,0);ctx.lineTo(i*92,320);ctx.stroke();}
      /* pendulum */
      var px=180,py=30,plen=Lv*110,phi=0.55*Math.cos(2*Math.PI*t/T);
      var bx=px+plen*Math.sin(phi),by=py+plen*Math.cos(phi);
      ctx.strokeStyle="#2fd4a7";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(bx,by);ctx.stroke();
      ctx.fillStyle="#f5c542";ctx.beginPath();ctx.arc(bx,by,17,0,7);ctx.fill();
      ctx.fillStyle="#9fc4ba";ctx.font="700 15px sans-serif";ctx.textAlign="center";
      ctx.fillText(L("البندول  T=","Pendulum  T=")+T.toFixed(2)+" s",180,300);
      /* projectile */
      var ox=420,oy=280,scale=Math.min(7,440/Math.max(R,1));
      ctx.strokeStyle="#7d99a3";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(900,oy);ctx.stroke();
      ctx.strokeStyle="#6db3f2";ctx.lineWidth=3;ctx.beginPath();
      for(var k=0;k<=60;k++){var tt=k/60*(2*v0*Math.sin(th)/9.8);
        var x=ox+v0*Math.cos(th)*tt*scale,y=oy-(v0*Math.sin(th)*tt-4.9*tt*tt)*scale;
        if(k===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
      ctx.stroke();
      var tf=(t%(2*v0*Math.sin(th)/9.8+0.6));
      var cx=ox+v0*Math.cos(th)*tf*scale,cy=oy-Math.max(0,(v0*Math.sin(th)*tf-4.9*tf*tf))*scale;
      ctx.fillStyle="#f0ad4e";ctx.beginPath();ctx.arc(Math.min(cx,900),cy,9,0,7);ctx.fill();
      ctx.fillStyle="#9fc4ba";ctx.fillText(L("المقذوف  ","Projectile  ")+ang+"°",660,300);
      if(scr.classList.contains("on"))requestAnimationFrame(draw);
      else setTimeout(function(){requestAnimationFrame(draw);},600);
    }
    requestAnimationFrame(draw);
  }});
};
})();
