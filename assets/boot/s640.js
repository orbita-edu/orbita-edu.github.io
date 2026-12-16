"use strict";
/* ===== INSTRUMENTS INDEX RESTORED (2026-12-13, whole-site test drive) =====
   Driving the site as a test account found scr-instruments empty in
   both languages (back button + title only, 19 chars) and its back
   buttons unwired: the reference index/sheets renderer was lost,
   while Orbi still sends learners here ("All instruments"). This
   additive layer renders the index and one data sheet per
   instrument (what it measures, typical least count, how to read
   it, the common mistake) and wires both back buttons. Nothing
   else is touched; rendering runs when the screen is shown and
   follows the current language. */
(function(){
  var INST=[
   {ar:"المسطرة المترية",en:"Metre Ruler",mar:"الطول",men:"Length",lar:"١ مم عادةً",len:"Typically 1 mm",
    rar:"حاذِ صفر المسطرة مع طرف الجسم، واقرأ عند الطرف الآخر بعين عمودية على التدريج حتى لا تخدعك زاوية النظر.",
    ren:"Align the ruler's zero with one end of the object and read the other end with your eye perpendicular to the scale, so parallax does not shift the reading.",
    kar:"البدء من حافة المسطرة بدل الصفر، أو القراءة بزاوية مائلة.",
    ken:"Starting from the ruler's edge instead of its zero, or reading at a slant."},
   {ar:"الفرجار (القدمة ذات الورنية)",en:"Vernier Caliper",mar:"الأطوال الصغيرة والأقطار الداخلية والخارجية والعمق",men:"Small lengths, inner and outer diameters, and depth",lar:"٠٫١ مم في الفرجار الشائع (وقد تصل إلى ٠٫٠٢ مم)",len:"0.1 mm on a common caliper (down to 0.02 mm on finer ones)",
    rar:"اقرأ المليمترات الكاملة قبل صفر الورنية، ثم أضف رقم خط الورنية المنطبق تمامًا على خط من المقياس الرئيسي مضروبًا في أصغر تدريج.",
    ren:"Read the whole millimetres before the vernier zero, then add the number of the vernier line that exactly coincides with a main-scale line, times the least count.",
    kar:"نسيان فحص خطأ الصفر بإغلاق الفكين قبل القياس.",
    ken:"Forgetting the zero-error check with the jaws closed before measuring."},
   {ar:"الميكرومتر",en:"Micrometer Screw Gauge",mar:"الأقطار والسماكات الصغيرة جدًا",men:"Very small diameters and thicknesses",lar:"٠٫٠١ مم عادةً",len:"Typically 0.01 mm",
    rar:"اقرأ المليمترات وأنصافها الظاهرة على الجلبة، ثم أضف خط الأسطوانة الدوارة المنطبق على خط المحور مضروبًا في ٠٫٠١ مم، وأغلق بالسقاطة لا بقوة يدك.",
    ren:"Read the millimetres and half-millimetres shown on the sleeve, then add the thimble line level with the axis times 0.01 mm, closing with the ratchet rather than by force.",
    kar:"الضغط الزائد على الجسم فينضغط أو يتشوه القياس.",
    ken:"Squeezing the object so it compresses and the reading shrinks."},
   {ar:"الميزان",en:"Balance",mar:"الكتلة",men:"Mass",lar:"٠٫١ جم في ميزان المعمل الشائع، وأدق بكثير في الميزان الحساس",len:"0.1 g on a common lab balance, far finer on an analytical balance",
    rar:"صفّر الميزان وهو فارغ، وضع الجسم في منتصف الكفة، وانتظر استقرار القراءة قبل تسجيلها.",
    ren:"Zero the empty balance, centre the object on the pan, and wait for the reading to settle before recording it.",
    kar:"الوزن على سطح مهتز أو تيار هواء، أو نسيان التصفير مع الوعاء.",
    ken:"Weighing on a vibrating bench or in a draught, or forgetting to tare the container."},
   {ar:"الترمومتر",en:"Thermometer",mar:"درجة الحرارة",men:"Temperature",lar:"٠٫٥ أو ١ درجة مئوية في ترمومترات المعمل الشائعة",len:"0.5 or 1 °C on common lab thermometers",
    rar:"اغمر المستودع في الوسط دون لمس قاع الوعاء أو جداره، وانتظر ثبات العمود، واقرأ بعين في مستوى سطح السائل.",
    ren:"Immerse the bulb in the medium without touching the vessel's bottom or wall, wait for the column to settle, and read with your eye level with the liquid surface.",
    kar:"إخراج الترمومتر من الوسط قبل القراءة فتتغير حرارته في الهواء.",
    ken:"Lifting the thermometer out of the medium before reading, so it changes temperature in air."},
   {ar:"ساعة الإيقاف",en:"Stopwatch",mar:"الفترات الزمنية",men:"Time intervals",lar:"٠٫٠١ ثانية على الشاشة، لكن زمن رد فعلك نحو ٠٫١-٠٫٢ ثانية هو الحد العملي",len:"0.01 s on the display, but your reaction time of about 0.1–0.2 s is the practical limit",
    rar:"ابدأ وأوقف مع الحدث نفسه لا بعده، وكرر القياس وخذ المتوسط، وقِس عدة دورات معًا ثم اقسم عندما يكون الزمن قصيرًا.",
    ren:"Start and stop with the event itself, repeat and average, and time several cycles together then divide when the interval is short.",
    kar:"قياس دورة واحدة قصيرة فيبتلع خطأ رد الفعل النتيجة كلها.",
    ken:"Timing a single short cycle, so reaction error swallows the whole result."},
   {ar:"الأميتر",en:"Ammeter",mar:"شدة التيار الكهربائي",men:"Electric current",lar:"يحدده مدى الجهاز المختار؛ اختر مدى أعلى قليلًا من القيمة المتوقعة",len:"Set by the chosen range; pick a range a little above the expected value",
    rar:"وصّله على التوالي في الفرع الذي تريد تياره، فمقاومته الداخلية صغيرة جدًا حتى لا يغيّر تيار الدائرة.",
    ren:"Connect it in series in the branch whose current you want; its internal resistance is very small so it barely changes the circuit current.",
    kar:"توصيله على التوازي مع المصدر فيمر تيار ضخم قد يتلفه.",
    ken:"Connecting it in parallel across the supply, drawing a huge current that can destroy it."},
   {ar:"الفولتميتر",en:"Voltmeter",mar:"فرق الجهد بين نقطتين",men:"Potential difference between two points",lar:"يحدده مدى الجهاز المختار؛ اختر مدى أعلى قليلًا من القيمة المتوقعة",len:"Set by the chosen range; pick a range a little above the expected value",
    rar:"وصّله على التوازي بين النقطتين، فمقاومته الداخلية كبيرة جدًا حتى لا يسحب تيارًا يذكر من الدائرة.",
    ren:"Connect it in parallel between the two points; its internal resistance is very large so it draws negligible current from the circuit.",
    kar:"توصيله على التوالي فيقطع التيار تقريبًا عن الدائرة كلها.",
    ken:"Connecting it in series, which almost stops the circuit current entirely."},
   {ar:"الأفوميتر (الملتيميتر)",en:"Multimeter (Avometer)",mar:"الجهد والتيار والمقاومة في جهاز واحد",men:"Voltage, current and resistance in one instrument",lar:"يحدده المدى المختار لكل كمية",len:"Set by the selected range for each quantity",
    rar:"اختر الكمية والمدى قبل التوصيل، وابدأ بأعلى مدى ثم انزل حتى تقرأ بدقة، وقِس المقاومة والدائرة مفصولة عن المصدر.",
    ren:"Select the quantity and range before connecting, start on the highest range and step down, and measure resistance only with the circuit disconnected from its supply.",
    kar:"قياس المقاومة أو الاستمرارية على دائرة موصلة بالكهرباء.",
    ken:"Measuring resistance or continuity on a live circuit."},
   {ar:"المانومتر",en:"Manometer",mar:"فرق الضغط من فرق ارتفاع عمودي سائل",men:"Pressure difference from the height difference of two liquid columns",lar:"يحدده أصغر تدريج على المسطرة المرافقة، غالبًا ١ مم",len:"Set by the accompanying scale, often 1 mm",
    rar:"اقرأ ارتفاع كل عمود بعين في مستوى سطح السائل، وفرق الارتفاعين هو ما يدخل في علاقة الضغط لا ارتفاع عمود واحد.",
    ren:"Read each column with your eye level with its surface; the difference of the two heights, not one height alone, enters the pressure relation.",
    kar:"تسجيل ارتفاع عمود واحد ونسيان أن العمود الآخر تحرك أيضًا.",
    ken:"Recording one column's height and forgetting the other column moved too."}
  ];
  function en(){return typeof LANG!=="undefined"&&LANG==="en";}
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
  function renderIndex(){
    var list=document.getElementById("instIndexList");
    if(!list)return;
    var h=document.getElementById("instIndexH");
    if(h)h.textContent=en()?"Measuring Instruments":"أدوات القياس";
    var sub=document.getElementById("instIndexSub");
    if(sub)sub.textContent=en()
      ?"Every instrument you will meet on the benches: what it measures, its least count, and how to read it without fooling yourself."
      :"كل أداة ستقابلها على البنشات: ماذا تقيس، وما أصغر تدريج لها، وكيف تقرؤها دون أن تخدع نفسك.";
    list.innerHTML=INST.map(function(it,i){
      return '<button type="button" class="card" data-inst="'+i+'" style="display:block;width:100%;text-align:start;margin:0 0 10px;cursor:pointer;font:inherit;color:inherit">'
        +'<b>'+esc(en()?it.en:it.ar)+'</b>'
        +'<span class="small" style="display:block;margin-top:3px">'+esc(en()?"Measures: ":"تقيس: ")+esc(en()?it.men:it.mar)+'</span>'
        +'<span class="small" style="display:block">'+esc(en()?"Least count: ":"أصغر تدريج: ")+esc(en()?it.len:it.lar)+'</span>'
        +'</button>';
    }).join("");
    list.querySelectorAll("[data-inst]").forEach(function(b){
      b.addEventListener("click",function(){openSheet(+b.getAttribute("data-inst"));});
    });
  }
  function openSheet(i){
    var it=INST[i];if(!it)return;
    var body=document.getElementById("instSheetBody");
    if(!body)return;
    function sec(t,x){return '<div class="card" style="margin:0 0 10px"><b>'+esc(t)+'</b><p class="small" style="margin:4px 0 0;line-height:1.8">'+esc(x)+'</p></div>';}
    body.innerHTML='<h1 style="margin-top:0">'+esc(en()?it.en:it.ar)+'</h1>'
      +sec(en()?"What it measures":"ماذا تقيس",en()?it.men:it.mar)
      +sec(en()?"Least count":"أصغر تدريج",en()?it.len:it.lar)
      +sec(en()?"How to read it":"كيف تقرؤها",en()?it.ren:it.rar)
      +sec(en()?"The common mistake":"الخطأ الشائع",en()?it.ken:it.kar);
    if(typeof showScreen==="function")showScreen("scr-instrument");
  }
  function wire(){
    var back=document.getElementById("instBackBtn");
    if(back&&!back.__orbWired){back.__orbWired=true;
      back.addEventListener("click",function(){if(typeof showScreen==="function")showScreen("scr-home");});}
    var sback=document.getElementById("instSheetBackBtn");
    if(sback&&!sback.__orbWired){sback.__orbWired=true;
      sback.addEventListener("click",function(){renderIndex();if(typeof showScreen==="function")showScreen("scr-instruments");});}
  }
  function refreshLabels(){
    var back=document.getElementById("instBackBtn");
    if(back)back.textContent=en()?"← Back":"→ رجوع";
    var sback=document.getElementById("instSheetBackBtn");
    if(sback)sback.textContent=en()?"← All instruments":"→ كل الأدوات";
  }
  if(typeof showScreen==="function"&&!window.__orbInstWrap){
    window.__orbInstWrap=true;
    var prev=showScreen;
    showScreen=function(id){
      prev(id);
      if(id==="scr-instruments"){wire();refreshLabels();renderIndex();}
      if(id==="scr-instrument"){wire();refreshLabels();}
    };
  }
  wire();refreshLabels();renderIndex();
})();
