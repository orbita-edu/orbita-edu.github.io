
"use strict";
/* =====================================================================
   Exp 77 ONLY (Lab System V2, thirty-second conversion and the
   twelfth of the electricity specialty): the fullscreen
   workspace, mirroring the shipped shells of Experiments 11,
   12, 16, 17, 18, 19, 26, 27, 50, 61 and 76. Additive and
   confined to experiment 77: it wraps the desktop workspace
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
   The bench engine (LAB_KC, the conductivity model, the
   record path, the extraction and scoring) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same rows,
   graph, extraction and score through the same paint path.
   The cells rail lists only what the bench itself states
   openly and what the learner's own work shows (the cell
   letter, whether it is fitted, its calibrated constant once
   he has measured it, its counted and distinct run counts,
   and whether its extraction is complete): the rail never
   displays a cell's hidden true constant or any value the
   learner has not read on the bench. Every other experiment
   keeps the existing workspace exactly as it is, and leaving
   the lab removes the body class that scopes every style
   above, with no residue.
   ===================================================================== */
(function(){
var panel77=null,curSession77=null,railObs77=null,railRaf77=false,railSigCache77=null,railGatesEl77=null,railListEl77=null;
function L77(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L77(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is77Session(s){return !!(s&&s.exp&&s.exp.n===77);}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#kcScene"),state:st.querySelector("#kcState"),
    tbl:st.querySelector("#kcPaneT"),data:st.querySelector("#kcPaneG"),
    hint:st.querySelector("#kcHint"),rec:st.querySelector("#kcRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function exOf77(b){
  try{
    if(window.ORB_LAB_77&&typeof window.ORB_LAB_77.extract==="function")return window.ORB_LAB_77.extract(b);
  }catch(e){}
  return {ok:false,counted:[],excluded:[],gates:{counted:0,distinct:0,need:4}};
}
function calcOf77(b){
  try{
    if(window.ORB_LAB_77&&typeof window.ORB_LAB_77.calc==="function")return window.ORB_LAB_77.calc(b);
  }catch(e){}
  return null;
}
function gateOf77(s){
  try{
    if(window.ORB_LAB_77&&typeof window.ORB_LAB_77.gateKey==="function")return window.ORB_LAB_77.gateKey(s);
  }catch(e){}
  return null;
}
function applyPanel77(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel77==="table"?"":"none";
  if(els.data)els.data.style.display=panel77==="graph"?"":"none";
  var dock=document.getElementById("fs77Dock"),main=document.getElementById("fs77Main"),
      scrim=document.getElementById("fs77Scrim"),bT=document.getElementById("fs77BtnTable"),
      bG=document.getElementById("fs77BtnGraph"),title=document.getElementById("fs77DockTitle");
  if(dock)dock.classList.toggle("open",!!panel77);
  if(main)main.classList.toggle("dock-open",!!panel77);
  if(scrim)scrim.classList.toggle("open",!!panel77);
  if(bT){bT.classList.toggle("on",panel77==="table");bT.setAttribute("aria-pressed",panel77==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel77==="graph");bG.setAttribute("aria-pressed",panel77==="graph"?"true":"false");}
  if(title)title.textContent=panel77==="table"?TT("جدول القراءات","Readings table"):panel77==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail77(){
  var s=curSession77;if(!s||!s.bench||!s.bench.cells)return;
  var b=s.bench;
  try{
    var c=calcOf77(b);if(!c)return;
    var prog=document.getElementById("fs77Prog");
    if(prog)prog.textContent=TT("قياسات محسوبة ","Counted runs ")+NUM(c.counted)+" / "+NUM(4)+TT(" · الكل "," · total ")+NUM(c.runs)+(c.ok?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig77=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.cur+"|"+c.phase+"|"+(c.Kcal!=null?c.Kcal.toFixed(3):"-")+"|"+(c.curC!=null?c.curC:"-")+"|"+(c.rinsed?1:0)+"|"+(c.needRinse?1:0)+"|"+(c.contam?1:0)
      +"|"+c.runs+"|"+c.counted+"|"+c.distinct+"|"+c.excluded+"|"+(c.ok?1:0)
      +"|"+c.cells.map(function(x){return (x.Kcal!=null?x.Kcal.toFixed(3):"-")+":"+x.counted+":"+x.distinct+":"+x.excluded+":"+(x.ok?1:0);}).join(",");
    var gates=document.getElementById("fs77Gates");
    var list=document.getElementById("fs77Samples");
    var stand=document.getElementById("fs77Stand");
    var railStale77=railSig77!==railSigCache77||gates!==railGatesEl77||list!==railListEl77;
    if(gates&&railStale77){
      var phaseGate=
        c.phase==="cal"?[TT("الخلية ","Cell ")+"ABC"[c.cur]+TT(" نظيفة جافة على الحامل بجانب كأس القياسي: المسها في المشهد فتنزل إلى المحلول القياسي، فلا معايرة قبل غمرها وقراءة الشاشتين"," is clean and dry on the stand beside the standard beaker: touch it in the scene and it lowers into the standard, for there is no calibration before immersing it and reading the two displays"),false]
        :c.phase==="calMeas"?[TT("الخلية مغمورة في المحلول القياسي والمقياس يعرض ","The cell is immersed in the standard and the meter shows ")+(c.dispR!=null?(c.dispR<200?c.dispR.toFixed(1):Math.round(c.dispR)):"")+" Ω"+TT(" والترمومتر يعرض "," and the thermometer shows ")+(c.dispT!=null?c.dispT.toFixed(1):"")+" °C"+TT(": التسجيل الآن يحفظ القراءتين كما تعرضان ويحسب ثابت الخلية"," : recording now saves the two readings exactly as displayed and computes the cell constant"),true]
        :c.phase==="prep"?[TT("المعايرة تامة وثابت الخلية من قراءاتك ","The calibration is complete and the cell constant from your readings is ")+(c.Kcal!=null?c.Kcal.toFixed(3):"")+" cm⁻¹"+TT(": لا تسجيل في خطوة التحضير، فالمس وعاء تحضير في المشهد لاختيار التركيز التالي"," : there is no recording in the preparation step, so touch a preparation vessel in the scene to choose the next concentration"),false]
        :c.phase==="cell"?(c.needRinse?[TT("تحذير الشطف: الخلية تحمل غشاء المحلول السابق المختلف التركيز ولم تُشطف، وغمرها الآن في محلول ","Rinse warning: the cell carries a film of the previous solution of a different concentration and was not rinsed, and immersing it now in the ")+(c.curC!=null?c.curC.toFixed(3):"")+" M"+TT(" يلوثه فيُستبعد القياس: المس زجاجة الماء المقطر لشطفها أولًا"," solution contaminates it, so the run is excluded: touch the distilled water bottle to rinse it first"),false]
          :[TT("المحلول جاهز بتركيز ","The solution is ready at a concentration of ")+(c.curC!=null?c.curC.toFixed(3):"")+" M"+TT(" والخلية نظيفة أو مشطوفة: المسها في المشهد فتنزل إلى المحلول وتبدأ القراءة"," and the cell is clean or rinsed: touch it in the scene and it lowers into the solution and the reading begins"),false])
        :[TT("الخلية مغمورة في محلول ","The cell is immersed in the ")+(c.curC!=null?c.curC.toFixed(3):"")+" M"+TT(" والمقياس يعرض "," solution and the meter shows ")+(c.dispR!=null?(c.dispR<200?c.dispR.toFixed(1):Math.round(c.dispR)):"")+" Ω"+TT(" والترمومتر يعرض "," and the thermometer shows ")+(c.dispT!=null?c.dispT.toFixed(1):"")+" °C"+TT(": التسجيل الآن يحفظ القراءتين كما تعرضان في جدولك"," : recording now saves the two readings exactly as displayed into your table"),true];
      var grows=[
        phaseGate,
        [c.Kcal!=null?TT("ثابت الخلية المركبة من معايرتك: ","The fitted cell constant from your calibration: ")+c.Kcal.toFixed(3)+" cm⁻¹"+TT(" (الاسمي المطبوع 1.00)، وكل التوصيليات محسوبة بثابتك المقاس"," (the printed nominal is 1.00), and every conductivity is computed with your measured constant")
          :TT("ثابت الخلية المركبة غير محسوب بعد: أتمم المعايرة بالمحلول القياسي أولًا، فلا توصيلية تُحسب قبلها","The fitted cell constant is not computed yet: complete the calibration with the standard first, for no conductivity is computed before it"),c.Kcal!=null],
        [(c.counted>=4&&c.distinct>=4)?TT("قياسات محسوبة في جدول الخلية المركبة: ","Counted runs in the fitted cell table: ")+NUM(c.counted)+TT(" بتركيزات مميزة "," at distinct concentrations ")+NUM(c.distinct)+TT(" (بلغت الأربعة المطلوبة لفتح الاستخراج)"," (the required four are reached, opening the extraction)")
          :TT("قياسات محسوبة في جدول الخلية المركبة: ","Counted runs in the fitted cell table: ")+NUM(c.counted)+TT(" بتركيزات مميزة "," at distinct concentrations ")+NUM(c.distinct)+TT(" من 4 على الأقل لفتح الاستخراج"," of at least 4 to open the extraction"),c.counted>=4&&c.distinct>=4],
        [c.excluded===0?TT("لا قياس مستبعدًا في جدول الخلية المركبة حتى الآن: كل قياس مسجل محسوب في الاستخراج","No excluded run in the fitted cell table so far: every recorded run counts in the extraction")
          :TT("قياسات مستبعدة في جدول الخلية المركبة: ","Excluded runs in the fitted cell table: ")+NUM(c.excluded)+TT("، سببها غمر الخلية في محلول مختلف دون شطف بالماء المقطر فلوثها غشاء السابق، والعلاج الشطف ثم إعادة التركيز"," , caused by immersing the cell in a different solution without a distilled water rinse, so a film of the previous one contaminated it, and the remedy is to rinse and repeat the concentration"),c.excluded===0],
        [c.ok?TT("Λ° المستخرجة من مقطع خط كولراوش من قياساتك: ","Lambda degree extracted from the intercept of the Kohlrausch line from your runs: ")+(c.L0!=null?c.L0.toFixed(1):"")+" S·cm²/mol"
          :TT("Λ° تظهر من مقطع خط التوصيلية المولية ضد جذر التركيز عند الجذر صفر بعد اكتمال 4 قياسات محسوبة بأربعة تركيزات مختلفة","Lambda degree appears from the intercept of the molar conductivity against root concentration line at root zero once 4 counted runs at four different concentrations are complete"),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى يكتمل الاستخراج بأربعة قياسات محسوبة مختلفة التركيز","Finishing is locked until the extraction is complete with four counted runs at different concentrations"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs77-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale77){
      var html="";
      c.cells.forEach(function(x){
        var st=x.ok?TT("الاستخراج مكتمل ✓","extraction complete ✓"):x.Kcal==null?TT("لم تُعاير بعد","not calibrated yet"):TT("محسوب ","counted ")+NUM(x.counted)+TT(" · مميز "," · distinct ")+NUM(x.distinct);
        html+='<div class="fs77-lrow"><span class="grow">'+TT("الخلية ","Cell ")+"ABC"[x.k]+(x.k===c.cur?TT(" · المركبة الآن"," · fitted now"):"")
          +(x.Kcal!=null?TT(" · ثابتها من معايرتك "," · its constant from your calibration ")+"<b dir=\"ltr\">"+x.Kcal.toFixed(3)+" cm⁻¹</b>":"")
          +TT(" · قياساتها "," · its runs ")+NUM(x.runs)+(x.excluded?TT(" · مستبعد "," · excluded ")+NUM(x.excluded):"")
          +'</span><span class="fs77-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs77-lnote">'+TT("المس خلية في صينية المشهد لتركيبها، ولكل خلية معايرتها وقياساتها ورسمها المحفوظة عند التبديل، وإكمال خلية واحدة يحقق هدف التجربة. غيّر التركيز من قياس لآخر واشطف الخلية قبل كل محلول مختلف.","Touch a cell on the scene tray to fit it; every cell keeps its own calibration, runs and graph preserved when you switch, and completing any one cell achieves the aim of the experiment. Change the concentration from run to run and rinse the cell before every different solution.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=c.phase==="cal"?TT("معايرة ثابت الخلية","calibrating the cell constant")
        :c.phase==="calMeas"?TT("تسجيل قراءتي المحلول القياسي","recording the two standard readings")
        :c.phase==="prep"?TT("تحضير محلول بالتخفيف","preparing a solution by dilution")
        :c.phase==="cell"?(c.needRinse?TT("شطف الخلية قبل الغمر","rinsing the cell before immersion"):TT("غمر الخلية في المحلول","immersing the cell in the solution"))
        :TT("تسجيل قراءتي المحلول","recording the two solution readings");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("الخلية المركبة: ","Fitted cell: ")+"<b>"+"ABC"[c.cur]+"</b>"
        +(c.Kcal!=null?TT(" · ثابتها من معايرتك "," · its constant from your calibration ")+"<b dir=\"ltr\">"+c.Kcal.toFixed(3)+" cm⁻¹</b>":TT(" · لم تُعاير بعد"," · not calibrated yet"))+"<br>"
        +(c.curC!=null&&(c.phase==="cell"||c.phase==="meas")?TT("تركيز المحلول الجاهز: ","Prepared solution concentration: ")+"<b dir=\"ltr\">"+c.curC.toFixed(3)+" M</b><br>":"")
        +(c.dispR!=null?TT("مقياس المقاومة يعرض: ","The resistance meter shows: ")+"<b dir=\"ltr\">"+(c.dispR<200?c.dispR.toFixed(1):Math.round(c.dispR))+" Ω</b>"+TT(" · الترمومتر "," · the thermometer ")+"<b dir=\"ltr\">"+(c.dispT!=null?c.dispT.toFixed(1):"")+" °C</b><br>":"")
        +TT("قياسات مسجلة للخلية المركبة: ","Recorded runs of the fitted cell: ")+"<b>"+NUM(c.runs)+"</b>"+TT(" · محسوبة "," · counted ")+"<b>"+NUM(c.counted)+"</b>"+TT(" · مميزة التركيز "," · distinct ")+"<b>"+NUM(c.distinct)+"</b>"+TT(" · مستبعدة "," · excluded ")+"<b>"+NUM(c.excluded)+"</b>"
        +(c.ok?("<br>"+TT("Λ° المستخرجة من مقطع خطك: ","Lambda degree extracted from the intercept of your line: ")+"<b dir=\"ltr\">"+(c.L0!=null?c.L0.toFixed(1):"")+" S·cm²/mol</b>"):"")
        +"</p>";
    }
    if(railStale77){railSigCache77=railSig77;railGatesEl77=gates;railListEl77=list;}
    var badge=document.getElementById("fs77TblCount");
    if(badge)badge.textContent=NUM(c.runs);
  }catch(e){}
}
function openOrbi77(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs77(session){
  curSession77=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs77-shell")){refreshRail77();return;}
  panel77=null;
  document.body.classList.add("fs77");
  stage.classList.add("fs77-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs77-shell";
  var top=document.createElement("div");top.className="fs77-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs77-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs77-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs77-prog";prog.id="fs77Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs77-main";main.id="fs77Main";
  var railS=document.createElement("aside");railS.className="fs77-rail fs77-rail-stage";
  var card1=document.createElement("div");card1.className="fs77-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs77Gates";gates.className="fs77-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs77-card";
  var h2=document.createElement("h3");h2.textContent=TT("الخلايا الثلاث","The three cells");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs77Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs77-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs77Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs77-centre";
  centre.appendChild(els.scene);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs77-rail fs77-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs77-tool";bT.id="fs77BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs77-badge";badge.id="fs77TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel77=panel77==="table"?null:"table";applyPanel77();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs77-tool";bG.id="fs77BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel77=panel77==="graph"?null:"graph";applyPanel77();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs77-orbi";orbi.id="fs77OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs77-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi77;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs77-dock";dock.id="fs77Dock";
  var dhead=document.createElement("div");dhead.className="fs77-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs77DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs77-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel77=null;applyPanel77();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs77-dock-body";dbody.id="fs77DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel77=null;applyPanel77();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs77-scrim";scrim.id="fs77Scrim";
  scrim.onclick=function(){panel77=null;applyPanel77();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel77();
  refreshRail77();
  if(railObs77){try{railObs77.disconnect();}catch(e){}railObs77=null;}
  if(window.MutationObserver){
    railObs77=new MutationObserver(function(){
      if(railRaf77)return;railRaf77=true;
      requestAnimationFrame(function(){railRaf77=false;refreshRail77();});
    });
    if(els.state)railObs77.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs77.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs77.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs77.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown77(){
  document.body.classList.remove("fs77");
  panel77=null;curSession77=null;railSigCache77=null;railGatesEl77=null;railListEl77=null;
  if(railObs77){try{railObs77.disconnect();}catch(e){}railObs77=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel77){panel77=null;applyPanel77();}
});
if(window.MutationObserver){
  var shellObs77=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs77"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#kcScene")&&!st.querySelector(".fs77-shell")&&curSession77)applyFs77(curSession77);
    }catch(e){}
  });
  var stageRootFs77=document.getElementById("expStage");
  if(stageRootFs77)shellObs77.observe(stageRootFs77,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs77=applyWorkspace;
    applyWorkspace=function(session){
      if(is77Session(session)){try{applyFs77(session);return;}catch(e){}}
      return prevWs77.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep77=showExpStep;
    showExpStep=function(step){var r=prevStep77.apply(this,arguments);try{if(step!=="lab")teardown77();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr77=showScreen;
    showScreen=function(id){var r=prevScr77.apply(this,arguments);try{if(id!=="scr-exp")teardown77();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns77=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns77.apply(this,arguments);try{teardown77();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs77=openExp;
    openExp=function(n){var r=prevOpenFs77.apply(this,arguments);try{if(+n!==77)teardown77();}catch(e){}return r;};
  }
}catch(e){}
})();
