"use strict";
/* Book-course experiment 122 (added 2026-12-13): full bench on the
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
 n:122,lab:"بصريات",lvl:1,spec:"optics",bookTag:"Hecht · Photometry",
 titleAr:"قانون التربيع العكسي: شدة الإضاءة والمسافة",
 titleEn:"Inverse-Square Law: Illuminance and Distance",
 goalAr:"تضع حساس إضاءة على مسافات معلنة متباعدة من مصباح نقطي، وتقرأ الاستضاءة باللوكس وتكتبها بنفسك. ترسم الاستضاءة مقابل مقلوب مربع المسافة فيخرج خط مستقيم ميله شدة المصباح بالشمعة، وتقارنها بالمقبولة.",
 goalEn:"Place a light sensor at well-spread stated distances from a point lamp, read the illuminance in lux and type it yourself. Plot illuminance against reciprocal distance squared: the straight line has slope the lamp intensity in candela, which you compare with the accepted value.",
 topicsAr:["الاستضاءة وشدة المصدر", "قانون التربيع العكسي", "انتشار الطاقة على سطح كرة", "استخراج الشدة من ميل خط"],
 formula:"E = \\frac{I}{d^2}",
 settings:[20, 30, 40, 50, 65, 80, 100],setShort:"d",fmtX:function(x){return x.toFixed(0)+" cm";},
 setTitleAr:"مسافة الحساس",setTitleEn:"Sensor distance",
 readTitle:"Illuminance",readUnit:"lux",readMin:0,readMax:600,res:0.1,scatter:0.004,
 samples:[
  {key:"a",v:18,nameAr:"المصباح أ",nameEn:"Lamp A"},
  {key:"b",v:12,nameAr:"المصباح ب",nameEn:"Lamp B"},
  {key:"c",v:7.5,nameAr:"المصباح ج",nameEn:"Lamp C"},
 ],
 trueRead:function(sm,x){return sm.v/Math.pow(x/100,2);},
 pt:function(r){return{x:1/Math.pow(r.x/100,2),y:r.read};},
 graph:{xAr:"1/d² (1/m²)",xEn:"1/d² (1/m²)",yAr:"الاستضاءة E (lux)",yEn:"Illuminance E (lux)",xMin:0,xMax:26,yMin:0,yMax:480,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : الاستضاءة ضد مقلوب مربع المسافة",graphIntroEn:" : illuminance against reciprocal distance squared",
 colsAr:["القياس", "المسافة d (cm)", "الاستضاءة E (lux)", "1/d² (1/m²)", "الحالة", ""],colsEn:["Run", "Distance d (cm)", "Illuminance E (lux)", "1/d² (1/m²)", "Status", ""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(1/Math.pow(r.x/100,2)).toFixed(2)];},
 tableAr:"، والمسافة من ضبطك والاستضاءة من كتابتك أنت، والرسم الاستضاءة ضد 1/d² وميله شدة المصباح.",tableEn:", the distance from your setting and illuminance typed by you, the graph of illuminance against 1/d² whose slope is the lamp intensity.",
 gateHintAr:"وزّع المسافات من 20 إلى 100 cm حتى يظهر سقوط التربيع العكسي بوضوح.",gateHintEn:"Spread distances from 20 to 100 cm so the inverse-square fall shows clearly.",
 ariaAr:"مساحة عمل التربيع العكسي: مصباح نقطي وحساس على مسطرة. شغّل الطاقة، واضبط المسافة، واقرأ الاستضاءة واكتبها.",ariaEn:"The inverse-square workspace: a point lamp and a sensor on a ruler. Switch the power on, set the distance, read the illuminance and type it.",
 hintAr:"شغّل الطاقة، واضبط مسافة الحساس، واقرأ الاستضاءة واكتبها عند ست مسافات مختلفة على الأقل.",hintEn:"Switch the power on, set the sensor distance, read the illuminance and type it at six different distances at least.",
 keypadAr:"اقرأ الاستضاءة على الحساس لأقرب 0.1 lux واكتبها بنفسك.",keypadEn:"Read the illuminance on the sensor to the nearest 0.1 lux and type it yourself.",
 scene:function(p,b,sm,st){
   var s="";var sx=170+st.x*4.6,glow=st.on?1:0.15;
   s+=H.box(p,30,120,130,110,"POINT LAMP","isotropic");s+=H.led(95,190,st.on,"#ffcf5e");
   s+='<circle cx="95" cy="190" r="'+(34*glow+8)+'" fill="#ffcf5e" opacity="'+(0.22*glow)+'"/>';
   for(var i=0;i<5;i++){var yy=130+i*30;s+='<path d="M160 190 L'+sx+' '+yy+'" stroke="#ffcf5e" stroke-width="1.6" opacity="'+(0.5*glow)+'"/>';}
   s+='<rect x="'+sx+'" y="118" width="26" height="144" rx="8" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
     +'<circle cx="'+(sx+13)+'" cy="190" r="12" fill="'+(st.on?"#5ef2c0":"#39414a")+'" stroke="#0b0e11"/>';
   s+=txt(sx+13,104,"SENSOR · d = "+st.x+" cm","#f0b93e",12.5);
   s+='<line x1="160" y1="292" x2="'+sx+'" y2="292" stroke="#9fb0bd" stroke-width="2"/>'
     +txt((160+sx)/2,314,"d = "+st.x+" cm","#c9d4de",12);
   s+=disp(p,400,318,240,104,"ILLUMINANCE · E",st.on?st.read.toFixed(1):"- -","lux · LC 0.1 lux");
   s+=H.box(p,30,318,330,64,L("الطاقة تنتشر على سطح كرة","ENERGY SPREADS OVER A SPHERE"),L("المساحة تتناسب مع d² فتسقط الاستضاءة بمقلوبه","area grows as d², illuminance falls as its reciprocal"));
   s+=psuBox(p,st.on);return s;
 },
 fromFit:function(fit,sm){return{sym:"I",value:fit.slope,unit:"cd",accepted:sm.v};},
 xrows:function(fit,out,sm){return[
   ["ميل خط الاستضاءة ضد 1/d²","The slope of illuminance against 1/d²","slope = "+fit.slope.toFixed(2)+" cd"],
   ["مقطع الخط، وهو صفر نظريًا بلا ضوء محيط","The intercept, theoretically zero with no ambient light","intercept = "+fit.inter.toFixed(2)],
   ["التعويض: شدة المصباح من الميل","Substituting: lamp intensity from the slope","I = "+out.value.toFixed(2)+" cd"]];},
 explainAr:function(out,err,sm){return "حرّكت الحساس وقرأت الاستضاءة وكتبتها بنفسك عند ست مسافات مختلفة على الأقل. رسم الاستضاءة ضد 1/d² أعطى خطًا ميله شدة المصباح "+out.value.toFixed(2)+" cd ضد المقبولة "+out.accepted+" cd بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: نفس القدرة تنتشر على مساحة كرة تنمو مع مربع المسافة.";},
 explainEn:function(out,err,sm){return "You moved the sensor and read and typed the illuminance yourself at six different distances at least. Plotting illuminance against 1/d² gave a line whose slope is the lamp intensity "+out.value.toFixed(2)+" cd against the accepted "+out.accepted+" cd, an error of "+err.toFixed(2)+" percent. The lesson: the same power spreads over a sphere whose area grows with distance squared.";},
 reportCols:{x:["المسافة d (cm)","Distance d (cm)"],read:["الاستضاءة E (lux)","Illuminance E (lux)"]},
 instr:{
  aimAr:"استخراج شدة مصباح نقطي من ميل خط قانون التربيع العكسي.",
  aimEn:"To extract a point lamp's intensity from the slope of the inverse-square law.",
  ideaAr:"المصباح النقطي يشع قدرته في كل الاتجاهات، فتتوزع على سطح كرة مساحتها 4πd²، ومنه تسقط الاستضاءة بمقلوب مربع المسافة.",
  ideaEn:"A point lamp radiates its power in all directions over a sphere of area 4πd², so illuminance falls as the reciprocal of distance squared.",
  worksAr:"المسافة معلنة بالسنتيمتر على مسطرة المنصة، والحساس يعرض الاستضاءة باللوكس لأقرب عُشر، ولا ضوء محيط في النموذج.",
  worksEn:"Distance is stated in centimetres on the bench ruler, the sensor shows illuminance in lux to the nearest tenth, and the model has no ambient light.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها، والمسافة من الوسادات أو القائمة، والقراءة بالكيباد.",
  movesEn:"Everything is by hand: power from its switch, distance from the pads or menu, and the reading on the keypad.",
  extractAr:"من أرقامك أنت: الاستضاءة ضد 1/d² خط يمر بالأصل ميله الشدة بالشمعة، تقارنها بالمقبولة ودرجة من مئة.",
  extractEn:"From your own numbers: illuminance against 1/d² is a line through the origin with slope the intensity in candela, compared with the accepted value out of 100.",
  watchAr:"أخطاء شائعة: رسم الاستضاءة ضد المسافة وتوقع خط، ونسيان تحويل السنتيمتر إلى متر قبل التربيع.",
  watchEn:"Common mistakes: plotting illuminance against distance expecting a line, and forgetting to convert centimetres to metres before squaring.",
  stepsAr:["شغّل الطاقة ولاحظ أشعة المصباح تصل الحساس.", "اضبط مسافة الحساس على درجات متباعدة من 20 إلى 100 cm.", "اقرأ الاستضاءة واكتبها عند كل مسافة.", "افتح الرسم: الاستضاءة ضد 1/d² وميله الشدة، ثم أنهِ."],
  stepsEn:["Switch the power on and watch the lamp rays reach the sensor.", "Set the sensor distance over spread steps from 20 to 100 cm.", "Read the illuminance and type it at each distance.", "Open the graph: illuminance against 1/d² with slope the intensity, then finish."]},
 prep:{
  methodAr:["شغّل الطاقة واضبط مسافة الحساس.", "اقرأ الاستضاءة واكتبها.", "كرر عند ست مسافات متباعدة ثم استخرج الشدة من الميل."],methodEn:["Switch the power on and set the sensor distance.", "Read the illuminance and type it.", "Repeat at six spread distances, then extract intensity from the slope."],
  objAr:["فهم انتشار الطاقة على سطح كرة.", "قياس قانون التربيع العكسي واستخراج الشدة."],objEn:["Understand energy spreading over a sphere.", "Measure the inverse-square law and extract intensity."],
  princAr:"الاستضاءة تساوي الشدة مقسومة على مربع المسافة بالمتر، فرسمها ضد 1/d² خط ميله الشدة.",princEn:"Illuminance equals intensity divided by distance squared in metres, so plotting it against 1/d² gives a line of slope the intensity.",
  predQAr:"ضاعفت المسافة من المصباح. الاستضاءة تصبح؟",predQEn:"You double the distance from the lamp. Illuminance becomes?",
  predOptsAr:["الربع", "النصف", "الثمن"],predOptsEn:["One quarter", "One half", "One eighth"],
  predVerdAr:["توقعك: الربع، وهو الصواب لأن المقام مربع المسافة.", "توقعك: النصف، وهذا قانون خطي لا تربيعي.", "توقعك: الثمن، وهذا قانون تكعيبي للحجم لا للمساحة."],predVerdEn:["Your prediction: one quarter, right because the denominator is distance squared.", "Your prediction: one half; that is a linear law, not inverse-square.", "Your prediction: one eighth; that is a cubic volume law, not area."],
  guideAr:"هدفك شدة المصباح من ميل رسم الاستضاءة ضد 1/d² بالمتر.",guideEn:"Your goal is the lamp intensity from the slope of illuminance against 1/d² in metres.",
  guideExAr:"افتح لوحة الرسم لترى نقاطك والخط وخطوات تعويض الشدة.",guideExEn:"Open the graph panel to see your points, the line and the intensity substitution."},
 theory:{
  sAr:"كل مصدر ضوئي صغير يشبه نقطة تشع في كل الاتجاهات. على بعد d تتوزع القدرة على سطح كرة نصف قطرها d، فكلما ابتعدت قلّ نصيب وحدة المساحة منها بمربع المسافة.",
  sEn:"Every small light source resembles a point radiating in all directions. At distance d the power spreads over a sphere of radius d, so the share per unit area falls with distance squared as you move away.",
  fx:"E = \\frac{I}{d^2}",
  fpAr:"الاستضاءة E تساوي شدة المصدر I بالشمعة مقسومة على مربع المسافة بالمتر، ووحدتها اللوكس أي لومن لكل متر مربع.",
  fpEn:"Illuminance E equals source intensity I in candela divided by distance squared in metres; its unit is the lux, one lumen per square metre.",
  dAr:"شدة كل مصباح مخفية وتستخرجها من الميل، والمسافة معلنة بالسنتيمتر وتحوّلها للمتر، والاستضاءة تقرأ لأقرب عُشر لوكس.",
  dEn:"Each lamp's intensity is hidden and extracted from the slope; distance is stated in centimetres and converted to metres, illuminance read to the nearest tenth of a lux.",
  derAr:"الاشتقاق: التدفق الكلي ثابت، ومساحة الكرة 4πd²، فالتدفق لكل وحدة مساحة يتناسب مع 1/d²، وثابت التناسب هو الشدة في اتجاه الحساس.",
  derEn:"Derivation: total flux is constant and sphere area is 4πd², so flux per unit area is proportional to 1/d², the constant being the intensity toward the sensor.",
  expAr:"مثال محلول: مصباح شدته 12 cd على بعد 0.50 m يعطي استضاءة 12 مقسومة على 0.25 تساوي 48 lux، وعلى متر واحد 12 lux فقط.",
  expEn:"Worked example: a 12 cd lamp at 0.50 m gives illuminance 12 divided by 0.25, that is 48 lux, and at one metre only 12 lux.",
  aAr:"افتراضات النموذج: مصدر نقطي، ولا انعكاسات من الجدران، ولا ضوء محيط، والحساس عمودي على الشعاع دائمًا.",
  aEn:"Model assumptions: a point source, no wall reflections, no ambient light, and the sensor always perpendicular to the ray.",
  mAr:"أخطاء شائعة: استعمال المسافة بالسنتيمتر في القانون فيخرج الميل أصغر بعشرة آلاف مرة، والخلط بين الشدة والاستضاءة.",
  mEn:"Common mistakes: using distance in centimetres in the law, making the slope ten thousand times too small, and confusing intensity with illuminance."},
 quiz:[["ضاعفت المسافة ثلاث مرات. الاستضاءة؟", ["التسع", "الثلث", "السدس"], 0, "مقلوب مربع ثلاثة هو التسع."], ["وحدة شدة المصدر في القانون؟", ["الشمعة cd", "اللوكس", "الواط"], 0, "الشدة بالشمعة والاستضاءة باللوكس."], ["مصباح 20 cd على بعد مترين. الاستضاءة؟", ["5 lux", "10 lux", "40 lux"], 0, "20 على 4 تساوي 5."], ["ميل خط E ضد 1/d² هو؟", ["الشدة I", "مقلوب الشدة", "المسافة"], 0, "الميل هو الشدة نفسها."], ["لماذا التربيع لا الخطي؟", ["لأن مساحة الكرة تنمو مع d²", "لأن الضوء يضعف ذاتيًا", "لأن الحساس يشبع"], 0, "الانتشار على مساحة متنامية بمربع نصف القطر."]],
 quizEn:[["Triple the distance. Illuminance?", ["One ninth", "One third", "One sixth"], 0, "Reciprocal of three squared is one ninth."], ["Unit of source intensity in the law?", ["Candela", "Lux", "Watt"], 0, "Intensity in candela, illuminance in lux."], ["A 20 cd lamp at two metres. Illuminance?", ["5 lux", "10 lux", "40 lux"], 0, "20 over 4 is 5."], ["Slope of E against 1/d² is?", ["Intensity I", "1/I", "Distance"], 0, "The slope is the intensity itself."], ["Why squared, not linear?", ["Sphere area grows as d²", "Light weakens itself", "The sensor saturates"], 0, "Spreading over an area growing with radius squared."]],
 choice:{"q": "مصباح شدته 9 cd على بعد 0.30 m. الاستضاءة؟", "opts": ["100 lux", "30 lux", "3 lux"], "ans": 0, "ex": "9 على 0.09 تساوي 100 lux."},
 choiceEn:{"q": "A 9 cd lamp at 0.30 m. Illuminance?", "opts": ["100 lux", "30 lux", "3 lux"], "ans": 0, "ex": "9 over 0.09 is 100 lux."}
});
})();
