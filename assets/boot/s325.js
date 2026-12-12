
"use strict";
/* =====================================================================
   Exp 50 ONLY (Lab System V2, twenty-ninth conversion and the
   ninth of the electricity specialty): the fullscreen
   workspace, mirroring the shipped shells of Experiments 11,
   12, 16, 17, 18, 19, 26 and 27. Additive and confined to
   experiment 50: it wraps the desktop workspace hook so that,
   for this bench alone, the stage is rebuilt as a fullscreen
   three-zone workspace: a slim top bar (exit, title, counted
   chip), a stage/gates/samples rail, the bench's stage 1 scene
   centred as large as the viewport allows with the record
   button and the hint under it, a tools rail (table and
   graph/extraction panel buttons, instructions, a compact
   Orbi entry), and the bench's own data blocks re-homed as a
   panel: a dock beside the bench on desktop, a bottom sheet
   on mobile, holding the stage 1 table and graph block and
   the whole stage 2 block (its conversion scene, decade
   boxes, test captures, comparison and finish button) in
   their shipped order, the table and graph buttons opening
   the same dock scrolled to their own section of the stage 1
   block. The bench engine (LAB_GALV, galv2Calc, the record
   path, the stage 2 fit, capture, compare and scoring) is not
   touched: every node the builder creates is only
   re-parented, never rebuilt, and every reading still lands
   in the same rows, graph, extraction and score through the
   same paint path. The samples rail lists only what the bench
   itself states openly and what the learner's own work shows
   (the sample number, its recorded row and distinct current
   counts, its own measured figure of merit once its graph
   extracts it, and its stage): the rail never displays a
   sample's hidden figure of merit or any value the learner
   has not read on the bench. Every other experiment keeps the
   existing workspace exactly as it is, and leaving the lab
   removes the body class that scopes every style above, with
   no residue.
   ===================================================================== */
(function(){
var panel50=null,curSession50=null,railObs50=null,railRaf50=false,railSigCache50=null,railGatesEl50=null,railListEl50=null;
function L50(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L50(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is50Session(s){return !!(s&&s.exp&&s.exp.n===50);}
function fmtR50(v){return v>=100?String(Math.round(v)):String(parseFloat(v.toFixed(4)));}
function galvEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#galv2Scene"),state:st.querySelector("#galv2State"),
    data:st.querySelector("#galv2Data"),stage2:st.querySelector("#galv2Stage2"),hint:st.querySelector("#galv2Hint"),
    rec:st.querySelector("#galv2Record"),instr:st.querySelector("#labInstrBtn")};
}
function exOf50(b){
  try{
    if(window.ORB_LAB_50&&typeof window.ORB_LAB_50.extract==="function")return window.ORB_LAB_50.extract(b);
  }catch(e){}
  return {ok:false,samples:[],fitted:null};
}
function calcOf50(b){
  try{
    if(window.ORB_LAB_50&&typeof window.ORB_LAB_50.calc==="function")return window.ORB_LAB_50.calc(b);
  }catch(e){}
  return null;
}
function gateOf50(s){
  try{
    if(window.ORB_LAB_50&&typeof window.ORB_LAB_50.gateKey==="function")return window.ORB_LAB_50.gateKey(s);
  }catch(e){}
  return null;
}
function scrollDock50(){
  if(!panel50)return;
  var db=document.getElementById("fs50DockBody");if(!db)return;
  var data=document.getElementById("galv2Data");if(!data)return;
  var target=null;
  var h3s=data.querySelectorAll("h3");
  if(panel50==="table")target=h3s[0]||data;
  else if(panel50==="graph")target=h3s[1]||h3s[0]||data;
  if(target){
    var top=target.getBoundingClientRect().top-db.getBoundingClientRect().top+db.scrollTop-6;
    db.scrollTop=Math.max(0,top);
  }
}
function applyPanel50(){
  var els=galvEls();if(!els)return;
  var dock=document.getElementById("fs50Dock"),main=document.getElementById("fs50Main"),
      scrim=document.getElementById("fs50Scrim"),bT=document.getElementById("fs50BtnTable"),
      bG=document.getElementById("fs50BtnGraph"),title=document.getElementById("fs50DockTitle");
  if(dock)dock.classList.toggle("open",!!panel50);
  if(main)main.classList.toggle("dock-open",!!panel50);
  if(scrim)scrim.classList.toggle("open",!!panel50);
  if(bT){bT.classList.toggle("on",panel50==="table");bT.setAttribute("aria-pressed",panel50==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel50==="graph");bG.setAttribute("aria-pressed",panel50==="graph"?"true":"false");}
  if(title)title.textContent=panel50==="table"?TT("جدول القراءات","Readings table"):panel50==="graph"?TT("الرسم والاستخراج والمرحلة الثانية","Graph, extraction and stage 2"):"";
  if(panel50)setTimeout(scrollDock50,30);
}
function refreshRail50(){
  var s=curSession50;if(!s||!s.bench||!s.bench.samples)return;
  var b=s.bench;
  try{
    var c=calcOf50(b);if(!c)return;
    var ex=exOf50(b);
    var fit=ex.fitted||{rows:0,distinct:0,stage:"s1",done:false,kL:null};
    var gk=gateOf50(s);
    var prog=document.getElementById("fs50Prog");
    if(prog)prog.textContent=TT("قراءات مسجلة ","Recorded readings ")+NUM(fit.rows)+TT(" · العينة "," · sample ")+NUM(c.ix+1)+TT(" من 3"," of 3")+(fit.done?TT(" · الاستخراج جاهز"," · extraction ready"):fit.stage!=="s1"?TT(" · المرحلة الأولى مكتملة"," · stage 1 complete"):"");
    var railSig50=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.on?1:0)+"|"+c.srcI+"|"+(c.rev?1:0)+"|"+c.dSigned+"|"+gk
      +"|"+ex.samples.map(function(p){return p.rows+":"+p.distinct+":"+p.stage+":"+(p.kL?p.kL.toFixed(3):"");}).join(",")
      +"|"+(c.fitted?1:0)+(c.capA?1:0)+(c.capV?1:0)+(c.compared?1:0)+"|"+c.sh+"|"+c.rm;
    var gates=document.getElementById("fs50Gates");
    var list=document.getElementById("fs50Samples");
    var stand=document.getElementById("fs50Stand");
    var railStale50=railSig50!==railSigCache50||gates!==railGatesEl50||list!==railListEl50;
    if(gates&&railStale50){
      var grows=[
        [c.on?TT("الطاقة تعمل والمؤشر يستقر عند ","The power is on and the needle rests at ")+NUM(c.dSigned)+TT(" قسم عند إعداد المصدر الحالي "," divisions at the current source setting of ")+NUM(c.srcI)+" µA":TT("الطاقة مطفأة: الإبرة عند الصفر، وشاشة المصدر مطفأة، والتسجيل مرفوض حتى تضغط مفتاح الطاقة على واجهة المصدر","The power is off: the needle rests at zero, the source display is dark, and recording is refused until you press the power switch on the source's front panel"),c.on],
        [gk===null?TT("ضغطة التسجيل الآن تُقبل: الانحراف المعروض يُلتقط بعينه عند أصغر تدريج الأداة، قسم كامل واحد","A record press now is accepted: the displayed deflection is captured itself at the instrument's least count of one whole division"):gk==="off"?TT("ضغطة التسجيل الآن مرفوضة ببوابة الطاقة المطفأة: لا تيار يمر في الملف أصلًا فلا انحراف يوجد ليُقرأ","A record press now is refused by the power off gate: no current passes through the coil at all, so there is no deflection in existence to read"):TT("ضغطة التسجيل الآن مرفوضة ببوابة الانحراف الصفري: انحراف مقداره صفر لا يضيف قياسًا إلى الجدول","A record press now is refused by the zero deflection gate: a deflection of zero adds no measurement to the table"),gk===null],
        [fit.distinct>=4?TT("تيارات مختلفة مسجلة على العينة المركبة: ","Distinct currents recorded on the fitted sample: ")+NUM(fit.distinct)+TT(" (بلغت الأربعة المطلوبة لفتح الرسم والمرحلة الثانية)"," (the required four are reached, opening the graph and stage 2)"):TT("تيارات مختلفة مسجلة على العينة المركبة: ","Distinct currents recorded on the fitted sample: ")+NUM(fit.distinct)+TT(" من 4 على الأقل لفتح الرسم والمرحلة الثانية"," of at least 4 to open the graph and stage 2"),fit.distinct>=4],
        [fit.kL?TT("معامل جدارتك مستخرج من ميل خط أفضل مطابقة في رسمك: ","Your figure of merit is extracted from the slope of the best fit line of your graph: ")+fit.kL.toFixed(3)+" µA/div":TT("معامل الجدارة يظهر من ميل خط أفضل مطابقة في الرسم بعد اكتمال أربعة تيارات مختلفة","The figure of merit appears from the slope of the best fit line in the graph once four distinct currents are complete"),!!fit.kL],
        [fit.done?TT("المرحلة الثانية مكتملة على العينة المركبة: رُكّب الشنت والمضاعف والتُقط الاختباران وقورن العدّادان بالمرجعيين","Stage 2 is complete on the fitted sample: the shunt and multiplier are fitted, both tests are captured and the meters are compared with the references"):fit.stage==="ready"?TT("العدّادان المحوّلان مركّبان على العينة المركبة والقراءتان ملتقطتان: المقارنة بالمرجعيين هي الخطوة التالية","The converted meters are fitted on the fitted sample and both readings are captured: comparing with the references is the next step"):fit.stage==="fitted"?TT("العدّادان المحوّلان مركّبان على العينة المركبة: التقط قراءة كل اختبار من إبرتيه بزرّه (المقاطع: التيار ","The converted meters are fitted on the fitted sample: capture each test's reading from its two needles with its button (captured: current ")+(c.capA?TT("تم","done"):TT("لا","no"))+TT("، الجهد "," · voltage ")+(c.capV?TT("تم","done"):TT("لا","no"))+")":fit.stage==="open"?TT("المرحلة الثانية مفتوحة على العينة المركبة: احسب الشنت والمضاعف من معامل جدارتك واضبطهما على عجلات الصندوقين ثم ركّبهما","Stage 2 is open on the fitted sample: work out the shunt and the multiplier from your figure of merit, set them on the dials of the two boxes, then fit them"):TT("المرحلة الثانية مقفلة حتى تكتمل المرحلة الأولى على عينة واحدة: أربعة تيارات مختلفة ومعامل جدارة مستخرج","Stage 2 is locked until stage 1 is complete on one sample: four distinct currents and an extracted figure of merit"),fit.done||fit.stage==="ready"],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :fit.done?TT("الاستخراج محسوب من قياساتك على العينة المركبة: الإنهاء من لوحة المرحلة الثانية","The extraction is computed from your measurements on the fitted sample: finishing is from the stage 2 panel")
          :TT("الاستخراج مقفل حتى تكتمل الشروط على عينة واحدة","The extraction is locked until the conditions are complete on one sample"),!!s.finished||fit.done]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs50-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale50){
      var html="";
      ex.samples.forEach(function(p,i){
        html+='<div class="fs50-lrow"><span class="grow">'+TT("العينة ","Sample ")+NUM(i+1)+TT(" · قراءات "," · readings ")+NUM(p.rows)+TT(" · تيارات مختلفة "," · distinct currents ")+NUM(p.distinct)+(p.kL?TT(" · معامل جدارتك المقاس "," · your measured figure of merit ")+p.kL.toFixed(3)+" µA/div":"")+'</span><span class="fs50-lstat">'+(p.done?TT("الاستخراج جاهز","extraction ready"):i===c.ix?TT("مركّبة الآن","fitted now"):TT("على الصينية","on the tray"))+"</span></div>";
      });
      html+='<p class="fs50-lnote">'+TT("ركّب أي عينة بلمسها على الصينية أعلى يمين المشهد، ولكل عينة قراءاتها ورسمها ومرحلتها الثانية المحفوظة عند التبديل. أكمل الشروط على عينة واحدة واستخرج معامل جدارتها وحوّلها واختبر عدّاديها: إكمال أي عينة واحدة يحقق هدف التجربة.","Fit any sample by tapping it on the tray at the top right of the scene; each sample keeps its own readings, graph and stage 2 when you switch. Complete the conditions on one sample, extract its figure of merit, convert it and test its meters: completing any one sample achieves the goal of the experiment.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      stand.innerHTML='<p style="margin:0">'+TT("العينة المركبة: ","Fitted sample: ")+"<b>"+NUM(c.ix+1)+"</b>"+TT(" من 3"," of 3")+"<br>"
        +TT("الطاقة: ","Power: ")+"<b>"+(c.on?TT("تعمل","on"):TT("مطفأة","off"))+"</b>"+TT(" · إعداد المصدر: "," · source setting: ")+"<b dir=\"ltr\">"+(c.on?c.srcI+" µA":"OFF")+"</b><br>"
        +TT("مفتاح العكس: ","Reversing switch: ")+"<b>"+(c.rev?TT("عكسي","Reverse"):TT("أمامي","Forward"))+"</b>"+TT(" · الإبرة عند: "," · needle at: ")+"<b dir=\"ltr\">"+(c.dSigned>0?"+":"")+c.dSigned+" div</b><br>"
        +TT("مقاومة الملف المعلنة: ","Stated coil resistance: ")+"<b dir=\"ltr\">Rg = "+c.Rg+" Ω</b><br>"
        +TT("صندوق الشنت مضبوط على: ","Shunt box set to: ")+"<b dir=\"ltr\">"+fmtR50(c.sh)+" Ω</b>"+TT(" · صندوق المضاعف: "," · multiplier box: ")+"<b dir=\"ltr\">"+fmtR50(c.rm)+" Ω</b>"
        +(c.fitted?"<br>"+TT("انحرافا الاختبارين على عدّاديك المحوّلين: ","The two test deflections on your converted meters: ")+"<b dir=\"ltr\">"+c.dA+" div</b>"+TT(" عند 0.8 A و"," at 0.8 A and ")+"<b dir=\"ltr\">"+c.dV+" div</b>"+TT(" عند 8 V"," at 8 V"):"")+"</p>";
    }
    if(railStale50){railSigCache50=railSig50;railGatesEl50=gates;railListEl50=list;}
    var badge=document.getElementById("fs50TblCount");
    if(badge)badge.textContent=NUM(fit.rows);
  }catch(e){}
}
function openOrbi50(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:950,button:0}));}catch(e){}
  });
}
function applyFs50(session){
  curSession50=session;
  var els=galvEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs50-shell")){refreshRail50();return;}
  panel50=null;
  document.body.classList.add("fs50");
  stage.classList.add("fs50-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs50-shell";
  var top=document.createElement("div");top.className="fs50-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs50-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs50-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs50-prog";prog.id="fs50Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs50-main";main.id="fs50Main";
  var railS=document.createElement("aside");railS.className="fs50-rail fs50-rail-stage";
  var card1=document.createElement("div");card1.className="fs50-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs50Gates";gates.className="fs50-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs50-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات الجلفانومتر","Your galvanometer samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs50Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs50-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs50Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs50-centre";
  centre.appendChild(els.scene);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs50-rail fs50-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs50-tool";bT.id="fs50BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs50-badge";badge.id="fs50TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel50=panel50==="table"?null:"table";applyPanel50();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs50-tool";bG.id="fs50BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel50=panel50==="graph"?null:"graph";applyPanel50();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs50-orbi";orbi.id="fs50OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs50-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi50;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs50-dock";dock.id="fs50Dock";
  var dhead=document.createElement("div");dhead.className="fs50-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs50DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs50-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel50=null;applyPanel50();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs50-dock-body";dbody.id="fs50DockBody";
  if(els.data)dbody.appendChild(els.data);
  if(els.stage2)dbody.appendChild(els.stage2);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel50=null;applyPanel50();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs50-scrim";scrim.id="fs50Scrim";
  scrim.onclick=function(){panel50=null;applyPanel50();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel50();
  refreshRail50();
  if(railObs50){try{railObs50.disconnect();}catch(e){}railObs50=null;}
  if(window.MutationObserver){
    railObs50=new MutationObserver(function(){
      if(railRaf50)return;railRaf50=true;
      requestAnimationFrame(function(){railRaf50=false;refreshRail50();});
    });
    if(els.state)railObs50.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.data)railObs50.observe(els.data,{childList:true,subtree:true});
    if(els.stage2)railObs50.observe(els.stage2,{childList:true,subtree:true});
    if(els.scene)railObs50.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown50(){
  document.body.classList.remove("fs50");
  panel50=null;curSession50=null;railSigCache50=null;railGatesEl50=null;railListEl50=null;
  if(railObs50){try{railObs50.disconnect();}catch(e){}railObs50=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel50){panel50=null;applyPanel50();}
});
if(window.MutationObserver){
  var shellObs50=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs50"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#galv2Scene")&&!st.querySelector(".fs50-shell")&&curSession50)applyFs50(curSession50);
    }catch(e){}
  });
  var stageRootFs50=document.getElementById("expStage");
  if(stageRootFs50)shellObs50.observe(stageRootFs50,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs50=applyWorkspace;
    applyWorkspace=function(session){
      if(is50Session(session)){try{applyFs50(session);return;}catch(e){}}
      return prevWs50.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep50=showExpStep;
    showExpStep=function(step){var r=prevStep50.apply(this,arguments);try{if(step!=="lab")teardown50();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr50=showScreen;
    showScreen=function(id){var r=prevScr50.apply(this,arguments);try{if(id!=="scr-exp")teardown50();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns50=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns50.apply(this,arguments);try{teardown50();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs50=openExp;
    openExp=function(n){var r=prevOpenFs50.apply(this,arguments);try{if(+n!==50)teardown50();}catch(e){}return r;};
  }
}catch(e){}
})();
