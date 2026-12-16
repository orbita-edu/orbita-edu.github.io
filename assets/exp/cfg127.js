"use strict";
/* Book-course experiment 127 (added 2026-12-13): full bench on the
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
 n:127,lab:"حرارة وخواص المادة",lvl:1,spec:"heat",bookTag:"Cengel · Conduction",
 titleAr:"جدار مركب: معامل انتقال الحرارة الكلي U",
 titleEn:"Composite Wall: Overall Heat Transfer Coefficient",
 goalAr:"تعرّض جدارًا مركبًا مساحته المعلنة 2.0 m² لفرق حرارة تضبطه على درجات متباعدة، وتقرأ معدل الحرارة النافذة على مقياس القدرة الحرارية وتكتبه بنفسك. ترسم المعدل مقابل فرق الحرارة فيخرج ميل الخط بحاصل ضرب U في المساحة، فتستخرج معامل الانتقال الكلي وتقارنه بالمقبول.",
 goalEn:"Expose a composite wall of stated area 2.0 m² to a temperature difference you step over well-spread values, read the heat rate on the thermal power meter and type it yourself. Plot heat rate against temperature difference: the slope is U times area, extracting the overall coefficient for comparison with the accepted value.",
 topicsAr:["التوصيل عبر جدار مركب", "معامل الانتقال الكلي U", "المقاومات الحرارية على التوالي", "استخراج U من ميل خط"],
 formula:"Q = UA\\,\\Delta T",
 settings:[10, 15, 20, 25, 30, 35, 40, 45],setShort:"ΔT",fmtX:function(x){return x.toFixed(0)+" K";},
 setTitleAr:"فرق الحرارة",setTitleEn:"Temperature difference",
 readTitle:"Heat rate",readUnit:"W",readMin:0,readMax:160,res:0.1,scatter:0.004,
 samples:[
  {key:"a",v:0.45,nameAr:"الجدار أ",nameEn:"Wall A"},
  {key:"b",v:0.8,nameAr:"الجدار ب",nameEn:"Wall B"},
  {key:"c",v:1.3,nameAr:"الجدار ج",nameEn:"Wall C"},
 ],
 trueRead:function(sm,x){return sm.v*2.0*x;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"فرق الحرارة ΔT (K)",xEn:"Temperature difference ΔT (K)",yAr:"معدل الحرارة Q (W)",yEn:"Heat rate Q (W)",xMin:0,xMax:50,yMin:0,yMax:130,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : معدل الحرارة ضد فرق الحرارة",graphIntroEn:" : heat rate against temperature difference",
 colsAr:["القياس", "فرق الحرارة ΔT (K)", "معدل الحرارة Q (W)", "Q/ΔT (W/K)", "الحالة", ""],colsEn:["Run", "ΔT (K)", "Heat rate Q (W)", "Q/ΔT (W/K)", "Status", ""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(r.read/Math.max(r.x,1)).toFixed(2)];},
 tableAr:"، وفرق الحرارة من ضبطك والمعدل من كتابتك أنت، والرسم المعدل ضد الفرق وميله U في المساحة.",tableEn:", temperature difference from your setting and heat rate typed by you, the graph of heat rate against difference whose slope is U times area.",
 gateHintAr:"وزّع فرق الحرارة من 10 إلى 45 K حتى تظهر خطية المعدل بوضوح.",gateHintEn:"Spread the difference from 10 to 45 K so heat-rate linearity shows clearly.",
 ariaAr:"مساحة عمل الجدار المركب: طبقات عزل وحساسا حرارة ومقياس قدرة حرارية. شغّل الطاقة، واضبط فرق الحرارة، واقرأ المعدل واكتبه.",ariaEn:"The composite wall workspace: insulation layers, two temperature sensors and a thermal power meter. Switch on, set the difference, read the rate and type it.",
 hintAr:"شغّل الطاقة، واضبط فرق الحرارة، واقرأ معدل الحرارة واكتبه عند ستة فروق مختلفة على الأقل.",hintEn:"Switch the power on, set the temperature difference, read the heat rate and type it at six different differences at least.",
 keypadAr:"اقرأ معدل الحرارة لأقرب 0.1 W واكتبه بنفسك.",keypadEn:"Read the heat rate to the nearest 0.1 W and type it yourself.",
 scene:function(p,b,sm,st){
   var s="";var hot=20+st.x;
   s+=H.box(p,30,110,140,150,"HOT SIDE",hot+" °C");s+=H.led(100,232,st.on,"#ff8a5e");
   var cols=["#8a5a3b","#d9c27a","#7a8a99"];
   for(var i=0;i<3;i++){s+='<rect x="'+(215+i*62)+'" y="100" width="54" height="170" rx="8" fill="'+cols[i]+'" stroke="#0b0e11" stroke-width="1.4"/>';}
   s+=txt(308,292,"COMPOSITE WALL · A = 2.0 m²","#f0b93e",12.5);
   for(var j=0;j<4;j++){var yy=130+j*36;s+='<path d="M420 '+yy+' h70" stroke="#ff8a5e" stroke-width="3" opacity="'+(st.on?0.9:0.2)+'"/>'
     +'<path d="M490 '+yy+' l-12 -6 v12 Z" fill="#ff8a5e" opacity="'+(st.on?0.9:0.2)+'"/>';}
   s+=H.box(p,510,110,140,150,"COLD SIDE","20 °C");
   s+=disp(p,430,318,240,104,"HEAT RATE · Q",st.on?st.read.toFixed(1):"- -","W · LC 0.1 W");
   s+=H.box(p,30,318,350,64,L("كل طبقة مقاومة حرارية","EACH LAYER IS A THERMAL RESISTANCE"),L("المقاومات على التوالي تجمع","series resistances add"));
   s+=psuBox(p,st.on);return s;
 },
 fromFit:function(fit,sm){return{sym:"U",value:fit.slope/2.0,unit:"W/m²K",accepted:sm.v};},
 xrows:function(fit,out,sm){return[
   ["ميل خط معدل الحرارة ضد فرق الحرارة","The slope of heat rate against temperature difference","slope = "+fit.slope.toFixed(3)+" W/K"],
   ["مقطع الخط، وهو صفر نظريًا","The intercept, theoretically zero","intercept = "+fit.inter.toFixed(2)],
   ["التعويض: معامل الانتقال U = slope/A","Substituting: coefficient U = slope/A","U = "+out.value.toFixed(3)+" W/m²K"]];},
 explainAr:function(out,err,sm){return "غيّرت فرق الحرارة وقرأت معدل الحرارة وكتبته بنفسك عند ستة فروق مختلفة على الأقل. رسم المعدل ضد الفرق أعطى خطًا ميله يعطي معامل الانتقال "+out.value.toFixed(3)+" W/m²K ضد المقبول "+out.accepted+" W/m²K بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: كل طبقة مقاومة حرارية والمجموع على التوالي يحدد U.";},
 explainEn:function(out,err,sm){return "You varied the temperature difference and read and typed the heat rate yourself at six different differences at least. Plotting rate against difference gave a line whose slope yields coefficient "+out.value.toFixed(3)+" W/m²K against the accepted "+out.accepted+" W/m²K, an error of "+err.toFixed(2)+" percent. The lesson: each layer is a thermal resistance and their series sum sets U.";},
 reportCols:{x:["فرق الحرارة ΔT (K)","ΔT (K)"],read:["معدل الحرارة Q (W)","Heat rate Q (W)"]},
 instr:{
  aimAr:"استخراج معامل انتقال الحرارة الكلي لجدار مركب من ميل خط المعدل ضد فرق الحرارة.",
  aimEn:"To extract a composite wall's overall heat transfer coefficient from the slope of heat rate against temperature difference.",
  ideaAr:"الحرارة تعبر طبقات الجدار على التوالي، فتجمع مقاوماتها الحرارية، ومقلوب المجموع لكل وحدة مساحة هو معامل الانتقال الكلي U.",
  ideaEn:"Heat crosses wall layers in series, so their thermal resistances add; the reciprocal of the sum per unit area is the overall coefficient U.",
  worksAr:"مساحة الجدار معلنة 2.0 m² والجانب البارد ثابت، وفرق الحرارة معلن بالكلفن، والمقياس يعرض المعدل لأقرب عُشر واط.",
  worksEn:"Wall area is stated 2.0 m² with the cold side fixed, temperature difference stated in kelvin, and the meter shows rate to the nearest tenth of a watt.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها، وفرق الحرارة من الوسادات أو القائمة، والقراءة بالكيباد.",
  movesEn:"Everything is by hand: power from its switch, difference from pads or menu, reading on the keypad.",
  extractAr:"من أرقامك أنت: المعدل ضد فرق الحرارة خط يمر بالأصل ميله U في المساحة، فالمعامل الميل على المساحة، ودرجة من مئة.",
  extractEn:"From your own numbers: rate against difference is a line through the origin of slope U times area, so U is slope over area, out of 100.",
  watchAr:"أخطاء شائعة: جمع موصليات الطبقات بدل مقاوماتها، ونسيان قسمة الميل على المساحة المعلنة.",
  watchEn:"Common mistakes: adding layer conductances instead of resistances, and forgetting to divide the slope by the stated area.",
  stepsAr:["شغّل الطاقة ولاحظ أسهم الحرارة تعبر الطبقات.", "اضبط فرق الحرارة على درجات من 10 إلى 45 K.", "اقرأ معدل الحرارة واكتبه عند كل فرق.", "افتح الرسم: المعدل ضد الفرق وميله يعطي U، ثم أنهِ."],
  stepsEn:["Switch on and watch heat arrows cross the layers.", "Set the difference over steps from 10 to 45 K.", "Read the heat rate and type it at each difference.", "Open the graph: rate against difference, slope giving U, then finish."]},
 prep:{
  methodAr:["شغّل الطاقة واضبط فرق الحرارة.", "اقرأ معدل الحرارة واكتبه.", "كرر عند ستة فروق متباعدة ثم استخرج U من الميل."],methodEn:["Switch on and set the temperature difference.", "Read the heat rate and type it.", "Repeat at six spread differences, then extract U from the slope."],
  objAr:["فهم المقاومات الحرارية على التوالي.", "قياس معامل الانتقال الكلي من ميل خط."],objEn:["Understand series thermal resistances.", "Measure the overall coefficient from a slope."],
  princAr:"معدل الحرارة يساوي معامل الانتقال في المساحة في فرق الحرارة، فرسمه ضد الفرق خط ميله U في A.",princEn:"Heat rate equals coefficient times area times temperature difference, so plotting it against difference gives a line of slope U times A.",
  predQAr:"جدار U له 0.5 ومساحته 2 m² وفرق الحرارة 20 K. المعدل؟",predQEn:"Wall U 0.5, area 2 m², difference 20 K. Heat rate?",
  predOptsAr:["20 W", "10 W", "40 W"],predOptsEn:["20 W", "10 W", "40 W"],
  predVerdAr:["توقعك: 20 W، وهو الصواب من ضرب الثلاثة.", "توقعك: 10 W، ونسيت ضرب المساحة.", "توقعك: 40 W، وضاعفت أحد العوامل مرتين."],predVerdEn:["Your prediction: 20 W, right from multiplying the three.", "Your prediction: 10 W; you forgot the area.", "Your prediction: 40 W; you doubled a factor twice."],
  guideAr:"هدفك معامل الانتقال الكلي من ميل رسم المعدل ضد فرق الحرارة مقسومًا على المساحة.",guideEn:"Your goal is the overall coefficient from the slope of rate against difference divided by area.",
  guideExAr:"افتح لوحة الرسم لترى الخط وخطوات تعويض U.",guideExEn:"Open the graph panel to see the line and U substitution."},
 theory:{
  sAr:"عزل المباني يقاس برقم واحد عملي هو معامل الانتقال الكلي U: كم واطًا يعبر كل متر مربع لكل درجة فرق حرارة. كلما صغر الرقم كان العزل أحسن وفاتورة التدفئة أقل.",
  sEn:"Building insulation is measured by one practical number, the overall coefficient U: how many watts cross each square metre per degree of temperature difference. Smaller means better insulation and lower heating bills.",
  fx:"Q = UA\\,\\Delta T",
  fpAr:"معدل الحرارة يساوي U مضروبًا في مساحة الجدار في فرق الحرارة بين جانبيه، وU مقلوب مجموع المقاومات الحرارية للطبقات وأغشية السطح.",
  fpEn:"Heat rate equals U times wall area times temperature difference across it, and U is the reciprocal of the summed thermal resistances of layers and surface films.",
  dAr:"معامل كل جدار مخفي وتستخرجه من الميل، والمساحة معلنة 2.0 m²، وفرق الحرارة بالكلفن، والمعدل يقرأ لأقرب عُشر واط.",
  dEn:"Each wall's coefficient is hidden and extracted from the slope; area is stated 2.0 m², difference in kelvin, rate read to the nearest tenth of a watt.",
  derAr:"الاشتقاق: في الحالة المستقرة نفس المعدل يعبر كل طبقة، وفرق حرارة كل طبقة المعدل في مقاومتها، وجمع الفروق يعطي القانون الكلي.",
  derEn:"Derivation: in steady state the same rate crosses each layer, each layer's temperature drop is rate times its resistance, and summing the drops gives the overall law.",
  expAr:"مثال محلول: جدار U له 0.8 ومساحته 2 m² وفرق الحرارة 30 K ينقل 0.8 في 2 في 30 يساوي 48 W.",
  expEn:"Worked example: a wall of U 0.8, area 2 m² and difference 30 K transfers 0.8 times 2 times 30, that is 48 W.",
  aAr:"افتراضات النموذج: حالة مستقرة، وتدفق أحادي البعد، ولا جسور حرارية، وخواص ثابتة مع الحرارة.",
  aEn:"Model assumptions: steady state, one-dimensional flow, no thermal bridges, and properties constant with temperature.",
  mAr:"أخطاء شائعة: الخلط بين U والموصلية k فالأول للجدار كله والثانية لمادة واحدة، وإهمال مقاومتي غشاء السطح.",
  mEn:"Common mistakes: confusing U with conductivity k, the first for the whole wall and the second for one material, and neglecting surface film resistances."},
 quiz:[["U أصغر يعني؟", ["عزلًا أحسن", "عزلًا أسوأ", "مساحة أكبر"], 0, "واط أقل لكل متر ودرجة."], ["مقاومات الطبقات على التوالي؟", ["تجمع", "تتوازى", "تتلاشى"], 0, "نفس المعدل يعبرها كلها."], ["U تساوي 1.0 وA تساوي 3 وفرق 10. المعدل؟", ["30 W", "13 W", "3.3 W"], 0, "ضرب الثلاثة يساوي 30."], ["ميل خط Q ضد ΔT هو؟", ["U في A", "U وحدها", "A وحدها"], 0, "الميل حاصل ضرب المعامل في المساحة."], ["وحدة U؟", ["W/m²K", "W/mK", "J/K"], 0, "واط لكل متر مربع كلفن."]],
 quizEn:[["Smaller U means?", ["Better insulation", "Worse insulation", "Larger area"], 0, "Fewer watts per metre and degree."], ["Series layer resistances?", ["Add", "Parallel", "Vanish"], 0, "The same rate crosses them all."], ["U 1.0, A 3, difference 10. Rate?", ["30 W", "13 W", "3.3 W"], 0, "Product of three is 30."], ["Slope of Q against ΔT is?", ["U times A", "U alone", "A alone"], 0, "Slope is coefficient times area."], ["Unit of U?", ["W/m²K", "W/mK", "J/K"], 0, "Watts per square metre kelvin."]],
 choice:{"q": "جدار U له 0.45 ومساحته 2 m² وفرق الحرارة 40 K. المعدل؟", "opts": ["36 W", "18 W", "72 W"], "ans": 0, "ex": "0.45 في 2 في 40 يساوي 36 W."},
 choiceEn:{"q": "Wall U 0.45, area 2 m², difference 40 K. Rate?", "opts": ["36 W", "18 W", "72 W"], "ans": 0, "ex": "0.45 times 2 times 40 is 36 W."}
});
})();
