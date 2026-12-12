
"use strict";
/* =====================================================================
   Exp 19 ONLY (Lab System V2, twenty-sixth conversion and the
   sixth of the electricity specialty): the fullscreen
   workspace, mirroring the shipped shells of Experiments 11,
   12, 16, 17 and 18. Additive and confined to experiment 19: it
   wraps the desktop workspace hook so that, for this bench
   alone, the stage is rebuilt as a fullscreen three-zone
   workspace: a slim top bar (exit, title, counted chip), a
   stage/gates/samples rail, the bench scene centred as large
   as the viewport allows with the record button and the hint
   under it, a tools rail (table and graph/extraction panel
   buttons, instructions, a compact Orbi entry), and the
   bench's own data block re-homed as a panel: a dock beside
   the bench on desktop, a bottom sheet on mobile, the table
   and graph buttons opening the same dock scrolled to their
   own section of the bench's block. The bench engine
   (pow2Calc, pow2GenSamples, buildPowBench, paintPowData, the
   gates, tolerances, scoring and extraction) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same rows,
   graph, extraction and score through the same paint path.
   The samples rail lists only what the bench itself states
   openly and what the learner's own work shows (the sample
   number, its recorded row and distinct voltage counts and
   whether its extraction is computed): the rail never displays
   a sample's hidden resistance or any value the learner has
   not read on the two displays. Every other experiment keeps
   the existing workspace exactly as it is, and leaving the lab
   removes the body class that scopes every style above, with
   no residue.
   ===================================================================== */
(function(){
var panel19=null,curSession19=null,railObs19=null,railRaf19=false,railSigCache19=null,railGatesEl19=null,railListEl19=null;
function L19(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L19(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is19Session(s){return !!(s&&s.exp&&s.exp.n===19);}
function powEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#powScene"),state:st.querySelector("#powState"),
    data:st.querySelector("#powData"),hint:st.querySelector("#powHint"),
    rec:st.querySelector("#powRecord"),instr:st.querySelector("#labInstrBtn")};
}
function exOf19(b){
  try{
    if(window.ORB_LAB_19&&typeof window.ORB_LAB_19.extract==="function")return window.ORB_LAB_19.extract(b);
  }catch(e){}
  return {ok:false,samples:[],fitted:null};
}
function calcOf19(b){
  try{
    if(window.ORB_LAB_19&&typeof window.ORB_LAB_19.calc==="function")return window.ORB_LAB_19.calc(b);
  }catch(e){}
  return null;
}
function scrollDock19(){
  if(!panel19)return;
  var db=document.getElementById("fs19DockBody");if(!db)return;
  var data=document.getElementById("powData");if(!data)return;
  var target=null;
  var h3s=data.querySelectorAll("h3");
  if(panel19==="table")target=h3s[0]||data;
  else if(panel19==="graph")target=h3s[h3s.length-1]||data;
  if(target){
    var top=target.getBoundingClientRect().top-db.getBoundingClientRect().top+db.scrollTop-6;
    db.scrollTop=Math.max(0,top);
  }
}
function applyPanel19(){
  var els=powEls();if(!els)return;
  var dock=document.getElementById("fs19Dock"),main=document.getElementById("fs19Main"),
      scrim=document.getElementById("fs19Scrim"),bT=document.getElementById("fs19BtnTable"),
      bG=document.getElementById("fs19BtnGraph"),title=document.getElementById("fs19DockTitle");
  if(dock)dock.classList.toggle("open",!!panel19);
  if(main)main.classList.toggle("dock-open",!!panel19);
  if(scrim)scrim.classList.toggle("open",!!panel19);
  if(bT){bT.classList.toggle("on",panel19==="table");bT.setAttribute("aria-pressed",panel19==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel19==="graph");bG.setAttribute("aria-pressed",panel19==="graph"?"true":"false");}
  if(title)title.textContent=panel19==="table"?TT("جدول القراءات","Readings table"):panel19==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
  if(panel19)setTimeout(scrollDock19,30);
}
function refreshRail19(){
  var s=curSession19;if(!s||!s.bench||!s.bench.samples)return;
  var b=s.bench;
  try{
    var c=calcOf19(b);if(!c)return;
    var ex=exOf19(b);
    var fit=ex.fitted||{rows:0,distinct:0,spanOk:false,done:false};
    var prog=document.getElementById("fs19Prog");
    if(prog)prog.textContent=TT("قراءات مسجلة ","Recorded readings ")+NUM(fit.rows)+TT(" · جهود مختلفة "," · different voltages ")+NUM(fit.distinct)+TT(" / "," / ")+NUM(5)+(fit.done?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig19=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.on?1:0)
      +"|"+c.dispS.toFixed(1)+"|"+c.dispI.toFixed(2)
      +"|"+ex.samples.map(function(p){return p.rows+":"+p.distinct+":"+(p.done?1:0);}).join(",");
    var gates=document.getElementById("fs19Gates");
    var list=document.getElementById("fs19Samples");
    var stand=document.getElementById("fs19Stand");
    var railStale19=railSig19!==railSigCache19||gates!==railGatesEl19||list!==railListEl19;
    if(gates&&railStale19){
      var grows=[
        [c.on?TT("مفتاح السكين مغلق والدائرة مكتملة: العدادان يقرآن والمصباح يتوهج بقدرته","The knife switch is closed and the circuit is complete: the two meters read and the lamp glows with its power"):TT("مفتاح السكين مفتوح: الشاشتان عند الصفر والتسجيل مرفوض حتى تلمس شفرة المفتاح أعلى المشهد","The knife switch is open: both displays read zero and recording is refused until you tap the switch blade at the top of the scene"),c.on],
        [fit.distinct>=5?TT("جهود مختلفة مسجلة: ","Different voltages recorded: ")+NUM(fit.distinct)+TT(" من 5 على الأقل"," of at least 5"):TT("جهود مختلفة مسجلة: ","Different voltages recorded: ")+NUM(fit.distinct)+TT(" من 5 (الاستخراج يحتاج 5 جهود مختلفة على الأقل)"," of 5 (the extraction needs at least 5 different voltages)"),fit.distinct>=5],
        [fit.spanOk?TT("الجهود موزعة على مدى القياس كله: قراءة عند 7.5 V أو أقل وأخرى عند 14 V أو أكثر","The voltages are spread over the whole measurement range: a reading at 7.5 V or less and another at 14 V or more"):TT("وزّع الجهود على مدى القياس كله: قراءة عند 7.5 V أو أقل وقراءة عند 14 V أو أكثر","Spread the voltages over the whole measurement range: a reading at 7.5 V or less and a reading at 14 V or more"),fit.spanOk],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :fit.done?TT("الاستخراج محسوب من ميل خطك على العينة المركبة: الإنهاء من لوحة الرسم والاستخراج","The extraction is computed from the slope of your line on the fitted sample: finishing is from the graph and extraction panel")
          :TT("الاستخراج مقفل حتى تكتمل الشروط على عينة واحدة","The extraction is locked until the conditions are complete on one sample"),!!s.finished||fit.done]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs19-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale19){
      var html="";
      ex.samples.forEach(function(p,i){
        html+='<div class="fs19-lrow"><span class="grow">'+TT("العينة ","Sample ")+NUM(i+1)+TT(" · قراءات "," · readings ")+NUM(p.rows)+TT(" · جهود مختلفة "," · different voltages ")+NUM(p.distinct)+'</span><span class="fs19-lstat">'+(p.done?TT("الاستخراج جاهز","extraction ready"):i===c.ix?TT("مركّبة الآن","fitted now"):TT("على الصينية","on the tray"))+"</span></div>";
      });
      html+='<p class="fs19-lnote">'+TT("ركّب أي عينة بلمسها على الصينية أعلى يسار المشهد، ولكل عينة قراءاتها ورسمها المحفوظة عند التبديل. أكمل الشروط على عينة واحدة واستخرج مقاومتها: إكمال أي عينة واحدة يحقق هدف التجربة.","Fit any sample by tapping it on the tray at the top left of the scene; each sample keeps its own readings and graph when you switch. Complete the conditions on one sample and extract its resistance: completing any one sample achieves the goal of the experiment.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      stand.innerHTML='<p style="margin:0">'+TT("العينة المركبة: ","Fitted sample: ")+"<b>"+NUM(c.ix+1)+"</b>"+TT(" من 3"," of 3")+"<br>"
        +TT("مفتاح السكين: ","Knife switch: ")+"<b>"+(c.on?TT("مغلق","Closed"):TT("مفتوح","Open"))+"</b><br>"
        +TT("شاشة المصدر (الجهد المضبوط): ","Supply display (set voltage): ")+"<b dir=\"ltr\">"+c.dispS.toFixed(1)+" V</b><br>"
        +TT("شاشة الفولتميتر الآن: ","The voltmeter display now: ")+"<b dir=\"ltr\">"+c.dispV.toFixed(1)+" V</b><br>"
        +TT("شاشة الأميتر الآن: ","The ammeter display now: ")+"<b dir=\"ltr\">"+c.dispI.toFixed(2)+" A</b><br>"
        +TT("الجهد المقنن المعلن للمصباح: ","Stated rated voltage of the lamp: ")+"<b dir=\"ltr\">"+c.ratedV+" V</b></p>";
    }
    if(railStale19){railSigCache19=railSig19;railGatesEl19=gates;railListEl19=list;}
    var badge=document.getElementById("fs19TblCount");
    if(badge)badge.textContent=NUM(fit.rows);
  }catch(e){}
}
function openOrbi19(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:927,button:0}));}catch(e){}
  });
}
function applyFs19(session){
  curSession19=session;
  var els=powEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs19-shell")){refreshRail19();return;}
  panel19=null;
  document.body.classList.add("fs19");
  stage.classList.add("fs19-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs19-shell";
  var top=document.createElement("div");top.className="fs19-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs19-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs19-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs19-prog";prog.id="fs19Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs19-main";main.id="fs19Main";
  var railS=document.createElement("aside");railS.className="fs19-rail fs19-rail-stage";
  var card1=document.createElement("div");card1.className="fs19-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs19Gates";gates.className="fs19-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs19-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات المصابيح","Your lamp samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs19Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs19-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs19Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs19-centre";
  centre.appendChild(els.scene);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs19-rail fs19-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs19-tool";bT.id="fs19BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs19-badge";badge.id="fs19TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel19=panel19==="table"?null:"table";applyPanel19();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs19-tool";bG.id="fs19BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel19=panel19==="graph"?null:"graph";applyPanel19();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs19-orbi";orbi.id="fs19OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs19-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi19;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs19-dock";dock.id="fs19Dock";
  var dhead=document.createElement("div");dhead.className="fs19-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs19DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs19-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel19=null;applyPanel19();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs19-dock-body";dbody.id="fs19DockBody";
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel19=null;applyPanel19();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs19-scrim";scrim.id="fs19Scrim";
  scrim.onclick=function(){panel19=null;applyPanel19();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel19();
  refreshRail19();
  if(railObs19){try{railObs19.disconnect();}catch(e){}railObs19=null;}
  if(window.MutationObserver){
    railObs19=new MutationObserver(function(){
      if(railRaf19)return;railRaf19=true;
      requestAnimationFrame(function(){railRaf19=false;refreshRail19();});
    });
    if(els.state)railObs19.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.data)railObs19.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs19.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown19(){
  document.body.classList.remove("fs19");
  panel19=null;curSession19=null;railSigCache19=null;railGatesEl19=null;railListEl19=null;
  if(railObs19){try{railObs19.disconnect();}catch(e){}railObs19=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel19){panel19=null;applyPanel19();}
});
if(window.MutationObserver){
  var shellObs19=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs19"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#powScene")&&!st.querySelector(".fs19-shell")&&curSession19)applyFs19(curSession19);
    }catch(e){}
  });
  var stageRootFs19=document.getElementById("expStage");
  if(stageRootFs19)shellObs19.observe(stageRootFs19,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs19=applyWorkspace;
    applyWorkspace=function(session){
      if(is19Session(session)){try{applyFs19(session);return;}catch(e){}}
      return prevWs19.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep19=showExpStep;
    showExpStep=function(step){var r=prevStep19.apply(this,arguments);try{if(step!=="lab")teardown19();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr19=showScreen;
    showScreen=function(id){var r=prevScr19.apply(this,arguments);try{if(id!=="scr-exp")teardown19();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns19=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns19.apply(this,arguments);try{teardown19();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs19=openExp;
    openExp=function(n){var r=prevOpenFs19.apply(this,arguments);try{if(+n!==19)teardown19();}catch(e){}return r;};
  }
}catch(e){}
})();
