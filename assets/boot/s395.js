
"use strict";
/* =====================================================================
   Exp 56 ONLY (Lab System V2, forty-third conversion and the
   ninth of the modern physics specialty): the fullscreen
   workspace, mirroring the shipped shells of the converted
   benches. Additive and confined to experiment 56: it wraps the
   desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/samples
   rail, the bench's sample chips, stage chips, scene,
   thermometer and meter panels and record button centred in
   the bench's own order with the hint under them, a tools rail
   (table and graph/extraction panel buttons, instructions, a
   compact Orbi entry), and the bench's own data blocks re-homed
   as a panel: a dock beside the bench on desktop, a bottom
   sheet on mobile, holding the bench's readings table pane and
   its graph and extraction pane in their shipped order, the
   table and graph buttons opening the same dock on their own
   pane. The bench engine (LAB_SC, the superconductivity model,
   the record gates, the extraction and scoring) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same rows,
   graph, extraction and score through the same paint path. The
   rail lists the three samples, showing only what the bench
   itself states openly and what the learner's own work shows
   (the sample letter, its stated normal resistance and magnet
   field, whether it is in use now, and its recorded point and
   probe reading counts); a sample's critical temperature is
   never shown before the learner's own extraction reveals it.
   Every other experiment keeps the existing workspace exactly
   as it is, and leaving the lab removes the body class that
   scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel56=null,curSession56=null,railObs56=null,railRaf56=false,railSigCache56=null,railGatesEl56=null,railListEl56=null;
function L56(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L56(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is56Session(s){return !!(s&&s.exp&&s.exp.n===56&&s.bench&&Array.isArray(s.bench.samples));}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  var smpChip=st.querySelector("[data-sample]"),stageChip=st.querySelector("#scStage1"),therm=st.querySelector("#scTherm");
  return {stage:st,scene:st.querySelector("#scScene"),state:st.querySelector("#scState"),
    chips:smpChip?smpChip.parentElement:null,
    stageRow:stageChip?stageChip.parentElement:null,
    duo:therm?therm.parentElement:null,
    tbl:st.querySelector("#scTblPanel"),data:st.querySelector("#scDataBelow"),
    hint:st.querySelector("#scHint"),rec:st.querySelector("#scRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function calcOf56(b){
  try{
    if(window.ORB_LAB_56&&typeof window.ORB_LAB_56.calc==="function")return window.ORB_LAB_56.calc(b);
  }catch(e){}
  return null;
}
function applyPanel56(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel56==="table"?"":"none";
  if(els.data)els.data.style.display=panel56==="graph"?"":"none";
  var dock=document.getElementById("fs56Dock"),main=document.getElementById("fs56Main"),
      scrim=document.getElementById("fs56Scrim"),bT=document.getElementById("fs56BtnTable"),
      bG=document.getElementById("fs56BtnGraph"),title=document.getElementById("fs56DockTitle");
  if(dock)dock.classList.toggle("open",!!panel56);
  if(main)main.classList.toggle("dock-open",!!panel56);
  if(scrim)scrim.classList.toggle("open",!!panel56);
  if(bT){bT.classList.toggle("on",panel56==="table");bT.setAttribute("aria-pressed",panel56==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel56==="graph");bG.setAttribute("aria-pressed",panel56==="graph"?"true":"false");}
  if(title)title.textContent=panel56==="table"?TT("جدول القراءات","Readings table"):panel56==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail56(){
  var s=curSession56;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    var c=calcOf56(b);if(!c)return;
    var prog=document.getElementById("fs56Prog");
    if(prog)prog.textContent=TT("نقاط العينة ","Sample points ")+c.sampleName+": "+NUM(c.rows)+" / "+NUM(c.minRows)
      +TT(" · مرحلة "," · stage ")+NUM(c.stage)+(c.ok?TT(" · اكتملت العينة"," · sample complete"):c.stage1?TT(" · المرحلة الأولى مكتملة"," · stage one complete"):"");
    var railSig56=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.power?1:0)
      +"|"+(c.valve?1:0)+"|"+c.stage+"|"+c.Tset+"|"+c.Tact+"|"+c.rows+"|"+c.meiss
      +"|"+(c.stage1?1:0)+"|"+(c.meissReady?1:0)+"|"+(c.verdict||"")+"|"+c.doneSamples
      +"|"+c.perSample.map(function(x){return x.rows+"/"+x.meiss+"/"+(x.complete?1:0);}).join(",");
    var gates=document.getElementById("fs56Gates");
    var list=document.getElementById("fs56Lines");
    var stand=document.getElementById("fs56Stand");
    var railStale56=railSig56!==railSigCache56||gates!==railGatesEl56||list!==railListEl56;
    var miss=[];
    if(c.rows<c.minRows)miss.push(TT("نقاط مسجلة: ","recorded points: ")+NUM(c.rows)+TT(" من "," of ")+NUM(c.minRows));
    if(c.rows){
      if(!c.low)miss.push(TT("نقطة أسفل الانتقال بمقاومة شبه صفرية","a point below the transition with near zero resistance"));
      if(!c.high)miss.push(TT("نقطة فوق الانتقال بالمقاومة العادية الكاملة","a point above the transition with the full normal resistance"));
      if(c.midN<2)miss.push(TT("نقطتان على الأقل داخل هبوط المقاومة نفسه بخطوات 1 أو 2 K","at least two points inside the resistance drop itself, at steps of 1 or 2 K"));
      if(!c.plateauHi)miss.push(TT("نقطة على الهضبة العادية المسطحة بعيدًا فوق الانتقال (ابدأ من 120 K وسجّل نقطة القمة)","a point on the flat normal plateau well above the transition (start from 120 K and record the top point)"));
      if(!c.plateauLo)miss.push(TT("نقطة أسفل الانتقال بكثير حيث استقرت المقاومة عند الصفر","a point well below the transition where the resistance has settled to zero"));
      if(c.bracketWidth!=null&&c.bracketWidth>4)miss.push(TT("نقطتان تحيطان بمنتصف الهبوط وبينهما 4 K على الأكثر: خذ خطوات 1 أو 2 K عبر الهبوط نفسه","two points bracketing the midpoint of the drop at most 4 K apart: take steps of 1 or 2 K across the drop itself"));
    }
    var miss2=[];
    if(!c.meissHiOk)miss2.push(TT("قراءة مجس فوق انتقالك بعشر درجات على الأقل","a probe reading at least ten degrees above your transition"));
    if(!c.meissLoOk)miss2.push(TT("قراءة مجس أسفل انتقالك بعشر درجات على الأقل","a probe reading at least ten degrees below your transition"));
    if(gates&&railStale56){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :!c.power?[TT("الطاقة مطفأة ولوحتا العدّادين مظلمتان ولا تسجيل: اضغط مفتاح الطاقة على واجهة المتحكم في المشهد لتشغيلها، فمن غير طاقة لا مقاومة تُقاس ولا مجال يُقرأ","The power is off, both meter panels are dark and there is no recording: tap the power rocker on the controller front in the scene to switch it on, for with no power there is no resistance to measure and no field to read"),false]
        :!c.settled&&!c.valve?[TT("صمام المبرّد مغلق والحرارة ثابتة عند ","The coolant valve is closed and the temperature is holding at ")+c.Tact+" K"+TT(" مهما غيّرت القيمة المضبوطة، ولا تسجيل بحرارة غير مستقرة: اضغط عجلة الصمام على أنبوب التبريد لفتحه وانتظر استقرار الترمومتر"," whatever you set, and there is no recording at an unsettled temperature: tap the valve wheel on the cooling pipe to open it and wait for the thermometer to settle"),false]
        :!c.settled?[TT("الحرارة تتحرك نحو القيمة المضبوطة ","The temperature is moving towards the set value of ")+c.Tset+" K"+TT(": انتظر حتى يستقر الترمومتر عليها تمامًا، فالتسجيل يكون بالحرارة الفعلية المستقرة وحدها"," : wait until the thermometer settles on it exactly, for recording uses the settled actual temperature only"),false]
        :c.ok?[TT("اكتملت العينة ","Sample ")+c.sampleName+TT(" بمرحلتيها وحكمك على الطرد: افتح لوحة الرسم والاستخراج واقرأ حرارتك الحرجة من أرقامك واضغط زر الإنهاء فيها، أو اختر عينة أخرى بشريحتها وقسها بالطريقة نفسها"," is complete in both its stages with your expulsion verdict: open the graph and extraction panel, read your critical temperature from your numbers, and press the finish button in it, or choose another sample with its chip and measure it in the same way"),true]
        :c.stage===2&&c.meissReady?[TT("قراءتا مجسك جاهزتان فوق الانتقال وأسفله: احكم على الطرد من نسبتهما في لوحة الرسم والاستخراج ثم اضغط زر الإنهاء فيها","Your two probe readings above and below the transition are ready: judge the expulsion from their ratio in the graph and extraction panel, then press the finish button in it"),true]
        :c.stage===2?[TT("المرحلة الثانية على العينة ","Stage two on sample ")+c.sampleName+TT(": سجّل قراءة مجس المجال فوق انتقالك بعشر درجات على الأقل وأخرى أسفل منه بعشر درجات على الأقل، بالحرارة المستقرة على الترمومتر وحدها"," : record a field probe reading at least ten degrees above your transition and another at least ten degrees below it, at the settled thermometer temperature only"),true]
        :c.stage1?[TT("اكتملت المرحلة الأولى للعينة ","Stage one of sample ")+c.sampleName+TT(" وفتح رسمها واستخراجها: حرارتك الحرجة من منتصف هبوط منحنى قراءاتك "," is complete, opening its graph and extraction: your critical temperature from the midpoint of the drop of your own readings curve is ")+(c.tcHat!=null?c.tcHat.toFixed(1):"")+" K"+TT(". افتح المرحلة الثانية من شريحتها وسجّل قراءتي المجس"," . Open stage two from its chip and record the two probe readings"),true]
        :[TT("الطاقة تعمل والعينة قيد القياس ","The power is on, the sample in use is ")+c.sampleName+TT(" بمقاومتها العادية المعلنة "," with a stated normal resistance of ")+"Rn = "+c.Rn.toFixed(2)+" Ω"+TT(" ومجال مغناطيسها المعلن "," and a stated magnet field of ")+"B0 = "+c.B0+" mT"+TT(": أدر مقبض الحرارة إلى درجة حرارة، وانتظر استقرار الترمومتر، واقرأ المقاومة على الأومميتر ثم سجّل النقطة، حتى ثماني نقاط على الأقل عبر الانتقال بخطوات دقيقة عبر الهبوط"," : turn the temperature knob to a temperature, wait for the thermometer to settle, read the resistance on the ohmmeter, then record the point, up to at least eight points across the transition with fine steps across the drop"),true];
      var grows=[
        phaseGate,
        [c.power?TT("الطاقة تعمل ولوحتا العدّادين حيّتان، والمقاومة العادية ومجال المغناطيس معلنان على المنصة والحرارة الحرجة هي المجهول الذي تقيسه","The power is on, both meter panels are live, and the normal resistance and magnet field are stated on the bench while the critical temperature is the unknown you measure")
          :TT("لا قياس ولا تسجيل حتى تعمل الطاقة، وصفوفك المسجلة محفوظة كما هي","No measurement and no recording until the power is on, and your recorded rows are kept as they are"),c.power],
        [TT("العينة قيد القياس ","The sample in use is ")+c.sampleName+TT(" ومقاومتها العادية المعلنة "," with a stated normal resistance of ")+"Rn = "+c.Rn.toFixed(2)+" Ω"+TT(" ومجال مغناطيسها المعلن "," and a stated magnet field of ")+"B0 = "+c.B0+" mT"+TT("، وحرارتها الحرجة لا تُعلن: هي ما يخرج من منحنى مقاومتك أنت"," , and its critical temperature is not stated: it is what comes out of your own resistance curve"),true],
        [c.stage1?TT("نقاط العينة ","Points of sample ")+c.sampleName+TT(" المسجلة: "," recorded: ")+NUM(c.rows)+TT(" عبر الانتقال كله، اكتملت المرحلة الأولى ففتح الرسم والاستخراج والمرحلة الثانية"," across the whole transition, completing stage one and opening the graph and extraction and stage two")
          :TT("نقاط العينة ","Points of sample ")+c.sampleName+TT(" المسجلة: "," recorded: ")+NUM(c.rows)+TT(" من "," of ")+NUM(c.minRows)+TT(" على الأقل عبر الانتقال. الناقص الآن: "," at least across the transition. Still missing: ")+miss.join(" · "),c.stage1],
        [c.power?TT("الحرارة المضبوطة ","The setpoint is ")+c.Tset+" K"+TT(" في نافذة المتحكم والحرارة الفعلية "," in the controller window and the actual temperature ")+c.Tact+" K"+TT(" على الترمومتر الزجاجي، وصمام المبرّد "," on the glass thermometer, and the coolant valve is ")+(c.valve?TT("مفتوح","open"):TT("مغلق","closed"))+TT("، ولوحة العدّاد تعرض "," , and the meter panel displays ")+(c.stage===1?TT("المقاومة ","the resistance ")+"R = "+(c.Rstanding!=null?c.Rstanding.toFixed(2):"")+" Ω":TT("المجال داخل العينة ","the field inside the sample ")+"B = "+c.Bstanding+" mT")+TT("، وهو ما يُسجَّل في الصف عند الاستقرار"," , which is what the row records once settled")
          :TT("الحرارة المضبوطة ","The setpoint is ")+c.Tset+" K"+TT(" والحرارة الفعلية "," and the actual temperature ")+c.Tact+" K"+TT(" على الترمومتر، ولوحتا العدّادين مظلمتان حتى تعمل الطاقة فلا مقاومة ولا مجال يُقرأ"," on the thermometer, and both meter panels are dark until the power is on, so no resistance and no field is read"),c.power&&c.settled],
        [TT("كل نقطة مسجلة تدخل الجدول والرسم والاستخراج: بوابات المنصة ترفض التسجيل والطاقة مطفأة أو الحرارة غير مستقرة قبل أن يقع، فلا صفوف مستبعدة في جدولك، ونقطة جديدة عند حرارة مسجلة تحل محل نقطة تلك الحرارة بتصميم معلن ويسمّيها الجدول. والرسم والاستخراج يسمّيان الناقص حتى تكتمل البيانات","Every recorded point enters the table, the graph and the extraction: the bench gates refuse recording while the power is off or the temperature is unsettled, before it lands, so there are no excluded rows in your table, and a new point at a recorded temperature replaces the point of that temperature by declared design, named in the table. The graph and extraction name what is missing until the data is complete"),true],
        [c.stage1?TT("استخراجك من أرقامك: حرارتك الحرجة للعينة ","Your extraction from your numbers: your critical temperature for sample ")+c.sampleName+TT(" من منتصف هبوط منحنى قراءاتك جاءت "," from the midpoint of the drop of your own readings curve is ")+(c.tcHat!=null?c.tcHat.toFixed(1):"")+" K"+TT("، وقارنها بالمقبولة في لوحة الرسم والاستخراج"," , compared with the accepted value in the graph and extraction panel")
          :TT("حرارتك الحرجة من منتصف الهبوط تظهر في لوحة الرسم والاستخراج بعد ثماني نقاط على الأقل تمتد من الهضبة العادية فوق الانتقال إلى الصفر أسفله لعينة واحدة. الناقص الآن: ","Your critical temperature from the midpoint of the drop appears in the graph and extraction panel after at least eight points spanning from the normal plateau above the transition to zero below it for one sample. Still missing: ")+miss.join(" · "),c.stage1],
        [c.meissReady?TT("قراءتا مجسك فوق الانتقال وأسفله جاهزتان، وحكم الطرد من نسبتهما في لوحة الرسم والاستخراج","Your two probe readings above and below the transition are ready, and the expulsion judgment from their ratio is in the graph and extraction panel")
          :c.stage1?TT("المرحلة الثانية: الناقص الآن ","Stage two: still missing ")+miss2.join(" · ")
          :TT("المرحلة الثانية مقفلة حتى تكتمل المرحلة الأولى لهذه العينة، فحكم مايسنر يحتاج انتقالًا قسته بنفسك أولًا","Stage two stays locked until stage one is complete for this sample, for the Meissner judgment first needs a transition you measured yourself"),c.meissReady],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى تكتمل مرحلتا عينة واحدة وحكمك على الطرد","Finishing is locked until both stages of one sample and your expulsion verdict are complete"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs56-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale56){
      var html="";
      c.perSample.forEach(function(x){
        var st=x.complete?TT("مكتملة ✓","complete ✓"):TT("نقاط ","points ")+NUM(x.rows)+" / "+NUM(c.minRows);
        html+='<div class="fs56-lrow"><span class="grow">'+TT("العينة ","Sample ")+x.name
          +(x.current?TT(" · قيد القياس الآن"," · in use now"):"")
          +'<br><span dir="ltr">Rn = '+x.Rn.toFixed(2)+" Ω · B0 = "+x.B0+" mT</span>"
          +TT(" · قراءات مجس "," · probe readings ")+NUM(x.meiss)
          +'</span><span class="fs56-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs56-lnote">'+TT("اختر عينة بشريحتها فوق المشهد، ولكل عينة صفوفها وقراءات مجسها وجدولها واستخراجها وحكمها المحفوظة، وإكمال عينة واحدة يكفي هدف التجربة. المقاومة العادية ومجال المغناطيس معلنان على المنصة، والحرارة الحرجة هي المجهول الذي تقيسه بنفسك.","Choose a sample with its chip above the scene; each sample keeps its own preserved rows, probe readings, table, extraction and verdict, and completing one sample is enough for the goal of the experiment. The normal resistance and magnet field are stated on the bench, and the critical temperature is the unknown you measure yourself.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :!c.power?TT("الطاقة مطفأة وتشغيلها","the power off, switching it on")
        :!c.settled?TT("انتظار استقرار الحرارة","waiting for the temperature to settle")
        :c.ok?TT("اكتملت العينة والإنهاء من لوحة الاستخراج","the sample complete, finishing from the extraction panel")
        :c.stage===2?TT("المرحلة الثانية: قراءتا مجس المجال","stage two: the two field probe readings")
        :TT("المرحلة الأولى: نقاط المقاومة عبر الانتقال","stage one: the resistance points across the transition");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("المقاومة العادية المعلنة: ","Stated normal resistance: ")+'<b dir="ltr">Rn = '+c.Rn.toFixed(2)+" Ω</b>"
        +TT(" · مجال المغناطيس المعلن: "," · Stated magnet field: ")+'<b dir="ltr">B0 = '+c.B0+" mT</b><br>"
        +TT("الطاقة: ","Power: ")+"<b>"+(c.power?TT("تعمل","on"):TT("مطفأة","off"))+"</b>"
        +TT(" · صمام المبرّد: "," · Coolant valve: ")+"<b>"+(c.valve?TT("مفتوح","open"):TT("مغلق","closed"))+"</b>"
        +TT(" · العينة قيد القياس: "," · Sample in use: ")+"<b>"+c.sampleName+"</b><br>"
        +TT("الحرارة المضبوطة ","Setpoint ")+"<b>"+c.Tset+" K</b>"
        +TT(" · الحرارة الفعلية "," · actual temperature ")+"<b>"+c.Tact+" K</b>"
        +(c.power?(c.stage===1?TT(" · المقاومة "," · resistance ")+'<b dir="ltr">R = '+(c.Rstanding!=null?c.Rstanding.toFixed(2):"")+" Ω</b>"
          :TT(" · المجال داخل العينة "," · field inside the sample ")+'<b dir="ltr">B = '+c.Bstanding+" mT</b>"):"")+"<br>"
        +TT("نقاط المرحلة الأولى المسجلة: ","Recorded stage one points: ")+"<b>"+NUM(c.rows)+"</b> / <b>"+NUM(c.minRows)+"</b>"
        +TT(" · قراءات المجس: "," · probe readings: ")+"<b>"+NUM(c.meiss)+"</b>"
        +TT(" · عينات مكتملة: "," · Completed samples: ")+"<b>"+NUM(c.doneSamples)+"</b> / <b>"+NUM(3)+"</b>"
        +(c.stage1?("<br>"+TT("حرارتك الحرجة: ","Your critical temperature: ")+'<b dir="ltr">'+(c.tcHat!=null?c.tcHat.toFixed(1):"")+" K</b>"):"")
        +"</p>";
    }
    if(railStale56){railSigCache56=railSig56;railGatesEl56=gates;railListEl56=list;}
    var badge=document.getElementById("fs56TblCount");
    if(badge)badge.textContent=NUM(c.rows);
  }catch(e){}
}
function openOrbi56(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs56(session){
  curSession56=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs56-shell")){refreshRail56();return;}
  panel56=null;
  document.body.classList.add("fs56");
  stage.classList.add("fs56-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs56-shell";
  var top=document.createElement("div");top.className="fs56-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs56-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs56-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs56-prog";prog.id="fs56Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs56-main";main.id="fs56Main";
  var railS=document.createElement("aside");railS.className="fs56-rail fs56-rail-stage";
  var card1=document.createElement("div");card1.className="fs56-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs56Gates";gates.className="fs56-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs56-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات الثلاث","The three samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs56Lines";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs56-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs56Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs56-centre";
  if(els.chips)centre.appendChild(els.chips);
  if(els.stageRow)centre.appendChild(els.stageRow);
  centre.appendChild(els.scene);
  if(els.duo)centre.appendChild(els.duo);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs56-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs56-rail fs56-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs56-tool";bT.id="fs56BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs56-badge";badge.id="fs56TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel56=panel56==="table"?null:"table";applyPanel56();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs56-tool";bG.id="fs56BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel56=panel56==="graph"?null:"graph";applyPanel56();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs56-orbi";orbi.id="fs56OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs56-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi56;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs56-dock";dock.id="fs56Dock";
  var dhead=document.createElement("div");dhead.className="fs56-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs56DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs56-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel56=null;applyPanel56();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs56-dock-body";dbody.id="fs56DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel56=null;applyPanel56();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs56-scrim";scrim.id="fs56Scrim";
  scrim.onclick=function(){panel56=null;applyPanel56();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel56();
  refreshRail56();
  if(railObs56){try{railObs56.disconnect();}catch(e){}railObs56=null;}
  if(window.MutationObserver){
    railObs56=new MutationObserver(function(){
      if(railRaf56)return;railRaf56=true;
      requestAnimationFrame(function(){railRaf56=false;refreshRail56();});
    });
    if(els.state)railObs56.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs56.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs56.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs56.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown56(){
  document.body.classList.remove("fs56");
  panel56=null;curSession56=null;railSigCache56=null;railGatesEl56=null;railListEl56=null;
  if(railObs56){try{railObs56.disconnect();}catch(e){}railObs56=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel56){panel56=null;applyPanel56();}
});
if(window.MutationObserver){
  var shellObs56=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs56"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#scScene")&&!st.querySelector(".fs56-shell")&&curSession56)applyFs56(curSession56);
    }catch(e){}
  });
  var stageRootFs56=document.getElementById("expStage");
  if(stageRootFs56)shellObs56.observe(stageRootFs56,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs56=applyWorkspace;
    applyWorkspace=function(session){
      if(is56Session(session)){try{applyFs56(session);return;}catch(e){}}
      return prevWs56.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep56=showExpStep;
    showExpStep=function(step){var r=prevStep56.apply(this,arguments);try{if(step!=="lab")teardown56();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr56=showScreen;
    showScreen=function(id){var r=prevScr56.apply(this,arguments);try{if(id!=="scr-exp")teardown56();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns56=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns56.apply(this,arguments);try{teardown56();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs56=openExp;
    openExp=function(n){var r=prevOpenFs56.apply(this,arguments);try{if(+n!==56)teardown56();}catch(e){}return r;};
  }
}catch(e){}
})();
