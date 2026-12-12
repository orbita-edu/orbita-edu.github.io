
"use strict";
/* =====================================================================
   Exp 53 ONLY (Lab System V2, fortieth conversion and the
   sixth of the modern physics specialty): the fullscreen
   workspace, mirroring the shipped shells of the converted
   benches. Additive and confined to experiment 53: it wraps the
   desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/sources
   rail, the bench's source chips, scene, histogram and
   stopwatch duo, bin chips, record buttons and target chips
   centred in the bench's own order with the hint under them, a
   tools rail (table and graph/extraction panel buttons,
   instructions, a compact Orbi entry), and the bench's own data
   blocks re-homed as a panel: a dock beside the bench on
   desktop, a bottom sheet on mobile, holding the bench's
   readings table pane and its graph and extraction pane in
   their shipped order, the table and graph buttons opening the
   same dock on their own pane. The bench engine (LAB_PH, the
   accumulation model, the record gates, the extraction and
   scoring) is not touched: every node the builder creates is
   only re-parented, never rebuilt, and every reading still
   lands in the same rows, graph, extraction and score through
   the same paint path. The rail lists the three photon
   sources, showing only what the bench itself states openly
   and what the learner's own work shows (the source letter,
   its stated slit separation and screen distance and stated
   peak order, whether it is in use now, and its recorded run
   count and peak positions): the rail never displays any
   hidden or accepted wavelength or fringe visibility. Every
   other experiment keeps the existing workspace exactly as it
   is, and leaving the lab removes the body class that scopes
   every style above, with no residue.
   ===================================================================== */
(function(){
var panel53=null,curSession53=null,railObs53=null,railRaf53=false,railSigCache53=null,railGatesEl53=null,railListEl53=null;
function L53(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L53(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is53Session(s){return !!(s&&s.exp&&s.exp.n===53&&s.bench&&Array.isArray(s.bench.samples));}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  var sampleChip=st.querySelector("[data-sample]"),binChip=st.querySelector("[data-bin]"),tgt=st.querySelector("#phTgtL");
  return {stage:st,scene:st.querySelector("#phScene"),state:st.querySelector("#phState"),
    chips:sampleChip?sampleChip.parentElement:null,
    duo:st.querySelector(".lab-duo"),
    binRow:binChip?binChip.parentElement:null,
    tgtRow:tgt?tgt.parentElement:null,
    tbl:st.querySelector("#phTblPanel"),data:st.querySelector("#phData"),
    hint:st.querySelector("#phHint"),rec:st.querySelector("#phRecRun"),
    recPos:st.querySelector("#phRecPos"),
    instr:st.querySelector("#labInstrBtn")};
}
function calcOf53(b){
  try{
    if(window.ORB_LAB_53&&typeof window.ORB_LAB_53.calc==="function")return window.ORB_LAB_53.calc(b);
  }catch(e){}
  return null;
}
function applyPanel53(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel53==="table"?"":"none";
  if(els.data)els.data.style.display=panel53==="graph"?"":"none";
  var dock=document.getElementById("fs53Dock"),main=document.getElementById("fs53Main"),
      scrim=document.getElementById("fs53Scrim"),bT=document.getElementById("fs53BtnTable"),
      bG=document.getElementById("fs53BtnGraph"),title=document.getElementById("fs53DockTitle");
  if(dock)dock.classList.toggle("open",!!panel53);
  if(main)main.classList.toggle("dock-open",!!panel53);
  if(scrim)scrim.classList.toggle("open",!!panel53);
  if(bT){bT.classList.toggle("on",panel53==="table");bT.setAttribute("aria-pressed",panel53==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel53==="graph");bG.setAttribute("aria-pressed",panel53==="graph"?"true":"false");}
  if(title)title.textContent=panel53==="table"?TT("جدول القراءات","Readings table"):panel53==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail53(){
  var s=curSession53;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    var c=calcOf53(b);if(!c)return;
    var prog=document.getElementById("fs53Prog");
    if(prog)prog.textContent=TT("تشغيلات مسجلة ","Recorded runs ")+NUM(c.runs)+" / "+NUM(c.maxRuns)+TT(" · مصدر "," · source ")+c.sampleName+(c.ok?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig53=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.power?1:0)
      +"|"+(c.blocked?1:0)+"|"+c.runs+"|"+c.recL+"|"+c.recR+"|"+(c.ok?1:0)+"|"+c.doneSamples
      +"|"+c.perSample.map(function(x){return x.runs+"/"+x.recL+"/"+x.recR;}).join(",");
    var gates=document.getElementById("fs53Gates");
    var list=document.getElementById("fs53Lines");
    var stand=document.getElementById("fs53Stand");
    var railStale53=railSig53!==railSigCache53||gates!==railGatesEl53||list!==railListEl53;
    var miss=[];
    if(c.runs<4)miss.push(TT("تشغيلات مسجلة: ","recorded runs: ")+NUM(c.runs)+TT(" من "," of ")+NUM(4));
    if(c.recL==null)miss.push(TT("موضع قمة الرتبة ","the peak position of order ")+(-c.N));
    if(c.recR==null)miss.push(TT("موضع قمة الرتبة +","the peak position of order +")+c.N);
    if(gates&&railStale53){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :!c.power?[TT("الطاقة مطفأة والشاشة مظلمة وزمن التجربة متجمد ولا تراكم ولا تسجيل: اضغط جسم مصدر الفوتونات في المشهد لتشغيلها، فمن غير طاقة لا نمط يُقاس عليه","The power is off, the screen is dark, experiment time is frozen and there is no accumulation and no recording: tap the body of the photon source in the scene to switch it on, for with no power there is no pattern to measure"),false]
        :c.blocked?[TT("الشق الثاني محجوب بمزلاج الحجب: النمط الحالي توزيع شق واحد عريض بلا أهداب، وتشغيلاته تسجّل كما هي، لكن مواضع قمم التداخل لا تُقاس منه. اضغط لوحة الشقين في المشهد لفتح الشقين، وانتبه: قلب المزلاج يبدأ تراكم هذا المصدر من الصفر لأن أعداد النمطين لا تختلط في جدول واحد","The second slit is blocked by the blocker slide: the present pattern is a broad single-slit distribution with no fringes, and its runs record as they are, but interference peak positions cannot be measured from it. Tap the slit plate in the scene to open both slits, and note: flipping the slide restarts the accumulation of this source from zero, because the counts of the two patterns never mix in one table"),false]
        :c.ok?[TT("استخراج مصدر ","The extraction of source ")+c.sampleName+TT(" مكتمل من تشغيلاته وموضعي قمتيه: افتح لوحة الرسم والاستخراج واقرأ وضوح أهدابك وطولك الموجي من أرقامك واضغط زر الإنهاء فيها، أو اختر مصدرًا آخر بشريحته وقسه بالطريقة نفسها"," is complete from its runs and its two peak positions: open the graph and extraction panel, read your fringe visibility and your wavelength from your numbers, and press the finish button in it, or choose another source with its chip and measure it in the same way"),true]
        :c.runs<4?[TT("الطاقة تعمل والمصدر قيد القياس ","The power is on, the source in use is ")+c.sampleName+TT(" بفصل شقين معلن d = "," with a stated slit separation d = ")+c.d.toFixed(2)+" mm"+TT(" وبعد شاشة معلن L = "," and a stated screen distance L = ")+c.D.toFixed(2)+" m"+TT(": شغّل ساعة الإيقاف لتشغيل تراكم كامل من 12 ثانية من زمن التجربة يضيف 300 فوتون، واقرأ أعداد الخانات الأربع من قراءة المدرج، ثم سجّل التشغيل، حتى أربعة تشغيلات على الأقل"," : start the stopwatch for a full accumulation run of 12 seconds of experiment time adding 300 photons, read the counts of the four bins on the histogram readout, then record the run, up to at least four runs"),true]
        :[TT("اكتملت تشغيلات مصدر ","The runs of source ")+c.sampleName+TT(" المطلوبة: اختر الهدف الأيسر أو الأيمن بشريحته واسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها على مركز قمة الرتبة المعلنة، واضبط المركز بوسادتي الخطوة ±0.5 mm أو بأسهم لوحة المفاتيح، ثم اضغط زر تسجيل موضع هذا الهدف"," are complete: choose the left or right target with its chip, drag the measuring marker by hand on the screen ruler until its line stands on the centre of the peak of the stated order, refine the centre with the step pads of 0.5 mm or with the keyboard arrows, then press Record this target position"),true];
      var grows=[
        phaseGate,
        [c.power?TT("مصدر الفوتونات يعمل والشاشة والمدرج يعملان، وفصل الشقين وبعد الشاشة معلنان لهذا المصدر، والطول الموجي ووضوح الأهداب مخفيان حتى الاستخراج. تنبيه صدق معلن: أعداد الخانات متوسطات النموذج للعدد الكلي المتراكم","The photon source is on, the screen and the histogram work, the slit separation and screen distance are stated for this source, and the wavelength and the fringe visibility stay hidden until the extraction. A declared honesty note: the bin counts are the model means for the accumulated total")
          :TT("لا تراكم ولا تسجيل حتى تعمل الطاقة بضغط جسم المصدر، وتشغيلاتك المسجلة محفوظة كما هي","No accumulation and no recording until the power is on, by tapping the source body, and your recorded runs are kept as they are"),c.power],
        [c.runs>=4?TT("تشغيلات مصدر ","Runs of source ")+c.sampleName+TT(" المسجلة: "," recorded: ")+NUM(c.runs)+TT(" من "," of ")+NUM(c.maxRuns)+TT("، بلغت الأربعة المطلوبة فتفتح قراءة موضعي القمتين"," , reaching the four required, opening the reading of the two peak positions")
          :TT("تشغيلات مصدر ","Runs of source ")+c.sampleName+TT(" المسجلة: "," recorded: ")+NUM(c.runs)+TT(" من "," of ")+NUM(4)+TT(" على الأقل، فشغّل ساعة الإيقاف لكل تشغيل كامل من 12 ثانية وسجّله قبل أن تبدأ التالي"," at least, so run the stopwatch for each full run of 12 seconds and record it before starting the next"),c.runs>=4],
        [(c.recL!=null&&c.recR!=null)?TT("موضعا قمتي الرتبتين مسجلان: الأيسر ","Both order peak positions are recorded: the left at ")+c.recL.toFixed(1)+" mm"+TT(" والأيمن "," and the right at ")+c.recR.toFixed(1)+" mm"+TT(" على مسطرة الشاشة"," on the screen ruler")
          :TT("مواضع القمم المسجلة: الأيسر ","Recorded peak positions: the left ")+(c.recL!=null?c.recL.toFixed(1)+" mm":TT("لم يُسجّل","not yet"))+TT(" والأيمن "," and the right ")+(c.recR!=null?c.recR.toFixed(1)+" mm":TT("لم يُسجّل","not yet"))+TT("، وتُقرأ من النمط المتراكم بعد أربعة تشغيلات"," , read from the accumulated pattern after four runs"),c.recL!=null&&c.recR!=null],
        [TT("كل تشغيل مسجل وكل موضع مسجل يدخل الجدول والرسم والاستخراج: بوابات المنصة ترفض التسجيل والطاقة مطفأة أو التشغيل لم يكتمل على الساعة أو المواضع قبل أربعة تشغيلات قبل أن يقع، فلا صفوف مستبعدة في جدولك، وقلب مزلاج الحجب وحده يصفّر تراكم المصدر بتصميم معلن حتى لا تختلط أعداد النمطين. والرسم والاستخراج يسمّيان الناقص حتى تكتمل البيانات","Every recorded run and every recorded position enters the table, the graph and the extraction: the bench gates refuse recording while the power is off, while a run is incomplete on the watch, or positions before four runs, before it lands, so there are no excluded rows in your table, and flipping the blocker slide alone resets the accumulation of the source by declared design, so the counts of the two patterns never mix. The graph and extraction name what is missing until the data is complete"),true],
        [c.ok?TT("استخراجك من أرقامك: وضوح أهداب مصدر ","Your extraction from your numbers: fringe visibility of source ")+c.sampleName+TT(" جاء "," is ")+(c.vHat!=null?c.vHat.toFixed(3):"")+TT(" وطولك الموجي "," and your wavelength is ")+(c.lamHat!=null?c.lamHat.toFixed(0):"")+" nm"+TT(" من امتداد القمتين"," , from the span of the two peaks")
          :TT("وضوح الأهداب والطول الموجي يظهران في لوحة الرسم والاستخراج بعد أربعة تشغيلات مسجلة وموضعي القمتين، وتُكشف القيم المقبولة هناك فقط. الناقص الآن: ","The fringe visibility and the wavelength appear in the graph and extraction panel after four recorded runs and the two peak positions, and the accepted values are revealed there only. Still missing: ")+miss.join(" · "),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى تكتمل تشغيلات مصدر واحد وموضعا قمتيه","Finishing is locked until the runs of one source and its two peak positions are complete"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs53-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale53){
      var html="";
      c.perSample.forEach(function(x){
        var st=x.complete?TT("مكتمل ✓","complete ✓"):TT("تشغيلات ","runs ")+NUM(x.runs)+" / "+NUM(4);
        html+='<div class="fs53-lrow"><span class="grow">'+TT("مصدر الفوتونات ","Photon source ")+x.name
          +(x.current?TT(" · قيد القياس الآن"," · in use now"):"")
          +'<br><span dir="ltr">d = '+x.d.toFixed(2)+" mm · L = "+x.D.toFixed(2)+" m</span>"
          +TT(" · قمتا الرتبة "," · peaks of order ")+(-x.N)+TT(" و+"," and +")+x.N
          +(x.recL!=null||x.recR!=null?(TT(" · موضعاك "," · your positions ")+(x.recL!=null?x.recL.toFixed(1):"·")+" / "+(x.recR!=null?x.recR.toFixed(1):"·")+" mm"):"")
          +'</span><span class="fs53-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs53-lnote">'+TT("اختر مصدرًا بشريحته فوق المشهد، ولكل مصدر تشغيلاته ومواضعه وجدوله واستخراجه المحفوظة، وإكمال مصدر واحد يكفي هدف التجربة. الأطوال الموجية والوضوح مخفيان حتى الاستخراج.","Choose a source with its chip above the scene; each source keeps its own preserved runs, positions, table and extraction, and completing one source is enough for the goal of the experiment. The wavelengths and visibilities are hidden until the extraction.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :!c.power?TT("الطاقة مطفأة وتشغيلها","the power off, switching it on")
        :c.blocked?TT("الشق الثاني محجوب ونمط شق واحد","the second slit blocked, a single-slit pattern")
        :c.ok?TT("الاستخراج مكتمل والإنهاء من لوحته","the extraction complete, finishing from its panel")
        :c.runs<4?TT("تراكم الفوتونات وتسجيل التشغيلات","accumulating photons and recording the runs")
        :TT("قياس موضعي قمتي الرتبتين","measuring the two order peak positions");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("فصل الشقين المعلن: ","Stated slit separation: ")+'<b dir="ltr">d = '+c.d.toFixed(2)+" mm</b>"
        +TT(" · بعد الشاشة المعلن: "," · Stated screen distance: ")+'<b dir="ltr">L = '+c.D.toFixed(2)+" m</b><br>"
        +TT("الطاقة: ","Power: ")+"<b>"+(c.power?TT("تعمل","on"):TT("مطفأة","off"))+"</b>"
        +TT(" · مزلاج الحجب: "," · Blocker slide: ")+"<b>"+(c.blocked?TT("يغطي الشق الثاني","covering the second slit"):TT("مفتوح","open"))+"</b><br>"
        +TT("المصدر قيد القياس: ","Source in use: ")+"<b>"+c.sampleName+"</b>"
        +TT(" · قمتا الرتبة "," · Peaks of order ")+"<b>"+(-c.N)+"</b>"+TT(" و+"," and +")+"<b>"+c.N+"</b>"
        +TT(" · العلامة الواقفة "," · standing marker ")+'<b dir="ltr">'+b.marker.toFixed(1)+" mm</b><br>"
        +TT("تشغيلات المصدر المسجلة: ","Recorded runs of the source: ")+"<b>"+NUM(c.runs)+"</b> / <b>"+NUM(c.maxRuns)+"</b>"
        +TT(" · مصادر مكتملة: "," · Completed sources: ")+"<b>"+NUM(c.doneSamples)+"</b> / <b>"+NUM(3)+"</b>"
        +(c.ok?("<br>"+TT("وضوح أهدابك: ","Your fringe visibility: ")+'<b dir="ltr">'+(c.vHat!=null?c.vHat.toFixed(3):"")+"</b>"
          +TT(" · طولك الموجي: "," · Your wavelength: ")+'<b dir="ltr">'+(c.lamHat!=null?c.lamHat.toFixed(0):"")+" nm</b>"):"")
        +"</p>";
    }
    if(railStale53){railSigCache53=railSig53;railGatesEl53=gates;railListEl53=list;}
    var badge=document.getElementById("fs53TblCount");
    if(badge)badge.textContent=NUM(c.runs);
  }catch(e){}
}
function openOrbi53(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs53(session){
  curSession53=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs53-shell")){refreshRail53();return;}
  panel53=null;
  document.body.classList.add("fs53");
  stage.classList.add("fs53-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs53-shell";
  var top=document.createElement("div");top.className="fs53-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs53-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs53-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs53-prog";prog.id="fs53Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs53-main";main.id="fs53Main";
  var railS=document.createElement("aside");railS.className="fs53-rail fs53-rail-stage";
  var card1=document.createElement("div");card1.className="fs53-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs53Gates";gates.className="fs53-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs53-card";
  var h2=document.createElement("h3");h2.textContent=TT("مصادر الفوتونات الثلاثة","The three photon sources");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs53Lines";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs53-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs53Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs53-centre";
  if(els.chips)centre.appendChild(els.chips);
  centre.appendChild(els.scene);
  if(els.duo)centre.appendChild(els.duo);
  if(els.binRow)centre.appendChild(els.binRow);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs53-recrow");centre.appendChild(recRow);}
  if(els.tgtRow)centre.appendChild(els.tgtRow);
  if(els.recPos)centre.appendChild(els.recPos);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs53-rail fs53-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs53-tool";bT.id="fs53BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs53-badge";badge.id="fs53TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel53=panel53==="table"?null:"table";applyPanel53();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs53-tool";bG.id="fs53BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel53=panel53==="graph"?null:"graph";applyPanel53();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs53-orbi";orbi.id="fs53OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs53-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi53;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs53-dock";dock.id="fs53Dock";
  var dhead=document.createElement("div");dhead.className="fs53-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs53DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs53-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel53=null;applyPanel53();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs53-dock-body";dbody.id="fs53DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel53=null;applyPanel53();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs53-scrim";scrim.id="fs53Scrim";
  scrim.onclick=function(){panel53=null;applyPanel53();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel53();
  refreshRail53();
  if(railObs53){try{railObs53.disconnect();}catch(e){}railObs53=null;}
  if(window.MutationObserver){
    railObs53=new MutationObserver(function(){
      if(railRaf53)return;railRaf53=true;
      requestAnimationFrame(function(){railRaf53=false;refreshRail53();});
    });
    if(els.state)railObs53.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs53.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs53.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs53.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown53(){
  document.body.classList.remove("fs53");
  panel53=null;curSession53=null;railSigCache53=null;railGatesEl53=null;railListEl53=null;
  if(railObs53){try{railObs53.disconnect();}catch(e){}railObs53=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel53){panel53=null;applyPanel53();}
});
if(window.MutationObserver){
  var shellObs53=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs53"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#phScene")&&!st.querySelector(".fs53-shell")&&curSession53)applyFs53(curSession53);
    }catch(e){}
  });
  var stageRootFs53=document.getElementById("expStage");
  if(stageRootFs53)shellObs53.observe(stageRootFs53,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs53=applyWorkspace;
    applyWorkspace=function(session){
      if(is53Session(session)){try{applyFs53(session);return;}catch(e){}}
      return prevWs53.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep53=showExpStep;
    showExpStep=function(step){var r=prevStep53.apply(this,arguments);try{if(step!=="lab")teardown53();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr53=showScreen;
    showScreen=function(id){var r=prevScr53.apply(this,arguments);try{if(id!=="scr-exp")teardown53();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns53=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns53.apply(this,arguments);try{teardown53();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs53=openExp;
    openExp=function(n){var r=prevOpenFs53.apply(this,arguments);try{if(+n!==53)teardown53();}catch(e){}return r;};
  }
}catch(e){}
})();
