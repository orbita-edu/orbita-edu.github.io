
"use strict";
/* =====================================================================
   Exp 55 ONLY (Lab System V2, forty-second conversion and the
   eighth of the modern physics specialty): the fullscreen
   workspace, mirroring the shipped shells of the converted
   benches. Additive and confined to experiment 55: it wraps the
   desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/sources
   rail, the bench's source chips, scene, analyzer and data
   panels and record button centred in the bench's own order
   with the hint under them, a tools rail (table and
   graph/extraction panel buttons, instructions, a compact Orbi
   entry), and the bench's own data blocks re-homed as a panel:
   a dock beside the bench on desktop, a bottom sheet on
   mobile, holding the bench's readings table pane and its
   graph and extraction pane in their shipped order, the table
   and graph buttons opening the same dock on their own pane.
   The bench engine (LAB_CM, the Compton model, the record
   gate, the extraction and scoring) is not touched: every node
   the builder creates is only re-parented, never rebuilt, and
   every reading still lands in the same rows, graph,
   extraction and score through the same paint path. The rail
   lists the three X-ray sources, showing only what the bench
   itself states openly and what the learner's own work shows
   (the source letter, its stated wavelength, whether it is in
   use now, and its recorded row count and span). Every other
   experiment keeps the existing workspace exactly as it is, and
   leaving the lab removes the body class that scopes every
   style above, with no residue.
   ===================================================================== */
(function(){
var panel55=null,curSession55=null,railObs55=null,railRaf55=false,railSigCache55=null,railGatesEl55=null,railListEl55=null;
function L55(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L55(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is55Session(s){return !!(s&&s.exp&&s.exp.n===55&&s.bench&&Array.isArray(s.bench.samples));}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  var srcChip=st.querySelector("[data-source]"),panel=st.querySelector("#cmPanel");
  return {stage:st,scene:st.querySelector("#cmScene"),state:st.querySelector("#cmState"),
    chips:srcChip?srcChip.parentElement:null,
    duo:panel?panel.parentElement:null,
    tbl:st.querySelector("#cmTblPanel"),data:st.querySelector("#cmDataBelow"),
    hint:st.querySelector("#cmHint"),rec:st.querySelector("#cmRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function calcOf55(b){
  try{
    if(window.ORB_LAB_55&&typeof window.ORB_LAB_55.calc==="function")return window.ORB_LAB_55.calc(b);
  }catch(e){}
  return null;
}
function applyPanel55(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel55==="table"?"":"none";
  if(els.data)els.data.style.display=panel55==="graph"?"":"none";
  var dock=document.getElementById("fs55Dock"),main=document.getElementById("fs55Main"),
      scrim=document.getElementById("fs55Scrim"),bT=document.getElementById("fs55BtnTable"),
      bG=document.getElementById("fs55BtnGraph"),title=document.getElementById("fs55DockTitle");
  if(dock)dock.classList.toggle("open",!!panel55);
  if(main)main.classList.toggle("dock-open",!!panel55);
  if(scrim)scrim.classList.toggle("open",!!panel55);
  if(bT){bT.classList.toggle("on",panel55==="table");bT.setAttribute("aria-pressed",panel55==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel55==="graph");bG.setAttribute("aria-pressed",panel55==="graph"?"true":"false");}
  if(title)title.textContent=panel55==="table"?TT("جدول القراءات","Readings table"):panel55==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail55(){
  var s=curSession55;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    var c=calcOf55(b);if(!c)return;
    var prog=document.getElementById("fs55Prog");
    if(prog)prog.textContent=TT("زوايا ","Angles ")+NUM(c.distinct)+" / "+NUM(c.minRows)+" · "+c.sampleName+(c.ok?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig55=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.power?1:0)
      +"|"+c.ang+"|"+c.rows+"|"+c.span.toFixed(4)
      +"|"+(c.ok?1:0)+"|"+c.doneSamples
      +"|"+c.perSample.map(function(x){return x.rows+"/"+x.span.toFixed(4);}).join(",");
    var gates=document.getElementById("fs55Gates");
    var list=document.getElementById("fs55Lines");
    var stand=document.getElementById("fs55Stand");
    var railStale55=railSig55!==railSigCache55||gates!==railGatesEl55||list!==railListEl55;
    var miss=[];
    if(c.distinct<c.minRows)miss.push(TT("زوايا مختلفة مسجلة: ","distinct recorded angles: ")+NUM(c.distinct)+TT(" من "," of ")+NUM(c.minRows));
    if(c.span<c.minSpan)miss.push(TT("امتداد (1 ناقص cos θ) لا يقل عن ","a span of (1 minus cos θ) of at least ")+NUM(c.minSpan)+TT(" (عندك الآن "," (you currently have ")+NUM(c.span.toFixed(2))+")");
    if(gates&&railStale55){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :!c.power?[TT("الطاقة مطفأة ونافذة القراءة ولوحة المحلل مظلمتان ولا تسجيل: اضغط جسم مصدر الأشعة السينية في المشهد لتشغيلها، فمن غير طاقة لا قمة تشتت تُقاس","The power is off, the readout window and the analyzer panel are dark and there is no recording: tap the body of the X-ray source in the scene to switch it on, for with no power there is no scattered peak to measure"),false]
        :c.ok?[TT("استخراج المصدر ","The extraction of source ")+c.sampleName+TT(" مكتمل من صفوفه: افتح لوحة الرسم والاستخراج واقرأ ميل خطك المار بنقطة الأصل من أرقامك واضغط زر الإنهاء فيها، أو اختر مصدرًا آخر بشريحته وقسه بالطريقة نفسها"," is complete from its rows: open the graph and extraction panel, read the slope of your through origin line from your numbers, and press the finish button in it, or choose another source with its chip and measure it in the same way"),true]
        :[TT("الطاقة تعمل والمصدر قيد القياس ","The power is on, the source in use is ")+c.sampleName+TT(" بطوله الموجي المعلن "," with a stated wavelength of ")+"λ0 = "+c.lam0.toFixed(3)+" nm"+TT(" وتباعد محلل معلن "," and a stated analyzer spacing of ")+"d = 0.201 nm"+TT(": اسحب ذراع الكاشف بيدك إلى زاوية تشتت، واضبطها بوسادتي الخطوة، واقرأ زاوية براج على لوحة المحلل، ثم سجّل الزاوية، حتى خمس زوايا مختلفة على الأقل تمتد في (1 ناقص cos θ) بمقدار 1.2 على الأقل"," : drag the detector arm by hand to a scattering angle, refine it with the step pads, read the Bragg angle on the analyzer panel, then record the angle, up to at least five different angles spanning at least 1.2 in (1 minus cos θ)"),true];
      var grows=[
        phaseGate,
        [c.power?TT("الطاقة تعمل ونافذة القراءة ولوحة المحلل حيّتان، وطول موجة المصدر وتباعد المحلل معلنان على المنصة","The power is on, the readout window and the analyzer panel are live, and the source wavelength and the analyzer spacing are stated on the bench")
          :TT("لا قمة ولا تسجيل حتى تعمل الطاقة، وصفوفك المسجلة محفوظة كما هي","No peak and no recording until the power is on, and your recorded rows are kept as they are"),c.power],
        [TT("المصدر قيد القياس ","The source in use is ")+c.sampleName+TT(" وطوله الموجي المعلن "," with a stated wavelength of ")+"λ0 = "+c.lam0.toFixed(3)+" nm"+TT("، وتباعد بلورة المحلل المعلن "," , and the stated analyzer crystal spacing is ")+"d = 0.201 nm"+TT("، والانزياح عند أي زاوية لا يعتمد على المصدر بل على الزاوية وحدها"," , and the shift at any angle depends on the angle alone and not on the source"),true],
        [c.ok?TT("صفوف المصدر ","Rows of source ")+c.sampleName+TT(" المسجلة: "," recorded: ")+NUM(c.rows)+TT(" وامتداد (1 ناقص cos θ) فيها "," with a span of (1 minus cos θ) of ")+NUM(c.span.toFixed(2))+TT("، اكتملت ففتح الرسم والاستخراج"," , complete, opening the graph and extraction")
          :TT("صفوف المصدر ","Rows of source ")+c.sampleName+TT(" المسجلة: "," recorded: ")+NUM(c.rows)+TT(" بزوايا مختلفة "," at ")+NUM(c.distinct)+TT(" من "," distinct angles of ")+NUM(c.minRows)+TT(" على الأقل وامتداد (1 ناقص cos θ) فيها "," at least, with a span of (1 minus cos θ) of ")+NUM(c.span.toFixed(2))+TT(" من "," of ")+NUM(c.minSpan)+TT(" على الأقل، فاسحب الذراع إلى زوايا متباعدة مثل 30 و150 درجة وسجّل عند كل زاوية"," at least, so drag the arm to well separated angles such as 30 and 150 degrees and record at each angle"),c.ok],
        [c.power?TT("زاوية الذراع الواقفة ","The standing arm angle is ")+c.ang.toFixed(1)+"°"+TT(" في نافذة القراءة، ولوحة المحلل تعرض زاوية براج "," in the readout window, and the analyzer panel displays the Bragg angle ")+"θB = "+c.thetaB.toFixed(3)+"°"+TT(" والطول الموجي المشتت "," and the scattered wavelength ")+"λ' = "+c.lamPrime.toFixed(4)+" nm"+TT(" المحسوب منها، وهو ما يُسجَّل في الصف"," computed from it, which is what the row records")
          :TT("زاوية الذراع الواقفة ","The standing arm angle is ")+c.ang.toFixed(1)+"°"+TT("، ولوحة المحلل مظلمة حتى تعمل الطاقة فلا زاوية براج تُقرأ"," , and the analyzer panel is dark until the power is on, so no Bragg angle is read"),c.power],
        [TT("كل صف مسجل يدخل الجدول والرسم والاستخراج: بوابة المنصة ترفض التسجيل والطاقة مطفأة قبل أن يقع، فلا صفوف مستبعدة في جدولك، وصف جديد عند زاوية مسجلة يحل محل صف تلك الزاوية بتصميم معلن ويسمّيه الجدول. والرسم والاستخراج يسمّيان الناقص حتى تكتمل البيانات","Every recorded row enters the table, the graph and the extraction: the bench gate refuses recording while the power is off, before it lands, so there are no excluded rows in your table, and a new row at a recorded angle replaces the row of that angle by declared design, named in the table. The graph and extraction name what is missing until the data is complete"),true],
        [c.ok?TT("استخراجك من أرقامك: ميل خط المصدر ","Your extraction from your numbers: the slope of the line of source ")+c.sampleName+TT(" جاء "," is ")+(c.slope!=null?c.slope.toFixed(3):"")+" pm"+TT(" مقابل المقبول 2.426 pm"," against the accepted 2.426 pm")
          :TT("ميل الخط المار بنقطة الأصل يظهر في لوحة الرسم والاستخراج بعد خمس زوايا مختلفة على الأقل تمتد في (1 ناقص cos θ) بمقدار 1.2 على الأقل لمصدر واحد. الناقص الآن: ","The slope of the through origin line appears in the graph and extraction panel after at least five different angles spanning at least 1.2 in (1 minus cos θ) for one source. Still missing: ")+miss.join(" · "),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى تكتمل زوايا مصدر واحد وامتدادها","Finishing is locked until the angles of one source and their span are complete"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs55-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale55){
      var html="";
      c.perSample.forEach(function(x){
        var st=x.complete?TT("مكتمل ✓","complete ✓"):TT("صفوف ","rows ")+NUM(x.rows)+" / "+NUM(c.minRows);
        html+='<div class="fs55-lrow"><span class="grow">'+TT("المصدر ","Source ")+x.name
          +(x.current?TT(" · قيد القياس الآن"," · in use now"):"")
          +'<br><span dir="ltr">λ0 = '+x.lam0.toFixed(3)+" nm</span>"
          +TT(" · امتداد (1 ناقص cos θ) "," · span of (1 minus cos θ) ")+NUM(x.span.toFixed(2))
          +'</span><span class="fs55-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs55-lnote">'+TT("اختر مصدرًا بشريحته فوق المشهد، ولكل مصدر صفوفه وجدوله واستخراجه المحفوظة، وإكمال مصدر واحد يكفي هدف التجربة. أطوال موجات المصادر معلنة على المنصة، وزاوية التشتت وزاوية براج تقرؤهما أنت.","Choose a source with its chip above the scene; each source keeps its own preserved rows, table and extraction, and completing one source is enough for the goal of the experiment. The source wavelengths are stated on the bench, and the scattering angle and the Bragg angle are what you read.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :!c.power?TT("الطاقة مطفأة وتشغيلها","the power off, switching it on")
        :c.ok?TT("الاستخراج مكتمل والإنهاء من لوحته","the extraction complete, finishing from its panel")
        :TT("سحب الذراع إلى الزوايا وتسجيل الصفوف","dragging the arm to the angles and recording the rows");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("طول موجة المصدر المعلن: ","Stated source wavelength: ")+'<b dir="ltr">λ0 = '+c.lam0.toFixed(3)+" nm</b>"
        +TT(" · تباعد المحلل المعلن: "," · Stated analyzer spacing: ")+'<b dir="ltr">d = 0.201 nm</b><br>'
        +TT("الطاقة: ","Power: ")+"<b>"+(c.power?TT("تعمل","on"):TT("مطفأة","off"))+"</b>"
        +TT(" · المصدر قيد القياس: "," · Source in use: ")+"<b>"+c.sampleName+"</b><br>"
        +TT("زاوية الذراع الواقفة ","Standing arm angle ")+"<b>"+c.ang.toFixed(1)+"°</b>"
        +(c.power?TT(" · زاوية براج "," · Bragg angle ")+'<b dir="ltr">θB = '+c.thetaB.toFixed(3)+"°</b>"
          +TT(" · الطول الموجي المشتت "," · scattered wavelength ")+'<b dir="ltr">λ\' = '+c.lamPrime.toFixed(4)+" nm</b>":"")+"<br>"
        +TT("صفوف المصدر المسجلة: ","Recorded rows of the source: ")+"<b>"+NUM(c.rows)+"</b>"
        +TT(" بزوايا مختلفة "," at ")+"<b>"+NUM(c.distinct)+"</b> / <b>"+NUM(c.minRows)+"</b>"
        +TT(" · امتداد (1 ناقص cos θ) "," · span of (1 minus cos θ) ")+"<b>"+NUM(c.span.toFixed(2))+"</b> / <b>"+NUM(c.minSpan)+"</b>"
        +TT(" · مصادر مكتملة: "," · Completed sources: ")+"<b>"+NUM(c.doneSamples)+"</b> / <b>"+NUM(3)+"</b>"
        +(c.ok?("<br>"+TT("ميل خطك: ","Your slope: ")+'<b dir="ltr">'+(c.slope!=null?c.slope.toFixed(3):"")+" pm</b>"):"")
        +"</p>";
    }
    if(railStale55){railSigCache55=railSig55;railGatesEl55=gates;railListEl55=list;}
    var badge=document.getElementById("fs55TblCount");
    if(badge)badge.textContent=NUM(c.rows);
  }catch(e){}
}
function openOrbi55(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs55(session){
  curSession55=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs55-shell")){refreshRail55();return;}
  panel55=null;
  document.body.classList.add("fs55");
  stage.classList.add("fs55-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs55-shell";
  var top=document.createElement("div");top.className="fs55-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs55-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs55-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs55-prog";prog.id="fs55Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs55-main";main.id="fs55Main";
  var railS=document.createElement("aside");railS.className="fs55-rail fs55-rail-stage";
  var card1=document.createElement("div");card1.className="fs55-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs55Gates";gates.className="fs55-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs55-card";
  var h2=document.createElement("h3");h2.textContent=TT("المصادر الثلاثة","The three sources");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs55Lines";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs55-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs55Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs55-centre";
  if(els.chips)centre.appendChild(els.chips);
  centre.appendChild(els.scene);
  if(els.duo)centre.appendChild(els.duo);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs55-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs55-rail fs55-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs55-tool";bT.id="fs55BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs55-badge";badge.id="fs55TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel55=panel55==="table"?null:"table";applyPanel55();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs55-tool";bG.id="fs55BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel55=panel55==="graph"?null:"graph";applyPanel55();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs55-orbi";orbi.id="fs55OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs55-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi55;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs55-dock";dock.id="fs55Dock";
  var dhead=document.createElement("div");dhead.className="fs55-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs55DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs55-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel55=null;applyPanel55();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs55-dock-body";dbody.id="fs55DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel55=null;applyPanel55();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs55-scrim";scrim.id="fs55Scrim";
  scrim.onclick=function(){panel55=null;applyPanel55();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel55();
  refreshRail55();
  if(railObs55){try{railObs55.disconnect();}catch(e){}railObs55=null;}
  if(window.MutationObserver){
    railObs55=new MutationObserver(function(){
      if(railRaf55)return;railRaf55=true;
      requestAnimationFrame(function(){railRaf55=false;refreshRail55();});
    });
    if(els.state)railObs55.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs55.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs55.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs55.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown55(){
  document.body.classList.remove("fs55");
  panel55=null;curSession55=null;railSigCache55=null;railGatesEl55=null;railListEl55=null;
  if(railObs55){try{railObs55.disconnect();}catch(e){}railObs55=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel55){panel55=null;applyPanel55();}
});
if(window.MutationObserver){
  var shellObs55=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs55"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#cmScene")&&!st.querySelector(".fs55-shell")&&curSession55)applyFs55(curSession55);
    }catch(e){}
  });
  var stageRootFs55=document.getElementById("expStage");
  if(stageRootFs55)shellObs55.observe(stageRootFs55,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs55=applyWorkspace;
    applyWorkspace=function(session){
      if(is55Session(session)){try{applyFs55(session);return;}catch(e){}}
      return prevWs55.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep55=showExpStep;
    showExpStep=function(step){var r=prevStep55.apply(this,arguments);try{if(step!=="lab")teardown55();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr55=showScreen;
    showScreen=function(id){var r=prevScr55.apply(this,arguments);try{if(id!=="scr-exp")teardown55();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns55=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns55.apply(this,arguments);try{teardown55();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs55=openExp;
    openExp=function(n){var r=prevOpenFs55.apply(this,arguments);try{if(+n!==55)teardown55();}catch(e){}return r;};
  }
}catch(e){}
})();
