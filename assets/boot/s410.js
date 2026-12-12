
"use strict";
/* =====================================================================
   Exp 60 ONLY (Lab System V2, forty-sixth conversion and the
   twelfth and last of the modern physics specialty): the
   fullscreen workspace, mirroring the shipped shells of the
   converted benches. Additive and confined to experiment 60: it
   wraps the desktop workspace hook so that, for this bench alone,
   the stage is rebuilt as a fullscreen three-zone workspace: a
   slim top bar (exit, title, counted chip), a stage/gates/plan
   rail, the bench's plan chips, scene, coincidence counter panel,
   stopwatch and record button centred in the bench's own order
   with the hint under them, a tools rail (table and
   graph/extraction panel buttons, instructions, a compact Orbi
   entry), and the bench's own data blocks re-homed as a panel:
   a dock beside the bench on desktop, a bottom sheet on mobile,
   holding the bench's counts table pane and its graph and
   extraction pane in their shipped order, the table and graph
   buttons opening the same dock on their own pane. The bench
   engine (LAB_BL, the coincidence model, the record gates, the
   extraction and scoring) is not touched: every node the builder
   creates is only re-parented, never rebuilt, and every count
   still lands in the same records, graph, extraction and score
   through the same paint path. The rail lists the ten counts of
   the measurement plan, showing only what the bench itself
   states openly and what the learner's own work shows (the
   setting name and its two stated angles, whether it is being
   counted now, and whether its count is recorded); the session
   parameters are never shown. Every other experiment keeps the
   existing workspace exactly as it is, and leaving the lab
   removes the body class that scopes every style above, with no
   residue.
   ===================================================================== */
(function(){
var panel60=null,curSession60=null,railObs60=null,railRaf60=false,railSigCache60=null,railGatesEl60=null,railListEl60=null;
function L60(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L60(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is60Session(s){return !!(s&&s.exp&&s.exp.n===60&&s.bench&&Array.isArray(s.bench.coinc));}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#blScene"),state:st.querySelector("#blState"),
    chips:st.querySelector("#blPlan"),
    panel:st.querySelector("#blPanel"),sw:st.querySelector("#blSw"),rec:st.querySelector("#blRec"),
    tblBtn:st.querySelector("#blTblBtn"),
    tbl:st.querySelector("#blTblPanel"),dataBelow:st.querySelector("#blDataBelow"),
    hint:st.querySelector("#blHint"),
    instr:st.querySelector("#labInstrBtn")};
}
function calcOf60(b){
  try{
    if(window.ORB_LAB_60&&typeof window.ORB_LAB_60.calc==="function")return window.ORB_LAB_60.calc(b);
  }catch(e){}
  return null;
}
function applyPanel60(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel60==="table"?"":"none";
  if(els.dataBelow)els.dataBelow.style.display=panel60==="graph"?"":"none";
  var dock=document.getElementById("fs60Dock"),main=document.getElementById("fs60Main"),
      scrim=document.getElementById("fs60Scrim"),bT=document.getElementById("fs60BtnTable"),
      bG=document.getElementById("fs60BtnGraph"),title=document.getElementById("fs60DockTitle");
  if(dock)dock.classList.toggle("open",!!panel60);
  if(main)main.classList.toggle("dock-open",!!panel60);
  if(scrim)scrim.classList.toggle("open",!!panel60);
  if(bT){bT.classList.toggle("on",panel60==="table");bT.setAttribute("aria-pressed",panel60==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel60==="graph");bG.setAttribute("aria-pressed",panel60==="graph"?"true":"false");}
  if(title)title.textContent=panel60==="table"?TT("جدول القراءات","Readings table"):panel60==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail60(){
  var s=curSession60;if(!s||!s.bench||!Array.isArray(s.bench.coinc))return;
  var b=s.bench;
  try{
    var c=calcOf60(b);if(!c)return;
    var prog=document.getElementById("fs60Prog");
    if(prog)prog.textContent=TT("عدّات ","counts ")+NUM(c.done)+"/"+NUM(10)
      +(c.ok?TT(" · اكتملت الخطة"," · plan complete"):"");
    var railSig60=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+(c.power?1:0)
      +"|"+c.mode+"|"+c.aA+"|"+c.aB+"|"+(c.turning?1:0)
      +"|"+(c.singA?1:0)+"|"+(c.singB?1:0)+"|"+c.doneC+"|"+(c.ok?1:0)
      +"|"+c.perSetting.map(function(x){return x.done?1:0;}).join(",");
    var gates=document.getElementById("fs60Gates");
    var list=document.getElementById("fs60Lines");
    var stand=document.getElementById("fs60Stand");
    var railStale60=railSig60!==railSigCache60||gates!==railGatesEl60||list!==railListEl60;
    var miss=[];
    if(!c.singA)miss.push(TT("عدّ مفردات أ","the singles count at A"));
    if(!c.singB)miss.push(TT("عدّ مفردات ب","the singles count at B"));
    if(c.doneC<8)miss.push(TT("عدّات التوافقات: ","coincidence counts: ")+NUM(c.doneC)+TT(" من "," of ")+NUM(8));
    var curName=c.mode==="sA"?TT("مفردات أ وحدها","singles at A alone")
      :c.mode==="sB"?TT("مفردات ب وحدها","singles at B alone")
      :c.curTag?TT("إعداد ","setting ")+c.curTag
      :TT("زاويتان خارج الخطة","angles off the plan");
    if(gates&&railStale60){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :!c.power?[TT("الطاقة مطفأة والعدّادات مظلمة ولا تسجيل: اضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد لتشغيلها، فمن غير طاقة لا مصدر أزواج ولا عدّ","The power is off, the counters are dark and there is no recording: tap the power rocker on the control deck at the foot of the scene to switch it on, for with no power there is no pair source and no counting"),false]
        :c.ok?[TT("اكتملت خطة القياس بعدّاتها العشرة: افتح لوحة الرسم والاستخراج واقرأ ارتباطاتك الأربع وقيمتك S من معدلاتك واضغط زر الإنهاء فيها","The measurement plan is complete with its ten counts: open the graph and extraction panel, read your four correlations and your value S from your rates, and press the finish button in it"),true]
        :c.turning?[TT("المحلّلان يدوران الآن نحو الزاويتين المضبوطتين: انتظر حتى يستقر قرصاهما على التدريج المطبوع، فالعدّ يُسجَّل بالزاوية التي بلغها القرص فعلًا","The analysers are turning to the set angles: wait until their discs settle on the printed scale, for the count is recorded at the angle the disc actually reached"),true]
        :[TT("الطاقة تعمل والإعداد الحالي ","The power is on and the current setting is ")+curName+TT(" بزاويتين واقفتين أ "," with standing angles A ")+c.discA.toFixed(1)+"°"+TT(" وب "," and B ")+c.discB.toFixed(1)+"°"+TT(": عدّ الفترة المعلنة كاملة 20 ثانية بساعة الإيقاف ثم أوقفها وسجّل العدّ"," : count the full stated interval of 20 s with the stopwatch, then stop it and record the count"),true];
      var grows=[
        phaseGate,
        [c.power?TT("الطاقة تعمل ومصدر الأزواج والعدّادات حيّة، وزاويتا كل إعداد وفترة العدّ المعلنة 20 ثانية معلنة على المنصة، ولا عينة هنا: الارتباط الذي تقيسه ضد الحد الكلاسيكي 2","The power is on, the pair source and the counters are live, the two angles of every setting and the stated counting interval of 20 s are stated on the bench, and there is no sample here: the correlation you measure is set against the classical bound of 2")
          :TT("لا عدّ ولا تسجيل حتى تعمل الطاقة، وعدّاتك المسجلة محفوظة كما هي","No counting and no recording until the power is on, and your recorded counts are kept as they are"),c.power],
        [TT("خطة القياس معلنة كلها: مفردات كل محطة وحدها، ثم التوافقات عند أ 0 و45 درجة ضد ب 22.5 و67.5 درجة وعموديتيهما (ب زائد 90 درجة)، وكل عدّ على الفترة الكاملة نفسها","The whole measurement plan is stated: singles at each station alone, then coincidences at A 0 and 45 degrees against B 22.5 and 67.5 degrees and their perpendiculars (B plus 90 degrees), every count over the same full interval"),true],
        [(c.singA&&c.singB)?TT("عدّا المفردات مسجلان: معدل أ ","Both singles counts are recorded: rate at A ")+c.singRateA.toFixed(1)+TT(" ومعدل ب "," and rate at B ")+c.singRateB.toFixed(1)+TT(" لكل 20 ثانية، وكل محطة وحدها عشوائية تمامًا"," per 20 s, and each station alone is completely random")
          :TT("عدّات المفردات المسجلة: ","Recorded singles counts: ")+NUM((c.singA?1:0)+(c.singB?1:0))+TT(" من 2. الناقص الآن: "," of 2. Still missing: ")+miss.join(" · "),!!(c.singA&&c.singB)],
        [c.doneC===8?TT("عدّات التوافقات الثمانية مسجلة كلها، فاكتملت أزواج الارتباط الأربع","All eight coincidence counts are recorded, completing the four correlation pairs")
          :TT("عدّات التوافقات المسجلة: ","Recorded coincidence counts: ")+NUM(c.doneC)+TT(" من 8. الناقص الآن: "," of 8. Still missing: ")+miss.join(" · "),c.doneC===8],
        [c.power?TT("الزاويتان الواقفتان أ ","The standing angles are A ")+c.discA.toFixed(1)+"°"+TT(" وب "," and B ")+c.discB.toFixed(1)+"°"+TT(" في نافذتي المحطتين أعلى المشهد، والإعداد الحالي "," in the station windows above the scene, and the current setting is ")+curName+TT("، وهو ما يُسجَّل عدّه في الجدول"," , whose count the table records")
          :TT("العدّادات مظلمة حتى تعمل الطاقة فلا زاويتان تُقرآن في النافذتين","The counters are dark until the power is on, so no angles are read in the windows"),c.power],
        [TT("كل عدّ مسجل يدخل الجدول والرسم والاستخراج: بوابات المنصة ترفض التسجيل والطاقة مطفأة أو المحلّلان يدوران أو الساعة تعمل أو العدّ أقصر من 19.5 ثانية أو الزاويتان خارج الخطة، قبل أن يقع، فلا صفوف مستبعدة في جدولك، وإعادة عدّ إعداد من شريحته وتسجيله هي طريق تصحيحه. والرسم والاستخراج يسمّيان الناقص حتى تكتمل الخطة","Every recorded count enters the table, the graph and the extraction: the bench gates refuse recording while the power is off, the analysers are turning, the watch is running, the count is shorter than 19.5 s or the angles are off the plan, before it can land, so there are no excluded rows in your table, and recounting a setting from its chip and recording it afresh is the way to correct it. The graph and extraction name what is missing until the plan is complete"),true],
        [c.ok?TT("استخراجك من معدلاتك: ارتباطاتك الأربع ","Your extraction from your rates: your four correlations ")+c.E.map(function(v){return v.toFixed(3);}).join(" · ")+TT(" وقيمتك S هي "," and your value S is ")+c.S.toFixed(3)+TT(" مقابل الحد الكلاسيكي 2.000، وقارنها بقيمة النموذج في لوحة الرسم والاستخراج"," against the classical bound of 2.000, compared with the model value in the graph and extraction panel")
          :TT("ارتباطاتك الأربع وقيمتك S تظهران في لوحة الرسم والاستخراج بعد اكتمال العدّات العشرة. الناقص الآن: ","Your four correlations and your value S appear in the graph and extraction panel once all ten counts are complete. Still missing: ")+miss.join(" · "),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى تكتمل عدّات الخطة العشرة","Finishing is locked until the ten counts of the plan are complete"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs60-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale60){
      var html="";
      html+='<div class="fs60-lrow"><span class="grow">'+TT("مفردات أ وحدها","Singles at A alone")
        +(c.mode==="sA"?TT(" · قيد العدّ الآن"," · counting now"):"")
        +'</span><span class="fs60-lstat">'+(c.singA?TT("سُجّلت ✓","recorded ✓"):TT("لم تُسجَّل","not recorded"))+"</span></div>";
      html+='<div class="fs60-lrow"><span class="grow">'+TT("مفردات ب وحدها","Singles at B alone")
        +(c.mode==="sB"?TT(" · قيد العدّ الآن"," · counting now"):"")
        +'</span><span class="fs60-lstat">'+(c.singB?TT("سُجّلت ✓","recorded ✓"):TT("لم تُسجَّل","not recorded"))+"</span></div>";
      c.perSetting.forEach(function(x){
        html+='<div class="fs60-lrow"><span class="grow"><span dir="ltr">'+x.tag+"</span> · A "+x.a+"° · B "+x.b+"°"
          +(x.current?TT(" · قيد العدّ الآن"," · counting now"):"")
          +'</span><span class="fs60-lstat">'+(x.done?TT("سُجّل ✓","recorded ✓"):TT("لم يُسجَّل","not recorded"))+"</span></div>";
      });
      html+='<p class="fs60-lnote">'+TT("اختر إعدادًا بشريحته فوق المشهد فيدور القرصان إلى زاويتيه بالضبط. زاويتا كل إعداد وفترة العدّ المعلنة معلنة على المنصة، ولا عينة هنا: قيمتك S تخرج من معدلاتك أنت ضد الحد الكلاسيكي 2.","Choose a setting with its chip above the scene and the two discs turn to its exact angles. The two angles of every setting and the stated counting interval are stated on the bench, and there is no sample here: your value S comes from your own rates against the classical bound of 2.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :!c.power?TT("الطاقة مطفأة وتشغيلها","the power off, switching it on")
        :c.ok?TT("اكتملت الخطة والإنهاء من لوحة الاستخراج","the plan complete, finishing from the extraction panel")
        :c.turning?TT("المحلّلان يدوران نحو الزاويتين المضبوطتين","the analysers turning to the set angles")
        :TT("عدّ خطة القياس: ","counting the measurement plan: ")+curName;
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("فترة العدّ المعلنة: ","Stated counting interval: ")+'<b dir="ltr">20 s</b>'
        +TT(" · الحد الكلاسيكي: "," · Classical bound: ")+'<b dir="ltr">2.000</b><br>'
        +TT("الطاقة: ","Power: ")+"<b>"+(c.power?TT("تعمل","on"):TT("مطفأة","off"))+"</b>"
        +TT(" · الإعداد الحالي: "," · Current setting: ")+"<b>"+curName+"</b><br>"
        +TT("الزاوية الواقفة أ ","Standing angle A ")+"<b>"+c.discA.toFixed(1)+"°</b>"
        +TT(" · ب "," · B ")+"<b>"+c.discB.toFixed(1)+"°</b><br>"
        +TT("عدّات مسجلة: ","Recorded counts: ")+"<b>"+NUM(c.done)+"</b> / <b>"+NUM(10)+"</b>"
        +TT(" · مفردات: "," · Singles: ")+"<b>"+NUM((c.singA?1:0)+(c.singB?1:0))+"</b> / <b>"+NUM(2)+"</b>"
        +TT(" · توافقات: "," · Coincidences: ")+"<b>"+NUM(c.doneC)+"</b> / <b>"+NUM(8)+"</b>"
        +(c.ok?("<br>"+TT("قيمتك S: ","Your value S: ")+'<b dir="ltr">'+c.S.toFixed(3)+"</b>"):"")
        +"</p>";
    }
    if(railStale60){railSigCache60=railSig60;railGatesEl60=gates;railListEl60=list;}
    var badge=document.getElementById("fs60TblCount");
    if(badge)badge.textContent=NUM(c.done);
  }catch(e){}
}
function openOrbi60(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs60(session){
  curSession60=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs60-shell")){refreshRail60();return;}
  panel60=null;
  document.body.classList.add("fs60");
  stage.classList.add("fs60-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs60-shell";
  var top=document.createElement("div");top.className="fs60-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs60-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs60-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs60-prog";prog.id="fs60Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs60-main";main.id="fs60Main";
  var railS=document.createElement("aside");railS.className="fs60-rail fs60-rail-stage";
  var card1=document.createElement("div");card1.className="fs60-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs60Gates";gates.className="fs60-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs60-card";
  var h2=document.createElement("h3");h2.textContent=TT("خطة القياس: العدّات العشرة","The measurement plan: the ten counts");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs60Lines";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs60-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs60Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs60-centre";
  if(els.chips)centre.appendChild(els.chips);
  centre.appendChild(els.scene);
  if(els.panel)centre.appendChild(els.panel);
  if(els.sw)centre.appendChild(els.sw);
  if(els.rec)centre.appendChild(els.rec);
  var tblRow=els.tblBtn?els.tblBtn.parentElement:null;
  if(tblRow&&tblRow!==stage){tblRow.classList.add("fs60-tblrow");centre.appendChild(tblRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs60-rail fs60-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs60-tool";bT.id="fs60BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs60-badge";badge.id="fs60TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel60=panel60==="table"?null:"table";applyPanel60();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs60-tool";bG.id="fs60BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel60=panel60==="graph"?null:"graph";applyPanel60();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs60-orbi";orbi.id="fs60OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs60-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi60;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs60-dock";dock.id="fs60Dock";
  var dhead=document.createElement("div");dhead.className="fs60-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs60DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs60-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel60=null;applyPanel60();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs60-dock-body";dbody.id="fs60DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.dataBelow)dbody.appendChild(els.dataBelow);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>58){panel60=null;applyPanel60();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs60-scrim";scrim.id="fs60Scrim";
  scrim.onclick=function(){panel60=null;applyPanel60();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel60();
  refreshRail60();
  if(railObs60){try{railObs60.disconnect();}catch(e){}railObs60=null;}
  if(window.MutationObserver){
    railObs60=new MutationObserver(function(){
      if(railRaf60)return;railRaf60=true;
      requestAnimationFrame(function(){railRaf60=false;refreshRail60();});
    });
    if(els.state)railObs60.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs60.observe(els.tbl,{childList:true,subtree:true});
    if(els.dataBelow)railObs60.observe(els.dataBelow,{childList:true,subtree:true});
    if(els.scene)railObs60.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown60(){
  document.body.classList.remove("fs60");
  panel60=null;curSession60=null;railSigCache60=null;railGatesEl60=null;railListEl60=null;
  if(railObs60){try{railObs60.disconnect();}catch(e){}railObs60=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel60){panel60=null;applyPanel60();}
});
if(window.MutationObserver){
  var shellObs60=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs60"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#blScene")&&!st.querySelector(".fs60-shell")&&curSession60)applyFs60(curSession60);
    }catch(e){}
  });
  var stageRootFs60=document.getElementById("expStage");
  if(stageRootFs60)shellObs60.observe(stageRootFs60,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs60=applyWorkspace;
    applyWorkspace=function(session){
      if(is60Session(session)){try{applyFs60(session);return;}catch(e){}}
      return prevWs60.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep60=showExpStep;
    showExpStep=function(step){var r=prevStep60.apply(this,arguments);try{if(step!=="lab")teardown60();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr60=showScreen;
    showScreen=function(id){var r=prevScr60.apply(this,arguments);try{if(id!=="scr-exp")teardown60();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns60=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns60.apply(this,arguments);try{teardown60();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs60=openExp;
    openExp=function(n){var r=prevOpenFs60.apply(this,arguments);try{if(+n!==60)teardown60();}catch(e){}return r;};
  }
}catch(e){}
})();
