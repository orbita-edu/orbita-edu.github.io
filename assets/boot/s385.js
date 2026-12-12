
"use strict";
/* =====================================================================
   Exp 54 ONLY (Lab System V2, forty-first conversion and the
   seventh of the modern physics specialty): the fullscreen
   workspace, mirroring the shipped shells of the converted
   benches. Additive and confined to experiment 54: it wraps the
   desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/targets
   rail, the bench's target chips, scene, voltmeter range chips,
   overload warning, ranged voltmeter, ring chips, record
   buttons centred in the bench's own order with the hint under
   them, a tools rail (table and graph/extraction panel buttons,
   instructions, a compact Orbi entry), and the bench's own data
   blocks re-homed as a panel: a dock beside the bench on
   desktop, a bottom sheet on mobile, holding the bench's
   readings table pane and its graph and extraction pane in
   their shipped order, the table and graph buttons opening the
   same dock on their own pane. The bench engine (LAB_ED, the
   diffraction model, the record gates, the extraction and
   scoring) is not touched: every node the builder creates is
   only re-parented, never rebuilt, and every reading still
   lands in the same rows, graph, extraction and score through
   the same paint path. The rail lists the three target foils,
   showing only what the bench itself states openly and what
   the learner's own work shows (the target letter, its two
   stated ring spacings, whether it is in use now, and its
   recorded row count and voltage span): the rail never
   displays a ring diameter or how close the marker stands to a
   ring edge. Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes the
   body class that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel54=null,curSession54=null,railObs54=null,railRaf54=false,railSigCache54=null,railGatesEl54=null,railListEl54=null;
function L54(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L54(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is54Session(s){return !!(s&&s.exp&&s.exp.n===54&&s.bench&&Array.isArray(s.bench.samples));}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  var targetChip=st.querySelector("[data-tsample]"),rangeChip=st.querySelector("[data-range]"),ring=st.querySelector("#edTgtIn");
  return {stage:st,scene:st.querySelector("#edScene"),state:st.querySelector("#edState"),
    chips:targetChip?targetChip.parentElement:null,
    rangeRow:rangeChip?rangeChip.parentElement:null,
    ovl:st.querySelector("#edOvl"),vm:st.querySelector("#edVM"),
    ringRow:ring?ring.parentElement:null,
    tbl:st.querySelector("#edTblPanel"),data:st.querySelector("#edData"),
    hint:st.querySelector("#edHint"),recD:st.querySelector("#edRecD"),
    rec:st.querySelector("#edRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function calcOf54(b){
  try{
    if(window.ORB_LAB_54&&typeof window.ORB_LAB_54.calc==="function")return window.ORB_LAB_54.calc(b);
  }catch(e){}
  return null;
}
function applyPanel54(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel54==="table"?"":"none";
  if(els.data)els.data.style.display=panel54==="graph"?"":"none";
  var dock=document.getElementById("fs54Dock"),main=document.getElementById("fs54Main"),
      scrim=document.getElementById("fs54Scrim"),bT=document.getElementById("fs54BtnTable"),
      bG=document.getElementById("fs54BtnGraph"),title=document.getElementById("fs54DockTitle");
  if(dock)dock.classList.toggle("open",!!panel54);
  if(main)main.classList.toggle("dock-open",!!panel54);
  if(scrim)scrim.classList.toggle("open",!!panel54);
  if(bT){bT.classList.toggle("on",panel54==="table");bT.setAttribute("aria-pressed",panel54==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel54==="graph");bG.setAttribute("aria-pressed",panel54==="graph"?"true":"false");}
  if(title)title.textContent=panel54==="table"?TT("جدول القراءات","Readings table"):panel54==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail54(){
  var s=curSession54;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    var c=calcOf54(b);if(!c)return;
    var prog=document.getElementById("fs54Prog");
    if(prog)prog.textContent=TT("صفوف ","Rows ")+NUM(c.rows)+" / "+NUM(c.minRows)+" · "+c.sampleName+(c.ok?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig54=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.power?1:0)
      +"|"+(c.heater?1:0)+"|"+c.Vset+"|"+c.range+"|"+c.rows+"|"+c.span+"|"+c.pendD1+"|"+c.pendD2
      +"|"+(c.ok?1:0)+"|"+c.doneSamples
      +"|"+c.perSample.map(function(x){return x.rows+"/"+x.span;}).join(",");
    var gates=document.getElementById("fs54Gates");
    var list=document.getElementById("fs54Lines");
    var stand=document.getElementById("fs54Stand");
    var railStale54=railSig54!==railSigCache54||gates!==railGatesEl54||list!==railListEl54;
    var miss=[];
    if(c.rows<c.minRows)miss.push(TT("صفوف عند جهود مختلفة: ","rows at different voltages: ")+NUM(c.rows)+TT(" من "," of ")+NUM(c.minRows));
    if(c.span<c.minSpan)miss.push(TT("امتداد جهد لا يقل عن ","a voltage span of at least ")+NUM(c.minSpan)+" V"+TT(" (عندك الآن "," (you currently have ")+NUM(c.span)+" V)");
    if(gates&&railStale54){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :!c.power?[TT("الطاقة مطفأة والإبرة عند الصفر والحلقات مظلمة ولا تسجيل: اضغط مفتاح الطاقة على قاعدة مصدر الجهد العالي في المشهد لتشغيلها، فمن غير طاقة لا شعاع يُقاس عليه","The power is off, the needle sits at zero, the rings are dark and there is no recording: tap the power rocker on the high-voltage supply base in the scene to switch it on, for with no power there is no beam to measure"),false]
        :!c.heater?[TT("سخّان المدفع مطفأ والكاثود بارد فلا شعاع في الأنبوبة والحلقات مظلمة ولا صف يُسجَّل: اضغط جسم المدفع الإلكتروني في المشهد لتشغيل سخّانه","The gun heater is off, the cathode is cold, there is no beam in the tube, the rings are dark and no row is recorded: tap the body of the electron gun in the scene to switch its heater on"),false]
        :c.ok?[TT("استخراج الهدف ","The extraction of target ")+c.sampleName+TT(" مكتمل من صفوفه: افتح لوحة الرسم والاستخراج واقرأ ميل خطك اللوغاريتمي ومتوسط تباعدك للحلقة الرئيسية من أرقامك واضغط زر الإنهاء فيها، أو اختر هدفًا آخر بشريحته وقسه بالطريقة نفسها"," is complete from its rows: open the graph and extraction panel, read the slope of your log-log line and your mean main-ring spacing from your numbers, and press the finish button in it, or choose another target with its chip and measure it in the same way"),true]
        :[TT("الطاقة والسخّان يعملان والهدف قيد القياس ","The power and the heater are on, the target in use is ")+c.sampleName+TT(" بتباعدين معلنين "," with stated spacings of ")+c.D1.toFixed(3)+" / "+c.D2.toFixed(3)+" nm"+TT(" وطول أنبوبة معلن L يساوي "," and a stated tube length L of ")+c.L+" mm"+TT(": أدر مقبض الجهد بسحبه إلى جهدك، واسحب علامة القياس إلى حافة كل حلقة وسجّل قطرها، ثم سجّل الصف، حتى أربعة جهود مختلفة على الأقل تمتد 170 V فأكثر"," : rotate the voltage knob by dragging it to your voltage, drag the measuring marker to the edge of each ring and record its diameter, then record the row, up to at least four different voltages spanning at least 170 V"),true];
      var grows=[
        phaseGate,
        [(c.power&&c.heater)?TT("الطاقة وسخّان المدفع يعملان والشعاع والحلقتان ظاهران على الشاشة، وتباعدا الهدف وطول الأنبوبة معلنان على المنصة","The power and the gun heater are on, the beam and the two rings show on the screen, and the target spacings and the tube length are stated on the bench")
          :TT("لا شعاع ولا تسجيل حتى تعمل الطاقة والسخّان معًا، وصفوفك المسجلة محفوظة كما هي","No beam and no recording until the power and the heater are both on, and your recorded rows are kept as they are"),c.power&&c.heater],
        [c.overload?TT("زيادة حمل على مدى الفولتميتر المختار: الجهد الواقف فوق المدى والإبرة مثبّتة عند نهاية التدريج، فبدّل إلى مدى 300 V قبل تسجيل أي صف","Overload on the selected voltmeter range: the standing voltage is above the range and the needle is pinned at full scale, so switch to the 300 V range before recording any row")
          :TT("مدى الفولتميتر المختار ","The selected voltmeter range is ")+NUM(c.range)+" V"+TT(" والجهد الواقف "," and the standing voltage is ")+NUM(c.Vset)+" V"+TT(" على شبكة المقبض من 10 V"," on the 10 V knob grid"),!c.overload],
        [c.ok?TT("صفوف الهدف ","Rows of target ")+c.sampleName+TT(" المسجلة: "," recorded: ")+NUM(c.rows)+TT(" وامتداد جهدها "," with a voltage span of ")+NUM(c.span)+" V"+TT("، اكتملت ففتح الرسم والاستخراج"," , complete, opening the graph and extraction")
          :TT("صفوف الهدف ","Rows of target ")+c.sampleName+TT(" المسجلة: "," recorded: ")+NUM(c.rows)+TT(" من "," of ")+NUM(c.minRows)+TT(" على الأقل وامتداد جهدها "," at least, with a voltage span of ")+NUM(c.span)+" V"+TT(" من "," of ")+NUM(c.minSpan)+" V"+TT(" على الأقل، فأدر المقبض إلى جهود متباعدة وسجّل صفًا عند كل جهد"," at least, so rotate the knob to well separated voltages and record a row at each voltage"),c.ok],
        [(c.pendD1!=null&&c.pendD2!=null)?TT("قطري الحلقتين مسجلان عند الجهد الواقف: الداخلية ","Both ring diameters are recorded at the standing voltage: the inner at ")+c.pendD1+" mm"+TT(" والخارجية "," and the outer at ")+c.pendD2+" mm"+TT("، فسجّل الصف قبل تغيير الجهد"," , so record the row before changing the voltage")
          :TT("القطران المسجلان عند الجهد الواقف: الداخلية ","Diameters recorded at the standing voltage: the inner ")+(c.pendD1!=null?c.pendD1+" mm":TT("لم تُسجّل","not yet"))+TT(" والخارجية "," and the outer ")+(c.pendD2!=null?c.pendD2+" mm":TT("لم تُسجّل","not yet"))+TT("، وتغيير الجهد يصفّرهما لأن الحلقتين تغيّرتا حجمهما"," , and changing the voltage clears them because both rings have changed size"),c.pendD1!=null&&c.pendD2!=null],
        [TT("كل صف مسجل يدخل الجدول والرسم والاستخراج: بوابات المنصة ترفض التسجيل والطاقة أو السخّان مطفأ أو الفولتميتر في زيادة حمل أو قبل تسجيل قطري الحلقتين أو بقطر خارجي لا يكبر الداخلي قبل أن يقع، فلا صفوف مستبعدة في جدولك، وصف جديد عند جهد مسجل يحل محل صف ذلك الجهد بتصميم معلن ويسمّيه الجدول. والرسم والاستخراج يسمّيان الناقص حتى تكتمل البيانات","Every recorded row enters the table, the graph and the extraction: the bench gates refuse recording while the power or the heater is off, while the voltmeter is overloaded, before both ring diameters are recorded, or with an outer diameter not larger than the inner, before it lands, so there are no excluded rows in your table, and a new row at a recorded voltage replaces the row of that voltage by declared design, named in the table. The graph and extraction name what is missing until the data is complete"),true],
        [c.ok?TT("استخراجك من أرقامك: ميل خط الهدف ","Your extraction from your numbers: the slope of the line of target ")+c.sampleName+TT(" جاء "," is ")+(c.slope!=null?c.slope.toFixed(3):"")+TT(" مقابل سالب نصف، ومتوسط تباعدك للحلقة الرئيسية "," against minus one half, and your mean main-ring spacing is ")+(c.meanD1!=null?c.meanD1.toFixed(4):"")+" nm"
          :TT("ميل الخط اللوغاريتمي ومتوسط تباعد الحلقة الرئيسية يظهران في لوحة الرسم والاستخراج بعد أربعة صفوف على الأقل تمتد 170 V فأكثر لهدف واحد. الناقص الآن: ","The slope of the log-log line and the mean main-ring spacing appear in the graph and extraction panel after at least four rows spanning at least 170 V for one target. Still missing: ")+miss.join(" · "),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى تكتمل صفوف هدف واحد وامتداد جهدها","Finishing is locked until the rows of one target and their voltage span are complete"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs54-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale54){
      var html="";
      c.perSample.forEach(function(x){
        var st=x.complete?TT("مكتمل ✓","complete ✓"):TT("صفوف ","rows ")+NUM(x.rows)+" / "+NUM(c.minRows);
        html+='<div class="fs54-lrow"><span class="grow">'+TT("الهدف ","Target ")+x.name+(x.name==="A"?TT(" (جرافيت)"," (graphite)"):"")
          +(x.current?TT(" · قيد القياس الآن"," · in use now"):"")
          +'<br><span dir="ltr">'+x.D1.toFixed(3)+" / "+x.D2.toFixed(3)+" nm</span>"
          +TT(" · امتداد جهد "," · voltage span ")+NUM(x.span)+" V"
          +'</span><span class="fs54-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs54-lnote">'+TT("اختر هدفًا بشريحته فوق المشهد، ولكل هدف صفوفه وجدوله واستخراجه المحفوظة، وإكمال هدف واحد يكفي هدف التجربة. التباعدات معلنة على المنصة، وقطرا الحلقتين تقيسهما أنت على المسطرة.","Choose a target with its chip above the scene; each target keeps its own preserved rows, table and extraction, and completing one target is enough for the goal of the experiment. The spacings are stated on the bench, and the two ring diameters are what you measure on the ruler.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :!c.power?TT("الطاقة مطفأة وتشغيلها","the power off, switching it on")
        :!c.heater?TT("سخّان المدفع مطفأ وتشغيله","the gun heater off, switching it on")
        :c.ok?TT("الاستخراج مكتمل والإنهاء من لوحته","the extraction complete, finishing from its panel")
        :TT("قياس قطري الحلقتين وتسجيل الصفوف","measuring the two ring diameters and recording the rows");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("طول الأنبوبة المعلن: ","Stated tube length: ")+'<b dir="ltr">L = '+c.L+" mm</b>"
        +TT(" · تباعدا الهدف المعلنان: "," · Stated target spacings: ")+'<b dir="ltr">'+c.D1.toFixed(3)+" / "+c.D2.toFixed(3)+" nm</b><br>"
        +TT("الطاقة: ","Power: ")+"<b>"+(c.power?TT("تعمل","on"):TT("مطفأة","off"))+"</b>"
        +TT(" · سخّان المدفع: "," · Gun heater: ")+"<b>"+(c.heater?TT("يعمل","on"):TT("مطفأ","off"))+"</b><br>"
        +TT("الهدف قيد القياس: ","Target in use: ")+"<b>"+c.sampleName+"</b>"
        +TT(" · الجهد الواقف "," · standing voltage ")+"<b>"+NUM(c.Vset)+" V</b>"
        +TT(" · مدى الفولتميتر "," · voltmeter range ")+"<b>"+NUM(c.range)+" V</b>"
        +(c.overload?TT(" · زيادة حمل"," · overload"):"")+"<br>"
        +TT("الحلقة المختارة: ","Chosen ring: ")+"<b>"+(c.tgt==="in"?TT("الداخلية","inner"):TT("الخارجية","outer"))+"</b>"
        +TT(" · قطر العلامة الواقف "," · standing marker diameter ")+'<b dir="ltr">'+(2*c.mkr)+" mm</b><br>"
        +TT("صفوف الهدف المسجلة: ","Recorded rows of the target: ")+"<b>"+NUM(c.rows)+"</b> / <b>"+NUM(c.minRows)+"</b>"
        +TT(" · امتداد الجهد "," · voltage span ")+"<b>"+NUM(c.span)+" V</b> / <b>"+NUM(c.minSpan)+" V</b>"
        +TT(" · أهداف مكتملة: "," · Completed targets: ")+"<b>"+NUM(c.doneSamples)+"</b> / <b>"+NUM(3)+"</b>"
        +(c.ok?("<br>"+TT("ميل خطك: ","Your slope: ")+'<b dir="ltr">'+(c.slope!=null?c.slope.toFixed(3):"")+"</b>"
          +TT(" · متوسط تباعدك: "," · Your mean spacing: ")+'<b dir="ltr">'+(c.meanD1!=null?c.meanD1.toFixed(4):"")+" nm</b>"):"")
        +"</p>";
    }
    if(railStale54){railSigCache54=railSig54;railGatesEl54=gates;railListEl54=list;}
    var badge=document.getElementById("fs54TblCount");
    if(badge)badge.textContent=NUM(c.rows);
  }catch(e){}
}
function openOrbi54(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs54(session){
  curSession54=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs54-shell")){refreshRail54();return;}
  panel54=null;
  document.body.classList.add("fs54");
  stage.classList.add("fs54-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs54-shell";
  var top=document.createElement("div");top.className="fs54-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs54-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs54-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs54-prog";prog.id="fs54Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs54-main";main.id="fs54Main";
  var railS=document.createElement("aside");railS.className="fs54-rail fs54-rail-stage";
  var card1=document.createElement("div");card1.className="fs54-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs54Gates";gates.className="fs54-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs54-card";
  var h2=document.createElement("h3");h2.textContent=TT("الأهداف الثلاثة","The three targets");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs54Lines";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs54-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs54Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs54-centre";
  if(els.chips)centre.appendChild(els.chips);
  centre.appendChild(els.scene);
  if(els.rangeRow)centre.appendChild(els.rangeRow);
  if(els.ovl)centre.appendChild(els.ovl);
  if(els.vm)centre.appendChild(els.vm);
  if(els.ringRow)centre.appendChild(els.ringRow);
  var recRow=els.recD?els.recD.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs54-recrow");centre.appendChild(recRow);}
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs54-rail fs54-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs54-tool";bT.id="fs54BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs54-badge";badge.id="fs54TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel54=panel54==="table"?null:"table";applyPanel54();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs54-tool";bG.id="fs54BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel54=panel54==="graph"?null:"graph";applyPanel54();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs54-orbi";orbi.id="fs54OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs54-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi54;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs54-dock";dock.id="fs54Dock";
  var dhead=document.createElement("div");dhead.className="fs54-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs54DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs54-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel54=null;applyPanel54();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs54-dock-body";dbody.id="fs54DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel54=null;applyPanel54();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs54-scrim";scrim.id="fs54Scrim";
  scrim.onclick=function(){panel54=null;applyPanel54();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel54();
  refreshRail54();
  if(railObs54){try{railObs54.disconnect();}catch(e){}railObs54=null;}
  if(window.MutationObserver){
    railObs54=new MutationObserver(function(){
      if(railRaf54)return;railRaf54=true;
      requestAnimationFrame(function(){railRaf54=false;refreshRail54();});
    });
    if(els.state)railObs54.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs54.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs54.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs54.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown54(){
  document.body.classList.remove("fs54");
  panel54=null;curSession54=null;railSigCache54=null;railGatesEl54=null;railListEl54=null;
  if(railObs54){try{railObs54.disconnect();}catch(e){}railObs54=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel54){panel54=null;applyPanel54();}
});
if(window.MutationObserver){
  var shellObs54=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs54"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#edScene")&&!st.querySelector(".fs54-shell")&&curSession54)applyFs54(curSession54);
    }catch(e){}
  });
  var stageRootFs54=document.getElementById("expStage");
  if(stageRootFs54)shellObs54.observe(stageRootFs54,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs54=applyWorkspace;
    applyWorkspace=function(session){
      if(is54Session(session)){try{applyFs54(session);return;}catch(e){}}
      return prevWs54.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep54=showExpStep;
    showExpStep=function(step){var r=prevStep54.apply(this,arguments);try{if(step!=="lab")teardown54();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr54=showScreen;
    showScreen=function(id){var r=prevScr54.apply(this,arguments);try{if(id!=="scr-exp")teardown54();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns54=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns54.apply(this,arguments);try{teardown54();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs54=openExp;
    openExp=function(n){var r=prevOpenFs54.apply(this,arguments);try{if(+n!==54)teardown54();}catch(e){}return r;};
  }
}catch(e){}
})();
