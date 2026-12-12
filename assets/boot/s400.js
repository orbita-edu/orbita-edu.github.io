
"use strict";
/* =====================================================================
   Exp 57 ONLY (Lab System V2, forty-fourth conversion and the
   tenth of the modern physics specialty): the fullscreen
   workspace, mirroring the shipped shells of the converted
   benches. Additive and confined to experiment 57: it wraps the
   desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/surfaces
   rail, the bench's surface chips, stage chips, scene, piezo
   gap and tunnelling current panels and record button centred
   in the bench's own order with the hint under them, a tools
   rail (table and graph/extraction panel buttons, instructions,
   a compact Orbi entry), and the bench's own data blocks
   re-homed as a panel: a dock beside the bench on desktop, a
   bottom sheet on mobile, holding the bench's readings table
   pane and its graph and extraction pane in their shipped
   order, the table and graph buttons opening the same dock on
   their own pane. The bench engine (LAB_STM, the tunnelling
   model, the record gates, the extraction and scoring) is not
   touched: every node the builder creates is only re-parented,
   never rebuilt, and every reading still lands in the same
   rows, graph, extraction and score through the same paint
   path. The rail lists the three surfaces, showing only what
   the bench itself states openly and what the learner's own
   work shows (the surface letter, whether it is in use now,
   and its recorded point and scan position counts); a
   surface's barrier height and step position are never shown
   before the learner's own extraction reveals them. Every
   other experiment keeps the existing workspace exactly as it
   is, and leaving the lab removes the body class that scopes
   every style above, with no residue.
   ===================================================================== */
(function(){
var panel57=null,curSession57=null,railObs57=null,railRaf57=false,railSigCache57=null,railGatesEl57=null,railListEl57=null;
function L57(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L57(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is57Session(s){return !!(s&&s.exp&&s.exp.n===57&&s.bench&&Array.isArray(s.bench.samples));}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  var smpChip=st.querySelector("[data-surface]"),stageChip=st.querySelector("#stmMode1"),therm=st.querySelector("#stmGapP");
  return {stage:st,scene:st.querySelector("#stmScene"),state:st.querySelector("#stmState"),
    chips:smpChip?smpChip.parentElement:null,
    stageRow:stageChip?stageChip.parentElement:null,
    duo:therm?therm.parentElement:null,
    tbl:st.querySelector("#stmTblPanel"),data:st.querySelector("#stmDataBelow"),
    hint:st.querySelector("#stmHint"),rec:st.querySelector("#stmRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function calcOf57(b){
  try{
    if(window.ORB_LAB_57&&typeof window.ORB_LAB_57.calc==="function")return window.ORB_LAB_57.calc(b);
  }catch(e){}
  return null;
}
function applyPanel57(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel57==="table"?"":"none";
  if(els.data)els.data.style.display=panel57==="graph"?"":"none";
  var dock=document.getElementById("fs57Dock"),main=document.getElementById("fs57Main"),
      scrim=document.getElementById("fs57Scrim"),bT=document.getElementById("fs57BtnTable"),
      bG=document.getElementById("fs57BtnGraph"),title=document.getElementById("fs57DockTitle");
  if(dock)dock.classList.toggle("open",!!panel57);
  if(main)main.classList.toggle("dock-open",!!panel57);
  if(scrim)scrim.classList.toggle("open",!!panel57);
  if(bT){bT.classList.toggle("on",panel57==="table");bT.setAttribute("aria-pressed",panel57==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel57==="graph");bG.setAttribute("aria-pressed",panel57==="graph"?"true":"false");}
  if(title)title.textContent=panel57==="table"?TT("جدول القراءات","Readings table"):panel57==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail57(){
  var s=curSession57;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    var c=calcOf57(b);if(!c)return;
    var prog=document.getElementById("fs57Prog");
    if(prog)prog.textContent=TT("نقاط السطح ","Surface points ")+c.surfaceName+": "+NUM(c.rows)+" / "+NUM(c.minRows)
      +TT(" · مرحلة "," · stage ")+NUM(c.mode)+(c.ok?TT(" · اكتمل السطح"," · surface complete"):c.stage1?TT(" · المرحلة الأولى مكتملة"," · stage one complete"):"");
    var railSig57=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.power?1:0)
      +"|"+(c.tipIn?1:0)+"|"+c.mode+"|"+c.gap+"|"+c.scanX+"|"+c.rows+"|"+c.scan
      +"|"+(c.stage1?1:0)+"|"+(c.jumpSeen?1:0)+"|"+(c.stepPick==null?"":c.stepPick)+"|"+c.doneSurfaces
      +"|"+c.perSurface.map(function(x){return x.rows+"/"+x.scan+"/"+(x.complete?1:0);}).join(",");
    var gates=document.getElementById("fs57Gates");
    var list=document.getElementById("fs57Lines");
    var stand=document.getElementById("fs57Stand");
    var railStale57=railSig57!==railSigCache57||gates!==railGatesEl57||list!==railListEl57;
    var miss=[];
    if(c.rows<c.minRows)miss.push(TT("فجوات مختلفة مسجلة: ","distinct recorded gaps: ")+NUM(c.rows)+TT(" من "," of ")+NUM(c.minRows));
    if(c.rows&&c.span<c.minSpan)miss.push(TT("امتداد فجوات لا يقل عن 200 pm: امتدادك الآن ","a gap span of at least 200 pm: your span is now ")+NUM(c.span)+" pm");
    var miss2=[];
    if(c.scan<6)miss2.push(TT("مواضع مسح مسجلة: ","recorded scan positions: ")+NUM(c.scan)+TT(" من "," of ")+NUM(6));
    else if(!c.jumpSeen)miss2.push(TT("مواضع تُظهر قفزة التيار نفسها: أكمل المسح على الخط حتى يقفز التيار في بياناتك","positions that show the current jump itself: continue the scan along the line until the current jumps in your data"));
    if(c.stepPick==null&&c.scan>=6&&c.jumpSeen)miss2.push(TT("اختيارك لموضع الدرج من الشرائح في لوحة الرسم والاستخراج","your choice of the step position from the chips in the graph and extraction panel"));
    if(gates&&railStale57){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :!c.power?[TT("الطاقة مطفأة ولوحتا البيزو والتيار مظلمتان ولا تسجيل: اضغط مفتاح الطاقة على واجهة المتحكم في المشهد لتشغيلها، فمن غير طاقة لا فجوة تُضبط ولا تيار يُقرأ","The power is off, both the piezo and current panels are dark and there is no recording: tap the power rocker on the controller front in the scene to switch it on, for with no power there is no gap to set and no current to read"),false]
        :!c.tipIn?[TT("الطرف مسحوب بعيدًا عن السطح ولوحة التيار تقرأ صفرًا ولا تسجيل: قرّبه بوسادة التقريب على واجهة المتحكم، فبلا اقتراب لا يعبر أي تيار نفق يُقرأ أو يُسجَّل","The tip is retracted away from the surface, the current panel reads zero and there is no recording: approach it with the approach pad on the controller front, for with no approach no tunnelling current flows to be read or recorded"),false]
        :c.ok?[TT("اكتمل السطح ","Surface ")+c.surfaceName+TT(" بمرحلتيه وتحديدك لموضع الدرج: افتح لوحة الرسم والاستخراج واقرأ ارتفاع حاجزك من أرقامك واضغط زر الإنهاء فيها، أو اختر سطحًا آخر بشريحته وقسه بالطريقة نفسها"," is complete in both its stages with your step identification: open the graph and extraction panel, read your barrier height from your numbers, and press the finish button in it, or choose another surface with its chip and measure it in the same way"),true]
        :c.mode===2&&c.scan>=6&&c.jumpSeen&&c.stepPick==null?[TT("قفزة التيار ظاهرة في بيانات مسحك: اختر موضع الدرج من الشرائح في لوحة الرسم والاستخراج، أول موضع قفز فيه التيار قفزته الكبيرة، ثم اضغط زر الإنهاء فيها","The current jump shows in your scan data: choose the step position from the chips in the graph and extraction panel, the first position where the current made its large jump, then press the finish button in it"),true]
        :c.mode===2?[TT("المرحلة الثانية على السطح ","Stage two on surface ")+c.surfaceName+TT(": اسحب الطرف أفقيًا عبر الخط وسجّل التيار عند مواضع المسح المعلنة كل 200 pm، حتى ستة مواضع على الأقل وتظهر قفزة التيار في بياناتك"," : drag the tip horizontally along the line and record the current at the stated scan positions every 200 pm, up to at least six positions with the current jump showing in your data"),true]
        :c.stage1?[TT("اكتملت المرحلة الأولى للسطح ","Stage one of surface ")+c.surfaceName+TT(" وفتح رسمها واستخراجها: ارتفاع حاجزك من ميل خط لوغاريتم تيارك "," is complete, opening its graph and extraction: your barrier height from the slope of your log current line is ")+(c.phiHat!=null?c.phiHat.toFixed(2):"")+" eV"+TT(". افتح المرحلة الثانية من شريحتها وامسح الخط عبر الدرج"," . Open stage two from its chip and scan the line across the step"),true]
        :[TT("الطاقة تعمل والسطح قيد القياس ","The power is on, the surface in use is ")+c.surfaceName+TT(" وجهد الانحياز ثابت ومعلن "," with a fixed stated bias of ")+"0.50 V"+TT(": اسحب الطرف رأسيًا إلى فجوة بين 400 و700 pm، واقرأ التيار على لوحته ثم سجّل النقطة، حتى ست فجوات مختلفة على الأقل تمتد على 200 pm على الأقل"," : drag the tip vertically to a gap between 400 and 700 pm, read the current on its panel, then record the point, up to at least six different gaps spanning at least 200 pm"),true];
      var grows=[
        phaseGate,
        [c.power?TT("الطاقة تعمل ولوحتا البيزو والتيار حيّتان، وجهد الانحياز وارتفاع الدرج والفجوة الأساسية معلنة على المنصة وارتفاع الحاجز وموضع الدرج هما المجهولان اللذان تقيسهما","The power is on, both the piezo and current panels are live, and the bias, the step height and the base gap are stated on the bench while the barrier height and the step position are the unknowns you measure")
          :TT("لا قياس ولا تسجيل حتى تعمل الطاقة، وصفوفك المسجلة محفوظة كما هي","No measurement and no recording until the power is on, and your recorded rows are kept as they are"),c.power],
        [TT("السطح قيد القياس ","The surface in use is ")+c.surfaceName+TT(" وجهد انحيازه الثابت المعلن "," with a fixed stated bias of ")+"0.50 V"+TT(" وارتفاع درجه المعلن "," , a stated step height of ")+"150 pm"+TT(" عند فجوة أساسية معلنة "," at a stated base gap of ")+"600 pm"+TT("، وارتفاع حاجزه وموضع درجه لا يُعلنان: هما ما يخرج من نقاطك ومسحك أنت"," , and its barrier height and step position are not stated: they are what comes out of your own points and scan"),true],
        [c.stage1?TT("نقاط السطح ","Points of surface ")+c.surfaceName+TT(" المسجلة: "," recorded: ")+NUM(c.rows)+TT(" عبر امتداد فجوات "," across a gap span of ")+NUM(c.span)+" pm"+TT("، اكتملت المرحلة الأولى ففتح الرسم والاستخراج والمرحلة الثانية",", completing stage one and opening the graph and extraction and stage two")
          :TT("نقاط السطح ","Points of surface ")+c.surfaceName+TT(" المسجلة: "," recorded: ")+NUM(c.rows)+TT(" من "," of ")+NUM(c.minRows)+TT(" على الأقل بامتداد 200 pm على الأقل. الناقص الآن: "," at least, spanning at least 200 pm. Still missing: ")+miss.join(" · "),c.stage1],
        [c.power?TT(c.mode===1?"الفجوة الواقفة ":"موضع المسح الواقف ",c.mode===1?"The standing gap is ":"The standing scan position is ")+(c.mode===1?c.gap:c.scanX)+" pm"+TT(" على لوحة البيزو، والطرف "," on the piezo panel, and the tip is ")+(c.tipIn?TT("مقرّب عند فجوة العمل","approached at the working gap"):TT("مسحوب بعيدًا عن السطح","retracted away from the surface"))+TT("، ولوحة التيار تعرض "," , and the current panel displays ")+"I = "+(c.Istanding!=null?c.Istanding.toFixed(3):"0.000")+" nA"+TT(" عند جهد الانحياز المعلن، وهو ما يُسجَّل في الصف"," at the stated bias, which is what the row records")
          :TT("لوحتا البيزو والتيار مظلمتان حتى تعمل الطاقة فلا فجوة ولا تيار يُقرأ","Both the piezo and current panels are dark until the power is on, so no gap and no current is read"),c.power&&c.tipIn],
        [TT("كل نقطة مسجلة تدخل الجدول والرسم والاستخراج: بوابات المنصة ترفض التسجيل والطاقة مطفأة أو الطرف مسحوب قبل أن يقع، فلا صفوف مستبعدة في جدولك، ونقطة جديدة عند فجوة مسجلة أو موضع مسح مسجل تحل محل نقطة تلك القيمة بتصميم معلن ويسمّيها الجدول. والرسم والاستخراج يسمّيان الناقص حتى تكتمل البيانات","Every recorded point enters the table, the graph and the extraction: the bench gates refuse recording while the power is off or the tip is retracted, before it lands, so there are no excluded rows in your table, and a new point at a recorded gap or scan position replaces the point of that value by declared design, named in the table. The graph and extraction name what is missing until the data is complete"),true],
        [c.stage1?TT("استخراجك من أرقامك: ارتفاع حاجزك للسطح ","Your extraction from your numbers: your barrier height for surface ")+c.surfaceName+TT(" من ميل خط لوغاريتم تيارك جاء "," from the slope of your log current line is ")+(c.phiHat!=null?c.phiHat.toFixed(2):"")+" eV"+TT("، وقارنه بالمقبول في لوحة الرسم والاستخراج"," , compared with the accepted value in the graph and extraction panel")
          :TT("ارتفاع حاجزك من ميل الخط يظهر في لوحة الرسم والاستخراج بعد ست فجوات مختلفة على الأقل تمتد على 200 pm على الأقل لسطح واحد. الناقص الآن: ","Your barrier height from the slope of the line appears in the graph and extraction panel after at least six different gaps spanning at least 200 pm for one surface. Still missing: ")+miss.join(" · "),c.stage1],
        [c.ok?TT("موضع الدرج الذي حددته من قفزة التيار وحكمه في لوحة الرسم والاستخراج","The step position you identified from the current jump and its verdict are in the graph and extraction panel")
          :c.stage1?TT("المرحلة الثانية: الناقص الآن ","Stage two: still missing ")+miss2.join(" · ")
          :TT("المرحلة الثانية تفتح من شريحتها، لكن تحديد الدرج وإنهاء التجربة يحتاجان مرحلة أولى مكتملة لهذا السطح أولًا، فالحاجز والدرج يُقاسان على السطح نفسه","Stage two opens from its chip, but identifying the step and finishing the experiment first need a complete stage one for this surface, for the barrier and the step are measured on the same surface"),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى تكتمل مرحلتا سطح واحد وتحديدك لموضع الدرج","Finishing is locked until both stages of one surface and your step identification are complete"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs57-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale57){
      var html="";
      c.perSurface.forEach(function(x){
        var st=x.complete?TT("مكتمل ✓","complete ✓"):TT("نقاط ","points ")+NUM(x.rows)+" / "+NUM(c.minRows);
        html+='<div class="fs57-lrow"><span class="grow">'+TT("السطح ","Surface ")+x.name
          +(x.current?TT(" · قيد القياس الآن"," · in use now"):"")
          +TT(" · مواضع مسح "," · scan positions ")+NUM(x.scan)
          +'</span><span class="fs57-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs57-lnote">'+TT("اختر سطحًا بشريحته فوق المشهد، ولكل سطح صفوفه ومسحه واختياره وجدوله واستخراجه المحفوظة، وإكمال سطح واحد يكفي هدف التجربة. جهد الانحياز وارتفاع الدرج والفجوة الأساسية معلنة على المنصة، وارتفاع الحاجز وموضع الدرج هما المجهولان اللذان تقيسهما بنفسك.","Choose a surface with its chip above the scene; each surface keeps its own preserved rows, scan, pick, table and extraction, and completing one surface is enough for the goal of the experiment. The bias, the step height and the base gap are stated on the bench, and the barrier height and the step position are the unknowns you measure yourself.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :!c.power?TT("الطاقة مطفأة وتشغيلها","the power off, switching it on")
        :!c.tipIn?TT("الطرف مسحوب وتقريبه","the tip retracted, approaching it")
        :c.ok?TT("اكتمل السطح والإنهاء من لوحة الاستخراج","the surface complete, finishing from the extraction panel")
        :c.mode===2?TT("المرحلة الثانية: مسح الخط عبر الدرج","stage two: scanning the line across the step")
        :TT("المرحلة الأولى: نقاط التيار عند فجوات متدرجة","stage one: the current points at a series of gaps");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("جهد الانحياز الثابت المعلن: ","Fixed stated bias: ")+'<b dir="ltr">0.50 V</b>'
        +TT(" · ارتفاع الدرج المعلن: "," · Stated step height: ")+'<b dir="ltr">150 pm</b>'
        +TT(" · الفجوة الأساسية المعلنة: "," · Stated base gap: ")+'<b dir="ltr">600 pm</b><br>'
        +TT("الطاقة: ","Power: ")+"<b>"+(c.power?TT("تعمل","on"):TT("مطفأة","off"))+"</b>"
        +TT(" · الطرف: "," · Tip: ")+"<b>"+(c.tipIn?TT("مقرّب","approached"):TT("مسحوب","retracted"))+"</b>"
        +TT(" · السطح قيد القياس: "," · Surface in use: ")+"<b>"+c.surfaceName+"</b><br>"
        +(c.mode===1?TT("الفجوة الواقفة ","Standing gap ")+"<b>"+c.gap+" pm</b>"
          :TT("موضع المسح الواقف ","Standing scan position ")+"<b>"+c.scanX+" pm</b>")
        +(c.power?TT(" · التيار "," · current ")+'<b dir="ltr">I = '+(c.Istanding!=null?c.Istanding.toFixed(3):"0.000")+" nA</b>":"")+"<br>"
        +TT("نقاط المرحلة الأولى المسجلة: ","Recorded stage one points: ")+"<b>"+NUM(c.rows)+"</b> / <b>"+NUM(c.minRows)+"</b>"
        +TT(" · امتداد الفجوات: "," · gap span: ")+"<b>"+NUM(c.span)+" pm</b>"
        +TT(" · مواضع المسح: "," · scan positions: ")+"<b>"+NUM(c.scan)+"</b>"
        +TT(" · أسطح مكتملة: "," · Completed surfaces: ")+"<b>"+NUM(c.doneSurfaces)+"</b> / <b>"+NUM(3)+"</b>"
        +(c.stage1?("<br>"+TT("ارتفاع حاجزك: ","Your barrier height: ")+'<b dir="ltr">'+(c.phiHat!=null?c.phiHat.toFixed(2):"")+" eV</b>"):"")
        +"</p>";
    }
    if(railStale57){railSigCache57=railSig57;railGatesEl57=gates;railListEl57=list;}
    var badge=document.getElementById("fs57TblCount");
    if(badge)badge.textContent=NUM(c.rows);
  }catch(e){}
}
function openOrbi57(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs57(session){
  curSession57=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs57-shell")){refreshRail57();return;}
  panel57=null;
  document.body.classList.add("fs57");
  stage.classList.add("fs57-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs57-shell";
  var top=document.createElement("div");top.className="fs57-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs57-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs57-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs57-prog";prog.id="fs57Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs57-main";main.id="fs57Main";
  var railS=document.createElement("aside");railS.className="fs57-rail fs57-rail-stage";
  var card1=document.createElement("div");card1.className="fs57-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs57Gates";gates.className="fs57-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs57-card";
  var h2=document.createElement("h3");h2.textContent=TT("الأسطح الثلاثة","The three surfaces");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs57Lines";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs57-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs57Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs57-centre";
  if(els.chips)centre.appendChild(els.chips);
  if(els.stageRow)centre.appendChild(els.stageRow);
  centre.appendChild(els.scene);
  if(els.duo)centre.appendChild(els.duo);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs57-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs57-rail fs57-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs57-tool";bT.id="fs57BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs57-badge";badge.id="fs57TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel57=panel57==="table"?null:"table";applyPanel57();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs57-tool";bG.id="fs57BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel57=panel57==="graph"?null:"graph";applyPanel57();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs57-orbi";orbi.id="fs57OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs57-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi57;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs57-dock";dock.id="fs57Dock";
  var dhead=document.createElement("div");dhead.className="fs57-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs57DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs57-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel57=null;applyPanel57();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs57-dock-body";dbody.id="fs57DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>57){panel57=null;applyPanel57();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs57-scrim";scrim.id="fs57Scrim";
  scrim.onclick=function(){panel57=null;applyPanel57();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel57();
  refreshRail57();
  if(railObs57){try{railObs57.disconnect();}catch(e){}railObs57=null;}
  if(window.MutationObserver){
    railObs57=new MutationObserver(function(){
      if(railRaf57)return;railRaf57=true;
      requestAnimationFrame(function(){railRaf57=false;refreshRail57();});
    });
    if(els.state)railObs57.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs57.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs57.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs57.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown57(){
  document.body.classList.remove("fs57");
  panel57=null;curSession57=null;railSigCache57=null;railGatesEl57=null;railListEl57=null;
  if(railObs57){try{railObs57.disconnect();}catch(e){}railObs57=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel57){panel57=null;applyPanel57();}
});
if(window.MutationObserver){
  var shellObs57=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs57"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#stmScene")&&!st.querySelector(".fs57-shell")&&curSession57)applyFs57(curSession57);
    }catch(e){}
  });
  var stageRootFs57=document.getElementById("expStage");
  if(stageRootFs57)shellObs57.observe(stageRootFs57,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs57=applyWorkspace;
    applyWorkspace=function(session){
      if(is57Session(session)){try{applyFs57(session);return;}catch(e){}}
      return prevWs57.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep57=showExpStep;
    showExpStep=function(step){var r=prevStep57.apply(this,arguments);try{if(step!=="lab")teardown57();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr57=showScreen;
    showScreen=function(id){var r=prevScr57.apply(this,arguments);try{if(id!=="scr-exp")teardown57();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns57=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns57.apply(this,arguments);try{teardown57();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs57=openExp;
    openExp=function(n){var r=prevOpenFs57.apply(this,arguments);try{if(+n!==57)teardown57();}catch(e){}return r;};
  }
}catch(e){}
})();
