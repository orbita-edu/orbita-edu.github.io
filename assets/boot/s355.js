
"use strict";
/* =====================================================================
   Exp 33 ONLY (Lab System V2, thirty-fifth conversion and the
   first of the modern physics specialty): the fullscreen
   workspace, mirroring the shipped shells of the converted
   benches. Additive and confined to experiment 33: it wraps the
   desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/metals
   rail, the bench's scene centred as large as the viewport
   allows with the record button and the hint under it, a tools
   rail (table and graph/extraction panel buttons, instructions,
   a compact Orbi entry), and the bench's own data blocks
   re-homed as a panel: a dock beside the bench on desktop, a
   bottom sheet on mobile, holding the bench's readings table
   pane and its graph and extraction pane in their shipped
   order, the table and graph buttons opening the same dock on
   their own pane. The bench engine (LAB_PC, the Einstein model,
   the record path, the extraction and scoring) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same rows,
   graph, extraction and score through the same paint path.
   The metals rail lists only what the bench itself states
   openly and what the learner's own work shows (the metal
   label, whether it is fitted, and its recorded, emitting and
   no-emission row counts): the rail never displays a metal's
   hidden work function or a stopping voltage still to be
   found. Every other experiment keeps the existing workspace
   exactly as it is, and leaving the lab removes the body class
   that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel33=null,curSession33=null,railObs33=null,railRaf33=false,railSigCache33=null,railGatesEl33=null,railListEl33=null;
function L33(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L33(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is33Session(s){return !!(s&&s.exp&&s.exp.n===33&&s.bench&&s.bench.metals);}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#peScene"),state:st.querySelector("#peState"),
    tbl:st.querySelector("#peTblPanel"),data:st.querySelector("#peData"),
    hint:st.querySelector("#peHint"),rec:st.querySelector("#peRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function exOf33(b){
  try{
    if(window.ORB_LAB_33&&typeof window.ORB_LAB_33.extract==="function")return window.ORB_LAB_33.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf33(b){
  try{
    if(window.ORB_LAB_33&&typeof window.ORB_LAB_33.calc==="function")return window.ORB_LAB_33.calc(b);
  }catch(e){}
  return null;
}
function gateOf33(s){
  try{
    if(window.ORB_LAB_33&&typeof window.ORB_LAB_33.gateKey==="function")return window.ORB_LAB_33.gateKey(s);
  }catch(e){}
  return null;
}
function applyPanel33(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel33==="table"?"":"none";
  if(els.data)els.data.style.display=panel33==="graph"?"":"none";
  var dock=document.getElementById("fs33Dock"),main=document.getElementById("fs33Main"),
      scrim=document.getElementById("fs33Scrim"),bT=document.getElementById("fs33BtnTable"),
      bG=document.getElementById("fs33BtnGraph"),title=document.getElementById("fs33DockTitle");
  if(dock)dock.classList.toggle("open",!!panel33);
  if(main)main.classList.toggle("dock-open",!!panel33);
  if(scrim)scrim.classList.toggle("open",!!panel33);
  if(bT){bT.classList.toggle("on",panel33==="table");bT.setAttribute("aria-pressed",panel33==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel33==="graph");bG.setAttribute("aria-pressed",panel33==="graph"?"true":"false");}
  if(title)title.textContent=panel33==="table"?TT("جدول القراءات","Readings table"):panel33==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail33(){
  var s=curSession33;if(!s||!s.bench||!s.bench.metals)return;
  var b=s.bench;
  try{
    var c=calcOf33(b);if(!c)return;
    var prog=document.getElementById("fs33Prog");
    if(prog)prog.textContent=TT("مصادر باعثة ","Emitting sources ")+NUM(c.em)+" / "+NUM(4)+TT(" · صفوف المعدن "," · metal rows ")+NUM(c.rows)+(c.ok?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig33=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.power?1:0)+"|"+c.src
      +"|"+(c.fwTurn?1:0)+"|"+(c.emits?1:0)+"|"+(c.currentZero?1:0)+"|"+c.range
      +"|"+c.rows+"|"+c.em+"|"+c.none+"|"+(c.ok?1:0)+"|"+c.completed
      +"|"+c.per.map(function(x){return x.rows+":"+x.em+":"+x.none+":"+(x.ok?1:0);}).join(",");
    var gates=document.getElementById("fs33Gates");
    var list=document.getElementById("fs33Samples");
    var stand=document.getElementById("fs33Stand");
    var railStale33=railSig33!==railSigCache33||gates!==railGatesEl33||list!==railListEl33;
    if(gates&&railStale33){
      var srcName=c.f.toFixed(1)+" ×10¹⁴ Hz";
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :!c.power?[TT("المنصة مطفأة والمعدن المركّب ","The bench is off and the fitted metal is ")+c.metal+TT(": شغّل الطاقة بضغط جسم المصباح في المشهد، ثم اختر مصدرًا من لوحة المصادر أو عجلة المرشحات وانتظر استقرارها، فمن غير طاقة لا ضوء ولا تيار ولا تسجيل"," : switch the power on by tapping the lamp body in the scene, then choose a source from the sources panel or the filter wheel and wait for it to settle, for with no power there is no light, no current and no recording"),false]
        :c.fwTurn?[TT("عجلة المرشحات تدور الآن والشعاع محجوب: صفر لوحة التيار الآن ليس جهد إيقاف ولا حكمًا على الانبعاث، فانتظر حتى تستقر العجلة في الشعاع ثم قِس وسجّل","The filter wheel is turning now and the beam is blocked: the panel zero now is neither a stopping voltage nor a judgement on emission, so wait until the wheel settles into the beam, then measure and record"),false]
        :!c.emits?[TT("المصدر الواقف في الشعاع ","The source standing in the beam, ")+srcName+TT("، لا انبعاث منه لهذا المعدن لأن تردده تحت عتبته، ومهما اشتد الضوء لن يحرر إلكترونات: اضغط زر التسجيل فيُسجَّل «لا انبعاث» بصدق في جدول هذا المعدن، ثم انتقل إلى مصدر أعلى ترددًا"," , gives no emission for this metal because its frequency is below its threshold, and however bright the light it will free no electrons: press the record button to record an honest no emission in the table of this metal, then move to a higher frequency source"),true]
        :!c.currentZero?[TT("المصدر ","The source ")+srcName+TT(" باعث والتيار الضوئي لم يصل إلى الصفر بعد: ارفع جهد الإعاقة ببطء بالمقبض الخشن وأنت تقرأ الفولتميتر حتى تقترب لوحة التيار من الصفر، ثم أكمل بمقبض الفيرنيه نقرة نقرة حتى تقرأ 0.00 بالضبط، والتسجيل قبل ذلك مرفوض"," emits and the photocurrent has not reached zero yet: raise the retarding voltage slowly with the coarse knob while reading the voltmeter until the current panel nears zero, then finish with the vernier knob one click at a time until it reads exactly 0.00, and recording before that is refused"),false]
        :c.ok?[TT("التيار صفر عند الإعداد الواقف واستخراج معدن ","The current is zero at the standing setting and the extraction of metal ")+c.metal+TT(" مكتمل من صفوفك: سجّل هذا المصدر إن لم يكن مسجلًا، ثم افتح لوحة الرسم والاستخراج واقرأ ثابت بلانك ودالة الشغل من أرقامك واضغط زر الإنهاء فيها"," is complete from your rows: record this source if it is not recorded yet, then open the graph and extraction panel, read Planck's constant and the work function from your numbers, and press the finish button in it"),true]
        :[TT("التيار الضوئي صفر عند الإعداد الواقف لهذا المصدر الباعث: ارجع بمقبض الفيرنيه نقرة نقرة ما دامت اللوحة عند 0.00، فآخر إعداد ما زال يقرأ صفرًا هو جهد إيقافك بدقة المللي فولت، ثم اضغط زر التسجيل فيُلتقط الإعداد الواقف نفسه","The photocurrent is zero at the standing setting for this emitting source: click the vernier knob back one click at a time while the panel stays at 0.00, for the last setting still reading zero is your stopping voltage to the millivolt, then press the record button so the standing setting itself is captured"),true];
      var grows=[
        phaseGate,
        [c.power?TT("طاقة المنصة تعمل: الشعاع ولوحة التيار الضوئي والفولتميتر يعملون، والمرشح الواقف في الشعاع ","The bench power is on: the beam, the photocurrent panel and the voltmeter work, and the filter standing in the beam is ")+srcName
          :TT("طاقة المنصة مطفأة: لا شعاع ولا قراءة على لوحة التيار ولا على الفولتميتر، والتسجيل مرفوض حتى تشغّلها بضغط جسم المصباح، وصفوفك المسجلة محفوظة كما هي","The bench power is off: no beam and no reading on the current panel or the voltmeter, and recording is refused until you switch it on by tapping the lamp body, and your recorded rows are kept as they are"),c.power],
        [(c.em>=4)?TT("مصادر باعثة مسجلة لهذا المعدن: ","Emitting sources recorded for this metal: ")+NUM(c.em)+TT(" (بلغت الأربعة المطلوبة لفتح الرسم والاستخراج)"," (the required four are reached, opening the graph and extraction)")
          :TT("مصادر باعثة مسجلة لهذا المعدن: ","Emitting sources recorded for this metal: ")+NUM(c.em)+TT(" من 4 على الأقل لفتح الرسم والاستخراج، فزُر مصادر أعلى ترددًا وسجّل جهد إيقاف كل باعث منها"," of at least 4 to open the graph and extraction, so visit higher frequency sources and record the stopping voltage of each emitting one"),c.em>=4],
        [c.none===0?TT("لا صفوف «لا انبعاث» في جدول هذا المعدن حتى الآن: كل صف مسجل جهد إيقاف داخل خط الاستخراج","No no-emission rows in the table of this metal so far: every recorded row is a stopping voltage inside the extraction line")
          :TT("صفوف «لا انبعاث» في جدول هذا المعدن: ","No-emission rows in the table of this metal: ")+NUM(c.none)+TT(" عند ترددات "," at frequencies ")+c.noneFreqs.map(function(f){return f.toFixed(1);}).join(TT("، "," , "))+TT(" ×10¹⁴ هرتز، وهي مستبعدة من خط الاستخراج لأن ترددها تحت عتبة هذا المعدن، لكنها تثبت موضع العتبة من تحتها"," x10^14 Hz, and they are excluded from the extraction line because their frequency is below the threshold of this metal, but they prove where the threshold lies from below"),c.none===0],
        [c.ok?TT("استخراجك من صفوفك: ثابت بلانك ","Your extraction from your rows: Planck's constant ")+(c.hHat!=null?c.hHat.toFixed(3):"")+TT(" ×10⁻³⁴ J·s من ميل الخط، وتردد عتبتك "," x10^-34 J s from the slope of the line, your threshold frequency ")+(c.f0Hat!=null?c.f0Hat.toFixed(2):"")+TT(" ×10¹⁴ هرتز، ودالة شغل هذا المعدن "," x10^14 Hz, and the work function of this metal ")+(c.phiHat!=null?c.phiHat.toFixed(2):"")+" eV"
          :TT("ثابت بلانك وتردد العتبة ودالة الشغل تظهر في لوحة الرسم والاستخراج بعد تسجيل أربعة مصادر باعثة على الأقل لهذا المعدن، وتُكشف القيم المقبولة هناك فقط","Planck's constant, the threshold frequency and the work function appear in the graph and extraction panel once at least four emitting sources are recorded for this metal, and the accepted values are revealed there only"),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج، والمعدن المعتمد هو المركّب الآن","Finishing is from the graph and extraction panel, and the adopted metal is the one fitted now")
          :TT("الإنهاء مقفل حتى يكتمل استخراج المعدن المركّب بأربعة مصادر باعثة على الأقل","Finishing is locked until the extraction of the fitted metal is complete with at least four emitting sources"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs33-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale33){
      var html="";
      c.per.forEach(function(x){
        var st=x.ok?TT("مكتمل ✓","complete ✓"):x.em?TT("باعثة "+NUM(x.em)+" من 4","emitting "+NUM(x.em)+" of 4"):TT("لا مصادر باعثة بعد","no emitting sources yet");
        html+='<div class="fs33-lrow"><span class="grow">'+TT("معدن ","Metal ")+x.name+(x.k===c.ix?TT(" · المركّب الآن"," · fitted now"):"")
          +TT(" · صفوفه "," · its rows ")+NUM(x.rows)+(x.none?TT(" · لا انبعاث "," · no emission ")+NUM(x.none):"")
          +'</span><span class="fs33-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs33-lnote">'+TT("اضغط معدنًا على صينية المشهد لتركيبه، وصفوف كل معدن ورسمه واستخراجه محفوظة كما تركتها عند التبديل، وإكمال أي معدن واحد بأربعة مصادر باعثة على الأقل يكفي هدف التجربة. دالة شغل كل معدن مخفية حتى استخراجه.","Tap a metal on the scene tray to fit it; the rows, graph and extraction of every metal are preserved exactly as you left them when you switch, and completing any one metal with at least four emitting sources is enough for the goal of the experiment. The work function of every metal is hidden until its extraction.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :!c.power?TT("المنصة مطفأة وتشغيل الطاقة","the bench off, switching the power on")
        :c.fwTurn?TT("عجلة المرشحات تدور","the filter wheel turning")
        :!c.emits?TT("مصدر تحت العتبة وتسجيل لا انبعاث","a source below threshold, recording no emission")
        :!c.currentZero?TT("رفع جهد الإعاقة حتى يصفر التيار","raising the retarding voltage until the current is zero")
        :c.ok?TT("الاستخراج مكتمل والإنهاء من لوحته","the extraction complete, finishing from its panel")
        :TT("التيار صفر وتسجيل جهد الإيقاف","the current zero, recording the stopping voltage");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("المعدن المركّب: ","Fitted metal: ")+"<b>"+c.metal+"</b>"
        +TT(" · المصدر في الشعاع "," · source in the beam ")+"<b dir=\"ltr\">"+c.f.toFixed(1)+" ×10¹⁴ Hz</b>"
        +TT(" · طوله الموجي "," · its wavelength ")+"<b dir=\"ltr\">"+c.lam+" nm</b><br>"
        +TT("الطاقة: ","Power: ")+"<b>"+(c.power?TT("تعمل","on"):TT("مطفأة","off"))+"</b>"
        +TT(" · مدى الفولتميتر "," · voltmeter range ")+"<b dir=\"ltr\">"+c.range+" V</b>"
        +TT(" · هذا المصدر "," · this source ")+"<b>"+(c.emits?TT("باعث لهذا المعدن","emits for this metal"):TT("لا انبعاث منه","gives no emission"))+"</b><br>"
        +TT("صفوف هذا المعدن: ","Rows of this metal: ")+"<b>"+NUM(c.rows)+"</b>"+TT(" · باعثة "," · emitting ")+"<b>"+NUM(c.em)+"</b>"+TT(" · لا انبعاث "," · no emission ")+"<b>"+NUM(c.none)+"</b>"+TT(" · معادن مكتملة "," · completed metals ")+"<b>"+NUM(c.completed)+"</b>"
        +(c.ok?("<br>"+TT("ثابت بلانك الذي قسته: ","Your Planck constant: ")+"<b dir=\"ltr\">"+(c.hHat!=null?c.hHat.toFixed(3):"")+" ×10⁻³⁴ J·s</b>"+TT(" · دالة شغلك "," · your work function ")+"<b dir=\"ltr\">"+(c.phiHat!=null?c.phiHat.toFixed(2):"")+" eV</b>"):"")
        +"</p>";
    }
    if(railStale33){railSigCache33=railSig33;railGatesEl33=gates;railListEl33=list;}
    var badge=document.getElementById("fs33TblCount");
    if(badge)badge.textContent=NUM(c.rows);
  }catch(e){}
}
function openOrbi33(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs33(session){
  curSession33=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs33-shell")){refreshRail33();return;}
  panel33=null;
  document.body.classList.add("fs33");
  stage.classList.add("fs33-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs33-shell";
  var top=document.createElement("div");top.className="fs33-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs33-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs33-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs33-prog";prog.id="fs33Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs33-main";main.id="fs33Main";
  var railS=document.createElement("aside");railS.className="fs33-rail fs33-rail-stage";
  var card1=document.createElement("div");card1.className="fs33-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs33Gates";gates.className="fs33-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs33-card";
  var h2=document.createElement("h3");h2.textContent=TT("معادن الكاثود الثلاثة","The three cathode metals");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs33Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs33-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs33Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs33-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs33-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs33-rail fs33-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs33-tool";bT.id="fs33BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs33-badge";badge.id="fs33TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel33=panel33==="table"?null:"table";applyPanel33();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs33-tool";bG.id="fs33BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel33=panel33==="graph"?null:"graph";applyPanel33();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs33-orbi";orbi.id="fs33OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs33-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi33;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs33-dock";dock.id="fs33Dock";
  var dhead=document.createElement("div");dhead.className="fs33-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs33DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs33-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel33=null;applyPanel33();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs33-dock-body";dbody.id="fs33DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel33=null;applyPanel33();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs33-scrim";scrim.id="fs33Scrim";
  scrim.onclick=function(){panel33=null;applyPanel33();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel33();
  refreshRail33();
  if(railObs33){try{railObs33.disconnect();}catch(e){}railObs33=null;}
  if(window.MutationObserver){
    railObs33=new MutationObserver(function(){
      if(railRaf33)return;railRaf33=true;
      requestAnimationFrame(function(){railRaf33=false;refreshRail33();});
    });
    if(els.state)railObs33.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs33.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs33.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs33.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown33(){
  document.body.classList.remove("fs33");
  panel33=null;curSession33=null;railSigCache33=null;railGatesEl33=null;railListEl33=null;
  if(railObs33){try{railObs33.disconnect();}catch(e){}railObs33=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel33){panel33=null;applyPanel33();}
});
if(window.MutationObserver){
  var shellObs33=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs33"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#peScene")&&!st.querySelector(".fs33-shell")&&curSession33)applyFs33(curSession33);
    }catch(e){}
  });
  var stageRootFs33=document.getElementById("expStage");
  if(stageRootFs33)shellObs33.observe(stageRootFs33,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs33=applyWorkspace;
    applyWorkspace=function(session){
      if(is33Session(session)){try{applyFs33(session);return;}catch(e){}}
      return prevWs33.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep33=showExpStep;
    showExpStep=function(step){var r=prevStep33.apply(this,arguments);try{if(step!=="lab")teardown33();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr33=showScreen;
    showScreen=function(id){var r=prevScr33.apply(this,arguments);try{if(id!=="scr-exp")teardown33();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns33=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns33.apply(this,arguments);try{teardown33();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs33=openExp;
    openExp=function(n){var r=prevOpenFs33.apply(this,arguments);try{if(+n!==33)teardown33();}catch(e){}return r;};
  }
}catch(e){}
})();
