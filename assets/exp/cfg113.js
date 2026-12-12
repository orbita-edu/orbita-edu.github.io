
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
 n:113,lab:"حرارة وخواص المادة",lvl:2,spec:"heat",bookTag:"Cengel · Rankine",
 titleAr:"دورة رانكين ومحطة قوى بخارية",
 titleEn:"Rankine Cycle and Steam Power Plant",
 goalAr:"تشغّل محطة بخارية مصغرة: تغيّر معدل الحرارة الداخلة إلى الغلاية على درجات متباعدة وتقرأ قدرة الخرج الكهربائية على العداد وتكتبها بنفسك. ترسم قدرة الخرج مقابل الحرارة الداخلة فيخرج ميل الخط بكفاءة المحطة الحرارية، وتقارنها بالمقبولة لهذه المحطة وبحد كارنو بين حرارتي الغلاية والمكثف المعلنتين.",
 goalEn:"Run a miniature steam plant: step the heat input rate to the boiler over well-spread values, read the electric output power on the meter and type it yourself. Plot output power against heat input so the slope gives the plant thermal efficiency, compared with the accepted value for this plant and with the Carnot limit between the stated boiler and condenser temperatures.",
 topicsAr:["مكونات دورة رانكين الأربعة","الكفاءة الحرارية وميل خط القدرة","حد كارنو بين مصدرين حراريين","خسائر المحطة ومقطع الخط"],
 formula:"\\eta_{th} = \\dfrac{W_{net}}{Q_{in}} \\qquad \\eta_{Carnot} = 1-\\dfrac{T_L}{T_H}",
 settings:[20,30,40,50,60,70,80,90],setShort:"Qin",fmtX:function(x){return x+" kW";},
 setTitleAr:"معدل الحرارة الداخلة للغلاية",setTitleEn:"Boiler heat input rate",
 readTitle:"Electric output power",readUnit:"kW",readMin:0,readMax:50,res:0.1,scatter:0.004,
 samples:[
  {key:"a",eta:0.32,nameAr:"المحطة أ",nameEn:"Plant A"},
  {key:"b",eta:0.38,nameAr:"المحطة ب",nameEn:"Plant B"},
  {key:"c",eta:0.44,nameAr:"المحطة ج",nameEn:"Plant C"}],
 trueRead:function(sm,x){return sm.eta*x-1.5;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"الحرارة الداخلة Qin (kW)",xEn:"Heat input Qin (kW)",
   yAr:"قدرة الخرج W (kW)",yEn:"Output power W (kW)",
   xMin:0,xMax:100,yMin:0,yMax:42,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : قدرة الخرج ضد الحرارة الداخلة",graphIntroEn:" : output power against heat input",
 colsAr:["القياس","الحرارة الداخلة (kW)","قدرة الخرج (kW)","الحرارة المرفوضة (kW)","الحالة",""],
 colsEn:["Run","Heat input (kW)","Output power (kW)","Rejected heat (kW)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(r.x-r.read).toFixed(1)];},
 tableAr:"، والحرارة الداخلة من ضبطك وقدرة الخرج من كتابتك أنت، والرسم قدرة الخرج ضد الحرارة الداخلة وميله الكفاءة الحرارية ومقطعه خسائر ثابتة.",
 tableEn:", the heat input from your setting and the output power typed by you, the graph of output against heat input whose slope is the thermal efficiency and intercept fixed losses.",
 gateHintAr:"وزّع الحرارة الداخلة من 20 إلى 90 كيلوواط حتى ينفصل الميل عن مقطع الخسائر.",
 gateHintEn:"Spread the heat input from 20 to 90 kW so the slope separates from the loss intercept.",
 ariaAr:"مساحة عمل محطة رانكين: غلاية وتوربينة ومكثف ومضخة في دورة مغلقة وعداد قدرة خرج. شغّل الطاقة، واضبط الحرارة الداخلة، واقرأ قدرة الخرج واكتبها بالكيباد.",
 ariaEn:"The Rankine plant workspace: boiler, turbine, condenser and pump in a closed cycle with an output power meter. Switch the power on, set the heat input, read the output power and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط معدل الحرارة الداخلة للغلاية، واقرأ قدرة الخرج واكتبها بالكيباد عند ستة معدلات مختلفة على الأقل.",
 hintEn:"Switch the power on, set the boiler heat input rate, read the output power and type it on the keypad at six different rates at least.",
 keypadAr:"اقرأ قدرة الخرج الكهربائية على العداد الرقمي لأقرب 0.1 kW واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the electric output power on the digital meter to the nearest 0.1 kW and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var flow=st.on?0.95:0.3;
   s+=H.box(p,60,110,150,100,"BOILER","TH = 540 °C");
   s+=H.led(135,160,st.on,"#ff9a3e");
   s+=H.box(p,330,110,150,100,"TURBINE","steam expands");
   s+='<circle cx="405" cy="160" r="26" fill="none" stroke="#5ef2c0" stroke-width="4" opacity="'+flow+'"/>'
     +'<path d="M405 134 L405 186 M379 160 L431 160" stroke="#5ef2c0" stroke-width="4" opacity="'+flow+'"/>';
   s+=H.box(p,330,270,150,90,"CONDENSER","TL = 35 °C");
   s+=H.box(p,60,270,150,90,"PUMP","liquid back");
   s+='<path d="M210 140 L330 140" stroke="#ff7a6e" stroke-width="5" opacity="'+flow+'"/>'
     +'<path d="M405 210 L405 270" stroke="#f0b93e" stroke-width="5" opacity="'+flow+'"/>'
     +'<path d="M330 315 L210 315" stroke="#7ec8ff" stroke-width="5" opacity="'+flow+'"/>'
     +'<path d="M135 270 L135 210" stroke="#7ec8ff" stroke-width="5" opacity="'+flow+'"/>';
   s+=txt(270,128,"Qin = "+st.x+" kW","#f0b93e",13);
   s+=txt(270,300,L("حرارة مرفوضة للمكثف","heat rejected to condenser"),"#7ec8ff",11);
   s+=disp(p,510,250,180,104,"OUTPUT · W",st.on?st.read.toFixed(1):"— —","kW · LC 0.1 kW");
   s+=txt(600,140,L(sm.nameAr,sm.nameEn),"#c9d4de",13);
   s+=txt(600,166,"ηCarnot = 62 %","#9fb0bd",12);
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"η",value:fit.slope,unit:"",accepted:sm.eta};},
 xrows:function(fit,out,sm){return[
   ["ميل خط قدرة الخرج ضد الحرارة الداخلة، وهو الكفاءة الحرارية","The slope of output power against heat input, the thermal efficiency","slope = "+fit.slope.toFixed(4)],
   ["مقطع الخط، وهو خسائر ثابتة لا تتغير مع الحمل","The intercept, fixed losses independent of load","intercept = "+fit.inter.toFixed(2)+" kW"],
   ["التعويض: الكفاءة المستخرجة ونسبتها من حد كارنو 62 بالمئة","Substituting: extracted efficiency and its fraction of the 62 percent Carnot limit","η = "+(out.value*100).toFixed(1)+" % = "+(out.value/0.62*100).toFixed(0)+" % of Carnot"]];},
 explainAr:function(out,err,sm){return "شغّلت "+sm.nameAr+" عند ستة معدلات حرارة داخلة مختلفة على الأقل وقرأت قدرة الخرج وكتبتها بنفسك. رسم الخرج ضد الداخل أعطى خطًا ميله الكفاءة الحرارية "+(out.value*100).toFixed(1)+" بالمئة ضد المقبولة "+(out.accepted*100).toFixed(0)+" بالمئة بنسبة خطأ "+err.toFixed(2)+" بالمئة، وهي دون حد كارنو 62 بالمئة بين 540 و35 درجة كما يفرض القانون الثاني. الدرس: أغلب حرارة الوقود تخرج مرفوضة في المكثف، والكفاءة ميل خط لا نسبة نقطة واحدة تخلط الخسائر الثابتة.";},
 explainEn:function(out,err,sm){return "You ran "+sm.nameEn.toLowerCase()+" at six different heat input rates at least, reading and typing the output power yourself. Plotting output against input gave a line whose slope is the thermal efficiency "+(out.value*100).toFixed(1)+" percent against the accepted "+(out.accepted*100).toFixed(0)+" percent, an error of "+err.toFixed(2)+" percent, below the 62 percent Carnot limit between 540 and 35 degrees as the second law imposes. The lesson: most fuel heat leaves rejected in the condenser, and efficiency is a line slope, not a single-point ratio mixing fixed losses.";},
 reportCols:{x:["الحرارة الداخلة (kW)","Heat input (kW)"],read:["قدرة الخرج (kW)","Output power (kW)"]},
 instr:{
  aimAr:"استخراج كفاءة محطة بخارية حرارية من ميل خط قدرة الخرج ضد الحرارة الداخلة، ومقارنتها بحد كارنو.",
  aimEn:"To extract a steam plant thermal efficiency from the slope of output power against heat input, comparing it with the Carnot limit.",
  ideaAr:"دورة رانكين تدير الماء في أربع خطوات: غلاية تبخّره بحرارة الوقود، وتوربينة يتمدد فيها البخار فيدير مولدًا، ومكثف يرفض بقية الحرارة إلى ماء تبريد، ومضخة تعيد السائل إلى الغلاية. الكفاءة هي نسبة الشغل الصافي إلى الحرارة الداخلة، والقانون الثاني يضع سقفها عند كفاءة كارنو بين حرارتي المصدر والمصرف بالكلفن.",
  ideaEn:"The Rankine cycle drives water in four steps: a boiler vaporises it with fuel heat, a turbine expands the steam turning a generator, a condenser rejects the remaining heat to cooling water, and a pump returns the liquid to the boiler. Efficiency is net work over heat input, and the second law caps it at the Carnot efficiency between source and sink temperatures in kelvin.",
  worksAr:"حرارة الغلاية المعلنة 540 درجة وحرارة المكثف المعلنة 35 درجة، فحد كارنو 1 − 308/813 يساوي نحو 62 بالمئة. عند كل معدل حرارة داخلة تقرأ قدرة الخرج لأقرب 0.1 kW وتكتبها، والمقطع السالب في الخط خسائر ثابتة كالمضخة والاحتكاك.",
  worksEn:"Boiler temperature is stated 540 degrees and condenser 35 degrees, so the Carnot limit 1 − 308/813 is about 62 percent. At each heat input rate you read the output power to the nearest 0.1 kW and type it; the negative intercept is fixed losses such as pump and friction.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، والحرارة الداخلة من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب قدرة الخرج كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, heat input from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the output power as read.",
  stepsAr:["بدّل المحطة من قائمة العينات في الدوك، وصفوف كل محطة محفوظة كما تركتها، وإكمال أي محطة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى تدور التوربينة ويعرض عداد الخرج قدرته.",
   "اضبط معدل الحرارة الداخلة للغلاية من الوسادات أو القائمة، ولاحظ الحرارة المرفوضة في المكثف أكبر من الخرج نفسه.",
   "اقرأ قدرة الخرج واكتبها بالكيباد، وكرر عند ستة معدلات مختلفة على الأقل موزعة من 20 إلى 90 كيلوواط؛ فالمعدل المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: قدرة الخرج ضد الحرارة الداخلة وخط ميله الكفاءة، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the plant from the dock sample popover; every plant keeps its own preserved rows, and completing any one plant is enough.",
   "Switch the power on by tapping its switch in the scene until the turbine turns and the output meter shows its power.",
   "Set the boiler heat input rate from the pads or the menu, noticing the heat rejected in the condenser exceeds the output itself.",
   "Read the output power and type it on the keypad, repeating at six different rates at least spread from 20 to 90 kW; a repeated rate is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: output power against heat input with a line whose slope is the efficiency, then press the finish button."],
  extractAr:"من أرقامك أنت: خط قدرة الخرج ضد الحرارة الداخلة ميله الكفاءة الحرارية ومقطعه خسائر ثابتة، وتقارن الكفاءة بالمقبولة لهذه المحطة وبحد كارنو 62 بالمئة ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the output against heat input line has slope the thermal efficiency and intercept fixed losses; efficiency is compared with the accepted value for this plant and the 62 percent Carnot limit, with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: حساب الكفاءة من نقطة واحدة فتختلط الخسائر الثابتة بالميل. واستعمال الدرجات المئوية في حد كارنو بدل الكلفن فيخرج حد مستحيل. والظن أن الحرارة المرفوضة عيب تصميم يمكن إلغاؤه، والقانون الثاني يفرض رفضها في أي محرك حراري. ونسيان شغل المضخة من الشغل الصافي.",
  watchEn:"Common mistakes: computing efficiency from one point, mixing fixed losses with slope. Using Celsius in the Carnot limit instead of kelvin, giving an impossible limit. Thinking rejected heat is a design flaw that can be abolished; the second law imposes it on every heat engine. Forgetting pump work in the net work."},
 prep:{
  methodAr:["شغّل الطاقة واضبط الحرارة الداخلة للغلاية.","اقرأ قدرة الخرج على العداد واكتبها بالكيباد.","كرر عند ستة معدلات متباعدة وارسم الخرج ضد الداخل واستخرج الكفاءة من الميل."],
  methodEn:["Switch the power on and set the boiler heat input.","Read the output power on the meter and type it on the keypad.","Repeat at six spread rates, plot output against input and extract efficiency from the slope."],
  objAr:["تتبع دورة رانكين في مكوناتها الأربعة.","استخراج كفاءة حرارية من ميل خط لا من نقطة.","مقارنة كفاءة حقيقية بحد كارنو بالكلفن."],
  objEn:["Trace the Rankine cycle through its four components.","Extract thermal efficiency from a line slope, not a point.","Compare a real efficiency with the Carnot limit in kelvin."],
  princAr:"قدرة الخرج تساوي الكفاءة في الحرارة الداخلة ناقص خسائر ثابتة، فرسم الخرج ضد الداخل خط ميله الكفاءة ومقطعه الخسائر، والكفاءة دون حد كارنو دائمًا.",
  princEn:"Output power equals efficiency times heat input minus fixed losses, so output against input is a line of slope efficiency and intercept losses, efficiency always below the Carnot limit.",
  predQAr:"محطة غلايتها 540 درجة ومكثفها 35 درجة. أقصى كفاءة نظرية؟",
  predQEn:"A plant with boiler 540 degrees and condenser 35 degrees. Maximum theoretical efficiency?",
  predOptsAr:["نحو 62 بالمئة بالكلفن","نحو 94 بالمئة بالمئوية","100 بالمئة بتصميم جيد"],
  predOptsEn:["About 62 percent in kelvin","About 94 percent in Celsius","100 percent with good design"],
  predVerdAr:["توقعك: 62 بالمئة، وهو الصواب: 1 − 308/813 بالكلفن، والقانون الثاني يفرض رفض بقية الحرارة.",
   "توقعك: بالمئوية. حد كارنو بالحرارة المطلقة فقط، والمئوية تعطي حدًا وهميًا فوق الممكن.",
   "توقعك: كفاءة كاملة. تحويل كل الحرارة إلى شغل في دورة مستحيل بالقانون الثاني مهما جاد التصميم."],
  predVerdEn:["Your prediction: 62 percent, and that is right: 1 − 308/813 in kelvin, the second law imposing rejection of the remaining heat.",
   "Your prediction: in Celsius. The Carnot limit uses absolute temperature only; Celsius gives a fictitious limit above the possible.",
   "Your prediction: full efficiency. Converting all heat to work in a cycle is impossible by the second law however good the design."],
  guideAr:"هدفك كفاءة المحطة الحرارية من ميل رسم قدرة الخرج ضد الحرارة الداخلة، وحد كارنو 62 بالمئة سقفها النظري.",
  guideEn:"Your goal is the plant thermal efficiency from the slope of output power against heat input, the 62 percent Carnot limit its theoretical ceiling.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض للكفاءة ونسبتها من حد كارنو.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for efficiency and its fraction of the Carnot limit."},
 theory:{
  sAr:"محطة القوى البخارية لا تحرق الوقود لتدير التوربينة مباشرة، بل لتغلي الماء: بخار عالي الضغط يتمدد في التوربينة فيدير المولد، ثم يتكثف رافضًا أغلب حرارة الوقود إلى ماء التبريد، وتعيده المضخة سائلًا إلى الغلاية. هذه دورة رانكين، وهي قلب محطات الفحم والغاز النووية والشمسية الحرارية في العالم. كفاءتها محكومة بالقانون الثاني: بين غلاية عند 540 درجة ومكثف عند 35 درجة لا تتجاوز الكفاءة 62 بالمئة نظريًا، والحقيقي منها أقل بخسائر التوربينة والاحتكاك والحرارة الضائعة.",
  sEn:"A steam power plant does not burn fuel to turn the turbine directly, but to boil water: high-pressure steam expands in the turbine turning the generator, then condenses rejecting most of the fuel heat to cooling water, and the pump returns it as liquid to the boiler. This is the Rankine cycle, the heart of the world's coal, gas, nuclear and solar-thermal plants. Its efficiency is governed by the second law: between a boiler at 540 degrees and a condenser at 35 degrees efficiency cannot exceed 62 percent in theory, and the real value is less by turbine, friction and stray heat losses.",
  fx:"\\eta_{th} = \\dfrac{W_{net}}{Q_{in}} = 1-\\dfrac{Q_{out}}{Q_{in}} \\qquad \\eta_{Carnot} = 1-\\dfrac{T_L}{T_H}",
  fpAr:"الكفاءة الحرارية الشغل الصافي على الحرارة الداخلة وتساوي واحدًا ناقص الحرارة المرفوضة على الداخلة، وحد كارنو واحد ناقص حرارة المصرف المطلقة على حرارة المصدر المطلقة",
  fpEn:"Thermal efficiency is net work over heat input, equal to one minus rejected over input heat, and the Carnot limit is one minus sink absolute temperature over source absolute temperature",
  dAr:"حرارة الغلاية معلنة 540 درجة أي 813 كلفن وحرارة المكثف معلنة 35 درجة أي 308 كلفن، فحد كارنو نحو 62 بالمئة. قدرة الخرج تُقرأ لأقرب 0.1 kW. كفاءة المحطة مخفية حتى الاستخراج وتختلف بين المحطات الثلاث، وإكمال أي محطة واحدة يحقق الهدف. المقطع السالب في خط الخرج خسائر ثابتة مقدارها 1.5 kW لا تتغير مع الحمل، ولهذا كفاءة النقطة الواحدة عند حمل صغير تبدو أسوأ من حقيقة المحطة.",
  dEn:"Boiler temperature is stated 540 degrees, 813 kelvin, and condenser 35 degrees, 308 kelvin, so the Carnot limit is about 62 percent. Output power is read to the nearest 0.1 kW. Plant efficiency is hidden until extraction and differs among the three plants, and completing any one plant meets the goal. The negative intercept in the output line is fixed losses of 1.5 kW independent of load, which is why single-point efficiency at small load looks worse than the plant truth.",
  derAr:"اشتقاق حد كارنو: في أي دورة تعود المادة العاملة إلى حالتها، فالطاقة الداخلة حرارة تخرج شغلًا وحرارة مرفوضة معًا. الإنتروبيا الداخلة مع حرارة المصدر يجب أن تخرج على الأقل مع حرارة المصرف، ومن هذا القيد وحده يخرج أن نسبة المرفوض إلى الداخل لا تقل عن نسبة حرارتي المصرف والمصدر المطلقتين. كل لاعكوسية حقيقية كاحتكاك التوربينة وانتقال الحرارة عبر فرق منتهٍ ترفع المرفوض فوق هذا الحد الأدنى.",
  derEn:"Deriving the Carnot limit: in any cycle the working substance returns to its state, so energy entering as heat leaves as work and rejected heat together. Entropy entering with source heat must leave at least with sink heat, and from this constraint alone the ratio of rejected to input heat cannot fall below the ratio of sink to source absolute temperatures. Every real irreversibility, turbine friction and heat transfer across a finite difference, raises rejection above this minimum.",
  expAr:"مثال محلول خطوة بخطوة: محطة كفاءتها 38 بالمئة وخسائرها الثابتة 1.5 kW. عند حرارة داخلة 50 kW الخرج 0.38×50 − 1.5 = 17.5 kW، والحرارة المرفوضة 32.5 kW. وعند 90 kW الخرج 32.7 kW. الميل بين النقطتين (32.7−17.5)/40 = 0.38 وهو الكفاءة نفسها، بينما نسبة النقطة الأولى وحدها 17.5/50 = 35 بالمئة تظلم المحطة بخلط الخسائر الثابتة في الحساب.",
  expEn:"Worked example, step by step: a plant of efficiency 38 percent and fixed losses 1.5 kW. At 50 kW heat input output is 0.38×50 − 1.5 = 17.5 kW, rejected heat 32.5 kW. At 90 kW output is 32.7 kW. The slope between the points (32.7−17.5)/40 = 0.38 is the efficiency itself, while the first point ratio alone, 17.5/50 = 35 percent, wrongs the plant by mixing fixed losses into the account.",
  aAr:"افتراضات النموذج وحدوده: كفاءة ثابتة مع الحمل وخسائر ثابتة، وفي الحقيقة تتغير الكفاءة عند الأحمال الجزئية وتتغير حرارة المكثف مع حرارة ماء التبريد صيفًا وشتاءً. والدورة هنا بسيطة بلا إعادة تسخين ولا استنزاف بخار لتسخين ماء التغذية، وهما ما يرفع كفاءة المحطات الحديثة فوق الأربعين بالمئة. النموذج صادق في رسالته: الميل كفاءة، وكارنو سقف، والمرفوض أكبر من الخرج.",
  aEn:"Assumptions and limits: efficiency constant with load and fixed losses, while in truth efficiency changes at part load and condenser temperature changes with cooling water summer and winter. The cycle here is simple, without reheat or steam extraction for feedwater heating, which raise modern plant efficiency above forty percent. The model is honest in its message: slope is efficiency, Carnot is ceiling, and rejected exceeds output.",
  mAr:"أخطاء شائعة: حد كارنو بالمئوية. وكفاءة من نقطة واحدة عند حمل صغير. والظن أن المكثف هدر يمكن حذفه، وبدونه لا تعود الدورة إلى بدايتها ولا يستمر الشغل. ونسيان أن رفع حرارة الغلاية وخفض حرارة المكثف هما طريقا رفع الحد النظري نفسه، ولهما حدود مواد وتآكل.",
  mEn:"Common mistakes: Carnot limit in Celsius. Efficiency from one point at small load. Thinking the condenser is waste that can be deleted; without it the cycle never returns to its start and work cannot continue. Forgetting that raising boiler temperature and lowering condenser temperature are the two ways to raise the theoretical limit itself, both bounded by materials and corrosion."},
 quiz:[
  ["محطة كفاءتها 38 بالمئة وحرارتها الداخلة 100 kW بلا خسائر ثابتة. قدرة خرجها والحرارة المرفوضة؟",["38 kW خرجًا و62 kW مرفوضة","62 kW خرجًا و38 kW مرفوضة","100 kW خرجًا"],0,"الخرج 0.38×100 = 38 kW والباقي 62 kW يرفض في المكثف."],
  ["حد كارنو بين 813 و308 كلفن؟",["نحو 62 بالمئة","نحو 38 بالمئة","نحو 94 بالمئة"],0,"1 − 308/813 يساوي نحو 0.62."],
  ["ليه كفاءة المحطة من ميل الخط لا من نسبة نقطة واحدة؟",["لأن الميل أجمل رسمًا","لأن الخسائر الثابتة تخلط في نسبة النقطة الواحدة والميل يفصلها مقطعًا","لأن النقطة الواحدة ممنوعة"],1,"الخرج يساوي الكفاءة في الداخل ناقص خسائر ثابتة، فالميل وحده هو الكفاءة."],
  ["دخل حراري 20 kW وخرج شغل 6.4 kW. الكفاءة؟", ["32%", "64%", "16%"], 0, "η = W/Qin = 6.4/20 = 0.32."],
  ["كفاءة أي محطة حقيقية مقارنة بكفاءة كارنو بين الحرارتين نفسهما؟", ["أقل دائمًا", "أكبر دائمًا", "تساويها"], 0, "كارنو حد أعلى نظري لا تبلغه دورة حقيقية."]],
 quizEn:[
  ["A plant of 38 percent efficiency and 100 kW heat input with no fixed losses. Output and rejected heat?",["38 kW output and 62 kW rejected","62 kW output and 38 kW rejected","100 kW output"],0,"Output 0.38×100 = 38 kW and the remaining 62 kW is rejected in the condenser."],
  ["Carnot limit between 813 and 308 kelvin?",["About 62 percent","About 38 percent","About 94 percent"],0,"1 − 308/813 is about 0.62."],
  ["Why plant efficiency from the line slope, not one point ratio?",["Slope draws prettier","Fixed losses mix into a single point ratio and the slope separates them as intercept","One point is forbidden"],1,"Output equals efficiency times input minus fixed losses, so slope alone is efficiency."],
  ["Heat input 20 kW, work output 6.4 kW. Efficiency?", ["32%", "64%", "16%"], 0, "η = W/Qin = 6.4/20 = 0.32."],
  ["A real plant efficiency compared with Carnot between the same temperatures is?", ["Always lower", "Always higher", "Equal"], 0, "Carnot is the theoretical upper limit no real cycle reaches."]],
 choice:{q:"محطة كفاءتها 44 بالمئة. حرارة داخلة 50 kW تعطي خرجًا تقريبيًا بلا خسائر ثابتة؟",opts:["22 kW","44 kW","28 kW"],ans:0,
  ex:"الخرج 0.44×50 = 22 kW والباقي حرارة مرفوضة."},
 choiceEn:{q:"A plant of 44 percent efficiency. Heat input 50 kW gives output about, with no fixed losses?",opts:["22 kW","44 kW","28 kW"],ans:0,
  ex:"Output 0.44×50 = 22 kW and the rest is rejected heat."}
});
})();
