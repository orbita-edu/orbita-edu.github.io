
"use strict";
/* =====================================================================
   Exp 35 ONLY (Lab System V2, thirty-seventh conversion and the
   third of the modern physics specialty): the fullscreen
   workspace, mirroring the shipped shells of the converted
   benches. Additive and confined to experiment 35: it wraps the
   desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/samples
   rail, the bench's scene centred as large as the viewport
   allows with the record button and the hint under it, a tools
   rail (table and graph/extraction panel buttons, instructions,
   a compact Orbi entry), and the bench's own data blocks
   re-homed as a panel: a dock beside the bench on desktop, a
   bottom sheet on mobile, holding the bench's readings table
   pane and its graph and extraction pane in their shipped
   order, the table and graph buttons opening the same dock on
   their own pane. The bench engine (LAB_FH, the fhI collector
   current model, the record path, the peak marking, the
   extraction and scoring) is not touched: every node the
   builder creates is only re-parented, never rebuilt, and every
   reading still lands in the same rows, graph, extraction and
   score through the same paint path. The samples rail lists
   only what the bench itself states openly and what the
   learner's own work shows (the sample label, its stated peak
   current, whether it is fitted, and its recorded point count
   and marked peak count): the rail never displays the hidden
   contact voltage or the accepted excitation energy. Every
   other experiment keeps the existing workspace exactly as it
   is, and leaving the lab removes the body class that scopes
   every style above, with no residue.
   ===================================================================== */
(function(){
var panel35=null,curSession35=null,railObs35=null,railRaf35=false,railSigCache35=null,railGatesEl35=null,railListEl35=null;
function L35(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L35(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is35Session(s){return !!(s&&s.exp&&s.exp.n===35&&s.bench&&s.bench.samples);}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#fhScene"),state:st.querySelector("#fhState"),
    tbl:st.querySelector("#fhTblPanel"),data:st.querySelector("#fhData"),
    hint:st.querySelector("#fhHint"),rec:st.querySelector("#fhRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function calcOf35(b){
  try{
    if(window.ORB_LAB_35&&typeof window.ORB_LAB_35.calc==="function")return window.ORB_LAB_35.calc(b);
  }catch(e){}
  return null;
}
function applyPanel35(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel35==="table"?"":"none";
  if(els.data)els.data.style.display=panel35==="graph"?"":"none";
  var dock=document.getElementById("fs35Dock"),main=document.getElementById("fs35Main"),
      scrim=document.getElementById("fs35Scrim"),bT=document.getElementById("fs35BtnTable"),
      bG=document.getElementById("fs35BtnGraph"),title=document.getElementById("fs35DockTitle");
  if(dock)dock.classList.toggle("open",!!panel35);
  if(main)main.classList.toggle("dock-open",!!panel35);
  if(scrim)scrim.classList.toggle("open",!!panel35);
  if(bT){bT.classList.toggle("on",panel35==="table");bT.setAttribute("aria-pressed",panel35==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel35==="graph");bG.setAttribute("aria-pressed",panel35==="graph"?"true":"false");}
  if(title)title.textContent=panel35==="table"?TT("جدول القراءات","Readings table"):panel35==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail35(){
  var s=curSession35;if(!s||!s.bench||!s.bench.samples)return;
  var b=s.bench;
  try{
    var c=calcOf35(b);if(!c)return;
    var prog=document.getElementById("fs35Prog");
    if(prog)prog.textContent=TT("نقاط العينة ","Sample points ")+NUM(c.rows)+" / "+NUM(14)+TT(" · قمم معلّمة "," · marked peaks ")+NUM(c.peaks)+" / "+NUM(2)+(c.ok?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig35=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.power?1:0)+"|"+(c.heat?1:0)
      +"|"+c.Vset+"|"+c.range+"|"+(c.overload?1:0)+"|"+c.current
      +"|"+c.rows+"|"+c.peaks+"|"+(c.ok?1:0)+"|"+c.completed
      +"|"+c.per.map(function(x){return x.rows+":"+x.peaks+":"+(x.ok?1:0);}).join(",");
    var gates=document.getElementById("fs35Gates");
    var list=document.getElementById("fs35Samples");
    var stand=document.getElementById("fs35Stand");
    var railStale35=railSig35!==railSigCache35||gates!==railGatesEl35||list!==railListEl35;
    if(gates&&railStale35){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :!c.power?[TT("المنصة مطفأة والعينة المركّبة ","The bench is off and the fitted sample is ")+c.sample+TT(" بتيار ذروة "," with a peak current of ")+c.I0+TT(" µA: شغّل الطاقة من مفتاح مصدر التسريع المتأرجح في المشهد، وتأكد أن سخّان الفرن يعمل، فمن غير طاقة لا تيار ولا قراءة ولا تسجيل"," µA: switch the power on at the rocker of the accelerating supply in the scene, and make sure the oven heater is on, for with no power there is no current, no reading and no recording"),false]
        :!c.heat?[TT("الطاقة تعمل وسخّان الفرن مطفأ: بخار الزئبق رقيق جدًا فانهار منحنى التيار إلى بضعة بالمئة، ولا قمة تُحدَّد على منحنى منهار والتسجيل مرفوض. اضغط جسم الفرن لتشغيل السخّان حتى يثخن البخار","The power is on and the oven heater is off: the mercury vapour is far too thin, so the current curve has collapsed to a few percent, no peak can be located on a collapsed curve, and recording is refused. Tap the oven body to switch the heater on so the vapour thickens"),false]
        :c.overload?[TT("جهد التسريع ","The accelerating voltage ")+c.Vset.toFixed(1)+TT(" V فوق مدى الفولتميتر المختار "," V is above the selected voltmeter range ")+c.range+TT(" V والإبرة مثبتة عند نهاية التدريج، والإبرة المثبتة ليست قراءة والتسجيل مرفوض: اضغط جسم الفولتميتر لتبديل مداه حتى تقع الإبرة داخل التدريج"," V and the needle is pinned at full scale, and a pinned needle is not a reading and recording is refused: tap the voltmeter body to switch its range until the needle is on scale"),false]
        :c.ok?[TT("استخراج عينة ","The extraction of sample ")+c.sample+TT(" مكتمل من نقاطك: افتح لوحة الرسم والاستخراج واقرأ طاقة الإثارة من أرقامك واضغط زر الإنهاء فيها، أو واصل التسجيل بخطوات أدق حول القمم لتقوية منحنىك"," is complete from your points: open the graph and extraction panel, read the excitation energy from your numbers, and press the finish button in it, or keep recording at finer steps around the peaks to strengthen your curve"),true]
        :[TT("المنحنى حي عند جهد تسريع ","The curve is live at an accelerating voltage of ")+c.Vset.toFixed(1)+TT(" V وتيار مجمّع واقف "," V and a standing collector current of ")+c.current.toFixed(2)+TT(" µA: اضبط الجهد بسحب مقبض مصدر التسريع بحركة دائرية ثم اضغط زر التسجيل فيُلتقط الجهد المضبوط وتيار العدّاد الواقف نفسهما، بخطوات 0.5 V للمسح و0.1 V حول القمم والهبوطات"," µA: set the voltage by dragging the knob of the accelerating supply in a circle, then press the record button so the set voltage and the standing meter current themselves are captured, in 0.5 V steps for the sweep and 0.1 V steps around the peaks and dips"),true];
      var grows=[
        phaseGate,
        [(c.power&&c.heat)?TT("طاقة المنصة وسخّان الفرن يعملان: بخار الزئبق كثيف والمنحنى بكامل ارتفاعه، والفولتميتر وعدّاد تيار المجمّع يعملان، وتيار ذروة العينة المعلن ","The bench power and the oven heater are on: the mercury vapour is dense and the curve is at its full height, and the voltmeter and collector current meter work, and the stated peak current of the sample is ")+c.I0+" µA"
          :TT("المنحنى غائب أو منهار: لا قياس ولا تسجيل حتى تعمل الطاقة من مفتاح المصدر والسخّان من ضغط جسم الفرن معًا، ونقاطك المسجلة محفوظة كما هي","The curve is absent or collapsed: no measurement and no recording until the power from the supply rocker and the heater from tapping the oven body are both on, and your recorded points are kept as they are"),c.power&&c.heat],
        [(c.rows>=14&&c.peaks>=2)?TT("نقاط هذه العينة: ","Points of this sample: ")+NUM(c.rows)+TT(" وقممها المعلّمة "," and its marked peaks ")+NUM(c.peaks)+TT(" (بلغت الأربع عشرة نقطة والقمّتين المطلوبتين لفتح الرسم والاستخراج)"," (the required fourteen points and two peaks are reached, opening the graph and extraction)")
          :TT("نقاط هذه العينة: ","Points of this sample: ")+NUM(c.rows)+TT(" من 14 على الأقل وقممها المعلّمة "," of at least 14, and its marked peaks ")+NUM(c.peaks)+TT(" من قمّتين على الأقل بهبوط حقيقي بينهما لفتح الرسم والاستخراج، فامسح حتى 15 V وأضف نقاطًا بخطوات 0.1 V حول كل قمة"," of at least two with a real dip between them to open the graph and extraction, so sweep to 15 V and add points at 0.1 V steps around each peak"),c.rows>=14&&c.peaks>=2],
        [TT("كل نقطة مسجلة تدخل الرسم وتعليم القمم: بوابات المنصة ترفض التسجيل والطاقة أو السخّان مطفأ أو الفولتميتر فوق مداه قبل أن يقع، فلا نقاط مستبعدة في جدولك، وتسجيل جهد مسجل من قبل يحدّث نقطته نفسها. النقاط التي لا تعلّم قمّتين بهبوط حقيقي بينهما تُسمّى في لوحة الرسم والاستخراج بما ينقصها","Every recorded point enters the graph and the peak marking: the bench gates refuse recording while the power or the heater is off or the voltmeter is above its range before it lands, so there are no excluded points in your table, and recording an already recorded voltage updates its own point. Points that do not mark two peaks with a real dip between them are named in the graph and extraction panel by what they are missing"),true],
        [c.ok?TT("استخراجك من نقاطك: متوسط تباعد القمم ","Your extraction from your points: mean peak spacing ")+(c.spacingHat!=null?c.spacingHat.toFixed(2):"")+TT(" V، فطاقة إثارتك "," V, so your excitation energy is ")+(c.spacingHat!=null?c.spacingHat.toFixed(2):"")+TT(" eV من قمم علّمتها المنصة من بياناتك نفسها"," eV, from peaks the bench marked from your own data")
          :TT("طاقة الإثارة تظهر في لوحة الرسم والاستخراج بعد 14 نقطة على الأقل وقمّتين معلّمتين بهبوط حقيقي بينهما لهذه العينة، وتُكشف القيمة المقبولة هناك فقط","The excitation energy appears in the graph and extraction panel once this sample has at least 14 points and two marked peaks with a real dip between them, and the accepted value is revealed there only"),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج، والعينة المعتمدة هي المركّبة الآن","Finishing is from the graph and extraction panel, and the adopted sample is the one fitted now")
          :TT("الإنهاء مقفل حتى يكتمل استخراج العينة المركّبة بأربع عشرة نقطة على الأقل وقمّتين معلّمتين","Finishing is locked until the extraction of the fitted sample is complete with at least fourteen points and two marked peaks"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs35-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale35){
      var html="";
      c.per.forEach(function(x){
        var st=x.ok?TT("مكتملة ✓","complete ✓"):x.rows?TT("نقاط "+NUM(x.rows)+" من 14 · قمم "+NUM(x.peaks)+" من 2","points "+NUM(x.rows)+" of 14 · peaks "+NUM(x.peaks)+" of 2"):TT("لا نقاط بعد","no points yet");
        html+='<div class="fs35-lrow"><span class="grow">'+TT("عينة ","Sample ")+x.name+(x.k===c.ix?TT(" · المركّبة الآن"," · fitted now"):"")
          +TT(" · تيار ذروتها "," · its peak current ")+x.I0+" µA"
          +TT(" · نقاطها "," · its points ")+NUM(x.rows)
          +'</span><span class="fs35-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs35-lnote">'+TT("اضغط عينة على صينية المشهد لتركيبها، ونقاط كل عينة ورسمها واستخراجها محفوظة كما تركتها عند التبديل، وإكمال أي عينة واحدة بأربع عشرة نقطة على الأقل وقمّتين معلّمتين يكفي هدف التجربة. جهد تلامس كل عينة مخفي ويزيح قممها كلها معًا، وطاقة الإثارة المقبولة مخفية حتى الاستخراج.","Tap a sample on the scene tray to fit it; the points, graph and extraction of every sample are preserved exactly as you left them when you switch, and completing any one sample with at least fourteen points and two marked peaks is enough for the goal of the experiment. The contact voltage of every sample is hidden and shifts all its peaks together, and the accepted excitation energy is hidden until the extraction.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :!c.power?TT("المنصة مطفأة وتشغيل الطاقة","the bench off, switching the power on")
        :!c.heat?TT("السخّان مطفأ والمنحنى منهار","the heater off and the curve collapsed")
        :c.overload?TT("الفولتميتر فوق مداه","the voltmeter above its range")
        :c.ok?TT("الاستخراج مكتمل والإنهاء من لوحته","the extraction complete, finishing from its panel")
        :TT("مسح الجهد وتسجيل النقاط","sweeping the voltage and recording points");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("العينة المركّبة: ","Fitted sample: ")+"<b>"+c.sample+"</b>"
        +TT(" · تيار ذروتها "," · its peak current ")+'<b dir="ltr">'+c.I0+" µA</b><br>"
        +TT("الطاقة: ","Power: ")+"<b>"+(c.power?TT("تعمل","on"):TT("مطفأة","off"))+"</b>"
        +TT(" · سخّان الفرن: "," · oven heater: ")+"<b>"+(c.heat?TT("يعمل","on"):TT("مطفأ","off"))+"</b>"
        +TT(" · جهد التسريع "," · accelerating voltage ")+'<b dir="ltr">'+c.Vset.toFixed(1)+" V</b>"
        +TT(" · مدى الفولتميتر "," · voltmeter range ")+'<b dir="ltr">'+c.range+" V</b><br>"
        +TT("تيار المجمّع الواقف ","The standing collector current is ")+'<b dir="ltr">'+c.current.toFixed(2)+" µA</b>"
        +TT(" · نقاط هذه العينة: "," · points of this sample: ")+"<b>"+NUM(c.rows)+"</b>"
        +TT(" · قممها المعلّمة "," · its marked peaks ")+"<b>"+NUM(c.peaks)+"</b>"
        +TT(" · عينات مكتملة "," · completed samples ")+"<b>"+NUM(c.completed)+"</b>"
        +(c.ok?("<br>"+TT("متوسط تباعد قممك: ","Your mean peak spacing: ")+'<b dir="ltr">'+(c.spacingHat!=null?c.spacingHat.toFixed(2):"")+" V</b>"+TT(" · طاقة إثارتك "," · your excitation energy ")+'<b dir="ltr">'+(c.spacingHat!=null?c.spacingHat.toFixed(2):"")+" eV</b>"):"")
        +"</p>";
    }
    if(railStale35){railSigCache35=railSig35;railGatesEl35=gates;railListEl35=list;}
    var badge=document.getElementById("fs35TblCount");
    if(badge)badge.textContent=NUM(c.rows);
  }catch(e){}
}
function openOrbi35(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs35(session){
  curSession35=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs35-shell")){refreshRail35();return;}
  panel35=null;
  document.body.classList.add("fs35");
  stage.classList.add("fs35-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs35-shell";
  var top=document.createElement("div");top.className="fs35-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs35-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs35-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs35-prog";prog.id="fs35Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs35-main";main.id="fs35Main";
  var railS=document.createElement("aside");railS.className="fs35-rail fs35-rail-stage";
  var card1=document.createElement("div");card1.className="fs35-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs35Gates";gates.className="fs35-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs35-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات أنابيب الزئبق الثلاث","The three mercury tube samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs35Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs35-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs35Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs35-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs35-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs35-rail fs35-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs35-tool";bT.id="fs35BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs35-badge";badge.id="fs35TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel35=panel35==="table"?null:"table";applyPanel35();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs35-tool";bG.id="fs35BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel35=panel35==="graph"?null:"graph";applyPanel35();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs35-orbi";orbi.id="fs35OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs35-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi35;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs35-dock";dock.id="fs35Dock";
  var dhead=document.createElement("div");dhead.className="fs35-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs35DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs35-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel35=null;applyPanel35();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs35-dock-body";dbody.id="fs35DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel35=null;applyPanel35();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs35-scrim";scrim.id="fs35Scrim";
  scrim.onclick=function(){panel35=null;applyPanel35();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel35();
  refreshRail35();
  if(railObs35){try{railObs35.disconnect();}catch(e){}railObs35=null;}
  if(window.MutationObserver){
    railObs35=new MutationObserver(function(){
      if(railRaf35)return;railRaf35=true;
      requestAnimationFrame(function(){railRaf35=false;refreshRail35();});
    });
    if(els.state)railObs35.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs35.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs35.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs35.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown35(){
  document.body.classList.remove("fs35");
  panel35=null;curSession35=null;railSigCache35=null;railGatesEl35=null;railListEl35=null;
  if(railObs35){try{railObs35.disconnect();}catch(e){}railObs35=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel35){panel35=null;applyPanel35();}
});
if(window.MutationObserver){
  var shellObs35=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs35"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#fhScene")&&!st.querySelector(".fs35-shell")&&curSession35)applyFs35(curSession35);
    }catch(e){}
  });
  var stageRootFs35=document.getElementById("expStage");
  if(stageRootFs35)shellObs35.observe(stageRootFs35,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs35=applyWorkspace;
    applyWorkspace=function(session){
      if(is35Session(session)){try{applyFs35(session);return;}catch(e){}}
      return prevWs35.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep35=showExpStep;
    showExpStep=function(step){var r=prevStep35.apply(this,arguments);try{if(step!=="lab")teardown35();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr35=showScreen;
    showScreen=function(id){var r=prevScr35.apply(this,arguments);try{if(id!=="scr-exp")teardown35();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns35=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns35.apply(this,arguments);try{teardown35();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs35=openExp;
    openExp=function(n){var r=prevOpenFs35.apply(this,arguments);try{if(+n!==35)teardown35();}catch(e){}return r;};
  }
}catch(e){}
})();
