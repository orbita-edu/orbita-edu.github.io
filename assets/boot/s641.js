"use strict";
/* Book courses: grades and progress aggregation (2026-12-15, Mohamed).
   One honest course picture per book, computed live from the saved
   bench grades, unit-exam scores and predict checks: completion,
   average bench grade, exam average, weighted course grade
   (benches 70% + exams 30%, unfinished work counts as zero in the
   course grade so the number never flatters), per-unit grades,
   weakest lessons to review, and a completion banner with the final
   grade. Also injects two extra exam questions per unit (exams are
   four questions now, graded and saved by the s611 quiz handler).
   Additive only: no screen, bench, quiz or saved field is removed. */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){
 return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
var META={
 "scr-serway":{prefix:"sw",units:10,per:4,lessons:40,free:true,freeKey:"10:0"},
 "scr-hecht":{prefix:"hc",units:8,per:4,lessons:32,free:true},
 "scr-cengel":{prefix:"cg",units:8,per:4,lessons:32,free:true},
 "scr-floyd":{prefix:"fl",units:8,per:4,lessons:32,free:true},
 "scr-arduino":{prefix:"ar",units:6,per:3,lessons:18,free:true}
};
var XQ={"sw0":[["مسطرة أصغر تدريج لها 1 mm، أي قراءة مكتوبة بصدق؟","Ruler least count 1 mm; which reading is honest?",["25.4 mm","25.43 mm","25 mm بالضبط","2.543 cm بدقة"],["25.4 mm","25.43 mm","exactly 25 mm","2.543 cm exactly"],0,"تقدّر رقمًا واحدًا بعد أصغر تدريج.","Estimate one digit past the least count."],["وحدة الطاقة في النظام الدولي بدلالة الأساسيات؟","SI energy unit in base units?",["kg·m²/s²","kg·m/s","kg·m²/s","kg/s²"],["kg·m²/s²","kg·m/s","kg·m²/s","kg/s²"],0,"الجول = نيوتن×متر = kg·m²/s².","Joule = newton×metre = kg·m²/s²."]],"sw1":[["جسم تسارعه ثابت 2 m/s² من السكون، إزاحته بعد 3 s؟","Constant acceleration 2 m/s² from rest; displacement after 3 s?",["9 m","6 m","18 m","3 m"],["9 m","6 m","18 m","3 m"],0,"x=½at²=½×2×9=9 m.","x=½at²=½×2×9=9 m."],["مقذوف أُطلق بزاوية 30° وآخر 60° بنفس السرعة، مداهما؟","Projectiles at 30° and 60°, same speed: ranges?",["متساويان","30° أكبر","60° أكبر","لا علاقة"],["Equal","30° larger","60° larger","Unrelated"],0,"المدى يتناسب مع sin2θ، وsin60=sin120.","Range ∝ sin2θ and sin60=sin120."]],"sw2":[["كتلة 5 kg على سطح أفقي، قوة الاحتكاك الحركي μk=0.2 تقريبًا؟","5 kg on horizontal surface, μk=0.2: kinetic friction about?",["9.8 N","49 N","2 N","25 N"],["9.8 N","49 N","2 N","25 N"],0,"fk=μk·mg=0.2×5×9.8=9.8 N.","fk=μk·mg=0.2×5×9.8=9.8 N."],["جسم مغمور كليًا في ماء، قوة الطفو تعتمد على؟","Fully immersed body: buoyant force depends on?",["حجم الجسم وكثافة الماء","كتلة الجسم فقط","عمق الجسم فقط","شكل الجسم فقط"],["Body volume and water density","Body mass only","Depth only","Shape only"],0,"Fb=ρgV للسائل المزاح.","Fb=ρgV of displaced fluid."]],"sw3":[["قدرة 100 W تعمل 5 s، الطاقة المنقولة؟","100 W for 5 s transfers?",["500 J","20 J","0.05 J","100 J"],["500 J","20 J","0.05 J","100 J"],0,"E=Pt=100×5=500 J.","E=Pt=100×5=500 J."],["كرة كتلتها 2 kg سرعتها 3 m/s، زخمها؟","2 kg ball at 3 m/s: momentum?",["6 kg·m/s","1.5 kg·m/s","9 kg·m/s","5 kg·m/s"],["6 kg·m/s","1.5 kg·m/s","9 kg·m/s","5 kg·m/s"],0,"p=mv=2×3=6.","p=mv=2×3=6."]],"sw4":[["عجلة سرعتها الزاوية 10 rad/s ونصف قطرها 0.5 m، سرعة حافتها؟","Wheel ω=10 rad/s, radius 0.5 m: rim speed?",["5 m/s","20 m/s","0.05 m/s","10 m/s"],["5 m/s","20 m/s","0.05 m/s","10 m/s"],0,"v=ωr=10×0.5=5 m/s.","v=ωr=10×0.5=5 m/s."],["متزلج ضمّ ذراعيه فقل عزم قصوره للنصف، سرعته الزاوية؟","Skater pulls arms in, inertia halves: angular speed?",["تتضاعف","تثبت","تنقص للنصف","تصفر"],["Doubles","Stays","Halves","Zero"],0,"حفظ الزخم الزاوي L=Iω.","Angular momentum L=Iω is conserved."]],"sw5":[["وتر طوله 0.5 m وتردده الأساسي 100 Hz، سرعة الموجة فيه؟","String 0.5 m long, fundamental 100 Hz: wave speed?",["100 m/s","50 m/s","200 m/s","25 m/s"],["100 m/s","50 m/s","200 m/s","25 m/s"],0,"v=2Lf₁=2×0.5×100=100 m/s.","v=2Lf₁=2×0.5×100=100 m/s."],["وتر سرعة الموجة فيه 100 m/s وتردده 50 Hz، طوله الموجي؟","Wave speed 100 m/s, frequency 50 Hz: wavelength?",["2 m","0.5 m","5000 m","50 m"],["2 m","0.5 m","5000 m","50 m"],0,"λ=v/f=100/50=2 m.","λ=v/f=100/50=2 m."]],"sw6":[["تيار 2 A يمر 3 s في سلك، الشحنة المنقولة؟","Current 2 A for 3 s through a wire: charge transferred?",["6 C","1.5 C","0.67 C","12 C"],["6 C","1.5 C","0.67 C","12 C"],0,"Q=It=2×3=6 C.","Q=It=2×3=6 C."],["ملف يخترقه فيض يتغير بسرعة، القوة الدافعة المستحثة تعتمد على؟","Changing flux through a coil: induced EMF depends on?",["معدل تغير الفيض وعدد اللفات","الفيض نفسه فقط","مقاومة الملف فقط","حرارة الملف"],["Rate of flux change and turns","Flux itself only","Coil resistance only","Coil temperature"],0,"ε=N·dΦ/dt قانون فاراداي.","ε=N·dΦ/dt, Faraday's law."]],"sw7":[["طاقة فوتون انتقال بور من n=2 إلى n=1 تقريبًا؟","Bohr transition photon n=2 to n=1: energy about?",["10.2 eV","13.6 eV","3.4 eV","1.9 eV"],["10.2 eV","13.6 eV","3.4 eV","1.9 eV"],0,"E=13.6×(1−1/4)=10.2 eV.","E=13.6×(1−1/4)=10.2 eV."],["في تجربة الشق المزدوج، تقريب الشقين من بعضهما يجعل الهدب؟","Double slit: moving slits closer makes fringes?",["أوسع تباعدًا","أضيق","تختفي","أشد سطوعًا فقط"],["Wider spaced","Narrower","Vanish","Only brighter"],0,"Δy=λL/d يكبر بصغر d.","Δy=λL/d grows as d shrinks."]],"sw8":[["مكبس هيدروليكي نسبة مساحتيه 10، قوة 50 N على الصغير تعطي؟","Hydraulic press area ratio 10; 50 N on small piston gives?",["500 N","50 N","5 N","5000 N"],["500 N","50 N","5 N","5000 N"],0,"الضغط واحد والقوة تتناسب مع المساحة.","Same pressure, force scales with area."],["تسخين 1 kg ماء بمقدار 10 °C يحتاج تقريبًا؟","Heating 1 kg water by 10 °C needs about?",["42 kJ","4.2 kJ","420 kJ","10 kJ"],["42 kJ","4.2 kJ","420 kJ","10 kJ"],0,"Q=mcΔT=1×4.2×10=42 kJ.","Q=mcΔT=1×4.2×10=42 kJ."]],"sw9":[["دائرة AC عند الرنين، طور التيار بالنسبة للجهد؟","AC circuit at resonance: current phase vs voltage?",["متفقان في الطور","التيار يتقدم 90°","التيار يتأخر 90°","متعاكسان"],["In phase","Current leads 90°","Current lags 90°","Opposite"],0,"المفاعلتان تلغيان بعضهما فتبقى مقاومية صرفة.","Reactances cancel, leaving pure resistance."],["ميون عمره الساكن 2.2 µs يصل الأرض من 10 km لأنه؟","Muon rest life 2.2 µs reaches ground from 10 km because?",["زمنه متمدد بسرعته القريبة من الضوء","عمره الحقيقي أطول","الأرض تجذبه فتسرّعه","لا يتحلل في الهواء"],["Its time is dilated near light speed","Its true life is longer","Gravity speeds it up","It does not decay in air"],0,"تمدد الزمن النسبي يطيل عمره في إطار الأرض.","Relativistic dilation stretches its life in Earth's frame."]],"hc0":[["شعاع من الهواء إلى زجاج n=1.5 بزاوية سقوط 30°، زاوية الانكسار؟","Air to glass n=1.5 at 30° incidence: refraction angle?",["نحو 19.5°","30°","45°","نحو 48.6°"],["About 19.5°","30°","45°","About 48.6°"],0,"sinθr=sin30/1.5=0.333.","sinθr=sin30/1.5=0.333."],["الزاوية الحرجة من زجاج n=1.5 إلى الهواء؟","Critical angle glass n=1.5 to air?",["نحو 41.8°","30°","60°","90°"],["About 41.8°","30°","60°","90°"],0,"sinθc=1/1.5.","sinθc=1/1.5."]],"hc1":[["عدسة مجمعة f=10 cm وجسم على 30 cm، موضع الصورة؟","Converging lens f=10 cm, object 30 cm: image at?",["15 cm","30 cm","10 cm","7.5 cm"],["15 cm","30 cm","10 cm","7.5 cm"],0,"1/di=1/10−1/30=1/15.","1/di=1/10−1/30=1/15."],["قوة عدسة بعدها البؤري 25 cm بالديوبتر؟","Lens focal length 25 cm: power in dioptres?",["4 D","0.25 D","25 D","2.5 D"],["4 D","0.25 D","25 D","2.5 D"],0,"P=1/f بالمتر=1/0.25=4.","P=1/f in metres=1/0.25=4."]],"hc2":[["غشاء رقيق سمكه ربع طول موجي في الوسط، انعكاسه؟","Quarter-wave film reflection is?",["أقصى أو أدنى حسب الطورين","دائمًا صفر","دائمًا كامل","لا يتأثر بالسمك"],["Max or min depending on phases","Always zero","Always total","Unaffected by thickness"],0,"فرق المسار نصف موجة مع انقلاب طور محتمل.","Path difference half-wave plus possible phase flip."],["مرآة ميكلسون تحركت λ/2، الهدب تنزاح؟","Michelson mirror moves λ/2: fringes shift?",["هدبة كاملة","نصف هدبة","هدبتين","لا تنزاح"],["One full fringe","Half fringe","Two fringes","No shift"],0,"المسار يتغير λ كاملة ذهابًا وعودة.","Round-trip path changes by λ."]],"hc3":[["شق مفرد عرضه a، عرض الحد الأقصى المركزي يتناسب مع؟","Single slit width a: central maximum width ∝?",["λ/a","a/λ","a²","λ²"],["λ/a","a/λ","a²","λ²"],0,"أول حد أدنى عند sinθ=λ/a.","First minimum at sinθ=λ/a."],["محزوز 600 خط/mm، تباعد خطوطه d؟","Grating 600 lines/mm: spacing d?",["1.67 µm","0.6 µm","6 µm","16.7 µm"],["1.67 µm","0.6 µm","6 µm","16.7 µm"],0,"d=1/600 mm=1.67 µm.","d=1/600 mm=1.67 µm."]],"hc4":[["ضوء مستقطب شدته I₀ مر بمستقطب بزاوية 60°، الشدة الخارجة؟","Polarized I₀ through polarizer at 60°: output?",["I₀/4","I₀/2","3I₀/4","صفر"],["I₀/4","I₀/2","3I₀/4","Zero"],0,"مالوس: cos²60=0.25.","Malus: cos²60=0.25."],["زاوية بروستر لسطح زجاج n=1.5 من الهواء؟","Brewster angle for glass n=1.5 from air?",["نحو 56.3°","41.8°","45°","33.7°"],["About 56.3°","41.8°","45°","33.7°"],0,"tanθB=1.5.","tanθB=1.5."]],"hc5":[["ليزر قدرة ضخه تحت العتبة، خرجه؟","Laser pumped below threshold: output?",["انبعاث تلقائي ضعيف كالمصباح","شعاع متماسك قوي","صفر تمامًا","نبضات عملاقة"],["Weak spontaneous emission like a lamp","Strong coherent beam","Exactly zero","Giant pulses"],0,"العتبة شرط بدء الانبعاث المحفز المهيمن.","Threshold starts dominant stimulated emission."],["طول تماسك مصدر عريض النطاق مقارنة بليزر؟","Coherence length, broadband source vs laser?",["أقصر بكثير","أطول","مساوٍ","لا علاقة بالنطاق"],["Much shorter","Longer","Equal","Unrelated to bandwidth"],0,"Lc≈λ²/Δλ يصغر باتساع النطاق.","Lc≈λ²/Δλ shrinks with bandwidth."]],"hc6":[["في موجة كهرومغناطيسية E=300 V/m، قيمة B؟","EM wave E=300 V/m: B is?",["1 µT","300 T","3 µT","0.001 T"],["1 µT","300 T","3 µT","0.001 T"],0,"B=E/c=300/(3×10⁸)=1 µT.","B=E/c=300/(3×10⁸)=1 µT."],["زخم فوتون طوله الموجي 600 nm؟","Momentum of a 600 nm photon?",["نحو 1.1×10⁻²⁷ kg·m/s","صفر","6×10⁻¹⁹","1.1×10⁻³⁴"],["About 1.1×10⁻²⁷ kg·m/s","Zero","6×10⁻¹⁹","1.1×10⁻³⁴"],0,"p=h/λ.","p=h/λ."]],"hc7":[["هولوغرام قُطع نصفه، الصورة المعاد بناؤها؟","Hologram cut in half: reconstructed image?",["كاملة بدقة أقل","نصف المشهد فقط","تختفي","تنقلب"],["Complete at lower resolution","Only half the scene","Vanishes","Inverts"],0,"كل جزء يسجل الموجة كلها.","Every part records the whole wave."],["مصدر اتسع عرضه، هدب يونج؟","Source widened: Young fringes?",["تضعف وتختفي تدريجيًا","تقوى","تتباعد أكثر","لا تتأثر"],["Weaken and fade","Strengthen","Spread more","Unaffected"],0,"التماسك المكاني يضيق باتساع المصدر.","Spatial coherence narrows as source widens."]],"cg0":[["ضغط مقياس 200 kPa والجوي 100 kPa، الضغط المطلق؟","Gauge 200 kPa, atmospheric 100 kPa: absolute?",["300 kPa","200 kPa","100 kPa","صفر"],["300 kPa","200 kPa","100 kPa","Zero"],0,"المطلق = القياسي + الجوي.","Absolute = gauge + atmospheric."],["كثافة سائل 800 kg/m³، حجمه النوعي؟","Liquid density 800 kg/m³: specific volume?",["0.00125 m³/kg","800 m³/kg","1.25 m³/kg","0.8 m³/kg"],["0.00125 m³/kg","800 m³/kg","1.25 m³/kg","0.8 m³/kg"],0,"v=1/ρ.","v=1/ρ."]],"cg1":[["جدار موصليته عالية وسمكه كبير، معدل التوصيل؟","High conductivity, thick wall: conduction rate?",["الموصلية ترفعه والسمك يخفضه","كلاهما يرفعه","كلاهما يخفضه","لا يتأثر"],["Conductivity raises, thickness lowers","Both raise","Both lower","Unaffected"],0,"Q̇=kAΔT/L.","Q̇=kAΔT/L."],["جسم حرارته المطلقة تضاعفت، إشعاعه الحراري؟","Absolute temperature doubles: thermal radiation?",["16 مرة","ضعفان","4 مرات","8 مرات"],["16 times","Double","4 times","8 times"],0,"ستيفان-بولتزمان T⁴.","Stefan-Boltzmann T⁴."]],"cg2":[["غاز يتمدد بضغط ثابت 100 kPa وحجمه زاد 0.02 m³، الشغل؟","Gas expands at 100 kPa, ΔV=0.02 m³: work?",["2 kJ","0.002 kJ","200 kJ","5 kJ"],["2 kJ","0.002 kJ","200 kJ","5 kJ"],0,"W=PΔV=100×0.02=2 kJ.","W=PΔV=100×0.02=2 kJ."],["انصهار 2 kg جليد عند 0 °C يحتاج تقريبًا؟","Melting 2 kg ice at 0 °C needs about?",["668 kJ","334 kJ","84 kJ","1000 kJ"],["668 kJ","334 kJ","84 kJ","1000 kJ"],0,"Q=mL=2×334=668 kJ.","Q=mL=2×334=668 kJ."]],"cg3":[["عملية أديباتية عكوسة لغاز مثالي تسمى؟","Reversible adiabatic ideal-gas process is?",["أيزنتروبية","أيزوثرمية","أيزوبارية","أيزوكورية"],["Isentropic","Isothermal","Isobaric","Isochoric"],0,"لا حرارة ولا توليد إنتروبيا.","No heat, no entropy generation."],["مساحة دورة على مخطط P-V تمثل؟","Cycle area on P-V diagram is?",["صافي الشغل","الحرارة الداخلة فقط","تغير الإنتروبيا","الكفاءة"],["Net work","Heat in only","Entropy change","Efficiency"],0,"W=∮P dV.","W=∮P dV."]],"cg4":[["محرك كارنو بين 600 K و300 K، كفاءته القصوى؟","Carnot engine 600 K to 300 K: max efficiency?",["50%","100%","25%","75%"],["50%","100%","25%","75%"],0,"η=1−300/600=0.5.","η=1−300/600=0.5."],["إنتروبيا الكون في عملية حقيقية؟","Universe entropy in a real process?",["تزيد دائمًا","تثبت","تنقص","تصفر"],["Always increases","Stays","Decreases","Zero"],0,"القانون الثاني: Sgen≥0.","Second law: Sgen≥0."]],"cg5":[["ثلاجة COP=3 وتسحب 150 W، قدرة تبريدها؟","Fridge COP=3 drawing 150 W: cooling capacity?",["450 W","50 W","150 W","3 W"],["450 W","50 W","150 W","3 W"],0,"Q̇L=COP×Ẇ=3×150.","Q̇L=COP×Ẇ=3×150."],["مضخة حرارية COPها مقارنة بثلاجة نفس الدورة؟","Heat-pump COP vs fridge COP, same cycle?",["أكبر بواحد","مساوية","أصغر بواحد","ضعفها"],["Larger by one","Equal","Smaller by one","Double"],0,"COPHP=COPR+1 لأن Q̇H=Q̇L+Ẇ.","COPHP=COPR+1 since Q̇H=Q̇L+Ẇ."]],"cg6":[["ماء عند 100 °C وضغط جوي، جودة خليط نصفه بخار بالكتلة؟","Water 100 °C, half mass vapour: quality?",["0.5","1","0","0.25"],["0.5","1","0","0.25"],0,"الجودة كسر كتلة البخار.","Quality is vapour mass fraction."],["فوهة تزيد سرعة الجريان، ضغطه عادة؟","Nozzle speeds flow up; pressure usually?",["ينخفض","يرتفع","يثبت","يتصفر"],["Falls","Rises","Stays","Zeros"],0,"الإنثالبي يتحول لطاقة حركة.","Enthalpy converts to kinetic energy."]],"cg7":[["هواء 25 °C رطوبته النسبية 100%، نقطة نداه؟","Air 25 °C at 100% RH: dew point?",["25 °C","0 °C","أقل من 25 بكثير","أعلى من 25"],["25 °C","0 °C","Far below 25","Above 25"],0,"المشبع يندى عند حرارته نفسها.","Saturated air dews at its own temperature."],["جريان ماخه 2 يسمى؟","Mach 2 flow is?",["فوق صوتي","تحت صوتي","صوتي","غير قابل للانضغاط"],["Supersonic","Subsonic","Sonic","Incompressible"],0,"Ma>1 فوق صوتي.","Ma>1 is supersonic."]],"fl0":[["مقاومة 220 Ω على 11 V، التيار والقدرة؟","220 Ω across 11 V: current and power?",["50 mA و0.55 W","0.5 A و5.5 W","20 mA و0.22 W","5 A و55 W"],["50 mA and 0.55 W","0.5 A and 5.5 W","20 mA and 0.22 W","5 A and 55 W"],0,"I=V/R وP=VI.","I=V/R and P=VI."],["مقاومتان توالي 100 و200 Ω على 9 V، جهد الـ200؟","100 and 200 Ω series on 9 V: voltage on 200?",["6 V","3 V","9 V","4.5 V"],["6 V","3 V","9 V","4.5 V"],0,"مقسم جهد: 9×200/300=6.","Divider: 9×200/300=6."]],"fl1":[["مقسم جهد R1=R2، خرجه نسبة للدخل؟","Divider R1=R2: output over input?",["النصف","الربع","مساوٍ","الضعف"],["Half","Quarter","Equal","Double"],0,"Vout=Vin·R2/(R1+R2).","Vout=Vin·R2/(R1+R2)."],["قنطرة ويتستون متوازنة، تيار الجلفانومتر؟","Balanced Wheatstone bridge: galvanometer current?",["صفر","أقصى","نصف الأقصى","يتذبذب"],["Zero","Maximum","Half maximum","Oscillates"],0,"التوازن يعني تساوي جهدي النقطتين.","Balance means equal node voltages."]],"fl2":[["مكثف شُحن عبر مقاومة، بعد ثابت زمن واحد جهده؟","Capacitor charging: after one time constant, voltage?",["63% من النهائي","50%","37%","100%"],["63% of final","50%","37%","100%"],0,"1−e⁻¹=0.63.","1−e⁻¹=0.63."],["دايود سيليكون أمامي، جهده التقريبي عند تيار معتدل؟","Silicon diode forward voltage at moderate current?",["نحو 0.7 V","نحو 0.1 V","نحو 5 V","صفر"],["About 0.7 V","About 0.1 V","About 5 V","Zero"],0,"جهد الركبة للسيليكون.","Silicon knee voltage."]],"fl3":[["ترانزستور β=100 وتيار قاعدة 20 µA، تيار المجمع؟","β=100, base current 20 µA: collector current?",["2 mA","0.2 mA","20 mA","200 mA"],["2 mA","0.2 mA","20 mA","200 mA"],0,"Ic=βIb=100×20µ=2 mA.","Ic=βIb=100×20µ=2 mA."],["زينر 5.1 V في تنظيم، جهد خرجه مع تغير الحمل المعتدل؟","5.1 V zener regulator: output as load varies moderately?",["يبقى قرب 5.1 V","يتناسب مع الحمل","ينهار لصفر","يتضاعف"],["Stays near 5.1 V","Proportional to load","Collapses to zero","Doubles"],0,"الانهيار العكسي يثبت الجهد.","Reverse breakdown clamps voltage."]],"fl4":[["فيوز 1 A في دائرة تسحب 2 A باستمرار؟","1 A fuse in a circuit drawing 2 A continuously?",["ينصهر ويفتح الدائرة","يعمل طبيعيًا","يرفع الجهد","يخزن الطاقة"],["Melts and opens the circuit","Works normally","Raises voltage","Stores energy"],0,"الفيوز حماية بالتضحية بنفسه.","A fuse protects by sacrificing itself."],["محول نسبة لفاته 10:1 ودخله 220 V، خرجه المثالي؟","Transformer 10:1, input 220 V: ideal output?",["22 V","2200 V","220 V","11 V"],["22 V","2200 V","220 V","11 V"],0,"Vs/Vp=Ns/Np=1/10.","Vs/Vp=Ns/Np=1/10."]],"fl5":[["بوابة AND دخلاها 1 و0، خرجها؟","AND gate inputs 1 and 0: output?",["0","1","يتذبذب","غير معرف"],["0","1","Oscillates","Undefined"],0,"AND لا يخرج 1 إلا بدخلين 1.","AND outputs 1 only with both inputs 1."],["بوابة XOR دخلاها مختلفان، خرجها؟","XOR with different inputs: output?",["1","0","يعتمد على التغذية","نصف جهد"],["1","0","Depends on supply","Half voltage"],0,"XOR يكشف الاختلاف.","XOR detects difference."]],"fl6":[["MOSFET عتبته 2 V وVgs=2 V، تياره تقريبًا؟","MOSFET threshold 2 V, Vgs=2 V: current about?",["صفر","أقصى","نصف الأقصى","تيار البوابة"],["Zero","Maximum","Half maximum","Gate current"],0,"لا قناة قبل تجاوز العتبة.","No channel before threshold is exceeded."],["مرشح تمرير منخفض عند fc، كسب الجهد نسبة للأقصى؟","Low-pass at fc: voltage gain over maximum?",["0.707","0.5","1","0.1"],["0.707","0.5","1","0.1"],0,"نقطة −3 dB.","The −3 dB point."]],"fl7":[["مؤقت 555 في الوضع المستقر يولّد؟","555 in astable mode generates?",["موجة مربعة مستمرة","نبضة واحدة","جهدًا ثابتًا","موجة جيبية"],["Continuous square wave","One pulse","Constant voltage","Sine wave"],0,"شحن وتفريغ متكرران للمكثف.","Repeated capacitor charge and discharge."],["منظم خطي دخله 12 V وخرجه 5 V وتيار 1 A، حرارته المبددة؟","Linear regulator 12 V to 5 V at 1 A: heat dissipated?",["7 W","5 W","12 W","17 W"],["7 W","5 W","12 W","17 W"],0,"(12−5)×1=7 W.","(12−5)×1=7 W."]],"ar0":[["طرف رقمي OUTPUT وكتبت HIGH، جهده على Uno؟","Digital OUTPUT written HIGH on Uno: voltage?",["نحو 5 V","نحو 3.3 V","12 V","0 V"],["About 5 V","About 3.3 V","12 V","0 V"],0,"منطق Uno خمسة فولت.","Uno logic is 5 V."],["دالة setup تُنفذ؟","setup() runs?",["مرة واحدة عند البدء","كل دورة loop","عند كل ضغطة زر","لا تُنفذ"],["Once at start","Every loop cycle","On each button press","Never"],0,"setup للتهيئة وloop للتكرار.","setup initialises, loop repeats."]],"ar1":[["analogWrite بقيمة 128 على طرف PWM، دورة التشغيل؟","analogWrite 128 on PWM pin: duty cycle?",["نحو 50%","128%","25%","100%"],["About 50%","128%","25%","100%"],0,"128/255≈0.5.","128/255≈0.5."],["زر بمقاومة سحب لأعلى داخلية، قراءته عند الضغط؟","Button with internal pull-up: reading when pressed?",["LOW","HIGH","عائمة","تناظرية"],["LOW","HIGH","Floating","Analog"],0,"الضغط يصل الطرف بالأرضي.","Press connects pin to ground."]],"ar2":[["حساس LDR أضاءه نور أقوى، مقاومته؟","LDR under stronger light: resistance?",["تنقص","تزيد","تثبت","تنعدم فورًا"],["Falls","Rises","Stays","Instantly zero"],0,"الضوء يحرر حاملات شحنة.","Light frees charge carriers."],["حساس موجات فوق صوتية قاس زمن صدى 580 µs، المسافة؟","Ultrasonic echo 580 µs: distance?",["نحو 10 cm","نحو 20 cm","نحو 1 cm","نحو 58 cm"],["About 10 cm","About 20 cm","About 1 cm","About 58 cm"],0,"58 µs لكل سنتيمتر ذهابًا وعودة.","58 µs per centimetre round trip."]],"ar3":[["سيرفو نبضته 1500 µs، زاويته المعتادة؟","Servo pulse 1500 µs: usual angle?",["90°","0°","180°","45°"],["90°","0°","180°","45°"],0,"1500 µs مركز المدى 1000–2000.","1500 µs is mid-range 1000–2000."],["روبوت عجلتاه بنفس السرعة للأمام، حركته؟","Robot wheels equal speed forward: motion?",["مستقيم","يدور يمينًا","يدور يسارًا","يقف"],["Straight","Turns right","Turns left","Stops"],0,"التحكم التفاضلي: التساوي استقامة.","Differential drive: equality means straight."]],"ar4":[["عنوان I2C الشائع لحساسات كثيرة يبدأ بـ؟","Common I2C addresses often start with?",["0x","9600","A0","PWM"],["0x","9600","A0","PWM"],0,"العناوين تكتب سداسي عشري مثل 0x68.","Addresses are hex like 0x68."],["بيانات EEPROM بعد فصل الطاقة؟","EEPROM data after power off?",["تبقى محفوظة","تمحى","تتضاعف","تنتقل للرام"],["Retained","Erased","Doubled","Moves to RAM"],0,"ذاكرة غير متطايرة.","Non-volatile memory."]],"ar5":[["وضع النوم العميق في مشروع بطارية يفيد لأنه؟","Deep sleep in a battery project helps because?",["يهبط بالتيار لميكروأمبيرات","يرفع سرعة المعالج","يزيد جهد البطارية","يلغي الحساسات"],["Drops current to microamps","Raises CPU speed","Raises battery voltage","Removes sensors"],0,"الاستهلاك الخامل عدو عمر البطارية.","Idle draw is battery life's enemy."],["RSSI قيمته −40 dBm مقارنة بـ −80 dBm؟","RSSI −40 dBm versus −80 dBm?",["أقوى بكثير","أضعف","مساوٍ","لا يقارن"],["Much stronger","Weaker","Equal","Incomparable"],0,"الأقرب للصفر أقوى في dBm.","Closer to zero is stronger in dBm."]]};
function state(){return window.__ORB_BOOK_BENCH_STATE||{};}
function pass(){return window.__ORB_BOOK_PASS||{};}
function quiz(){return window.__ORB_BOOK_QUIZ||{};}
function compute(scr){
 var m=META[scr],st=state(),ps=pass(),qz=quiz();
 var checks=(st._checks&&typeof st._checks==="object")?st._checks:{};
 var done=0,started=0,sum=0,predict=0,weak=[],unitStats=[];
 for(var u=0;u<m.units;u++){
  var uDone=0,uSum=0;
  for(var l=0;l<m.per;l++){
   var key=scr+":"+u+":"+l,e=st[key];
   if(checks[key])predict++;
   if(e&&typeof e.best==="number"){
    done++;uDone++;sum+=e.best;uSum+=e.best;
    if(e.best<75)weak.push({u:u,l:l,best:e.best,key:key});
   }else if(e&&e.rows&&e.rows.length)started++;
  }
  var uid=m.prefix+u,q=qz[uid];
  unitStats.push({u:u,done:uDone,total:m.per,
   avg:uDone?Math.round(uSum/uDone):null,
   examPct:q&&q.bestTotal?Math.round(q.best/q.bestTotal*100):null,
   examScore:q?q.best:null,examTotal:q?q.bestTotal:null,
   passed:!!ps[uid]});
 }
 weak.sort(function(a,b){return a.best-b.best;});
 var examsPassed=unitStats.filter(function(x){return x.passed;}).length;
 var examSum=0;unitStats.forEach(function(x){examSum+=x.examPct||0;});
 var benchAvgAll=sum/m.lessons,examAvgAll=examSum/m.units;
 var courseGrade=Math.round(benchAvgAll*0.7+examAvgAll*0.3);
 var fe=m.free?st[scr+":"+(m.freeKey||"9:0")]:null;
 return {m:m,done:done,started:started,total:m.lessons,
  pct:Math.round(done/m.lessons*100),
  avg:done?Math.round(sum/done):null,
  predict:predict,weak:weak.slice(0,4),unitStats:unitStats,
  examsPassed:examsPassed,examAvg:Math.round(examAvgAll),
  courseGrade:courseGrade,
  freeGrade:fe&&typeof fe.best==="number"?fe.best:null,
  complete:done>=m.lessons&&examsPassed>=m.units};
}
function band(g){
 if(g>=90)return L("امتياز","Excellent");
 if(g>=80)return L("جيد جدًا","Very good");
 if(g>=70)return L("جيد","Good");
 if(g>=60)return L("مقبول","Pass");
 return L("لسه في الطريق","Still on the way");
}
function ensureStyle(){
 if(document.getElementById("bkDashStyle"))return;
 var st=document.createElement("style");st.id="bkDashStyle";
 st.textContent=
  ".bk-dash{margin:18px 0;padding:18px;border:1px solid var(--line);border-radius:18px;background:var(--surface);color:var(--ink)}"
  +".bk-dash h3{margin:0 0 4px;color:var(--teal-d);font-size:1.15rem}"
  +".bk-dash .bk-dash-sub{margin:0 0 14px;color:var(--muted);line-height:1.8}"
  +".bk-dash-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}"
  +"@media(max-width:760px){.bk-dash-grid{grid-template-columns:repeat(2,1fr)}}"
  +".bk-stat{background:var(--chip);border:1px solid var(--line);border-radius:14px;padding:12px;text-align:center}"
  +".bk-stat b{display:block;font-size:1.45rem;line-height:1.3;color:var(--teal-d)}"
  +".bk-stat span{font-size:.82rem;font-weight:700;color:var(--muted);line-height:1.6}"
  +".bk-meter{height:10px;border-radius:99px;background:var(--surface2,var(--chip));overflow:hidden;margin:14px 0 6px}"
  +".bk-meter i{display:block;height:100%;border-radius:99px;background:var(--teal);transition:width .4s}"
  +".bk-dash-note{margin:6px 0 0;color:var(--muted);line-height:1.85;font-size:.92rem}"
  +".bk-review{margin-top:14px}.bk-review h4{margin:0 0 8px}"
  +".bk-review button{display:flex;width:100%;min-height:52px;align-items:center;gap:8px;text-align:start;padding:10px 13px;margin-bottom:8px;border:1px solid var(--line);border-radius:12px;background:var(--surface2,var(--surface));color:var(--ink);font:inherit;font-weight:700;cursor:pointer;line-height:1.6}"
  +".bk-review .bk-weak-grade{margin-inline-start:auto;color:var(--amber);font-weight:800;white-space:nowrap}"
  +".bk-complete{margin-top:14px;padding:14px 16px;border-radius:14px;border:1px solid var(--teal);line-height:1.9;font-weight:700}"
  +".bk-unit-grade{margin:8px 0 0;padding:8px 12px;border-radius:10px;background:var(--chip);border:1px solid var(--line);font-weight:700;line-height:1.8;font-size:.92rem}"
  +".lsn-worldprog{display:none!important}"
  +".bk-hub-grade{display:block;margin-top:4px;font-weight:800;color:var(--teal-d);line-height:1.6}";
 document.head.appendChild(st);
}
function lessonTitle(scr,u,l){
 var row=document.querySelector("#"+scr+" [data-lesson-badge=\""+scr+":"+u+":"+l+"\"]");
 if(row){var t=row.closest(".lesson-row");
  if(t){var tt=t.querySelector(".lesson-title");if(tt)return tt.textContent;}}
 return L("الوحدة ","Unit ")+(u+1)+" · "+L("الدرس ","Lesson ")+(l+1);
}
function dashHTML(scr,c){
 var stats=[
  [c.courseGrade+" / 100",L("درجة الكورس حتى الآن","Course grade so far")],
  [c.done+" / "+c.total,L("دروس مكتملة بدرجة","Lessons completed with a grade")],
  [(c.avg===null?"-":c.avg+" / 100"),L("متوسط درجات التجارب","Average bench grade")],
  [c.examsPassed+" / "+c.m.units,L("امتحانات وحدات ناجحة","Unit exams passed")]
 ];
 var h='<h3>'+L("درجاتك وتقدمك في الكتاب","Your grades and progress in this book")+'</h3>'
  +'<p class="bk-dash-sub">'+L("درجة الكورس = 70% تجارب الدروس + 30% امتحانات الوحدات، واللي لسه ما خلصش بيتحسب بصفر عشان الرقم يبقى صادق.",
     "Course grade = 70% lesson benches + 30% unit exams; unfinished work counts as zero so the number stays honest.")+'</p>'
  +'<div class="bk-dash-grid">'+stats.map(function(x){
     return '<div class="bk-stat"><b dir="ltr">'+x[0]+'</b><span>'+x[1]+'</span></div>';}).join("")+'</div>'
  +'<div class="bk-meter" aria-hidden="true"><i style="width:'+c.pct+'%"></i></div>'
  +'<p class="bk-dash-note">'+L("أكملت ","Completed ")+c.pct+"% · "
  +L("متوسط الامتحانات: ","Exam average: ")+c.examAvg+" / 100 · "
  +L("أسئلة توقع صحيحة: ","Correct predictions: ")+c.predict+" / "+c.total
  +(c.started?L(" · دروس بدأتها ولم تستخرج نتيجتها: "," · Lessons started, not extracted: ")+c.started:"")
  +(c.freeGrade!==null?L(" · درجة العالم الحر: "," · Free-world grade: ")+c.freeGrade+" / 100":"")
  +'</p>';
 var nextKey=null,st2=state(),ps2=pass();
 for(var uu=0;uu<c.m.units&&!nextKey;uu++){
  if(uu>0&&!ps2[c.m.prefix+(uu-1)])break;
  for(var ll=0;ll<c.m.per;ll++){
   var e2=st2[scr+":"+uu+":"+ll];
   if(!e2||typeof e2.best!=="number"){nextKey=scr+":"+uu+":"+ll;break;}
  }
 }
 if(nextKey&&!c.complete){
  h+='<button type="button" class="btn primary" data-bk-continue="'+nextKey
   +'" style="min-height:54px;width:100%;margin-top:14px">'
   +L("كمّل من الدرس التالي: ","Continue with the next lesson: ")
   +esc(lessonTitle(scr,+nextKey.split(":")[1],+nextKey.split(":")[2]))+"</button>";
 }
 if(c.complete){
  h+='<div class="bk-complete">'+L("أكملت الكتاب كله: كل الدروس بدرجات وكل امتحانات الوحدات ناجحة. درجتك النهائية ",
    "You completed the whole book: every lesson graded and every unit exam passed. Your final grade is ")
   +'<b dir="ltr">'+c.courseGrade+" / 100</b> · "+band(c.courseGrade)+". "
   +L("ارجع لأي درس وحسّن درجته، فالدرجة الأفضل هي اللي بتتحفظ.",
      "Revisit any lesson to improve it; the best grade is the one kept.")+'</div>';
 }else if(c.weak.length){
  h+='<div class="bk-review"><h4>'+L("دروس تستحق إعادة قياس","Lessons worth re-measuring")+'</h4>'
   +c.weak.map(function(w){
     return '<button type="button" data-bk-review="'+w.key+'"><span>'
      +esc(lessonTitle(scr,w.u,w.l))+'</span><span class="bk-weak-grade" dir="ltr">'
      +w.best+" / 100</span></button>";}).join("")+'</div>';
 }
 return h;
}
function renderDash(scr){
 var root=document.getElementById(scr);if(!root)return;
 var c=compute(scr);
 var sig=JSON.stringify([c.done,c.started,c.avg,c.examsPassed,c.examAvg,
   c.courseGrade,c.predict,c.freeGrade,c.weak,EN()?"en":"ar"]);
 var box=root.querySelector(":scope .bk-dash");
 if(!box){
  box=document.createElement("section");box.className="bk-dash";
  var anchor=root.querySelector(".book-hero")||root.querySelector(".bookrow")
   ||root.querySelector(".lsn-worldprog");
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(box,anchor.nextSibling);
  else{var wrap=root.querySelector(".w2-wrap");if(!wrap)return;
   wrap.insertBefore(box,wrap.children[1]||null);}
 }
 if(box.dataset.sig!==sig){
  box.dataset.sig=sig;box.innerHTML=dashHTML(scr,c);
  var cont=box.querySelector("[data-bk-continue]");
  if(cont)cont.onclick=function(){
   var parts=cont.dataset.bkContinue.split(":");
   cont.disabled=true;
   window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
    cont.disabled=false;
    if(ok)window.__ORB_BOOK_BENCH.open(parts[0],+parts[1],+parts[2]);
   });
  };
  box.querySelectorAll("[data-bk-review]").forEach(function(b){
   b.onclick=function(){
    var parts=b.dataset.bkReview.split(":");
    b.disabled=true;
    window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
     b.disabled=false;
     if(ok)window.__ORB_BOOK_BENCH.open(parts[0],+parts[1],+parts[2]);
    });
   };
  });
 }
 /* per-unit grade line inside each unit card */
 root.querySelectorAll("[data-unit-card]").forEach(function(card){
  var u=+card.dataset.unitIndex||0,us=c.unitStats[u];if(!us)return;
  var line=card.querySelector(":scope .bk-unit-grade");
  if(!line){
   line=document.createElement("div");line.className="bk-unit-grade";
   var body=card.querySelector(".unit-body");
   if(body)card.insertBefore(line,body);else card.appendChild(line);
  }
  var txt=L("درجة الوحدة: ","Unit grade: ")
   +(us.avg===null?L("لسه ما بدأتش","not started yet"):us.avg+" / 100")
   +" · "+L("دروس مكتملة ","lessons done ")+us.done+" / "+us.total
   +" · "+L("امتحان الوحدة: ","unit exam: ")
   +(us.examPct===null?L("لسه ما امتحنتش","not taken yet")
     :us.examScore+" / "+us.examTotal+" ("+us.examPct+"%)")
   +(us.passed?" ✓ "+L("ناجح","passed"):"");
  if(line.textContent!==txt)line.textContent=txt;
 });
}
function renderHub(){
 document.querySelectorAll("[data-world]").forEach(function(el){
  var scr=el.dataset.world;if(!META[scr])return;
  var c=compute(scr);
  if(!c.done&&!c.examsPassed)return;
  var line=el.querySelector(".bk-hub-grade");
  if(!line){
   line=document.createElement("span");line.className="bk-hub-grade";
   var main=el.querySelector(".book-entry-main")||el;
   main.appendChild(line);
  }
  var txt=L("درجة الكورس: ","Course grade: ")+c.courseGrade+" / 100 · "
   +L("تقدمك ","progress ")+c.pct+"%";
  if(line.textContent!==txt)line.textContent=txt;
 });
}
function injectExtraQuiz(){
 document.querySelectorAll(".quiz[data-quiz]").forEach(function(box){
  var uid=box.dataset.quiz,bank=XQ[uid];if(!bank||!bank.length)return;
  var lang=EN()?"en":"ar";
  var old=box.querySelectorAll("[data-xq]");
  if(old.length&&box.dataset.xqLang===lang)return;
  old.forEach(function(n){n.remove();});
  box.dataset.xqLang=lang;
  var base=box.querySelectorAll(".q").length;
  var btn=box.querySelector("[data-checkquiz]");
  bank.forEach(function(q,qi){
   var opts=(EN()?q[3]:q[2]).slice();
   var h=0,hk=uid+"x"+qi;for(var hi=0;hi<hk.length;hi++)h=(h*31+hk.charCodeAt(hi))>>>0;
   var rot=opts.length?h%opts.length:0;
   var order=opts.map(function(_,oi){return (oi+rot)%opts.length;});
   var div=document.createElement("div");div.className="q";
   div.dataset.xq=order.indexOf(q[4]);
   div.innerHTML="<p>"+(base+qi+1)+". "+esc(EN()?q[1]:q[0])+"</p>"
    +order.map(function(srcI,oi){
      return '<label><input type="radio" name="'+uid+"x"+qi+'" value="'+oi+'"> '+esc(opts[srcI])+"</label>";
     }).join("")
    +'<div class="why">'+esc(EN()?q[5+1]:q[5])+"</div>";
   if(btn)box.insertBefore(div,btn);else box.appendChild(div);
  });
 });
}
function refresh(){
 try{ensureStyle();}catch(e){}
 Object.keys(META).forEach(function(scr){try{renderDash(scr);}catch(e){}});
 try{renderHub();}catch(e){}
 try{injectExtraQuiz();}catch(e){}
}
window.__ORB_BOOK_GRADES={compute:compute,refresh:refresh};
setInterval(refresh,1600);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",refresh);
else refresh();
})();
