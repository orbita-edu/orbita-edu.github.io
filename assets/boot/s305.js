
"use strict";
/* =====================================================================
   Exp 18 ONLY (Lab System V2, twenty-fifth conversion and the
   fifth of the electricity specialty): the fullscreen
   workspace, mirroring the shipped shells of Experiments 11,
   12, 16 and 17. Additive and confined to experiment 18: it
   wraps the desktop workspace hook so that, for this bench
   alone, the stage is rebuilt as a fullscreen three-zone
   workspace: a slim top bar (exit, title, counted chip), a
   stage/gates/configurations rail, the bench scene centred as
   large as the viewport allows with the target chips, the
   record button and the hint under it, a tools rail (table
   and extraction panel buttons, instructions, a compact Orbi
   entry), and the bench's own data block re-homed as a panel:
   a dock beside the bench on desktop, a bottom sheet on
   mobile, the table and extraction buttons opening the same
   dock scrolled to their own section of the bench's block.
   The bench engine (eqPotential, eqTargets, eqAcceptedE,
   buildEqBench, paintEqData, the gates, tolerances, scoring
   and extraction) is not touched: every node the builder
   creates is only re-parented, never rebuilt, and every
   reading still lands in the same traces, extraction and
   score through the same paint path. The configurations rail
   lists only what the bench itself states openly and what
   the learner's own work shows (the geometry and stated
   supply printed on each tray card, the recorded point and
   completed trace counts per configuration and which
   configuration carries a computed extraction): the rail
   never computes or displays the accepted field of any
   configuration or any potential the learner has not read on
   the display. Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes
   the body class that scopes every style above, with no
   residue.
   ===================================================================== */
(function(){
var panel18=null,curSession18=null,railObs18=null,railRaf18=false,railSigCache18=null,railGatesEl18=null,railListEl18=null;
function L18(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L18(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is18Session(s){return !!(s&&s.exp&&s.exp.n===18);}
function eqEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  var targets=st.querySelector("#eq2Targets");
  return {stage:st,scene:st.querySelector("#eqScene"),state:st.querySelector("#eq2State"),
    targets:targets,tgtLab:targets?targets.previousElementSibling:null,
    data:st.querySelector("#eqData"),hint:st.querySelector("#eq2Hint"),
    rec:st.querySelector("#eq2Record"),instr:st.querySelector("#labInstrBtn")};
}
function exOf18(b){
  try{
    if(window.ORB_LAB_18&&typeof window.ORB_LAB_18.extract==="function")return window.ORB_LAB_18.extract(b);
  }catch(e){}
  return {ok:false,cfgs:[],fitted:null};
}
function calcOf18(b){
  try{
    if(window.ORB_LAB_18&&typeof window.ORB_LAB_18.calc==="function")return window.ORB_LAB_18.calc(b);
  }catch(e){}
  return null;
}
function scrollDock18(){
  if(!panel18)return;
  var db=document.getElementById("fs18DockBody");if(!db)return;
  var data=document.getElementById("eqData");if(!data)return;
  var target=null;
  var h3s=data.querySelectorAll("h3");
  if(panel18==="table")target=h3s[0]||data;
  else if(panel18==="extract")target=h3s[h3s.length-1]||data;
  if(target){
    var top=target.getBoundingClientRect().top-db.getBoundingClientRect().top+db.scrollTop-6;
    db.scrollTop=Math.max(0,top);
  }
}
function applyPanel18(){
  var els=eqEls();if(!els)return;
  var dock=document.getElementById("fs18Dock"),main=document.getElementById("fs18Main"),
      scrim=document.getElementById("fs18Scrim"),bT=document.getElementById("fs18BtnTable"),
      bG=document.getElementById("fs18BtnExtract"),title=document.getElementById("fs18DockTitle");
  if(dock)dock.classList.toggle("open",!!panel18);
  if(main)main.classList.toggle("dock-open",!!panel18);
  if(scrim)scrim.classList.toggle("open",!!panel18);
  if(bT){bT.classList.toggle("on",panel18==="table");bT.setAttribute("aria-pressed",panel18==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel18==="extract");bG.setAttribute("aria-pressed",panel18==="extract"?"true":"false");}
  if(title)title.textContent=panel18==="table"?TT("جدول آثار تساوي الجهد","Equipotential traces table"):panel18==="extract"?TT("استخراج شدة المجال","Field strength extraction"):"";
  if(panel18)setTimeout(scrollDock18,30);
}
var GEOM18={points:["قطبان نقطيان","Point electrodes"],plates:["لوحان متوازيان","Parallel plates"]};
function refreshRail18(){
  var s=curSession18;if(!s||!s.bench||!s.bench.cfgs)return;
  var b=s.bench;
  try{
    var c=calcOf18(b);if(!c)return;
    var ex=exOf18(b);
    var fit=ex.fitted||{done:0,points:0,eRes:null};
    var tgt=c.targets.find(function(o){return o.t===c.target;})||null;
    var prog=document.getElementById("fs18Prog");
    if(prog)prog.textContent=TT("نقاط مسجلة ","Recorded points ")+NUM(fit.points)+TT(" · آثار مكتملة "," · completed traces ")+NUM(fit.done)+TT(" / "," / ")+NUM(2)+(fit.eRes?TT(" · المجال محسوب"," · field computed"):"");
    var railSig18=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.contact?1:0)
      +"|"+c.sel.x+","+c.sel.y+"|"+c.target+"|"+c.targets.map(function(o){return o.count;}).join(",")
      +"|"+ex.cfgs.map(function(p){return p.points+":"+p.done+":"+(p.eRes?1:0);}).join(",")
      +"|"+c.eA+"|"+c.eB+"|"+c.dx;
    var gates=document.getElementById("fs18Gates");
    var list=document.getElementById("fs18Samples");
    var stand=document.getElementById("fs18Stand");
    var railStale18=railSig18!==railSigCache18||gates!==railGatesEl18||list!==railListEl18;
    if(gates&&railStale18){
      var grows=[
        [c.target!=null?TT("الجهد المستهدف المختار ","Chosen target potential ")+"<b dir=\"ltr\">"+c.target.toFixed(1)+" V</b>"+TT(" · نقاط أثره "," · its trace points ")+NUM(tgt?tgt.count:0)+TT(" من 3 على الأقل"," of at least 3"):TT("لم تختر جهدًا مستهدفًا بعد: اختر واحدًا من الشرائح أسفل المشهد","No target potential chosen yet: choose one from the chips below the scene"),c.target!=null],
        [fit.done>=2?TT("أثران مكتملان على الأقل في الإعداد المركب: قسم استخراج المجال مفتوح","At least two completed traces on the fitted configuration: the field extraction section is open"):TT("آثار مكتملة في الإعداد المركب: ","Completed traces on the fitted configuration: ")+NUM(fit.done)+TT(" (الاستخراج يحتاج أثرين مكتملين بثلاث نقاط لكل أثر)"," (the extraction needs two completed traces of three points each)"),fit.done>=2],
        [fit.eRes?TT("شدة المجال محسوبة من فرق جهدك ومسافة مؤشريك على هذا الإعداد","The field strength is computed from your potential difference and your cursor separation on this configuration"):fit.done>=2?TT("الاستخراج لم يُحسب بعد: اختر أثرين متجاورين وضع المؤشرين عند نقطتيهما على المحور ثم اضغط حساب شدة المجال","The extraction is not computed yet: choose two neighbouring traces, stand the cursors at their axis points, then press Compute the field strength"):TT("استخراج المجال مقفل حتى يكتمل أثران على إعداد واحد","The field extraction is locked until two traces are complete on one configuration"),!!fit.eRes],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :TT("الإنهاء من لوحة الاستخراج بعد حساب شدة المجال","Finishing is from the extraction panel once the field strength is computed"),!!s.finished||!!fit.eRes]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs18-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale18){
      var html="";
      ex.cfgs.forEach(function(p,i){
        var cf=b.cfgs[i];
        var stated=cf.geom==="plates"?("Vs = "+cf.Vs+" V"):("10 V · K = "+cf.K.toFixed(1));
        html+='<div class="fs18-lrow"><span class="grow">'+TT("الإعداد ","Configuration ")+NUM(i+1)+TT(" · "," · ")+TT(GEOM18[cf.geom][0],GEOM18[cf.geom][1])+"<br><b dir=\"ltr\">"+stated+"</b>"+TT(" · نقاط "," · points ")+NUM(p.points)+TT(" · آثار مكتملة "," · completed traces ")+NUM(p.done)+'</span><span class="fs18-lstat">'+(p.eRes?TT("المجال محسوب","field computed"):i===c.ix?TT("مركّب الآن","fitted now"):TT("على الصينية","on the tray"))+"</span></div>";
      });
      html+='<p class="fs18-lnote">'+TT("ركّب أي إعداد بلمس بطاقته على الصينية أعلى المشهد، ولكل إعداد آثاره واستخراجه المحفوظة عند التبديل. أكمل أثرين على إعداد واحد ثم احسب شدة مجاله: إكمال أي إعداد واحد يحقق هدف التجربة.","Fit any configuration by tapping its card on the tray at the top of the scene; each configuration keeps its own traces and extraction when you switch. Complete two traces on one configuration, then compute its field strength: completing any one configuration achieves the goal of the experiment.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var statedC=c.geom==="plates"?("Vs = "+c.Vs+" V"):("10 V · K = "+c.K.toFixed(1));
      stand.innerHTML='<p style="margin:0">'+TT("الإعداد المركب: ","Fitted configuration: ")+"<b>"+NUM(c.ix+1)+"</b>"+TT(" من 3 · "," of 3 · ")+TT(GEOM18[c.geom][0],GEOM18[c.geom][1])+"<br>"
        +TT("جهد المصدر المعلن: ","Stated supply: ")+"<b dir=\"ltr\">"+statedC+"</b><br>"
        +TT("المجس عند النقطة ","The probe is at point ")+"<b dir=\"ltr\">("+c.sel.x+", "+c.sel.y+")</b>"+(c.contact?TT(" وهو ملامس للورقة"," and in contact with the sheet"):TT(" وهو مرفوع عن الورقة"," and lifted off the sheet"))+"<br>"
        +TT("شاشة الفولتميتر الآن: ","The voltmeter display now: ")+"<b dir=\"ltr\">"+(c.contact?c.dispV.toFixed(1):"0.0")+" V</b><br>"
        +TT("الهدف الذي تتعقبه: ","Target you are tracing: ")+"<b dir=\"ltr\">"+(c.target!=null?c.target.toFixed(1)+" V":"-")+"</b>"+(tgt?TT(" · نقاط أثره "," · its trace points ")+NUM(tgt.count):"")
        +(fit.done>=2?"<br>"+TT("المسافة بين مؤشريك الآن: ","Separation of your cursors now: ")+"<b dir=\"ltr\">Δx = "+c.dx.toFixed(1)+" cm</b>":"")+"</p>";
    }
    if(railStale18){railSigCache18=railSig18;railGatesEl18=gates;railListEl18=list;}
    var badge=document.getElementById("fs18TblCount");
    if(badge)badge.textContent=NUM(fit.points);
  }catch(e){}
}
function openOrbi18(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:925,button:0}));}catch(e){}
  });
}
function applyFs18(session){
  curSession18=session;
  var els=eqEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs18-shell")){refreshRail18();return;}
  panel18=null;
  document.body.classList.add("fs18");
  stage.classList.add("fs18-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs18-shell";
  var top=document.createElement("div");top.className="fs18-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs18-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs18-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs18-prog";prog.id="fs18Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs18-main";main.id="fs18Main";
  var railS=document.createElement("aside");railS.className="fs18-rail fs18-rail-stage";
  var card1=document.createElement("div");card1.className="fs18-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs18Gates";gates.className="fs18-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs18-card";
  var h2=document.createElement("h3");h2.textContent=TT("إعدادات المجال","Your field configurations");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs18Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs18-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs18Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs18-centre";
  centre.appendChild(els.scene);
  if(els.tgtLab){els.tgtLab.id="eq2TgtLab";centre.appendChild(els.tgtLab);}
  if(els.targets)centre.appendChild(els.targets);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs18-rail fs18-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs18-tool";bT.id="fs18BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs18-badge";badge.id="fs18TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel18=panel18==="table"?null:"table";applyPanel18();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs18-tool";bG.id="fs18BtnExtract";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("استخراج المجال","Field extraction");
  bG.onclick=function(){panel18=panel18==="extract"?null:"extract";applyPanel18();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs18-orbi";orbi.id="fs18OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs18-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi18;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs18-dock";dock.id="fs18Dock";
  var dhead=document.createElement("div");dhead.className="fs18-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs18DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs18-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel18=null;applyPanel18();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs18-dock-body";dbody.id="fs18DockBody";
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel18=null;applyPanel18();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs18-scrim";scrim.id="fs18Scrim";
  scrim.onclick=function(){panel18=null;applyPanel18();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel18();
  refreshRail18();
  if(railObs18){try{railObs18.disconnect();}catch(e){}railObs18=null;}
  if(window.MutationObserver){
    railObs18=new MutationObserver(function(){
      if(railRaf18)return;railRaf18=true;
      requestAnimationFrame(function(){railRaf18=false;refreshRail18();});
    });
    if(els.state)railObs18.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.data)railObs18.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs18.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown18(){
  document.body.classList.remove("fs18");
  panel18=null;curSession18=null;railSigCache18=null;railGatesEl18=null;railListEl18=null;
  if(railObs18){try{railObs18.disconnect();}catch(e){}railObs18=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel18){panel18=null;applyPanel18();}
});
if(window.MutationObserver){
  var shellObs18=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs18"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#eqScene")&&!st.querySelector(".fs18-shell")&&curSession18)applyFs18(curSession18);
    }catch(e){}
  });
  var stageRootFs18=document.getElementById("expStage");
  if(stageRootFs18)shellObs18.observe(stageRootFs18,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs18=applyWorkspace;
    applyWorkspace=function(session){
      if(is18Session(session)){try{applyFs18(session);return;}catch(e){}}
      return prevWs18.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep18=showExpStep;
    showExpStep=function(step){var r=prevStep18.apply(this,arguments);try{if(step!=="lab")teardown18();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr18=showScreen;
    showScreen=function(id){var r=prevScr18.apply(this,arguments);try{if(id!=="scr-exp")teardown18();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns18=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns18.apply(this,arguments);try{teardown18();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs18=openExp;
    openExp=function(n){var r=prevOpenFs18.apply(this,arguments);try{if(+n!==18)teardown18();}catch(e){}return r;};
  }
}catch(e){}
})();
