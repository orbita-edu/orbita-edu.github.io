"use strict";
/* =====================================================================
   BOOK BENCHES AT CORE LEVEL (2026-12-15, Mohamed).
   A book lesson whose mechanism, measurement and extracted constant
   match an original Orbita experiment opens that original experiment
   itself: same workspace, same phases, same grading. The book keeps
   its context, its grade and its return path. Lessons with no true
   core twin keep their book bench, with a short aim naming the
   extracted quantity and universal constants fixed across samples.
   Core prep aims become one short line; the full protocol stays one
   tap away in a folded details block, nothing is deleted.
   Orbi gains a calm context bar: where you are, and three questions
   that fit that place. Routing, voice and exam lock are untouched:
   while a book bench overlay is open the bar hides, because the
   bench carries its own Orbi and exam mode locks it.
   ===================================================================== */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){
 return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}

/* key scr:unit:lesson -> original experiment number.
   Chosen by mechanism + hand measurement + extracted constant,
   never by title alone. Free worlds (unit 9) stay book benches. */
var MAP={
 "scr-serway:0:1":1,"scr-serway:1:2":22,"scr-serway:1:3":116,
 "scr-serway:2:2":23,"scr-serway:2:3":24,"scr-serway:3:3":117,
 "scr-serway:4:1":65,"scr-serway:5:0":21,"scr-serway:5:1":90,
 "scr-serway:5:2":63,"scr-serway:5:3":64,"scr-serway:6:0":11,
 "scr-serway:6:1":12,"scr-serway:6:2":82,"scr-serway:6:3":15,
 "scr-serway:7:0":45,"scr-serway:7:1":33,"scr-serway:7:2":37,
 "scr-serway:7:3":36,"scr-serway:8:0":9,"scr-serway:8:2":3,
 "scr-serway:9:0":26,"scr-serway:9:3":42,
 "scr-hecht:0:0":62,"scr-hecht:0:1":48,"scr-hecht:0:2":62,
 "scr-hecht:0:3":48,"scr-hecht:1:0":83,"scr-hecht:1:2":84,
 "scr-hecht:2:1":32,"scr-hecht:2:2":92,"scr-hecht:2:3":95,
 "scr-hecht:3:0":88,"scr-hecht:3:1":45,"scr-hecht:3:2":46,
 "scr-hecht:3:3":96,"scr-hecht:4:0":121,"scr-hecht:4:1":99,
 "scr-hecht:4:3":87,"scr-hecht:5:0":47,"scr-hecht:5:1":47,
 "scr-hecht:5:2":100,"scr-hecht:5:3":100,"scr-hecht:6:3":112,
 "scr-cengel:0:1":9,"scr-cengel:0:2":6,"scr-cengel:0:3":10,
 "scr-cengel:1:1":4,"scr-cengel:1:3":71,"scr-cengel:2:1":3,
 "scr-cengel:2:2":72,"scr-cengel:2:3":73,"scr-cengel:3:3":5,
 "scr-cengel:4:3":113,"scr-cengel:5:0":114,"scr-cengel:5:2":114,
 "scr-floyd:0:0":11,"scr-floyd:0:1":11,"scr-floyd:0:2":12,
 "scr-floyd:0:3":17,"scr-floyd:1:1":39,"scr-floyd:1:2":61,
 "scr-floyd:2:0":16,"scr-floyd:2:1":26,"scr-floyd:2:2":29,
 "scr-floyd:3:0":38,"scr-floyd:3:1":104,"scr-floyd:3:2":123,
 "scr-floyd:4:1":130,"scr-floyd:4:2":28,"scr-floyd:5:0":106,
 "scr-floyd:5:1":106,"scr-floyd:5:3":30,"scr-floyd:6:0":104,
 "scr-floyd:6:2":105,"scr-floyd:6:3":103,"scr-floyd:7:1":124,
 "scr-arduino:2:0":39,"scr-arduino:2:1":109,"scr-arduino:3:0":129,
 "scr-arduino:3:1":130
};
/* Universal constants and identities must not drift between samples
   in the remaining book benches. Sample constants still vary. */
var FIX={
 "scr-serway:2:1":1,"scr-serway:3:3":1,"scr-serway:9:1":1,
 "scr-hecht:6:0":1,"scr-hecht:6:1":1,
 "scr-cengel:0:0":1,"scr-cengel:3:1":1,"scr-cengel:4:1":1,
 "scr-cengel:5:1":1,"scr-cengel:6:2":1,"scr-cengel:6:3":1
};
/* The one quantity each core experiment exists to extract. */
var Q={
1:["أصغر تدريج وخطأ كل أداة قياس","the least count and error of each instrument"],
2:["ثابت التبريد k","the cooling constant k"],3:["الحرارة النوعية c","specific heat c"],
4:["معامل التوصيل الحراري k","thermal conductivity k"],5:["معامل التمدد الطولي α","linear expansion coefficient α"],
6:["كثافة المادة","the material density"],7:["التوتر السطحي","surface tension"],
8:["معامل اللزوجة","the viscosity coefficient"],9:["كثافة السائل","the liquid density"],
10:["ثابت بويل PV","the Boyle constant PV"],11:["المقاومة R","resistance R"],
12:["المقاومة الكلية على التوالي والتوازي","equivalent resistance in series and parallel"],
13:["المركبة الأفقية لمجال الأرض","Earth's horizontal field component"],
14:["ثابت المغناطيس الكهربائي k","the electromagnet constant k"],
15:["ثابت الحث الكهرومغناطيسي","the electromagnetic induction constant"],
16:["الثابت الزمني τ وسعة المكثف","time constant τ and capacitance"],
17:["موصلية شبكة كيرشوف","the Kirchhoff network conductance"],
18:["شدة المجال الكهربائي E","electric field strength E"],
19:["المقاومة الساخنة والقدرة المقننة","hot resistance and rated power"],
20:["ثابت المحرك","the motor constant"],21:["عجلة الجاذبية g","gravitational acceleration g"],
22:["عجلة الجاذبية g","gravitational acceleration g"],
23:["معاملا الاحتكاك μs وμk","friction coefficients μs and μk"],
24:["قوة الطفو ومقارنتها بأرخميدس","buoyant force against Archimedes' prediction"],
25:["سرعة الصوت","the speed of sound"],26:["حث الملف L","coil inductance L"],
27:["تردد الرنين f0","resonant frequency f0"],28:["نسبة لفات المحول Ns/Np","turns ratio Ns/Np"],
29:["جهد الركبة والمقاومة الديناميكية","knee voltage and dynamic resistance"],
30:["نوع البوابة المخفية من جدول الحقيقة","the hidden gate from its truth table"],
31:["سماكة الغشاء الرقيق","thin-film thickness"],32:["زاوية الإسفين وسماكة الغشاء","wedge angle and film thickness"],
33:["ثابت بلانك h ودالة الشغل φ","Planck's constant h and work function φ"],
34:["نسبة الشحنة إلى الكتلة e/m","charge-to-mass ratio e/m"],
35:["طاقة إثارة ذرة الزئبق","mercury excitation energy"],
36:["ميل قانون رذرفورد، سالب أربعة","the Rutherford slope, minus four"],
37:["ثابت ريدبرغ R","the Rydberg constant R"],38:["كسب التيار β","current gain β"],
39:["أس قانون قوى المقاومة الضوئية γ","the LDR power-law exponent γ"],
40:["الشدة الابتدائية I0 بقانون مالوس","initial intensity I0 by Malus's law"],
41:["ثابت المصدر المشع","the radioactive source constant"],42:["عمر النصف","half-life"],
43:["طاقة الربط لكل نيوكليون وقمتها","binding energy per nucleon and its peak"],
44:["معامل توهين أشعة جاما","the gamma attenuation coefficient"],
45:["الطول الموجي لليزر","the laser wavelength"],46:["تباعد المحزز والطول الموجي المجهول","grating spacing and the unknown wavelength"],
47:["انحراف الليزر وطول تماسكه","laser divergence and coherence length"],
48:["الفتحة العددية NA ومعامل التوهين","numerical aperture NA and attenuation"],
49:["مجال الأرض المغناطيسي","Earth's magnetic field"],50:["معامل جدارة الجلفانومتر","the galvanometer figure of merit"],
51:["ثابت الشبيكة a","lattice constant a"],52:["عمر العينة الأثرية","the archaeological sample age"],
53:["وضوح الأهداب والطول الموجي","fringe visibility and wavelength"],
54:["تحقق علاقة دي برولي","the de Broglie relation"],55:["طول موجة كومبتون","the Compton wavelength"],
56:["الحرارة الحرجة Tc وطرد المجال","critical temperature Tc and field expulsion"],
57:["ارتفاع حاجز السطح","the surface barrier height"],58:["حجم الجسيمات النانوية","nanoparticle size"],
59:["الزخم على الشحنة p/q","momentum per charge p/q"],60:["قيمة CHSH وخرق متباينة بل","the CHSH value and Bell violation"],
61:["المقاومة المجهولة بطريقة الصفر","the unknown resistance by the null method"],
62:["معامل انكسار زجاج المنشور","the prism glass refractive index"],
63:["الكثافة الخطية للوتر وسرعة الموجة","string linear density and wave speed"],
64:["سرعة الصوت في الهواء وقضيب معدني","sound speed in air and in a metal rod"],
65:["عزم القصور الذاتي I","moment of inertia I"],66:["عجلة الجاذبية g ونصف قطر الدوران","g and the radius of gyration"],
67:["معامل يونج","Young's modulus"],68:["معامل يونج من انحناء العارضة","Young's modulus from beam bending"],
69:["معامل الجساءة بالالتواء","the rigidity modulus by torsion"],70:["ثابت الزنبرك k","spring constant k"],
71:["ثابت ستيفان وبولتزمان σ","the Stefan-Boltzmann constant σ"],
72:["الحرارة الكامنة لانصهار الجليد","latent heat of fusion of ice"],
73:["المكافئ الميكانيكي للحرارة","the mechanical equivalent of heat"],
74:["معامل توصيل موصل رديء","thermal conductivity of a poor conductor"],
75:["نقطة انصهار الشمع","the melting point of wax"],76:["المكافئ الكهروكيميائي للنحاس Z","electrochemical equivalent of copper Z"],
77:["التوصيلية المولية عند التخفيف اللانهائي Λ°","molar conductivity at infinite dilution Λ°"],
78:["القوة الدافعة ℰ والمقاومة الداخلية r","EMF ℰ and internal resistance r"],
79:["المقاومات المجهولة بالأفوميتر","unknown resistances by ohmmeter"],
80:["كثافة الفيض داخل الملف اللولبي","flux density inside the solenoid"],
81:["خريطة مجال الملف اللولبي على محوره","the solenoid axial field map"],
82:["كثافة الفيض على محور ملف دائري","flux density on a circular coil axis"],
83:["البعد البؤري f للعدسة والمرآة","focal length f of lens and mirror"],
84:["البعد البؤري للعدستين المتلاصقتين","combined focal length of contact lenses"],
85:["البعد البؤري للعدسة المقعرة","focal length of the concave lens"],
86:["معامل انكسار السائل","the liquid refractive index"],87:["الدوران النوعي [α] للسكر","specific rotation [α] of sugar"],
88:["الطول الموجي لليزر هيليوم نيون","the helium-neon laser wavelength"],
89:["الطول الموجي للموجات الدقيقة","the microwave wavelength"],
90:["الكثافة الخطية للوتر بطريقة ميلدي","string linear density by Melde's method"],
91:["القدرة الإشعاعية الكلية للشمعة","the candle's total radiant power"],
92:["الطول الموجي بعدّ أهداب ميكلسون","wavelength by Michelson fringe counting"],
93:["تباعد الإيتالون والمدى الطيفي الحر","etalon spacing and free spectral range"],
94:["معامل انكسار اللوح الزجاجي","the glass plate refractive index"],
95:["نصف قطر انحناء العدسة R","lens radius of curvature R"],
96:["قطر الفتحة الدائرية","the circular aperture diameter"],
97:["الطول الموجي بمنشور فرينل الثنائي","wavelength by Fresnel's biprism"],
98:["الطول الموجي بمرآة لويد","wavelength by Lloyd's mirror"],
99:["معامل انكسار الزجاج بزاوية بروستر","glass refractive index by Brewster's angle"],
100:["معايرة المطياف وتعريف المصباح المجهول","spectrometer calibration and the unknown lamp"],
101:["الكتلة المخفية من القوة المركزية","the hidden mass from centripetal force"],
102:["حث الملف L وطور التيار","coil inductance L and current phase"],
103:["تردد القطع وسعة المكثف","cutoff frequency and capacitance"],
104:["كسب جهد المضخم","amplifier voltage gain"],105:["مقاومة الدخل المخفية","the hidden input resistance"],
106:["نوع البوابة من جدول الحقيقة","the gate type from its truth table"],
107:["نسبة قسمة سلسلة القلابات","the flip-flop division ratio"],
108:["زاوية خطوة المحرك","the motor step angle"],109:["سرعة الصوت لمعايرة الروبوت","sound speed for robot calibration"],
110:["حساسية حساس الحرارة وإزاحته","temperature sensor sensitivity and offset"],
111:["معامل توهين الليف α","fibre attenuation coefficient α"],
112:["معامل الامتصاص المولاري","molar absorptivity"],113:["كفاءة محطة رانكين الحرارية","Rankine plant thermal efficiency"],
114:["معامل أداء التبريد COP","refrigeration COP"],115:["ثابت فين","Wien's constant"],
116:["معامل مقاومة الهواء k","air-drag coefficient k"],117:["كتلة العربة المخفية","the hidden cart mass"],
118:["تردد الرنين f0 ومعامل الجودة Q","resonant frequency f0 and quality factor Q"],
119:["سرعة الصوت وتصحيح الطرف","sound speed and end correction"],
120:["حساسية المنتج وجهد الظلام","product sensitivity and dark voltage"],
121:["الشدة القصوى I0 بقانون مالوس","maximum intensity I0 by Malus's law"],
122:["شدة المصباح بالشمعة","lamp intensity in candela"],
123:["جهد زينر والمقاومة الديناميكية","Zener voltage and dynamic resistance"],
124:["سعة المكثف المخفية","the hidden capacitance"],125:["ثابت الزنبرك k","spring constant k"],
126:["معامل التخامد والتناقص اللوغاريتمي","damping coefficient and logarithmic decrement"],
127:["معامل انتقال الحرارة الكلي U","overall heat transfer coefficient U"],
128:["علاقة دورة العمل بجهد الخرج","duty cycle against output voltage"],
129:["علاقة عرض النبضة بزاوية المحرك","pulse width against shaft angle"],
130:["ثابت محرك التيار المستمر ومنطقة الموت","DC motor constant and dead zone"]
};
function shortAim(n){
 var q=Q[n];if(!q)return null;
 return L("قِس بنفسك، ارسم العلاقة، واستخرج "+q[0]+".",
          "Measure it yourself, plot the relation, and extract "+q[1]+".");
}

var css=""
+".orb-book-return{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 12px;padding:11px 14px;border:1px solid var(--line);border-radius:14px;background:var(--surface);line-height:1.65}"
+".orb-book-return b{color:var(--teal-d)}"
+".orb-book-return span{min-width:0;overflow-wrap:anywhere}"
+".orb-book-return .btn{min-height:48px;margin-inline-start:auto}"
+".orb-aim-short{font-size:1.06rem;font-weight:700;line-height:1.8;overflow-wrap:anywhere}"
+".orb-aim-full{margin-top:10px}"
+".orb-aim-full summary{cursor:pointer;font-weight:800;color:var(--teal-d);min-height:44px;display:flex;align-items:center;line-height:1.6}"
+".orb-aim-full p{line-height:1.9;overflow-wrap:anywhere}"
+".orb-core-badge{display:inline-flex;margin-inline-start:8px;padding:2px 9px;border-radius:999px;background:var(--chip);border:1px solid var(--line);font-size:.78rem;font-weight:800;color:var(--teal-d);line-height:1.6;vertical-align:middle}"
+".orb-orbi-ctx{margin:10px 0;padding:11px 13px;border:1px solid var(--line);border-radius:14px;background:var(--surface);line-height:1.65}"
+".orb-orbi-ctx .orb-ctx-where{font-weight:800;color:var(--teal-d);overflow-wrap:anywhere}"
+".orb-orbi-ctx .orb-ctx-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:9px}"
+".orb-orbi-ctx button{min-height:48px;padding:8px 13px;border-radius:12px;border:1px solid var(--line);background:var(--chip);color:var(--ink);font:inherit;font-weight:700;cursor:pointer;line-height:1.55;text-align:start}"
+".orb-orbi-ctx button:hover{border-color:var(--teal)}"
+"@media(max-width:560px){.orb-book-return .btn{margin-inline-start:0;flex:1 1 100%}.orb-orbi-ctx button{flex:1 1 100%}}";
var st=document.createElement("style");st.id="orbBookCoreCss";st.textContent=css;
document.head.appendChild(st);

var ctx=null; /* {scr,u,l,core,key,book,unit,lesson} */
var fullGoal={};
function keyOf(scr,u,l){return scr+":"+u+":"+l;}
function lessonMeta(scr,u,l){
 var card=document.querySelector("#"+scr+" [data-unit-card][data-unit-index=\""+u+"\"]");
 var unit="",lesson="",book="";
 if(card){
  var t=card.querySelector(".unit-toggle span");
  if(t)unit=t.textContent.trim();
  var row=card.querySelectorAll(".lesson-row")[l];
  if(row){var lt=row.querySelector(".lesson-title");if(lt)lesson=lt.textContent.trim();}
 }
 var h=document.querySelector("#"+scr+" .book-hero h3");
 if(h)book=h.textContent.trim();
 return {book:book,unit:unit,lesson:lesson,card:card};
}
function unitLocked(scr,u){
 if(u>=9)return false;
 var card=document.querySelector("#"+scr+" [data-unit-card][data-unit-index=\""+u+"\"]");
 return !!(card&&card.classList.contains("unit-locked"));
}
function returnToBook(){
 if(!ctx)return;
 var c=ctx;ctx=null;
 if(typeof showScreen==="function")showScreen(c.scr);
 setTimeout(function(){
  try{
   var world=document.querySelector("#"+c.scr+" .book-world");
   if(world&&window.__orbBookPages)window.__orbBookPages.go(world,"lesson",c.u,c.l);
  }catch(e){}
 },60);
}
function paintPrep(){
 var scr=document.getElementById("scr-exp");
 if(!scr||!scr.classList.contains("on"))return;
 var n=(typeof curExp!=="undefined"&&curExp)?curExp.n:null;
 var goal=document.getElementById("expGoal");
 if(goal&&n&&Q[n]){
  var aim=shortAim(n),cur=goal.textContent.trim();
  if(cur&&cur!==aim&&cur.length>aim.length+20)fullGoal[n+"|"+(EN()?"en":"ar")]=cur;
  if(goal.dataset.orbAim!==aim){
   goal.dataset.orbAim=aim;
   var full=fullGoal[n+"|"+(EN()?"en":"ar")]||"";
   goal.innerHTML='<p class="orb-aim-short">'+esc(aim)+"</p>"
    +(full?'<details class="orb-aim-full"><summary>'
      +esc(L("خطوات القياس بالتفصيل","Measurement steps in detail"))
      +"</summary><p>"+esc(full)+"</p></details>":"");
  }
 }
 var prep=document.getElementById("expPrep");
 var bar=document.getElementById("orbBookReturn");
 if(ctx&&prep&&n===ctx.core){
  if(!bar){
   bar=document.createElement("div");bar.id="orbBookReturn";bar.className="orb-book-return";
   prep.parentNode.insertBefore(bar,prep);
  }
  var label=L("من كورس الكتاب","From the book course")
   +(ctx.book?": "+ctx.book:"")
   +(ctx.unit?" · "+ctx.unit:"")
   +(ctx.lesson?" · "+ctx.lesson:"");
  var sig=label+"|"+ctx.key+"|"+(EN()?"en":"ar");
  if(bar.dataset.sig!==sig){
   bar.dataset.sig=sig;
   bar.innerHTML="<span><b>"+esc(label)+"</b><br>"
    +esc(L("دي تجربة أوربيتا الأصلية بنفس workspace والمراحل، ودرجتك هتتحفظ في درس الكتاب.",
           "This is the original Orbita experiment, same workspace and phases; your grade saves to the book lesson."))
    +'</span><button type="button" class="btn" id="orbBookReturnBtn">'
    +esc(L("ارجع لدرس الكتاب","Back to the book lesson"))+"</button>";
   bar.querySelector("#orbBookReturnBtn").onclick=returnToBook;
  }
  bar.style.display="";
 }else if(bar){bar.style.display="none";}
}
function decorateLessonButtons(){
 document.querySelectorAll("[data-book-lesson]").forEach(function(b){
  var k=b.dataset.bookLesson,core=MAP[k];
  if(!core)return;
  var label=L("افتح تجربة أوربيتا الأصلية","Open the original Orbita experiment");
  if(b.textContent.trim()!==label)b.textContent=label;
  b.dataset.orbCore=core;
 });
 document.querySelectorAll(".lesson-row").forEach(function(row){
  var card=row.closest("[data-unit-card]");if(!card)return;
  var scr=card.dataset.bookScreen||(card.closest(".screen")||{}).id;
  var rows=Array.from(card.querySelectorAll(".lesson-row"));
  var k=keyOf(scr,+card.dataset.unitIndex||0,rows.indexOf(row));
  var title=row.querySelector(".lesson-title");
  if(!title)return;
  var badge=title.querySelector(".orb-core-badge");
  if(MAP[k]&&!badge){
   badge=document.createElement("span");badge.className="orb-core-badge";
   badge.textContent=L("تجربة أوربيتا الأصلية","Original Orbita experiment");
   title.appendChild(badge);
  }else if(!MAP[k]&&badge)badge.remove();
 });
}
function patchDefinitions(){
 var bb=window.__ORB_BOOK_BENCH;
 if(!bb||!bb.books||bb.__orbCorePatched)return;
 bb.__orbCorePatched=true;
 Object.keys(bb.books).forEach(function(scr){
  bb.books[scr].forEach(function(d){
   var k=keyOf(scr,d.u,d.l);
   if(FIX[k])d.fix=1;
   if(k==="scr-serway:9:1")d.a=299.792458; /* lambda(m) x f(MHz) */
  });
 });
 var prevOpen=bb.open;
 bb.open=function(scr,u,l){
  u=+u;l=+l;
  var k=keyOf(scr,u,l),core=MAP[k];
  if(window.__ORB_BOOK_GATE&&!window.__ORB_BOOK_GATE.isUnlocked(scr)){
   window.__ORB_BOOK_GATE.openGate(scr,"");return;
  }
  if(unitLocked(scr,u)){
   if(typeof showScreen==="function")showScreen(scr);
   return;
  }
  if(core&&typeof openExp==="function"){
   var meta=lessonMeta(scr,u,l);
   ctx={scr:scr,u:u,l:l,core:core,key:k,book:meta.book,unit:meta.unit,lesson:meta.lesson};
   openExp(core);
   [80,400,1200].forEach(function(ms){setTimeout(paintPrep,ms);});
   return;
  }
  ctx=null;
  var r=prevOpen.apply(this,arguments);
  setTimeout(function(){shortenBookAim(scr,u,l);},80);
  setTimeout(function(){shortenBookAim(scr,u,l);},500);
  return r;
 };
}
function shortenBookAim(scr,u,l){
 var bb=window.__ORB_BOOK_BENCH;if(!bb||!bb.books)return;
 var d=(bb.books[scr]||[]).find(function(x){return x.u===u&&x.l===l;});
 var el=document.querySelector("#bookBenchOverlay .bb-entry-aim");
 if(!d||!el)return;
 var aim=L("قِس "+d.yAr+" مقابل "+d.xAr+" واستخرج "+d.extAr+" من رسمك.",
           "Measure "+d.yEn+" against "+d.xEn+" and extract "+d.extEn+" from your graph.");
 el.innerHTML="<b>"+esc(L("الهدف: ","Aim: "))+"</b>"+esc(aim);
}
if(typeof window.__ORB_LOAD_BOOK_BENCH==="function"){
 var prevLoad=window.__ORB_LOAD_BOOK_BENCH;
 window.__ORB_LOAD_BOOK_BENCH=function(){
  return prevLoad.apply(this,arguments).then(function(ok){
   if(ok)patchDefinitions();
   return ok;
  });
 };
}
function ensureOpenWrapper(){
 if(typeof openExp!=="function"||openExp.__orbBookCore)return;
 var prevOpenExp=openExp;
 var wrapped=function(n){
  if(ctx&&+n!==ctx.core)ctx=null;
  var r=prevOpenExp.apply(this,arguments);
  [80,400,1200].forEach(function(ms){setTimeout(paintPrep,ms);});
  return r;
 };
 wrapped.__orbBookCore=true;
 openExp=wrapped;
}
ensureOpenWrapper();
if(typeof completeExp==="function"){
 var prevComplete=completeExp;
 completeExp=function(exp,score,explain){
  var r=prevComplete.apply(this,arguments);
  try{
   if(ctx&&exp&&exp.n===ctx.core){
    var grade=Math.max(0,Math.min(100,Math.round(+score||0)));
    var state=(window.__ORB_BOOK_BENCH_STATE=window.__ORB_BOOK_BENCH_STATE||{});
    var e=state[ctx.key]||{};
    e.best=(typeof e.best==="number")?Math.max(e.best,grade):grade;
    e.last=grade;e.done=true;e.att=(e.att||0)+1;e.t=Date.now();
    if(!Array.isArray(e.rows))e.rows=[];
    state[ctx.key]=e;
    if(typeof window.__ORB_SAVE_BOOK_PROGRESS==="function")
     window.__ORB_SAVE_BOOK_PROGRESS();
    var fb=document.getElementById("expFeedback");
    if(fb&&!document.getElementById("orbBookDoneReturn")){
     var b=document.createElement("button");
     b.type="button";b.className="btn primary";b.id="orbBookDoneReturn";
     b.style.cssText="min-height:52px;margin-top:12px";
     b.textContent=L("درجتك اتحفظت في الكتاب: ارجع للدرس",
                     "Grade saved to the book: back to the lesson");
     b.onclick=returnToBook;
     fb.appendChild(b);
    }
   }
  }catch(err){}
  return r;
 };
}
if(typeof showScreen==="function"){
 var prevShow=showScreen;
 showScreen=function(id){
  var r=prevShow.apply(this,arguments);
  if(id==="scr-exps"||id==="scr-home"||id==="scr-courses")ctx=null;
  setTimeout(function(){paintPrep();decorateLessonButtons();paintOrbiCtx();},60);
  return r;
 };
}

/* ---------- Orbi context bar ---------- */
function currentContext(){
 var overlay=document.getElementById("bookBenchOverlay");
 if(overlay&&overlay.offsetParent!==null)return null; /* bench has its own Orbi; exam stays locked */
 var on=document.querySelector(".screen.on");
 var id=on?on.id:"scr-home";
 if(id==="scr-login")return null;
 if(id==="scr-exp"){
  var t=document.getElementById("expTitle");
  var name=t?t.textContent.trim():"";
  return {where:L("إنت في تجربة","You are in an experiment")+(name?": "+name:""),
   qs:[L("إيه هدف التجربة دي والثابت اللي هستخرجه؟","What is this experiment's aim and the constant I extract?"),
       L("أعمل إيه دلوقتي خطوة خطوة؟","What do I do now, step by step?"),
       L("ازاي أرسم العلاقة وأستخرج النتيجة من الميل؟","How do I plot the relation and extract the result from the slope?")]};
 }
 var books=["scr-serway","scr-floyd","scr-arduino","scr-hecht","scr-cengel"];
 if(books.indexOf(id)>=0){
  var world=document.querySelector("#"+id+" .book-world");
  var page=world?world.dataset.bkPage||"home":"home";
  var h=document.querySelector("#"+id+" .book-hero h3");
  var book=h?h.textContent.trim():"";
  var here=page==="lesson"?L("درس في الكتاب","a book lesson")
   :page==="unit"?L("وحدة في الكتاب","a book unit")
   :page==="free"?L("العالم الحر","the free world"):L("كورس كتاب","a book course");
  return {where:L("إنت في ","You are in ")+here+(book?": "+book:""),
   qs:[L("أبدأ منين في الكتاب ده؟","Where do I start in this book?"),
       L("اشرح لي فكرة الوحدة الحالية ببساطة","Explain the current unit's idea simply"),
       L("ازاي أجهز لامتحان الوحدة؟","How do I prepare for the unit exam?")]};
 }
 if(id==="scr-courses"||id==="scr-worlds"){
  return {where:L("إنت في الكورسات","You are in Courses"),
   qs:[L("إيه كورسات الكتب الخمسة؟","What are the five book courses?"),
       L("أبدأ بأي كتاب؟","Which book should I start with?"),
       L("ازاي أفتح كتاب مقفول؟","How do I unlock a locked book?")]};
 }
 if(id==="scr-exps"){
  return {where:L("إنت في المختبر الافتراضي","You are in the virtual laboratory"),
   qs:[L("رشح لي تجربة في البصريات","Recommend an optics experiment"),
       L("ازاي أستخرج ثابت من رسمي؟","How do I extract a constant from my graph?"),
       L("إيه تجربة ثابت بلانك؟","Which experiment measures Planck's constant?")]};
 }
 return {where:L("أوربي معاك في المنصة","Orbi is with you on the platform"),
  qs:[L("أبدأ منين النهاردة؟","Where do I start today?"),
      L("إيه كورسات الكتب الخمسة؟","What are the five book courses?"),
      L("ازاي أكسب XP وجواهر؟","How do I earn XP and gems?")]};
}
function askOrbi(host,q){
 var input=document.getElementById(host==="page"?"orbiInputP":"orbiInput");
 var send=document.getElementById(host==="page"?"orbiSendP":"orbiSend");
 if(!input||!send)return;
 input.value=q;send.click();
}
function ensureCtxBar(host){
 var id=host==="page"?"orbOrbiCtxP":"orbOrbiCtx";
 var bar=document.getElementById(id);
 if(bar)return bar;
 var chat=document.getElementById(host==="page"?"orbiChatP":"orbiChat");
 if(!chat||!chat.parentNode)return null;
 bar=document.createElement("div");bar.id=id;bar.className="orb-orbi-ctx";
 chat.parentNode.insertBefore(bar,chat);
 return bar;
}
function paintOrbiCtx(){
 ["page","panel"].forEach(function(host){
  var bar=ensureCtxBar(host);if(!bar)return;
  var c=currentContext();
  if(!c){bar.style.display="none";bar.dataset.sig="";return;}
  var sig=c.where+"|"+c.qs.join("|")+"|"+(EN()?"en":"ar");
  bar.style.display="";
  if(bar.dataset.sig===sig)return;
  bar.dataset.sig=sig;
  bar.innerHTML='<div class="orb-ctx-where">'+esc(c.where)+"</div>"
   +'<div class="orb-ctx-actions">'
   +c.qs.map(function(q){return '<button type="button" data-orb-q="'+esc(q)+'">'+esc(q)+"</button>";}).join("")
   +"</div>";
  bar.querySelectorAll("[data-orb-q]").forEach(function(b){
   b.onclick=function(){askOrbi(host,b.dataset.orbQ);};
  });
 });
}
decorateLessonButtons();paintPrep();paintOrbiCtx();
setInterval(function(){ensureOpenWrapper();decorateLessonButtons();paintPrep();paintOrbiCtx();},1400);
try{
 new MutationObserver(function(){paintPrep();paintOrbiCtx();})
  .observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
}catch(e){}
window.__orbBookCore={map:MAP,shortAim:shortAim,context:function(){return ctx;}};
})();
