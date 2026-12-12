
"use strict";
/* =====================================================================
   Exp 76 ONLY (Lab System V2, thirty-first conversion and the
   eleventh of the electricity specialty): the fullscreen
   workspace, mirroring the shipped shells of Experiments 11,
   12, 16, 17, 18, 19, 26, 27, 50 and 61. Additive and confined to
   experiment 76: it wraps the desktop workspace hook so that,
   for this bench alone, the stage is rebuilt as a fullscreen
   three-zone workspace: a slim top bar (exit, title, counted
   chip), a stage/gates/samples rail, the bench's scene centred
   as large as the viewport allows with the record button and
   the hint under it, a tools rail (table and graph/extraction
   panel buttons, instructions, a compact Orbi entry), and the
   bench's own data blocks re-homed as a panel: a dock beside
   the bench on desktop, a bottom sheet on mobile, holding the
   bench's readings table pane and its graph and extraction
   pane in their shipped order, the table and graph buttons
   opening the same dock on their own pane. The bench engine
   (LAB_WS, wsIg, wsAtNull, the record path, the extraction and
   scoring) is not touched: every node the builder creates is
   only re-parented, never rebuilt, and every reading still
   lands in the same rows, graph, extraction and score through
   the same paint path. The samples rail lists only what the
   bench itself states openly and what the learner's own work
   shows (the sample number, its recorded balance and distinct
   ratio counts, its own extracted slope once its extraction
   opens, and its stage): the rail never displays a sample's
   hidden resistance or any value the learner has not read on
   the bench. Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes the
   body class that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel76=null,curSession76=null,railObs76=null,railRaf76=false,railSigCache76=null,railGatesEl76=null,railListEl76=null;
function L76(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L76(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is76Session(s){return !!(s&&s.exp&&s.exp.n===76);}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#cuScene"),state:st.querySelector("#cuState"),
    tbl:st.querySelector("#cuPaneT"),data:st.querySelector("#cuPaneG"),
    hint:st.querySelector("#cuHint"),rec:st.querySelector("#cuRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function exOf76(b){
  try{
    if(window.ORB_LAB_76&&typeof window.ORB_LAB_76.extract==="function")return window.ORB_LAB_76.extract(b);
  }catch(e){}
  return {ok:false,samples:[],fitted:null,doneSample:null};
}
function calcOf76(b){
  try{
    if(window.ORB_LAB_76&&typeof window.ORB_LAB_76.calc==="function")return window.ORB_LAB_76.calc(b);
  }catch(e){}
  return null;
}
function gateOf76(s){
  try{
    if(window.ORB_LAB_76&&typeof window.ORB_LAB_76.gateKey==="function")return window.ORB_LAB_76.gateKey(s);
  }catch(e){}
  return null;
}
function applyPanel76(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel76==="table"?"":"none";
  if(els.data)els.data.style.display=panel76==="graph"?"":"none";
  var dock=document.getElementById("fs76Dock"),main=document.getElementById("fs76Main"),
      scrim=document.getElementById("fs76Scrim"),bT=document.getElementById("fs76BtnTable"),
      bG=document.getElementById("fs76BtnGraph"),title=document.getElementById("fs76DockTitle");
  if(dock)dock.classList.toggle("open",!!panel76);
  if(main)main.classList.toggle("dock-open",!!panel76);
  if(scrim)scrim.classList.toggle("open",!!panel76);
  if(bT){bT.classList.toggle("on",panel76==="table");bT.setAttribute("aria-pressed",panel76==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel76==="graph");bG.setAttribute("aria-pressed",panel76==="graph"?"true":"false");}
  if(title)title.textContent=panel76==="table"?TT("جدول القراءات","Readings table"):panel76==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail76(){
  var s=curSession76;if(!s||!s.bench||!s.bench.runs)return;
  var b=s.bench;
  try{
    var c=calcOf76(b);if(!c)return;
    var ex=exOf76(b);
    var prog=document.getElementById("fs76Prog");
    if(prog)prog.textContent=TT("تشغيلات محسوبة ","Counted runs ")+NUM(c.counted)+" / "+NUM(3)+TT(" · الكل "," · total ")+NUM(c.runs)+(c.ok?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig76=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.phase+"|"+(c.weighed?1:0)+"|"+c.Iset.toFixed(2)+"|"+c.runI.toFixed(2)+"|"+Math.floor(c.tRun)+"|"+(c.spoiled?1:0)
      +"|"+c.runs+"|"+c.counted+"|"+c.excluded+"|"+(c.ok?1:0)
      +"|"+b.runs.map(function(r){return r.I.toFixed(2)+":"+Math.round(r.t)+":"+(r.spoiled?1:0);}).join(",");
    var gates=document.getElementById("fs76Gates");
    var list=document.getElementById("fs76Samples");
    var stand=document.getElementById("fs76Stand");
    var railStale76=railSig76!==railSigCache76||gates!==railGatesEl76||list!==railListEl76;
    if(gates&&railStale76){
      var phaseGate=
        c.phase==="weigh1"?(c.weighed?[TT("الكاثود على كفة الميزان وكتلته على شاشته: التسجيل الآن يحفظ هذا الوزن بالضبط ويركّب الكاثود في الخلية","The cathode is on the balance pan and its mass is on its display: recording now saves this weighing exactly and fits the cathode in the cell"),true]
          :[TT("الكاثود واقف بجانب كفة الميزان: المسه أو المس الميزان في المشهد لينتقل إلى الكفة وتظهر كتلته، فلا وزن يُسجَّل قبل ظهوره على الشاشة","The cathode stands beside the balance pan: touch it or the balance in the scene so it moves onto the pan and its mass appears, for no weighing is recorded before it shows on the display"),false])
        :c.phase==="ready"?[TT("الكاثود مركّب في الخلية وكتلته المسجلة ","The cathode is fitted in the cell and its recorded mass is ")+(c.rdM1!=null?c.rdM1.toFixed(3):"")+" g"+TT("، وذراع المفتاح مفتوحة والأميتر عند الصفر: لا تسجيل في هذه الخطوة، فالضغطة تعيد تذكيرك بضبط التيار وإغلاق الدائرة"," , the switch arm is open and the ammeter is at zero: there is no recording in this step, and a press reminds you to set the current and close the circuit"),false]
        :c.phase==="run"?(c.tRun>=300?[TT("الترسيب جرى 300 s على الأقل بتيار ","The deposition has run for at least 300 s at a current of ")+c.runI.toFixed(2)+" A"+TT(": فتح الدائرة من ذراع المفتاح متاح الآن، والتسجيل يأتي بعد تجميد القراءتين"," : opening the circuit from the switch arm is now available, and recording comes after the two readings freeze"),true]
          :[TT("الترسيب جارٍ بتيار ","The deposition is running at a current of ")+c.runI.toFixed(2)+" A"+TT(" ومضى "," and ")+NUM(Math.floor(c.tRun))+TT(" s من 300 s على الأقل: فتح الدائرة مرفوض قبل اكتمالها، والتسجيل مرفوض أثناء الترسيب"," s of the at least 300 s have passed: opening the circuit is refused before they complete, and recording is refused during the deposition"),false])
        :c.phase==="stopped"?[TT("الدائرة مفتوحة والأميتر وساعة الإيقاف متجمدان عند ","The circuit is open and the ammeter and the stopwatch are frozen at ")+c.runI.toFixed(2)+" A "+TT("و","and ")+NUM(Math.floor(c.tRun))+TT(" s: التسجيل الآن يحفظ القراءتين كما تعرضان بالضبط"," s: recording now saves the two readings exactly as displayed"),true]
        :c.phase==="wash"?[TT("الكاثود في حوض الغسيل بعد الترسيب: المسه أو المس الحوض فيُغسل ويجفف ويعود إلى الميزان، فلا تسجيل قبل الوزن الثاني","The cathode is in the washing basin after the deposition: touch it or the basin and it is washed and dried and returns to the balance, so there is no recording before the second weighing"),false]
        :[TT("الكاثود المغسول المجفف على الميزان وكتلته الجديدة على شاشته: التسجيل الآن يحفظ الوزن الثاني ويُسجَّل التشغيل في جدولك","The washed and dried cathode is on the balance and its new mass is on its display: recording now saves the second weighing and records the run in your table"),true];
      var grows=[
        phaseGate,
        [c.counted>=3?TT("تشغيلات محسوبة في جدولك: ","Counted runs in your table: ")+NUM(c.counted)+TT(" (بلغت الثلاثة المطلوبة لفتح الاستخراج)"," (the required three are reached, opening the extraction)")
          :TT("تشغيلات محسوبة في جدولك: ","Counted runs in your table: ")+NUM(c.counted)+TT(" من 3 على الأقل لفتح الاستخراج"," of at least 3 to open the extraction"),c.counted>=3],
        [c.excluded===0?TT("لا تشغيل مستبعدًا في جدولك حتى الآن: كل تشغيل مسجل محسوب في الاستخراج","No excluded run in your table so far: every recorded run counts in the extraction")
          :TT("تشغيلات مستبعدة في جدولك: ","Excluded runs in your table: ")+NUM(c.excluded)
            +(c.spoiledEx?TT("، منها ترسيب إسفنجي بتيار أعلى من حد التماسك 0.90 A ففقد جزءًا منه في الغسيل والتجفيف"," , among them a spongy deposit at a current above the 0.90 A coherence limit that lost part of itself in the washing and drying"):"")
            +(c.lowQEx?TT("، ومنها شحنة أقل من الحد المعلن 150 C"," , and among them a charge below the stated 150 C limit"):"")
            +(c.nonposEx?TT("، ومنها كتلة مترسبة غير موجبة"," , and among them a non-positive deposited mass"):""),c.excluded===0],
        [c.ok?TT("مكافئك الكهروكيميائي المستخرج من ميل خط كتلتك ضد الشحنة: ","Your extracted electrochemical equivalent from the slope of your mass against charge line: ")+NUM(c.Z?c.Z.toFixed(3):"")+" mg/C"
          :TT("المكافئ الكهروكيميائي يظهر من ميل خط الكتلة ضد الشحنة المار بالأصل بعد اكتمال 3 تشغيلات محسوبة","The electrochemical equivalent appears from the slope of the mass against charge line through the origin once 3 counted runs are complete"),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى يكتمل الاستخراج بثلاثة تشغيلات محسوبة","Finishing is locked until the extraction is complete with three counted runs"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs76-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale76){
      var html="";
      if(!b.runs.length){
        html+='<p class="fs76-lnote">'+TT("لا تشغيلات مسجلة بعد: كل تشغيل يبدأ بكاثود نظيف جديد توزنه بنفسك، وينتهي بوزنه بعد الترسيب والغسيل والتجفيف.","No runs recorded yet: every run starts with a new clean cathode that you weigh yourself, and ends with weighing it after the deposition, washing and drying.")+"</p>";
      }
      b.runs.forEach(function(r,i){
        var Q=r.I*r.t,m=r.m2-r.m1;
        var st=r.spoiled?TT("مستبعد: ترسيب إسفنجي","excluded: spongy deposit"):!(m>0)?TT("مستبعد: كتلة غير موجبة","excluded: non-positive mass"):Q<150?TT("مستبعد: شحنة قليلة","excluded: low charge"):TT("محسوب","counted");
        html+='<div class="fs76-lrow"><span class="grow">'+TT("التشغيل ","Run ")+NUM(i+1)+TT(" · التيار "," · current ")+"<b dir=\"ltr\">"+r.I.toFixed(2)+" A</b>"+TT(" · الزمن "," · time ")+"<b dir=\"ltr\">"+r.t.toFixed(0)+" s</b>"+TT(" · الشحنة "," · charge ")+"<b dir=\"ltr\">"+Math.round(Q)+" C</b>"+TT(" · المترسبة "," · deposited ")+"<b dir=\"ltr\">"+Math.round(m*1000)+" mg</b>"+(m>0&&Q>0?TT(" · Z له "," · its Z ")+"<b dir=\"ltr\">"+(1000*m/Q).toFixed(3)+" mg/C</b>":"")+'</span><span class="fs76-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs76-lnote">'+TT("غيّر التيار بممسحة الريوستات من تشغيل لآخر حتى تتعدد نقاط رسمك، واختر تيارًا معتدلًا لا يتجاوز 0.90 A وزمنًا لا يقل عن 300 s حتى يُحسب التشغيل.","Change the current with the rheostat wiper from run to run so your graph gains points, and choose a moderate current not exceeding 0.90 A and a time of at least 300 s so the run counts.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=c.phase==="weigh1"?TT("وزن الكاثود قبل الترسيب","weighing the cathode before deposition")
        :c.phase==="ready"?TT("ضبط التيار قبل إغلاق الدائرة","setting the current before closing the circuit")
        :c.phase==="run"?TT("الترسيب جارٍ","deposition running")
        :c.phase==="stopped"?TT("القراءتان متجمدتان بعد فتح الدائرة","the two readings frozen after opening the circuit")
        :c.phase==="wash"?TT("غسيل الكاثود وتجفيفه","washing and drying the cathode")
        :TT("وزن الكاثود بعد الترسيب","weighing the cathode after deposition");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +(c.phase==="ready"||c.phase==="run"||c.phase==="stopped"
          ?TT("التيار المضبوط بالريوستات: ","Current set with the rheostat: ")+"<b dir=\"ltr\">"+(c.phase==="ready"?c.Iset:c.runI).toFixed(2)+" A</b>"+(c.phase==="run"?TT(" · مضى من الترسيب "," · elapsed deposition ")+"<b dir=\"ltr\">"+Math.floor(c.tRun)+" s</b>"+(c.spoiled?TT(" · الترسيب فوق حد التماسك فهو إسفنجي"," · the deposit is above the coherence limit, so it is spongy"):""):"")+"<br>"
          :"")
        +(c.rdM1!=null?TT("كتلة الكاثود المسجلة قبل الترسيب: ","Recorded cathode mass before deposition: ")+"<b dir=\"ltr\">"+c.rdM1.toFixed(3)+" g</b><br>":"")
        +TT("تشغيلات مسجلة: ","Recorded runs: ")+"<b>"+NUM(c.runs)+"</b>"+TT(" · محسوبة "," · counted ")+"<b>"+NUM(c.counted)+"</b>"+TT(" · مستبعدة "," · excluded ")+"<b>"+NUM(c.excluded)+"</b>"
        +(c.ok?("<br>"+TT("Z المستخرجة من ميل خطك: ","Z extracted from the slope of your line: ")+"<b dir=\"ltr\">"+(c.Z?c.Z.toFixed(3):"")+" mg/C</b>"):"")
        +"</p>";
    }
    if(railStale76){railSigCache76=railSig76;railGatesEl76=gates;railListEl76=list;}
    var badge=document.getElementById("fs76TblCount");
    if(badge)badge.textContent=NUM(c.runs);
  }catch(e){}
}
function openOrbi76(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:976,button:0}));}catch(e){}
  });
}
function applyFs76(session){
  curSession76=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs76-shell")){refreshRail76();return;}
  panel76=null;
  document.body.classList.add("fs76");
  stage.classList.add("fs76-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs76-shell";
  var top=document.createElement("div");top.className="fs76-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs76-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs76-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs76-prog";prog.id="fs76Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs76-main";main.id="fs76Main";
  var railS=document.createElement("aside");railS.className="fs76-rail fs76-rail-stage";
  var card1=document.createElement("div");card1.className="fs76-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs76Gates";gates.className="fs76-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs76-card";
  var h2=document.createElement("h3");h2.textContent=TT("تشغيلاتك المسجلة","Your recorded runs");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs76Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs76-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs76Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs76-centre";
  centre.appendChild(els.scene);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs76-rail fs76-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs76-tool";bT.id="fs76BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs76-badge";badge.id="fs76TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel76=panel76==="table"?null:"table";applyPanel76();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs76-tool";bG.id="fs76BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel76=panel76==="graph"?null:"graph";applyPanel76();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs76-orbi";orbi.id="fs76OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs76-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi76;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs76-dock";dock.id="fs76Dock";
  var dhead=document.createElement("div");dhead.className="fs76-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs76DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs76-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel76=null;applyPanel76();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs76-dock-body";dbody.id="fs76DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel76=null;applyPanel76();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs76-scrim";scrim.id="fs76Scrim";
  scrim.onclick=function(){panel76=null;applyPanel76();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel76();
  refreshRail76();
  if(railObs76){try{railObs76.disconnect();}catch(e){}railObs76=null;}
  if(window.MutationObserver){
    railObs76=new MutationObserver(function(){
      if(railRaf76)return;railRaf76=true;
      requestAnimationFrame(function(){railRaf76=false;refreshRail76();});
    });
    if(els.state)railObs76.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs76.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs76.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs76.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown76(){
  document.body.classList.remove("fs76");
  panel76=null;curSession76=null;railSigCache76=null;railGatesEl76=null;railListEl76=null;
  if(railObs76){try{railObs76.disconnect();}catch(e){}railObs76=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel76){panel76=null;applyPanel76();}
});
if(window.MutationObserver){
  var shellObs76=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs76"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#cuScene")&&!st.querySelector(".fs76-shell")&&curSession76)applyFs76(curSession76);
    }catch(e){}
  });
  var stageRootFs76=document.getElementById("expStage");
  if(stageRootFs76)shellObs76.observe(stageRootFs76,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs76=applyWorkspace;
    applyWorkspace=function(session){
      if(is76Session(session)){try{applyFs76(session);return;}catch(e){}}
      return prevWs76.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep76=showExpStep;
    showExpStep=function(step){var r=prevStep76.apply(this,arguments);try{if(step!=="lab")teardown76();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr76=showScreen;
    showScreen=function(id){var r=prevScr76.apply(this,arguments);try{if(id!=="scr-exp")teardown76();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns76=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns76.apply(this,arguments);try{teardown76();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs76=openExp;
    openExp=function(n){var r=prevOpenFs76.apply(this,arguments);try{if(+n!==76)teardown76();}catch(e){}return r;};
  }
}catch(e){}
})();
