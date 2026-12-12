"use strict";
/* Book-course experiment 126 (added 2026-12-13): full bench on the
   shared workspace room engine, three samples with hidden true
   values, typed readings, graph + extraction, grading /100. */
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;
function txt(x,y,s,fill,size,anchor){
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" font-size="'+(size||12)+'" font-weight="700" fill="'+(fill||"#c9d4de")+'">'+s+'</text>';
}
EXPS.push({
 n:126,lab:"ميكانيكا",lvl:1,spec:"mech",bookTag:"Serway · Oscillations",
 titleAr:"اهتزاز مخمّد: التناقص اللوغاريتمي",
 titleEn:"Damped Oscillation: Logarithmic Decrement",
 goalAr:"تطلق نظام كتلة وزنبرك في وسط لزج من سعة معلنة 120 mm، وتقرأ سعة القمة بعد أعداد دورات معلنة متباعدة وتكتبها بنفسك. ترسم لوغاريتم السعة مقابل رقم الدورة فيخرج ميل الخط بالتناقص اللوغاريتمي لكل دورة، وتقارنه بالمقبول لهذا الوسط.",
 goalEn:"Release a mass-spring system in a viscous medium from a stated amplitude of 120 mm, read the peak amplitude after well-spread stated cycle counts and type it yourself. Plot log amplitude against cycle number: the slope is the logarithmic decrement per cycle, compared with the accepted value for this medium.",
 topicsAr:["الاهتزاز المخمّد واللزوجة", "السعة تسقط أسيًا مع الدورات", "التناقص اللوغاريتمي لكل دورة", "استخراج التناقص من ميل خط"],
 formula:"A_n = A_0 e^{-\\delta n} \\qquad \\ln A_n = \\ln A_0 - \\delta n",
 settings:[0, 2, 4, 6, 8, 10, 12, 14],setShort:"n",fmtX:function(x){return x.toFixed(0)+" cycles";},
 setTitleAr:"رقم الدورة",setTitleEn:"Cycle number",
 readTitle:"Peak amplitude",readUnit:"mm",readMin:0,readMax:140,res:0.5,scatter:0.004,
 samples:[
  {key:"a",v:0.08,nameAr:"الوسط أ",nameEn:"Medium A"},
  {key:"b",v:0.14,nameAr:"الوسط ب",nameEn:"Medium B"},
  {key:"c",v:0.22,nameAr:"الوسط ج",nameEn:"Medium C"},
 ],
 trueRead:function(sm,x){return 120*Math.exp(-sm.v*x);},
 pt:function(r){return{x:r.x,y:Math.log(Math.max(r.read,0.5))};},
 graph:{xAr:"رقم الدورة n",xEn:"Cycle number n",yAr:"ln A (A بالمليمتر)",yEn:"ln A (A in mm)",xMin:0,xMax:15,yMin:2.5,yMax:5,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);}},
 graphIntroAr:" : لوغاريتم السعة ضد رقم الدورة",graphIntroEn:" : log amplitude against cycle number",
 colsAr:["القياس", "الدورة n", "السعة A (mm)", "ln A", "الحالة", ""],colsEn:["Run", "Cycle n", "Amplitude A (mm)", "ln A", "Status", ""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),Math.log(Math.max(r.read,0.5)).toFixed(3)];},
 tableAr:"، ورقم الدورة من ضبطك والسعة من كتابتك أنت، والرسم ln A ضد الدورة وميله سالب التناقص.",tableEn:", cycle number from your setting and amplitude typed by you, the graph of ln A against cycle whose slope is minus the decrement.",
 gateHintAr:"وزّع الدورات من 0 إلى 14 حتى يتراكم السقوط فوق ضوضاء القراءة.",gateHintEn:"Spread cycles from 0 to 14 so the decay accumulates above reading noise.",
 ariaAr:"مساحة عمل الاهتزاز المخمّد: كتلة وزنبرك في وسط لزج ومسطرة سعة. شغّل الطاقة، واضبط الدورة، واقرأ السعة واكتبها.",ariaEn:"The damped oscillation workspace: mass and spring in a viscous medium with amplitude ruler. Switch on, set cycle, read amplitude and type it.",
 hintAr:"شغّل الطاقة، واضبط رقم الدورة، واقرأ سعة القمة واكتبها عند ست دورات مختلفة على الأقل.",hintEn:"Switch the power on, set the cycle number, read the peak amplitude and type it at six different cycles at least.",
 keypadAr:"اقرأ السعة على المسطرة لأقرب 0.5 mm واكتبها بنفسك.",keypadEn:"Read the amplitude on the ruler to the nearest 0.5 mm and type it yourself.",
 scene:function(p,b,sm,st){
   var s="";var amp=st.on?Math.max(8,st.read*0.85):102,coil="";
   for(var i=0;i<8;i++){var yy=70+i*16;coil+='<line x1="'+(i%2?300:360)+'" y1="'+yy+'" x2="'+(i%2?360:300)+'" y2="'+(yy+16)+'" stroke="#5ef2c0" stroke-width="4"/>';}
   s+='<rect x="270" y="52" width="120" height="18" rx="6" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>'+coil;
   s+='<rect x="180" y="196" width="300" height="104" rx="14" fill="#123a4a" opacity="0.85" stroke="#2fd4a7"/>'
     +txt(330,292,L("وسط لزج","VISCOUS MEDIUM"),"#9fd8e8",12);
   s+='<rect x="'+(330-amp/2)+'" y="198" width="'+amp+'" height="58" rx="10" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
     +txt(330,232,"MASS","#d7e6e1",12.5);
   s+='<line x1="'+(330-amp/2)+'" y1="182" x2="'+(330+amp/2)+'" y2="182" stroke="#f0b93e" stroke-width="3"/>'
     +txt(330,170,"A = "+(st.on?st.read.toFixed(1):"120.0")+" mm · n = "+st.x,"#f0b93e",13);
   s+=disp(p,430,318,240,104,"AMPLITUDE · A",st.on?st.read.toFixed(1):"— —","mm · LC 0.5 mm");
   s+=H.box(p,30,318,350,64,L("كل دورة تأخذ نسبة من السعة","EACH CYCLE TAKES A FRACTION"),L("السقوط أسي لا خطي","decay is exponential, not linear"));
   s+=psuBox(p,st.on);return s;
 },
 fromFit:function(fit,sm){return{sym:"δ",value:-fit.slope,unit:"/cycle",accepted:sm.v};},
 xrows:function(fit,out,sm){return[
   ["ميل خط ln A ضد رقم الدورة","The slope of ln A against cycle number","slope = "+fit.slope.toFixed(4)+" /cycle"],
   ["مقطع الخط، وهو لوغاريتم السعة المعلنة","The intercept, log of the stated amplitude","intercept = "+fit.inter.toFixed(3)],
   ["التعويض: التناقص اللوغاريتمي من الميل","Substituting: logarithmic decrement from the slope","δ = "+out.value.toFixed(3)+" /cycle"]];},
 explainAr:function(out,err,sm){return "أطلقت النظام وقرأت سعة القمة وكتبتها بنفسك عند ست دورات مختلفة على الأقل. رسم ln A ضد الدورة أعطى خطًا ميله يعطي التناقص "+out.value.toFixed(3)+" لكل دورة ضد المقبول "+out.accepted+" بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: التخميد اللزج يأخذ نسبة ثابتة من السعة كل دورة.";},
 explainEn:function(out,err,sm){return "You released the system and read and typed the peak amplitude yourself at six different cycles at least. Plotting ln A against cycle gave a line whose slope yields decrement "+out.value.toFixed(3)+" per cycle against the accepted "+out.accepted+", an error of "+err.toFixed(2)+" percent. The lesson: viscous damping takes a constant fraction of amplitude each cycle.";},
 reportCols:{x:["الدورة n","Cycle n"],read:["السعة A (mm)","Amplitude A (mm)"]},
 instr:{
  aimAr:"استخراج التناقص اللوغاريتمي لاهتزاز مخمّد من ميل خط لوغاريتم السعة ضد الدورة.",
  aimEn:"To extract the logarithmic decrement of a damped oscillation from the slope of log amplitude against cycle.",
  ideaAr:"قوة التخميد اللزج تتناسب مع السرعة، فتفقد السعة نسبة ثابتة كل دورة وتسقط أسيًا، واللوغاريتم يحول السقوط خطًا مستقيمًا.",
  ideaEn:"Viscous damping force is proportional to velocity, so amplitude loses a constant fraction each cycle and decays exponentially; the logarithm straightens it.",
  worksAr:"السعة الابتدائية معلنة 120 mm، ورقم الدورة معلن على درجات، والسعة تقرأ على مسطرة لأقرب نصف مليمتر.",
  worksEn:"Initial amplitude is stated 120 mm, cycle number in stated steps, and amplitude read on a ruler to the nearest half millimetre.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها، والدورة من الوسادات أو القائمة، والقراءة بالكيباد.",
  movesEn:"Everything is by hand: power from its switch, cycle from pads or menu, reading on the keypad.",
  extractAr:"من أرقامك أنت: ln A ضد الدورة خط ميله سالب التناقص اللوغاريتمي، تقارنه بالمقبول ودرجة من مئة.",
  extractEn:"From your own numbers: ln A against cycle is a line of slope minus the logarithmic decrement, compared out of 100.",
  watchAr:"أخطاء شائعة: رسم السعة نفسها ضد الدورة وتوقع خط، والخلط بين التناقص لكل دورة ولكل ثانية.",
  watchEn:"Common mistakes: plotting amplitude itself against cycle expecting a line, and confusing decrement per cycle with per second.",
  stepsAr:["شغّل الطاقة ولاحظ الكتلة تهتز في الوسط اللزج.", "اضبط رقم الدورة على درجات من 0 إلى 14.", "اقرأ سعة القمة واكتبها عند كل دورة.", "افتح الرسم: ln A ضد الدورة وميله سالب التناقص، ثم أنهِ."],
  stepsEn:["Switch on and watch the mass oscillate in the viscous medium.", "Set cycle number over steps from 0 to 14.", "Read the peak amplitude and type it at each cycle.", "Open the graph: ln A against cycle, slope minus the decrement, then finish."]},
 prep:{
  methodAr:["شغّل الطاقة واضبط رقم الدورة.", "اقرأ السعة واكتبها.", "كرر عند ست دورات متباعدة ثم استخرج التناقص من الميل."],methodEn:["Switch on and set the cycle number.", "Read the amplitude and type it.", "Repeat at six spread cycles, then extract the decrement from the slope."],
  objAr:["فهم التخميد اللزج والسقوط الأسي.", "قياس التناقص اللوغاريتمي من ميل خط."],objEn:["Understand viscous damping and exponential decay.", "Measure the logarithmic decrement from a slope."],
  princAr:"السعة بعد n دورة تساوي الابتدائية في أس سالب التناقص في n، فلوغاريتمها خط ميله سالب التناقص.",princEn:"Amplitude after n cycles equals the initial times e to minus decrement times n, so its logarithm is a line of slope minus the decrement.",
  predQAr:"تناقص لوغاريتمي 0.10 لكل دورة. بعد 10 دورات السعة كسرًا من الابتدائية؟",predQEn:"Logarithmic decrement 0.10 per cycle. After 10 cycles amplitude as a fraction of initial?",
  predOptsAr:["نحو 0.37", "نحو 0.90", "صفر تمامًا"],predOptsEn:["About 0.37", "About 0.90", "Exactly zero"],
  predVerdAr:["توقعك: 0.37، وهو الصواب لأن أس سالب واحد يساوي ذلك.", "توقعك: 0.90، وهذا طرح خطي لا سقوط أسي.", "توقعك: صفر، والسقوط الأسي يقترب من الصفر ولا يبلغه."],predVerdEn:["Your prediction: 0.37, right since e to minus one is that.", "Your prediction: 0.90; that is linear subtraction, not exponential decay.", "Your prediction: zero, but exponential decay approaches zero without reaching it."],
  guideAr:"هدفك التناقص اللوغاريتمي من ميل رسم ln A ضد الدورة.",guideEn:"Your goal is the logarithmic decrement from the slope of ln A against cycle.",
  guideExAr:"افتح لوحة الرسم لترى الخط وخطوات تعويض التناقص.",guideExEn:"Open the graph panel to see the line and decrement substitution."},
 theory:{
  sAr:"لا اهتزاز حقيقي يدوم للأبد: مقاومة الوسط تسرق الطاقة كل دورة. إذا كانت المقاومة لزجة تتناسب مع السرعة كان سقوط السعة أسيًا منتظمًا يقاس برقم واحد هو التناقص اللوغاريتمي.",
  sEn:"No real oscillation lasts forever: medium resistance steals energy each cycle. If resistance is viscous, proportional to velocity, amplitude decays exponentially and regularly, measured by one number, the logarithmic decrement.",
  fx:"A_n = A_0 e^{-\\delta n} \\qquad \\ln A_n = \\ln A_0 - \\delta n",
  fpAr:"السعة بعد n دورة تساوي السعة الابتدائية مضروبة في أس سالب التناقص اللوغاريتمي في n، فلوغاريتم السعة خط مستقيم في n.",
  fpEn:"Amplitude after n cycles equals initial amplitude times e to minus logarithmic decrement times n, so log amplitude is a straight line in n.",
  dAr:"التناقص مخفي لكل وسط وتستخرجه من الميل، والسعة الابتدائية معلنة 120 mm، والسعة تقرأ لأقرب نصف مليمتر.",
  dEn:"Each medium's decrement is hidden and extracted from the slope; initial amplitude is stated 120 mm and amplitude read to the nearest half millimetre.",
  derAr:"الاشتقاق: معادلة الحركة بتخميد لزج حلها اهتزاز بسعة أسية السقوط، ونسبة سعتين متتاليتين ثابتة لوغاريتمها هو التناقص.",
  derEn:"Derivation: the equation of motion with viscous damping solves to oscillation with exponentially decaying amplitude; the ratio of successive amplitudes is constant and its logarithm is the decrement.",
  expAr:"مثال محلول: تناقص 0.14 وسعة ابتدائية 120 mm يعطيان بعد 10 دورات سعة 120 في أس سالب 1.4 أي نحو 29.6 mm.",
  expEn:"Worked example: decrement 0.14 and initial amplitude 120 mm give after 10 cycles 120 times e to minus 1.4, about 29.6 mm.",
  aAr:"افتراضات النموذج: تخميد لزج خطي، وسعة صغيرة ضمن خطية الزنبرك، وحرارة وسط ثابتة.",
  aEn:"Model assumptions: linear viscous damping, small amplitude within spring linearity, and constant medium temperature.",
  mAr:"أخطاء شائعة: توقع سقوط خطي للسعة، والخلط بين التناقص اللوغاريتمي ونسبة التخميد نفسها فهما مرتبطان لا متطابقان.",
  mEn:"Common mistakes: expecting linear amplitude decay, and confusing logarithmic decrement with the damping ratio itself; they are related, not identical."},
 quiz:[["سعة تسقط أسيًا. رسم أي كمية يعطي خطًا؟", ["لوغاريتم السعة ضد الدورة", "السعة ضد الدورة", "مربع السعة ضد الدورة"], 0, "اللوغاريتم يستقيم الأسّي."], ["تناقص 0.20 بعد 5 دورات. الكسر الباقي؟", ["نحو 0.37", "نحو 0.80", "نحو 0.20"], 0, "أس سالب واحد يساوي 0.37."], ["ميل خط ln A ضد n هو؟", ["سالب التناقص", "التناقص نفسه موجبًا", "السعة الابتدائية"], 0, "الميل سالب δ."], ["تخميد أكبر يعني تناقصًا؟", ["أكبر", "أصغر", "ثابتًا"], 0, "سقوط أسرع لكل دورة."], ["مقطع خط ln A هو؟", ["لوغاريتم السعة الابتدائية", "صفر", "التناقص"], 0, "عند n صفر السعة ابتدائية."]],
 quizEn:[["Exponentially decaying amplitude. Which plot is straight?", ["Log amplitude against cycle", "Amplitude against cycle", "Amplitude squared against cycle"], 0, "Logarithm straightens exponentials."], ["Decrement 0.20 after 5 cycles. Fraction left?", ["About 0.37", "About 0.80", "About 0.20"], 0, "e to minus one is 0.37."], ["Slope of ln A against n is?", ["Minus the decrement", "The decrement positive", "Initial amplitude"], 0, "Slope is minus delta."], ["Stronger damping means decrement?", ["Larger", "Smaller", "Constant"], 0, "Faster decay per cycle."], ["Intercept of ln A line is?", ["Log initial amplitude", "Zero", "The decrement"], 0, "At n zero amplitude is initial."]],
 choice:{"q": "تناقص 0.10 وسعة ابتدائية 100 mm. بعد 20 دورة السعة تقريبًا؟", "opts": ["13.5 mm", "50 mm", "0 mm"], "ans": 0, "ex": "100 في أس سالب 2 يساوي نحو 13.5 mm."},
 choiceEn:{"q": "Decrement 0.10, initial 100 mm. After 20 cycles amplitude about?", "opts": ["13.5 mm", "50 mm", "0 mm"], "ans": 0, "ex": "100 times e to minus 2 is about 13.5 mm."}
});
})();
