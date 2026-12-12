
"use strict";
/* =====================================================================
   Exp 58 ONLY (Lab System V2, forty-fifth conversion and the
   eleventh of the modern physics specialty): the fullscreen
   workspace, mirroring the shipped shells of the converted
   benches. Additive and confined to experiment 58: it wraps the
   desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/suspensions
   rail, the bench's suspension and stage chips, scene, stated
   data card and stage controls centred in the bench's own order
   with the hint under them, a tools rail (table and
   graph/extraction panel buttons, instructions, a compact Orbi
   entry), and the bench's own data blocks re-homed as a panel:
   a dock beside the bench on desktop, a bottom sheet on mobile,
   holding the bench's readings table pane and its graph and
   extraction pane in their shipped order, the table and graph
   buttons opening the same dock on their own pane. The bench
   engine (the exp58 module: the DLS diffusion model, the
   record gates, the extraction and scoring) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same records,
   graph, extraction and score through the same paint path. The
   rail lists the three suspensions, showing only what the
   bench itself states openly and what the learner's own work
   shows (the suspension letter, whether it is in use now, and
   its recorded spot and step counts); a suspension's particle
   size is never shown before the learner's own extraction
   reveals it. Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes the
   body class that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel58=null,curSession58=null,railObs58=null,railRaf58=false,railSigCache58=null,railGatesEl58=null,railListEl58=null;
function L58(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L58(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is58Session(s){return !!(s&&s.exp&&s.exp.n===58&&s.bench&&Array.isArray(s.bench.samples));}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  var smpChip=st.querySelector("[data-sample]");
  return {stage:st,scene:st.querySelector("#npScene"),state:st.querySelector("#npState"),
    chips:smpChip?smpChip.parentElement:null,
    data:st.querySelector("#npData"),
    ctl1:st.querySelector("#npCtl1"),ctl2:st.querySelector("#npCtl2"),
    tblBtn:st.querySelector("#npTblBtn"),
    tbl:st.querySelector("#npTblPanel"),dataBelow:st.querySelector("#npDataBelow"),
    hint:st.querySelector("#npHint"),
    instr:st.querySelector("#labInstrBtn")};
}
function calcOf58(b){
  try{
    if(window.ORB_LAB_58&&typeof window.ORB_LAB_58.calc==="function")return window.ORB_LAB_58.calc(b);
  }catch(e){}
  return null;
}
function applyPanel58(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel58==="table"?"":"none";
  if(els.dataBelow)els.dataBelow.style.display=panel58==="graph"?"":"none";
  var dock=document.getElementById("fs58Dock"),main=document.getElementById("fs58Main"),
      scrim=document.getElementById("fs58Scrim"),bT=document.getElementById("fs58BtnTable"),
      bG=document.getElementById("fs58BtnGraph"),title=document.getElementById("fs58DockTitle");
  if(dock)dock.classList.toggle("open",!!panel58);
  if(main)main.classList.toggle("dock-open",!!panel58);
  if(scrim)scrim.classList.toggle("open",!!panel58);
  if(bT){bT.classList.toggle("on",panel58==="table");bT.setAttribute("aria-pressed",panel58==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel58==="graph");bG.setAttribute("aria-pressed",panel58==="graph"?"true":"false");}
  if(title)title.textContent=panel58==="table"?TT("جدول القراءات","Readings table"):panel58==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail58(){
  var s=curSession58;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    var c=calcOf58(b);if(!c)return;
    var prog=document.getElementById("fs58Prog");
    if(prog)prog.textContent=c.suspensionName+TT(": بقع ",": spots ")+NUM(c.spots)+"/"+NUM(2)
      +TT(" · خطوات "," · steps ")+NUM(c.steps)+"/"+NUM(5)
      +(c.ok?TT(" · اكتمل"," · complete"):"");
    var railSig58=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.power?1:0)
      +"|"+c.stage+"|"+c.target+"|"+c.marker+"|"+c.cx+"|"+c.cy+"|"+c.Tc+"|"+c.spots
      +"|"+(c.recL==null?"":c.recL)+"|"+(c.recR==null?"":c.recR)
      +"|"+c.steps+"|"+c.step+"|"+(c.settled?1:0)+"|"+c.stepT+"|"+(c.done2?1:0)
      +"|"+c.doneSamples
      +"|"+c.perSample.map(function(x){return x.spots+"/"+x.steps+"/"+(x.complete?1:0);}).join(",");
    var gates=document.getElementById("fs58Gates");
    var list=document.getElementById("fs58Lines");
    var stand=document.getElementById("fs58Stand");
    var railStale58=railSig58!==railSigCache58||gates!==railGatesEl58||list!==railListEl58;
    var miss=[];
    if(!c.stage1)miss.push(TT("موضعا بقعتي الرتبة الأولى مسجلين: ","both first order spot positions recorded: ")+NUM(c.spots)+TT(" من "," of ")+NUM(2));
    var miss2=[];
    if(c.steps<5)miss2.push(TT("خطوات براونية مسجلة: ","recorded Brownian steps: ")+NUM(c.steps)+TT(" من "," of ")+NUM(5));
    if(gates&&railStale58){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :!c.power?[TT("الطاقة مطفأة والبقع والجسيم مظلمة ولا تسجيل: اضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد لتشغيلها، فمن غير طاقة لا بقع حيود تُقاس ولا إضاءة مجهر تُرى","The power is off, the spots and the particle are dark and there is no recording: tap the power rocker on the control deck at the foot of the scene to switch it on, for with no power there are no diffraction spots to measure and no microscope lamp to see by"),false]
        :c.ok?[TT("اكتمل المعلّق ","Suspension ")+c.suspensionName+TT(" بمرحلتيه: افتح لوحة الرسم والاستخراج واقرأ تباعدك ونصف قطرك من أرقامك واضغط زر الإنهاء فيها، أو اختر معلّقًا آخر بشريحته وقسه بالطريقة نفسها"," is complete in both its stages: open the graph and extraction panel, read your spacing and your radius from your numbers, and press the finish button in it, or choose another suspension with its chip and measure it in the same way"),true]
        :c.stage===2&&c.settled?[TT("استقر الجسيم بعد الخطوة ","The particle has settled after step ")+NUM(c.step)+TT(" من المرحلة الثانية على المعلّق "," of stage two on suspension ")+c.suspensionName+TT(": اسحب الشعيرة حتى يطابق مركزها مركزه واضبطها بوسادات الخطوة ±0.1 µm أو بالأسهم، ثم اضغط زر تسجيل موضع الجسيم"," : drag the crosshair until its centre matches its centre, refine it with the step pads or the arrows, then press Record the particle position"),true]
        :c.stage===2?[TT("المرحلة الثانية على المعلّق ","Stage two on suspension ")+c.suspensionName+TT(": الخطوة "," : step ")+NUM(c.step)+TT(" من 5 عند حرارة حمّام "," of 5 at a bath temperature of ")+c.Tc+" °C"+TT(" ولزوجة معلنة "," and a stated viscosity of ")+c.eta.toFixed(2)+" mPa·s"+TT(": شغّل ساعة الإيقاف حتى فترتها المعلنة ثم أوقفها فيستقر الجسيم"," : run the stopwatch to its stated interval and stop it, and the particle settles"),true]
        :c.stage1?[TT("اكتملت المرحلة الأولى للمعلّق ","Stage one of suspension ")+c.suspensionName+TT(" وفتح استخراجها: تباعد جسيماتك من امتداد بقعتيك "," is complete, opening its extraction: your particle spacing from the span of your two spots is ")+(c.dHat!=null?c.dHat.toFixed(0):"")+" nm"+TT(". افتح المرحلة الثانية من شريحتها وتتبع رقص جسيم واحد براونيًا"," . Open stage two from its chip and follow the Brownian dance of one particle"),true]
        :[TT("الطاقة تعمل والمعلّق قيد القياس ","The power is on, the suspension in use is ")+c.suspensionName+TT(" وطول موجة الليزر معلن "," with a stated laser wavelength of ")+"532 nm"+TT(" وبعد الشاشة معلن "," and a stated screen distance of ")+"0.50 m"+TT(": اختر الهدف واسحب علامة القياس حتى يقف خطها على مركز بقعته واضبطها بوسادتي الخطوة ±0.5 cm أو بالسهمين ثم سجّل موضعه، للبقعتين معًا"," : choose the target, drag the measuring marker until its line stands on the centre of its spot, refine it with the step pads or the arrows, then record its position, for both spots"),true];
      var grows=[
        phaseGate,
        [c.power?TT("الطاقة تعمل والليزر والمجهر حيّان، وطول الموجة وبعد الشاشة وحرارة الحمّام ولزوجتها وفترات الخطوات معلنة على المنصة وحجم الجسيمات هو المجهول الذي تقيسه","The power is on, the laser and the microscope are live, and the wavelength, the screen distance, the bath temperature and its viscosity and the step intervals are stated on the bench while the particle size is the unknown you measure")
          :TT("لا قياس ولا تسجيل حتى تعمل الطاقة، وقراءاتك المسجلة محفوظة كما هي","No measurement and no recording until the power is on, and your recorded readings are kept as they are"),c.power],
        [TT("المعلّق قيد القياس ","The suspension in use is ")+c.suspensionName+TT(" وطول موجة ليزرها المعلن "," with a stated laser wavelength of ")+"532 nm"+TT(" وبعد شاشتها المعلن "," , a stated screen distance of ")+"0.50 m"+TT(" وحرارة حمّامها "," and a bath temperature of ")+c.Tc+" °C"+TT(" بلزوجة معلنة "," at a stated viscosity of ")+c.eta.toFixed(2)+" mPa·s"+TT("، وحجم جسيماتها لا يُعلن: هو ما يخرج من موضعي بقعتيك وخطواتك أنت"," , and its particle size is not stated: it is what comes out of your own two spot positions and steps"),true],
        [c.stage1?TT("بقع المعلّق ","Spots of suspension ")+c.suspensionName+TT(" المسجلة: موضعان بامتداد "," recorded: two positions with a span of ")+(c.span!=null?c.span.toFixed(1):"")+" cm"+TT("، اكتملت المرحلة الأولى ففتح الاستخراج والمرحلة الثانية",", completing stage one and opening the extraction and stage two")
          :TT("بقع المعلّق ","Spots of suspension ")+c.suspensionName+TT(" المسجلة: "," recorded: ")+NUM(c.spots)+TT(" من 2. الناقص الآن: "," of 2. Still missing: ")+miss.join(" · "),c.stage1],
        [c.power?(c.stage===1
            ?TT("العلامة الواقفة ","The standing marker is ")+c.marker.toFixed(1)+" cm"+TT(" في نافذة لوحة التحكم، والهدف المختار هو "," in the control deck window, and the chosen target is ")+(c.target==="L"?TT("الأيسر، الرتبة −1","the left one, order −1"):TT("الأيمن، الرتبة +1","the right one, order +1"))+TT("، وهو الموضع الذي يُسجَّل في الجدول"," , which is the position the table records")
            :TT("الشعيرة الواقفة ","The standing crosshair is ")+"x "+c.cx.toFixed(1)+" · y "+c.cy.toFixed(1)+" µm"+TT(" في نافذة القراءة داخل المشهد، والجسيم "," in the readout window inside the scene, and the particle is ")+(c.done2?TT("أكمل خطواته الخمس","has completed its five steps"):c.settled?TT("مستقر بعد خطوته بزمن مقاس ","settled after its step with a measured time of ")+c.stepT.toFixed(1)+" s":TT("لم يستقر بعد في هذه الخطوة","has not settled yet in this step"))+TT("، وهي الإحداثيات التي تُسجَّل في الجدول"," , which are the coordinates the table records"))
          :TT("البقع والجسيم مظلمة حتى تعمل الطاقة فلا موضع ولا إحداثيات تُقرأ","The spots and the particle are dark until the power is on, so no position and no coordinates are read"),c.power],
        [TT("كل موضع وخطوة مسجلة تدخل الجدول والرسم والاستخراج: بوابات المنصة ترفض التسجيل والطاقة مطفأة أو العلامة على الجانب الخاطئ من المركز أو الجسيم لم يستقر، قبل أن يقع، فلا صفوف مستبعدة في جدولك، وحذف آخر خطوة من الجدول هو طريق إعادة قياسها. والرسم والاستخراج يسمّيان الناقص حتى تكتمل البيانات","Every recorded position and step enters the table, the graph and the extraction: the bench gates refuse recording while the power is off, or the marker is on the wrong side of the centre, or the particle has not settled, before it lands, so there are no excluded rows in your table, and deleting the last step from the table is the way to remeasure it. The graph and extraction name what is missing until the data is complete"),true],
        [c.stage1?TT("استخراجك من أرقامك: تباعد جسيماتك للمعلّق ","Your extraction from your numbers: your particle spacing for suspension ")+c.suspensionName+TT(" من امتداد بقعتيك جاء "," from the span of your two spots is ")+(c.dHat!=null?c.dHat.toFixed(0):"")+" nm"+TT("، وقارنه بالمقبول في لوحة الرسم والاستخراج"," , compared with the accepted value in the graph and extraction panel")
          :TT("تباعد جسيماتك من الامتداد يظهر في لوحة الرسم والاستخراج بعد تسجيل موضعي البقعتين لمعلّق واحد. الناقص الآن: ","Your particle spacing from the span appears in the graph and extraction panel after both spot positions are recorded for one suspension. Still missing: ")+miss.join(" · "),c.stage1],
        [c.ok?TT("نصف قطرك البراوني وفحص الاتساق بين المسطرتين في لوحة الرسم والاستخراج","Your Brownian radius and the consistency check between the two rulers are in the graph and extraction panel")
          :c.stage1?TT("المرحلة الثانية: الناقص الآن ","Stage two: still missing ")+miss2.join(" · ")
          :TT("المرحلة الثانية مقفلة حتى تكتمل المرحلة الأولى لهذا المعلّق، فالمسطرتان تقيسان المعلّق نفسه","Stage two stays locked until stage one is complete for this suspension, for the two rulers measure the same suspension"),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى تكتمل مرحلتا معلّق واحد","Finishing is locked until both stages of one suspension are complete"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs58-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale58){
      var html="";
      c.perSample.forEach(function(x){
        var st=x.complete?TT("مكتمل ✓","complete ✓"):TT("بقع ","spots ")+NUM(x.spots)+" / "+NUM(2);
        html+='<div class="fs58-lrow"><span class="grow">'+TT("المعلّق ","Suspension ")+x.name
          +(x.current?TT(" · قيد القياس الآن"," · in use now"):"")
          +TT(" · خطوات "," · steps ")+NUM(x.steps)+" / "+NUM(5)
          +'</span><span class="fs58-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs58-lnote">'+TT("اختر معلّقًا بشريحته فوق المشهد، ولكل معلّق مواضعه وخطواته وجدوله واستخراجه المحفوظة، وإكمال معلّق واحد يكفي هدف التجربة. طول الموجة وبعد الشاشة وحرارة الحمّام ولزوجتها معلنة على المنصة، وحجم الجسيمات هو المجهول الذي تقيسه بنفسك.","Choose a suspension with its chip above the scene; each suspension keeps its own preserved positions, steps, table and extraction, and completing one suspension is enough for the goal of the experiment. The wavelength, the screen distance, the bath temperature and its viscosity are stated on the bench, and the particle size is the unknown you measure yourself.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :!c.power?TT("الطاقة مطفأة وتشغيلها","the power off, switching it on")
        :c.ok?TT("اكتمل المعلّق والإنهاء من لوحة الاستخراج","the suspension complete, finishing from the extraction panel")
        :c.stage===2?TT("المرحلة الثانية: خطوات الرقص البراوني","stage two: the Brownian dance steps")
        :TT("المرحلة الأولى: موضعا بقعتي الحيود","stage one: the two diffraction spot positions");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("طول موجة الليزر المعلن: ","Stated laser wavelength: ")+'<b dir="ltr">532 nm</b>'
        +TT(" · بعد الشاشة المعلن: "," · Stated screen distance: ")+'<b dir="ltr">0.50 m</b><br>'
        +TT("الطاقة: ","Power: ")+"<b>"+(c.power?TT("تعمل","on"):TT("مطفأة","off"))+"</b>"
        +TT(" · المعلّق قيد القياس: "," · Suspension in use: ")+"<b>"+c.suspensionName+"</b><br>"
        +(c.stage===1?TT("العلامة الواقفة ","Standing marker ")+"<b>"+c.marker.toFixed(1)+" cm</b>"
          :TT("الشعيرة الواقفة ","Standing crosshair ")+"<b>x "+c.cx.toFixed(1)+" · y "+c.cy.toFixed(1)+" µm</b>"
            +TT(" · حرارة الحمّام "," · bath ")+"<b>"+c.Tc+" °C</b>"
            +TT(" · اللزوجة المعلنة "," · stated viscosity ")+"<b>"+c.eta.toFixed(2)+" mPa·s</b>")+"<br>"
        +TT("بقع مسجلة: ","Recorded spots: ")+"<b>"+NUM(c.spots)+"</b> / <b>"+NUM(2)+"</b>"
        +TT(" · خطوات مسجلة: "," · Recorded steps: ")+"<b>"+NUM(c.steps)+"</b> / <b>"+NUM(5)+"</b>"
        +TT(" · معلّقات مكتملة: "," · Completed suspensions: ")+"<b>"+NUM(c.doneSamples)+"</b> / <b>"+NUM(3)+"</b>"
        +(c.stage1?("<br>"+TT("تباعد جسيماتك: ","Your particle spacing: ")+'<b dir="ltr">'+(c.dHat!=null?c.dHat.toFixed(0):"")+" nm</b>"):"")
        +(c.ok?("<br>"+TT("نصف قطرك البراوني: ","Your Brownian radius: ")+'<b dir="ltr">'+(c.rHat!=null?c.rHat.toFixed(0):"")+" nm</b>"):"")
        +"</p>";
    }
    if(railStale58){railSigCache58=railSig58;railGatesEl58=gates;railListEl58=list;}
    var badge=document.getElementById("fs58TblCount");
    if(badge)badge.textContent=NUM(c.spots+c.steps);
  }catch(e){}
}
function openOrbi58(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs58(session){
  curSession58=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs58-shell")){refreshRail58();return;}
  panel58=null;
  document.body.classList.add("fs58");
  stage.classList.add("fs58-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs58-shell";
  var top=document.createElement("div");top.className="fs58-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs58-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs58-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs58-prog";prog.id="fs58Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs58-main";main.id="fs58Main";
  var railS=document.createElement("aside");railS.className="fs58-rail fs58-rail-stage";
  var card1=document.createElement("div");card1.className="fs58-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs58Gates";gates.className="fs58-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs58-card";
  var h2=document.createElement("h3");h2.textContent=TT("المعلّقات الثلاثة","The three suspensions");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs58Lines";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs58-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs58Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs58-centre";
  if(els.chips)centre.appendChild(els.chips);
  centre.appendChild(els.scene);
  if(els.data)centre.appendChild(els.data);
  if(els.ctl1)centre.appendChild(els.ctl1);
  if(els.ctl2)centre.appendChild(els.ctl2);
  var tblRow=els.tblBtn?els.tblBtn.parentElement:null;
  if(tblRow&&tblRow!==stage){tblRow.classList.add("fs58-tblrow");centre.appendChild(tblRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs58-rail fs58-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs58-tool";bT.id="fs58BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs58-badge";badge.id="fs58TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel58=panel58==="table"?null:"table";applyPanel58();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs58-tool";bG.id="fs58BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel58=panel58==="graph"?null:"graph";applyPanel58();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs58-orbi";orbi.id="fs58OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs58-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi58;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs58-dock";dock.id="fs58Dock";
  var dhead=document.createElement("div");dhead.className="fs58-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs58DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs58-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel58=null;applyPanel58();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs58-dock-body";dbody.id="fs58DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.dataBelow)dbody.appendChild(els.dataBelow);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>58){panel58=null;applyPanel58();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs58-scrim";scrim.id="fs58Scrim";
  scrim.onclick=function(){panel58=null;applyPanel58();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel58();
  refreshRail58();
  if(railObs58){try{railObs58.disconnect();}catch(e){}railObs58=null;}
  if(window.MutationObserver){
    railObs58=new MutationObserver(function(){
      if(railRaf58)return;railRaf58=true;
      requestAnimationFrame(function(){railRaf58=false;refreshRail58();});
    });
    if(els.state)railObs58.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs58.observe(els.tbl,{childList:true,subtree:true});
    if(els.dataBelow)railObs58.observe(els.dataBelow,{childList:true,subtree:true});
    if(els.scene)railObs58.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown58(){
  document.body.classList.remove("fs58");
  panel58=null;curSession58=null;railSigCache58=null;railGatesEl58=null;railListEl58=null;
  if(railObs58){try{railObs58.disconnect();}catch(e){}railObs58=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel58){panel58=null;applyPanel58();}
});
if(window.MutationObserver){
  var shellObs58=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs58"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#npScene")&&!st.querySelector(".fs58-shell")&&curSession58)applyFs58(curSession58);
    }catch(e){}
  });
  var stageRootFs58=document.getElementById("expStage");
  if(stageRootFs58)shellObs58.observe(stageRootFs58,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs58=applyWorkspace;
    applyWorkspace=function(session){
      if(is58Session(session)){try{applyFs58(session);return;}catch(e){}}
      return prevWs58.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep58=showExpStep;
    showExpStep=function(step){var r=prevStep58.apply(this,arguments);try{if(step!=="lab")teardown58();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr58=showScreen;
    showScreen=function(id){var r=prevScr58.apply(this,arguments);try{if(id!=="scr-exp")teardown58();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns58=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns58.apply(this,arguments);try{teardown58();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs58=openExp;
    openExp=function(n){var r=prevOpenFs58.apply(this,arguments);try{if(+n!==58)teardown58();}catch(e){}return r;};
  }
}catch(e){}
})();
