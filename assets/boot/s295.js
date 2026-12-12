
"use strict";
/* =====================================================================
   Exp 16 ONLY (Lab System V2, twenty-third conversion and the
   third of the electricity specialty): the fullscreen workspace,
   mirroring the shipped shells of Experiments 11, 12, 21, 22, 23,
   65, 66 and 70. Additive and confined to experiment 16: it wraps
   the desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/samples
   rail, the bench scene centred as large as the viewport allows
   with the kit stopwatch, the start and new run buttons, the
   record button and the hint under it, a tools rail (table and
   graph panel buttons, instructions, a compact Orbi entry), and
   the bench's own data block re-homed as a panel: a dock beside
   the bench on desktop, a bottom sheet on mobile, the table and
   graph buttons opening the same dock scrolled to their own
   section of the bench's block. The bench engine (the charge
   and discharge models, buildRcBench, paintRcData, the gates,
   tolerances, scoring and extraction) is not touched: every node
   the builder creates is only re-parented, never rebuilt, and
   every reading still lands in the same table, graph and
   extraction through the same paint path. The samples rail
   lists only what the learner's own rows state (row counts and
   spans per sample and completion per sample): it never names,
   computes or displays any of the hidden time constants or
   capacitances, and the accepted values appear only where the
   bench itself states them, inside its own extraction. Every
   other experiment keeps the existing workspace exactly as it
   is, and leaving the lab removes the body class that scopes
   every style above, with no residue.
   ===================================================================== */
(function(){
var panel16=null,curSession16=null,railObs16=null,railRaf16=false,railSigCache16=null,railGatesEl16=null,railListEl16=null;
function L16(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L16(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is16Session(s){return !!(s&&s.exp&&s.exp.n===16);}
function rcEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#rcScene"),state:st.querySelector("#rcState"),
    data:st.querySelector("#rcData"),hint:st.querySelector("#rcHint"),rec:st.querySelector("#rcRecord"),
    sw:st.querySelector("#rcSw"),ctl:st.querySelector(".ctlrow"),instr:st.querySelector("#labInstrBtn")};
}
function exOf16(rows,R){
  try{
    if(window.ORB_LAB_16&&typeof window.ORB_LAB_16.extract==="function")return window.ORB_LAB_16.extract(rows,R);
  }catch(e){}
  return {ok:false};
}
function calcOf16(b){
  try{
    if(window.ORB_LAB_16&&typeof window.ORB_LAB_16.calc==="function")return window.ORB_LAB_16.calc(b);
  }catch(e){}
  return null;
}
function scrollDock16(){
  if(!panel16)return;
  var db=document.getElementById("fs16DockBody");if(!db)return;
  var data=document.getElementById("rcData");if(!data)return;
  var target=null;
  var h3s=data.querySelectorAll("h3");
  if(panel16==="table")target=h3s[0]||data;
  else if(panel16==="graph")target=h3s[h3s.length-1]||data;
  if(target){
    var top=target.getBoundingClientRect().top-db.getBoundingClientRect().top+db.scrollTop-6;
    db.scrollTop=Math.max(0,top);
  }
}
function applyPanel16(){
  var els=rcEls();if(!els)return;
  var dock=document.getElementById("fs16Dock"),main=document.getElementById("fs16Main"),
      scrim=document.getElementById("fs16Scrim"),bT=document.getElementById("fs16BtnTable"),
      bG=document.getElementById("fs16BtnGraph"),title=document.getElementById("fs16DockTitle");
  if(dock)dock.classList.toggle("open",!!panel16);
  if(main)main.classList.toggle("dock-open",!!panel16);
  if(scrim)scrim.classList.toggle("open",!!panel16);
  if(bT){bT.classList.toggle("on",panel16==="table");bT.setAttribute("aria-pressed",panel16==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel16==="graph");bG.setAttribute("aria-pressed",panel16==="graph"?"true":"false");}
  if(title)title.textContent=panel16==="table"?TT("جدول القراءات","Readings table"):panel16==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
  if(panel16)setTimeout(scrollDock16,30);
}
function refreshRail16(){
  var s=curSession16;if(!s||!s.bench||!Array.isArray(s.rows))return;
  var b=s.bench;
  try{
    var sets=(b.rowsSet&&b.rowsSet.length===3)?b.rowsSet:[s.rows,[],[]];
    var fitted=sets[b.capIx||0]||s.rows;
    var exFit=exOf16(fitted,b.R);
    var doneCount=sets.filter(function(rw){return exOf16(rw,b.R).ok;}).length;
    var prog=document.getElementById("fs16Prog");
    if(prog)prog.textContent=TT("صفوف العينة المركبة ","Fitted sample rows ")+NUM(fitted.length)+TT(" · عينات مكتملة "," · completed samples ")+NUM(doneCount)+" / "+NUM(3);
    var mxV=0,mnV=null;
    fitted.forEach(function(r){mxV=Math.max(mxV,r.V);mnV=mnV===null?r.V:Math.min(mnV,r.V);});
    var hasTop=fitted.length>0&&mxV>=10,hasBot=fitted.length>0&&mnV!==null&&mnV<=3.0;
    var running=false,swT=0;
    try{if(s.sw){running=!!s.sw.isRunning();swT=s.sw.value();}}catch(e){}
    var railSig16=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+(b.capIx||0)+"|"+b.lever+"|"+(running?1:0)+"|"+doneCount
      +"|"+sets.map(function(rw){return rw.length;}).join(",")+"|"+mxV.toFixed(1)+"|"+(mnV===null?"-":mnV.toFixed(1));
    var gates=document.getElementById("fs16Gates");
    var list=document.getElementById("fs16Samples");
    var stand=document.getElementById("fs16Stand");
    var railStale16=railSig16!==railSigCache16||gates!==railGatesEl16||list!==railListEl16;
    if(gates&&railStale16){
      var grows=[
        [b.lever==="dis"?TT("الذراع على التفريغ: المكثف موصول عبر المقاومة","The lever is on DISCHARGE: the capacitor is connected across the resistor"):TT("الذراع على الشحن: اقلبها في المشهد إلى التفريغ لبدء القياس","The lever is on CHARGE: flip it in the scene to DISCHARGE to start measuring"),b.lever==="dis"],
        [TT("صفوف العينة المركبة: ","Fitted sample rows: ")+NUM(fitted.length)+" / "+NUM(7)+TT(" على الأقل"," at least"),fitted.length>=7],
        [fitted.length?TT("أعلى جهد مسجل ","Highest recorded voltage ")+"<b dir=\"ltr\">"+mxV.toFixed(1)+" V</b>"+(hasTop?TT(" (10 V فأعلى: تم)"," (10 V or more: done)"):TT(" (المطلوب 10 V فأعلى)"," (10 V or more needed)")):TT("لا صفوف بعد: أعلى جهد مطلوب 10 V فأعلى","No rows yet: a highest voltage of 10 V or more is needed"),hasTop],
        [fitted.length?TT("أقل جهد مسجل ","Lowest recorded voltage ")+"<b dir=\"ltr\">"+(mnV===null?"":mnV.toFixed(1))+" V</b>"+(hasBot?TT(" (3 V فأقل: تم)"," (3 V or less: done)"):TT(" (المطلوب 3 V فأقل)"," (3 V or less needed)")):TT("لا صفوف بعد: أقل جهد مطلوب 3 V فأقل","No rows yet: a lowest voltage of 3 V or less is needed"),hasBot],
        [exFit.ok?TT("رسم العينة المركبة واستخراجها مفتوحان من قراءاتك","The graph and extraction of the fitted sample are open from your readings"):TT("الرسم والاستخراج مقفولان حتى تكتمل الصفوف وامتداد الجهد","The graph and extraction are locked until the rows and the voltage span are complete"),exFit.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :TT("الإنهاء من لوحة الاستخراج بعد اكتمال عينة واحدة","Finishing is from the extraction panel once one sample is complete"),!!s.finished||doneCount>0]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs16-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale16){
      var html="";
      sets.forEach(function(rw,i){
        var done=exOf16(rw,b.R).ok;
        var top=0,bot=null;
        rw.forEach(function(r){top=Math.max(top,r.V);bot=bot===null?r.V:Math.min(bot,r.V);});
        html+='<div class="fs16-lrow"><span class="grow">'+TT("العينة ","Sample ")+NUM(i+1)+(i===(b.capIx||0)?TT(" (مركبة الآن)"," (fitted now)"):"")+TT(" · "," · ")+NUM(rw.length)+TT(" صفوف"," rows")+(rw.length?TT(" · من "," · from ")+"<b dir=\"ltr\">"+top.toFixed(1)+" V</b>"+TT(" إلى "," to ")+"<b dir=\"ltr\">"+bot.toFixed(1)+" V</b>":"")+'</span><span class="fs16-lstat">'+(done?TT("مكتملة","complete"):rw.length?TT("قيد القياس","in progress"):TT("لم تبدأ","not started"))+"</span></div>";
      });
      html+='<p class="fs16-lnote">'+TT("ركّب أي عينة بلمسها على الصينية داخل المشهد. أكمل عينة واحدة على الأقل بسبعة صفوف تمتد من 10 فولت فأعلى إلى 3 فولت فأقل حتى يفتح رسمها واستخراجها والإنهاء، وجرّب الباقيتين إن شئت.","Fit any sample by tapping it on the tray inside the scene. Complete at least one sample with seven rows spanning from 10 V or more down to 3 V or less to open its graph, extraction and finishing, and try the other two if you wish.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var c=calcOf16(b);
      stand.innerHTML='<p style="margin:0">'+TT("العينة المركبة: ","Fitted sample: ")+"<b>"+NUM((b.capIx||0)+1)+"</b><br>"
        +TT("ذراع التحويل: ","Changeover lever: ")+"<b>"+(b.lever==="dis"?TT("التفريغ DISCHARGE","DISCHARGE"):TT("الشحن CHARGE","CHARGE"))+"</b><br>"
        +(c?TT("جهد المكثف على الفولتميتر: ","Capacitor voltage on the voltmeter: ")+"<b dir=\"ltr\">"+c.dispV.toFixed(1)+" V</b><br>":"")
        +TT("زمن التجربة على الساعة: ","Experiment time on the stopwatch: ")+"<b dir=\"ltr\">"+swT.toFixed(1)+" s</b>"+(running?TT(" (تعمل)"," (running)"):TT(" (واقفة)"," (stopped)"))+"<br>"
        +TT("مقاومة التفريغ المعلنة: ","Stated discharge resistance: ")+"<b dir=\"ltr\">R = "+(b.R/1000).toFixed(0)+" kΩ</b><br>"
        +TT("جهد المصدر المعلن: ","Stated supply voltage: ")+"<b dir=\"ltr\">V0 = 12 V</b>"+TT(" · مقياس الزمن "," · time scale ")+"<b dir=\"ltr\">×5</b></p>";
    }
    if(railStale16){railSigCache16=railSig16;railGatesEl16=gates;railListEl16=list;}
    var badge=document.getElementById("fs16TblCount");
    if(badge)badge.textContent=NUM(fitted.length);
  }catch(e){}
}
function openOrbi16(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:921,button:0}));}catch(e){}
  });
}
function applyFs16(session){
  curSession16=session;
  var els=rcEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs16-shell")){refreshRail16();return;}
  panel16=null;
  document.body.classList.add("fs16");
  stage.classList.add("fs16-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs16-shell";
  var top=document.createElement("div");top.className="fs16-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs16-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs16-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs16-prog";prog.id="fs16Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs16-main";main.id="fs16Main";
  var railS=document.createElement("aside");railS.className="fs16-rail fs16-rail-stage";
  var card1=document.createElement("div");card1.className="fs16-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs16Gates";gates.className="fs16-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs16-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات المكثف","Your capacitor samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs16Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs16-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs16Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs16-centre";
  centre.appendChild(els.scene);
  if(els.sw)centre.appendChild(els.sw);
  if(els.ctl)centre.appendChild(els.ctl);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs16-rail fs16-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs16-tool";bT.id="fs16BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs16-badge";badge.id="fs16TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel16=panel16==="table"?null:"table";applyPanel16();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs16-tool";bG.id="fs16BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel16=panel16==="graph"?null:"graph";applyPanel16();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs16-orbi";orbi.id="fs16OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs16-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi16;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs16-dock";dock.id="fs16Dock";
  var dhead=document.createElement("div");dhead.className="fs16-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs16DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs16-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel16=null;applyPanel16();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs16-dock-body";dbody.id="fs16DockBody";
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel16=null;applyPanel16();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs16-scrim";scrim.id="fs16Scrim";
  scrim.onclick=function(){panel16=null;applyPanel16();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel16();
  refreshRail16();
  if(railObs16){try{railObs16.disconnect();}catch(e){}railObs16=null;}
  if(window.MutationObserver){
    railObs16=new MutationObserver(function(){
      if(railRaf16)return;railRaf16=true;
      requestAnimationFrame(function(){railRaf16=false;refreshRail16();});
    });
    if(els.state)railObs16.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.data)railObs16.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs16.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown16(){
  document.body.classList.remove("fs16");
  panel16=null;curSession16=null;railSigCache16=null;railGatesEl16=null;railListEl16=null;
  if(railObs16){try{railObs16.disconnect();}catch(e){}railObs16=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel16){panel16=null;applyPanel16();}
});
if(window.MutationObserver){
  var shellObs16=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs16"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#rcScene")&&!st.querySelector(".fs16-shell")&&curSession16)applyFs16(curSession16);
    }catch(e){}
  });
  var stageRootFs16=document.getElementById("expStage");
  if(stageRootFs16)shellObs16.observe(stageRootFs16,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs16=applyWorkspace;
    applyWorkspace=function(session){
      if(is16Session(session)){try{applyFs16(session);return;}catch(e){}}
      return prevWs16.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep16=showExpStep;
    showExpStep=function(step){var r=prevStep16.apply(this,arguments);try{if(step!=="lab")teardown16();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr16=showScreen;
    showScreen=function(id){var r=prevScr16.apply(this,arguments);try{if(id!=="scr-exp")teardown16();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns16=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns16.apply(this,arguments);try{teardown16();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs16=openExp;
    openExp=function(n){var r=prevOpenFs16.apply(this,arguments);try{if(+n!==16)teardown16();}catch(e){}return r;};
  }
}catch(e){}
})();
