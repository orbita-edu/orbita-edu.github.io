
"use strict";
/* ================================================================
   Shared table/graph presentation + per-session reading
   scatter (Mohamed, 2026-12-11). All twenty-three optics
   benches share the standard: the original fourteen (31, 32,
   40, 45-48, 62, 83-88) were retrofitted to the proving
   ground of 92-100, their graph specifications below let the
   drawer draw beautiful empty axes from the first moment, and
   their instrument readings carry a small seeded scatter at
   instrument granularity so no two students record identical
   stamped readings, while every extraction still lands inside
   the bench tolerance. The seed is drawn once per lab session
   (an exam attempt is a new session, so it gets its own seed),
   and each reading's scatter is a deterministic hash of the
   seed and the reading's identity: one student's readings are
   self-consistent, the next student's differ slightly. True
   constants, gates and extraction mathematics are untouched.
   ================================================================ */
(function(){
window.__orbSeed=window.__orbSeed||1;
/* Grading rubric (Mohamed, 2026-12-12), one consistent scale
   for every experiment, calibrated to instrument granularity
   and reading scatter so a careful student reliably earns
   full marks: deviation from the true value <=1.5% full
   marks, then progressive loss, far away loses heavily.
   Shown in the result breakdown and used in exam mode. */
window.orbGrade=function(errPct){
  var e=Math.abs(+errPct||0);
  if(e<=1.5)return 100;
  if(e<=2.5)return 95;
  if(e<=3.5)return 90;
  if(e<=5)return 80;
  if(e<=7.5)return 65;
  if(e<=10)return 50;
  if(e<=15)return 35;
  if(e<=25)return 20;
  return 10;
};
window.orbGradeText=function(errPct){
  var e=Math.abs(+errPct||0);
  return "Deviation "+e.toFixed(2)+"% · Marks "+window.orbGrade(e)+"/100"+
    " (full marks within 1.5%, then 95/90/80/65/50/35/20 as deviation grows)";
};
window.orbScatter=function(key,amp){
  var h1=2166136261,h2=424243,h3=window.__orbSeed|0;
  var s=String(key);
  for(var i=0;i<s.length;i++){h1^=s.charCodeAt(i);h1=Math.imul(h1,16777619);
    h2^=s.charCodeAt(i)+i;h2=Math.imul(h2,1597334677);}
  h1^=h3;h1=Math.imul(h1,16777619);h2^=h3*31;h2=Math.imul(h2,1597334677);
  var u1=((h1>>>0)%10000)/10000,u2=((h2>>>0)%10000)/10000;
  return ((u1+u2)/2*2-1)*amp;
};
try{
  if(typeof startBenchLab==="function"){
    var prevStartScatter=startBenchLab;
    startBenchLab=function(exp){
      var r=prevStartScatter.apply(this,arguments);
      try{
        var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
        if(s&&!s.__orbSeed){
          s.__orbSeed=(Date.now()^Math.floor(Math.random()*1e9))|0;
          window.__orbSeed=s.__orbSeed;
        }
      }catch(e){}
      return r;
    };
  }
}catch(e){}
/* Empty-axes specifications for all twenty-three optics benches:
   the same titles, units and ranges the benches themselves
   plot with, so the axes standing empty are the axes the
   points will land on. */
var GRAPH_SPEC={
 /* Mechanics retrofit (2026-12-12): Exp 21, 22, 23, 65, 66, 70
    empty axes and slope units, same ranges the benches plot. */
 21:{prefix:"pd",xAr:"الطول L (m)",xEn:"Length L (m)",yAr:"مربع الزمن الدوري T² (s²)",yEn:"Period squared T² (s²)",xMax:2,yMax:8.5,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"s²/m"},
 22:{prefix:"ff",xAr:"مربع الزمن t² (s²)",xEn:"Time squared t² (s²)",yAr:"الارتفاع h (m)",yEn:"Height h (m)",xMax:0.45,yMax:2.2,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"m/s²"},
 23:{prefix:"fric",xAr:"قوة التماس العمودية N (N)",xEn:"Normal force N (N)",yAr:"قوة الاحتكاك f (N)",yEn:"Friction force f (N)",xMax:12,yMax:8,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:""},
 65:{prefix:"fwG",xAr:"عامل الاستجابة 1 + n1/n2",xEn:"Response factor 1 + n1/n2",yAr:"كمية القيادة (kg·m²)",yEn:"Driving quantity (kg·m²)",xMax:2,yMax:0.24,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(2);},slopeUnit:"kg·m²"},
 66:{prefix:"cp2G",xAr:"h² (m²)",xEn:"h² (m²)",yAr:"T²h (s²·m)",yEn:"T²h (s²·m)",xMax:0.25,yMax:1.2,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(2);},slopeUnit:"s²"},
 70:[{prefix:"hk2Gs1",xAr:"القوة F (N)",xEn:"Force F (N)",yAr:"الاستطالة x (mm)",yEn:"Extension x (mm)",xMax:5,yMax:230,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mm/N"},
     {prefix:"hk2Gs2",xAr:"القوة F (N)",xEn:"Force F (N)",yAr:"الاستطالة x (mm)",yEn:"Extension x (mm)",xMax:5,yMax:100,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mm/N"},
     {prefix:"hk2Gser",xAr:"القوة F (N)",xEn:"Force F (N)",yAr:"الاستطالة x (mm)",yEn:"Extension x (mm)",xMax:5,yMax:250,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mm/N"}],
 92:{xAr:"عدد الهدب المعدودة N",xEn:"Fringes counted N",yAr:"إزاحة المرآة d (µm)",yEn:"Mirror travel d (µm)",xMax:320,yMax:85,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"µm/fringe"},
 93:{xAr:"رتبة الحلقة p من المركز",xEn:"Ring index p from the centre",yAr:"1 − cos θ",yEn:"1 − cos θ",xMax:8.5,yMax:0.034,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(3);},slopeUnit:"per ring"},
 94:{xAr:"مربع زاوية اللوح θ² (rad²)",xEn:"Square of the plate angle, theta squared (rad squared)",yAr:"إزاحة الهدب N",yEn:"Fringe shift N",xMax:0.05,yMax:30,xFmt:function(v){return v.toFixed(3);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"fringes/rad²"},
 95:{xAr:"رتبة الحلقة المظلمة m من المركز",xEn:"Dark ring order m from the centre",yAr:"D² (mm²)",yEn:"D² (mm²)",xMax:26,yMax:75,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mm²/order"},
 96:{xAr:"البعد البؤري للعدسة f (mm)",xEn:"Lens focal length f (mm)",yAr:"D (mm)",yEn:"D (mm)",xMax:725,yMax:2.8,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"mm/mm"},
 97:{xAr:"المسافة من الشق إلى الشاشة L (mm)",xEn:"Slit-to-screen distance L (mm)",yAr:"β (mm)",yEn:"β (mm)",xMax:1150,yMax:1.8,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"mm/mm"},
 98:{xAr:"المسافة من المصدر إلى الشاشة L (mm)",xEn:"Source-to-screen distance L (mm)",yAr:"β (mm)",yEn:"β (mm)",xMax:1150,yMax:0.9,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"mm/mm"},
 99:{xAr:"زاوية السقوط θ (°)",xEn:"Incidence angle theta (degrees)",yAr:"I (div)",yEn:"I (div)",xMin:40,xMax:75,yMax:100,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"div/degree"},
 100:{xAr:"الطول الموجي λ (nm)",xEn:"Wavelength lambda (nm)",yAr:"sin θ",yEn:"sin theta",xMin:380,xMax:700,yMax:0.42,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(2);},slopeUnit:"1/nm"},
 /* The original fourteen optics benches, retrofitted to the
    same standard (2026-12-11): the titles, units and ranges
    are the benches' own plot calls, prefix naming the bench
    graph so a two-graph bench stands both axes empty. */
 31:{prefix:"filmIA",xAr:"زاوية السقوط θ (درجة)",xEn:"Angle of incidence θ (deg)",yAr:"الشدة المنعكسة I (وحدة اختيارية)",yEn:"Reflected intensity I (a.u.)",xMin:5,xMax:70,yMax:105,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 32:{prefix:"wedge2PX",xAr:"رقم الهدب",xEn:"Fringe number",yAr:"الموضع (mm)",yEn:"Position (mm)",xMax:16,yMax:16,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"mm/fringe"},
 40:{prefix:"pl40G",xAr:"cos²θ",xEn:"cos²θ",yAr:"الشدة I (لوكس)",yEn:"Intensity I (lux)",xMax:1,yMax:1400,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"lux"},
 45:{prefix:"slit2G",xAr:"بعد الشاشة D (m)",xEn:"Screen distance D (m)",yAr:"عرض الهدبة x (mm)",yEn:"Fringe width x (mm)",xMax:1.5,yMax:3,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"mm/m"},
 46:{prefix:"spG",xAr:"رتبة الحيود m",xEn:"Diffraction order m",yAr:"جا θ",yEn:"sin θ",xMax:2.5,yMax:1,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(2);},slopeUnit:"per order"},
 47:[{prefix:"lzG",xAr:"مسافة الشاشة L (m)",xEn:"Screen distance L (m)",yAr:"قطر البقعة D (mm)",yEn:"Spot diameter D (mm)",xMax:4,yMax:80,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mm/m"},
     {prefix:"lzV",xAr:"انتقال المرآة Δx (mm)",xEn:"Mirror travel Δx (mm)",yAr:"رؤية الأهداب V (٪)",yEn:"Fringe visibility V (%)",xMax:6.5,yMax:110,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"%/mm"}],
 48:[{prefix:"fibNA",xAr:"مسافة الشاشة L (mm)",xEn:"Screen distance L (mm)",yAr:"قطر المخروط D (mm)",yEn:"Cone diameter D (mm)",xMax:110,yMax:90,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mm/mm"},
     {prefix:"fibLog",xAr:"طول الليف L (m)",xEn:"Fibre length L (m)",yAr:"log10 P (بالملي واط)",yEn:"log10 P (P in mW)",xMax:40,yMin:-1,yMax:1.5,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"/m"}],
 62:{prefix:"prG",xAr:"زاوية السقوط i (درجة)",xEn:"Incidence angle i (deg)",yAr:"زاوية الانحراف δ (درجة)",yEn:"Deviation δ (deg)",xMin:44,xMax:68,yMin:30,yMax:72,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 83:{prefix:"foG",xAr:"مقلوب بعد الجسم 1/u (cm⁻¹)",xEn:"Reciprocal object distance 1/u (cm⁻¹)",yAr:"مقلوب بعد الصورة 1/v (cm⁻¹)",yEn:"Reciprocal image distance 1/v (cm⁻¹)",xMax:0.12,yMax:0.12,xFmt:function(v){return v.toFixed(3);},yFmt:function(v){return v.toFixed(3);},slopeUnit:""},
 84:{prefix:"cmG",xAr:"مقلوب بعد الجسم 1/u (cm⁻¹)",xEn:"Reciprocal object distance 1/u (cm⁻¹)",yAr:"مقلوب بعد الصورة 1/v (cm⁻¹)",yEn:"Reciprocal image distance 1/v (cm⁻¹)",xMax:0.2,yMax:0.2,xFmt:function(v){return v.toFixed(3);},yFmt:function(v){return v.toFixed(3);},slopeUnit:""},
 85:{prefix:"cvG",xAr:"مقلوب بعد الجسم التقديري 1/a (cm⁻¹)",xEn:"Reciprocal virtual object distance 1/a (cm⁻¹)",yAr:"مقلوب بعد الصورة 1/b (cm⁻¹)",yEn:"Reciprocal image distance 1/b (cm⁻¹)",xMax:0.2,yMax:0.15,xFmt:function(v){return v.toFixed(3);},yFmt:function(v){return v.toFixed(3);},slopeUnit:""},
 86:{prefix:"riG",xAr:"العمق الظاهري d′ (cm)",xEn:"Apparent depth d′ (cm)",yAr:"العمق الحقيقي d (cm)",yEn:"Real depth d (cm)",xMax:7.5,yMax:10,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(2);},slopeUnit:""},
 87:{prefix:"pl87G",xAr:"التركيز c (g/mL)",xEn:"Concentration c (g/mL)",yAr:"الدوران α (درجة)",yEn:"Rotation α (deg)",xMax:0.35,yMax:45,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"deg/(g/mL)"},
 88:{prefix:"sldG",xAr:"المسافة L (m)",xEn:"Distance L (m)",yAr:"عرض النطاق المركزي W (mm)",yEn:"Central maximum width W (mm)",xMin:1.4,xMax:2.1,yMax:70,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"mm/m"},
 /* Heat Batch 1 (2026-12-11): Exp 2, 3, 4, 5 and 10 to the
    same standard; titles, units and ranges are the benches'
    own plot calls. */
 2:[{prefix:"cl2C",xAr:"زمن التجربة t (ث)",xEn:"Experiment time t (s)",yAr:"T − Ta (°C)",yEn:"T − Ta (°C)",xMax:1000,yMax:70,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
    {prefix:"cl2G",xAr:"زمن التجربة t (ث)",xEn:"Experiment time t (s)",yAr:"ln(T − Ta)",yEn:"ln(T − Ta)",xMax:1000,yMin:2.4,yMax:4.3,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"/s"}],
 3:{prefix:"cal2G",xAr:"الطاقة Q (جول)",xEn:"Energy Q (J)",yAr:"ارتفاع الحرارة ΔT (K)",yEn:"Temperature rise ΔT (K)",xMax:4800,yMax:60,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"K/J"},
 4:{prefix:"sea3G",xAr:"فرق حرارة القضيب T1 − T2 (K)",xEn:"Bar temperature difference T1 − T2 (K)",yAr:"Q (W)",yEn:"Q (W)",xMax:60,yMax:70,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"W/K"},
 5:{prefix:"rod3G",xAr:"ارتفاع الحرارة ΔT (K)",xEn:"Temperature rise ΔT (K)",yAr:"الاستطالة ΔL (mm)",yEn:"Expansion ΔL (mm)",xMax:90,yMax:2.2,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"mm/K"},
 10:{prefix:"boy3G",xAr:"مقلوب الحجم 1000/V (1/L)",xEn:"1000/V (1/L)",yAr:"الضغط P (kPa)",yEn:"Pressure P (kPa)",xMax:26,yMax:160,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"kPa·L"},
 /* Heat Batch 2 (2026-12-11): Exp 71, 72, 73, 74, 75 and
    91 to the same standard; titles, units and ranges are
    the benches' own plot calls. */
 71:{prefix:"sb3G",xAr:"(T⁴ − T0⁴)/10⁸ (K⁴)",xEn:"(T⁴ − T0⁴)/10⁸ (K⁴)",yAr:"الإشارة الصافية (mV)",yEn:"Net signal (mV)",xMax:1700,yMax:80,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mV/10⁸K⁴"},
 72:{prefix:"lh3G",xAr:"كتلة الجليد التراكمية mi (g)",xEn:"Cumulative ice mass mi (g)",yAr:"حرارة الذوبان Qm (J)",yEn:"Melting heat Qm (J)",xMax:140,yMax:48000,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"J/g"},
 73:{prefix:"jl3G",xAr:"زمن التسخين t (s)",xEn:"Heating time t (s)",yAr:"ارتفاع الحرارة ΔT (K)",yEn:"Temperature rise ΔT (K)",xMax:620,yMax:36,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"K/s"},
 74:{prefix:"ld3G",xAr:"زمن التبريد t (s)",xEn:"Cooling time t (s)",yAr:"حرارة النحاس T (°C)",yEn:"Brass temperature T (°C)",xMax:620,yMin:20,yMax:90,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"K/s"},
 75:[{prefix:"mp3H",xAr:"زمن التسخين t (s)",xEn:"Heating time t (s)",yAr:"حرارة الشمع T (°C)",yEn:"Wax temperature T (°C)",xMax:720,yMin:20,yMax:80,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"°C/s"},
     {prefix:"mp3C",xAr:"زمن التبريد t (s)",xEn:"Cooling time t (s)",yAr:"حرارة الشمع T (°C)",yEn:"Wax temperature T (°C)",xMax:720,yMin:20,yMax:80,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"°C/s"}],
 91:[{prefix:"cnd3G",xAr:"مقلوب مربع المسافة 1/d² (1/m²)",xEn:"Inverse square distance 1/d² (1/m²)",yAr:"القدرة الممتصة Pd (W)",yEn:"Absorbed power Pd (W)",xMax:650,yMax:1.6,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(2);},slopeUnit:"W·m²"},
     {prefix:"cnd3T",xAr:"زمن الجولة t (s)",xEn:"Run time t (s)",yAr:"حرارة القرص T (°C)",yEn:"Disc temperature T (°C)",xMax:160,yMin:23.5,yMax:32,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"K/s"}],
 /* Magnetism Batch 1 (2026-12-11): Exp 13, 14, 15, 20 and
    28 to the same standard; titles, units and ranges are the
    benches' own plot calls. */
 13:{prefix:"wf3G",xAr:"التيار I (A)",xEn:"Current I (A)",yAr:"tan θ",yEn:"tan θ",xMax:3.5,yMax:3,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"/A"},
 14:{prefix:"em3G",xAr:"الأمبير-لفات NI",xEn:"Ampere-turns NI",yAr:"المجال B (mT)",yEn:"Field B (mT)",xMax:560,yMax:240,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mT/NI"},
 15:{prefix:"in3G",xAr:"Nv (turn·m/s)",xEn:"Nv (turn·m/s)",yAr:"القمة |ε| (mV)",yEn:"Peak |ε| (mV)",xMax:540,yMax:380,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mV/(turn·m/s)"},
 20:{prefix:"mt3G",xAr:"الجهد V (V)",xEn:"Voltage V (V)",yAr:"السرعة n (rpm)",yEn:"Speed n (rpm)",xMax:13,yMax:10000,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"rpm/V"},
 28:{prefix:"tr3G",xAr:"جهد الابتدائي Vp (V)",xEn:"Primary Vp (V)",yAr:"جهد الثانوي Vs (V)",yEn:"Secondary Vs (V)",xMax:13,yMax:26,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 /* Magnetism Batch 2 (2026-12-11): Exp 49, 80, 81 and 82,
    completing the magnetism specialty; titles, units and
    ranges are the benches' own plot calls. */
 49:[{prefix:"ef3D",xAr:"cos φ",xEn:"cos φ",yAr:"cot δ′",yEn:"cot δ′",xMax:1.1,yMax:1.25,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:""},
     {prefix:"ef3T",xAr:"العدد N",xEn:"Count N",yAr:"الزمن t (s)",yEn:"Time t (s)",xMax:26,yMax:110,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"s"}],
 80:{prefix:"sc3G",xAr:"التيار I (A)",xEn:"Current I (A)",yAr:"كثافة الفيض B (mT)",yEn:"Flux density B (mT)",xMax:3.5,yMax:4.5,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"mT/A"},
 81:{prefix:"sm3G",xAr:"العامل المحوري f(x)",xEn:"Axial factor f(x)",yAr:"B/I (mT/A)",yEn:"B/I (mT/A)",xMax:1.1,yMax:1.7,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"mT/A"},
 82:{prefix:"ca3G",xAr:"x² (cm²)",xEn:"x² (cm²)",yAr:"(b₀/b)⅔",yEn:"(b0/b)⅔",xMax:260,yMax:12,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"/cm²"},
 36:{prefix:"n36G",xAr:"ln sin(θ/2)",xEn:"ln sin(theta/2)",yAr:"ln N (N بالمعدل في الدقيقة)",yEn:"ln N (N in counts/min)",xMin:-1.9,xMax:-0.55,yMin:4,yMax:10.5,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:""},
 41:{prefix:"n41G",xAr:"1/d² (cm⁻²)",xEn:"1/d squared (per cm squared)",yAr:"المعدل R (/min)",yEn:"Rate R (/min)",xMin:0,xMax:0.011,yMin:0,yMax:5200,xFmt:function(v){return v.toFixed(3);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"/min·cm²"},
 42:{prefix:"n42G",xAr:"الزمن t (s)",xEn:"Time t (s)",yAr:"ln العد الصافي في 20 ثانية",yEn:"ln net count in 20 s",xMin:0,xMax:290,yMin:6,yMax:10.5,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"/s"},
 43:{prefix:"n43G",xAr:"العدد الكتلي A",xEn:"Mass number A",yAr:"B/A (MeV لكل نوية)",yEn:"B/A (MeV per nucleon)",xMin:0,xMax:250,yMin:0,yMax:9.5,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"MeV/nucleon"},
 44:{prefix:"n44G",xAr:"سمك الرصاص x (mm)",xEn:"Lead thickness x (mm)",yAr:"ln المعدل الصافي (/min)",yEn:"ln net rate (/min)",xMin:0,xMax:21,yMin:5.5,yMax:9.2,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"/mm"},
 52:{prefix:"n52G",xAr:"عمر القياسية (سنة)",xEn:"Standard age (yr)",yAr:"ln المعدل الصافي (/min)",yEn:"ln net rate (/min)",xMin:0,xMax:21000,yMin:4.5,yMax:8.2,xFmt:function(v){return (v/1000)+"k";},yFmt:function(v){return v.toFixed(0);},slopeUnit:"/yr"},
 59:{prefix:"n59G",xAr:"1/B (mT⁻¹)",xEn:"1/B (per mT)",yAr:"نصف القطر r (cm)",yEn:"Radius r (cm)",xMin:0,xMax:2.2,yMin:0,yMax:8,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"cm·mT"},
 25:{p:"w25G",xAr:"مقلوب التردد 1/f (ms)",xEn:"Reciprocal frequency 1/f (ms)",yAr:"الطول الموجي λ (m)",yEn:"Wavelength λ (m)",xMin:0,xMax:0.0042,yMin:0,yMax:1.45,xFmt:function(v){return (v*1000).toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"m/s"},
 63:{p:"w63G",xAr:"الشد T (N)",xEn:"Tension T (N)",yAr:"مربع السرعة (2fL)² ((m/s)²)",yEn:"Squared speed (2fL)² ((m/s)²)",xMin:0,xMax:52,yMin:0,yMax:175000,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return (v/1000).toFixed(0)+"k";},slopeUnit:"m/kg"},
 64:{p:"w64G",xAr:"مقلوب التردد 1/f (ms)",xEn:"Reciprocal frequency 1/f (ms)",yAr:"الطول الموجي λ (m)",yEn:"Wavelength λ (m)",xMin:0,xMax:0.0018,yMin:0,yMax:0.62,xFmt:function(v){return (v*1000).toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"m/s"},
 89:{p:"w89G",xAr:"الرتبة m",xEn:"Order m",yAr:"الموضع y (cm)",yEn:"Position y (cm)",xMin:-4,xMax:4,yMin:-90,yMax:90,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"cm"},
 90:{p:"w90G",xAr:"الشد T (N)",xEn:"Tension T (N)",yAr:"مربع السرعة v² ((m/s)²)",yEn:"Squared speed v² ((m/s)²)",xMin:0,xMax:2.1,yMin:0,yMax:5200,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"m/kg"},

 /* Electronics and measure (2026-12-12): Exp 1, 29, 30, 38 and
    39 to the same standard; titles, units and ranges are the
    benches' own plot calls. */
 1:{prefix:"e1G",xAr:"رقم الهدف",xEn:"Object number",yAr:"قراءتك",yEn:"Your reading",xMin:0,xMax:4,yMin:0,yMax:150,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:""},
 29:{prefix:"e29G",xAr:"جهد الدايود Vd (V)",xEn:"Diode voltage Vd (V)",yAr:"التيار I (mA)",yEn:"Current I (mA)",xMin:0,xMax:1.6,yMin:0,yMax:42,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mA/V"},
 30:{prefix:"e30G",xAr:"جهد الدخل Vin(A) (V)",xEn:"Input voltage Vin(A) (V)",yAr:"جهد الخرج Vout (V)",yEn:"Output voltage Vout (V)",xMin:0,xMax:5.5,yMin:0,yMax:5.5,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"V/V"},
 38:{prefix:"e38G",xAr:"تيار القاعدة Ib (µA)",xEn:"Base current Ib (uA)",yAr:"تيار المجمع Ic (mA)",yEn:"Collector current Ic (mA)",xMin:0,xMax:210,yMin:0,yMax:50,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mA/µA"},
 39:{prefix:"e39G",xAr:"log E (E باللوكس)",xEn:"log E (E in lux)",yAr:"log R (R بالأوم)",yEn:"log R (R in ohm)",xMin:1.4,xMax:3.4,yMin:2,yMax:3.9,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:""}, /* Fluids and matter (2026-12-12): Exp 6, 7, 8, 9, 24, 67, 68
    and 69 graph axes, standing from empty. */
 6:{p:"f6G",xAr:"الحجم V (cm³)",xEn:"Volume V (cm³)",yAr:"الكتلة m (g)",yEn:"Mass m (g)",xMin:0,xMax:80,yMin:0,yMax:700,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"g/cm³"},
 7:{p:"f7G",xAr:"مقلوب نصف القطر 1/r (mm⁻¹)",xEn:"Reciprocal radius 1/r (mm⁻¹)",yAr:"الارتفاع h (mm)",yEn:"Height h (mm)",xMin:0,xMax:4.5,yMin:0,yMax:65,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mm²"},
 8:{p:"f8G",xAr:"مربع نصف القطر r² (mm²)",xEn:"Radius squared r² (mm²)",yAr:"السرعة الحدية v (mm/s)",yEn:"Terminal speed v (mm/s)",xMin:0,xMax:2.5,yMin:0,yMax:120,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"1/(mm·s)"},
 9:{p:"f9G",xAr:"العمق h (m)",xEn:"Depth h (m)",yAr:"الضغط P (kPa)",yEn:"Pressure P (kPa)",xMin:0,xMax:0.65,yMin:0,yMax:7.5,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"kPa/m"},
 24:{p:"f24G",xAr:"الحجم المغمور V (cm³)",xEn:"Immersed volume V (cm³)",yAr:"قوة الدفع Fb (N)",yEn:"Upthrust Fb (N)",xMin:0,xMax:330,yMin:0,yMax:3.8,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"N/cm³"},
 67:{p:"m67G",xAr:"الحمل W (N)",xEn:"Load W (N)",yAr:"الانحراف δ (mm)",yEn:"Deflection δ (mm)",xMin:0,xMax:32,yMin:0,yMax:12,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mm/N"},
 68:{p:"m68G",xAr:"الحمل W (N)",xEn:"Load W (N)",yAr:"الانحراف δ (mm)",yEn:"Deflection δ (mm)",xMin:0,xMax:13,yMin:0,yMax:30,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mm/N"},
 69:{p:"m69G",xAr:"عزم القصور المضاف ΔI (10⁻³ kg·m²)",xEn:"Added moment of inertia ΔI (10⁻³ kg·m²)",yAr:"مربع الزمن الدوري T² (s²)",yEn:"Period squared T² (s²)",xMin:0,xMax:4.4,yMin:0,yMax:56,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"s²/(10⁻³ kg·m²)"},
 /* Electricity retrofit (2026-12-12): Exp 11, 12, 16, 17, 18,
    19, 26, 27, 50, 61, 76, 77, 78 and 79 graph axes standing
    from empty, English workspace labels in both modes. */
 11:{prefix:"e11G",xAr:"Current I (A)",xEn:"Current I (A)",yAr:"Voltage V (V)",yEn:"Voltage V (V)",xMin:0,xMax:0.9,yMin:0,yMax:15,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"Ω"},
 12:{prefix:"e12G",xAr:"Current I (A)",xEn:"Current I (A)",yAr:"Voltage V (V)",yEn:"Voltage V (V)",xMin:0,xMax:0.7,yMin:0,yMax:15,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"Ω"},
 16:{prefix:"e16G",xAr:"Time t (s)",xEn:"Time t (s)",yAr:"ln V",yEn:"ln V",xMin:0,xMax:60,yMin:-4,yMax:2.7,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(2);},slopeUnit:"1/s"},
 17:{prefix:"e17G",xAr:"Supply E1 (V)",xEn:"Supply E1 (V)",yAr:"Main-branch current I1 (A)",yEn:"Main-branch current I1 (A)",xMin:0,xMax:15,yMin:0,yMax:0.6,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(2);},slopeUnit:"A/V"},
 18:{prefix:"e18G",xAr:"Position x (cm)",xEn:"Position x (cm)",yAr:"Potential V (V)",yEn:"Potential V (V)",xMin:0,xMax:11,yMin:0,yMax:13,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"V/cm"},
 19:{prefix:"e19G",xAr:"log10 V (V in volts)",xEn:"log10 V (V in volts)",yAr:"log10 I (I in amperes)",yEn:"log10 I (I in amperes)",xMin:-0.5,xMax:1.2,yMin:-1.5,yMax:0,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:""},
 26:{prefix:"e26G",xAr:"Frequency squared f² (10⁴ Hz²)",xEn:"Frequency squared f² (10⁴ Hz²)",yAr:"Impedance squared Z² (Ω²)",yEn:"Impedance squared Z² (Ω²)",xMin:0,xMax:85,yMin:0,yMax:240000,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"Ω²/(10⁴ Hz²)"},
 27:{prefix:"e27G",xAr:"Frequency f (Hz)",xEn:"Frequency f (Hz)",yAr:"Current I (mA)",yEn:"Current I (mA)",xMin:400,xMax:2000,yMin:0,yMax:160,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:""},
 50:{prefix:"e50G",xAr:"Deflection (div)",xEn:"Deflection (div)",yAr:"Current I (µA)",yEn:"Current I (µA)",xMin:0,xMax:50,yMin:0,yMax:65,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"µA/div"},
 61:{prefix:"e61G",xAr:"Arm ratio R2/R1",xEn:"Arm ratio R2/R1",yAr:"Decade resistance R3 (Ω)",yEn:"Decade resistance R3 (Ω)",xMin:0,xMax:5.5,yMin:0,yMax:1700,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"Ω"},
 76:{prefix:"e76G",xAr:"Charge Q (C)",xEn:"Charge Q (C)",yAr:"Mass gain Δm (mg)",yEn:"Mass gain Δm (mg)",xMin:0,xMax:850,yMin:0,yMax:300,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mg/C"},
 77:{prefix:"e77G",xAr:"sqrt(c) (sqrt(mol/L))",xEn:"sqrt(c) (sqrt(mol/L))",yAr:"Lambda (S·cm²/mol)",yEn:"Lambda (S·cm²/mol)",xMin:0,xMax:0.36,yMin:110,yMax:160,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"S·cm²/mol"},
 78:{prefix:"e78G",xAr:"Load current I (A)",xEn:"Load current I (A)",yAr:"Terminal voltage V (V)",yEn:"Terminal voltage V (V)",xMin:0,xMax:5.5,yMin:1.6,yMax:2.3,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(2);},slopeUnit:"V/A"},
 79:{prefix:"e79G",xAr:"Nominal value (Ω)",xEn:"Nominal value (Ω)",yAr:"Measured value (Ω)",yEn:"Measured value (Ω)",xMin:0,xMax:2400,yMin:0,yMax:2400,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:""},
 /* Modern physics retrofit (2026-12-12): Exp 33, 34, 35, 37,
    51, 53, 54, 55, 56, 57, 58 and 60 graph axes standing from
    empty, English workspace labels in both modes. */
 33:{prefix:"m33G",xAr:"Frequency f (10^14 Hz)",xEn:"Frequency f (10^14 Hz)",yAr:"Stopping voltage Vs (V)",yEn:"Stopping voltage Vs (V)",xMin:4.5,xMax:9.2,yMin:0,yMax:2.0,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"V/(10^14 Hz)"},
 34:{prefix:"m34G",xAr:"Voltage V (V)",xEn:"Voltage V (V)",yAr:"Radius squared r² (mm²)",yEn:"Radius squared r² (mm²)",xMin:0,xMax:320,yMin:0,yMax:4200,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mm²/V"},
 35:{prefix:"m35G",xAr:"Voltage V (V)",xEn:"Voltage V (V)",yAr:"Collector current I (uA)",yEn:"Collector current I (uA)",xMin:0,xMax:15,yMin:0,yMax:15,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"V per peak"},
 37:{prefix:"m37G",xAr:"Balmer factor (1/4 - 1/n²)",xEn:"Balmer factor (1/4 - 1/n²)",yAr:"1/lambda (cm^-1)",yEn:"1/lambda (cm^-1)",xMin:0,xMax:0.24,yMin:0,yMax:26000,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return (v/1000).toFixed(0)+"k";},slopeUnit:"cm^-1"},
 51:{prefix:"m51G",xAr:"N = h² + k² + l²",xEn:"N = h² + k² + l²",yAr:"sin²(theta)",yEn:"sin²(theta)",xMin:0,xMax:17,yMin:0,yMax:0.85,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(2);},slopeUnit:"per unit N"},
 53:{prefix:"m53G",xAr:"Order m",xEn:"Order m",yAr:"Peak position (mm)",yEn:"Peak position (mm)",xMin:-3.5,xMax:3.5,yMin:38,yMax:62,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mm per order"},
 54:{prefix:"m54G",xAr:"1/V (1/kV)",xEn:"1/V (1/kV)",yAr:"Diameter squared D² (mm²)",yEn:"Diameter squared D² (mm²)",xMin:0,xMax:0.55,yMin:0,yMax:1400,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"mm² kV"},
 55:{prefix:"m55G",xAr:"1 - cos(theta)",xEn:"1 - cos(theta)",yAr:"Wavelength shift (pm)",yEn:"Wavelength shift (pm)",xMin:0,xMax:2.1,yMin:0,yMax:5.2,xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);},slopeUnit:"pm"},
 56:{prefix:"m56G",xAr:"Temperature T (K)",xEn:"Temperature T (K)",yAr:"Resistance R (ohm)",yEn:"Resistance R (ohm)",xMin:0,xMax:130,yMin:0,yMax:14,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"ohm/K"},
 57:{prefix:"m57G",xAr:"Gap z (pm)",xEn:"Gap z (pm)",yAr:"ln I (I in nA)",yEn:"ln I (I in nA)",xMin:440,xMax:710,yMin:-4,yMax:5.5,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"per pm"},
 58:{prefix:"m58G",xAr:"q² (10^14 /m²)",xEn:"q² (10^14 /m²)",yAr:"Decay rate (1/s)",yEn:"Decay rate (1/s)",xMin:0,xMax:10,yMin:0,yMax:5200,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);},slopeUnit:"/s per 10^14 /m²"},
 60:{prefix:"m60G",xAr:"Relative angle a - b (deg)",xEn:"Relative angle a - b (deg)",yAr:"Correlation E",yEn:"Correlation E",xMin:-75,xMax:30,yMin:-1,yMax:1,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);},slopeUnit:""},
};
function curN(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp)?s.exp.n:null;}catch(e){return null;}
}
function isEn(){return typeof LANG!=="undefined"&&LANG==="en";}
var RAMBLE=/لكل زوج|مجموعات قياس|حالة بوابات|Extraction gate|تقدّم |progress:|بواب|The honesty gate|Extraction gates|لا (قياسات|صفوف|أهداب|زوايا|أقطار|رؤى)|No (rows|runs|fringes|angles|diameters|visibilities|minimum deviation|fringe rows|lens rows|height readings)|الاستخراج يفتح|يفتح الاستخراج|يفتح استخراج|extraction opens|extraction unlocks|opens after|unlocks when|كل نقطة|Every point|يرسم منحنى|curve draws|القراءات الحالية لا|do not give a usable/;
var TABLE_SPEC={
 /* Mechanics retrofit (2026-12-12): academic headers standing
    from empty for Exp 21, 22, 23, 65, 66, 70. */
 21:{ar:["الطول L (m)","زمن 10 ذبذبات t (s)","الزمن الدوري T (s)","مربع الزمن T² (s²)",""],en:["Length L (m)","Time for 10 oscillations t (s)","Period T (s)","Period squared T² (s²)",""]},
 22:{ar:["الارتفاع h (m)","الزمن t (s)","مربع الزمن t² (s²)",""],en:["Height h (m)","Time t (s)","Time squared t² (s²)",""]},
 23:{ar:["السطح","الكتلة m (kg)","قوة التماس N (N)","الاحتكاك الساكن fs (N)","الاحتكاك الحركي fk (N)",""],en:["Surface","Mass m (kg)","Normal force N (N)","Static friction fs (N)","Kinetic friction fk (N)",""]},
 65:{ar:["الكتلة m (kg)","زمن السقوط t (s)","زمن التباطؤ (s)","n2 (rev)","I للصف (kg·m²)",""],en:["Mass m (kg)","Fall time t (s)","Rundown time (s)","n2 (rev)","I of the row (kg·m²)",""]},
 66:{ar:["h (cm)","زمن 10 ذبذبات t (s)","الزمن الدوري T (s)","h² (m²)","T²h (s²·m)",""],en:["h (cm)","Time for 10 oscillations t (s)","Period T (s)","h² (m²)","T²h (s²·m)",""]},
 70:{ar:["الكتلة m (g)","القوة F (N)","موضع المؤشر (mm)","الاستطالة x (mm)",""],en:["Mass m (g)","Force F (N)","Pointer position (mm)","Extension x (mm)",""]},
 92:{ar:["القياس","الهدب المعدودة N","إزاحة المرآة d (µm)","λ للقياس: 2d/N (nm)","الحالة"],en:["Run","Fringes counted N","Mirror travel d (µm)","λ of the row: 2d/N (nm)","Status"]},
 93:{ar:["القياس","رتبة الحلقة p","القطر D (mm)","الزاوية θ (°)","1 − cos θ","الحالة"],en:["Run","Ring index p","Diameter D (mm)","Angle theta (degrees)","1 − cos θ","Status"]},
 94:{ar:["القياس","زاوية اللوح θ (°)","θ² (rad²)","إزاحة الهدب N","n للقياس وحده","الحالة"],en:["Run","Plate angle theta (degrees)","theta squared (rad squared)","Fringe shift N","n of the row alone","Status"]},
 95:{ar:["القياس","رتبة الحلقة m","القراءة اليسرى (mm)","القراءة اليمنى (mm)","القطر D (mm)","D² (mm²)","الحالة"],en:["Run","Ring order m","Left reading (mm)","Right reading (mm)","Diameter D (mm)","D² (mm²)","Status"]},
 96:{ar:["القياس","البعد البؤري f (mm)","العلامة اليسرى (mm)","العلامة اليمنى (mm)","قطر الحلقة D (mm)","الحالة"],en:["Run","Focal length f (mm)","Left marker (mm)","Right marker (mm)","Ring diameter D (mm)","Status"]},
 97:{ar:["القياس","المسافة L (mm)","العلامة اليسرى (mm)","العلامة اليمنى (mm)","عرض عشر هدب (mm)","عرض الهدبة β (mm)","الحالة"],en:["Run","Distance L (mm)","Left marker (mm)","Right marker (mm)","Width of ten fringes (mm)","Fringe width β (mm)","Status"]},
 98:{ar:["القياس","المسافة L (mm)","العلامة السفلية (mm)","العلامة العلوية (mm)","عرض عشرين هدبة (mm)","عرض الهدبة β (mm)","الحالة"],en:["Run","Distance L (mm)","Lower marker (mm)","Upper marker (mm)","Width of twenty fringes (mm)","Fringe width β (mm)","Status"]},
 99:{ar:["القياس","زاوية السقوط θ (°)","قراءة العداد I (div)","الحالة"],en:["Run","Incidence angle theta (degrees)","Meter reading I (div)","Status"]},
 100:{ar:["القياس","المصباح والخط","زاوية الحيود θ (°)","sin θ","الحالة"],en:["Run","Lamp and line","Diffraction angle theta (degrees)","sin θ","Status"]},
 2:{ar:["زمن التجربة t (ث)","الحرارة T (°م)","فرق الحرارة T − Ta (°م)","ln(T − Ta)",""],en:["Experiment time t (s)","Temperature T (°C)","Temperature excess T − Ta (°C)","ln(T − Ta)",""]},
 3:{ar:["المعدن","الكتلة m (كجم)","زمن التسخين t (ث)","الطاقة Q (جول)","ارتفاع الحرارة ΔT (K)",""],en:["Metal","Mass m (kg)","Heating time t (s)","Energy Q (J)","Rise ΔT (K)",""]},
 4:{ar:["القياس","محطة البخار","T1 (°C)","T2 (°C)","T1 − T2 (K)","ارتفاع حرارة الماء ΔTw (K)","الحجم V (mL)","الزمن t (s)","Q (W)","الحالة",""],en:["Run","Steam station","T1 (°C)","T2 (°C)","T1 − T2 (K)","Water rise ΔTw (K)","Volume V (mL)","Time t (s)","Q (W)","Status",""]},
 5:{ar:["القياس","الارتفاع المستهدف (K)","الحرارة النهائية T (°C)","ارتفاع الحرارة ΔT (K)","الاستطالة ΔL (mm)","الحالة",""],en:["Run","Target rise (K)","Final temperature T (°C)","Rise ΔT (K)","Expansion ΔL (mm)","Status",""]},
 10:{ar:["القياس","الحجم V (mL)","الضغط P (kPa)","مقلوب الحجم 1000/V (1/L)","حاصل الضرب P·V (kPa·mL)","الحالة",""],en:["Run","Volume V (mL)","Pressure P (kPa)","1000/V (1/L)","Product P·V (kPa·mL)","Status",""]},
 71:{ar:["القياس","الدرجة","حرارة القرص T (°C)","قراءة العمود V (mV)","الإشارة الصافية (mV)","(T⁴ − T0⁴)/10⁸ (K⁴)","الحالة",""],en:["Run","Setting","Disc temperature T (°C)","Thermopile reading V (mV)","Net signal (mV)","(T⁴ − T0⁴)/10⁸ (K⁴)","Status",""]},
 72:{ar:["الحصة","الميزان (g)","حرارة الاتزان Tf (°C)","الجليد التراكمي mi (g)","حرارة الذوبان Qm (J)","L للحصة (kJ/kg)","الحالة",""],en:["Portion","Balance (g)","Equilibrium Tf (°C)","Cumulative ice mi (g)","Melting heat Qm (J)","L of the portion (kJ/kg)","Status",""]},
 73:{ar:["الصف","الزمن t (s)","الحرارة T (°C)","الارتفاع ΔT (K)","الحالة",""],en:["Row","Time t (s)","Temperature T (°C)","Rise ΔT (K)","Status",""]},
 74:{ar:["الصف","زمن التبريد t (s)","حرارة النحاس T (°C)","الحالة",""],en:["Row","Cooling time t (s)","Brass temperature T (°C)","Status",""]},
 75:{ar:["المنحنى","الزمن t (s)","حرارة الشمع T (°C)","الحالة",""],en:["Curve","Time t (s)","Wax temperature T (°C)","Status",""]},
 91:{ar:["الجولة","المسافة d (cm)","القراءات","الميل (K/s)","القدرة الممتصة Pd (W)","الحالة",""],en:["Run","Distance d (cm)","Readings","Slope (K/s)","Absorbed power Pd (W)","Status",""]},
 31:{matchAr:"زاوية السقوط",matchEn:"Angle of incidence",ar:["زاوية السقوط θ (درجة)","الشدة المنعكسة I (وحدة اختيارية)",""],en:["Angle of incidence θ (deg)","Reflected intensity I (a.u.)",""]},
 32:{matchAr:"رقم الهدب",matchEn:"Fringe number",ar:["رقم الهدب","موضعه على المسطرة المتنقلة (mm)",""],en:["Fringe number","Its position on the travelling scale (mm)",""]},
 40:[{matchAr:"زاوية المحلّل",matchEn:"Analyzer angle",titleAr:"المرحلة 1: زوايا المحلّل وشداتها",titleEn:"Stage 1: analyzer angles and their intensities",ar:["زاوية المحلّل θ (درجة)","cos²θ","الشدة I (لوكس)",""],en:["Analyzer angle θ (deg)","cos²θ","Intensity I (lux)",""]},
     {matchAr:"اتجاه الشبكة",matchEn:"Grid orientation",titleAr:"المرحلة 2: أحكام شبكة الميكروويف",titleEn:"Stage 2: microwave grid verdicts",ar:["اتجاه الشبكة","قراءة المستقبِل (نسبية)","حكمك"],en:["Grid orientation","Receiver reading (relative)","Your verdict"]}],
 48:{matchAr:"طول الليف",matchEn:"Fibre length",titleAr:"جدول القدرة",titleEn:"Power table",ar:["طول الليف L (m)","قدرة الخروج P (mW)",""],en:["Fibre length L (m)","Output power P (mW)",""]},
 62:{matchAr:"Dm",matchEn:"Dm",titleAr:"صفوف أصغر الانحراف",titleEn:"Minimum deviation rows",ar:["الصيد","i عند القاع","Dm (درجة)","n من الصف",""],en:["Hunt","i at the bottom","Dm (deg)","n from the row",""]},
 83:{matchAr:"بعد الجسم u",matchEn:"Object distance u",ar:["القياس","بعد الجسم u (cm)","بعد الصورة v (cm)","مقلوب بعد الجسم 1/u (cm⁻¹)","مقلوب بعد الصورة 1/v (cm⁻¹)","الحالة",""],en:["Run","Object distance u (cm)","Image distance v (cm)","Reciprocal object distance 1/u (cm⁻¹)","Reciprocal image distance 1/v (cm⁻¹)","Status",""]},
 84:{matchAr:"بعد الجسم u",matchEn:"Object distance u",ar:["القياس","بعد الجسم u (cm)","بعد الصورة v (cm)","مقلوب بعد الجسم 1/u (cm⁻¹)","مقلوب بعد الصورة 1/v (cm⁻¹)","الحالة",""],en:["Run","Object distance u (cm)","Image distance v (cm)","Reciprocal object distance 1/u (cm⁻¹)","Reciprocal image distance 1/v (cm⁻¹)","Status",""]},
 85:{matchAr:"موضع العدسة",matchEn:"Lens position",ar:["القياس","موضع العدسة (cm)","بعد الجسم التقديري a (cm)","بعد الصورة b (cm)","مقلوب بعد الجسم 1/a (cm⁻¹)","مقلوب بعد الصورة 1/b (cm⁻¹)","الحالة",""],en:["Run","Lens position (cm)","Virtual object distance a (cm)","Image distance b (cm)","Reciprocal object distance 1/a (cm⁻¹)","Reciprocal image distance 1/b (cm⁻¹)","Status",""]},
 86:{matchAr:"عمق الصب",matchEn:"Poured depth",ar:["القياس","عمق الصب (cm)","قراءة السطح S (cm)","قراءة الصورة I (cm)","العمق الحقيقي d (cm)","العمق الظاهري d′ (cm)","n للقياس: d/d′","الحالة",""],en:["Run","Poured depth (cm)","Surface reading S (cm)","Image reading I (cm)","Real depth d (cm)","Apparent depth d′ (cm)","n of the run: d/d′","Status",""]},
 87:{matchAr:"التركيز c",matchEn:"Concentration c",ar:["القياس","التركيز c (g/mL)","قراءة المحلّل A (درجة)","زاوية الصفر (درجة)","الدوران α (درجة)","[α] للقياس: α/(l·c)","الحالة",""],en:["Run","Concentration c (g/mL)","Analyser reading A (deg)","Zero angle (deg)","Rotation α (deg)","[α] of the run: α/(l·c)","Status",""]},
 88:{matchAr:"المسافة L",matchEn:"Distance L",ar:["القياس","المسافة L (m)","العرض W (mm)","λ للقياس: W·a/(2L) (nm)","الحالة",""],en:["Run","Distance L (m)","Width W (mm)","λ of the run: W a/(2L) (nm)","Status",""]},
 /* Magnetism Batch 1 (2026-12-11): Exp 13, 14, 15, 20 and 28
    academic table headers, standing from empty. */
 13:{ar:["القياس","التيار I (A)","الانحراف θ (°)","tan θ","الاتجاه","الحالة",""],en:["Run","Current I (A)","Deflection θ (°)","tan θ","Direction","Status",""]},
 14:{ar:["القياس","اللفات N","التيار I (A)","NI","المجال B (mT)","الحالة",""],en:["Run","Turns N","Current I (A)","NI","Field B (mT)","Status",""]},
 15:{ar:["القياس","اللفات N","السرعة v (m/s)","Nv","القمة ε (mV)","القطب الداخل","الحالة",""],en:["Run","Turns N","Speed v (m/s)","Nv","Peak ε (mV)","Pole entering","Status",""]},
 20:{ar:["القياس","الجهد V (V)","السرعة n (rpm)","الاتجاه","الحالة",""],en:["Run","Voltage V (V)","Speed n (rpm)","Direction","Status",""]},
 28:{ar:["القياس","جهد الابتدائي Vp (V)","جهد الثانوي Vs (V)","Vs/Vp","الحالة",""],en:["Run","Primary Vp (V)","Secondary Vs (V)","Vs/Vp","Status",""]},
 /* Magnetism Batch 2 (2026-12-11): Exp 49, 80, 81 and 82
    academic table headers, standing from empty. */
 49:[{matchAr:"الميل الظاهري",matchEn:"Apparent dip",titleAr:"جدول الميل المشترك",titleEn:"Shared dip table",ar:["القياس","φ (°)","الميل الظاهري δ′ (°)","cos φ","cot δ′","الحالة",""],en:["Run","φ (°)","Apparent dip δ′ (°)","cos φ","cot δ′","Status",""]},
     {matchAr:"العدد N",matchEn:"Count N",titleAr:"جدول التوقيت",titleEn:"Timing table",ar:["القياس","العدد N","الزمن t (s)","t/N (s)","الحالة",""],en:["Run","Count N","Time t (s)","t/N (s)","Status",""]}],
 80:{ar:["القياس","التيار I (A)","الحركة","القفزة θ (div)","B (mT)","الحالة",""],en:["Run","Current I (A)","Movement","Throw θ (div)","B (mT)","Status",""]},
 81:{ar:["القياس","x (cm)","التيار I (A)","B (mT)","f(x)","B/I (mT/A)","الحالة",""],en:["Run","x (cm)","Current I (A)","B (mT)","f(x)","B/I (mT/A)","Status",""]},
 82:{ar:["القياس","x (cm)","التيار I (A)","B (mT)","B/I (mT/A)","الحالة",""],en:["Run","x (cm)","Current I (A)","B (mT)","B/I (mT/A)","Status",""]},
 36:{ar:["القياس","الزاوية θ (°)","العدّ في 120 ثانية","المعدل N (/min)","ln sin(θ/2)","ln N","الحالة",""],en:["Run","Angle theta (degrees)","Count in 120 s","Rate N (/min)","ln sin(theta/2)","ln N","Status",""]},
 41:{ar:["القياس","النوع","المسافة d (cm)","1/d² (cm⁻²)","العدّ في 240 ثانية","المعدل R (/min)","الحالة",""],en:["Run","Kind","Distance d (cm)","1/d squared (per cm squared)","Count in 240 s","Rate R (/min)","Status",""]},
 42:{ar:["القياس","النوع","الفترة","الزمن t (s)","العدّ في 20 ثانية","العدّ الصافي","ln العد الصافي","الحالة",""],en:["Run","Kind","Interval","Time t (s)","Count in 20 s","Net count","ln net count","Status",""]},
 43:{ar:["القياس","النواة","Z","A","الكتلة الذرية M (u)","B (MeV)","B/A (MeV)","الحالة",""],en:["Run","Nucleus","Z","A","Atomic mass M (u)","B (MeV)","B/A (MeV)","Status",""]},
 44:{ar:["القياس","المصدر","الممتص","السمك x (mm)","العدّ في 120 ثانية","المعدل R (/min)","الحالة",""],en:["Run","Source","Absorber","Thickness x (mm)","Count in 120 s","Rate R (/min)","Status",""]},
 52:{ar:["القياس","العينة","العمر المعلوم (سنة)","العدّ في 3600 ثانية","المعدل R (/min)","ln المعدل الصافي","الحالة",""],en:["Run","Sample","Known age (yr)","Count in 3600 s","Rate R (/min)","ln net rate","Status",""]},
 59:{ar:["القياس","المجال B (mT)","1/B (mT⁻¹)","القطر 2r (cm)","نصف القطر r (cm)","الحالة",""],en:["Run","Field B (mT)","1/B (per mT)","Diameter 2r (cm)","Radius r (cm)","Status",""]},
 25:{ar:["الشوكة","التردد f (Hz)","L1 (cm)","L2 (cm)","الفرق (cm)","λ (m)","الحالة",""],en:["Fork","Frequency f (Hz)","L1 (cm)","L2 (cm)","Difference (cm)","λ (m)","Status",""]},
 63:{ar:["التركيبة","التردد f (Hz)","الكتلة (kg)","الشد T (N)","الطول L (cm)","(2fL)² ((m/s)²)","الحالة",""],en:["Combination","Frequency f (Hz)","Load (kg)","Tension T (N)","Length L (cm)","(2fL)² ((m/s)²)","Status",""]},
 64:{ar:["القياس","التردد f (Hz)","المدى (cm)","الفترات","λ/2 (cm)","λ (cm)","الحالة",""],en:["Run","Frequency f (Hz)","Span (cm)","Intervals","λ/2 (cm)","λ (cm)","Status",""]},
 89:{ar:["النهاية العظمى","الرتبة m","الموضع y (cm)","الحالة",""],en:["Maximum","Order m","Position y (cm)","Status",""]},
 90:{ar:["التشغيلة","الكتلة (g)","الشد T (N)","الطول L (cm)","الحلقات n","السرعة v (m/s)","v² ((m/s)²)","الحالة",""],en:["Run","Mass (g)","Tension T (N)","Length L (cm)","Loops n","Speed v (m/s)","v² ((m/s)²)","Status",""]},
 /* Fluids and matter (2026-12-12): Exp 6, 7, 8, 9, 24, 67, 68
    and 69 academic table headers, standing from empty. */
 6:{ar:["القياس","القطعة (cm³)","الكتلة m (g)","الحجم V (cm³)","m/V (g/cm³)","الحالة",""],en:["Run","Piece (cm³)","Mass m (g)","Volume V (cm³)","m/V (g/cm³)","Status",""]},
 7:{ar:["القياس","نصف القطر r (mm)","1/r (mm⁻¹)","الارتفاع h (mm)","الحالة",""],en:["Run","Radius r (mm)","1/r (mm⁻¹)","Height h (mm)","Status",""]},
 8:{ar:["القياس","قطر الكرة d (mm)","r² (mm²)","الزمن t (s)","السرعة v (mm/s)","الحالة",""],en:["Run","Ball diameter d (mm)","r² (mm²)","Time t (s)","Speed v (mm/s)","Status",""]},
 9:{ar:["القياس","العمق h (m)","فرق الزئبق Δh (mm)","الضغط P (kPa)","الحالة",""],en:["Run","Depth h (m)","Mercury difference Δh (mm)","Pressure P (kPa)","Status",""]},
 24:{ar:["القياس","الجسم (cm³)","الوزن في الهواء (N)","الوزن الظاهري (N)","قوة الدفع Fb (N)","الحجم V (cm³)","الحالة",""],en:["Run","Body (cm³)","Weight in air (N)","Apparent weight (N)","Upthrust Fb (N)","Volume V (cm³)","Status",""]},
 67:{ar:["القياس","الكتلة m (kg)","الحمل W (N)","الانحراف δ (mm)","الحالة",""],en:["Run","Mass m (kg)","Load W (N)","Deflection δ (mm)","Status",""]},
 68:{ar:["القياس","الكتلة m (kg)","الحمل W (N)","الانحراف δ (mm)","الحالة",""],en:["Run","Mass m (kg)","Load W (N)","Deflection δ (mm)","Status",""]},
 69:{ar:["القياس","الحلقات","ΔI (10⁻³ kg·m²)","زمن عشر ذبذبات (s)","الزمن الدوري T (s)","T² (s²)","الحالة",""],en:["Run","Rings","ΔI (10⁻³ kg·m²)","Ten oscillations (s)","Period T (s)","T² (s²)","Status",""]},
 /* Electricity retrofit (2026-12-12): academic table headers
    standing from empty, English in both modes. */
 11:{ar:["Run","Supply setting (V)","Rheostat (Ω)","Voltage V (V)","Current I (A)","V/I (Ω)","Status",""],en:["Run","Supply setting (V)","Rheostat (Ω)","Voltage V (V)","Current I (A)","V/I (Ω)","Status",""]},
 12:{ar:["Run","Connection","Supply setting (V)","Voltage V (V)","Current I (A)","V/I (Ω)","Status",""],en:["Run","Connection","Supply setting (V)","Voltage V (V)","Current I (A)","V/I (Ω)","Status",""]},
 16:{ar:["Run","Stopwatch t (s)","Voltage V (V)","ln V","Status",""],en:["Run","Stopwatch t (s)","Voltage V (V)","ln V","Status",""]},
 17:{ar:["Run","Stage","E1 (V)","I1 (A)","I2 (A)","I3 (A)","V1 (V)","V2 (V)","V3 (V)","Status",""],en:["Run","Stage","E1 (V)","I1 (A)","I2 (A)","I3 (A)","V1 (V)","V2 (V)","V3 (V)","Status",""]},
 18:{ar:["Run","Position x (cm)","Potential V (V)","Status",""],en:["Run","Position x (cm)","Potential V (V)","Status",""]},
 19:{ar:["Run","Supply setting (V)","Voltage V (V)","Current I (A)","P = V·I (W)","R = V/I (Ω)","Status",""],en:["Run","Supply setting (V)","Voltage V (V)","Current I (A)","P = V·I (W)","R = V/I (Ω)","Status",""]},
 26:{ar:["Run","Frequency f (Hz)","CH1 amplitude (div)","CH2 amplitude (div)","CH2 scale (V/div)","Current I (mA)","Impedance Z (Ω)","Status",""],en:["Run","Frequency f (Hz)","CH1 amplitude (div)","CH2 amplitude (div)","CH2 scale (V/div)","Current I (mA)","Impedance Z (Ω)","Status",""]},
 27:{ar:["Run","Frequency f (Hz)","CH2 amplitude (div)","CH2 scale (V/div)","Current I (mA)","Status",""],en:["Run","Frequency f (Hz)","CH2 amplitude (div)","CH2 scale (V/div)","Current I (mA)","Status",""]},
 50:{ar:["Run","Stage","Setting","Deflection (div)","Status",""],en:["Run","Stage","Setting","Deflection (div)","Status",""]},
 61:{ar:["Run","R1 (Ω)","R2 (Ω)","R2/R1","R3 typed (Ω)","Rx of row (Ω)","Status",""],en:["Run","R1 (Ω)","R2 (Ω)","R2/R1","R3 typed (Ω)","Rx of row (Ω)","Status",""]},
 76:{ar:["Run","Mass before (g)","Current I (A)","Time t (s)","Charge Q (C)","Mass after (g)","Gain Δm (mg)","Status",""],en:["Run","Mass before (g)","Current I (A)","Time t (s)","Charge Q (C)","Mass after (g)","Gain Δm (mg)","Status",""]},
 77:{ar:["Run","Solution","c (mol/L)","R typed (Ω)","T typed (°C)","κ (S/m)","Λ (S·cm²/mol)","Status",""],en:["Run","Solution","c (mol/L)","R typed (Ω)","T typed (°C)","κ (S/m)","Λ (S·cm²/mol)","Status",""]},
 78:{ar:["Run","Stage","Density (g/cm³)","Current I (A)","Terminal V (V)","Status",""],en:["Run","Stage","Density (g/cm³)","Current I (A)","Terminal V (V)","Status",""]},
 79:{ar:["Run","Unknown","Nominal (Ω)","Range","Scale typed","Measured (Ω)","Status",""],en:["Run","Unknown","Nominal (Ω)","Range","Scale typed","Measured (Ω)","Status",""]},
 /* Modern physics retrofit (2026-12-12): academic table
    headers standing from empty, English in both modes. */
 33:{ar:["Run","Frequency f (10^14 Hz)","Stopping voltage Vs (V)","Status",""],en:["Run","Frequency f (10^14 Hz)","Stopping voltage Vs (V)","Status",""]},
 34:{ar:["Run","Voltage V (V)","Diameter D (mm)","Radius r (mm)","r² (mm²)","Status",""],en:["Run","Voltage V (V)","Diameter D (mm)","Radius r (mm)","r² (mm²)","Status",""]},
 35:{ar:["Run","Voltage V (V)","Collector current I (uA)","Status",""],en:["Run","Voltage V (V)","Collector current I (uA)","Status",""]},
 37:{ar:["Run","Line","Order m","Angle theta (deg)","Wavelength (nm)","Status",""],en:["Run","Line","Order m","Angle theta (deg)","Wavelength (nm)","Status",""]},
 51:{ar:["Run","Ring (hkl)","N = h²+k²+l²","2-theta (deg)","sin²(theta)","Status",""],en:["Run","Ring (hkl)","N = h²+k²+l²","2-theta (deg)","sin²(theta)","Status",""]},
 53:{ar:["Run","Order m","Peak position (mm)","Status",""],en:["Run","Order m","Peak position (mm)","Status",""]},
 54:{ar:["Run","Voltage V (kV)","Ring diameter D (mm)","D² (mm²)","1/V (1/kV)","Status",""],en:["Run","Voltage V (kV)","Ring diameter D (mm)","D² (mm²)","1/V (1/kV)","Status",""]},
 55:{ar:["Run","Angle theta (deg)","1 - cos(theta)","Scattered lambda (nm)","Shift (pm)","Status",""],en:["Run","Angle theta (deg)","1 - cos(theta)","Scattered lambda (nm)","Shift (pm)","Status",""]},
 56:{ar:["Run","Temperature T (K)","Resistance R (ohm)","Field B (mT)","Status",""],en:["Run","Temperature T (K)","Resistance R (ohm)","Field B (mT)","Status",""]},
 57:{ar:["Run","Gap z (pm)","Current I (nA)","ln I","Status",""],en:["Run","Gap z (pm)","Current I (nA)","ln I","Status",""]},
 58:{ar:["Run","Angle theta (deg)","q² (10^14 /m²)","Decay rate (1/s)","Status",""],en:["Run","Angle theta (deg)","q² (10^14 /m²)","Decay rate (1/s)","Status",""]},
 60:{ar:["Run","A (deg)","B (deg)","Coincidences N (20 s)","Status",""],en:["Run","A (deg)","B (deg)","Coincidences N (20 s)","Status",""]},
};
function tidyPanel(panel,isGraph){
  if(!panel)return;
  /* Explanatory ramble and placeholder text leave the drawer:
     long paragraphs, gate lists and no-data notices. Short
     functional lines and the extraction steps stay. */
  panel.querySelectorAll("p").forEach(function(p){
    var t=(p.textContent||"").trim();
    if(RAMBLE.test(t)||t.length>150||(!isGraph&&p.classList.contains("small")))
      p.classList.add("ww-tidy-hide");
  });
  /* Placeholder rows inside an otherwise academic table. */
  panel.querySelectorAll("table.tt tbody tr").forEach(function(tr){
    var td=tr.querySelector("td[colspan]");
    if(td&&/^\s*(لا |No )/.test(td.textContent||""))tr.classList.add("ww-tidy-hide");
  });
  if(isGraph)return;
  /* The empty table stands with its academic headers from
     the first moment, exactly as the graph axes stand. A
     bench with two tables (40, 48, 62) stands each missing
     one by its specification, matched on its own headers. */
  var tspec=TABLE_SPEC[curN()];
  if(tspec){
    var specs=Array.isArray(tspec)?tspec:[tspec];
    specs.forEach(function(sp){
      var match=isEn()?sp.matchEn:sp.matchAr;
      var tables=panel.querySelectorAll("table.tt");
      var present=false;
      tables.forEach(function(tb){
        if(match?(tb.textContent||"").indexOf(match)>=0:true)present=true;});
      if(present)return;
      var heads=(isEn()?sp.en:sp.ar).map(function(h){
        return "<th>"+h.replace(/\[lambda\]/g,"λ")+"</th>";}).join("");
      var wrap=document.createElement("div");wrap.className="ww-empty-table";
      var title=isEn()?sp.titleEn:sp.titleAr;
      wrap.innerHTML=(title?'<h3 style="margin-top:14px">'+title+"</h3>":"")
        +'<table class="tt"><thead><tr>'+heads+"</tr></thead><tbody></tbody></table>";
      var clear=panel.querySelector("button.btn.ghost");
      if(clear&&clear.parentNode===panel)panel.insertBefore(wrap,clear);
      else panel.appendChild(wrap);
    });
  }
  /* Sample name as a small caption above the first table,
     taken from the bench's own table introduction: its bold
     sample name where it carries one, else its first clause. */
  var table=panel.querySelector("table.tt");
  if(table&&!panel.querySelector(".ww-cap")){
    var introP=panel.querySelector("p.ww-tidy-hide");
    if(introP){
      var b=introP.querySelector("b"),capTxt="";
      if(b&&b.textContent.trim().length>1
         &&!/\d+\s*(cm|mm|nm|°)/.test(b.textContent))capTxt=b.textContent.trim();
      else{
        capTxt=(introP.textContent||"").replace(/(\d)\.(\d)/g,"$1\u0001$2").split(".")[0].replace(/\u0001/g,".").trim();
        if(capTxt.length>55)capTxt=capTxt.split(/[(،,]/)[0].trim();
      }
      if(capTxt){
        var cap=document.createElement("div");
        cap.className="ww-cap";cap.textContent=capTxt;
        table.parentNode.insertBefore(cap,table);
      }
    }
  }
  /* Excluded rows quiet, reason in one short phrase. */
  panel.querySelectorAll("table.tt tbody tr").forEach(function(tr){
    var t=tr.textContent||"";
    if(/مستبعد|excluded/i.test(t)){
      tr.classList.add("ww-excl");
      tr.querySelectorAll("td").forEach(function(td){
        if(/مستبعد|excluded/i.test(td.textContent)){
          td.classList.add("ww-reason");
          td.textContent=td.textContent.replace(/^\s*(مستبعد|excluded)\s*[:：]\s*/i,"").trim();
        }
      });
    }
  });
}
function tidyGraph(panel,n){
  if(!panel)return;
  var spec0=GRAPH_SPEC[n];
  if(!spec0||typeof labPlot12!=="function")return;
  var specs=Array.isArray(spec0)?spec0:[spec0];
  /* Empty axes stand from the first moment, one per graph
     of the bench, matched by the bench graph's own prefix
     so a two-graph bench (47, 48) stands both. */
  specs.forEach(function(spec,i){
    var present=spec.prefix
      ?(panel.querySelector('clipPath[id="'+spec.prefix+'Clip"]')
        ||panel.querySelector('.ww-empty-axes[data-wwspec="'+i+'"]'))
      :panel.querySelector(".lab-graph");
    if(present)return;
    var holder=document.createElement("div");
    holder.className="ww-empty-axes";
    holder.setAttribute("data-wwspec",i);
    holder.innerHTML=labPlot12([],{prefix:"wwG"+n+"_"+i,
      aria:isEn()?"Graph axes awaiting your recorded points":"محاور الرسم بانتظار نقاطك المسجلة",
      xTitle:isEn()?spec.xEn:spec.xAr,yTitle:isEn()?spec.yEn:spec.yAr,
      xMin:spec.xMin||0,yMin:spec.yMin||0,xMax:spec.xMax,yMax:spec.yMax,
      xFmt:spec.xFmt,yFmt:spec.yFmt});
    var graphs=panel.querySelectorAll(".lab-graph");
    if(i===0){
      var h3=panel.querySelector("h3");
      if(h3&&h3.nextSibling)panel.insertBefore(holder,h3.nextSibling);
      else panel.appendChild(holder);
    }else if(graphs.length){
      var anchor=graphs[graphs.length-1];
      anchor.parentNode.insertBefore(holder,anchor.nextSibling);
    }else panel.appendChild(holder);
  });
  /* Slope shown cleanly with its unit under each graph once
     its fit line stands (the bench's own minimum met). The
     value is the bench extraction's own slope figure. */
  var slopeTxts=[];
  panel.querySelectorAll(".lab-xrow b").forEach(function(b){
    var t=(b.textContent||"").trim();
    if(/(slope|β|I0)\s*=/.test(t)||/^n\s*=\s*[0-9]+\.[0-9]+\s*$/.test(t)||/^-?[0-9]+\.[0-9]+\s*\/m$/.test(t))
      slopeTxts.push(t);});
  panel.querySelectorAll(".lab-graph").forEach(function(graph,i){
    if(!graph.querySelector(".lab-fit"))return;
    if(graph.nextSibling&&graph.nextSibling.className==="ww-slope")return;
    var slopeTxt=slopeTxts[i]||slopeTxts[0]||"";
    /* The slope figure: last "= number" before the first comma
       (45 writes slope = sDx / sDD = value; 83/47 append the
       intercept after a comma). */
    var seg=slopeTxt.split(",")[0];
    var eqs=seg.match(/=\s*(-?[0-9]+(?:\.[0-9]+)?(?:e-?[0-9]+)?)/g);
    var nums=eqs?[eqs[eqs.length-1].replace(/=\s*/,"")]
      :slopeTxt.match(/-?[0-9]+\.[0-9]+|-?[0-9]+/g);
    if(!nums)return;
    var spec=specs[i]||specs[0];
    var chip=document.createElement("span");
    chip.className="ww-slope";chip.setAttribute("dir","ltr");
    chip.textContent="slope = "+nums[nums.length-1]
      +(spec&&spec.slopeUnit?" "+spec.slopeUnit:"");
    graph.parentNode.insertBefore(chip,graph.nextSibling);
  });
}
function tidy(){
  var body=document.querySelector(".ww-drawer-body");
  if(!body)return;
  var n=curN();
  /* The drawer holds the table panel and the graph panel;
     tidy both, whichever is showing. The graph panel is the
     one carrying a graph, an extraction, or the graph head;
     table subheads (40, 47, 48) do not make a graph panel. */
  Array.prototype.forEach.call(body.children,function(panel){
    var h3=panel.querySelector("h3");
    var isGraph=!!(panel.querySelector(".lab-graph")
      ||panel.querySelector(".lab-extract")
      ||(h3&&/الرسم|Graph/.test(h3.textContent||"")));
    tidyPanel(panel,isGraph);
    if(isGraph)tidyGraph(panel,n);
  });
}
setInterval(tidy,400);
try{tidy();}catch(e){}
})();
