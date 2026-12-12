
"use strict";
/* =====================================================================
   Exp 70 ONLY (Lab System V2, twentieth conversion and the sixth
   and last of the mechanics specialty): the fullscreen workspace,
   mirroring the shipped mechanics shells of Experiments 21, 22,
   23, 65 and 66. Additive and confined to experiment 70: it wraps
   the desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/pairs rail,
   the bench scene centred as large as the viewport allows with
   the bench's own pair and configuration chips, its magnified
   ruler strip and its record row under it, a tools rail (table
   and graph panel buttons, instructions, a compact Orbi entry),
   and the bench's own table and graph blocks re-homed as panels:
   a dock beside the bench on desktop, a bottom sheet on mobile.
   The bench engine (LAB_HK, hkK, hkP0, hkXTrue, hkDispX,
   hkSettled, hkSceneSVG, hkZoomSVG, buildHk2Bench,
   paintHk2Data, the gates, tolerances, scoring and extraction)
   is not touched: every node the builder creates is only
   re-parented, never rebuilt, and every reading still lands in
   the same table and graph through the same paint path. The
   pairs rail lists only what the learner's own rows state (row
   counts and completion per pair): it never names, computes or
   displays any of the hidden spring constants, and the true
   constants appear only where the bench itself states them,
   inside its own extraction. Every other experiment keeps the
   existing workspace exactly as it is, and leaving the lab
   removes the body class that scopes every style above, with
   no residue.
   ===================================================================== */
(function(){
var panel70=null,curSession70=null,railObs70=null,railRaf70=false,railSigCache70=null,railGatesEl70=null,railListEl70=null;
function L70(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L70(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is70Session(s){return !!(s&&s.exp&&s.exp.n===70);}
function hkEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  var rec=st.querySelector("#hk2RecBtn");
  return {stage:st,scene:st.querySelector("#hk2Scene"),state:st.querySelector("#hk2State"),
    pairs:st.querySelector("#hk2Pairs"),cfgs:st.querySelector("#hk2Cfgs"),
    zoom:st.querySelector("#hk2Zoom"),btnRow:rec?rec.parentNode:null,
    tbl:st.querySelector("#hk2TblPanel"),data:st.querySelector("#hk2Data"),
    hint:st.querySelector("#hk2Hint"),rec:rec,stat:st.querySelector("#hk2Stat"),
    instr:st.querySelector("#labInstrBtn")};
}
function exOf70(s){
  try{
    if(window.ORB_LAB_70&&typeof window.ORB_LAB_70.extract==="function")return window.ORB_LAB_70.extract(s.rows);
  }catch(e){}
  return {ok:false,pairsCompleted:0};
}
function rowsOf70(s,pi,cfg){return (s.rows||[]).filter(function(r){return r.pair===pi&&r.cfg===cfg;});}
function setDone70(s,pi,cfg){
  var rows=rowsOf70(s,pi,cfg);
  return hkLoads(cfg).every(function(m){return rows.some(function(r){return r.m===m;});});
}
function reqCfg70(s,pi){
  if(!setDone70(s,pi,"s1"))return "s1";
  if(!setDone70(s,pi,"s2"))return "s2";
  if(!setDone70(s,pi,"ser"))return "ser";
  return null;
}
function pairDone70(s,pi){
  try{
    if(window.ORB_LAB_70&&typeof window.ORB_LAB_70.complete==="function")return !!window.ORB_LAB_70.complete(s,pi);
  }catch(e){}
  return setDone70(s,pi,"s1")&&setDone70(s,pi,"s2")&&setDone70(s,pi,"ser");
}
function applyPanel70(){
  var els=hkEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel70==="table"?"":"none";
  if(els.data)els.data.style.display=panel70==="graph"?"":"none";
  var dock=document.getElementById("fs70Dock"),main=document.getElementById("fs70Main"),
      scrim=document.getElementById("fs70Scrim"),bT=document.getElementById("fs70BtnTable"),
      bG=document.getElementById("fs70BtnGraph"),title=document.getElementById("fs70DockTitle");
  if(dock)dock.classList.toggle("open",!!panel70);
  if(main)main.classList.toggle("dock-open",!!panel70);
  if(scrim)scrim.classList.toggle("open",!!panel70);
  if(bT){bT.classList.toggle("on",panel70==="table");bT.setAttribute("aria-pressed",panel70==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel70==="graph");bG.setAttribute("aria-pressed",panel70==="graph"?"true":"false");}
  if(title)title.textContent=panel70==="table"?TT("جدول القراءات","Readings table"):panel70==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail70(){
  var s=curSession70;if(!s||!s.bench||!Array.isArray(s.rows)||!s.bench.pairs)return;
  var b=s.bench,rows=s.rows,p=b.pairs[b.cur];
  try{
    var ex=exOf70(s);
    var doneCount=b.pairs.filter(function(pp,i){return pairDone70(s,i);}).length;
    var prog=document.getElementById("fs70Prog");
    if(prog)prog.textContent=TT("صفوف ","Rows ")+NUM(rows.length)+TT(" · أزواج مكتملة "," · completed pairs ")+NUM(doneCount)+" / "+NUM(3);
    var settled=true;try{settled=hkSettled(p);}catch(e){}
    var req=reqCfg70(s,b.cur);
    var curRows=rowsOf70(s,b.cur,p.cfg);
    var zero=curRows.some(function(r){return r.m===0;});
    var railSig70=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+b.cur+"|"+p.cfg+"|"+p.load+"|"+(settled?1:0)
      +"|"+doneCount+"|"+rows.map(function(r){return r.pair+","+r.cfg+","+r.m+","+r.pos;}).join(";");
    var gates=document.getElementById("fs70Gates");
    var list=document.getElementById("fs70Pairs");
    var stand=document.getElementById("fs70Stand");
    var railStale70=railSig70!==railSigCache70||gates!==railGatesEl70||list!==railListEl70;
    if(gates&&railStale70){
      var setsDone=["s1","s2","ser"].filter(function(c){return setDone70(s,b.cur,c);}).length;
      var grows=[
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :req&&p.cfg!==req
          ?TT("التشكيلة على الحامل ليست المطلوبة الآن: المطلوب ","The configuration on the stand is not the one required now: required is ")+hkCfgName(req)
          :!settled
          ?TT("المؤشر يهتز بعد تغيّر الحمل: الختم مقفول حتى الاستقرار الكامل","The pointer is oscillating after the load changed: stamping is locked until complete settling")
          :TT("المؤشر مستقر والمنصة جاهزة للختم عند الحمل الحالي","The pointer is settled and the bench is ready to stamp at the current load"),!!s.finished||(settled&&!(req&&p.cfg!==req))],
        [zero
          ?TT("قراءة صفر التشكيلة الحالية مسجلة من قراءاتك","The zero reading of the current configuration is recorded from your readings")
          :TT("لا قراءة صفر بعد لهذه التشكيلة: اختم الصفر قبل أي حمل","No zero reading yet for this configuration: stamp the zero before any load"),zero],
        [TT("مجموعة ","Set of ")+hkCfgName(p.cfg)+TT(": "," ")+NUM(curRows.length)+" / "+NUM(hkLoads(p.cfg).length),setDone70(s,b.cur,p.cfg)],
        [TT("مجموعات الزوج الحالي مكتملة: ","Sets of the current pair complete: ")+NUM(setsDone)+" / "+NUM(3),setsDone>=3],
        [TT("الاستخراج مفتوح من قراءاتك","The extraction is open from your readings"),ex.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :TT("الإنهاء من لوحة الرسم والاستخراج بعد اكتمال زوج واحد","Finishing is from the graph and extraction panel once one pair is complete"),!!s.finished||ex.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs70-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale70){
      var html="";
      b.pairs.forEach(function(pp,i){
        var n=rows.filter(function(r){return r.pair===i;}).length;
        var done=pairDone70(s,i);
        html+='<div class="fs70-lrow"><span class="grow">'+TT("الزوج ","Pair ")+NUM(i+1)+TT(" · "," · ")+NUM(n)+TT(" صفًا"," rows")+'</span><span class="fs70-lstat">'+(done?TT("مكتمل","complete"):n?TT("قيد القياس","in progress"):TT("لم يبدأ","not started"))+"</span></div>";
      });
      html+='<p class="fs70-lnote">'+TT("أكمل زوجًا واحدًا على الأقل بمجموعاته الثلاث (الزنبرك الأول، ثم الثاني، ثم التوالي) حتى يفتح الاستخراج والإنهاء، وجرّب الزوجين الآخرين إن شئت.","Complete at least one pair with its three sets (the first spring, then the second, then the series) to open the extraction and finishing, and try the other two pairs if you wish.")+"</p>";
      list.innerHTML=html;
    }
    if(stand&&railStale70){
      var pos=null;try{pos=Math.round(hkP0(p,p.cfg)+hkDispX(p));}catch(e){}
      stand.innerHTML='<p style="margin:0">'+TT("الزوج الحالي: ","Current pair: ")+"<b>"+NUM(b.cur+1)+"</b><br>"
        +TT("التشكيلة: ","Configuration: ")+"<b>"+hkCfgName(p.cfg)+"</b><br>"
        +TT("الحمل المعلّق: ","Hung load: ")+"<b dir=\"ltr\">"+p.load+" g</b><br>"
        +TT("المؤشر: ","Pointer: ")+(settled?TT("مستقر عند ","settled at ")+"<b dir=\"ltr\">"+(pos==null?"…":pos)+" mm</b>":TT("يهتز، انتظر استقراره","oscillating, wait for it to settle"))+"</p>";
    }
    if(railStale70){railSigCache70=railSig70;railGatesEl70=gates;railListEl70=list;}
    var badge=document.getElementById("fs70TblCount");
    if(badge)badge.textContent=NUM(rows.length);
  }catch(e){}
}
function openOrbi70(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:970,button:0}));}catch(e){}
  });
}
function applyFs70(session){
  curSession70=session;
  var els=hkEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs70-shell")){refreshRail70();return;}
  panel70=null;
  document.body.classList.add("fs70");
  stage.classList.add("fs70-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs70-shell";
  var top=document.createElement("div");top.className="fs70-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs70-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs70-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs70-prog";prog.id="fs70Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs70-main";main.id="fs70Main";
  var railS=document.createElement("aside");railS.className="fs70-rail fs70-rail-stage";
  var card1=document.createElement("div");card1.className="fs70-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs70Gates";gates.className="fs70-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs70-card";
  var h2=document.createElement("h3");h2.textContent=TT("أزواج زنبركاتك","Your spring pairs");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs70Pairs";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs70-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs70Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs70-centre";
  centre.appendChild(els.scene);
  var ctl=document.createElement("div");ctl.className="fs70-ctl";
  if(els.pairs)ctl.appendChild(els.pairs);
  if(els.cfgs)ctl.appendChild(els.cfgs);
  var ctlrow=document.createElement("div");ctlrow.className="fs70-ctlrow";
  if(els.zoom)ctlrow.appendChild(els.zoom);
  if(els.btnRow){els.btnRow.classList.add("fs70-btnrow");ctlrow.appendChild(els.btnRow);}
  ctl.appendChild(ctlrow);
  centre.appendChild(ctl);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs70-rail fs70-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs70-tool";bT.id="fs70BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs70-badge";badge.id="fs70TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel70=panel70==="table"?null:"table";applyPanel70();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs70-tool";bG.id="fs70BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel70=panel70==="graph"?null:"graph";applyPanel70();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs70-orbi";orbi.id="fs70OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs70-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi70;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs70-dock";dock.id="fs70Dock";
  var dhead=document.createElement("div");dhead.className="fs70-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs70DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs70-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel70=null;applyPanel70();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs70-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel70=null;applyPanel70();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs70-scrim";scrim.id="fs70Scrim";
  scrim.onclick=function(){panel70=null;applyPanel70();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel70();
  refreshRail70();
  if(railObs70){try{railObs70.disconnect();}catch(e){}railObs70=null;}
  if(window.MutationObserver){
    railObs70=new MutationObserver(function(){
      if(railRaf70)return;railRaf70=true;
      requestAnimationFrame(function(){railRaf70=false;refreshRail70();});
    });
    if(els.state)railObs70.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs70.observe(els.tbl,{childList:true,subtree:true});
  }
}
function teardown70(){
  document.body.classList.remove("fs70");
  panel70=null;curSession70=null;railSigCache70=null;railGatesEl70=null;railListEl70=null;
  if(railObs70){try{railObs70.disconnect();}catch(e){}railObs70=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel70){panel70=null;applyPanel70();}
});
if(window.MutationObserver){
  var shellObs70=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs70"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#hk2Scene")&&!st.querySelector(".fs70-shell")&&curSession70)applyFs70(curSession70);
    }catch(e){}
  });
  var stageRootFs70=document.getElementById("expStage");
  if(stageRootFs70)shellObs70.observe(stageRootFs70,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs70=applyWorkspace;
    applyWorkspace=function(session){
      if(is70Session(session)){try{applyFs70(session);return;}catch(e){}}
      return prevWs70.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep70=showExpStep;
    showExpStep=function(step){var r=prevStep70.apply(this,arguments);try{if(step!=="lab")teardown70();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr70=showScreen;
    showScreen=function(id){var r=prevScr70.apply(this,arguments);try{if(id!=="scr-exp")teardown70();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns70=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns70.apply(this,arguments);try{teardown70();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs70=openExp;
    openExp=function(n){var r=prevOpenFs70.apply(this,arguments);try{if(+n!==70)teardown70();}catch(e){}return r;};
  }
}catch(e){}
})();
