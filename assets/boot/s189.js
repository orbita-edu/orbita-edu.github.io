
"use strict";
/* =====================================================================
   Exp 62 ONLY (Lab System V2, second conversion): the fullscreen
   workspace, mirroring the shipped Exp 83 shell. Additive and
   confined to experiment 62: it wraps the desktop workspace hook so
   that, for this bench alone, the stage is rebuilt as a fullscreen
   three-zone workspace: a slim top bar (exit, title, counted chip),
   a stage/gates/samples rail, the bench scene centred as large as
   the viewport allows, a tools rail (table and graph panel buttons,
   instructions, a compact Orbi entry), and the bench's own table and
   graph blocks re-homed as panels: a dock beside the bench on
   desktop, a bottom sheet on mobile. The bench engine (LAB_PRISM,
   buildPrBench, prExtract, prAtMin with its plateau certification,
   paintPrData, gates, tolerances, scoring, sample logic) is not
   touched: every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same table and graph
   through the same paint path. The rail never names a sample's glass
   or true apex angle: both stay hidden until the bench's own
   extraction reveals them, exactly as on the bench itself. Every
   other experiment keeps the existing workspace exactly as it is,
   and leaving the lab removes the body class that scopes every style
   above, with no residue.
   ===================================================================== */
(function(){
var panel62=null,curSession62=null,railObs62=null,railRaf62=false,railSigCache62=null,railGatesEl62=null,railListEl62=null;
function L62(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L62(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is62Session(s){return !!(s&&s.exp&&s.exp.n===62);}
function prEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#prScene"),state:st.querySelector("#prState"),
    tbl:st.querySelector("#prTblPanel"),data:st.querySelector("#prData"),
    hint:st.querySelector("#prHint"),rec:st.querySelector("#prRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function applyPanel62(){
  var els=prEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel62==="table"?"":"none";
  if(els.data)els.data.style.display=panel62==="graph"?"":"none";
  try{if(curSession62&&curSession62.bench)curSession62.bench.tblOpen=(panel62==="table");}catch(e){}
  var dock=document.getElementById("fs62Dock"),main=document.getElementById("fs62Main"),
      scrim=document.getElementById("fs62Scrim"),bT=document.getElementById("fs62BtnTable"),
      bG=document.getElementById("fs62BtnGraph"),title=document.getElementById("fs62DockTitle");
  if(dock)dock.classList.toggle("open",!!panel62);
  if(main)main.classList.toggle("dock-open",!!panel62);
  if(scrim)scrim.classList.toggle("open",!!panel62);
  if(bT){bT.classList.toggle("on",panel62==="table");bT.setAttribute("aria-pressed",panel62==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel62==="graph");bG.setAttribute("aria-pressed",panel62==="graph"?"true":"false");}
  if(title)title.textContent=panel62==="table"?TT("جدول القراءات","Readings table"):panel62==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function svgTap62(x,y){
  var svg=document.getElementById("pr2Svg");if(!svg)return;
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  var sc=Math.min(r.width/720,r.height/500);
  var cx=r.left+(r.width-720*sc)/2+x*sc, cy=r.top+(r.height-500*sc)/2+y*sc;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:962,button:0}));}catch(e){}
}
function fitSample62(ix){
  var s=curSession62;if(!s||!s.bench)return;
  /* Dock-only sample switching through the bench's fitSample. */
  if(typeof s._orbFitSample==="function"){s._orbFitSample(ix);return;}
  if(s.bench.ix!==ix)svgTap62(120,48+ix*28+13);
}
function refreshRail62(){
  var s=curSession62;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    if(typeof prExtract!=="function"||typeof prApexA!=="function")return;
    var smp=b.samples[b.ix];
    var ex=prExtract(smp),A=prApexA(smp);
    var prog=document.getElementById("fs62Prog");
    if(prog)prog.textContent=TT("صيود Dm محسوبة ","Counted Dm hunts ")+NUM(smp.rows.length)+" / "+NUM(3);
    var sigSm62=function(sm){return (sm.T1!=null?1:0)+""+(sm.T2!=null?1:0)+":"+sm.rows.map(function(r){return r.start+"|"+r.i+"|"+r.Dm;}).join(",")+":"+Object.keys(sm.survey||{}).length;};
    var railSig62=(typeof LANG!=="undefined"?LANG:"")+"|"+b.ix+"|"+(s.finished?1:0)+"|"+b.samples.map(sigSm62).join(";");
    var gates=document.getElementById("fs62Gates");
    var list=document.getElementById("fs62Samples");
    var railStale62=railSig62!==railSigCache62||gates!==railGatesEl62||list!==railListEl62;
    if(gates&&railStale62){
      var faces=(smp.T1!=null?1:0)+(smp.T2!=null?1:0);
      var starts={};smp.rows.forEach(function(r){starts[r.start]=true;});
      var nStarts=Object.keys(starts).length;
      var rows=[
        [TT("قراءتا انعكاس الوجهين لزاوية الرأس","The two face reflection readings for the apex angle")+" "+NUM(faces)+" / "+NUM(2),A!=null],
        [TT("صيود أصغر انحراف Dm","Minimum deviation Dm hunts")+" "+NUM(smp.rows.length)+" / "+NUM(3),smp.rows.length>=3],
        [TT("ثلاث بدايات صيد مختلفة","Three different hunt starts")+" "+NUM(nStarts)+" / "+NUM(3),nStarts>=3],
        [TT("استخراج هذه العينة مفتوح","This sample's extraction is open"),!!ex.ok]
      ];
      gates.innerHTML=rows.map(function(r){return '<div class="fs62-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale62){
      var html="";
      b.samples.forEach(function(sm,i){
        var e2=prExtract(sm);
        var fitted=b.ix===i;
        var stat=fitted?TT("قيد القياس الآن","In use now"):e2.ok?TT("مكتملة","Complete"):TT("صيود ","Hunts ")+NUM(sm.rows.length)+" / "+NUM(3);
        html+='<button type="button" class="fs62-srow'+(fitted?" on":"")+'" data-ix="'+i+'"><span class="fs62-snum">'+NUM(i+1)+'</span><span class="grow">'+TT("عينة المنشور ","Prism sample ")+NUM(i+1)+'</span><span class="fs62-sstat">'+stat+"</span></button>";
      });
      list.innerHTML=html;
      list.querySelectorAll(".fs62-srow").forEach(function(btn){
        btn.onclick=function(){fitSample62(+btn.getAttribute("data-ix"));};
      });
    }
    if(railStale62){railSigCache62=railSig62;railGatesEl62=gates;railListEl62=list;}
    var badge=document.getElementById("fs62TblCount");
    if(badge)badge.textContent=NUM((smp.T1!=null?1:0)+(smp.T2!=null?1:0)+Object.keys(smp.survey||{}).length+smp.rows.length);
  }catch(e){}
}
function openOrbi62(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:961,button:0}));}catch(e){}
  });
}
function applyFs62(session){
  curSession62=session;
  var els=prEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs62-shell")){refreshRail62();return;}
  panel62=null;
  document.body.classList.add("fs62");
  stage.classList.add("fs62-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs62-shell";
  var top=document.createElement("div");top.className="fs62-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs62-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs62-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs62-prog";prog.id="fs62Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs62-main";main.id="fs62Main";
  var railS=document.createElement("aside");railS.className="fs62-rail fs62-rail-stage";
  var card1=document.createElement("div");card1.className="fs62-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs62Gates";gates.className="fs62-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs62-card";
  var h2=document.createElement("h3");h2.textContent=TT("العينات","Samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs62Samples";card2.appendChild(list);
  railS.appendChild(card1);railS.appendChild(card2);
  var centre=document.createElement("section");centre.className="fs62-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs62-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs62-rail fs62-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs62-tool";bT.id="fs62BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs62-badge";badge.id="fs62TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel62=panel62==="table"?null:"table";applyPanel62();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs62-tool";bG.id="fs62BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel62=panel62==="graph"?null:"graph";applyPanel62();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs62-orbi";orbi.id="fs62OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs62-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi62;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs62-dock";dock.id="fs62Dock";
  var dhead=document.createElement("div");dhead.className="fs62-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs62DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs62-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel62=null;applyPanel62();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs62-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel62=null;applyPanel62();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs62-scrim";scrim.id="fs62Scrim";
  scrim.onclick=function(){panel62=null;applyPanel62();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel62();
  refreshRail62();
  if(railObs62){try{railObs62.disconnect();}catch(e){}railObs62=null;}
  if(els.state&&window.MutationObserver){
    railObs62=new MutationObserver(function(){
      if(railRaf62)return;railRaf62=true;
      requestAnimationFrame(function(){railRaf62=false;refreshRail62();});
    });
    railObs62.observe(els.state,{childList:true,characterData:true,subtree:true});
  }
}
function teardown62(){
  document.body.classList.remove("fs62");
  panel62=null;curSession62=null;railSigCache62=null;railGatesEl62=null;railListEl62=null;
  if(railObs62){try{railObs62.disconnect();}catch(e){}railObs62=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel62){panel62=null;applyPanel62();}
});
try{
  if(typeof applyWorkspace==="function"){
    var prevWs62=applyWorkspace;
    applyWorkspace=function(session){
      if(is62Session(session)){try{applyFs62(session);return;}catch(e){}}
      return prevWs62.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep62=showExpStep;
    showExpStep=function(step){var r=prevStep62.apply(this,arguments);try{if(step!=="lab")teardown62();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr62=showScreen;
    showScreen=function(id){var r=prevScr62.apply(this,arguments);try{if(id!=="scr-exp")teardown62();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns62=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns62.apply(this,arguments);try{teardown62();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs62=openExp;
    openExp=function(n){var r=prevOpenFs62.apply(this,arguments);try{if(+n!==62)teardown62();}catch(e){}return r;};
  }
}catch(e){}
})();
