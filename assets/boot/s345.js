
"use strict";
/* =====================================================================
   Exp 78 ONLY (Lab System V2, thirty-third conversion and the
   thirteenth of the electricity specialty): the fullscreen
   workspace, mirroring the shipped shells of Experiments 11,
   12, 16, 17, 18, 19, 26, 27, 50, 61, 76 and 77. Additive and
   confined to experiment 78: it wraps the desktop workspace
   hook so that, for this bench alone, the stage is rebuilt as
   a fullscreen three-zone workspace: a slim top bar (exit,
   title, counted chip), a stage/gates/cells rail, the bench's
   scene centred as large as the viewport allows with the
   record button and the hint under it, a tools rail (table
   and graph/extraction panel buttons, instructions, a compact
   Orbi entry), and the bench's own data blocks re-homed as a
   panel: a dock beside the bench on desktop, a bottom sheet
   on mobile, holding the bench's readings table pane and its
   graph and extraction pane in their shipped order, the table
   and graph buttons opening the same dock on their own pane.
   The bench engine (LAB_LA, the lead-acid cell model, the
   record path, the extraction and scoring) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same rows,
   graph, extraction and score through the same paint path.
   The cells rail lists only what the bench itself states
   openly and what the learner's own work shows (the cell
   letter, whether it is fitted, whether its initial density
   and voltage are recorded, its counted and distinct run
   counts, and whether its extraction and recharge cycle are
   complete): the rail never displays a cell's hidden EMF or
   internal resistance or any value the learner has not read
   on the bench. Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes
   the body class that scopes every style above, with no
   residue.
   ===================================================================== */
(function(){
var panel78=null,curSession78=null,railObs78=null,railRaf78=false,railSigCache78=null,railGatesEl78=null,railListEl78=null;
function L78(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L78(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is78Session(s){return !!(s&&s.exp&&s.exp.n===78);}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#laScene"),state:st.querySelector("#laState"),
    tbl:st.querySelector("#laPaneT"),data:st.querySelector("#laPaneG"),
    hint:st.querySelector("#laHint"),rec:st.querySelector("#laRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function exOf78(b){
  try{
    if(window.ORB_LAB_78&&typeof window.ORB_LAB_78.extract==="function")return window.ORB_LAB_78.extract(b);
  }catch(e){}
  return {ok:false,counted:[],excluded:[],gates:{counted:0,distinct:0,need:4}};
}
function calcOf78(b){
  try{
    if(window.ORB_LAB_78&&typeof window.ORB_LAB_78.calc==="function")return window.ORB_LAB_78.calc(b);
  }catch(e){}
  return null;
}
function gateOf78(s){
  try{
    if(window.ORB_LAB_78&&typeof window.ORB_LAB_78.gateKey==="function")return window.ORB_LAB_78.gateKey(s);
  }catch(e){}
  return null;
}
function applyPanel78(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel78==="table"?"":"none";
  if(els.data)els.data.style.display=panel78==="graph"?"":"none";
  var dock=document.getElementById("fs78Dock"),main=document.getElementById("fs78Main"),
      scrim=document.getElementById("fs78Scrim"),bT=document.getElementById("fs78BtnTable"),
      bG=document.getElementById("fs78BtnGraph"),title=document.getElementById("fs78DockTitle");
  if(dock)dock.classList.toggle("open",!!panel78);
  if(main)main.classList.toggle("dock-open",!!panel78);
  if(scrim)scrim.classList.toggle("open",!!panel78);
  if(bT){bT.classList.toggle("on",panel78==="table");bT.setAttribute("aria-pressed",panel78==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel78==="graph");bG.setAttribute("aria-pressed",panel78==="graph"?"true":"false");}
  if(title)title.textContent=panel78==="table"?TT("جدول القراءات","Readings table"):panel78==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail78(){
  var s=curSession78;if(!s||!s.bench||!s.bench.cells)return;
  var b=s.bench;
  try{
    var c=calcOf78(b);if(!c)return;
    var prog=document.getElementById("fs78Prog");
    if(prog)prog.textContent=TT("قياسات محسوبة ","Counted runs ")+NUM(c.counted)+" / "+NUM(4)+TT(" · الكل "," · total ")+NUM(c.runs)+(c.ok?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig78=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.cur+"|"+c.phase+"|"+(c.measuring?1:0)+"|"+(c.connected?1:0)+"|"+(c.hot?1:0)+"|"+(c.curAbused?1:0)
      +"|"+Math.round(c.soc*100)+"|"+Math.round(c.temp)+"|"+(c.initRho!=null?c.initRho:"-")+"|"+(c.postRho!=null?c.postRho:"-")+"|"+(c.recharged?1:0)
      +"|"+c.runs+"|"+c.counted+"|"+c.distinct+"|"+c.excluded+"|"+(c.ok?1:0)
      +"|"+c.cells.map(function(x){return (x.init?1:0)+":"+x.counted+":"+x.distinct+":"+x.excluded+":"+(x.ok?1:0)+":"+(x.done?1:0);}).join(",");
    var gates=document.getElementById("fs78Gates");
    var list=document.getElementById("fs78Samples");
    var stand=document.getElementById("fs78Stand");
    var railStale78=railSig78!==railSigCache78||gates!==railGatesEl78||list!==railListEl78;
    if(gates&&railStale78){
      var phaseGate=
        c.phase==="inspect"?(c.measuring?[TT("الهيدروميتر يعرض كثافة الإلكتروليت ","The hydrometer shows an electrolyte density of ")+(c.dispRho!=null?c.dispRho.toFixed(2):"")+" g/cm³"+TT(" والفولتميتر يعرض جهد الدائرة المفتوحة "," and the voltmeter shows an open-circuit voltage of ")+(c.dispV!=null?c.dispV.toFixed(2):"")+" V"+TT(": التسجيل الآن يحفظ القراءتين كما تعرضان ويحسب حالة الشحن"," : recording now saves the two readings exactly as displayed and computes the state of charge"),true]
          :[TT("الخلية ","Cell ")+"ABC"[c.cur]+TT(" مشحونة على المنصة ولم تُقَس ابتدائيًا بعد: المس الهيدروميتر في المشهد فيسحب عينة ويوصّل الفولتميتر، فلا تفريغ قبل تسجيل الكثافة والجهد الابتدائيين"," is charged on the bench and not measured initially yet: touch the hydrometer in the scene and it draws a sample and connects the voltmeter, for there is no discharging before the initial density and voltage are recorded"),false])
        :c.phase==="verify"?(c.measuring?[TT("الهيدروميتر يعرض الكثافة بعد الشحن ","The hydrometer shows a density after charging of ")+(c.dispRho!=null?c.dispRho.toFixed(2):"")+" g/cm³"+TT(" والفولتميتر يعرض الجهد "," and the voltmeter shows a voltage of ")+(c.dispV!=null?c.dispV.toFixed(2):"")+" V"+TT(": التسجيل الآن يوثّق صعود الكثافة والجهد ويكمل دورة المركم"," : recording now documents the rise of the density and voltage and completes the accumulator cycle"),true]
          :[TT("اكتمل الشحن المطلوب وحالة الشحن الآن ","The required charging is complete and the state of charge is now ")+NUM(Math.round(c.soc*100))+TT(" بالمئة: المس الهيدروميتر في المشهد لقياس الكثافة والجهد من جديد وتوثيق صعودهما"," percent: touch the hydrometer in the scene to measure the density and voltage again and document their rise"),false])
        :c.connected?(c.curAbused?[TT("التفريغ جارٍ عند ","Discharging is running at ")+(c.dispI!=null?c.dispI.toFixed(1):"")+" A"+TT(" والخلية ساخنة والفولتميتر يعرض "," and the cell is hot and the voltmeter shows ")+(c.dispV!=null?c.dispV.toFixed(2):"")+" V"+TT(": التسجيل الآن يحفظ القياس مستبعدًا لأن الحرارة أسقطت جهده سقوطًا غير خطي"," : recording now saves the run excluded, because the heat dropped its voltage nonlinearly"),false]
          :[TT("التفريغ جارٍ عند ","Discharging is running at ")+(c.dispI!=null?c.dispI.toFixed(1):"")+" A"+TT(" والأميتر يعرض التيار والفولتميتر يعرض الجهد الطرفي "," and the ammeter shows the current and the voltmeter shows a terminal voltage of ")+(c.dispV!=null?c.dispV.toFixed(2):"")+" V"+TT(": التسجيل الآن يحفظ القراءتين كما تعرضان في جدولك"," : recording now saves the two readings exactly as displayed into your table"),true])
        :c.hot?[TT("الخلية ساخنة وحرارتها ","The cell is hot, its temperature ")+NUM(Math.round(c.temp))+" °C"+TT(" من التفريغ العنيف: أي قياس الآن يُستبعد. المس الخلية في المشهد فتتركها ترتاح حتى تبرد أولًا"," from the violent discharge: any run now is excluded. Touch the cell in the scene and let it rest until it cools first"),false]
        :(c.ok&&!c.recharged)?[TT("قياسات الاستخراج مكتملة وحالة الشحن الآن ","The extraction runs are complete and the state of charge is now ")+NUM(Math.round(c.soc*100))+TT(" بالمئة: المس الشاحن في المشهد مرة أو أكثر حتى تبلغ 85 بالمئة على الأقل، فلا إنهاء قبل إعادة الشحن وتسجيل قراءتي ما بعد الشحن"," percent: touch the charger in the scene once or more until it reaches at least 85 percent, for there is no finishing before the recharge and the recording of the two post-charge readings"),false]
        :[TT("حالة الشحن ","The state of charge is ")+NUM(Math.round(c.soc*100))+TT(" بالمئة والخلية باردة: اسحب ممسحة الحمل في المشهد حتى التيار الهادئ الذي تريده ثم اضغط ذراع المفتاح فيبدأ التفريغ، واحذر الموضع الأحمر 4.0 A"," percent and the cell is cool: drag the load wiper in the scene to the gentle current you want, then press the switch arm and the discharge starts, and beware the red 4.0 A position"),false];
      var grows=[
        phaseGate,
        [c.initRho!=null?TT("قراءتاك الابتدائيتان للخلية المركبة: الكثافة ","Your two initial readings of the fitted cell: a density of ")+c.initRho.toFixed(2)+" g/cm³"+TT(" وجهد الدائرة المفتوحة "," and an open-circuit voltage of ")+(c.initV!=null?c.initV.toFixed(2):"")+" V"+TT("، وحالة الشحن منهما هي أساس كل تفريغ تالٍ"," , and the state of charge from them is the basis of every following discharge")
          :TT("القياس الابتدائي للخلية المركبة غير مسجل بعد: قس الكثافة بالهيدروميتر والجهد بالفولتميتر أولًا، فلا تفريغ ولا استخراج قبله","The initial measurement of the fitted cell is not recorded yet: measure the density with the hydrometer and the voltage with the voltmeter first, for there is no discharging and no extraction before it"),c.initRho!=null],
        [(c.counted>=4&&c.distinct>=4)?TT("قياسات محسوبة في جدول الخلية المركبة: ","Counted runs in the fitted cell table: ")+NUM(c.counted)+TT(" بتيارات مميزة "," at distinct currents ")+NUM(c.distinct)+TT(" (بلغت الأربعة المطلوبة لفتح الاستخراج)"," (the required four are reached, opening the extraction)")
          :TT("قياسات محسوبة في جدول الخلية المركبة: ","Counted runs in the fitted cell table: ")+NUM(c.counted)+TT(" بتيارات مميزة "," at distinct currents ")+NUM(c.distinct)+TT(" من 4 على الأقل لفتح الاستخراج"," of at least 4 to open the extraction"),c.counted>=4&&c.distinct>=4],
        [c.excluded===0?TT("لا قياس مستبعدًا في جدول الخلية المركبة حتى الآن: كل قياس مسجل محسوب في الاستخراج","No excluded run in the fitted cell table so far: every recorded run counts in the extraction")
          :TT("قياسات مستبعدة في جدول الخلية المركبة: ","Excluded runs in the fitted cell table: ")+NUM(c.excluded)+TT("، سببها التسجيل والخلية ساخنة من تفريغ عنيف بالحمل الثقيل فأسقطت الحرارة الجهد سقوطًا غير خطي، والعلاج الراحة حتى تبرد ثم إعادة التيار بهدوء"," , caused by recording while the cell was hot from violent discharge at the heavy load, so the heat dropped the voltage nonlinearly, and the remedy is to rest until it cools and repeat the current gently"),c.excluded===0],
        [c.ok?TT("القوة الدافعة المستخرجة من مقطع خط الجهد ضد التيار من قياساتك: ","The EMF extracted from the intercept of the voltage against current line from your runs: ")+(c.E!=null?c.E.toFixed(2):"")+" V"+TT(" والمقاومة الداخلية من سالب ميله: "," and the internal resistance from the negative of its slope: ")+(c.r!=null?c.r.toFixed(3):"")+" Ω"
          :TT("القوة الدافعة تظهر من مقطع خط الجهد الطرفي ضد التيار عند التيار صفر، والمقاومة الداخلية من سالب ميله، بعد اكتمال 4 قياسات محسوبة بأربعة تيارات مختلفة","The EMF appears from the intercept of the terminal voltage against current line at zero current, and the internal resistance from the negative of its slope, once 4 counted runs at four different currents are complete"),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :(c.ok&&c.recharged)?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :c.ok?TT("الإنهاء مقفل حتى إعادة الشحن وتسجيل قراءتي الكثافة والجهد بعد الشحن","Finishing is locked until the recharge and the recording of the post-charge density and voltage")
          :TT("الإنهاء مقفل حتى يكتمل الاستخراج بأربعة قياسات محسوبة مختلفة التيار ثم إعادة الشحن","Finishing is locked until the extraction is complete with four counted runs at different currents and then the recharge"),!!s.finished||(c.ok&&c.recharged)]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs78-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale78){
      var html="";
      c.cells.forEach(function(x){
        var st=x.done?TT("الدورة مكتملة ✓","cycle complete ✓"):x.ok?TT("الاستخراج مكتمل وبقي الشحن","extraction complete, charging remains"):!x.init?TT("لم تُقَس ابتدائيًا بعد","not measured initially yet"):TT("محسوب ","counted ")+NUM(x.counted)+TT(" · مميز "," · distinct ")+NUM(x.distinct);
        html+='<div class="fs78-lrow"><span class="grow">'+TT("الخلية ","Cell ")+"ABC"[x.k]+(x.k===c.cur?TT(" · المركبة الآن"," · fitted now"):"")
          +TT(" · قياساتها "," · its runs ")+NUM(x.runs)+(x.excluded?TT(" · مستبعد "," · excluded ")+NUM(x.excluded):"")
          +'</span><span class="fs78-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs78-lnote">'+TT("المس خلية في صينية المشهد لتركيبها، ولكل خلية حالتها وقياساتها ورسمها المحفوظة عند التبديل، وإكمال خلية واحدة يحقق هدف التجربة. غيّر التيار من قياس لآخر وابقَ عند التيارات الهادئة حتى لا تسخن الخلية.","Touch a cell on the scene tray to fit it; every cell keeps its own state, runs and graph preserved when you switch, and completing any one cell achieves the aim of the experiment. Change the current from run to run and stay at the gentle currents so the cell does not heat.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=c.phase==="inspect"?(c.measuring?TT("تسجيل الكثافة وجهد الدائرة المفتوحة","recording the density and open-circuit voltage"):TT("القياس الابتدائي بالهيدروميتر","the initial measurement with the hydrometer"))
        :c.phase==="verify"?(c.measuring?TT("تسجيل الكثافة والجهد بعد الشحن","recording the density and voltage after charging"):TT("قياس ما بعد الشحن بالهيدروميتر","measuring after charging with the hydrometer"))
        :c.connected?TT("التفريغ جارٍ وتسجيل التيار والجهد الطرفي","discharging running, recording the current and terminal voltage")
        :c.hot?TT("إراحة الخلية الساخنة حتى تبرد","resting the hot cell until it cools")
        :(c.ok&&!c.recharged)?TT("إعادة شحن الخلية","recharging the cell")
        :TT("ضبط تيار التفريغ وتوصيل الحمل","setting the discharge current and connecting the load");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("الخلية المركبة: ","Fitted cell: ")+"<b>"+"ABC"[c.cur]+"</b>"
        +TT(" · حالة شحنها "," · its state of charge ")+"<b>"+NUM(Math.round(c.soc*100))+"%</b>"
        +TT(" · حرارتها "," · its temperature ")+"<b dir=\"ltr\">"+NUM(Math.round(c.temp))+" °C</b><br>"
        +(c.dispRho!=null?TT("الهيدروميتر يعرض: ","The hydrometer shows: ")+"<b dir=\"ltr\">"+c.dispRho.toFixed(2)+" g/cm³</b><br>":"")
        +(c.dispV!=null?TT("الفولتميتر يعرض: ","The voltmeter shows: ")+"<b dir=\"ltr\">"+c.dispV.toFixed(2)+" V</b>"+(c.dispI!=null?TT(" · الأميتر "," · the ammeter ")+"<b dir=\"ltr\">"+c.dispI.toFixed(2)+" A</b>":"")+"<br>":"")
        +TT("قياسات مسجلة للخلية المركبة: ","Recorded runs of the fitted cell: ")+"<b>"+NUM(c.runs)+"</b>"+TT(" · محسوبة "," · counted ")+"<b>"+NUM(c.counted)+"</b>"+TT(" · مميزة التيار "," · distinct ")+"<b>"+NUM(c.distinct)+"</b>"+TT(" · مستبعدة "," · excluded ")+"<b>"+NUM(c.excluded)+"</b>"
        +(c.ok?("<br>"+TT("القوة الدافعة المستخرجة من مقطع خطك: ","The EMF extracted from the intercept of your line: ")+"<b dir=\"ltr\">"+(c.E!=null?c.E.toFixed(2):"")+" V</b>"+TT(" · المقاومة الداخلية "," · the internal resistance ")+"<b dir=\"ltr\">"+(c.r!=null?c.r.toFixed(3):"")+" Ω</b>"):"")
        +"</p>";
    }
    if(railStale78){railSigCache78=railSig78;railGatesEl78=gates;railListEl78=list;}
    var badge=document.getElementById("fs78TblCount");
    if(badge)badge.textContent=NUM(c.runs);
  }catch(e){}
}
function openOrbi78(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs78(session){
  curSession78=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs78-shell")){refreshRail78();return;}
  panel78=null;
  document.body.classList.add("fs78");
  stage.classList.add("fs78-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs78-shell";
  var top=document.createElement("div");top.className="fs78-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs78-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs78-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs78-prog";prog.id="fs78Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs78-main";main.id="fs78Main";
  var railS=document.createElement("aside");railS.className="fs78-rail fs78-rail-stage";
  var card1=document.createElement("div");card1.className="fs78-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs78Gates";gates.className="fs78-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs78-card";
  var h2=document.createElement("h3");h2.textContent=TT("الخلايا الثلاث","The three cells");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs78Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs78-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs78Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs78-centre";
  centre.appendChild(els.scene);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs78-rail fs78-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs78-tool";bT.id="fs78BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs78-badge";badge.id="fs78TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel78=panel78==="table"?null:"table";applyPanel78();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs78-tool";bG.id="fs78BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel78=panel78==="graph"?null:"graph";applyPanel78();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs78-orbi";orbi.id="fs78OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs78-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi78;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs78-dock";dock.id="fs78Dock";
  var dhead=document.createElement("div");dhead.className="fs78-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs78DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs78-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel78=null;applyPanel78();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs78-dock-body";dbody.id="fs78DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel78=null;applyPanel78();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs78-scrim";scrim.id="fs78Scrim";
  scrim.onclick=function(){panel78=null;applyPanel78();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel78();
  refreshRail78();
  if(railObs78){try{railObs78.disconnect();}catch(e){}railObs78=null;}
  if(window.MutationObserver){
    railObs78=new MutationObserver(function(){
      if(railRaf78)return;railRaf78=true;
      requestAnimationFrame(function(){railRaf78=false;refreshRail78();});
    });
    if(els.state)railObs78.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs78.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs78.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs78.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown78(){
  document.body.classList.remove("fs78");
  panel78=null;curSession78=null;railSigCache78=null;railGatesEl78=null;railListEl78=null;
  if(railObs78){try{railObs78.disconnect();}catch(e){}railObs78=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel78){panel78=null;applyPanel78();}
});
if(window.MutationObserver){
  var shellObs78=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs78"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#laScene")&&!st.querySelector(".fs78-shell")&&curSession78)applyFs78(curSession78);
    }catch(e){}
  });
  var stageRootFs78=document.getElementById("expStage");
  if(stageRootFs78)shellObs78.observe(stageRootFs78,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs78=applyWorkspace;
    applyWorkspace=function(session){
      if(is78Session(session)){try{applyFs78(session);return;}catch(e){}}
      return prevWs78.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep78=showExpStep;
    showExpStep=function(step){var r=prevStep78.apply(this,arguments);try{if(step!=="lab")teardown78();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr78=showScreen;
    showScreen=function(id){var r=prevScr78.apply(this,arguments);try{if(id!=="scr-exp")teardown78();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns78=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns78.apply(this,arguments);try{teardown78();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs78=openExp;
    openExp=function(n){var r=prevOpenFs78.apply(this,arguments);try{if(+n!==78)teardown78();}catch(e){}return r;};
  }
}catch(e){}
})();
