
"use strict";
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;

/* ================= 101: Centripetal force and circular motion ================= */
function txt(x,y,str,fill,size,anchor){
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" font-size="'+(size||13)
    +'" font-weight="700" fill="'+(fill||"#c9d4de")+'">'+str+'</text>';
}
EXPS.push({
 n:102,lab:"كهربية ومغناطيسية",lvl:1,spec:"elec",bookTag:"Floyd · AC",
 titleAr:"دوائر التيار المتردد: الممانعة والطور",
 titleEn:"AC Circuits: Impedance and Phase",
 goalAr:"تغذّي ملفًا مخفي الحث على التوالي مع مقاومة معلنة 100 Ω من مولد سعته المعلنة 5.0 V، وتغيّر التردد على درجات متباعدة وتقرأ سعة التيار على الأميتر وتكتبها بنفسك. ترسم مربع الممانعة الكلية مقابل مربع التردد فيخرج ميل الخط بمربع 2πL وجذره يعطي حث الملف، وتلاحظ على الأوسيلوسكوب طور التيار متأخرًا عن الجهد.",
 goalEn:"Feed a coil of hidden inductance in series with a stated 100 ohm resistor from a generator of stated amplitude 5.0 V, step the frequency over well-spread values, read the current amplitude on the ammeter and type it yourself. Plot squared total impedance against squared frequency so the slope is (2πL)² and its square root gives the coil inductance, watching on the oscilloscope the current phase lagging the voltage.",
 topicsAr:["المفاعلة الحثية XL = 2πfL","الممانعة الكلية في دائرة RL","طور التيار المتأخر عن الجهد","استخراج الحث من ميل خط"],
 formula:"Z^2 = R^2 + (2\\pi f L)^2 \\qquad \\tan\\varphi = \\dfrac{2\\pi f L}{R}",
 settings:[100,200,350,500,750,1000,1400,2000],setShort:"f",fmtX:function(x){return x+" Hz";},
 setTitleAr:"تردد المولد",setTitleEn:"Generator frequency",
 readTitle:"Current amplitude",readUnit:"mA",readMin:0,readMax:80,res:0.1,scatter:0.0022,
 samples:[
  {key:"a",Lmh:10,nameAr:"الملف أ",nameEn:"Coil A"},
  {key:"b",Lmh:22,nameAr:"الملف ب",nameEn:"Coil B"},
  {key:"c",Lmh:47,nameAr:"الملف ج",nameEn:"Coil C"}],
 trueRead:function(sm,x){var XL=2*Math.PI*x*sm.Lmh/1000;
   return 5.0/Math.sqrt(100*100+XL*XL)*1000;},
 pt:function(r){var Z=5.0/(r.read/1000);return{x:r.x*r.x/1e6,y:Z*Z/1000};},
 graph:{xAr:"مربع التردد f² (10⁶ Hz²)",xEn:"Frequency squared f² (10⁶ Hz²)",
   yAr:"مربع الممانعة Z² (10³ Ω²)",yEn:"Impedance squared Z² (10³ Ω²)",
   xMin:0,xMax:4.2,yMin:0,yMax:380,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : مربع الممانعة ضد مربع التردد",graphIntroEn:" : squared impedance against squared frequency",
 colsAr:["القياس","التردد f (Hz)","التيار I (mA)","الممانعة Z (Ω)","الحالة",""],
 colsEn:["Run","Frequency f (Hz)","Current I (mA)","Impedance Z (Ω)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(5.0/(r.read/1000)).toFixed(0)];},
 tableAr:"، والتردد من ضبطك والتيار من كتابتك أنت، والرسم مربع الممانعة ضد مربع التردد وميله مربع 2πL ومقطعه مربع المقاومة المعلنة.",
 tableEn:", the frequency from your setting and the current typed by you, the graph of squared impedance against squared frequency whose slope is (2 pi L) squared and intercept the stated resistance squared.",
 gateHintAr:"وزّع الترددات من 100 إلى 2000 هرتز حتى تكبر المفاعلة بوضوح فوق المقاومة.",
 gateHintEn:"Spread the frequencies from 100 to 2000 Hz so the reactance grows clearly above the resistance.",
 ariaAr:"مساحة عمل التيار المتردد: مولد دوال يغذّي مقاومة معلنة وملفًا مخفي الحث على التوالي، وأميتر يعرض سعة التيار، وأوسيلوسكوب يرسم الجهد والتيار وطورهما. شغّل الطاقة، واضبط التردد، واقرأ التيار واكتبه بالكيباد.",
 ariaEn:"The AC workspace: a function generator feeding a stated resistor and a coil of hidden inductance in series, an ammeter showing the current amplitude, and an oscilloscope drawing voltage, current and their phase. Switch the power on, set the frequency, read the current and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط تردد المولد، واقرأ سعة التيار على الأميتر واكتبها بالكيباد عند ستة ترددات مختلفة على الأقل، ولاحظ تأخر التيار عن الجهد على الأوسيلوسكوب.",
 hintEn:"Switch the power on, set the generator frequency, read the current amplitude on the ammeter and type it on the keypad at six different frequencies at least, watching the current lag the voltage on the oscilloscope.",
 keypadAr:"اقرأ سعة التيار على الأميتر الرقمي لأقرب 0.1 mA واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the current amplitude on the digital ammeter to the nearest 0.1 mA and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var XL=2*Math.PI*st.x*sm.Lmh/1000,phi=Math.atan2(XL,100);
   var amp=st.on?Math.min(1,(st.read||0)/50):0;
   var s="";
   s+=H.box(p,44,96,170,120,"GENERATOR","5.0 V · f = "+st.x+" Hz");
   s+=WK.knob({p:p,cx:129,cy:168,r:30,angle:-120+Math.log10(st.x/100)/Math.log10(20)*240,label:"FREQUENCY"});
   /* resistor + coil */
   s+=H.wire(214,140,258,140);
   s+='<g><rect x="258" y="126" width="74" height="28" rx="6" fill="url(#'+p+'-wood)" stroke="#0b0e11"/>'
     +'<text x="295" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#2b1d0e">100 Ω</text></g>';
   s+=H.wire(332,140,362,140);
   var coils="";for(var i=0;i<5;i++)coils+='<path d="M'+(362+i*22)+' 140 a11 11 0 0 1 22 0" fill="none" stroke="#e0a06a" stroke-width="4"/>';
   s+=coils+'<text x="417" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'+L(sm.nameAr,sm.nameEn)+" · L = ?</text>";
   s+=H.wire(472,140,520,140)+H.wire(520,140,520,250)+H.wire(520,250,129,250)+H.wire(129,250,129,216);
   s+=disp(p,44,286,210,104,"AMMETER · I",st.on?(st.read).toFixed(1):"— —","mA · LC 0.1 mA");
   s+=H.scope(p,286,262,300,150,"OSCILLOSCOPE · V / I",
     st.on?function(t){return Math.sin(t*4*Math.PI);}:null,"#f0b93e",
     st.on?function(t){return amp*Math.sin(t*4*Math.PI-phi);}:null,"#5ef2c0");
   s+='<text x="436" y="432" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'
     +(st.on?("φ = "+(phi*180/Math.PI).toFixed(0)+"° "+L("التيار متأخر","current lags")):L("الأوسيلوسكوب صامت","scope silent"))+'</text>';
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){
   /* y=Z²/1000, x=f²/1e6 -> slope = (2πL)² *1e6/1000 = (2πL)²*1000, L in H */
   var Lmh=Math.sqrt(Math.max(0,fit.slope)/1000)/(2*Math.PI)*1000;
   return{sym:"L",value:Lmh,unit:"mH",accepted:sm.Lmh};},
 xrows:function(fit,out,sm){return[
   ["ميل خط مربع الممانعة ضد مربع التردد","The slope of squared impedance against squared frequency",
    "slope = "+fit.slope.toFixed(2)+" (scaled)"],
   ["مقطع الخط، وهو مربع المقاومة المعلنة 100 Ω","The intercept, the stated 100 ohm resistance squared",
    "intercept = "+fit.inter.toFixed(2)+" ×10³ Ω²"],
   ["التعويض: الحث من جذر الميل على 2π","Substituting: inductance from the square root of the slope over 2 pi",
    "L = "+out.value.toFixed(2)+" mH"]];},
 explainAr:function(out,err,sm){return "غذّيت "+sm.nameAr+" على التوالي مع مقاومة معلنة 100 Ω من مولد 5.0 V، وقرأت سعة التيار وكتبتها بنفسك عند ستة ترددات مختلفة على الأقل. رسم مربع الممانعة ضد مربع التردد أعطى خطًا ميله مربع 2πL، فالحث المستخرج "+out.value.toFixed(2)+" mH ضد المقبول "+out.accepted+" mH بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: المفاعلة الحثية تكبر مع التردد، والتيار يتأخر عن الجهد بطور يكبر معها.";},
 explainEn:function(out,err,sm){return "You fed "+sm.nameEn.toLowerCase()+" in series with a stated 100 ohm resistor from a 5.0 V generator, reading and typing the current amplitude yourself at six different frequencies at least. Plotting squared impedance against squared frequency gave a line of slope (2 pi L) squared, so the extracted inductance is "+out.value.toFixed(2)+" mH against the accepted "+out.accepted+" mH, an error of "+err.toFixed(2)+" percent. The lesson: inductive reactance grows with frequency, and the current lags the voltage by a phase that grows with it.";},
 reportCols:{x:["التردد f (Hz)","Frequency f (Hz)"],read:["التيار I (mA)","Current I (mA)"]},
 instr:{
  aimAr:"استخراج حث ملف مخفي من ميل خط مربع الممانعة ضد مربع التردد في دائرة RL على التوالي، وملاحظة طور التيار المتأخر.",
  aimEn:"To extract the inductance of a hidden coil from the slope of squared impedance against squared frequency in a series RL circuit, observing the lagging current phase.",
  ideaAr:"الملف يقاوم تغير التيار بمفاعلة حثية XL = 2πfL تكبر مع التردد، وتجتمع مع المقاومة بفيثاغورس لا بالجمع المباشر لأن جهديهما متعامدان في الطور. لذلك مربع الممانعة خط مستقيم في مربع التردد، والتيار يتأخر عن الجهد بزاوية ظلها XL/R.",
  ideaEn:"A coil opposes current change with inductive reactance XL = 2 pi f L growing with frequency, combining with resistance by Pythagoras, not direct addition, because their voltages are in quadrature. Hence squared impedance is a straight line in squared frequency, and the current lags the voltage by an angle whose tangent is XL/R.",
  worksAr:"المولد سعته المعلنة 5.0 V والمقاومة المعلنة 100 Ω، والملف مخفي الحث. عند كل تردد تقرأ سعة التيار على الأميتر لأقرب 0.1 mA وتكتبها، والأوسيلوسكوب يرسم الجهد والتيار وطورهما حيًا.",
  worksEn:"The generator amplitude is stated 5.0 V and the resistor stated 100 ohm, the coil inductance hidden. At each frequency you read the current amplitude on the ammeter to the nearest 0.1 mA and type it, while the oscilloscope draws voltage, current and their phase live.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، والتردد من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب التيار كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, frequency from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the current as read.",
  stepsAr:["بدّل الملف من قائمة العينات في الدوك، وصفوف كل ملف محفوظة كما تركتها، وإكمال أي ملف واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعمل المولد والأميتر والأوسيلوسكوب.",
   "اضبط تردد المولد من الوسادات أو القائمة، ولاحظ على الأوسيلوسكوب تأخر موجة التيار عن موجة الجهد.",
   "اقرأ سعة التيار على الأميتر واكتبها بالكيباد، وكرر عند ستة ترددات مختلفة على الأقل موزعة من 100 إلى 2000 هرتز؛ فالتردد المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: مربع الممانعة ضد مربع التردد وخط ميله مربع 2πL، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the coil from the dock sample popover; every coil keeps its own preserved rows, and completing any one coil is enough.",
   "Switch the power on by tapping its switch in the scene until generator, ammeter and oscilloscope run.",
   "Set the generator frequency from the pads or the menu, and watch on the oscilloscope the current wave lagging the voltage wave.",
   "Read the current amplitude on the ammeter and type it on the keypad, repeating at six different frequencies at least spread from 100 to 2000 Hz; a repeated frequency is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: squared impedance against squared frequency with a line of slope (2 pi L) squared, then press the finish button."],
  extractAr:"من أرقامك أنت: الممانعة عند كل تردد هي 5.0 V مقسومة على تيارك، ومربعها ضد مربع التردد خط ميله مربع 2πL ومقطعه مربع المقاومة المعلنة، فالحث من جذر الميل، ويقارن بالمقبول ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: impedance at each frequency is 5.0 V divided by your current, its square against squared frequency a line of slope (2 pi L) squared and intercept the stated resistance squared, so inductance comes from the square root of the slope, compared with the accepted value with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: جمع المقاومة والمفاعلة جمعًا مباشرًا بدل فيثاغورس. ونسيان أن التيار يتأخر في الملف ويتقدم في المكثف. وقراءة التيار الفعال مكان السعة أو العكس دون انتباه، فالنسبة بينهما ثابتة لكن الخلط يفسد الممانعة. وتجميع الترددات في أول المدى حيث المفاعلة صغيرة بجانب المقاومة فلا يظهر الميل.",
  watchEn:"Common mistakes: adding resistance and reactance directly instead of by Pythagoras. Forgetting current lags in a coil and leads in a capacitor. Reading RMS current in place of amplitude or the reverse unnoticed; their ratio is fixed but mixing them corrupts the impedance. Crowding frequencies at the low end where reactance is small beside resistance so the slope never shows."},
 prep:{
  methodAr:["شغّل الطاقة واضبط تردد المولد.","اقرأ سعة التيار على الأميتر واكتبها بالكيباد، ولاحظ الطور على الأوسيلوسكوب.","كرر عند ستة ترددات متباعدة وارسم مربع الممانعة ضد مربع التردد واستخرج الحث من الميل."],
  methodEn:["Switch the power on and set the generator frequency.","Read the current amplitude on the ammeter and type it on the keypad, watching the phase on the oscilloscope.","Repeat at six spread frequencies, plot squared impedance against squared frequency and extract the inductance from the slope."],
  objAr:["فهم المفاعلة الحثية ونموها مع التردد.","جمع المقاومة والمفاعلة بفيثاغورس في الممانعة.","قراءة طور التيار المتأخر على الأوسيلوسكوب."],
  objEn:["Understand inductive reactance and its growth with frequency.","Combine resistance and reactance by Pythagoras into impedance.","Read the lagging current phase on the oscilloscope."],
  princAr:"مربع الممانعة في دائرة RL يساوي مربع المقاومة زائد مربع المفاعلة الحثية، والمفاعلة تتناسب مع التردد، فرسم مربع الممانعة ضد مربع التردد خط ميله مربع 2πL.",
  princEn:"Squared impedance in an RL circuit equals resistance squared plus inductive reactance squared, and reactance is proportional to frequency, so squared impedance against squared frequency is a line of slope (2 pi L) squared.",
  predQAr:"لو ضاعفت تردد المولد في دائرة RL، سعة التيار؟",
  predQEn:"If you double the generator frequency in an RL circuit, the current amplitude?",
  predOptsAr:["تتضاعف","تنقص لأن المفاعلة الحثية تكبر","تبقى كما هي"],
  predOptsEn:["Doubles","Falls because inductive reactance grows","Stays the same"],
  predVerdAr:["توقعك: تتضاعف. الملف يعاكس التغير الأسرع بمفاعلة أكبر، فالتيار ينقص لا يزيد.",
   "توقعك: تنقص، وهو الصواب: XL = 2πfL تتضاعف مع التردد فتكبر الممانعة وينقص التيار.",
   "توقعك: تبقى. ثبات التيار شأن المقاومة وحدها؛ الملف يجعل الدائرة حساسة للتردد."],
  predVerdEn:["Your prediction: doubles. The coil opposes faster change with larger reactance, so current falls, not rises.",
   "Your prediction: falls, and that is right: XL = 2 pi f L doubles with frequency, impedance grows and current falls.",
   "Your prediction: stays. Constant current belongs to resistance alone; the coil makes the circuit frequency-sensitive."],
  guideAr:"هدفك حث الملف من ميل رسم مربع الممانعة ضد مربع التردد، والتيار المتأخر على الأوسيلوسكوب شاهد الطور.",
  guideEn:"Your goal is the coil inductance from the slope of squared impedance against squared frequency, the lagging current on the oscilloscope witnessing the phase.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض للحث من جذر الميل.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for inductance from the square root of the slope."},
 theory:{
  sAr:"الملف لا يقاوم التيار نفسه بل تغيّره: كلما حاول التيار أن يتغير أسرع، دفع الملف بجهد معاكس أكبر، وهذا هو معنى المفاعلة الحثية XL = 2πfL التي تكبر مع التردد. في دائرة RL على التوالي يجتمع جهد المقاومة المتفق في الطور مع التيار وجهد الملف المتقدم عليه بربع دورة، فتكون الممانعة الكلية وتر مثلث قائم ضلعاه R وXL. في هذه التجربة تقيس التيار عند ترددات متباعدة وتستخرج حث ملف مخفي من ميل خط مربع الممانعة ضد مربع التردد، وترى طور التيار المتأخر على الأوسيلوسكوب.",
  sEn:"A coil resists not current itself but its change: the faster the current tries to change, the harder the coil pushes back, which is the meaning of inductive reactance XL = 2 pi f L growing with frequency. In a series RL circuit the resistor voltage, in phase with the current, combines with the coil voltage, a quarter cycle ahead, so total impedance is the hypotenuse of a right triangle of sides R and XL. In this experiment you measure current at spread frequencies and extract a hidden coil's inductance from the slope of squared impedance against squared frequency, watching the lagging current phase on the oscilloscope.",
  fx:"Z = \\sqrt{R^2 + (2\\pi f L)^2} \\qquad I = \\dfrac{V}{Z} \\qquad \\tan\\varphi = \\dfrac{2\\pi f L}{R}",
  fpAr:"الممانعة جذر مجموع مربعي المقاومة والمفاعلة الحثية، والتيار الجهد على الممانعة، وظل زاوية الطور المفاعلة على المقاومة",
  fpEn:"Impedance is the square root of resistance squared plus inductive reactance squared, current is voltage over impedance, and the tangent of the phase angle is reactance over resistance",
  dAr:"سعة جهد المولد معلنة 5.0 V والمقاومة معلنة 100 Ω، وحث الملف مخفي حتى الاستخراج. التيار يُقرأ سعةً على الأميتر لأقرب 0.1 mA. زاوية الطور φ هي تأخر التيار عن الجهد، صفر عند تردد صفر وتقترب من 90 درجة حين تهيمن المفاعلة. ملفات العينات الثلاثة حثها مخفي، وإكمال أي ملف واحد يحقق الهدف.",
  dEn:"Generator voltage amplitude is stated 5.0 V and the resistor stated 100 ohm, the coil inductance hidden until extraction. Current is read as amplitude on the ammeter to the nearest 0.1 mA. The phase angle phi is the current lag behind voltage, zero at zero frequency and approaching 90 degrees when reactance dominates. The three sample coils hide their inductance, and completing any one coil meets the goal.",
  derAr:"اشتقاق الخط: من قانون أوم للمتردد Z = V/I، وبتربيع طرفي علاقة الممانعة Z² = R² + (2πL)²f². هذه معادلة خط مستقيم في المتغير f²: المقطع R² معلوم من المقاومة المعلنة فيصلح شاهدًا على سلامة القياس، والميل (2πL)² فيخرج الحث من جذره مقسومًا على 2π. التربيع هنا ليس حيلة رسم بل نتيجة تعامد الطورين، وهو ما يجعل الجمع فيثاغورسيًا لا حسابيًا.",
  derEn:"Deriving the line: from the AC Ohm law Z = V/I, and squaring the impedance relation gives Z squared = R squared + (2 pi L) squared f squared. This is a straight line in the variable f squared: the intercept R squared is known from the stated resistor and witnesses the measurement's soundness, and the slope is (2 pi L) squared, so inductance comes from its square root over 2 pi. The squaring is no plotting trick but the result of quadrature phases, which makes the combination Pythagorean, not arithmetic.",
  expAr:"مثال محلول خطوة بخطوة: ملف حثه 22 mH مع مقاومة 100 Ω ومولد 5.0 V. عند 1000 Hz المفاعلة XL = 2π×1000×0.022 ≈ 138 Ω، والممانعة جذر(100² + 138²) ≈ 170 Ω، والتيار 5.0/170 ≈ 29.4 mA، وزاوية الطور ظلها 138/100 فتساوي نحو 54 درجة تأخرًا. وعند 100 Hz المفاعلة 13.8 Ω فقط فالتيار نحو 49.5 mA والطور نحو 8 درجات: الملف شبه غائب عند التردد المنخفض ومهيمن عند العالي.",
  expEn:"Worked example, step by step: a 22 mH coil with a 100 ohm resistor and 5.0 V generator. At 1000 Hz the reactance XL = 2 pi ×1000×0.022 ≈ 138 ohm, impedance sqrt(100² + 138²) ≈ 170 ohm, current 5.0/170 ≈ 29.4 mA, and the phase angle has tangent 138/100, about 54 degrees of lag. At 100 Hz the reactance is only 13.8 ohm, so current is about 49.5 mA and phase about 8 degrees: the coil is nearly absent at low frequency and dominant at high.",
  aAr:"افتراضات النموذج وحدوده: الملف مثالي بلا مقاومة أومية في سلكه ولا سعة شاردة بين لفاته، والمولد جيبي نقي سعته ثابتة مع التردد. عند ترددات عالية جدًا تظهر السعة الشاردة ويرن الملف معها فينهار النموذج، وعند تيارات كبيرة يسخن السلك وتتغير مقاومته. مدى التجربة 100 إلى 2000 هرتز داخل منطقة صدق النموذج.",
  aEn:"Assumptions and limits: the coil is ideal, with no ohmic resistance in its wire and no stray capacitance between turns, and the generator is a pure sine of frequency-independent amplitude. At very high frequencies stray capacitance appears and resonates with the coil, collapsing the model, and at large currents the wire heats and its resistance changes. The experiment range 100 to 2000 Hz lies inside the model's honest region.",
  mAr:"أخطاء شائعة: جمع R وXL جمعًا مباشرًا فيخرج تيار أصغر من الحقيقة. والظن أن التيار يتقدم في الملف كما في المكثف، والصحيح أنه يتأخر. وخلط السعة بالقيمة الفعالة. وتجميع الترددات عند الطرف المنخفض حيث لا تكاد المفاعلة تُرى بجانب المقاومة.",
  mEn:"Common mistakes: adding R and XL directly, giving a current smaller than truth. Thinking current leads in a coil as in a capacitor; it lags. Mixing amplitude with RMS value. Crowding frequencies at the low end where reactance is barely visible beside resistance."},
 quiz:[
  ["ملف حثه 22 mH عند تردد 1000 Hz، مفاعلته الحثية تقريبًا؟",["138 Ω","22 Ω","1000 Ω"],0,"XL = 2πfL = 2π×1000×0.022 ≈ 138 Ω."],
  ["في دائرة RL، التيار بالنسبة لجهد المصدر؟",["متقدم عليه","متأخر عنه","متفق معه دائمًا"],1,"جهد الملف يتقدم على التيار بربع دورة، فيتأخر التيار عن جهد المصدر بزاوية ظلها XL/R."],
  ["مقاومة 100 Ω ومفاعلة 138 Ω على التوالي، الممانعة الكلية؟",["238 Ω","170 Ω","38 Ω"],1,"الممانعة وتر مثلث قائم: جذر(100²+138²) ≈ 170 Ω، لا الجمع المباشر."],
  ["مقاومة 100 Ω ومفاعلة حثية 100 Ω على التوالي. المعاوقة وزاوية الطور؟", ["141 Ω و45°", "200 Ω و45°", "141 Ω و90°"], 0, "Z = √(R²+XL²) = √20000 ≈ 141 Ω، وtan φ = XL/R = 1 فالزاوية 45°."],
  ["عند مضاعفة التردد في دائرة RL على التوالي، المفاعلة الحثية؟", ["تتضاعف", "تنتصف", "تبقى ثابتة"], 0, "XL = 2πfL تتناسب طرديًا مع التردد."]],
 quizEn:[
  ["A 22 mH coil at 1000 Hz has inductive reactance about?",["138 ohm","22 ohm","1000 ohm"],0,"XL = 2 pi f L = 2 pi ×1000×0.022 ≈ 138 ohm."],
  ["In an RL circuit, the current relative to the source voltage?",["Leads it","Lags it","Always in phase with it"],1,"Coil voltage leads current by a quarter cycle, so current lags source voltage by an angle of tangent XL/R."],
  ["A 100 ohm resistance and 138 ohm reactance in series give total impedance?",["238 ohm","170 ohm","38 ohm"],1,"Impedance is the hypotenuse: sqrt(100²+138²) ≈ 170 ohm, not direct addition."],
  ["A 100 Ω resistor in series with 100 Ω inductive reactance. Impedance and phase?", ["141 Ω and 45°", "200 Ω and 45°", "141 Ω and 90°"], 0, "Z = √(R²+XL²) = √20000 ≈ 141 Ω, and tan φ = XL/R = 1 so φ = 45°."],
  ["Doubling the frequency in a series RL circuit makes the inductive reactance?", ["Double", "Halve", "Stay the same"], 0, "XL = 2πfL is proportional to frequency."]],
 choice:{q:"دائرة RL مقاومتها 100 Ω ومفاعلتها 100 Ω. زاوية طور التيار المتأخر؟",opts:["45 درجة","90 درجة","0 درجة"],ans:0,
  ex:"ظل زاوية الطور = XL/R = 1، فالزاوية 45 درجة تأخرًا."},
 choiceEn:{q:"An RL circuit has resistance 100 ohm and reactance 100 ohm. The current lag angle is?",opts:["45 degrees","90 degrees","0 degrees"],ans:0,
  ex:"Tangent of the phase angle = XL/R = 1, so the angle is 45 degrees of lag."}
});
})();
