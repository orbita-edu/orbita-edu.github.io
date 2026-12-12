
"use strict";
/* =====================================================================
   Exp 11 ONLY (Lab System V2, twenty-first conversion and the
   first of the electricity specialty): the fullscreen workspace,
   mirroring the shipped mechanics shells of Experiments 21, 22,
   23, 65, 66 and 70. Additive and confined to experiment 11: it
   wraps the desktop workspace hook so that, for this bench
   alone, the stage is rebuilt as a fullscreen three-zone
   workspace: a slim top bar (exit, title, counted chip), a
   stage/gates/samples rail, the bench scene centred as large as
   the viewport allows with the bench's own record button and
   hint under it, a tools rail (table and graph panel buttons,
   instructions, a compact Orbi entry), and the bench's own
   readings, graph and extraction block re-homed as a panel: a
   dock beside the bench on desktop, a bottom sheet on mobile,
   the table and graph buttons opening the same dock scrolled to
   their own section of the bench's block. The bench engine
   (ohm2Calc, ohm2GenSamples, buildOhmBench, paintOhmData, the
   gates, tolerances, scoring and extraction) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same table and
   graph through the same paint path. The samples rail lists
   only what the learner's own rows state (row counts and
   completion per sample): it never names, computes or displays
   any of the hidden sample resistances, and the true values
   appear only where the bench itself states them, inside its
   own extraction. Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes the
   body class that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel11=null,curSession11=null,railObs11=null,railRaf11=false,railSigCache11=null,railGatesEl11=null,railListEl11=null;
function L11(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L11(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is11Session(s){return !!(s&&s.exp&&s.exp.n===11);}
function ohmEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#ohmScene"),state:st.querySelector("#ohmState"),
    data:st.querySelector("#ohmData"),hint:st.querySelector("#ohmHint"),rec:st.querySelector("#ohmRecord"),
    instr:st.querySelector("#labInstrBtn")};
}
function exOf11(rows){
  try{
    if(window.ORB_LAB_11&&typeof window.ORB_LAB_11.extract==="function")return window.ORB_LAB_11.extract(rows);
  }catch(e){}
  return {ok:false};
}
function calcOf11(b){
  try{
    if(window.ORB_LAB_11&&typeof window.ORB_LAB_11.calc==="function")return window.ORB_LAB_11.calc(b);
  }catch(e){}
  return null;
}
function scrollDock11(){
  if(!panel11)return;
  var db=document.getElementById("fs11DockBody");if(!db)return;
  var data=document.getElementById("ohmData");if(!data)return;
  var target=null;
  var h3s=data.querySelectorAll("h3");
  if(panel11==="table")target=h3s[0]||data;
  else if(panel11==="graph")target=h3s[1]||data.querySelector(".lab-graph")||data;
  if(target){
    var top=target.getBoundingClientRect().top-db.getBoundingClientRect().top+db.scrollTop-6;
    db.scrollTop=Math.max(0,top);
  }
}
function applyPanel11(){
  var els=ohmEls();if(!els)return;
  var dock=document.getElementById("fs11Dock"),main=document.getElementById("fs11Main"),
      scrim=document.getElementById("fs11Scrim"),bT=document.getElementById("fs11BtnTable"),
      bG=document.getElementById("fs11BtnGraph"),title=document.getElementById("fs11DockTitle");
  if(dock)dock.classList.toggle("open",!!panel11);
  if(main)main.classList.toggle("dock-open",!!panel11);
  if(scrim)scrim.classList.toggle("open",!!panel11);
  if(bT){bT.classList.toggle("on",panel11==="table");bT.setAttribute("aria-pressed",panel11==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel11==="graph");bG.setAttribute("aria-pressed",panel11==="graph"?"true":"false");}
  if(title)title.textContent=panel11==="table"?TT("جدول القراءات","Readings table"):panel11==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
  if(panel11)setTimeout(scrollDock11,30);
}
function refreshRail11(){
  var s=curSession11;if(!s||!s.bench||!Array.isArray(s.rows))return;
  var b=s.bench;
  try{
    var sets=(b.rowsSet&&b.rowsSet.length===3)?b.rowsSet:[s.rows,[],[]];
    var fitted=sets[b.sampleIx]||s.rows;
    var exFit=exOf11(fitted);
    var doneCount=sets.filter(function(rw){return exOf11(rw).ok;}).length;
    var prog=document.getElementById("fs11Prog");
    if(prog)prog.textContent=TT("قراءات العينة المركبة ","Fitted sample readings ")+NUM(fitted.length)+TT(" · عينات مكتملة "," · completed samples ")+NUM(doneCount)+" / "+NUM(3);
    var hasLow=fitted.some(function(r){return +r.V<=5;});
    var hasHigh=fitted.some(function(r){return +r.V>=14;});
    var railSig11=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+b.sampleIx+"|"+(b.swClosed?1:0)+"|"+doneCount
      +"|"+sets.map(function(rw){return rw.length;}).join(",")+"|"+(hasLow?1:0)+(hasHigh?1:0);
    var gates=document.getElementById("fs11Gates");
    var list=document.getElementById("fs11Samples");
    var stand=document.getElementById("fs11Stand");
    var railStale11=railSig11!==railSigCache11||gates!==railGatesEl11||list!==railListEl11;
    if(gates&&railStale11){
      var grows=[
        [b.swClosed
          ?TT("المصدر يعمل والدائرة مكتملة، والعدادان يستجيبان للبكرة والممسحة","The supply is on and the circuit is complete, and the meters respond to the knob and the wiper")
          :TT("المصدر مطفأ: الشاشات عند الصفر والتسجيل متوقف حتى التشغيل","The supply is off: the displays read zero and recording is paused until switch-on"),!!b.swClosed],
        [TT("قراءات العينة المركبة: ","Readings of the fitted sample: ")+NUM(fitted.length)+" / "+NUM(6),fitted.length>=6],
        [hasLow&&hasHigh
          ?TT("الجهود موزعة على مدى القياس كله (قراءة عند 5 V أو أقل وأخرى عند 14 V أو أكثر)","The voltages are spread over the whole measurement range (a reading at 5 V or less and one at 14 V or more)")
          :TT("التوزيع على المدى ناقص: ","The range spread is missing: ")+(!hasLow&&!hasHigh?TT("قراءة عند 5 V أو أقل وقراءة عند 14 V أو أكثر","a reading at 5 V or less and a reading at 14 V or more"):!hasLow?TT("قراءة عند 5 V أو أقل","a reading at 5 V or less"):TT("قراءة عند 14 V أو أكثر","a reading at 14 V or more")),hasLow&&hasHigh],
        [TT("استخراج العينة المركبة مفتوح من قراءاتك","The extraction of the fitted sample is open from your readings"),exFit.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :TT("الإنهاء من لوحة الرسم والاستخراج بعد اكتمال عينة واحدة","Finishing is from the graph and extraction panel once one sample is complete"),!!s.finished||doneCount>0]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs11-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale11){
      var html="";
      sets.forEach(function(rw,i){
        var done=exOf11(rw).ok;
        html+='<div class="fs11-lrow"><span class="grow">'+TT("العينة ","Sample ")+NUM(i+1)+(i===b.sampleIx?TT(" (مركبة الآن)"," (fitted now)"):"")+TT(" · "," · ")+NUM(rw.length)+TT(" قراءة"," readings")+'</span><span class="fs11-lstat">'+(done?TT("مكتملة","complete"):rw.length?TT("قيد القياس","in progress"):TT("لم تبدأ","not started"))+"</span></div>";
      });
      html+='<p class="fs11-lnote">'+TT("ركّب أي عينة بلمسها على الصينية داخل المشهد. أكمل عينة واحدة على الأقل بست قراءات موزعة على المدى حتى يفتح استخراجها والإنهاء، وجرّب الباقيتين إن شئت.","Fit any sample by tapping it on the tray inside the scene. Complete at least one sample with six readings spread over the range to open its extraction and finishing, and try the other two if you wish.")+"</p>";
      list.innerHTML=html;
    }
    if(stand&&railStale11){
      var c=calcOf11(b);
      stand.innerHTML='<p style="margin:0">'+TT("العينة المركبة: ","Fitted sample: ")+"<b>"+NUM(b.sampleIx+1)+"</b><br>"
        +TT("المصدر: ","Supply: ")+(b.swClosed?TT("يعمل، مضبوط على ","on, set to ")+"<b dir=\"ltr\">"+(+b.Vset).toFixed(1)+" V</b>":TT("مطفأ","off"))+"<br>"
        +TT("الريوستات: ","Rheostat: ")+"<b dir=\"ltr\">"+Math.round(b.rheo||0)+" Ω</b><br>"
        +TT("مدى الأميتر: ","Ammeter range: ")+"<b dir=\"ltr\">"+(b.range==="mA"?"mA":"A")+"</b><br>"
        +(c?TT("المعروض الآن: ","Shown now: ")+"<b dir=\"ltr\">"+c.dispV.toFixed(1)+" V</b>"+TT(" عبر العينة و"," across the sample and ")+"<b dir=\"ltr\">"+(c.Iol?"OL":c.iText+" "+c.iUnit)+"</b>"+TT(" في الدائرة"," in the circuit"):"")
        +"</p>";
    }
    if(railStale11){railSigCache11=railSig11;railGatesEl11=gates;railListEl11=list;}
    var badge=document.getElementById("fs11TblCount");
    if(badge)badge.textContent=NUM(fitted.length);
  }catch(e){}
}
function openOrbi11(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:911,button:0}));}catch(e){}
  });
}
function applyFs11(session){
  curSession11=session;
  var els=ohmEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs11-shell")){refreshRail11();return;}
  panel11=null;
  document.body.classList.add("fs11");
  stage.classList.add("fs11-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs11-shell";
  var top=document.createElement("div");top.className="fs11-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs11-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs11-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs11-prog";prog.id="fs11Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs11-main";main.id="fs11Main";
  var railS=document.createElement("aside");railS.className="fs11-rail fs11-rail-stage";
  var card1=document.createElement("div");card1.className="fs11-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs11Gates";gates.className="fs11-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs11-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات المقاومة","Your resistor samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs11Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs11-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs11Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs11-centre";
  centre.appendChild(els.scene);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs11-rail fs11-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs11-tool";bT.id="fs11BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs11-badge";badge.id="fs11TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel11=panel11==="table"?null:"table";applyPanel11();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs11-tool";bG.id="fs11BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel11=panel11==="graph"?null:"graph";applyPanel11();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs11-orbi";orbi.id="fs11OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs11-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi11;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs11-dock";dock.id="fs11Dock";
  var dhead=document.createElement("div");dhead.className="fs11-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs11DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs11-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel11=null;applyPanel11();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs11-dock-body";dbody.id="fs11DockBody";
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel11=null;applyPanel11();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs11-scrim";scrim.id="fs11Scrim";
  scrim.onclick=function(){panel11=null;applyPanel11();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel11();
  refreshRail11();
  if(railObs11){try{railObs11.disconnect();}catch(e){}railObs11=null;}
  if(window.MutationObserver){
    railObs11=new MutationObserver(function(){
      if(railRaf11)return;railRaf11=true;
      requestAnimationFrame(function(){railRaf11=false;refreshRail11();});
    });
    if(els.state)railObs11.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.data)railObs11.observe(els.data,{childList:true,subtree:true});
  }
}
function teardown11(){
  document.body.classList.remove("fs11");
  panel11=null;curSession11=null;railSigCache11=null;railGatesEl11=null;railListEl11=null;
  if(railObs11){try{railObs11.disconnect();}catch(e){}railObs11=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel11){panel11=null;applyPanel11();}
});
if(window.MutationObserver){
  var shellObs11=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs11"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#ohmScene")&&!st.querySelector(".fs11-shell")&&curSession11)applyFs11(curSession11);
    }catch(e){}
  });
  var stageRootFs11=document.getElementById("expStage");
  if(stageRootFs11)shellObs11.observe(stageRootFs11,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs11=applyWorkspace;
    applyWorkspace=function(session){
      if(is11Session(session)){try{applyFs11(session);return;}catch(e){}}
      return prevWs11.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep11=showExpStep;
    showExpStep=function(step){var r=prevStep11.apply(this,arguments);try{if(step!=="lab")teardown11();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr11=showScreen;
    showScreen=function(id){var r=prevScr11.apply(this,arguments);try{if(id!=="scr-exp")teardown11();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns11=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns11.apply(this,arguments);try{teardown11();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs11=openExp;
    openExp=function(n){var r=prevOpenFs11.apply(this,arguments);try{if(+n!==11)teardown11();}catch(e){}return r;};
  }
}catch(e){}
})();
