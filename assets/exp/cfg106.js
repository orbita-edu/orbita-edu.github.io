
"use strict";
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;

/* ================= 104: Single-stage transistor amplifier ================= */
/* ================= 106: Logic gates and truth tables ================= */
(function(){
var GATES=["AND","OR","NAND","NOR","XOR"];
function gateOut(g,a,b){
  if(g==="AND")return a&b; if(g==="OR")return a|b;
  if(g==="NAND")return 1-(a&b); if(g==="NOR")return 1-(a|b);
  return a^b;
}
EXPS.push({
 n:106,lab:"كهربية ومغناطيسية",lvl:0,spec:"electronics",bookTag:"Floyd · Digital",
 titleAr:"بوابات منطقية وجداول حقيقة",
 titleEn:"Logic Gates and Truth Tables",
 goalAr:"أمامك صندوق بوابة مخفية النوع على تغذية معلنة 5 V: تضبط مفتاحي الدخل A وB على التركيبات الأربع كلها، وتقرأ خرج المصباح وتكتبه بنفسك 0 أو 1 في كل تركيبة، ثم تبني جدول الحقيقة كاملًا وتعرّف البوابة من بصمة جدولها وتتحقق من تعريفك.",
 goalEn:"Before you is a gate box of hidden type on a stated 5 V supply: set input switches A and B through all four combinations, read the lamp output and type it yourself as 0 or 1 for each combination, then build the complete truth table and identify the gate from its table fingerprint and verify your identification.",
 topicsAr:["جدول الحقيقة للبوابات الخمس","AND وOR وXOR ونفياهما","تعريف بوابة مخفية من بصمتها","المستويان المنطقيان 0 و1"],
 formula:"Y = f(A,B) \\qquad A,B,Y \\in \\{0,1\\}",
 settings:[0,1,2,3],setShort:"AB",need:4,
 fmtX:function(x){return "A="+(x>>1)+" B="+(x&1);},
 setTitleAr:"تركيبة الدخلين A وB",setTitleEn:"Input combination A and B",
 readTitle:"Lamp output Y",readUnit:"",readMin:0,readMax:1,res:1,scatter:0,
 samples:(function(){var g=["AND","OR","XOR","NAND","NOR"];
  for(var i=g.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));
   var tmp=g[i];g[i]=g[j];g[j]=tmp;}
  return[{key:"a",gate:g[0],nameAr:"الصندوق أ",nameEn:"Box A"},
   {key:"b",gate:g[1],nameAr:"الصندوق ب",nameEn:"Box B"},
   {key:"c",gate:g[2],nameAr:"الصندوق ج",nameEn:"Box C"}];})(),
 trueRead:function(sm,x){return gateOut(sm.gate,x>>1,x&1);},
 cause:function(b,sm,st,typed){return typed!==gateOut(sm.gate,st.x>>1,st.x&1)?"misread":null;},
 causeText:{misread:["خرج مكتوب لا يطابق المصباح","typed output does not match the lamp"]},
 excludedText:{misread:["سجّلت القراءة لكنها مستبعدة من جدول الحقيقة: الخرج الذي كتبته لا يطابق حالة المصباح عند هذه التركيبة. المطلوب: انظر إلى المصباح، مضيء يعني 1 ومطفأ يعني 0، واكتب ما تراه.",
   "You recorded the reading but it is excluded from the truth table: the output you typed does not match the lamp state at this combination. Required: look at the lamp, lit means 1 and dark means 0, and type what you see."]},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"تركيبة الدخل AB (0 إلى 3)",xEn:"Input combination AB (0 to 3)",
   yAr:"الخرج Y",yEn:"Output Y",
   xMin:0,xMax:3,yMin:0,yMax:1,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : بصمة جدول الحقيقة",graphIntroEn:" : the truth-table fingerprint",
 colsAr:["القياس","A","B","الخرج Y","الحالة",""],
 colsEn:["Run","A","B","Output Y","Status",""],
 rowCells:function(r,i){return[i+1,r.x>>1,r.x&1,r.read];},
 tableAr:"، وتركيبة الدخلين من ضبطك والخرج من كتابتك أنت كما رأيته على المصباح، والرسم بصمة جدول الحقيقة التي تعرّف البوابة.",
 tableEn:", the input combination from your setting and the output typed by you as seen on the lamp, the graph being the truth-table fingerprint that identifies the gate.",
 gateHintAr:"جرّب التركيبات الأربع كلها: 00 و01 و10 و11، فبصمة البوابة لا تكتمل إلا بها جميعًا، ثم عرّف البوابة من القائمة الجانبية.",
 gateHintEn:"Try all four combinations: 00, 01, 10 and 11, for the gate fingerprint completes only with them all, then identify the gate from the side menu.",
 ariaAr:"مساحة عمل البوابات: صندوق بوابة مخفية النوع بمفتاحي دخل A وB ومصباح خرج على تغذية معلنة 5 فولت. شغّل الطاقة، واضبط التركيبة، واقرأ المصباح واكتب خرجه 0 أو 1 بالكيباد.",
 ariaEn:"The gates workspace: a gate box of hidden type with input switches A and B and an output lamp on a stated 5 V supply. Switch the power on, set the combination, read the lamp and type its output as 0 or 1 on the keypad.",
 hintAr:"شغّل الطاقة، واضبط مفتاحي A وB على كل تركيبة من الأربع، واقرأ المصباح واكتب خرجه 0 أو 1 بالكيباد، ثم عرّف البوابة من القائمة الجانبية.",
 hintEn:"Switch the power on, set switches A and B through each of the four combinations, read the lamp and type its output as 0 or 1 on the keypad, then identify the gate from the side menu.",
 keypadAr:"انظر إلى مصباح الخرج: مضيء اكتب 1 ومطفأ اكتب 0، بنفسك كما تراه؛ يتسجل كما كتبته.",
 keypadEn:"Look at the output lamp: lit type 1, dark type 0, yourself as you see it; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var a=st.x>>1,bb=st.x&1,out=st.on?gateOut(sm.gate,a,bb):0;
   function sw(x,label,val){
     return '<g><rect x="'+x+'" y="150" width="86" height="104" rx="10" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
     +'<text x="'+(x+43)+'" y="176" text-anchor="middle" font-size="16" font-weight="800" fill="#e8eef4">'+label+'</text>'
     +'<rect x="'+(x+23)+'" y="188" width="40" height="52" rx="7" fill="#0b0e11"/>'
     +'<rect x="'+(x+27)+'" y="'+(val?192:212)+'" width="32" height="24" rx="5" fill="'+(val?"#2dd4a7":"#59636e")+'"/>'
     +'<text x="'+(x+43)+'" y="'+(val?208:228)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#0b0e11">'+val+'</text></g>';
   }
   var s="";
   s+=sw(52,"A",a)+sw(164,"B",bb);
   s+=H.wire(138,202,300,182)+H.wire(250,202,300,222);
   s+=H.chip(p,316,128,150,150,"? ? ?");
   s+='<text x="391" y="306" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'
     +L(sm.nameAr,sm.nameEn)+" · 5 V</text>";
   s+=H.wire(466,203,532,203);
   s+=H.led(566,203,!!out,"#ffcf5e");
   s+='<text x="566" y="248" text-anchor="middle" font-size="13" font-weight="800" fill="#e8eef4">Y = '+(st.on?out:"—")+'</text>';
   s+='<text x="360" y="356" text-anchor="middle" font-size="13" font-weight="700" fill="#c9d4de">'
     +(st.on?("A="+a+" · B="+bb+" · "+L("المصباح ","lamp ")+(out?L("مضيء","lit"):L("مطفأ","dark")))
       :L("المنصة مطفأة: لا خرج يُقرأ","bench off: no output to read"))+'</text>';
   s+=psuBox(p,st.on);
   return s;
 },
 extractCustom:function(rows,sm,counted,excluded,pts,gates){
   var id=sm.idChoice||null;
   if(counted.length<4||gates.distinct<4||!id)
     return{ok:false,pts:pts,excluded:excluded,gates:gates};
   var right=id===sm.gate;
   var table=[0,1,2,3].map(function(c){
     return "A="+(c>>1)+" B="+(c&1)+" → Y="+gateOut(sm.gate,c>>1,c&1);}).join(" · ");
   return{ok:true,pts:pts,excluded:excluded,gates:gates,fit:null,
     result:{sym:"gate",value:GATES.indexOf(id),unit:"",accepted:GATES.indexOf(sm.gate),
       errPct:right?0:25},
     xrows:[
       ["جدول الحقيقة الكامل من قراءاتك الأربع","The complete truth table from your four readings",table],
       ["تعريفك للبوابة من بصمة جدولها","Your identification of the gate from its table fingerprint",id],
       ["البوابة الحقيقية في الصندوق","The true gate in the box",sm.gate+(right?" ✓":" ✗")]],
     explainAr:"جرّبت التركيبات الأربع كلها على "+sm.nameAr+" وكتبت خرج المصباح بنفسك في كل تركيبة، فاكتمل جدول الحقيقة: "+table+". عرّفت البوابة بأنها "+id+" والحقيقية "+sm.gate+(right?"، تعريف صحيح من بصمة الجدول وحدها.":"، فالتعريف غير مطابق؛ قارن جدولك بجداول البوابات الخمس صفًا صفًا لترى أين اختلف.")+" الدرس: لكل بوابة بصمة جدول لا تشاركها فيها أخرى، وأربع قراءات صادقة تكفي لتعريف أي بوابة من مدخلين.",
     explainEn:"You tried all four combinations on "+sm.nameEn.toLowerCase()+" and typed the lamp output yourself at each, completing the truth table: "+table+". You identified the gate as "+id+" and the true gate is "+sm.gate+(right?", a correct identification from the table fingerprint alone.":", so the identification does not match; compare your table with the five gates' tables row by row to see where it differed.")+" The lesson: every gate has a table fingerprint no other shares, and four honest readings suffice to identify any two-input gate."};
 },
 menuExtra:function(b,sm,st,api){
   return[{title:L("عرّف البوابة من جدولك","Identify the gate from your table"),
     options:GATES.map(function(g){return{label:g,
       sub:sm.idChoice===g?L("تعريفك الحالي","Your current identification")
         :L("اختر بعد إكمال التركيبات الأربع","Choose after completing all four combinations"),
       on:sm.idChoice===g};}),
     pick:function(i){sm.idChoice=GATES[i];api.paintAll();api.snd("tap");
       api.hint(L("عرّفت البوابة بأنها "+GATES[i]+" من بصمة جدول الحقيقة الذي بنيته. أكمل التركيبات الأربع ثم افتح لوحة الرسم والاستخراج للإنهاء.",
         "You identified the gate as "+GATES[i]+" from the truth-table fingerprint you built. Complete all four combinations, then open the graph and extraction panel to finish."));}}];
 },
 reportCols:{x:["تركيبة AB","Combination AB"],read:["الخرج Y","Output Y"]},
 instr:{
  aimAr:"بناء جدول حقيقة كامل لبوابة مخفية النوع من أربع قراءات مصباح تكتبها بنفسك، وتعريف البوابة من بصمة جدولها.",
  aimEn:"To build the complete truth table of a gate of hidden type from four lamp readings you type yourself, and identify the gate from its table fingerprint.",
  ideaAr:"البوابة المنطقية دالة في مدخلين لا تأخذ إلا قيمتين: 0 و1. أربع تركيبات فقط ممكنة، فجدول الحقيقة الكامل بصمة فريدة لكل بوابة: AND لا تضيء إلا عند 11، وOR تطفأ فقط عند 00، وXOR تضيء عند اختلاف الدخلين، وNAND وNOR نفياهما.",
  ideaEn:"A logic gate is a function of two inputs taking only two values: 0 and 1. Only four combinations exist, so the complete truth table is a unique fingerprint for each gate: AND lights only at 11, OR darkens only at 00, XOR lights when inputs differ, and NAND and NOR are their negations.",
  worksAr:"الصندوق مخفي النوع على تغذية معلنة 5 V، ومفتاحا الدخل A وB ومصباح الخرج Y. عند كل تركيبة تقرأ المصباح وتكتب خرجه 0 أو 1 بنفسك، والمنصة تبني جدولك وترسم بصمته، ثم تعرّف البوابة من القائمة الجانبية.",
  worksEn:"The box is of hidden type on a stated 5 V supply, with input switches A and B and output lamp Y. At each combination you read the lamp and type its output as 0 or 1 yourself; the bench builds your table and draws its fingerprint, then you identify the gate from the side menu.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وتركيبة الدخلين من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب الخرج كما رأيته، والتعريف من القائمة الجانبية.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, the input combination from the + and − pads, by dragging the scene, or from the side menu, recording opens the keypad to type the output as seen, and identification is from the side menu.",
  stepsAr:["بدّل الصندوق من قائمة العينات في الدوك، وصفوف كل صندوق محفوظة كما تركتها، وإكمال أي صندوق واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعمل المصباح مع المفاتيح.",
   "اضبط تركيبة الدخلين A وB من الوسادات أو القائمة، وانظر إلى مصباح الخرج.",
   "اكتب الخرج بالكيباد كما رأيته، مضيء 1 ومطفأ 0، وكرر للتركيبات الأربع كلها 00 و01 و10 و11؛ فالتركيبة المكررة مستبعدة، والخرج غير المطابق للمصباح مستبعد، وكلاهما سببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "عرّف البوابة من القائمة الجانبية بمقارنة جدولك ببصمات البوابات الخمس، ثم افتح لوحة الرسم والاستخراج واضغط زر الإنهاء."],
  stepsEn:["Switch the box from the dock sample popover; every box keeps its own preserved rows, and completing any one box is enough.",
   "Switch the power on by tapping its switch in the scene until the lamp answers the switches.",
   "Set the input combination A and B from the pads or the menu, and look at the output lamp.",
   "Type the output on the keypad as seen, lit 1 and dark 0, repeating for all four combinations 00, 01, 10 and 11; a repeated combination is excluded, an output not matching the lamp is excluded, both causes named, and recording with the power off is refused with its cause named.",
   "Identify the gate from the side menu by comparing your table with the five gates' fingerprints, then open the graph and extraction panel and press the finish button."],
  extractAr:"من قراءاتك أنت: جدول الحقيقة الكامل بأربع تركيبات، وبصمته مرسومة نقطة لكل تركيبة، وتعريفك للبوابة يقارن بالحقيقية في الصندوق، والتصحيح من 100 على صحة التعريف بعد جدول كامل صادق.",
  extractEn:"From your own readings: the complete truth table of four combinations, its fingerprint drawn a point per combination, and your gate identification compared with the true gate in the box, grading out of 100 on correct identification after a complete honest table.",
  watchAr:"أخطاء شائعة: الحكم على البوابة من تركيبتين وتخمين الباقي، فبوابات كثيرة تتفق في صفوف وتختلف في صف واحد حاسم. وخلط NAND بـAND المنفية المداخل. وكتابة الخرج من التوقع لا من المصباح. ونسيان تركيبة 00 وهي التي تفضح NOR وNAND.",
  watchEn:"Common mistakes: judging the gate from two combinations and guessing the rest; many gates agree on rows and differ on one decisive row. Confusing NAND with AND of negated inputs. Typing output from expectation, not from the lamp. Forgetting the 00 combination, the one that exposes NOR and NAND."},
 prep:{
  methodAr:["شغّل الطاقة واضبط تركيبة الدخلين A وB.","اقرأ المصباح واكتب خرجه 0 أو 1 بالكيباد كما رأيته.","كرر للتركيبات الأربع وعرّف البوابة من بصمة جدولها."],
  methodEn:["Switch the power on and set the input combination A and B.","Read the lamp and type its output as 0 or 1 on the keypad as seen.","Repeat for all four combinations and identify the gate from its table fingerprint."],
  objAr:["بناء جدول حقيقة كامل من قياس مباشر.","تمييز بصمات AND وOR وXOR وNAND وNOR.","تعريف مكون مخفي من سلوكه وحده."],
  objEn:["Build a complete truth table from direct measurement.","Distinguish the fingerprints of AND, OR, XOR, NAND and NOR.","Identify a hidden component from its behaviour alone."],
  princAr:"لبوابة من مدخلين أربع تركيبات فقط، وجدول حقيقتها الكامل بصمة فريدة لا تشاركها فيها بوابة أخرى من الخمس.",
  princEn:"A two-input gate has only four combinations, and its complete truth table is a unique fingerprint no other of the five gates shares.",
  predQAr:"بوابة خرجها 1 عند تركيبتي 01 و10 فقط، وصفر عند 00 و11. هي؟",
  predQEn:"A gate whose output is 1 only at combinations 01 and 10, zero at 00 and 11, is?",
  predOptsAr:["AND","XOR","NOR"],
  predOptsEn:["AND","XOR","NOR"],
  predVerdAr:["توقعك: AND. بوابة AND لا تضيء إلا عند 11 وحدها، فجدولك ليس جدولها.",
   "توقعك: XOR، وهو الصواب: تضيء عند اختلاف الدخلين فقط وتطفأ عند اتفاقهما.",
   "توقعك: NOR. بوابة NOR تضيء عند 00 وحدها وتطفأ فيما عداها، عكس جدولك."],
  predVerdEn:["Your prediction: AND. AND lights only at 11 alone, so your table is not its table.",
   "Your prediction: XOR, and that is right: it lights only when inputs differ and darkens when they agree.",
   "Your prediction: NOR. NOR lights at 00 alone and darkens elsewhere, the opposite of your table."],
  guideAr:"هدفك جدول الحقيقة الكامل بأربع تركيبات ثم تعريف البوابة المخفية من بصمته.",
  guideEn:"Your goal is the complete truth table of four combinations, then identifying the hidden gate from its fingerprint.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى بصمة جدولك وتعريفك مقارنة بالبوابة الحقيقية.",
  guideExEn:"Open the graph and extraction panel to see your table fingerprint and your identification against the true gate."},
 theory:{
  sAr:"كل الحوسبة الرقمية مبنية على سؤال واحد: هل الإشارة 0 أم 1؟ البوابة المنطقية دالة في مدخلين لا تعرف إلا هاتين القيمتين، ولها أربع تركيبات دخل فقط، فجدول حقيقتها الكامل أربع قراءات تصنع بصمة فريدة لا تشاركها فيها بوابة أخرى. AND تشترط اتفاق الدخلين على 1، وOR تكتفي بواحد منهما، وXOR تكافئ الاختلاف، وNAND وNOR نفيا الأوليين وهما لبنتا بناء كل دائرة رقمية. في هذه التجربة تعرّف بوابة مخفية من سلوكها وحده كما يفعل مهندس يفحص شريحة مجهولة.",
  sEn:"All digital computing is built on one question: is the signal 0 or 1? A logic gate is a function of two inputs knowing only these two values, with only four input combinations, so its complete truth table is four readings making a unique fingerprint no other gate shares. AND demands both inputs 1, OR is satisfied with either, XOR rewards difference, and NAND and NOR negate the first two and are the building bricks of every digital circuit. In this experiment you identify a hidden gate from its behaviour alone, as an engineer probing an unknown chip.",
  fx:"Y_{AND}=A\\cdot B \\qquad Y_{OR}=A+B \\qquad Y_{XOR}=A\\oplus B \\qquad Y_{NAND}=\\overline{A\\cdot B} \\qquad Y_{NOR}=\\overline{A+B}",
  fpAr:"خرج AND حاصل ضرب الدخلين منطقيًا، وOR مجموعهما، وXOR اختلافهما، وNAND وNOR نفيا AND وOR",
  fpEn:"AND output is the logical product of inputs, OR their sum, XOR their difference, and NAND and NOR negate AND and OR",
  dAr:"الدخلان A وB والخرج Y مستويات منطقية 0 أو 1 على تغذية معلنة 5 V، والمصباح مضيء يعني 1 ومطفأ يعني 0. التركيبات الأربع هي 00 و01 و10 و11 بهذا الترتيب. صناديق العينات الثلاثة نوع بوابتها مخفي حتى الاستخراج، وإكمال أي صندوق واحد يحقق الهدف. التعريف الصحيح بعد جدول كامل هو الدرجة الكاملة.",
  dEn:"Inputs A and B and output Y are logic levels 0 or 1 on a stated 5 V supply; lamp lit means 1 and dark means 0. The four combinations are 00, 01, 10 and 11 in that order. The three sample boxes hide their gate type until extraction, and completing any one box meets the goal. Correct identification after a complete table is full marks.",
  derAr:"اشتقاق البصمات: AND تضيء عند 11 فقط فجدولها 0,0,0,1. وOR تطفأ عند 00 فقط فجدولها 0,1,1,1. وXOR تضيء عند الاختلاف فجدولها 0,1,1,0. ونفي كل خرج يعطي NAND بجدول 1,1,1,0 وNOR بجدول 1,0,0,0. لا جدولان متماثلان بين الخمسة، وأقربها اختلافًا يفترق في صف واحد على الأقل، لذلك لا يكفي اختبار ناقص: صف واحد غير مقاس قد يكون هو الفاصل بين بوابتين مرشحتين.",
  derEn:"Deriving the fingerprints: AND lights only at 11, table 0,0,0,1. OR darkens only at 00, table 0,1,1,1. XOR lights on difference, table 0,1,1,0. Negating each output gives NAND with table 1,1,1,0 and NOR with 1,0,0,0. No two of the five tables match, and the closest differ in at least one row, so an incomplete test never suffices: one unmeasured row may be the very separator between two candidate gates.",
  expAr:"مثال محلول خطوة بخطوة: صندوق قرأت مصباحه فوجدت 00 تعطي 1، و01 تعطي 1، و10 تعطي 1، و11 تعطي 0. الجدول 1,1,1,0 هو نفي جدول AND صفًا صفًا، فالبوابة NAND. لو توقفت عند ثلاث تركيبات أولى لبقي احتمال أنها بوابة ثابتة الخرج 1، والتركيبة الرابعة 11 هي التي حسمت. هكذا يعمل التعريف بالبصمة: كل صف يقصي مرشحين حتى يبقى واحد.",
  expEn:"Worked example, step by step: a box whose lamp you read as 00 giving 1, 01 giving 1, 10 giving 1, and 11 giving 0. The table 1,1,1,0 is the negation of AND's table row by row, so the gate is NAND. Stopping at the first three combinations would leave open a constant-1 output; the fourth combination 11 decided it. So fingerprint identification works: each row eliminates candidates until one remains.",
  aAr:"افتراضات النموذج وحدوده: مستويات منطقية مثالية نظيفة بلا منطقة محظورة بين 0 و1، وبوابة واحدة من الخمس بلا ذاكرة ولا تأخير انتشار يظهر في القياس الساكن. الدوائر الحقيقية لها عتبات جهد وهوامش ضوضاء وتأخيرات نانوثانية، والبوابات المتعاقبة تبني الجامعات والعدادات والذواكر. جدول الحقيقة يصف السلوك الساكن فقط، لا التوقيت.",
  aEn:"Assumptions and limits: ideal clean logic levels with no forbidden zone between 0 and 1, and one gate of the five with no memory and no propagation delay showing in static measurement. Real circuits have voltage thresholds, noise margins and nanosecond delays, and cascaded gates build adders, counters and memories. The truth table describes static behaviour only, not timing.",
  mAr:"أخطاء شائعة: الحكم من تركيبتين وتخمين الباقي. وخلط NAND ببوابة AND مدخلاها منفيان، وجدولاهما مختلفان. وكتابة الخرج المتوقع بدل المقروء على المصباح. ونسيان أن XOR تطفأ عند اتفاق الدخلين على 1 كما تطفأ عند اتفاقهما على 0.",
  mEn:"Common mistakes: judging from two combinations and guessing the rest. Confusing NAND with AND of negated inputs; their tables differ. Typing expected output instead of lamp-read output. Forgetting XOR darkens when inputs agree at 1 just as when they agree at 0."},
 quiz:[
  ["بوابة جدولها 0,1,1,1 بالترتيب 00,01,10,11 هي؟",["OR","AND","XOR"],0,"OR تطفأ عند 00 فقط وتضيء فيما عداها."],
  ["خرج NAND عند الدخلين 1 و1؟",["1","0","غير معرف"],1,"NAND نفي AND، وAND عند 11 تعطي 1 فنفيها 0."],
  ["ليه لازم التركيبات الأربع كلها لتعريف بوابة مخفية؟",["لأن المصباح يحتاج تسخينًا","لأن بوابات تتفق في صفوف وتختلف في صف واحد حاسم","لأن التغذية تنقص"],1,"صف واحد غير مقاس قد يكون الفاصل بين بوابتين مرشحتين."],
  ["خرج بوابة NAND يساوي صفرًا فقط عندما؟", ["A = B = 1", "A = B = 0", "يختلف المدخلان"], 0, "NAND هي AND معكوسة: صفر فقط عند اجتماع الواحدين."],
  ["خرج XOR عند تساوي المدخلين؟", ["صفر", "واحد", "غير معرف"], 0, "XOR تعطي واحدًا عند اختلاف المدخلين فقط."]],
 quizEn:[
  ["A gate with table 0,1,1,1 in order 00,01,10,11 is?",["OR","AND","XOR"],0,"OR darkens only at 00 and lights elsewhere."],
  ["NAND output with inputs 1 and 1?",["1","0","Undefined"],1,"NAND negates AND, and AND at 11 gives 1, so its negation is 0."],
  ["Why are all four combinations needed to identify a hidden gate?",["The lamp needs warming up","Gates agree on rows and differ on one decisive row","The supply runs down"],1,"One unmeasured row may be the separator between two candidate gates."],
  ["A NAND gate output is zero only when?", ["A = B = 1", "A = B = 0", "The inputs differ"], 0, "NAND is inverted AND: zero only when both inputs are 1."],
  ["An XOR output with equal inputs is?", ["Zero", "One", "Undefined"], 0, "XOR gives 1 only when the inputs differ."]],
 choice:{q:"بوابة خرجها 1 عند 00 فقط وصفر فيما عداها. هي؟",opts:["NOR","NAND","XOR"],ans:0,
  ex:"NOR نفي OR: تضيء فقط حين يكون الدخلان صفرين، جدولها 1,0,0,0."},
 choiceEn:{q:"A gate whose output is 1 only at 00 and zero elsewhere is?",opts:["NOR","NAND","XOR"],ans:0,
  ex:"NOR negates OR: it lights only when both inputs are zero, table 1,0,0,0."}
});
})();
})();
