
"use strict";
/* ================================================================
   LAB WORKSPACE SYSTEM — see the wsStyles block for the model.
   applyWorkspace(session) runs at the end of renderLabHome for
   every one of the 91 benches, on desktop widths only (≥1024px);
   below that the benches render exactly as before. It moves the
   scene and the physical controls into a dedicated .ws-box,
   retires explanation text from inside the bench (CSS), and
   mirrors the readings table into a panel behind the workspace's
   «الجدول» button: the mirror is a clone whose buttons proxy-click
   the originals in the (hidden) data section, so delete/finish
   handlers and all bench physics stay exactly as built. The
   graph and extraction remain in the data section below the
   workspace and keep repainting from the recorded readings; a
   MutationObserver re-mirrors the table after every repaint.
   WS_HEADS holds each bench's own table column headings (taken
   from its own paint code) so the panel shows the real table —
   frame and headers — even before the first reading.
   ================================================================ */
const WS_HEADS={"1":[["المحطة","Station"],["الأداة","Instrument"],["القياس","Meas."],["قراءتك","Your reading"]],"2":[["زمن التجربة t (ث)","Experiment time t (s)"],["الحرارة T (°م)","Temperature T (°C)"],["فرق الحرارة T − Ta (°م)","Temperature excess T − Ta (°C)"],["ln(T − Ta)","ln(T − Ta)"],["إجراءات","Actions"]],"3":[["المعدن","Metal"],["الكتلة m (كجم)","Mass m (kg)"],["زمن التسخين t (ث)","Heating time t (s)"],["الطاقة Q (جول)","Energy Q (J)"],["ارتفاع الحرارة ΔT (K)","Rise ΔT (K)"],["إجراءات","Actions"]],"4":[["المعدن","Metal"],["البخار","Steam"],["T1 (°C)","T1 (°C)"],["T2 (°C)","T2 (°C)"],["ΔTw (K)","ΔTw (K)"],["V (mL)","V (mL)"],["t (s)","t (s)"],["Q (W)","Q (W)"],["إجراءات","Actions"]],"5":[["المعدن","Metal"],["الحرارة النهائية T2 (°م)","Final temperature T2 (°C)"],["ارتفاع الحرارة ΔT (K)","Rise ΔT (K)"],["الاستطالة ΔL (مم)","Expansion ΔL (mm)"],["إجراءات","Actions"]],"6":[["العينة","Sample"],["القطعة","Piece"],["الكتلة m (جم)","Mass m (g)"],["الحجم V (مل)","Volume V (mL)"],["كثافة القطعة ρ (جم/سم³)","Piece density ρ (g/cm3)"],["إجراءات","Actions"]],"7":[["السائل","Liquid"],["نصف القطر r (مم)","Radius r (mm)"],["الارتفاع h (مم)","Height h (mm)"],["1/r (mm⁻¹)","1/r (mm⁻¹)"],["إجراءات","Actions"]],"8":[["نصف القطر r (مم)","Radius r (mm)"],["r² (mm²)","r² (mm²)"],["المسافة L (م)","Distance L (m)"],["الزمن t (ث)","Time t (s)"],["السرعة v (م/ث)","Velocity v (m/s)"],["لزوجة الصف η (Pa·s)","Row viscosity η (Pa·s)"],["إجراءات","Actions"]],"9":[["السائل","Liquid"],["العمق h (م)","Depth h (m)"],["فرق الارتفاع Δh (مم)","Height difference Δh (mm)"],["الضغط P (Pa)","Pressure P (Pa)"],["إجراءات","Actions"]],"10":[["الحجم V (مل)","Volume V (mL)"],["الضغط P (kPa)","Pressure P (kPa)"],["مقلوب الحجم 1/V (×10⁻³ مل⁻¹)","Inverse volume 1/V (×10⁻³ mL⁻¹)"],["حاصل الضرب P × V (kPa·mL)","Product P × V (kPa·mL)"],["إجراءات","Actions"]],"11":[["الجهد V (فولت)","Voltage V (V)"],["التيار I (أمبير)","Current I (A)"],["إجراءات","Actions"]],"12":[["المقاومة","Resistor"],["الجهد V (فولت)","Voltage V (V)"],["التيار I (أمبير)","Current I (A)"],["المقاومة من قراءاتك R = V/I (أوم)","Resistance from your readings R = V/I (Ω)"],["إجراءات","Actions"]],"13":[["التيار I (أمبير)","Current I (A)"],["زاوية الانحراف θ (درجة)","Deflection angle θ (degrees)"],["ظل الزاوية من زاويتك tan θ","Tangent of your angle tan θ"],["وضع مفتاح العكس","Reversing switch position"],["إجراءات","Actions"]],"14":[["اللفات N","Turns N"],["التيار I (أمبير)","Current I (A)"],["قوة الإمساك F (نيوتن)","Holding force F (N)"],["القلب","Core"],["إجراءات","Actions"]],"15":[["القطب الداخل","Entering pole"],["اللفات N","Turns N"],["السرعة النسبية","Relative speed"],["قمة الانحراف (قسم)","Peak deflection (div)"],["القابس","Plug"],["إجراءات","Actions"]],"16":[["زمن التجربة t (ث)","Experiment time t (s)"],["الجهد V (فولت)","Voltage V (V)"],["ln V","ln V"],["إجراءات","Actions"]],"17":[["المجموعة","Set"],["المقاومات المعلنة R1 · R2 · R3 (أوم)","Stated resistors R1 · R2 · R3 (Ω)"],["تياراتك I1 · I2 · I3 (أمبير)","Your currents I1 · I2 · I3 (A)"],["جهودك V1 · V2 · V3 (فولت)","Your voltages V1 · V2 · V3 (V)"],["مسار الأميتر","Ammeter path"],["إجراءات","Actions"]],"18":[["الجهد المستهدف","Target potential"],["النقاط (س، ص) بالسنتيمتر","Points (x, y) in cm"],["الحالة","Status"]],"19":[["الجهد V (فولت)","Voltage V (V)"],["التيار I (أمبير)","Current I (A)"],["القدرة من قراءاتك P = V × I (واط)","Power from your readings P = V × I (W)"],["مربع الجهد V² (فولت²)","Voltage squared V² (V²)"],["إجراءات","Actions"]],"20":[["الجهد V (فولت)","Voltage V (V)"],["التيار I (أمبير)","Current I (A)"],["اللفات","Turns"],["الزمن (ث تجريبية)","Time (exp s)"],["السرعة (لفة/ث)","Speed (rev/s)"],["اتجاه الدوران","Direction of rotation"],["إجراءات","Actions"]],"22":[["الارتفاع h (م)","Height h (m)"],["الزمن t (ث)","Time t (s)"],["مربع الزمن t² (ث²)","Time squared t² (s²)"],["إجراءات","Actions"]],"23":[["السطح","Surface"],["الكتلة m (كجم)","Mass m (kg)"],["قوة التماس N (N)","Normal force N (N)"],["الساكنة (N)","Static (N)"],["الحركية (N)","Kinetic (N)"],["إجراءات","Actions"]],"24":[["الجسم","Body"],["السائل","Liquid"],["الوزن في الهواء (N)","Weight in air (N)"],["الوزن الظاهري (N)","Apparent weight (N)"],["قوة الطفو من قراءاتك (N)","Buoyant force from your readings (N)"],["الحجم المزاح (مل)","Displaced volume (mL)"],["قوة الطفو المتوقعة ρgV (N)","Predicted buoyant force ρgV (N)"],["إجراءات","Actions"]],"25":[["تردد الشوكة f (Hz)","Fork frequency f (Hz)"],["الرنين الأول L1 (سم)","First resonance L1 (cm)"],["الرنين الثاني L2 (سم)","Second resonance L2 (cm)"],["إجراءات","Actions"]],"26":[["التردد f (هرتز)","Frequency f (Hz)"],["سعة الجهد V0 (فولت)","Voltage amplitude V0 (V)"],["سعة التيار I0 (أمبير)","Current amplitude I0 (A)"],["المعاوقة Z (أوم)","Impedance Z (Ω)"],["إجراءات","Actions"]],"27":[["التردد f (هرتز)","Frequency f (Hz)"],["جهد الاستشعار Vs (فولت)","Sense voltage Vs (V)"],["سعة التيار I0 (أمبير)","Current amplitude I0 (A)"],["إجراءات","Actions"]],"28":[["N1","N1"],["N2","N2"],["جهدك V1 (فولت)","Your V1 (V)"],["جهدك V2 (فولت)","Your V2 (V)"],["N2/N1","N2/N1"],["V2/V1","V2/V1"],["الفرق ٪","Difference %"],["إجراءات","Actions"]],"29":[["جهد المصدر Vs (فولت)","Supply Vs (V)"],["جهد الثنائي Vd (فولت)","Diode voltage Vd (V)"],["التيار I (مللي أمبير)","Current I (mA)"],["الانحياز","Bias"],["إجراءات","Actions"]],"30":[["A","A"],["B","B"],["قراءتك V (فولت)","Your reading V (V)"],["الخرج المصنّف","Classified output"],["إجراءات","Actions"]],"31":[["زاوية السقوط θ (درجة)","Angle of incidence θ (deg)"],["الشدة المنعكسة I (وحدة اختيارية)","Reflected intensity I (a.u.)"],["إجراءات","Actions"]],"32":[["رقم الهدب","Fringe number"],["موضعه على المسطرة المتنقلة (mm)","Its position on the travelling scale (mm)"],["إجراءات","Actions"]],"33":[["التردد f (×10¹⁴ هرتز)","Frequency f (×10¹⁴ Hz)"],["الطول الموجي λ والمرشح","Wavelength λ and filter"],["جهد الإيقاف Vs","Stopping voltage Vs"],["إجراءات","Actions"]],"34":[["الجهد V (فولت)","Voltage V (V)"],["تيار الملفات I (A)","Coil current I (A)"],["المجال B (mT)","Field B (mT)"],["القطر d (mm)","Diameter d (mm)"],["نصف القطر r (mm)","Radius r (mm)"],["إجراءات","Actions"]],"35":[["جهد التسريع V (فولت)","Accelerating voltage V (V)"],["تيار المجمّع I (µA)","Collector current I (µA)"],["إجراءات","Actions"]],"36":[["الزاوية θ (درجة)","Angle θ (deg)"],["زمن العدّ t (ث)","Counting time t (s)"],["العدد N","Count N"],["المعدّل (عدّ/دقيقة)","Rate (counts/min)"],["إجراءات","Actions"]],"37":[["الخط","Line"],["الزاوية θ (درجة)","Angle θ (deg)"],["طولك الموجي λ = d sin θ (nm)","Your wavelength λ = d sin θ (nm)"]],"38":[["تيار القاعدة Ib (ميكروأمبير)","Base current Ib (µA)"],["تيار المجمع Ic (مللي أمبير)","Collector current Ic (mA)"],["إجراءات","Actions"]],"39":[["المسافة d (سم)","Distance d (cm)"],["الإضاءة E (لوكس)","Illuminance E (lux)"],["المقاومة R (أوم)","Resistance R (Ω)"],["إجراءات","Actions"]],"40":[["زاوية المحلّل θ (درجة)","Analyzer angle θ (deg)"],["cos²θ","cos²θ"],["الشدة I (لوكس)","Intensity I (lux)"],["إجراءات","Actions"]],"41":[["المسافة d (سم)","Distance d (cm)"],["العدد الكلي N","Total count N"],["زمن العدّ t (ث)","Counting time t (s)"],["المعدّل الكلي (عدّ/دقيقة)","Total rate (counts/min)"],["المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)"],["المصراع","Shutter"],["إجراءات","Actions"]],"42":[["زمن منتصف الفترة t (ث)","Interval midpoint time t (s)"],["العدد الخام","Raw count"],["العدد المصحح","Corrected count"],["لوغاريتم العدد المصحح ln N","ln of corrected count, ln N"],["إجراءات","Actions"]],"43":[["النواة","Nucleus"],["عدد الكتلة A","Mass number A"],["عدد البروتونات Z","Proton number Z"],["كتلتك المقروءة M (u)","Your read mass M (u)"],["عيب الكتلة Δm (u)","Mass defect Δm (u)"],["طاقة الربط B (MeV)","Binding energy B (MeV)"],["طاقة الربط لكل نيوكليون (MeV)","Binding energy per nucleon (MeV)"],["إجراءات","Actions"]],"44":[["المصدر","Source"],["الماصّ","Absorber"],["العدد الكلي N","Total count N"],["زمن العدّ t (ث)","Counting time t (s)"],["المعدّل الكلي (عدّ/دقيقة)","Total rate (counts/min)"],["المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)"],["إجراءات","Actions"]],"45":[["الهدف","Target"],["رتبة الهدب m","Fringe order m"],["الموضع على مسطرة الشاشة (mm)","Position on the screen ruler (mm)"]],"46":[["الخط","Line"],["الرتبة","Order"],["الزاوية θ (درجة)","Angle θ (deg)"]],"47":[["المسافة","Distance"],["الحافة اليسرى (mm)","Left edge (mm)"],["الحافة اليمنى (mm)","Right edge (mm)"],["قطر البقعة (mm)","Spot diameter (mm)"]],"48":[["الحافة اليسرى (mm)","Left edge (mm)"],["الحافة اليمنى (mm)","Right edge (mm)"],["قطر المخروط (mm)","Cone diameter (mm)"]],"49":[["القياس","Measurement"],["قيمتك","Your value"],["الزمن الدوري T (ث)","Period T (s)"],["مركّبتك الأفقية Bh (µT)","Your horizontal component Bh (µT)"]],"50":[["تيار المصدر المعلن I (µA)","Stated source current I (µA)"],["الانحراف d (قسم)","Deflection d (div)"],["وضع مفتاح العكس","Reversing switch position"],["إجراءات","Actions"]],"51":[["مؤشرات الحلقة (hkl)","Ring indices (hkl)"],["h²+k²+l²","h²+k²+l²"],["زاويتك 2θ (درجة)","Your 2θ (deg)"],["زاويتك θ (درجة)","Your θ (deg)"],["تباعدك d (nm)","Your spacing d (nm)"],["ثابت شبيكتك من هذه الحلقة a (nm)","Your lattice constant from this ring a (nm)"]],"52":[["المرحلة","Stage"],["العدد الكلي N","Total count N"],["زمن العدّ t (ث)","Counting time t (s)"],["المعدّل الكلي (عدّ/دقيقة)","Total rate (counts/min)"],["المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)"]],"53":[["رقم التشغيل","Run number"],["إجمالي الفوتونات حتى الآن","Total photons so far"],["خانة القمة المركزية","Central maximum bin"],["قمة الرتبة الأولى يسارًا","First-order maximum, left"],["قمة الرتبة الأولى يمينًا","First-order maximum, right"],["خانة الحد الأدنى الأول","First minimum bin"]],"54":[["جهد التسريع V (فولت)","Accelerating voltage V (volts)"],["قطر الداخلية D1 (mm)","Inner diameter D1 (mm)"],["قطر الخارجية D2 (mm)","Outer diameter D2 (mm)"],["تباعدك من الداخلية d (nm)","Your spacing from the inner ring d (nm)"],["تباعدك من الخارجية d (nm)","Your spacing from the outer ring d (nm)"],["إجراءات","Actions"]],"55":[["زاوية التشتت θ (درجة)","Scattering angle θ (deg)"],["الطول الموجي المشتت λ' (nm)","Scattered wavelength λ' (nm)"],["الانزياح Δλ (pm)","Shift Δλ (pm)"],["1 ناقص cos θ","1 minus cos θ"],["إجراءات","Actions"]],"56":[["الحرارة T (K)","Temperature T (K)"],["المقاومة R (Ω)","Resistance R (Ω)"],["إجراءات","Actions"]],"57":[["الفجوة d (pm)","Gap d (pm)"],["التيار I (nA)","Current I (nA)"],["ln I","ln I"],["إجراءات","Actions"]],"58":[["الهدف","Target"],["الموضع على مسطرة الشاشة (cm)","Position on the screen ruler (cm)"]],"59":[["الجهد V (فولت)","Voltage V (V)"],["المجال B (T)","Field B (T)"],["الزخم على الشحنة p/q (mT·cm)","Momentum over charge p/q (mT·cm)"],["القطر (cm)","Diameter (cm)"],["نصف القطر r (cm)","Radius r (cm)"],["حاصل B في r (mT·cm)","Product B times r (mT·cm)"],["إجراءات","Actions"]],"60":[["المحطة","Station"],["العدد","Count"],["الزمن (s)","Time (s)"],["المعدل لكل 20 ثانية","Rate per 20 s"]],"61":[["R1 (Ω)","R1 (Ω)"],["R2 (Ω)","R2 (Ω)"],["R3 (Ω)","R3 (Ω)"],["النسبة R1/R2","Ratio R1/R2"],["Rx من الصف (Ω)","Rx from the row (Ω)"],["إجراءات","Actions"]],"62":[["الوجه الأول","Face 1"],["الوجه الثاني","Face 2"],["زاوية الرأس A = |الفرق| / 2","Apex angle A = |difference| / 2"]],"63":[["الشوكة f (Hz)","Fork f (Hz)"],["الكتلة","Mass"],["L (cm)","L (cm)"],["1/L (m⁻¹)","1/L (m⁻¹)"],["f × L (Hz·m)","f × L (Hz·m)"],["إجراءات","Actions"]],"64":[["f (Hz)","f (Hz)"],["المدى (mm)","Span (mm)"],["الفترات N","Intervals N"],["λ/2 (cm)","λ/2 (cm)"],["λ (cm)","λ (cm)"],["v = fλ (m/s)","v = fλ (m/s)"],["إجراءات","Actions"]],"65":[["m (kg)","m (kg)"],["زمن السقوط t (s)","Fall time t (s)"],["زمن التباطؤ (s)","Rundown time (s)"],["n1","n1"],["n2","n2"],["ω (rad/s)","ω (rad/s)"],["I (kg·m²)","I (kg·m²)"],["إجراءات","Actions"]],"66":[["h (cm)","h (cm)"],["زمن 10 ذبذبات (s)","Time of 10 osc. (s)"],["T (s)","T (s)"],["T²h (s²·m)","T²h (s²·m)"],["h² (m²)","h² (m²)"],["إجراءات","Actions"]],"67":[["الكتلة m (kg)","Mass m (kg)"],["الحمل W (N)","Load W (N)"],["قراءة المقياس R (mm)","Gauge reading R (mm)"],["الهبوط δ (mm)","Depression δ (mm)"],["إجراءات","Actions"]],"68":[["الكتلة m (kg)","Mass m (kg)"],["الحمل W (N)","Load W (N)"],["قراءة المقياس R (mm)","Gauge reading R (mm)"],["الهبوط δ (mm)","Depression δ (mm)"],["إجراءات","Actions"]],"69":[["التشكيلة","Configuration"],["عزم القصور المضاف ΔI (kg·m²)","Added inertia ΔI (kg·m²)"],["زمن 10 ذبذبات (s)","Time of 10 osc. (s)"],["T (s)","T (s)"],["T² (s²)","T² (s²)"],["إجراءات","Actions"]],"70":[["الكتلة m (g)","Mass m (g)"],["القوة F (N)","Force F (N)"],["موضع المؤشر (mm)","Pointer position (mm)"],["الاستطالة x (mm)","Extension x (mm)"],["إجراءات","Actions"]],"71":[["الدرجة","Setting"],["حرارة القرص (°C)","Disc temp (°C)"],["الحرارة (K)","Temp (K)"],["قراءة العمود (mV)","Thermopile (mV)"],["الصافي (mV)","Net (mV)"],["فرق القوى الرابعة (10⁹ K⁴)","Fourth-power diff (10⁹ K⁴)"],["إجراءات","Actions"]],"72":[["الحصة","Portion"],["الميزان (g)","Balance (g)"],["جليد الحصة (g)","Portion ice (g)"],["الجليد التراكمي (g)","Cumulative ice (g)"],["حرارة الاتزان (°C)","Equilibrium temp (°C)"],["حرارة مفقودة (J)","Heat lost (J)"],["رفع ماء الذوبان (J)","Melt-water warming (J)"],["حرارة الانصهار (J)","Melting heat (J)"],["L للحصة (kJ/kg)","Portion L (kJ/kg)"],["إجراءات","Actions"]],"73":[["الصف","Row"],["زمن التسخين (s)","Heating time (s)"],["الحرارة (°C)","Temperature (°C)"],["الارتفاع ΔT (°C)","Rise ΔT (°C)"],["إجراءات","Actions"]],"74":[["الصف","Row"],["زمن التبريد (s)","Cooling time (s)"],["حرارة النحاس (°C)","Brass temperature (°C)"],["الزيادة على الغرفة (°C)","Excess over room (°C)"],["إجراءات","Actions"]],"75":[["الصف","Row"],["الزمن (s)","Time (s)"],["حرارة الشمع (°C)","Wax temperature (°C)"],["إجراءات","Actions"]],"76":[["التشغيل","Run"],["التيار I (A)","Current I (A)"],["الزمن t (s)","Time t (s)"],["الكتلة قبل m1 (g)","Mass before m1 (g)"],["الكتلة بعد m2 (g)","Mass after m2 (g)"],["المترسبة m (mg)","Deposited m (mg)"],["الشحنة Q (C)","Charge Q (C)"],["Z (mg/C)","Z (mg/C)"],["الحالة","Status"],["إجراءات","Actions"]],"77":[["القياس","Run"],["التركيز c (mol/L)","Concentration c (mol/L)"],["المقاومة R (Ω)","Resistance R (Ω)"],["الحرارة T (°C)","Temperature T (°C)"],["κ عند 25 °C (mS/cm)","κ at 25 °C (mS/cm)"],["Λm (S·cm²/mol)","Λm (S·cm²/mol)"],["√c","√c"],["الحالة","Status"],["إجراءات","Actions"]],"78":[["القياس","Run"],["التيار I (A)","Current I (A)"],["الجهد الطرفي V (V)","Terminal voltage V (V)"],["حالة الشحن بعد القياس","State of charge after the run"],["الحالة","Status"],["إجراءات","Actions"]],"79":[["القياس","Run"],["المجهولة","Unknown"],["المدى","Range"],["قراءة التدريج S (Ω)","Scale reading S (Ω)"],["المقاومة المحسوبة S في المدى (Ω)","Computed resistance S times range (Ω)"],["الحالة","Status"],["إجراءات","Actions"]],"80":[["القياس","Run"],["قراءتك للأميتر I (A)","Your ammeter reading I (A)"],["الحركة","Movement"],["قفزتك θ (تدريج)","Your throw θ (div)"],["كثافة الفيض المحسوبة B (mT)","Computed flux density B (mT)"],["الحالة","Status"],["إجراءات","Actions"]],"81":[["القياس","Run"],["الموضع x (cm)","Position x (cm)"],["قراءتك للأميتر I (A)","Your ammeter reading I (A)"],["قراءتك لعداد المسبار B (mT)","Your probe meter reading B (mT)"],["كثافة الفيض لكل أمبير B/I (mT/A)","Flux density per ampere B/I (mT/A)"],["الحالة","Status"],["إجراءات","Actions"]],"82":[["القياس","Run"],["الموضع x (cm)","Position x (cm)"],["قراءتك للأميتر I (A)","Your ammeter reading I (A)"],["قراءتك لعداد المسبار B (mT)","Your probe meter reading B (mT)"],["كثافة الفيض لكل أمبير B/I (mT/A)","Flux density per ampere B/I (mT/A)"],["الحالة","Status"],["إجراءات","Actions"]],"83":[["القياس","Run"],["العنصر","Element"],["بعد الجسم u (cm)","Object distance u (cm)"],["بعد الصورة v (cm)","Image distance v (cm)"],["مقلوب بعد الجسم 1/u (cm⁻¹)","Reciprocal object distance 1/u (cm⁻¹)"],["مقلوب بعد الصورة 1/v (cm⁻¹)","Reciprocal image distance 1/v (cm⁻¹)"],["الحالة","Status"],["إجراءات","Actions"]],"84":[["القياس","Run"],["المرحلة","Stage"],["بعد الجسم u (cm)","Object distance u (cm)"],["بعد الصورة v (cm)","Image distance v (cm)"],["مقلوب بعد الجسم 1/u (cm⁻¹)","Reciprocal object distance 1/u (cm⁻¹)"],["مقلوب بعد الصورة 1/v (cm⁻¹)","Reciprocal image distance 1/v (cm⁻¹)"],["الحالة","Status"],["إجراءات","Actions"]],"85":[["القياس","Run"],["موضع العدسة المقعرة (cm)","Concave lens position (cm)"],["المسافة a إلى I1 (cm)","Distance a to I1 (cm)"],["موضع الشاشة (cm)","Screen position (cm)"],["المسافة b إلى I2 (cm)","Distance b to I2 (cm)"],["مقلوب a: 1/a (cm⁻¹)","Reciprocal of a: 1/a (cm⁻¹)"],["مقلوب b: 1/b (cm⁻¹)","Reciprocal of b: 1/b (cm⁻¹)"],["الحالة","Status"],["إجراءات","Actions"]],"86":[["القياس","Run"],["عمق الصب (cm)","Poured depth (cm)"],["قراءة السطح S (cm)","Surface reading S (cm)"],["قراءة الصورة I (cm)","Image reading I (cm)"],["العمق الحقيقي d (cm)","Real depth d (cm)"],["العمق الظاهري d′ (cm)","Apparent depth d′ (cm)"],["n للقياس: d/d′","n of the run: d/d′"],["الحالة","Status"],["إجراءات","Actions"]],"87":[["القياس","Run"],["التركيز c (g/mL)","Concentration c (g/mL)"],["قراءة المحلّل A (درجة)","Analyser reading A (deg)"],["زاوية الصفر (درجة)","Zero angle (deg)"],["الدوران α (درجة)","Rotation α (deg)"],["[α] للقياس: α/(l·c)","[α] of the run: α/(l·c)"],["الحالة","Status"],["إجراءات","Actions"]],"88":[["القياس","Run"],["عرض الشق a (mm)","Slit width a (mm)"],["المسافة L (m)","Distance L (m)"],["العرض W (mm)","Width W (mm)"],["λ للقياس: W·a/(2L) (nm)","[lambda] of the run: W a/(2L) (nm)"],["الحالة","Status"],["إجراءات","Actions"]],"89":[["الموضع","Position"],["الموضع y (cm)","Position y (cm)"],["الرتبة m","Order m"],["الحالة","Status"],["إجراءات","Actions"]],"90":[["القراءة","Run"],["الكتلة M (g)","Mass M (g)"],["الشد T (N)","Tension T (N)"],["الحلقات n","Loops n"],["الطول L (cm)","Length L (cm)"],["السرعة v (m/s)","Speed v (m/s)"],["مربع السرعة v²","Speed squared v²"],["الحالة","Status"],["إجراءات","Actions"]],"91":[["القراءة","Reading"],["الزمن t (s)","Time t (s)"],["الحرارة T (°C)","Temperature T (°C)"],["إجراءات","Actions"]]};
function wsHeadsFor(session){
  if(session.def&&session.def.columns&&session.def.columns.length){
    const hs=session.def.columns.map(c=>LANG==="en"?c.en:c.ar);
    if(hs.length&&!String(hs[hs.length-1]).trim())hs[hs.length-1]=T("إجراءات","Actions");
    return hs;
  }
  const h=WS_HEADS[session.exp.n];
  if(h&&h.length)return h.map(p=>LANG==="en"?p[1]:p[0]);
  return [T("القراءة","Reading")];
}
function wsSkeletonTable(session){
  const heads=wsHeadsFor(session);
  const th=heads.map(x=>"<th>"+x+"</th>").join("");
  return '<table class="tt ws-skel"><thead><tr>'+th+'</tr></thead><tbody><tr><td colspan="'+heads.length+'" class="ws-empty">'
    +T("لا توجد قراءات مسجّلة بعد: سجّل أول قراءة من زر التسجيل داخل مساحة العمل وستظهر هنا في الجدول.","No readings recorded yet: record your first reading with the record button inside the workspace and it will appear here in the table.")
    +"</td></tr></tbody></table>";
}
function wsRowCount(session){
  if(session.stations)return session.stations.reduce((a,st)=>a+st.targets.filter(t=>t.reading!=null).length,0);
  if(session.rows)return session.rows.length;
  /* bench family (33–91): the rows live on the bench state, not on
     the session — count them there so the badge moves with every
     recording in every family */
  const b=session.bench;
  if(b){
    if(b.rows&&b.rows.length)return b.rows.length;
    if(b.runs&&b.runs.length)return b.runs.length;
  }
  return 0;
}
/* Count the rows the bench's own table actually shows (its tbody),
   skipping the empty-state placeholder row. This is the ground
   truth the badge mirrors, whatever store a bench keeps. */
function wsDomRowCount(stage,ws){
  let n=0;
  stage.querySelectorAll('[id$="Data"],[id$="PaneT"],[id$="TblPanel"],#labTableWrap,#stTableWrap').forEach(c=>{
    if(ws.contains(c))return;
    c.querySelectorAll("table.tt").forEach(tb=>{
      if(ws.contains(tb))return;
      tb.querySelectorAll("tbody tr").forEach(tr=>{
        const td=tr.querySelector("td");
        if(td&&(td.classList.contains("ws-empty")||td.colSpan>1))return;
        n++;
      });
    });
  });
  return n;
}
/* Fit the whole workspace into the visible screen height under the
   page header: the target is that the entire .ws-box — the bench
   root, which by construction of applyWorkspace holds the scene,
   every control panel and the record row of all three bench
   families (the table/graph sections below it stay outside by
   design) — sits inside the viewport height at desktop sizes
   (1920x1000 and 1366x768 alike). The fit re-measures after the
   bench has fully painted and on every stage/content change (the
   observers and timers in applyWorkspace call wsFit again), and
   it works in stages: an undersized scene is first GROWN to fill
   its panel width (capped at ~1.3x, and never past the free
   height); an overflowing workspace is first SQUEEZED (padding
   and gaps compressed, two steps) and only then zoomed down.
   The zoom step MEASURES THE RENDERED BOX (getBoundingClientRect)
   after each factor and corrects the factor until the rendered
   bottom is inside the viewport: a single-shot estimate from the
   unzoomed offsetHeight cannot converge, because width-driven
   instrument drawings grow in local height as the zoom drops
   (their local width is the column width divided by the zoom),
   and a fixed zoom floor left the taller benches of the section
   family (33–91) permanently below the fold. Every workspace SVG
   now carries a height cap (see wsStyles), so the rendered height
   responds to the zoom and the iteration settles in a few steps. */
let _wsFitRaf=0;
/* The bench drawings inside a workspace: scene containers and
   scene duos (never the table panel, never the record cluster,
   never a duo that holds reading inputs). The scene-first fit
   zooms THESE elements alone, so the controls rail keeps its
   natural size while the drawings give up the height. */
function wsScenes(ws){
  const out=[];
  ws.querySelectorAll(".lab-scene,[id$=\"Scene\"],.lab-duo").forEach(el=>{
    if(el.closest(".ws-panel")||el.closest(".ws-recgroup"))return;
    if(el.classList.contains("lab-duo")&&(!el.querySelector("svg,canvas")||el.querySelector(".lab-read-input")))return;
    out.push(el);
  });
  /* instrument mounts: a direct workspace child that holds a
     drawing and no control of its own (a kit voltmeter mounted
     under the scene, Exp 54's #edVM, is the measured case) is a
     drawing for fit purposes too — it gives up height with the
     scenes, never with the rail */
  Array.prototype.forEach.call(ws.children,el=>{
    if(out.indexOf(el)>=0)return;
    if(el.classList.contains("ws-bar")||el.classList.contains("ws-scrim")||el.classList.contains("ws-panel")
      ||el.classList.contains("lab-top")||el.classList.contains("ws-recgroup"))return;
    if(!el.querySelector("svg,canvas"))return;
    if(el.querySelector("input,button,select,textarea,label"))return;
    out.push(el);
  });
  return out.filter(el=>!out.some(o=>o!==el&&o.contains(el)));
}
function wsFitUpscale(ws,avail){
  const up=ws.querySelector("svg.ws-up");
  if(up){up.style.width="";up.style.maxWidth="";up.style.marginInline="";up.classList.remove("ws-up");}
  const h=ws.offsetHeight;
  if(h>=avail)return;
  const sc=ws.querySelector(".lab-scene,[id$=\"Scene\"]");
  if(!sc)return;
  const svg=sc.querySelector("svg");
  if(!svg)return;
  const colW=sc.clientWidth,r=svg.getBoundingClientRect();
  if(!colW||!r.width||r.width>=colW*0.995)return;
  let s=Math.min(1.3,colW/r.width);
  if(r.height>0)s=Math.min(s,1+(avail-h)/r.height);
  if(s>1.02){
    svg.classList.add("ws-up");
    svg.style.width=(r.width*s).toFixed(0)+"px";
    svg.style.maxWidth="none";
    svg.style.marginInline="auto";
  }
}
function wsHugScenes(ws){
  /* a height-capped scene drawing keeps its column width under
     width:100%, so the browser letterboxes it: the drawing sits
     small in the middle of a wide beige box (the Exp 27 look the
     brief called out). Hug the box to the drawing instead: set
     the svg's width from its own viewBox ratio at its capped
     height, centred — the bordered scene wraps its drawing. */
  const z=ws.offsetWidth?ws.getBoundingClientRect().width/ws.offsetWidth:1;
  const hugTargets=[];
  ws.querySelectorAll(".lab-scene svg,[id$=\"Scene\"] svg").forEach(svg=>hugTargets.push(svg));
  /* instrument mounts too (Exp 54's rail voltmeter): a direct
     workspace child holding a drawing and no control of its own */
  Array.prototype.forEach.call(ws.children,el=>{
    if(el.classList.contains("ws-bar")||el.classList.contains("ws-scrim")||el.classList.contains("ws-panel")
      ||el.classList.contains("lab-top")||el.classList.contains("ws-recgroup"))return;
    if(el.querySelector("input,button,select,textarea,label"))return;
    const svg=el.querySelector("svg");
    if(svg&&hugTargets.indexOf(svg)<0)hugTargets.push(svg);
  });
  hugTargets.forEach(svg=>{
    if(svg.classList.contains("ws-up"))return;
    const vb=svg.viewBox&&svg.viewBox.baseVal;
    if(!vb||!vb.width||!vb.height)return;
    const r=svg.getBoundingClientRect();
    if(!r.width||!r.height)return;
    const ratio=vb.width/vb.height;
    if(r.width>r.height*ratio*1.02){
      svg.style.width=((r.height/z)*ratio).toFixed(0)+"px";
      svg.style.marginInline="auto";
      svg.classList.add("ws-hug");
    }
  });
}
function wsFitNow(ws){
  if(!document.body.contains(ws))return;
  ws.style.zoom="";
  wsScenes(ws).forEach(s=>{s.style.zoom="";});
  ws.querySelectorAll("svg.ws-hug").forEach(s=>{s.style.width="";s.style.marginInline="";s.classList.remove("ws-hug");});
  ws.classList.remove("ws-squeeze1","ws-squeeze2","ws-squeeze3","ws-sc1","ws-sc2","ws-sc3");
  let r=ws.getBoundingClientRect();
  const avail=window.innerHeight-r.top-12;
  if(avail<200)return;
  if(r.height<=avail){wsFitUpscale(ws,avail);return;}
  ws.classList.add("ws-squeeze1");
  r=ws.getBoundingClientRect();
  if(r.height>avail){ws.classList.add("ws-squeeze2");r=ws.getBoundingClientRect();}
  if(r.height>avail){ws.classList.add("ws-squeeze3");r=ws.getBoundingClientRect();}
  if(r.height<=avail)return;
  /* scene-first fit: before any whole-box zoom, shrink the bench
     DRAWINGS alone in two steps (tighter SVG height caps, see
     finalPolishStyles). The controls rail — its labels, inputs and
     record button — keeps its natural, readable size; the zoom
     below remains only as the last resort for the tallest benches,
     and because the drawings already gave up their height it now
     settles far closer to 1 than it used to. */
  /* cap stages only where they can help: if the first cap stage
     does not shrink the box, the controls rail — not the scenes —
     is the tall side (Exp 90's wide scene over a tall rail is the
     measured case), and capping would only miniaturise the
     drawings on the way to the same zoom. The stage is peeled
     back off and the zoom below works on the honest layout. */
  const hBeforeCaps=r.height;
  ws.classList.add("ws-sc1");
  r=ws.getBoundingClientRect();
  if(r.height>=hBeforeCaps){ws.classList.remove("ws-sc1");r=ws.getBoundingClientRect();}
  else{
    if(r.height>avail){ws.classList.add("ws-sc2");r=ws.getBoundingClientRect();}
    if(r.height>avail){ws.classList.add("ws-sc3");r=ws.getBoundingClientRect();}
  }
  if(r.height<=avail)return;
  /* last resort only: the whole-box zoom below. A per-scene zoom
     stage was tried and removed: inside the workspace grid it
     collapsed the scene drawings far past the factor it applied
     (the measured Exp 27 scenes ended ~0.26 of natural under a
     nominal 0.3), so the drawings give up height through the
     caps above and nowhere else. */
  let z=Math.min(.98,avail/r.height),zFit=0,zNo=1;
  for(let i=0;i<10;i++){
    ws.style.zoom=z.toFixed(3);
    const rr=ws.getBoundingClientRect();
    if(rr.height<=avail){zFit=z;break;}
    zNo=z;
    let nz=z*(avail/rr.height);
    if(!(nz<z*.999))nz=z*.9;
    z=Math.max(.25,nz*.998);
  }
  /* the rendered height answers the zoom in steps (a wrapped row
     of chips or a label line vanishes all at once), so the first
     fitting factor can undershoot the screen by a wide margin:
     bisect back up between the smallest fitting factor and the
     largest overflowing one, and keep the largest that still
     fits — the bench ends no smaller than the screen forces */
  if(zFit>0){
    let lo=zFit,hi=zNo;
    for(let i=0;i<6;i++){
      const mid=(lo+hi)/2;
      if(mid-lo<.008)break;
      ws.style.zoom=mid.toFixed(3);
      const rr=ws.getBoundingClientRect();
      if(rr.height<=avail)lo=mid;else hi=mid;
    }
    ws.style.zoom=lo.toFixed(3);
  }
}
function wsFit(ws){
  if(!ws)return;
  if(_wsFitRaf)cancelAnimationFrame(_wsFitRaf);
  _wsFitRaf=requestAnimationFrame(()=>{_wsFitRaf=0;wsFitNow(ws);wsHugScenes(ws);});
}
function wsSyncTable(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const ws=stage.querySelector(".ws-box");if(!ws)return;
  const body=ws.querySelector(".ws-panel-body");if(!body)return;
  const cnt=ws.querySelector(".ws-count");
  if(cnt)cnt.textContent=AR(Math.max(wsRowCount(session),wsDomRowCount(stage,ws)));
  wsFit(ws);
  const originals=[];
  stage.querySelectorAll('[id$="Data"],[id$="PaneT"],[id$="TblPanel"],#labTableWrap,#stTableWrap').forEach(c=>{
    if(ws.contains(c))return;
    c.querySelectorAll("table.tt").forEach(tb=>{
      if(ws.contains(tb))return;
      tb.classList.add("ws-src");
      const prev=tb.previousElementSibling;
      if(prev&&prev.tagName==="H3")prev.classList.add("ws-src");
      originals.push(tb);
    });
  });
  if(!originals.length){body.innerHTML=wsSkeletonTable(session);return;}
  body.innerHTML=originals.map(tb=>tb.outerHTML).join("");
  /* the delete/actions column never renders with an empty header:
     a cloned table whose last header cell is blank gets its visible
     «إجراءات» title here, in the panel the learner actually reads */
  body.querySelectorAll("table.tt").forEach(ct=>{
    const ths=ct.querySelectorAll("thead th");
    const last=ths[ths.length-1];
    if(last&&!last.textContent.trim())last.textContent=T("إجراءات","Actions");
  });
  const clones=body.querySelectorAll("table.tt");
  clones.forEach((ct,ti)=>{
    const orig=originals[ti];if(!orig)return;
    const ob=orig.querySelectorAll("button"),cb=ct.querySelectorAll("button");
    cb.forEach((b,bi)=>{b.onclick=()=>{if(ob[bi])ob[bi].click();};});
    const os=orig.querySelectorAll("select"),cs=ct.querySelectorAll("select");
    cs.forEach((s,si)=>{s.onchange=()=>{if(os[si]){os[si].value=s.value;os[si].dispatchEvent(new Event("change",{bubbles:true}));}};});
  });
}
function applyWorkspace(session){
  if(window._wsObs){try{window._wsObs.disconnect();}catch(e){}window._wsObs=null;}
  if(!window.matchMedia||!window.matchMedia("(min-width:1024px)").matches)return;
  const stage=document.getElementById("expStage");if(!stage)return;
  const keepOut=c=>{
    if(!c.classList)return false;
    if(c.classList.contains("lab-top")||c.classList.contains("feedback")||c.classList.contains("b15-tabs")||c.classList.contains("b15-aim"))return true;
    const id=c.id||"";
    return /Data$/.test(id)||/PaneT$/.test(id)||/PaneG$/.test(id)||/Finish$/.test(id)||/TblPanel$/.test(id)
      ||id==="labTableCard"||id==="labGraphCard"||id==="stTableCard";
  };
  const ws=document.createElement("div");ws.className="ws-box";
  const bar=document.createElement("div");bar.className="ws-bar";
  bar.innerHTML='<button type="button" class="btn sm ws-tablebtn" id="wsTableBtn">'
    +T("الجدول","Readings table")+' <span class="ws-count">٠</span></button>';
  const scrim=document.createElement("div");scrim.className="ws-scrim";
  const panel=document.createElement("div");panel.className="ws-panel";
  panel.innerHTML='<div class="ws-panel-head"><b>'+T("جدول القراءات","Readings table")
    +'</b><button type="button" class="ws-close" aria-label="'+T("إغلاق الجدول","Close the table")+'">✕</button></div><div class="ws-panel-body"></div>';
  const kids=Array.prototype.slice.call(stage.children);
  let anchor=null;
  kids.forEach(c=>{if(!anchor&&!keepOut(c))anchor=c;});
  if(anchor)stage.insertBefore(ws,anchor);else stage.appendChild(ws);
  kids.forEach(c=>{if(!keepOut(c))ws.appendChild(c);});
  ws.insertBefore(bar,ws.firstChild);
  ws.appendChild(scrim);
  ws.appendChild(panel);
  /* stack the bench's drawings in ONE scene-column container.
     As separate grid items each scene reserved a six-row span, so
     a second scene could only start after the first scene's SPAN
     (not its height) had passed: two-scene benches (Exp 27 is the
     measured case) stacked span over span, overflowed the screen
     and fell into a whole-box zoom that shrank the rail's inputs
     and buttons. In one container the drawings stack by their
     real heights, and the box ends as tall as the taller of the
     scene stack and the controls rail. */
  const isMount=c=>c.classList
    &&!c.classList.contains("ws-bar")&&!c.classList.contains("ws-scrim")&&!c.classList.contains("ws-panel")
    &&!c.classList.contains("lab-top")&&!c.classList.contains("ws-recgroup")
    &&!!c.querySelector("svg,canvas")
    &&!c.querySelector("input,button,select,textarea,label");
  const sceneKids=Array.prototype.filter.call(ws.children,c=>
    (c.classList&&(c.classList.contains("lab-scene")||c.classList.contains("lab-duo")||/Scene$/.test(c.id||""))
    &&!c.querySelector(".lab-read-input")) /* a duo holding the
       reading inputs is a record block, not a drawing: it stays
       in the rail, where the record cluster groups it with the
       record button */
    ||isMount(c)); /* an instrument mount (Exp 54's rail voltmeter
       is the measured case) is a drawing: in the rail its meter
       face alone was ~500px tall and forced a whole-box zoom;
       in the scene column it sits with the apparatus */
  if(sceneKids.length>1){
    const swrap=document.createElement("div");swrap.className="ws-scenes";
    /* two plain scenes (Exp 27's generator + oscilloscope is the
       measured case) sit side by side: stacked, each was capped
       to ~240px tall and its gauge labels fell under the size
       floor; side by side each takes half the column at its
       natural ratio and the labels clear it. A scene + meter
       pair (Exp 54) rows the same way. */
    const nonScene=sceneKids.filter(c=>!c.classList.contains("lab-scene"));
    if(sceneKids.every(c=>c.classList.contains("lab-scene"))
      ||(sceneKids.length===2&&nonScene.length===1&&!nonScene[0].classList.contains("lab-duo")))
      swrap.classList.add("ws-scenes-row");
    ws.insertBefore(swrap,sceneKids[0]);
    sceneKids.forEach(c=>swrap.appendChild(c));
  }
  stage.classList.add("ws-on");
  /* Pane-family benches (33–91): their graph/extraction pane sits
     below the workspace with no heading of its own — give the
     section its visible heading, like the other families have. */
  stage.querySelectorAll('[id$="PaneG"]').forEach(pg=>{
    const prev=pg.previousElementSibling;
    if(prev&&prev.classList&&prev.classList.contains("ws-graph-head"))return;
    const h=document.createElement("h3");h.className="ws-graph-head";
    h.textContent=T("الرسم والاستخراج","Graph and extraction");
    pg.parentNode.insertBefore(h,pg);
  });
  /* refit the workspace to the screen height on resize and as the
     bench repaints its controls */
  if(window._wsFitResize)window.removeEventListener("resize",window._wsFitResize);
  window._wsFitResize=()=>wsFit(ws);
  window.addEventListener("resize",window._wsFitResize);
  let fitT=0;
  const fitObs=new MutationObserver(()=>{clearTimeout(fitT);fitT=setTimeout(()=>wsFit(ws),200);});
  fitObs.observe(ws,{childList:true,subtree:true});
  /* re-measure once the bench has fully painted (scenes repaint in
     stages: instruments, KaTeX, fonts), and again whenever the
     stage outside the workspace changes the bench's content */
  wsFit(ws);
  [120,400,900,1500].forEach(ms=>setTimeout(()=>wsFit(ws),ms));
  if(document.fonts&&document.fonts.ready){try{document.fonts.ready.then(()=>wsFit(ws));}catch(e){}}
  const stageFitObs=new MutationObserver(()=>{clearTimeout(fitT);fitT=setTimeout(()=>wsFit(ws),250);});
  Array.prototype.forEach.call(stage.children,c=>{if(!ws.contains(c))stageFitObs.observe(c,{childList:true,subtree:true});});
  const toggle=open=>{panel.classList.toggle("open",open);scrim.classList.toggle("open",open);};
  bar.querySelector("#wsTableBtn").onclick=()=>toggle(!panel.classList.contains("open"));
  panel.querySelector(".ws-close").onclick=()=>toggle(false);
  scrim.onclick=()=>toggle(false);
  /* Long explanatory control labels are trimmed to the control's own
     name inside the workspace; the full wording stays on the
     instructions screen. Only the parenthetical tail is cut. */
  ws.querySelectorAll("label.fldlbl").forEach(lb=>{
    if((lb.textContent||"").length<70)return;
    Array.prototype.forEach.call(lb.childNodes,n=>{
      if(n.nodeType===3){
        const i=n.textContent.search(/[(（]/);
        if(i>8)n.textContent=n.textContent.slice(0,i).replace(/\s+$/,"");
      }
    });
  });
  /* One record cluster, one size: tag the bench's record button and
     its +/− step buttons so the workspace styles can hold every bench
     to the same record-button size and step-button size (see
     finalPolishStyles). Classes only — no handler, id or bench state
     is touched. */
  try{
    ws.querySelectorAll("button").forEach(b=>{
      if(b.id==="wsTableBtn"||b.classList.contains("ws-close"))return;
      const t=(b.textContent||"").trim();
      if(b.classList.contains("btn")&&/تسجيل|Record/i.test(t))b.classList.add("ws-recbtn");
      if(b.classList.contains("btn")&&(t==="+"||t==="−"||t==="-"))b.classList.add("ws-stepbtn");
    });
    /* Benches whose reading inputs live in a .lab-duo (the duo goes
       to the wide scene column while the record button sits in the
       rail, hundreds of pixels apart — Exp 54 is the measured case):
       move the inputs and the record button into ONE cluster in the
       rail, adjacent. Only a duo that holds reading inputs and no
       drawing qualifies, so scene duos are never regrouped. */
    const duo=ws.querySelector(".lab-duo"),rec=ws.querySelector(".ws-recbtn");
    if(duo&&rec&&duo.querySelector(".lab-read-input")&&!duo.querySelector("svg,canvas")){
      const grp=document.createElement("div");grp.className="ws-recgroup";
      duo.parentNode.insertBefore(grp,duo);
      grp.appendChild(duo);grp.appendChild(rec);
    }
    /* two record outcomes side by side (Exp 33's stopping-voltage
       row and its no-radiation row): stacked, the pair costs the
       rail two full button rows; paired in one row they read as
       the two outcomes they are and give the height back */
    const kids2=Array.prototype.slice.call(ws.children);
    for(let i=0;i<kids2.length;i++){
      if(!kids2[i].classList||!kids2[i].classList.contains("ws-recbtn"))continue;
      const run=[kids2[i]];
      while(i+1<kids2.length&&kids2[i+1].classList&&kids2[i+1].classList.contains("ws-recbtn")){run.push(kids2[i+1]);i++;}
      if(run.length>1){
        const row=document.createElement("div");row.className="ws-recrow";
        run[0].parentNode.insertBefore(row,run[0]);
        run.forEach(b=>row.appendChild(b));
      }
    }
  }catch(e){}
  const sources=[];
  Array.prototype.forEach.call(stage.children,c=>{if(keepOut(c)&&!ws.contains(c))sources.push(c);});
  const obs=new MutationObserver(()=>{wsSyncTable(session);});
  sources.forEach(c=>obs.observe(c,{childList:true,subtree:true}));
  window._wsObs=obs;
  wsSyncTable(session);
}
