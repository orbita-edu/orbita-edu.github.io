
"use strict";
/* ============================================================
   EXPERIMENTS 111-120 (roadmap batch 2, built 2026-12-12):
   ten real benches on the same shared workspace room engine
   as 101-110 (ORB_WAVE_ENGINE via window.__ORB101.makeSpec):
   three samples with hidden true values, a stated setting
   stepped by hand, an instrument display that is the only
   reading source, typed readings recorded exactly as typed,
   named exclusion causes, graph + extraction, grading /100.
   111-112 Hecht optics, 113-115 Cengel thermodynamics,
   116-119 Serway mechanics and waves, 120 capstone product.
   Physics audit (careful learner, all settings, 200 seeds):
   worst extraction error per bench is recomputed in the
   build verification and stays inside the full-marks band.
   ============================================================ */
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;
function txt(x,y,s,fill,size,anchor){
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" font-size="'+(size||12)+'" font-weight="700" fill="'+(fill||"#c9d4de")+'">'+s+'</text>';
}

/* ================= 111: Fibre optics — NA and attenuation ================= */
EXPS.push({
 n:114,lab:"حرارة وخواص المادة",lvl:1,spec:"heat",bookTag:"Cengel · Refrigeration",
 titleAr:"دورة تبريد بضغط البخار عمليًا",
 titleEn:"Vapour-Compression Refrigeration in Practice",
 goalAr:"تشغّل وحدة تبريد: تغيّر حمل التبريد المطلوب سحبه من الحيز البارد على درجات متباعدة وتقرأ قدرة الضاغط الكهربائية على العداد وتكتبها بنفسك. ترسم قدرة الضاغط مقابل حمل التبريد فيخرج مقلوب ميل الخط بمعامل الأداء الحدي COP عند تغيّر الحمل، وتقارنه بالمقبول لها وبحد كارنو للثلاجة بين حرارتي الحيز والوسط المعلنتين.",
 goalEn:"Run a refrigeration unit: step the cooling load to be removed from the cold space over well-spread values, read the compressor electric power on the meter and type it yourself. Plot compressor power against cooling load so the reciprocal of the slope gives the marginal COP as load changes, compared with the accepted value and the Carnot refrigerator limit between the stated cold-space and surroundings temperatures.",
 topicsAr:["مكونات دورة ضغط البخار الأربعة","معامل الأداء COP ولماذا يتجاوز واحدًا","حد كارنو للثلاجة","الخنق في صمام التمدد"],
 formula:"COP = \\dfrac{Q_L}{W} \\qquad COP_{Carnot} = \\dfrac{T_L}{T_H-T_L}",
 settings:[1,2,3,4,5,6,7],setShort:"QL",fmtX:function(x){return x.toFixed(1)+" kW";},
 setTitleAr:"حمل التبريد المسحوب",setTitleEn:"Cooling load removed",
 readTitle:"Compressor power",readUnit:"kW",readMin:0,readMax:4,res:0.01,scatter:0.004,
 samples:[
  {key:"a",cop:2.6,nameAr:"الوحدة أ",nameEn:"Unit A"},
  {key:"b",cop:3.2,nameAr:"الوحدة ب",nameEn:"Unit B"},
  {key:"c",cop:3.8,nameAr:"الوحدة ج",nameEn:"Unit C"}],
 trueRead:function(sm,x){return x/sm.cop+0.05;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"حمل التبريد QL (kW)",xEn:"Cooling load QL (kW)",
   yAr:"قدرة الضاغط W (kW)",yEn:"Compressor power W (kW)",
   xMin:0,xMax:8,yMin:0,yMax:3,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);}},
 graphIntroAr:" : قدرة الضاغط ضد حمل التبريد",graphIntroEn:" : compressor power against cooling load",
 colsAr:["القياس","حمل التبريد (kW)","قدرة الضاغط (kW)","الحرارة المطرودة (kW)","الحالة",""],
 colsEn:["Run","Cooling load (kW)","Compressor power (kW)","Heat rejected (kW)","Status",""],
 rowCells:function(r,i){return[i+1,r.x.toFixed(1),r.read.toFixed(2),(r.x+r.read).toFixed(2)];},
 tableAr:"، وحمل التبريد من ضبطك وقدرة الضاغط من كتابتك أنت، والرسم قدرة الضاغط ضد حمل التبريد ومقلوب ميله معامل الأداء.",
 tableEn:", the cooling load from your setting and the compressor power typed by you, the graph of compressor power against cooling load whose reciprocal slope is the coefficient of performance.",
 gateHintAr:"وزّع أحمال التبريد من 1 إلى 7 كيلوواط حتى يثبت ميل خط الضاغط.",
 gateHintEn:"Spread the cooling loads from 1 to 7 kW so the compressor line slope is pinned.",
 ariaAr:"مساحة عمل التبريد: ضاغط ومكثف وصمام تمدد ومبخر حول حيز بارد وعداد قدرة ضاغط. شغّل الطاقة، واضبط حمل التبريد، واقرأ قدرة الضاغط واكتبها بالكيباد.",
 ariaEn:"The refrigeration workspace: compressor, condenser, expansion valve and evaporator around a cold space with a compressor power meter. Switch the power on, set the cooling load, read the compressor power and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط حمل التبريد، واقرأ قدرة الضاغط واكتبها بالكيباد عند ستة أحمال مختلفة على الأقل.",
 hintEn:"Switch the power on, set the cooling load, read the compressor power and type it on the keypad at six different loads at least.",
 keypadAr:"اقرأ قدرة الضاغط الكهربائية على العداد الرقمي لأقرب 0.01 kW واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the compressor electric power on the digital meter to the nearest 0.01 kW and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var flow=st.on?0.95:0.3;
   s+=H.box(p,60,110,160,100,"EVAPORATOR","cold space 4 °C");
   s+='<path d="M90 185 q15 -18 30 0 q15 18 30 0 q15 -18 30 0" fill="none" stroke="#7ec8ff" stroke-width="4" opacity="'+flow+'"/>';
   s+=H.box(p,330,110,160,100,"COMPRESSOR","work in");
   s+='<circle cx="410" cy="160" r="25" fill="none" stroke="#f0b93e" stroke-width="4" opacity="'+flow+'"/>'
     +'<path d="M410 135 L410 185 M385 160 L435 160" stroke="#f0b93e" stroke-width="4" opacity="'+flow+'"/>';
   s+=H.box(p,330,270,160,90,"CONDENSER","room 32 °C");
   s+=H.box(p,60,270,160,90,"EXPANSION VALVE","throttling");
   s+='<path d="M220 140 L330 140" stroke="#7ec8ff" stroke-width="5" opacity="'+flow+'"/>'
     +'<path d="M410 210 L410 270" stroke="#ff7a6e" stroke-width="5" opacity="'+flow+'"/>'
     +'<path d="M330 315 L220 315" stroke="#f0b93e" stroke-width="5" opacity="'+flow+'"/>'
     +'<path d="M140 270 L140 210" stroke="#7ec8ff" stroke-width="5" opacity="'+flow+'"/>';
   s+=txt(275,128,"QL = "+st.x.toFixed(1)+" kW","#7ec8ff",13);
   s+=txt(275,300,L("حرارة مطرودة للغرفة","heat rejected to room"),"#ff9a8a",11);
   s+=disp(p,520,250,170,104,"COMPRESSOR · W",st.on?st.read.toFixed(2):"— —","kW · LC 0.01 kW");
   s+=txt(605,140,L(sm.nameAr,sm.nameEn),"#c9d4de",13);
   s+=txt(605,166,L("حد كارنو يُحسب في الاستخراج","Carnot limit at extraction"),"#9fb0bd",12);
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"COP",value:1/fit.slope,unit:"",accepted:sm.cop};},
 xrows:function(fit,out,sm){return[
   ["ميل خط قدرة الضاغط ضد حمل التبريد","The slope of compressor power against cooling load","slope = "+fit.slope.toFixed(4)],
   ["مقطع الخط، وهو استهلاك ثابت للمراوح والتحكم","The intercept, fixed fan and control consumption","intercept = "+fit.inter.toFixed(3)+" kW"],
   ["التعويض: معامل الأداء مقلوب الميل ونسبته من حد كارنو 9.9","Substituting: COP is the reciprocal slope and its fraction of the 9.9 Carnot limit","COP = "+out.value.toFixed(2)+" = "+(out.value/9.9*100).toFixed(0)+" % of Carnot"]];},
 explainAr:function(out,err,sm){return "شغّلت "+sm.nameAr+" عند ستة أحمال تبريد مختلفة على الأقل وقرأت قدرة الضاغط وكتبتها بنفسك. رسم قدرة الضاغط ضد حمل التبريد أعطى خطًا مقلوب ميله معامل الأداء "+out.value.toFixed(2)+" ضد المقبول "+out.accepted.toFixed(1)+" بنسبة خطأ "+err.toFixed(2)+" بالمئة، وهو دون حد كارنو 9.9 بين 4 و32 درجة. الدرس: معامل الأداء يتجاوز واحدًا لأن الوحدة تنقل حرارة لا تصنع برودة، والحرارة المطرودة للغرفة هي المسحوبة زائد شغل الضاغط.";},
 explainEn:function(out,err,sm){return "You ran "+sm.nameEn.toLowerCase()+" at six different cooling loads at least, reading and typing the compressor power yourself. Plotting compressor power against cooling load gave a line whose reciprocal slope is the COP "+out.value.toFixed(2)+" against the accepted "+out.accepted.toFixed(1)+", an error of "+err.toFixed(2)+" percent, below the 9.9 Carnot limit between 4 and 32 degrees. The lesson: COP exceeds one because the unit moves heat rather than manufacturing cold, and heat rejected to the room is the removed heat plus compressor work.";},
 reportCols:{x:["حمل التبريد (kW)","Cooling load (kW)"],read:["قدرة الضاغط (kW)","Compressor power (kW)"]},
 instr:{
  aimAr:"استخراج معامل أداء وحدة تبريد بضغط البخار من مقلوب ميل خط قدرة الضاغط ضد حمل التبريد.",
  aimEn:"To extract a vapour-compression unit COP from the reciprocal slope of compressor power against cooling load.",
  ideaAr:"الثلاجة مضخة حرارة: وسيط التبريد يتبخر في المبخر ساحبًا حرارة الحيز البارد، والضاغط يرفع ضغطه وحرارته بشغل كهربائي، والمكثف يطرد الحرارة إلى الغرفة، وصمام التمدد يخنقه فيبرد فجأة ويعود للمبخر. معامل الأداء نسبة الحرارة المسحوبة إلى الشغل، ويتجاوز واحدًا لأنه نقل لا تحويل.",
  ideaEn:"A refrigerator is a heat pump: refrigerant evaporates in the evaporator taking heat from the cold space, the compressor raises its pressure and temperature with electric work, the condenser rejects heat to the room, and the expansion valve throttles it so it suddenly cools and returns to the evaporator. COP is heat removed over work, exceeding one because it is transport, not conversion.",
  worksAr:"حرارة الحيز البارد المعلنة 4 درجات وحرارة الغرفة المعلنة 32 درجة، فحد كارنو للثلاجة 277/(305−277) يساوي نحو 9.9. عند كل حمل تبريد تقرأ قدرة الضاغط لأقرب 0.01 kW وتكتبها، والمقطع الصغير استهلاك مراوح وتحكم ثابت.",
  worksEn:"Cold-space temperature is stated 4 degrees and room 32 degrees, so the Carnot refrigerator limit 277/(305−277) is about 9.9. At each cooling load you read the compressor power to the nearest 0.01 kW and type it; the small intercept is fixed fan and control consumption.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وحمل التبريد من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب قدرة الضاغط كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, cooling load from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the compressor power as read.",
  stepsAr:["بدّل الوحدة من قائمة العينات في الدوك، وصفوف كل وحدة محفوظة كما تركتها، وإكمال أي وحدة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعمل الضاغط ويعرض عداد قدرته قراءته.",
   "اضبط حمل التبريد من الوسادات أو القائمة، ولاحظ الحرارة المطرودة للغرفة أكبر من المسحوبة بشغل الضاغط.",
   "اقرأ قدرة الضاغط واكتبها بالكيباد، وكرر عند ستة أحمال مختلفة على الأقل موزعة من 1 إلى 7 كيلوواط؛ فالحمل المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: قدرة الضاغط ضد حمل التبريد وخط مقلوب ميله معامل الأداء، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the unit from the dock sample popover; every unit keeps its own preserved rows, and completing any one unit is enough.",
   "Switch the power on by tapping its switch in the scene until the compressor runs and its power meter shows its reading.",
   "Set the cooling load from the pads or the menu, noticing heat rejected to the room exceeds the removed heat by the compressor work.",
   "Read the compressor power and type it on the keypad, repeating at six different loads at least spread from 1 to 7 kW; a repeated load is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: compressor power against cooling load with a line whose reciprocal slope is the COP, then press the finish button."],
  extractAr:"من أرقامك أنت: خط قدرة الضاغط ضد حمل التبريد ميله مقلوب معامل الأداء ومقطعه استهلاك ثابت، ويقارن المعامل بالمقبول لهذه الوحدة وبحد كارنو 9.9 ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the compressor power against cooling load line has slope the reciprocal COP and intercept fixed consumption; COP is compared with the accepted value for this unit and the 9.9 Carnot limit, with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: اعتبار معامل أداء أكبر من واحد كفاءة فوق مئة بالمئة مخالفة لحفظ الطاقة، وهو نسبة نقل لا تحويل. وحساب حد كارنو بالمئوية. ونسيان أن الحرارة المطرودة تساوي المسحوبة زائد الشغل، فالثلاجة تسخّن الغرفة أكثر مما تبرّد الحيز. وفتح باب الثلاجة لتبريد المطبخ وهو يسخّنه صافيًا.",
  watchEn:"Common mistakes: taking COP above one as efficiency over a hundred percent violating energy conservation; it is a transport ratio, not conversion. Computing the Carnot limit in Celsius. Forgetting rejected heat equals removed heat plus work, so the fridge heats the room more than it cools the space. Opening the fridge door to cool the kitchen, which net heats it."},
 prep:{
  methodAr:["شغّل الطاقة واضبط حمل التبريد.","اقرأ قدرة الضاغط على العداد واكتبها بالكيباد.","كرر عند ستة أحمال متباعدة وارسم قدرة الضاغط ضد الحمل واستخرج COP من مقلوب الميل."],
  methodEn:["Switch the power on and set the cooling load.","Read the compressor power on the meter and type it on the keypad.","Repeat at six spread loads, plot compressor power against load and extract COP from the reciprocal slope."],
  objAr:["تتبع دورة ضغط البخار في مكوناتها الأربعة.","فهم معامل الأداء ولماذا يتجاوز واحدًا.","مقارنة COP حقيقي بحد كارنو للثلاجة."],
  objEn:["Trace the vapour-compression cycle through its four components.","Understand COP and why it exceeds one.","Compare a real COP with the Carnot refrigerator limit."],
  princAr:"قدرة الضاغط تساوي حمل التبريد على معامل الأداء زائد استهلاك ثابت، فرسمها ضد الحمل خط ميله مقلوب المعامل، والمعامل دون حد كارنو دائمًا.",
  princEn:"Compressor power equals cooling load over COP plus fixed consumption, so plotting it against load is a line of reciprocal-COP slope, COP always below the Carnot limit.",
  predQAr:"وحدة تبريد معامل أدائها 3 تسحب 6 kW من الحيز البارد. قدرة ضاغطها والحرارة المطرودة؟",
  predQEn:"A unit of COP 3 removes 6 kW from the cold space. Compressor power and rejected heat?",
  predOptsAr:["2 kW شغلًا و8 kW مطرودة","2 kW شغلًا و4 kW مطرودة","18 kW شغلًا"],
  predOptsEn:["2 kW work and 8 kW rejected","2 kW work and 4 kW rejected","18 kW work"],
  predVerdAr:["توقعك: 2 و8، وهو الصواب: الشغل الحمل على المعامل، والمطرودة المسحوبة زائد الشغل.",
   "توقعك: مطرودة أقل من المسحوبة. حفظ الطاقة يفرض المطرودة تساوي المسحوبة زائد الشغل، فهي أكبر دائمًا.",
   "توقعك: شغل 18. المعامل نسبة مسحوب إلى شغل، فالشغل قسمة لا ضرب."],
  predVerdEn:["Your prediction: 2 and 8, and that is right: work is load over COP, rejected is removed plus work.",
   "Your prediction: rejected less than removed. Energy conservation imposes rejected equals removed plus work, always greater.",
   "Your prediction: 18 kW work. COP is removed over work, so work is division, not multiplication."],
  guideAr:"هدفك معامل أداء وحدة التبريد من مقلوب ميل رسم قدرة الضاغط ضد حمل التبريد، وحد كارنو 9.9 سقفه النظري.",
  guideEn:"Your goal is the refrigeration unit COP from the reciprocal slope of compressor power against cooling load, the 9.9 Carnot limit its theoretical ceiling.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لمعامل الأداء ونسبته من حد كارنو.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for COP and its fraction of the Carnot limit."},
 theory:{
  sAr:"الثلاجة لا تصنع البرودة، بل تنقل الحرارة من مكان بارد إلى مكان أسخن ضد اتجاهها الطبيعي، وثمن النقل شغل الضاغط. وسيط التبريد يتبخر عند ضغط منخفض في المبخر ساحبًا حرارة الحيز، ثم يضغطه الضاغط فيسخن، فيطرد حرارته في المكثف إلى الغرفة ويتكثف، ثم يخنقه صمام التمدد فينخفض ضغطه وحرارته فجأة ويعود للمبخر. معامل الأداء يقيس جودة هذا النقل: كم كيلوواط حرارة تُسحب مقابل كل كيلوواط شغل، وهو أكبر من واحد في كل ثلاجة سليمة دون أي مخالفة لحفظ الطاقة.",
  sEn:"A refrigerator does not manufacture cold; it moves heat from a cold place to a hotter one against its natural direction, the price of transport being compressor work. Refrigerant evaporates at low pressure in the evaporator taking heat from the space, the compressor squeezes it hot, it rejects heat in the condenser to the room and condenses, then the expansion valve throttles it so pressure and temperature suddenly drop and it returns to the evaporator. COP measures this transport quality: how many kilowatts of heat are removed per kilowatt of work, above one in every sound refrigerator with no violation of energy conservation.",
  fx:"COP = \\dfrac{Q_L}{W} \\qquad Q_H = Q_L + W \\qquad COP_{Carnot} = \\dfrac{T_L}{T_H-T_L}",
  fpAr:"معامل الأداء الحرارة المسحوبة على الشغل، والحرارة المطرودة المسحوبة زائد الشغل، وحد كارنو حرارة الحيز المطلقة على فرق حرارتي الغرفة والحيز",
  fpEn:"COP is heat removed over work, rejected heat is removed plus work, and the Carnot limit is cold-space absolute temperature over the room-to-space temperature difference",
  dAr:"حرارة الحيز البارد معلنة 4 درجات أي 277 كلفن وحرارة الغرفة معلنة 32 درجة أي 305 كلفن، فحد كارنو نحو 9.9. قدرة الضاغط تُقرأ لأقرب 0.01 kW. معامل أداء الوحدة مخفي حتى الاستخراج ويختلف بين الوحدات الثلاث، وإكمال أي وحدة واحدة يحقق الهدف. المقطع الصغير في الخط استهلاك مراوح وتحكم ثابت لا يتناسب مع الحمل.",
  dEn:"Cold-space temperature is stated 4 degrees, 277 kelvin, and room 32 degrees, 305 kelvin, so the Carnot limit is about 9.9. Compressor power is read to the nearest 0.01 kW. Unit COP is hidden until extraction and differs among the three units, and completing any one unit meets the goal. The small intercept is fixed fan and control consumption not proportional to load.",
  derAr:"اشتقاق حد كارنو للثلاجة: الإنتروبيا المسحوبة من الحيز البارد مع حرارته يجب أن تُطرد على الأقل إلى الغرفة مع الحرارة المطرودة، ومن هذا القيد مع حفظ الطاقة يخرج أن الشغل الأدنى لنقل حرارة معينة يتناسب مع فرق الحرارتين على حرارة الحيز المطلقة. كلما صغُر الفرق بين الحيز والغرفة ارتفع الحد، ولهذا تكييف غرفة قريبة من حرارة الخارج أرخص من تجميد عميق في صيف حار.",
  derEn:"Deriving the Carnot refrigerator limit: entropy removed from the cold space with its heat must be rejected at least to the room with the rejected heat, and from this constraint with energy conservation the minimum work to move a given heat is proportional to the temperature difference over the cold-space absolute temperature. The smaller the space-to-room difference, the higher the limit, which is why air-conditioning a room near outdoor temperature is cheaper than deep freezing in a hot summer.",
  expAr:"مثال محلول خطوة بخطوة: وحدة معاملها 3.2 واستهلاكها الثابت 0.05 kW. عند حمل تبريد 4 kW قدرة الضاغط 4/3.2 + 0.05 = 1.30 kW، والحرارة المطرودة للغرفة 5.30 kW. وعند حمل 7 kW القدرة 2.24 kW. الميل بين النقطتين (2.24−1.30)/3 = 0.3125 ومقلوبه 3.2 وهو المعامل نفسه، بينما نسبة نقطة واحدة 4/1.30 = 3.08 تقلل منه بخلط الاستهلاك الثابت.",
  expEn:"Worked example, step by step: a unit of COP 3.2 and fixed consumption 0.05 kW. At 4 kW cooling load compressor power is 4/3.2 + 0.05 = 1.30 kW, and heat rejected to the room is 5.30 kW. At 7 kW load power is 2.24 kW. The slope between the points (2.24−1.30)/3 = 0.3125, whose reciprocal is 3.2, the COP itself, while one point ratio 4/1.30 = 3.08 understates it by mixing fixed consumption.",
  aAr:"افتراضات النموذج وحدوده: معامل أداء ثابت مع الحمل وحرارتا حيز وغرفة ثابتتان، وفي الحقيقة يتغير المعامل مع حرارة الخارج وحمل الباب المفتوح واتساخ المكثف. وصمام التمدد خنق لاعكوسي يضيع جزءًا من إمكان الشغل، واستبداله بتوربينة صغيرة ممكن نظريًا وغير اقتصادي عمليًا في الأحجام الصغيرة. النموذج صادق في رسالته: النقل لا الصنع، والمطرودة أكبر من المسحوبة.",
  aEn:"Assumptions and limits: COP constant with load and space and room temperatures fixed, while in truth COP changes with outdoor temperature, door-opening load and condenser fouling. The expansion valve is irreversible throttling wasting part of the work potential; replacing it with a small turbine is possible in theory and uneconomic in small sizes. The model is honest in its message: transport, not manufacture, and rejected exceeds removed.",
  mAr:"أخطاء شائعة: معامل أداء فوق واحد يعني كفاءة مستحيلة. وحد كارنو بالمئوية. والظن أن الثلاجة المفتوحة تبرّد المطبخ، وهي تسخّنه صافيًا بقدرة ضاغطها كلها. ونسيان أن اتساخ مكثف الثلاجة يرفع حرارة الطرد فينقص المعامل وترتفع الفاتورة.",
  mEn:"Common mistakes: COP above one means impossible efficiency. Carnot limit in Celsius. Thinking an open fridge cools the kitchen; it net heats it by its whole compressor power. Forgetting that a fouled fridge condenser raises rejection temperature, lowering COP and raising the bill."},
 quiz:[
  ["وحدة معامل أدائها 3.2 تسحب 6.4 kW. قدرة ضاغطها بلا استهلاك ثابت؟",["2.0 kW","20.5 kW","3.2 kW"],0,"الشغل = الحمل على المعامل = 6.4/3.2 = 2.0 kW."],
  ["حد كارنو لثلاجة حيزها 277 كلفن وغرفتها 305 كلفن؟",["نحو 9.9","نحو 0.1","نحو 28"],0,"277/(305−277) = 277/28 يساوي نحو 9.9."],
  ["ليه معامل الأداء أكبر من واحد لا يخالف حفظ الطاقة؟",["لأنه يقيس نقل حرارة لا تحويلها، والمطرودة تساوي المسحوبة زائد الشغل","لأن الطاقة تُخلق في الضاغط","لأنه خطأ قياس"],0,"الحرارة المنقولة موجودة أصلًا في الحيز، والشغل ثمن نقلها فقط."],
  ["حرارة مسحوبة QL = 3 kW وشغل ضاغط 1 kW. معامل الأداء؟", ["3", "0.33", "4"], 0, "COP = QL/W = 3/1 = 3."],
  ["الحرارة المطرودة في المكثف QH تساوي؟", ["QL + W", "QL − W", "W − QL"], 0, "حفظ الطاقة: QH = QL + W."]],
 quizEn:[
  ["A unit of COP 3.2 removes 6.4 kW. Compressor power with no fixed consumption?",["2.0 kW","20.5 kW","3.2 kW"],0,"Work = load over COP = 6.4/3.2 = 2.0 kW."],
  ["Carnot limit for a fridge of space 277 kelvin and room 305 kelvin?",["About 9.9","About 0.1","About 28"],0,"277/(305−277) = 277/28 is about 9.9."],
  ["Why does COP above one not violate energy conservation?",["It measures heat transport, not conversion, and rejected equals removed plus work","Energy is created in the compressor","It is a measurement error"],0,"The transported heat already exists in the space; work is only the transport price."],
  ["Heat removed QL = 3 kW, compressor work 1 kW. COP?", ["3", "0.33", "4"], 0, "COP = QL/W = 3/1 = 3."],
  ["Heat rejected at the condenser QH equals?", ["QL + W", "QL − W", "W − QL"], 0, "Energy conservation: QH = QL + W."]],
 choice:{q:"ثلاجة معامل أدائها 2.6 تسحب 5.2 kW من الحيز. الحرارة المطرودة للغرفة؟",opts:["7.2 kW","5.2 kW","2.0 kW"],ans:0,
  ex:"الشغل 5.2/2.6 = 2.0 kW والمطرودة 5.2 + 2.0 = 7.2 kW."},
 choiceEn:{q:"A fridge of COP 2.6 removes 5.2 kW from the space. Heat rejected to the room?",opts:["7.2 kW","5.2 kW","2.0 kW"],ans:0,
  ex:"Work 5.2/2.6 = 2.0 kW and rejected 5.2 + 2.0 = 7.2 kW."}
});
})();
