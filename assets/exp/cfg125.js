"use strict";
/* Book-course experiment 125 (added 2026-12-13): full bench on the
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
 n:125,lab:"ميكانيكا",lvl:1,spec:"mech",bookTag:"Serway · Energy",
 titleAr:"قاذف زنبركي: طاقة الوضع وسرعة الإطلاق",
 titleEn:"Spring Launcher: Potential Energy and Launch Speed",
 goalAr:"تضغط زنبركًا مخفي الثابت على مسافات معلنة متباعدة فيقذف عربة كتلتها المعلنة 0.20 kg، وتقرأ سرعة الإطلاق على بوابة ضوئية وتكتبها بنفسك. ترسم السرعة مقابل الانضغاط فيخرج ميل الخط بجذر ثابت الزنبرك على الكتلة، فتستخرج الثابت وتقارنه بالمقبول.",
 goalEn:"Compress a spring of hidden constant over well-spread stated distances to launch a cart of stated mass 0.20 kg, read the launch speed on a photogate and type it yourself. Plot speed against compression: the slope is the square root of spring constant over mass, extracting the constant for comparison with the accepted value.",
 topicsAr:["طاقة وضع الزنبرك", "حفظ الطاقة الميكانيكية", "السرعة تتناسب مع الانضغاط", "استخراج ثابت الزنبرك من ميل خط"],
 formula:"\\frac{1}{2}kx^2 = \\frac{1}{2}mv^2 \\qquad v = x\\sqrt{\\frac{k}{m}}",
 settings:[2, 3, 4, 5, 6, 7, 8, 9],setShort:"x",fmtX:function(x){return x.toFixed(0)+" cm";},
 setTitleAr:"انضغاط الزنبرك",setTitleEn:"Spring compression",
 readTitle:"Launch speed",readUnit:"m/s",readMin:0,readMax:5,res:0.01,scatter:0.0025,
 samples:[
  {key:"a",v:180,nameAr:"الزنبرك أ",nameEn:"Spring A"},
  {key:"b",v:260,nameAr:"الزنبرك ب",nameEn:"Spring B"},
  {key:"c",v:340,nameAr:"الزنبرك ج",nameEn:"Spring C"},
 ],
 trueRead:function(sm,x){return (x/100)*Math.sqrt(sm.v/0.20);},
 pt:function(r){return{x:r.x/100,y:r.read};},
 graph:{xAr:"الانضغاط x (m)",xEn:"Compression x (m)",yAr:"السرعة v (m/s)",yEn:"Speed v (m/s)",xMin:0,xMax:0.1,yMin:0,yMax:4,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(1);}},
 graphIntroAr:" : سرعة الإطلاق ضد الانضغاط",graphIntroEn:" : launch speed against compression",
 colsAr:["القياس", "الانضغاط x (cm)", "السرعة v (m/s)", "الطاقة الحركية (J)", "الحالة", ""],colsEn:["Run", "Compression x (cm)", "Speed v (m/s)", "Kinetic energy (J)", "Status", ""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(2),(0.5*0.20*r.read*r.read).toFixed(3)];},
 tableAr:"، والانضغاط من ضبطك والسرعة من كتابتك أنت، والرسم السرعة ضد الانضغاط وميله جذر k على m.",tableEn:", compression from your setting and speed typed by you, the graph of speed against compression whose slope is sqrt(k/m).",
 gateHintAr:"وزّع الانضغاط من 2 إلى 9 cm حتى تظهر خطية السرعة مع الانضغاط.",gateHintEn:"Spread compression from 2 to 9 cm so speed linearity with compression shows.",
 ariaAr:"مساحة عمل القاذف: زنبرك وعربة وبوابة ضوئية. شغّل الطاقة، واضبط الانضغاط، واقرأ السرعة واكتبها.",ariaEn:"The launcher workspace: spring, cart and photogate. Switch on, set compression, read speed and type it.",
 hintAr:"شغّل الطاقة، واضبط الانضغاط، واقرأ سرعة الإطلاق واكتبها عند ستة انضغاطات مختلفة على الأقل.",hintEn:"Switch the power on, set the compression, read the launch speed and type it at six different compressions at least.",
 keypadAr:"اقرأ السرعة على البوابة الضوئية لأقرب 0.01 m/s واكتبها بنفسك.",keypadEn:"Read the speed on the photogate to the nearest 0.01 m/s and type it yourself.",
 scene:function(p,b,sm,st){
   var s="";var cx=250-st.x*14,coil="";
   for(var i=0;i<7;i++){var xx=90+i*((cx-90)/7);coil+='<line x1="'+xx+'" y1="'+(i%2?150:215)+'" x2="'+(xx+(cx-90)/7)+'" y2="'+(i%2?215:150)+'" stroke="#5ef2c0" stroke-width="4"/>';}
   s+='<rect x="52" y="128" width="26" height="110" rx="6" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>'+coil;
   s+='<rect x="'+cx+'" y="140" width="120" height="70" rx="12" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
     +txt(cx+60,172,"CART","#d7e6e1",13)+txt(cx+60,194,"m = 0.20 kg","#9fb0bd",11.5)
     +'<circle cx="'+(cx+28)+'" cy="224" r="14" fill="#20262d" stroke="#9fb0bd"/><circle cx="'+(cx+92)+'" cy="224" r="14" fill="#20262d" stroke="#9fb0bd"/>';
   s+='<line x1="60" y1="242" x2="640" y2="242" stroke="#9fb0bd" stroke-width="3"/>';
   s+=H.box(p,500,110,150,110,"PHOTOGATE","speed trap");s+=H.led(575,196,st.on,"#f0b93e");
   s+=txt(180,282,"compression x = "+st.x+" cm","#f0b93e",13);
   s+=disp(p,430,286,240,104,"LAUNCH SPEED · v",st.on?st.read.toFixed(2):"— —","m/s · LC 0.01");
   s+=H.box(p,30,318,350,64,L("طاقة الزنبرك تصبح حركة","SPRING ENERGY BECOMES MOTION"),L("نصف k x تربيع يساوي نصف m v تربيع","half k x squared equals half m v squared"));
   s+=psuBox(p,st.on);return s;
 },
 fromFit:function(fit,sm){return{sym:"k",value:0.20*fit.slope*fit.slope,unit:"N/m",accepted:sm.v};},
 xrows:function(fit,out,sm){return[
   ["ميل خط السرعة ضد الانضغاط","The slope of speed against compression","slope = "+fit.slope.toFixed(2)+" 1/s"],
   ["مقطع الخط، وهو صفر نظريًا","The intercept, theoretically zero","intercept = "+fit.inter.toFixed(3)],
   ["التعويض: ثابت الزنبرك k = m × slope²","Substituting: spring constant k = m × slope²","k = "+out.value.toFixed(0)+" N/m"]];},
 explainAr:function(out,err,sm){return "ضغطت الزنبرك وقرأت سرعة الإطلاق وكتبتها بنفسك عند ستة انضغاطات مختلفة على الأقل. رسم السرعة ضد الانضغاط أعطى خطًا ميله يعطي ثابت الزنبرك "+out.value.toFixed(0)+" N/m ضد المقبول "+out.accepted+" N/m بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الطاقة تتناسب مع مربع الانضغاط والسرعة مع الانضغاط نفسه.";},
 explainEn:function(out,err,sm){return "You compressed the spring and read and typed the launch speed yourself at six different compressions at least. Plotting speed against compression gave a line whose slope yields spring constant "+out.value.toFixed(0)+" N/m against the accepted "+out.accepted+" N/m, an error of "+err.toFixed(2)+" percent. The lesson: energy follows compression squared while speed follows compression itself.";},
 reportCols:{x:["الانضغاط x (cm)","Compression x (cm)"],read:["السرعة v (m/s)","Speed v (m/s)"]},
 instr:{
  aimAr:"استخراج ثابت زنبرك مخفي من ميل خط سرعة الإطلاق ضد الانضغاط بحفظ الطاقة.",
  aimEn:"To extract a hidden spring constant from the slope of launch speed against compression by energy conservation.",
  ideaAr:"طاقة وضع الزنبرك نصف k في مربع الانضغاط تتحول كلها إلى طاقة حركة نصف m في مربع السرعة، فتتناسب السرعة طرديًا مع الانضغاط.",
  ideaEn:"Spring potential energy, half k times compression squared, converts wholly to kinetic energy, half m times speed squared, so speed is directly proportional to compression.",
  worksAr:"كتلة العربة معلنة 0.20 kg والمسار أفقي شبه عديم الاحتكاك، والبوابة الضوئية تعرض السرعة لأقرب جزء من مئة متر لكل ثانية.",
  worksEn:"Cart mass is stated 0.20 kg on a near-frictionless horizontal track, and the photogate shows speed to the nearest hundredth of a metre per second.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها، والانضغاط من الوسادات أو القائمة، والقراءة بالكيباد.",
  movesEn:"Everything is by hand: power from its switch, compression from pads or menu, reading on the keypad.",
  extractAr:"من أرقامك أنت: السرعة ضد الانضغاط بالمتر خط يمر بالأصل ميله جذر k على m، فالثابت الكتلة في مربع الميل، ودرجة من مئة.",
  extractEn:"From your own numbers: speed against compression in metres is a line through the origin of slope sqrt(k/m), so the constant is mass times slope squared, out of 100.",
  watchAr:"أخطاء شائعة: توقع تناسب السرعة مع مربع الانضغاط، ونسيان تحويل السنتيمتر إلى متر قبل التربيع.",
  watchEn:"Common mistakes: expecting speed to follow compression squared, and forgetting centimetres to metres before squaring.",
  stepsAr:["شغّل الطاقة ولاحظ العربة أمام الزنبرك المضغوط.", "اضبط الانضغاط على درجات من 2 إلى 9 cm.", "اقرأ سرعة الإطلاق واكتبها عند كل انضغاط.", "افتح الرسم: السرعة ضد الانضغاط وميله يعطي الثابت، ثم أنهِ."],
  stepsEn:["Switch on and see the cart before the compressed spring.", "Set compression over steps from 2 to 9 cm.", "Read the launch speed and type it at each compression.", "Open the graph: speed against compression, slope giving the constant, then finish."]},
 prep:{
  methodAr:["شغّل الطاقة واضبط الانضغاط.", "اقرأ السرعة واكتبها.", "كرر عند ستة انضغاطات متباعدة ثم استخرج الثابت من الميل."],methodEn:["Switch on and set the compression.", "Read the speed and type it.", "Repeat at six spread compressions, then extract the constant from the slope."],
  objAr:["فهم طاقة وضع الزنبرك وحفظ الطاقة.", "قياس خطية السرعة مع الانضغاط واستخراج الثابت."],objEn:["Understand spring potential energy and conservation.", "Measure speed linearity with compression and extract the constant."],
  princAr:"السرعة تساوي الانضغاط في جذر ثابت الزنبرك على الكتلة، فرسمها ضد الانضغاط خط ميله ذلك الجذر.",princEn:"Speed equals compression times the square root of spring constant over mass, so plotting it against compression gives a line of that slope.",
  predQAr:"ضاعفت انضغاط القاذف. سرعة الإطلاق؟",predQEn:"You double the launcher compression. Launch speed?",
  predOptsAr:["تتضاعف", "تزيد أربع مرات", "تزيد بجذر اثنين"],predOptsEn:["Doubles", "Quadruples", "Grows by root two"],
  predVerdAr:["توقعك: تتضاعف، وهو الصواب فالسرعة خطية في الانضغاط.", "توقعك: أربع مرات، وهذا للطاقة لا للسرعة.", "توقعك: جذر اثنين، وهذا لو تضاعفت الطاقة لا الانضغاط."],predVerdEn:["Your prediction: doubles, right since speed is linear in compression.", "Your prediction: quadruples; that is energy, not speed.", "Your prediction: root two; that would be doubling energy, not compression."],
  guideAr:"هدفك ثابت الزنبرك من مربع ميل رسم السرعة ضد الانضغاط بالمتر.",guideEn:"Your goal is the spring constant from the squared slope of speed against compression in metres.",
  guideExAr:"افتح لوحة الرسم لترى الخط وخطوات تعويض الثابت.",guideExEn:"Open the graph panel to see the line and constant substitution."},
 theory:{
  sAr:"الزنبرك المضغوط يخزن طاقة وضع مرنة تتناسب مع مربع انضغاطه. عند الإطلاق تتحول الطاقة إلى حركة العربة، فقياس السرعة عند انضغاطات مختلفة يكشف ثابت الزنبرك دون قياس قوة واحدة.",
  sEn:"A compressed spring stores elastic potential energy proportional to compression squared. On release it becomes cart motion, so measuring speed at several compressions reveals the spring constant without measuring any force.",
  fx:"\\frac{1}{2}kx^2 = \\frac{1}{2}mv^2 \\qquad v = x\\sqrt{\\frac{k}{m}}",
  fpAr:"حفظ الطاقة: نصف ثابت الزنبرك في مربع الانضغاط يساوي نصف الكتلة في مربع السرعة، فالسرعة تساوي الانضغاط في جذر الثابت على الكتلة.",
  fpEn:"Energy conservation: half the spring constant times compression squared equals half the mass times speed squared, so speed equals compression times sqrt(k/m).",
  dAr:"ثابت كل زنبرك مخفي وتستخرجه من الميل، والكتلة معلنة 0.20 kg، والانضغاط بالسنتيمتر يحوّل للمتر، والسرعة تقرأ لأقرب جزء من مئة.",
  dEn:"Each spring's constant is hidden and extracted from the slope; mass is stated 0.20 kg, compression in centimetres converts to metres, speed read to the nearest hundredth.",
  derAr:"الاشتقاق: مساواة الطاقتين واختصار النصفين وأخذ الجذر يعطي تناسبًا خطيًا بين السرعة والانضغاط ميله جذر k على m.",
  derEn:"Derivation: equating the energies, cancelling the halves and taking the square root gives direct proportionality between speed and compression with slope sqrt(k/m).",
  expAr:"مثال محلول: ثابت 200 N/m وكتلة 0.20 kg وانضغاط 0.05 m يعطي سرعة 0.05 في جذر 1000 أي نحو 1.58 m/s.",
  expEn:"Worked example: constant 200 N/m, mass 0.20 kg and compression 0.05 m give speed 0.05 times root 1000, about 1.58 m/s.",
  aAr:"افتراضات النموذج: مسار أفقي بلا احتكاك، وزنبرك مثالي ضمن حد المرونة، وكتلة الزنبرك مهملة.",
  aEn:"Model assumptions: a frictionless horizontal track, an ideal spring within its elastic limit, and negligible spring mass.",
  mAr:"أخطاء شائعة: الخلط بين تناسب الطاقة مع المربع وتناسب السرعة خطيًا، واستعمال الانضغاط بالسنتيمتر في القانون.",
  mEn:"Common mistakes: confusing energy's square law with speed's linearity, and using compression in centimetres in the law."},
 quiz:[["ضاعفت الانضغاط. الطاقة المخزنة؟", ["أربع مرات", "مرتان", "ثابتة"], 0, "الطاقة مع مربع الانضغاط."], ["ميل خط السرعة ضد الانضغاط هو؟", ["جذر k على m", "k على m", "m على k"], 0, "الميل جذر الثابت على الكتلة."], ["k تساوي 320 N/m وm تساوي 0.20 kg وانضغاط 0.05 m. السرعة؟", ["2.0 m/s", "1.0 m/s", "4.0 m/s"], 0, "0.05 في جذر 1600 يساوي 2.0."], ["لو زادت الكتلة أربع مرات بنفس الانضغاط. السرعة؟", ["تنخفض للنصف", "تتضاعف", "ثابتة"], 0, "السرعة مقلوب جذر الكتلة."], ["وحدة ثابت الزنبرك؟", ["N/m", "J", "kg/s"], 0, "نيوتن لكل متر."]],
 quizEn:[["Double the compression. Stored energy?", ["Quadruples", "Doubles", "Constant"], 0, "Energy follows compression squared."], ["Slope of speed against compression is?", ["sqrt(k/m)", "k/m", "m/k"], 0, "Slope is root of constant over mass."], ["k 320 N/m, m 0.20 kg, compression 0.05 m. Speed?", ["2.0 m/s", "1.0 m/s", "4.0 m/s"], 0, "0.05 times root 1600 is 2.0."], ["Quadruple the mass, same compression. Speed?", ["Halves", "Doubles", "Constant"], 0, "Speed follows reciprocal root mass."], ["Unit of spring constant?", ["N/m", "J", "kg/s"], 0, "Newtons per metre."]],
 choice:{"q": "قاذف ثابت زنبركه 180 N/m وكتلته 0.20 kg وانضغاطه 0.10 m. السرعة؟", "opts": ["3.0 m/s", "1.5 m/s", "6.0 m/s"], "ans": 0, "ex": "0.10 في جذر 900 يساوي 3.0 m/s."},
 choiceEn:{"q": "Launcher k 180 N/m, mass 0.20 kg, compression 0.10 m. Speed?", "opts": ["3.0 m/s", "1.5 m/s", "6.0 m/s"], "ans": 0, "ex": "0.10 times root 900 is 3.0 m/s."}
});
})();
