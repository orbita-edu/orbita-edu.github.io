
"use strict";
(function(){
var W2=window.__ORB_W2,L=W2.L;
var WORLDS=[
{n:1,scr:"scr-serway",cls:"bk-serway",book:"Physics for Scientists and Engineers",cover:"Physics",author:"Serway & Jewett",
 t:L("أساسيات الفيزياء","Physics Fundamentals"),
 d:L("ميكانيكا وكهرباء وضوء وفيزياء حديثة، كل درس بتجربة قياس داخل الكتاب وامتحان يفتح الوحدة التالية.",
     "Mechanics, electricity, light and modern physics; every lesson has a measurement bench inside the book and an exam opens the next unit."),
 units:10,lessons:40,benches:41,free:true},
{n:2,scr:"scr-floyd",cls:"bk-floyd",book:"Electronic Devices",cover:"Electronic Devices",author:"Thomas L. Floyd",
 t:L("الدوائر والإلكترونيات","Circuits and Electronics"),
 d:L("من الثنائي والترانزستور إلى المضخم والبوابات، مع تجربة قياس لكل درس، وينتهي بمنضدة إلكترونيات حرة توصلها بنفسك في ورشة كاملة.",
     "From diodes and transistors to amplifiers and logic gates, with a measurement bench for every lesson, ending in a free electronics bench you wire yourself."),
 units:8,lessons:32,benches:33,free:true},
{n:3,scr:"scr-arduino",cls:"bk-arduino",book:"Programming Arduino",cover:"Arduino",author:"Simon Monk",
 t:L("أردوينو والروبوتات","Arduino and Robotics"),
 d:L("من أول وميض LED إلى الحساسات والمحركات والروبوت متتبع الخط، قياسًا وكودًا داخل الكتاب.",
     "From the first LED blink to sensors, motors and a line-follower robot, measured and coded inside the book."),
 units:6,lessons:18,benches:19,free:true},
{n:4,scr:"scr-hecht",cls:"bk-measure",book:"Optics",author:"Eugene Hecht",
 t:L("البصريات","Optics"),
 d:L("سنيل والعدسات والتداخل والحيود والاستقطاب والليزر، وينتهي بمنضدة بصريات حرة في ورشة كاملة.",
     "Snell, lenses, interference, diffraction, polarization and lasers, ending in a free open optics workspace."),
 units:8,lessons:32,benches:33,free:true},
{n:5,scr:"scr-cengel",cls:"bk-rashid",book:"Thermodynamics",cover:"Thermo<wbr>dynamics",author:"Cengel & Boles",
 t:L("الديناميكا الحرارية","Thermodynamics"),
 d:L("الخصائص والقانونان الأول والثاني وكارنو والتبريد، وينتهي بمحطة حرارية حرة تقيس كفاءتها بنفسك.",
     "Properties, the first and second laws, Carnot and refrigeration, ending in a free thermal plant whose efficiency you measure."),
 units:8,lessons:32,benches:33,free:true}
];
var ROADMAP=[
[101,L("القوة المركزية والحركة الدائرية","Centripetal force and circular motion")],
[102,L("دوائر التيار المتردد: الممانعة والطور","AC circuits: impedance and phase")],
[103,L("مرشح التمرير المنخفض RC وتردد القطع","RC low-pass filter and cutoff frequency")],
[104,L("مضخم الترانزستور أحادي المرحلة","Single-stage transistor amplifier")],
[105,L("مضخم العمليات العاكس والأرض الافتراضية","Inverting op-amp and the virtual earth")],
[106,L("بوابات منطقية وجداول حقيقة","Logic gates and truth tables")],
[107,L("العدادات والقلابات الرقمية","Counters and flip-flops")],
[108,L("محرك خطوي وتحكم بالموضع","Stepper motor and position control")],
[109,L("روبوت تجنب عوائق بالموجات فوق الصوتية","Ultrasonic obstacle-avoidance robot")],
[110,L("معايرة حساس حرارة في حمام مائي","Calibrating a temperature sensor in a water bath")],
[111,L("بصريات الألياف: توهين الليف عند فتحة عددية معلنة","Fibre optics: attenuation at a stated numerical aperture")],
[112,L("مطيافية الامتصاص وقانون بير-لامبرت","Absorption spectroscopy and Beer-Lambert")],
[113,L("دورة رانكين ومحطة قوى بخارية","Rankine cycle and steam power plant")],
[114,L("دورة تبريد بضغط البخار عمليًا","Vapour-compression refrigeration in practice")],
[115,L("انتقال حرارة بالإشعاع: قانون فين","Radiation heat transfer: Wien's law")],
[116,L("حركة مقذوفات بمقاومة هواء","Projectile motion with air drag")],
[117,L("تصادمات ومركز كتلة","Collisions and centre of mass")],
[118,L("رنين ميكانيكي واهتزاز قسري","Mechanical resonance and forced vibration")],
[119,L("موجات واقفة في أنابيب مفتوحة ومغلقة","Standing waves in open and closed pipes")],
[120,L("مشروع ختامي: من الكتاب إلى منتج","Capstone: from book to product")]
];
function bookEntryCard(w,extraClass){
 return '<button type="button" class="book-entry-card '+(extraClass||"")+'" data-world="'+w.scr+'" aria-label="'+
  L("افتح كورس ","Open the ")+w.t+L(""," course")+'">'
  +'<span class="book-entry-cover '+w.cls+'" aria-hidden="true"><span class="bec-k">Orbita Book '+w.n+'</span>'
  +'<strong dir="ltr">'+(w.cover||w.book)+'</strong><small dir="ltr">'+w.author+'</small></span>'
  +'<span class="book-entry-main"><span class="book-entry-top"><span class="book-entry-kicker">'
  +L("كورس كتاب ","Book course ")+w.n+'</span><span class="book-lock-chip" data-book-status>'+L("مقفول · 500 جوهرة","Locked · 500 gems")+'</span></span>'
  +'<span class="book-entry-title">'+w.t+'</span>'
  +'<span class="book-entry-book" dir="ltr">'+w.book+' · '+w.author+'</span>'
  +'<span class="book-entry-desc">'+w.d+'</span>'
  +'<span class="book-entry-stats"><span>'+w.units+' '+L("وحدات","units")+'</span><span>'+w.lessons+' '+L("درسًا","lessons")+'</span>'
  +'<span>'+w.benches+' '+L("تجربة داخل الكتاب","book benches")+'</span><span>'+L("امتحان لكل وحدة","Exam per unit")+'</span>'
  +(w.free?'<span>'+L("عالم حر ختامي","Final free world")+'</span>':"")+'</span>'
  +'<span class="book-entry-foot"><span class="book-entry-progress" data-book-progress></span>'
  +'<span class="book-entry-cta" data-book-cta>'+L("عرض الكورس","View course")+'</span></span>'
  +'</span></button>';
}
function buildHub(){
 var scr=W2.makeScreen("scr-worlds");
 scr.innerHTML='<div class="w2-wrap">'+W2.head(
  L("العوالم الافتراضية الخمسة","The Five Virtual Worlds"),
  L("خمسة كورسات كتب مقفولة للمستخدم العادي، وكل كتاب بيفتح لوحده بـ500 جوهرة ويفضل مفتوح لحسابك. كل وحدة عناوين دروس، ولكل عنوان تجربة متحركة بنفس workspace التجارب العادية، وامتحان يفتح الوحدة التالية.",
    "Five book courses locked for a normal user; each book unlocks on its own for 500 gems and stays open for your account. Every lesson title has an animated experiment in the same workspace as the core experiments, and an exam opens the next unit."),"scr-home")+
 '<div class="book-entry-grid">'+WORLDS.map(function(w){return bookEntryCard(w);}).join("")+
 '<button type="button" class="w2-card" data-world="scr-measure">'+
  '<div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 14a8 8 0 1 1 16 0"/><path d="M12 14l4-5"/><path d="M3 20h18"/></svg></div>'+
  '<h3>'+L("أكاديمية أدوات القياس","Measurement Academy")+'</h3><p>'+
  L("تناظري ورقمي وملتيميتر ومعايرة أوسيلوسكوب ومطياف وقدمة وميكرومتر، امتداد تجربة ١ إلى كل أدوات المنصة.",
    "Analog and digital meters, multimeter, scope calibration, spectrometer, vernier and micrometer.")+'</p>'+
  '<div class="meta"><span class="w2-chip">'+L("معايرة عملية","Hands-on calibration")+'</span></div></button></div>'+
 '<div class="w2-sec"><h3>'+L("نظام العوالم: من الكتاب إلى الإتقان","The worlds system: from book to mastery")+'</h3>'+
 '<p>'+L("كل كورس مقسم وحدات مختارة من كتابه، وكل وحدة عناوين دروس لكل منها تجربة داخل الكتاب فقط، ثم امتحان قصير بشرح للإجابات يفتح الوحدة التالية. تجارب دروس الكتب منفصلة عن تجارب المنصة الأساسية الـ120.",
   "Each course is divided into selected units from its book; every lesson title has an experiment inside the book only, then a short exam with explained answers opens the next unit. Book lesson experiments are separate from the 120 core platform experiments.")+'</p>'+
 '<div class="flowsteps"><span>'+L("اقرأ الوحدة","Read")+'</span><span class="flowarrow">←</span><span>'+L("طبّق في التجربة","Apply")+'</span><span class="flowarrow">←</span>'+
 '<span>'+L("قِس بنفسك","Measure")+'</span><span class="flowarrow">←</span><span>'+L("امتحن وانتقل","Test and advance")+'</span></div></div>'+
 '<div class="w2-sec"><h3>'+L("خارطة الطريق إلى ١٢٠ تجربة","Roadmap to 120 experiments")+'</h3>'+
 '<p>'+L("تجارب المنصة الأساسية 120 تجربة كاملة، منها 101 إلى 120 في البطاقات تحت. وهي منفصلة عن تجارب عناوين دروس الكتب الداخلية.",
   "The core platform catalogue is 120 experiments, including 101 to 120 in the cards below. It is separate from the book-internal lesson-title experiments.")+'</p>'+
 '<div class="w2-road">'+ROADMAP.map(function(r){
   return '<div><b>'+L("تجربة ","Experiment ")+r[0]+'</b><br>'+r[1]+'</div>';}).join("")+'</div></div></div>';
 W2.wireBack(scr);
 scr.querySelectorAll("[data-world]").forEach(function(b){
   b.onclick=function(){if(typeof showScreen==="function")showScreen(b.dataset.world);};});
}
/* ----- book courses inside Courses section, under current courses ----- */
function injectBookCourses(){
 var wrap=document.querySelector("#scr-courses .wrap");
 if(!wrap||document.getElementById("bookCourses"))return;
 var sec=document.createElement("div");
 sec.id="bookCourses";
 sec.innerHTML='<div class="book-courses-head"><div><h2>'+
  L("كورسات الكتب","Book courses")+'</h2><p class="small">'+
  L("كل كتاب كورس مستقل: وحدات مرتبة، تجربة قياس لكل درس، امتحان يفتح الوحدة التالية، وعالم حر في نهاية الكتب المجهزة له. الكتاب المقفول يفتح مرة واحدة بـ500 جوهرة ويفضل مفتوحًا لحسابك.",
    "Each book is a complete course: ordered units, a measurement bench for every lesson, an exam that opens the next unit, and a final free world where the book has one. A locked book unlocks once for 500 gems and stays open for your account.")+'</p></div>'
  +'<div class="book-balance" data-book-balance></div></div>'
  +'<div class="book-entry-list">'+WORLDS.map(function(w){return bookEntryCard(w,"in-courses");}).join("")+'</div>';
 wrap.appendChild(sec);
 sec.querySelectorAll("[data-world]").forEach(function(b){
   b.onclick=function(){if(typeof showScreen==="function")showScreen(b.dataset.world);};});
}
/* ----- Orbi: suggested questions on every page ----- */
var ORBI_Q={
 "scr-login":[L("إيه هي أوربيتا؟","What is Orbita?"),L("إمتى الإطلاق الرسمي؟","When is the official launch?"),
   L("إيه العوالم الخمسة؟","What are the five worlds?")],
 "scr-home":[L("أبدأ منين النهاردة؟","Where do I start today?"),L("إيه العوالم الخمسة؟","What are the five worlds?"),
   L("ازاي أكسب XP وجواهر؟","How do I earn XP and gems?")],
 "scr-exps":[L("رشح لي تجربة في البصريات","Recommend an optics experiment"),
   L("إيه أصعب تجربة في المنصة؟","What is the hardest experiment?"),
   L("ازاي أستخرج النتيجة من الرسم؟","How do I extract results from the graph?")],
 "scr-courses":[L("إيه كورسات الكتب الخمسة؟","What are the five book courses?"),
   L("أبدأ بكتاب سير واي ولا فلويد؟","Start with Serway or Floyd?"),
   L("ازاي آخد شهادة كورس؟","How do I get a course certificate?")],
 "scr-worlds":[L("اشرح لي نظام العوالم الخمسة","Explain the five-worlds system"),
   L("أي عالم يناسب تخصصي؟","Which world fits my specialty?"),
   L("إيه خارطة الطريق لـ١٢٠ تجربة؟","What is the 120-experiment roadmap?")],
 "scr-serway":[L("لخص وحدة قوانين نيوتن","Summarize the Newton unit"),
   L("ازاي أقيس g بالبندول؟","How do I measure g with a pendulum?"),
   L("إيه الفرق بين الزخم والطاقة الحركية؟","Momentum vs kinetic energy?")],
 "scr-floyd":[L("ازاي أوصل سلك بين مكونين؟","How do I wire two components?"),
   L("ليه الليد محتاج مقاومة حماية؟","Why does an LED need a protection resistor?"),
   L("ازاي أقرأ الأوسيلوسكوب؟","How do I read the oscilloscope?")],
 "scr-arduino":[L("اشرح setup وloop","Explain setup and loop"),
   L("إيه الفرق بين digitalWrite وanalogWrite؟","digitalWrite vs analogWrite?"),
   L("ازاي الروبوت بيتبع الخط؟","How does the robot follow the line?")],
 "scr-hecht":[L("اشرح قانون سنيل بمثال","Explain Snell's law with an example"),
   L("إيه الفرق بين التداخل والحيود؟","Interference vs diffraction?"),
   L("ازاي أعاير المطياف؟","How do I calibrate the spectrometer?")],
 "scr-cengel":[L("اشرح كفاءة كارنو","Explain Carnot efficiency"),
   L("إيه الفرق بين الحرارة ودرجة الحرارة؟","Heat vs temperature?"),
   L("ازاي الثلاجة بتنقل الحرارة للساخن؟","How does a fridge move heat to hot?")],
 "scr-measure":[L("تناظري ولا رقمي: أيهما أدق؟","Analog or digital: which is more accurate?"),
   L("ازاي أعاير مجس الأوسيلوسكوب؟","How do I compensate a scope probe?"),
   L("إيه تحميل الفولتميتر؟","What is voltmeter loading?")],
 "scr-settings":[L("ازاي أغير اللغة والمظهر؟","How do I change language and theme?"),
   L("فين ألاقي شهاداتي؟","Where are my certificates?"),
   L("ازاي أعدل بيانات حسابي؟","How do I edit my account?")],
 "scr-store":[L("إيه اللي أقدر أشتريه بالجواهر؟","What can I buy with gems?"),
   L("ازاي أكسب جواهر أكتر؟","How do I earn more gems?"),
   L("إيه باقة العوالم المدفوعة؟","What is the paid worlds bundle?")],
 "scr-rank":[L("ازاي أطلع في الترتيب؟","How do I climb the leaderboard?"),
   L("إيه نظام النقاط؟","How does scoring work?")],
 "scr-info":[L("إيه هي أوربيتا؟","What is Orbita?"),L("مين عمل المنصة؟","Who made the platform?"),
   L("إيه العوالم الخمسة؟","What are the five worlds?")],
 "scr-teacher":[L("ازاي أنشئ كورس لطلابي؟","How do I create a course for my students?"),
   L("ازاي أبني عالم على كتابي؟","How do I build a world on my book?")]
};
function currentScr(){
 var on=document.querySelector(".screen.on");
 return on?on.id:"scr-home";
}
function injectOrbiSuggest(){
 [["orbiInput","orbiSend"],["orbiInputP","orbiSendP"]].forEach(function(pair){
   var input=document.getElementById(pair[0]);
   if(!input||input.dataset.suggestWired)return;
   var row=input.closest(".orbi-inputrow");
   if(!row)return;
   input.dataset.suggestWired="1";
   var bar=document.createElement("div");
   bar.className="orbi-suggest";
   row.parentNode.insertBefore(bar,row);
   var lastScr="";
   function refresh(){
     var scr=currentScr();
     if(scr===lastScr&&bar.children.length)return;
     lastScr=scr;
     var qs=ORBI_Q[scr]||ORBI_Q["scr-home"];
     bar.innerHTML="";
     qs.forEach(function(q){
       var b=document.createElement("button");
       b.type="button";b.textContent=q;
       b.onclick=function(){
         input.value=q;
         var send=document.getElementById(pair[1]);
         if(send)send.click();
       };
       bar.appendChild(b);
     });
   }
   refresh();
   setInterval(refresh,1200);
 });
}
/* ----- launch gate: entry suspended for new people until launch ----- */
function launchGate(){
 var card=document.querySelector("#scr-login .card");
 if(!card||document.getElementById("launchNote"))return;
 var note=document.createElement("div");
 note.className="launch-note";note.id="launchNote";
 note.innerHTML="<b>"+L("الدخول معلّق مؤقتًا حتى الإطلاق الرسمي","Entry is temporarily suspended until the official launch")+"</b><br>"+
  L("أوربيتا في مرحلة الإعداد النهائي للإطلاق. إنشاء الحسابات الجديدة والدخول كزائر متوقفان مؤقتًا، وحسابات المالك وفريق الاختبار تعمل كالمعتاد من تسجيل الدخول بالأسفل. نراكم في الإطلاق الرسمي قريبًا بإذن الله.",
    "Orbita is in final launch preparation. New accounts and guest entry are temporarily paused; owner and test-team accounts work as usual from sign-in below. See you at the official launch soon.");
 card.parentNode.insertBefore(note,card);
 var tab=document.getElementById("tabRegister");
 if(tab){tab.disabled=true;tab.style.opacity=".45";tab.style.pointerEvents="none";
   tab.title=L("متوقف حتى الإطلاق","Paused until launch");}
 var guest=document.getElementById("btnGuest");
 if(guest){guest.disabled=true;guest.style.opacity=".45";guest.style.pointerEvents="none";
   guest.textContent=L("الدخول كزائر متوقف حتى الإطلاق","Guest entry paused until launch");}
 var pane=document.getElementById("paneRegister");
 if(pane)pane.style.display="none";
}
/* ----- home cards + init ----- */
function homeCards(){
 var qa=document.querySelector(".home-quick-access");
 if(qa&&!document.getElementById("qaWorldsCard")){
   var b=document.createElement("button");
   b.className="qa-card";b.type="button";b.id="qaWorldsCard";
   b.innerHTML='<span class="qa-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><path d="M3 12h18"/></svg></span>'+
     '<span><b>'+L("العوالم الخمسة","The Five Worlds")+'</b><span class="small" style="display:block">'+
     L("Serway · Floyd · Arduino · Hecht · Cengel","Serway · Floyd · Arduino · Hecht · Cengel")+'</span></span>';
   b.onclick=function(){if(typeof showScreen==="function")showScreen("scr-worlds");};
   qa.appendChild(b);
 }
 var old=document.getElementById("qaCircuitCard");
 if(old&&!old.dataset.worldsWired){
   old.dataset.worldsWired="1";
   old.onclick=function(){if(typeof showScreen==="function")showScreen("scr-floyd");};
   var sub=old.querySelector(".small");
   if(sub)sub.textContent=L("ابنِ ووصّل وقِس: عالم فلويد","Build, wire and measure: Floyd world");
 }
}
function init(){
 try{W2.buildSerway();}catch(e){console.error("serway",e);}
 try{W2.buildFloyd();}catch(e){console.error("floyd",e);}
 try{W2.buildArduino();}catch(e){console.error("arduino",e);}
 try{W2.buildHecht();}catch(e){console.error("hecht",e);}
 try{W2.buildCengel();}catch(e){console.error("cengel",e);}
 try{W2.buildMeasure();}catch(e){console.error("measure",e);}
 try{buildHub();}catch(e){console.error("hub",e);}
 injectBookCourses();injectOrbiSuggest();launchGate();homeCards();
 new MutationObserver(function(){
   injectBookCourses();injectOrbiSuggest();homeCards();
 }).observe(document.body,{childList:true,subtree:true});
 W2.buildHub=buildHub;W2.injectBookCourses=injectBookCourses;W2.launchGate=launchGate;W2.homeCards=homeCards;W2.WORLDS=WORLDS;
 window.__ORB_WORLDS={open:function(id){if(typeof showScreen==="function")showScreen(id);},
   worlds:WORLDS.map(function(w){return w.scr;})};
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
})();
