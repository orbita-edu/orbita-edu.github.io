
"use strict";
/* =====================================================================
   Exp 34 ONLY (Lab System V2, thirty-sixth conversion and the
   second of the modern physics specialty): the fullscreen
   workspace, mirroring the shipped shells of the converted
   benches. Additive and confined to experiment 34: it wraps the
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
   their own pane. The bench engine (LAB_EMR, the emD beam
   model, the record path, the extraction and scoring) is not
   touched: every node the builder creates is only re-parented,
   never rebuilt, and every reading still lands in the same
   rows, graph, extraction and score through the same paint
   path. The samples rail lists only what the bench itself
   states openly and what the learner's own work shows (the
   sample label, its stated current and field, whether it is
   fitted, and its recorded row count and voltage span): the
   rail never displays the accepted e/m or the true beam
   diameter, and never how close the standing marker is to the
   far edge. Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes the
   body class that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel34=null,curSession34=null,railObs34=null,railRaf34=false,railSigCache34=null,railGatesEl34=null,railListEl34=null;
function L34(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L34(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is34Session(s){return !!(s&&s.exp&&s.exp.n===34&&s.bench&&s.bench.samples);}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#emScene"),state:st.querySelector("#emState"),
    tbl:st.querySelector("#emTblPanel"),data:st.querySelector("#emData"),
    hint:st.querySelector("#emHint"),rec:st.querySelector("#emRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function exOf34(b){
  try{
    if(window.ORB_LAB_34&&typeof window.ORB_LAB_34.extract==="function")return window.ORB_LAB_34.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf34(b){
  try{
    if(window.ORB_LAB_34&&typeof window.ORB_LAB_34.calc==="function")return window.ORB_LAB_34.calc(b);
  }catch(e){}
  return null;
}
function gateOf34(s){
  try{
    if(window.ORB_LAB_34&&typeof window.ORB_LAB_34.gateKey==="function")return window.ORB_LAB_34.gateKey(s);
  }catch(e){}
  return null;
}
function applyPanel34(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel34==="table"?"":"none";
  if(els.data)els.data.style.display=panel34==="graph"?"":"none";
  var dock=document.getElementById("fs34Dock"),main=document.getElementById("fs34Main"),
      scrim=document.getElementById("fs34Scrim"),bT=document.getElementById("fs34BtnTable"),
      bG=document.getElementById("fs34BtnGraph"),title=document.getElementById("fs34DockTitle");
  if(dock)dock.classList.toggle("open",!!panel34);
  if(main)main.classList.toggle("dock-open",!!panel34);
  if(scrim)scrim.classList.toggle("open",!!panel34);
  if(bT){bT.classList.toggle("on",panel34==="table");bT.setAttribute("aria-pressed",panel34==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel34==="graph");bG.setAttribute("aria-pressed",panel34==="graph"?"true":"false");}
  if(title)title.textContent=panel34==="table"?TT("جدول القراءات","Readings table"):panel34==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail34(){
  var s=curSession34;if(!s||!s.bench||!s.bench.samples)return;
  var b=s.bench;
  try{
    var c=calcOf34(b);if(!c)return;
    var prog=document.getElementById("fs34Prog");
    if(prog)prog.textContent=TT("صفوف العينة ","Sample rows ")+NUM(c.rows)+" / "+NUM(4)+TT(" · مدى الجهد "," · voltage span ")+NUM(c.span)+" / "+NUM(120)+" V"+(c.ok?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig34=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.power?1:0)+"|"+(c.heater?1:0)
      +"|"+c.Vset+"|"+c.range+"|"+(c.overload?1:0)+"|"+c.marker
      +"|"+c.rows+"|"+c.span+"|"+(c.ok?1:0)+"|"+c.completed
      +"|"+c.per.map(function(x){return x.rows+":"+x.span+":"+(x.ok?1:0);}).join(",");
    var gates=document.getElementById("fs34Gates");
    var list=document.getElementById("fs34Samples");
    var stand=document.getElementById("fs34Stand");
    var railStale34=railSig34!==railSigCache34||gates!==railGatesEl34||list!==railListEl34;
    if(gates&&railStale34){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :!c.power?[TT("المنصة مطفأة والعينة المركّبة ","The bench is off and the fitted sample is ")+c.sample+TT(" عند "," at ")+c.I.toFixed(2)+TT(" A: شغّل الطاقة من مفتاح مصدر التسريع المتأرجح في المشهد، وتأكد أن سخّان المسدس يعمل، فمن غير طاقة لا شعاع ولا قياس ولا تسجيل"," A: switch the power on at the rocker of the accelerating supply in the scene, and make sure the gun heater is on, for with no power there is no beam, no measurement and no recording"),false]
        :!c.heater?[TT("الطاقة تعمل وسخّان المسدس مطفأ: الكاثود بارد فلا شعاع في الأنبوبة ولا قطر يُقاس والتسجيل مرفوض. اضغط جسم المسدس الإلكتروني لتشغيل السخّان حتى يظهر الشعاع","The power is on and the gun heater is off: the cathode is cold, so there is no beam in the tube, no diameter to measure, and recording is refused. Tap the body of the electron gun to switch the heater on so the beam appears"),false]
        :c.overload?[TT("جهد التسريع ","The accelerating voltage ")+c.Vset+TT(" V فوق مدى الفولتميتر المختار "," V is above the selected voltmeter range ")+c.range+TT(" V والإبرة مثبتة عند نهاية التدريج، والإبرة المثبتة ليست قراءة والتسجيل مرفوض: اضغط جسم الفولتميتر لتبديل مداه حتى تقع الإبرة داخل التدريج"," V and the needle is pinned at full scale, and a pinned needle is not a reading and recording is refused: tap the voltmeter body to switch its range until the needle is on scale"),false]
        :c.ok?[TT("استخراج عينة ","The extraction of sample ")+c.sample+TT(" مكتمل من صفوفك: افتح لوحة الرسم والاستخراج واقرأ متوسط e/m وقيمة الميل من أرقامك واضغط زر الإنهاء فيها، أو واصل التسجيل عند جهود جديدة لتقوية المسح"," is complete from your rows: open the graph and extraction panel, read the mean e/m and the slope value from your numbers, and press the finish button in it, or keep recording at new voltages to strengthen the sweep"),true]
        :[TT("الشعاع ظاهر عند جهد ","The beam shows at a voltage of ")+c.Vset+TT(" V ومجال العينة الثابت "," V and the fixed sample field ")+c.B.toFixed(2)+TT(" mT: اسحب علامة القياس بيدك على مسطرة الأنبوبة حتى يجلس خطها على الحافة البعيدة لدائرة الشعاع، الحافة المقابلة لنقطة الدخول، ثم اضغط زر التسجيل فيُلتقط الجهد المضبوط والقطر الواقف نفسهما"," mT: drag the measuring marker by hand along the tube ruler until its line sits on the far edge of the beam circle, the edge opposite the entry point, then press the record button so the set voltage and the standing diameter themselves are captured"),true];
      var grows=[
        phaseGate,
        [(c.power&&c.heater)?TT("طاقة المنصة وسخّان المسدس يعملان: الشعاع ظاهر في الأنبوبة والفولتميتر ولوحة مصدر الملفات يعملان، ومجال العينة ","The bench power and the gun heater are on: the beam shows in the tube and the voltmeter and coil source panel work, and the sample field is ")+c.B.toFixed(2)+TT(" mT من الثابت المعلن 0.80 mT/A في تيار العينة "," mT from the stated constant 0.80 mT/A times the sample current ")+c.I.toFixed(2)+" A"
          :TT("الشعاع غائب: لا قياس ولا تسجيل حتى تعمل الطاقة من مفتاح المصدر والسخّان من ضغط المسدس معًا، وصفوفك المسجلة محفوظة كما هي","The beam is absent: no measurement and no recording until the power from the supply rocker and the heater from tapping the gun are both on, and your recorded rows are kept as they are"),c.power&&c.heater],
        [(c.rows>=4&&c.span>=120)?TT("صفوف هذه العينة: ","Rows of this sample: ")+NUM(c.rows)+TT(" بمدى جهد "," spanning ")+NUM(c.span)+TT(" V (بلغت الأربعة صفوف والمدى 120 V المطلوبين لفتح الرسم والاستخراج)"," V (the required four rows and 120 V span are reached, opening the graph and extraction)")
          :TT("صفوف هذه العينة: ","Rows of this sample: ")+NUM(c.rows)+TT(" من 4 على الأقل بمدى جهد "," of at least 4, with a voltage span of ")+NUM(c.span)+TT(" V من 120 V على الأقل لفتح الرسم والاستخراج، فوزّع جهودك على المدى من 100 إلى 300 V"," V of at least 120 V to open the graph and extraction, so spread your voltages over the range from 100 to 300 V"),c.rows>=4&&c.span>=120],
        [TT("كل صف مسجل يدخل الاستخراج: بوابات المنصة ترفض التسجيل والطاقة أو السخّان مطفأ أو الفولتميتر فوق مداه قبل أن يقع، فلا صفوف مستبعدة في جدولك، وتسجيل جهد مسجل من قبل يحدّث صفه نفسه","Every recorded row enters the extraction: the bench gates refuse recording while the power or the heater is off or the voltmeter is above its range before it lands, so there are no excluded rows in your table, and recording an already recorded voltage updates its own row"),true],
        [c.ok?TT("استخراجك من صفوفك: متوسط e/m ","Your extraction from your rows: mean e/m ")+(c.meanHat!=null?c.meanHat.toFixed(4):"")+TT(" ×10¹¹ C/kg، وقيمة الميل "," x10^11 C/kg, and the slope value ")+(c.slopeHat!=null?c.slopeHat.toFixed(4):"")+TT(" ×10¹¹ C/kg من خط مربع نصف القطر مقابل الجهد عند المجال الثابت"," x10^11 C/kg from the radius squared against voltage line at the fixed field")
          :TT("قيمتا e/m تظهران في لوحة الرسم والاستخراج بعد أربعة صفوف على الأقل بمدى 120 V لهذه العينة، وتُكشف القيمة المقبولة هناك فقط","The two e/m values appear in the graph and extraction panel once this sample has at least four rows spanning 120 V, and the accepted value is revealed there only"),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج، والعينة المعتمدة هي المركّبة الآن","Finishing is from the graph and extraction panel, and the adopted sample is the one fitted now")
          :TT("الإنهاء مقفل حتى يكتمل استخراج العينة المركّبة بأربعة صفوف على الأقل بمدى 120 V","Finishing is locked until the extraction of the fitted sample is complete with at least four rows spanning 120 V"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs34-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale34){
      var html="";
      c.per.forEach(function(x){
        var st=x.ok?TT("مكتملة ✓","complete ✓"):x.rows?TT("صفوف "+NUM(x.rows)+" من 4 · مدى "+NUM(x.span)+" V","rows "+NUM(x.rows)+" of 4 · span "+NUM(x.span)+" V"):TT("لا صفوف بعد","no rows yet");
        html+='<div class="fs34-lrow"><span class="grow">'+TT("عينة ","Sample ")+x.name+(x.k===c.ix?TT(" · المركّبة الآن"," · fitted now"):"")
          +TT(" · تيارها "," · its current ")+x.I.toFixed(2)+" A"+TT(" · مجالها "," · its field ")+x.B.toFixed(2)+" mT"
          +TT(" · صفوفها "," · its rows ")+NUM(x.rows)
          +'</span><span class="fs34-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs34-lnote">'+TT("اضغط عينة على صينية المشهد لتركيبها، وصفوف كل عينة ورسمها واستخراجها محفوظة كما تركتها عند التبديل، وإكمال أي عينة واحدة بأربعة صفوف على الأقل بمدى 120 V يكفي هدف التجربة. قيمة e/m المقبولة مخفية حتى الاستخراج.","Tap a sample on the scene tray to fit it; the rows, graph and extraction of every sample are preserved exactly as you left them when you switch, and completing any one sample with at least four rows spanning 120 V is enough for the goal of the experiment. The accepted e/m is hidden until the extraction.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :!c.power?TT("المنصة مطفأة وتشغيل الطاقة","the bench off, switching the power on")
        :!c.heater?TT("السخّان مطفأ ولا شعاع","the heater off and no beam")
        :c.overload?TT("الفولتميتر فوق مداه","the voltmeter above its range")
        :c.ok?TT("الاستخراج مكتمل والإنهاء من لوحته","the extraction complete, finishing from its panel")
        :TT("قياس قطر الدائرة وتسجيل الصف","measuring the circle diameter and recording the row");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("العينة المركّبة: ","Fitted sample: ")+"<b>"+c.sample+"</b>"
        +TT(" · تيارها "," · its current ")+'<b dir="ltr">'+c.I.toFixed(2)+" A</b>"
        +TT(" · مجالها "," · its field ")+'<b dir="ltr">'+c.B.toFixed(2)+" mT</b><br>"
        +TT("الطاقة: ","Power: ")+"<b>"+(c.power?TT("تعمل","on"):TT("مطفأة","off"))+"</b>"
        +TT(" · السخّان: "," · heater: ")+"<b>"+(c.heater?TT("يعمل","on"):TT("مطفأ","off"))+"</b>"
        +TT(" · جهد التسريع "," · accelerating voltage ")+'<b dir="ltr">'+c.Vset+" V</b>"
        +TT(" · مدى الفولتميتر "," · voltmeter range ")+'<b dir="ltr">'+c.range+" V</b><br>"
        +TT("علامة القياس واقفة عند قطر ","The marker stands at a diameter of ")+'<b dir="ltr">'+c.marker.toFixed(1)+" mm</b>"
        +TT(" · صفوف هذه العينة: "," · rows of this sample: ")+"<b>"+NUM(c.rows)+"</b>"
        +TT(" · مدى جهدها "," · their span ")+"<b>"+NUM(c.span)+" V</b>"
        +TT(" · عينات مكتملة "," · completed samples ")+"<b>"+NUM(c.completed)+"</b>"
        +(c.ok?("<br>"+TT("متوسط e/m الذي قسته: ","Your mean e/m: ")+'<b dir="ltr">'+(c.meanHat!=null?c.meanHat.toFixed(4):"")+" ×10¹¹ C/kg</b>"+TT(" · قيمة الميل "," · slope value ")+'<b dir="ltr">'+(c.slopeHat!=null?c.slopeHat.toFixed(4):"")+" ×10¹¹ C/kg</b>"):"")
        +"</p>";
    }
    if(railStale34){railSigCache34=railSig34;railGatesEl34=gates;railListEl34=list;}
    var badge=document.getElementById("fs34TblCount");
    if(badge)badge.textContent=NUM(c.rows);
  }catch(e){}
}
function openOrbi34(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs34(session){
  curSession34=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs34-shell")){refreshRail34();return;}
  panel34=null;
  document.body.classList.add("fs34");
  stage.classList.add("fs34-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs34-shell";
  var top=document.createElement("div");top.className="fs34-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs34-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs34-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs34-prog";prog.id="fs34Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs34-main";main.id="fs34Main";
  var railS=document.createElement("aside");railS.className="fs34-rail fs34-rail-stage";
  var card1=document.createElement("div");card1.className="fs34-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs34Gates";gates.className="fs34-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs34-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات تيار الملفات الثلاث","The three coil current samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs34Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs34-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs34Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs34-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs34-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs34-rail fs34-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs34-tool";bT.id="fs34BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs34-badge";badge.id="fs34TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel34=panel34==="table"?null:"table";applyPanel34();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs34-tool";bG.id="fs34BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel34=panel34==="graph"?null:"graph";applyPanel34();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs34-orbi";orbi.id="fs34OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs34-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi34;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs34-dock";dock.id="fs34Dock";
  var dhead=document.createElement("div");dhead.className="fs34-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs34DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs34-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel34=null;applyPanel34();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs34-dock-body";dbody.id="fs34DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel34=null;applyPanel34();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs34-scrim";scrim.id="fs34Scrim";
  scrim.onclick=function(){panel34=null;applyPanel34();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel34();
  refreshRail34();
  if(railObs34){try{railObs34.disconnect();}catch(e){}railObs34=null;}
  if(window.MutationObserver){
    railObs34=new MutationObserver(function(){
      if(railRaf34)return;railRaf34=true;
      requestAnimationFrame(function(){railRaf34=false;refreshRail34();});
    });
    if(els.state)railObs34.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs34.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs34.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs34.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown34(){
  document.body.classList.remove("fs34");
  panel34=null;curSession34=null;railSigCache34=null;railGatesEl34=null;railListEl34=null;
  if(railObs34){try{railObs34.disconnect();}catch(e){}railObs34=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel34){panel34=null;applyPanel34();}
});
if(window.MutationObserver){
  var shellObs34=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs34"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#emScene")&&!st.querySelector(".fs34-shell")&&curSession34)applyFs34(curSession34);
    }catch(e){}
  });
  var stageRootFs34=document.getElementById("expStage");
  if(stageRootFs34)shellObs34.observe(stageRootFs34,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs34=applyWorkspace;
    applyWorkspace=function(session){
      if(is34Session(session)){try{applyFs34(session);return;}catch(e){}}
      return prevWs34.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep34=showExpStep;
    showExpStep=function(step){var r=prevStep34.apply(this,arguments);try{if(step!=="lab")teardown34();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr34=showScreen;
    showScreen=function(id){var r=prevScr34.apply(this,arguments);try{if(id!=="scr-exp")teardown34();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns34=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns34.apply(this,arguments);try{teardown34();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs34=openExp;
    openExp=function(n){var r=prevOpenFs34.apply(this,arguments);try{if(+n!==34)teardown34();}catch(e){}return r;};
  }
}catch(e){}
})();
