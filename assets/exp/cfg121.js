"use strict";
/* Book-course experiment 121 (added 2026-12-13): full bench on the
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
 n:121,lab:"بصريات",lvl:1,spec:"optics",bookTag:"Hecht · Polarization",
 titleAr:"قانون مالوس: الاستقطاب وشدة الضوء",
 titleEn:"Malus's Law: Polarization and Light Intensity",
 goalAr:"تمرّر شعاع ليزر مستقطبًا عبر محلّل تدير زاويته على درجات متباعدة، وتقرأ الشدة النافذة على مقياس القدرة وتكتبها بنفسك. ترسم الشدة مقابل مربع جيب تمام الزاوية فيخرج خط مستقيم ميله الشدة القصوى I0، وتقارنها بالمقبولة لهذا المصدر.",
 goalEn:"Pass a polarized laser beam through an analyser whose angle you step over well-spread values, read the transmitted intensity on the power meter and type it yourself. Plot intensity against cosine squared of the angle: the straight line has slope I0, the maximum intensity, which you compare with the accepted value for this source.",
 topicsAr:["الاستقطاب الخطي والمحلّل", "قانون مالوس ومربع جيب التمام", "لماذا تنعدم الشدة عند التعامد", "استخراج الشدة القصوى من ميل خط"],
 formula:"I = I_0\\cos^2\\theta",
 settings:[0, 15, 30, 45, 60, 75, 80],setShort:"θ",fmtX:function(x){return x.toFixed(0)+"°";},
 setTitleAr:"زاوية المحلّل",setTitleEn:"Analyser angle",
 readTitle:"Transmitted intensity",readUnit:"µW",readMin:0,readMax:1000,res:1,scatter:0.004,
 samples:[
  {key:"a",v:820,nameAr:"المصدر أ",nameEn:"Source A"},
  {key:"b",v:640,nameAr:"المصدر ب",nameEn:"Source B"},
  {key:"c",v:470,nameAr:"المصدر ج",nameEn:"Source C"},
 ],
 trueRead:function(sm,x){return sm.v*Math.pow(Math.cos(x*Math.PI/180),2);},
 pt:function(r){return{x:Math.pow(Math.cos(r.x*Math.PI/180),2),y:r.read};},
 graph:{xAr:"cos²θ",xEn:"cos²θ",yAr:"الشدة I (µW)",yEn:"Intensity I (µW)",xMin:0,xMax:1.05,yMin:0,yMax:900,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : الشدة ضد مربع جيب تمام الزاوية",graphIntroEn:" : intensity against cosine squared of the angle",
 colsAr:["القياس", "الزاوية θ (°)", "الشدة I (µW)", "cos²θ", "الحالة", ""],colsEn:["Run", "Angle θ (°)", "Intensity I (µW)", "cos²θ", "Status", ""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(0),Math.pow(Math.cos(r.x*Math.PI/180),2).toFixed(3)];},
 tableAr:"، والزاوية من ضبطك والشدة من كتابتك أنت، والرسم الشدة ضد cos²θ وميله الشدة القصوى.",tableEn:", the angle from your setting and the intensity typed by you, the graph of intensity against cos²θ whose slope is the maximum intensity.",
 gateHintAr:"وزّع الزوايا من 0 إلى 80 درجة حتى ترى الانطفاء يقترب من الصفر.",gateHintEn:"Spread the angles from 0 to 80 degrees so you see the extinction approach zero.",
 ariaAr:"مساحة عمل مالوس: ليزر ومستقطب ومحلّل دوّار وكاشف. شغّل الطاقة، واضبط الزاوية، واقرأ الشدة واكتبها.",ariaEn:"The Malus workspace: laser, polarizer, rotating analyser and detector. Switch the power on, set the angle, read the intensity and type it.",
 hintAr:"شغّل الطاقة، واضبط زاوية المحلّل، واقرأ الشدة على مقياس القدرة واكتبها عند ست زوايا مختلفة على الأقل.",hintEn:"Switch the power on, set the analyser angle, read the intensity on the power meter and type it at six different angles at least.",
 keypadAr:"اقرأ الشدة على مقياس القدرة لأقرب 1 µW واكتبها بنفسك؛ تتسجل كما كتبتها.",keypadEn:"Read the intensity on the power meter to the nearest 1 µW and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";var a=st.x*Math.PI/180,glow=st.on?0.25+0.75*Math.pow(Math.cos(a),2):0.06;
   s+=H.box(p,30,130,140,104,"LASER","polarized");s+=H.led(100,196,st.on,"#ff5a4e");
   s+='<path d="M170 182 L560 182" stroke="#ff7a6e" stroke-width="'+(2+7*glow)+'" opacity="'+glow+'" stroke-linecap="round"/>';
   s+=H.box(p,205,118,86,128,"POLARIZER","fixed 0°");
   s+='<g transform="rotate('+st.x+' 405 182)"><rect x="362" y="118" width="86" height="128" rx="10" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
     +'<line x1="405" y1="128" x2="405" y2="236" stroke="#5ef2c0" stroke-width="3"/></g>';
   s+=txt(405,104,"ANALYSER θ = "+st.x+"°","#f0b93e",13);
   s+=txt(248,262,"axis 0°","#9fb0bd",11);
   s+=disp(p,470,286,230,104,"POWER METER · I",st.on?st.read.toFixed(0):"— —","µW · LC 1 µW");
   s+=H.box(p,30,318,360,64,L("عند 90° تنطفئ الشدة","AT 90° THE LIGHT DIES"),L("المحور المتعامد لا يمرّر شيئًا","a crossed axis transmits nothing"));
   s+=psuBox(p,st.on);return s;
 },
 fromFit:function(fit,sm){return{sym:"I0",value:fit.slope,unit:"µW",accepted:sm.v};},
 xrows:function(fit,out,sm){return[
   ["ميل خط الشدة ضد cos²θ","The slope of intensity against cos²θ","slope = "+fit.slope.toFixed(1)+" µW"],
   ["مقطع الخط، وهو صفر نظريًا عند التعامد","The intercept, theoretically zero at crossing","intercept = "+fit.inter.toFixed(1)],
   ["التعويض: الشدة القصوى من الميل","Substituting: maximum intensity from the slope","I0 = "+out.value.toFixed(0)+" µW"]];},
 explainAr:function(out,err,sm){return "أدرت المحلّل وقرأت الشدة النافذة وكتبتها بنفسك عند ست زوايا مختلفة على الأقل. رسم الشدة ضد cos²θ أعطى خطًا ميله الشدة القصوى "+out.value.toFixed(0)+" µW ضد المقبولة "+out.accepted+" µW بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: المحلّل يأخذ مركبة المجال على محوره، والشدة مربع المركبة فتتبع cos²θ.";},
 explainEn:function(out,err,sm){return "You rotated the analyser and read and typed the transmitted intensity yourself at six different angles at least. Plotting intensity against cos²θ gave a line whose slope is the maximum intensity "+out.value.toFixed(0)+" µW against the accepted "+out.accepted+" µW, an error of "+err.toFixed(2)+" percent. The lesson: the analyser takes the field component along its axis, and intensity is the square of that component, hence cos²θ.";},
 reportCols:{x:["الزاوية θ (°)","Angle θ (°)"],read:["الشدة I (µW)","Intensity I (µW)"]},
 instr:{
  aimAr:"استخراج الشدة القصوى لشعاع مستقطب من ميل خط قانون مالوس، وفهم الاستقطاب الخطي.",
  aimEn:"To extract the maximum intensity of a polarized beam from the slope of Malus's law, understanding linear polarization.",
  ideaAr:"الضوء المستقطب خطيًا مجالُه الكهربائي يهتز في مستوي واحد. المحلّل يمرّر فقط مركبة المجال على محوره، فتتناسب الشدة النافذة مع مربع جيب تمام الزاوية بين الاستقطاب والمحور.",
  ideaEn:"Linearly polarized light has its electric field oscillating in one plane. The analyser passes only the field component along its axis, so transmitted intensity follows cosine squared of the angle between polarization and axis.",
  worksAr:"المستقطب الأول ثابت عند صفر درجة، والمحلّل يدور على درجات معلنة، والكاشف يعرض الشدة بالميكروواط لأقرب واحد. عند تسعين درجة تنطفئ الشدة نظريًا.",
  worksEn:"The first polarizer is fixed at zero degrees, the analyser rotates over stated steps, and the detector shows intensity in microwatts to the nearest one. At ninety degrees the intensity theoretically vanishes.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها، والزاوية من وسادتي + و− أو القائمة، والقراءة تكتبها بالكيباد.",
  movesEn:"Everything is by hand: power from its switch, angle from the + and − pads or the menu, and the reading typed on the keypad.",
  extractAr:"من أرقامك أنت: الشدة ضد cos²θ خط مستقيم يمر بنقطة الأصل ميله I0، تقارنه بالمقبول بنسبة خطأ ودرجة من مئة.",
  extractEn:"From your own numbers: intensity against cos²θ is a straight line through the origin with slope I0, compared with the accepted value with percentage error and marks out of 100.",
  watchAr:"أخطاء شائعة: رسم الشدة ضد الزاوية نفسها وتوقع خط مستقيم، والخلط بين الشدة وسعة المجال فالأولى مربع الثانية.",
  watchEn:"Common mistakes: plotting intensity against the angle itself expecting a straight line, and confusing intensity with field amplitude, the first being the square of the second.",
  stepsAr:["شغّل الطاقة ولاحظ الشعاع يمر عبر المستقطب والمحلّل.", "اضبط زاوية المحلّل على درجات متباعدة من صفر إلى ثمانين.", "اقرأ الشدة على مقياس القدرة واكتبها بالكيباد عند كل زاوية.", "افتح الرسم والاستخراج: الشدة ضد cos²θ وميله I0، ثم أنهِ."],
  stepsEn:["Switch the power on and watch the beam pass the polarizer and analyser.", "Set the analyser angle over well-spread steps from zero to eighty degrees.", "Read the intensity on the power meter and type it on the keypad at each angle.", "Open graph and extraction: intensity against cos²θ with slope I0, then finish."]},
 prep:{
  methodAr:["شغّل الطاقة واضبط زاوية المحلّل.", "اقرأ الشدة واكتبها بالكيباد.", "كرر عند ست زوايا متباعدة على الأقل ثم استخرج I0 من الميل."],methodEn:["Switch the power on and set the analyser angle.", "Read the intensity and type it on the keypad.", "Repeat at six spread angles at least, then extract I0 from the slope."],
  objAr:["فهم الاستقطاب الخطي ومركبة المجال.", "قياس قانون مالوس واستخراج الشدة القصوى من ميل."],objEn:["Understand linear polarization and the field component.", "Measure Malus's law and extract maximum intensity from a slope."],
  princAr:"الشدة النافذة تساوي الشدة القصوى مضروبة في مربع جيب تمام الزاوية، فرسمها ضد cos²θ خط ميله I0.",princEn:"Transmitted intensity equals maximum intensity times cosine squared of the angle, so plotting it against cos²θ gives a line of slope I0.",
  predQAr:"محلّل عند 60 درجة من الاستقطاب. الشدة النافذة كسرًا من القصوى؟",predQEn:"An analyser at 60 degrees to the polarization. Transmitted intensity as a fraction of maximum?",
  predOptsAr:["الربع", "النصف", "ثلاثة الأرباع"],predOptsEn:["One quarter", "One half", "Three quarters"],
  predVerdAr:["توقعك: الربع، وهو الصواب لأن cos60 يساوي النصف ومربعه الربع.", "توقعك: النصف، وهذا جيب التمام نفسه لا مربعه؛ الشدة تتبع المربع.", "توقعك: ثلاثة الأرباع، وهذا عند 30 درجة لا 60."],predVerdEn:["Your prediction: one quarter, and that is right because cos60 is a half and its square a quarter.", "Your prediction: one half; that is the cosine itself, not its square, and intensity follows the square.", "Your prediction: three quarters; that is at 30 degrees, not 60."],
  guideAr:"هدفك الشدة القصوى من ميل رسم الشدة ضد cos²θ، والانطفاء عند التعامد علامة القانون.",guideEn:"Your goal is the maximum intensity from the slope of intensity against cos²θ, extinction at crossing being the law's signature.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لـI0 من الميل.",guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for I0 from the slope."},
 theory:{
  sAr:"الضوء موجة كهرومغناطيسية مجالها الكهربائي عمودي على اتجاه الانتشار. إذا اهتز المجال في مستوي واحد ثابت فالضوء مستقطب خطيًا، والمستقطب يختار هذا المستوي، والمحلّل بعده يختبره بزاوية معلومة.",
  sEn:"Light is an electromagnetic wave whose electric field is perpendicular to propagation. If the field oscillates in one fixed plane the light is linearly polarized; a polarizer selects that plane and an analyser after it tests it at a known angle.",
  fx:"I = I_0\\cos^2\\theta",
  fpAr:"قانون مالوس: الشدة النافذة تساوي الشدة القصوى عند التوازي مضروبة في مربع جيب تمام الزاوية بين محور المحلّل واتجاه الاستقطاب.",
  fpEn:"Malus's law: transmitted intensity equals the maximum intensity at parallel axes times cosine squared of the angle between analyser axis and polarization direction.",
  dAr:"الشدة القصوى مخفية لكل مصدر وتستخرجها من الميل، والزاوية معلنة على درجات، والشدة تقرأ لأقرب ميكروواط واحد.",
  dEn:"The maximum intensity is hidden for each source and extracted from the slope; the angle is stated in steps and intensity read to the nearest microwatt.",
  derAr:"الاشتقاق: مركبة المجال على محور المحلّل تساوي E0 cosθ، والشدة تتناسب مع مربع سعة المجال، فتخرج I تساوي I0 cos²θ مباشرة.",
  derEn:"Derivation: the field component along the analyser axis is E0 cosθ, and intensity is proportional to field amplitude squared, giving I equals I0 cos²θ directly.",
  expAr:"مثال محلول: شدة قصوى 800 µW وعند 45 درجة يمر النصف أي 400 µW لأن cos²45 تساوي النصف، وعند 60 يمر الربع أي 200 µW.",
  expEn:"Worked example: maximum intensity 800 µW; at 45 degrees half passes, 400 µW, since cos²45 is a half, and at 60 a quarter passes, 200 µW.",
  aAr:"افتراضات النموذج: مستقطبات مثالية لا تمتص من المركبة الموازية ولا تسرّب المتعامدة، وشعاع أحادي الاتجاه بلا ضوء شارد.",
  aEn:"Model assumptions: ideal polarizers that neither absorb the parallel component nor leak the crossed one, and a collimated beam with no stray light.",
  mAr:"أخطاء شائعة: توقع تناسب الشدة مع cosθ لا مربعها، والظن أن المحلّل يدوّر الاستقطاب بدل اختيار مركبة منه.",
  mEn:"Common mistakes: expecting intensity to follow cosθ rather than its square, and thinking the analyser rotates the polarization instead of selecting a component."},
 quiz:[["محلّل عند 90 درجة من الاستقطاب. الشدة؟", ["صفر", "النصف", "القصوى"], 0, "cos90 صفر فتنطفئ الشدة."], ["عند أي زاوية تمر نصف الشدة القصوى؟", ["45 درجة", "30 درجة", "60 درجة"], 0, "cos²45 يساوي النصف."], ["لماذا المربع في قانون مالوس؟", ["لأن الشدة مربع سعة المجال", "لأن الزاوية تتضاعف", "لأن المحلّل يمتص النصف"], 0, "المركبة cosθ والشدة مربعها."], ["شدة قصوى 600 µW وعند 60 درجة؟", ["150 µW", "300 µW", "450 µW"], 0, "الربع من 600 يساوي 150."], ["ميل خط الشدة ضد cos²θ هو؟", ["I0", "مقلوب I0", "صفر دائمًا"], 0, "الميل هو الشدة القصوى نفسها."]],
 quizEn:[["An analyser at 90 degrees to the polarization. Intensity?", ["Zero", "Half", "Maximum"], 0, "cos90 is zero, so intensity vanishes."], ["At what angle does half the maximum intensity pass?", ["45 degrees", "30 degrees", "60 degrees"], 0, "cos²45 equals a half."], ["Why the square in Malus's law?", ["Intensity is field amplitude squared", "The angle doubles", "The analyser absorbs half"], 0, "The component is cosθ and intensity its square."], ["Maximum 600 µW, at 60 degrees?", ["150 µW", "300 µW", "450 µW"], 0, "A quarter of 600 is 150."], ["The slope of intensity against cos²θ is?", ["I0", "1/I0", "Always zero"], 0, "The slope is the maximum intensity itself."]],
 choice:{"q": "شدة قصوى 1000 µW ومحلّل عند 30 درجة. النافذة تقريبًا؟", "opts": ["750 µW", "500 µW", "250 µW"], "ans": 0, "ex": "cos²30 يساوي ثلاثة أرباع فالنافذة 750 µW."},
 choiceEn:{"q": "Maximum 1000 µW, analyser at 30 degrees. Transmitted about?", "opts": ["750 µW", "500 µW", "250 µW"], "ans": 0, "ex": "cos²30 is three quarters, so 750 µW passes."}
});
})();
