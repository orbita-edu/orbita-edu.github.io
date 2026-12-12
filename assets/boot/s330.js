
"use strict";
/* =====================================================================
   Exp 61 ONLY (Lab System V2, thirtieth conversion and the
   tenth of the electricity specialty): the fullscreen
   workspace, mirroring the shipped shells of Experiments 11,
   12, 16, 17, 18, 19, 26, 27 and 50. Additive and confined to
   experiment 61: it wraps the desktop workspace hook so that,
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
var panel61=null,curSession61=null,railObs61=null,railRaf61=false,railSigCache61=null,railGatesEl61=null,railListEl61=null;
function L61(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L61(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is61Session(s){return !!(s&&s.exp&&s.exp.n===61);}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#wsScene"),state:st.querySelector("#wsState"),
    tbl:st.querySelector("#wsPaneT"),data:st.querySelector("#wsPaneG"),
    hint:st.querySelector("#wsHint"),rec:st.querySelector("#wsRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function exOf61(b){
  try{
    if(window.ORB_LAB_61&&typeof window.ORB_LAB_61.extract==="function")return window.ORB_LAB_61.extract(b);
  }catch(e){}
  return {ok:false,samples:[],fitted:null,doneSample:null};
}
function calcOf61(b){
  try{
    if(window.ORB_LAB_61&&typeof window.ORB_LAB_61.calc==="function")return window.ORB_LAB_61.calc(b);
  }catch(e){}
  return null;
}
function gateOf61(s){
  try{
    if(window.ORB_LAB_61&&typeof window.ORB_LAB_61.gateKey==="function")return window.ORB_LAB_61.gateKey(s);
  }catch(e){}
  return null;
}
function applyPanel61(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel61==="table"?"":"none";
  if(els.data)els.data.style.display=panel61==="graph"?"":"none";
  var dock=document.getElementById("fs61Dock"),main=document.getElementById("fs61Main"),
      scrim=document.getElementById("fs61Scrim"),bT=document.getElementById("fs61BtnTable"),
      bG=document.getElementById("fs61BtnGraph"),title=document.getElementById("fs61DockTitle");
  if(dock)dock.classList.toggle("open",!!panel61);
  if(main)main.classList.toggle("dock-open",!!panel61);
  if(scrim)scrim.classList.toggle("open",!!panel61);
  if(bT){bT.classList.toggle("on",panel61==="table");bT.setAttribute("aria-pressed",panel61==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel61==="graph");bG.setAttribute("aria-pressed",panel61==="graph"?"true":"false");}
  if(title)title.textContent=panel61==="table"?TT("جدول القراءات","Readings table"):panel61==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail61(){
  var s=curSession61;if(!s||!s.bench||!s.bench.samples)return;
  var b=s.bench;
  try{
    var c=calcOf61(b);if(!c)return;
    var ex=exOf61(b);
    var fit=ex.fitted||{rows:0,distinct:0,slope:null,done:false};
    var doneCount=ex.samples.filter(function(p){return p.done;}).length;
    var gk=gateOf61(s);
    var prog=document.getElementById("fs61Prog");
    if(prog)prog.textContent=TT("موازنات مسجلة ","Recorded balances ")+NUM(fit.rows)+TT(" · العينة "," · sample ")+NUM(c.ix+1)+TT(" من 3"," of 3")+TT(" · نسب مختلفة "," · distinct ratios ")+NUM(fit.distinct)+" / "+NUM(3)+(fit.done?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig61=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.power?1:0)+"|"+(c.key?1:0)+"|"+c.range+"|"+c.R1+"|"+c.R2+"|"+c.r3+"|"+c.div.toFixed(1)+"|"+c.ig.toFixed(1)+"|"+gk
      +"|"+ex.samples.map(function(p){return p.rows+":"+p.distinct+":"+(p.slope?p.slope.toFixed(1):"");}).join(",");
    var gates=document.getElementById("fs61Gates");
    var list=document.getElementById("fs61Samples");
    var stand=document.getElementById("fs61Stand");
    var railStale61=railSig61!==railSigCache61||gates!==railGatesEl61||list!==railListEl61;
    if(gates&&railStale61){
      var grows=[
        [!c.power?TT("الطاقة مطفأة: الإبرة عند الصفر لأن الدائرة مقطوعة، وشاشة المصدر تعرض شرطة، والتسجيل مرفوض حتى تشغّل الطاقة من مفتاح واجهة المصدر","The power is off: the needle rests at zero because the circuit is cut, the supply display shows dashes, and recording is refused until you switch the power on at the rocker on the supply's front panel")
          :!c.key?TT("الطاقة تعمل ومفتاح التلامس مفتوح: فرع الكاشف مقطوع والإبرة عند الصفر مهما كان الاختلال، والتسجيل مرفوض حتى تضغط مفتاح التلامس على لوحة القنطرة","The power is on and the tap key is open: the detector branch is cut and the needle rests at zero whatever the imbalance, and recording is refused until you press the tap key on the bridge board")
          :TT("الطاقة تعمل والمفتاح مغلق: الإبرة عند ","The power is on and the key is closed: the needle is at ")+NUM(c.div.toFixed(1))+TT(" قسم وتيار الكاشف "," divisions and the detector current is ")+NUM(c.ig.toFixed(1))+TT(" µA عند قراءة الصندوق "," µA at the box reading of ")+NUM(c.r3)+" Ω",c.power&&c.key],
        [gk===null?TT("ضغطة التسجيل الآن تُقبل: الإبرة عند أصغر انحراف لها عند هذه القيم، فيُحفظ الصف بقيم R1 وR2 وR3 كما هي مضبوطة بالبكرات والعجلات","A record press now is accepted: the needle is at its smallest deflection at these values, so the row is stored with R1, R2 and R3 as set by the knobs and dials")
          :gk==="off"?TT("ضغطة التسجيل الآن مرفوضة ببوابة الطاقة المطفأة: الإبرة على الصفر تعني دائرة مقطوعة لا اتزانًا","A record press now is refused by the power off gate: a needle at zero means a cut circuit, not a balance")
          :gk==="key"?TT("ضغطة التسجيل الآن مرفوضة ببوابة مفتاح التلامس المفتوح: لا قراءة حقيقية توجد والمفتاح مفتوح، فالإبرة على الصفر تعني فرعًا مقطوعًا لا اتزانًا","A record press now is refused by the open tap key gate: no real reading exists with the key open, for a needle at zero means a cut branch, not a balance")
          :TT("ضغطة التسجيل الآن مرفوضة ببوابة عدم بلوغ الاتزان: الإبرة ليست عند أصغر انحراف لها عند هذه القيم، فقرّب بالعجلات الأكبر ثم دقّق بعجلة الآحاد وجرّب خطوة في كل اتجاه","A record press now is refused by the not at balance gate: the needle is not at its smallest deflection at these values, so approach with the larger dials, then fine-tune with the units dial and try one step in each direction"),gk===null],
        [fit.distinct>=3?TT("نسب مختلفة مسجلة على العينة المركبة: ","Distinct ratios recorded on the fitted sample: ")+NUM(fit.distinct)+TT(" (بلغت الثلاثة المطلوبة لفتح الرسم والاستخراج)"," (the required three are reached, opening the graph and extraction)")
          :TT("نسب مختلفة مسجلة على العينة المركبة: ","Distinct ratios recorded on the fitted sample: ")+NUM(fit.distinct)+TT(" من 3 على الأقل لفتح الرسم والاستخراج"," of at least 3 to open the graph and extraction"),fit.distinct>=3],
        [fit.done?TT("مقاومتك المستخرجة من ميل خطك على العينة المركبة: ","Your extracted resistance from the slope of your line on the fitted sample: ")+NUM(fit.slope?fit.slope.toFixed(1):"")+" Ω"
          :TT("المقاومة المستخرجة تظهر من ميل الخط المار بالأصل في الرسم بعد اكتمال ثلاث نسب مختلفة","The extracted resistance appears from the slope of the line through the origin in the graph once three distinct ratios are complete"),fit.done],
        [doneCount>0?TT("عينات اكتمل استخراجها: ","Samples whose extraction is complete: ")+NUM(doneCount)+TT(" من 3 (إكمال أي واحدة يحقق هدف التجربة)"," of 3 (completing any one achieves the goal of the experiment)")
          :TT("لا عينة اكتمل استخراجها بعد: أكمل ثلاث نسب مختلفة على عينة واحدة","No sample's extraction is complete yet: complete three distinct ratios on one sample"),doneCount>0],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :fit.done?TT("الإنهاء من لوحة الرسم والاستخراج على العينة المركبة","Finishing is from the graph and extraction panel on the fitted sample")
          :TT("الإنهاء مقفل حتى يكتمل الاستخراج على عينة واحدة","Finishing is locked until the extraction is complete on one sample"),!!s.finished||fit.done]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs61-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale61){
      var html="";
      ex.samples.forEach(function(p,i){
        html+='<div class="fs61-lrow"><span class="grow">'+TT("العينة ","Sample ")+NUM(i+1)+TT(" · موازنات "," · balances ")+NUM(p.rows)+TT(" · نسب مختلفة "," · distinct ratios ")+NUM(p.distinct)+(p.done?TT(" · مقاومتك المستخرجة "," · your extracted resistance ")+NUM(p.slope?p.slope.toFixed(1):"")+" Ω":"")+'</span><span class="fs61-lstat">'+(p.done?TT("الاستخراج جاهز","extraction ready"):i===c.ix?TT("مركّبة الآن","fitted now"):TT("على الصينية","on the tray"))+"</span></div>";
      });
      html+='<p class="fs61-lnote">'+TT("ركّب أي عينة بضغطها على الصينية في أعلى يسار المشهد، ولكل عينة موازناتها ورسمها واستخراجها المحفوظة عند التبديل. أكمل ثلاث نسب مختلفة على عينة واحدة واستخرج مقاومتها من ميل خطك: إكمال أي عينة واحدة يحقق هدف التجربة.","Fit any sample by tapping it on the tray at the top left of the scene; each sample keeps its own balances, graph and extraction when you switch. Complete three distinct ratios on one sample and extract its resistance from the slope of your line: completing any one sample achieves the goal of the experiment.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      stand.innerHTML='<p style="margin:0">'+TT("العينة المركبة: ","Fitted sample: ")+"<b>"+NUM(c.ix+1)+"</b>"+TT(" من 3"," of 3")+"<br>"
        +TT("الطاقة: ","Power: ")+"<b>"+(c.power?TT("تعمل","on"):TT("مطفأة","off"))+"</b>"+TT(" · مفتاح التلامس: "," · tap key: ")+"<b>"+(c.key?TT("مغلق","closed"):TT("مفتوح","open"))+"</b>"+TT(" · مدى الجلفانومتر: "," · galvanometer range: ")+"<b dir=\"ltr\">×"+c.range+"</b><br>"
        +TT("ذراعا النسبة: ","Ratio arms: ")+"<b dir=\"ltr\">R1 = "+c.R1+" Ω</b>"+TT(" و"," and ")+"<b dir=\"ltr\">R2 = "+c.R2+" Ω</b>"+TT(" · النسبة R1/R2 تساوي "," · the ratio R1/R2 is ")+"<b dir=\"ltr\">"+(c.R1/c.R2).toFixed(2)+"</b><br>"
        +TT("قراءة الصندوق R3: ","Box reading R3: ")+"<b dir=\"ltr\">"+c.r3+" Ω</b>"+TT(" · الإبرة عند: "," · needle at: ")+"<b dir=\"ltr\">"+(c.div>0?"+":"")+c.div.toFixed(1)+" div</b>"+TT(" · تيار الكاشف: "," · detector current: ")+"<b dir=\"ltr\">"+c.ig.toFixed(1)+" µA</b></p>";
    }
    if(railStale61){railSigCache61=railSig61;railGatesEl61=gates;railListEl61=list;}
    var badge=document.getElementById("fs61TblCount");
    if(badge)badge.textContent=NUM(fit.rows);
  }catch(e){}
}
function openOrbi61(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:961,button:0}));}catch(e){}
  });
}
function applyFs61(session){
  curSession61=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs61-shell")){refreshRail61();return;}
  panel61=null;
  document.body.classList.add("fs61");
  stage.classList.add("fs61-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs61-shell";
  var top=document.createElement("div");top.className="fs61-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs61-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs61-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs61-prog";prog.id="fs61Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs61-main";main.id="fs61Main";
  var railS=document.createElement("aside");railS.className="fs61-rail fs61-rail-stage";
  var card1=document.createElement("div");card1.className="fs61-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs61Gates";gates.className="fs61-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs61-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات المقاومة المجهولة","Your unknown resistor samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs61Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs61-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs61Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs61-centre";
  centre.appendChild(els.scene);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs61-rail fs61-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs61-tool";bT.id="fs61BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs61-badge";badge.id="fs61TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel61=panel61==="table"?null:"table";applyPanel61();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs61-tool";bG.id="fs61BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel61=panel61==="graph"?null:"graph";applyPanel61();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs61-orbi";orbi.id="fs61OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs61-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi61;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs61-dock";dock.id="fs61Dock";
  var dhead=document.createElement("div");dhead.className="fs61-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs61DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs61-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel61=null;applyPanel61();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs61-dock-body";dbody.id="fs61DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel61=null;applyPanel61();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs61-scrim";scrim.id="fs61Scrim";
  scrim.onclick=function(){panel61=null;applyPanel61();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel61();
  refreshRail61();
  if(railObs61){try{railObs61.disconnect();}catch(e){}railObs61=null;}
  if(window.MutationObserver){
    railObs61=new MutationObserver(function(){
      if(railRaf61)return;railRaf61=true;
      requestAnimationFrame(function(){railRaf61=false;refreshRail61();});
    });
    if(els.state)railObs61.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs61.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs61.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs61.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown61(){
  document.body.classList.remove("fs61");
  panel61=null;curSession61=null;railSigCache61=null;railGatesEl61=null;railListEl61=null;
  if(railObs61){try{railObs61.disconnect();}catch(e){}railObs61=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel61){panel61=null;applyPanel61();}
});
if(window.MutationObserver){
  var shellObs61=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs61"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#wsScene")&&!st.querySelector(".fs61-shell")&&curSession61)applyFs61(curSession61);
    }catch(e){}
  });
  var stageRootFs61=document.getElementById("expStage");
  if(stageRootFs61)shellObs61.observe(stageRootFs61,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs61=applyWorkspace;
    applyWorkspace=function(session){
      if(is61Session(session)){try{applyFs61(session);return;}catch(e){}}
      return prevWs61.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep61=showExpStep;
    showExpStep=function(step){var r=prevStep61.apply(this,arguments);try{if(step!=="lab")teardown61();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr61=showScreen;
    showScreen=function(id){var r=prevScr61.apply(this,arguments);try{if(id!=="scr-exp")teardown61();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns61=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns61.apply(this,arguments);try{teardown61();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs61=openExp;
    openExp=function(n){var r=prevOpenFs61.apply(this,arguments);try{if(+n!==61)teardown61();}catch(e){}return r;};
  }
}catch(e){}
})();
