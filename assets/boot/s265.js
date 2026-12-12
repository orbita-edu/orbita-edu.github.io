
"use strict";
/* =====================================================================
   Exp 23 ONLY (Lab System V2, seventeenth conversion and the first
   of the mechanics specialty): the fullscreen workspace, mirroring
   the shipped optics shells. Additive and confined to experiment
   21: it wraps the desktop workspace hook so that, for this bench
   alone, the stage is rebuilt as a fullscreen three-zone
   workspace: a slim top bar (exit, title, counted chip), a
   stage/gates/heights rail, the bench scene centred as large as
   the viewport allows with the kit stopwatch and the release and
   record buttons under it, a tools rail (table and graph panel
   buttons, instructions, a compact Orbi entry), and the bench's
   own table and graph blocks re-homed as panels: a dock beside
   the bench on desktop, a bottom sheet on mobile. The bench
   engine (LAB_FRIC, fricSceneSVG, buildFricBench,
   paintFricData, the gates, tolerances, scoring and extraction)
   is not touched: every node the builder creates is only
   re-parented, never rebuilt, and every reading still lands in
   the same table and graph through the same paint path. This
   bench has no samples by nature (the unknown is the universal
   constant g itself), so the second rail card lists only the
   learner's own recorded lengths and their counts, read from
   the learner's own rows: it never names, computes or displays
   any value the bench keeps hidden, and the accepted g appears
   only where the bench itself states it, inside its own
   extraction. Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes the
   body class that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel23=null,curSession23=null,railObs23=null,railRaf23=false,railSigCache23=null,railGatesEl23=null,railListEl23=null;
function L23(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L23(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is23Session(s){return !!(s&&s.exp&&s.exp.n===23);}
function fricEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#fricScene"),meter:st.querySelector("#fricMeter"),state:st.querySelector("#fricState"),
    read:st.querySelector("#fricRead"),surfs:st.querySelector("#fricSurfs"),added:st.querySelector("#fricAdded"),
    bal:st.querySelector("#fricBal"),tbl:st.querySelector("#frPaneT"),data:st.querySelector("#frPaneG"),
    hint:st.querySelector("#fricHint"),rec:st.querySelector("#fricRecord"),
    instr:st.querySelector("#labInstrBtn"),note:st.querySelector("#fricTrayNote")};
}
function exOf23(rows){
  try{
    if(window.ORB_LAB_23&&typeof window.ORB_LAB_23.extract==="function")return window.ORB_LAB_23.extract(rows);
  }catch(e){}
  var best=null;
  ["wood","glass","rough"].forEach(function(sk){
    var rs=(rows||[]).filter(function(r){return r.surf===sk;});
    var seen={},distinct=0;
    rs.forEach(function(r){if(!seen[r.added]){seen[r.added]=1;distinct++;}});
    if(distinct<4)return;
    var sS=0,sK=0,sxx=0;
    rs.forEach(function(r){sS+=r.N*r.Fs;sK+=r.N*r.Fk;sxx+=r.N*r.N;});
    var mus=sxx?sS/sxx:0,muk=sxx?sK/sxx:0;
    if(!(mus>0)||!(muk>0))return;
    if(!best||distinct>best.distinct)best={ok:true,surf:sk,distinct:distinct,mus:mus,muk:muk};
  });
  return best||{ok:false,distinct:0};
}
function distinct23(rows){
  var best=0;
  ["wood","glass","rough"].forEach(function(sk){
    var seen={},d=0;
    (rows||[]).forEach(function(r){if(r.surf===sk&&!seen[r.added]){seen[r.added]=1;d++;}});
    if(d>best)best=d;
  });
  return best;
}
function surfNameFs23(sk){return TT(sk==="wood"?"الخشب":sk==="glass"?"الزجاج":"اللوح الخشن",sk==="wood"?"wood":sk==="glass"?"glass":"the rough board");}
function applyPanel23(){
  var els=fricEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel23==="table"?"":"none";
  if(els.data)els.data.style.display=panel23==="graph"?"":"none";
  var dock=document.getElementById("fs23Dock"),main=document.getElementById("fs23Main"),
      scrim=document.getElementById("fs23Scrim"),bT=document.getElementById("fs23BtnTable"),
      bG=document.getElementById("fs23BtnGraph"),title=document.getElementById("fs23DockTitle");
  if(dock)dock.classList.toggle("open",!!panel23);
  if(main)main.classList.toggle("dock-open",!!panel23);
  if(scrim)scrim.classList.toggle("open",!!panel23);
  if(bT){bT.classList.toggle("on",panel23==="table");bT.setAttribute("aria-pressed",panel23==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel23==="graph");bG.setAttribute("aria-pressed",panel23==="graph"?"true":"false");}
  if(title)title.textContent=panel23==="table"?TT("جدول القراءات","Readings table"):panel23==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail23(){
  var s=curSession23;if(!s||!s.bench||!Array.isArray(s.rows))return;
  var b=s.bench,rows=s.rows;
  try{
    var ex=exOf23(rows),dist=distinct23(rows);
    var prog=document.getElementById("fs23Prog");
    if(prog)prog.textContent=TT("صفوف ","Rows ")+NUM(rows.length)+TT(" · كتل مختلفة (الأفضل) "," · distinct masses (best surface) ")+NUM(dist)+" / "+NUM(6);
    var railSig23=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+b.surf+"|"+b.added+"|"+(b.trayBusy?1:0)+"|"+(b.held?1:0)
      +"|"+rows.map(function(r){return r.surf+","+r.added;}).join(";");
    var gates=document.getElementById("fs23Gates");
    var list=document.getElementById("fs23Surfaces");
    var railStale23=railSig23!==railSigCache23||gates!==railGatesEl23||list!==railListEl23;
    if(gates&&railStale23){
      var distCur=0;{var seenC={};rows.forEach(function(r){if(r.surf===b.surf&&!seenC[r.added]){seenC[r.added]=1;distCur++;}});}
      var grows=[
        [b.trayBusy
          ?TT("الصينية تنزلق بين سطحين: لا شد ولا تسجيل حتى تستقر على السطح الجديد","The tray is sliding between two surfaces: no dragging and no recording until it settles on the new surface")
          :TT("الصينية مستقرة على سطح "+surfNameFs23(b.surf)+": كل صف يحمل السطح الذي قيس عليه","The tray is settled on the "+surfNameFs23(b.surf)+" surface: every row carries the surface it was measured on"),!b.trayBusy],
        [b.held
          ?TT("قراءتان واقفتان على المقياس: القمة الساكنة والقيمة الحركية المستقرة جاهزتان للختم","Two readings stand on the meter: the static peak and the steady kinetic value are ready to stamp")
          :TT("لا قراءات واقفة بعد: اسحب القالب حتى ينزلق وينساب مسافة واضحة ثم أفلته","No held readings yet: drag the block until it slips and slides a clear distance, then release it"),!!b.held],
        [TT("كتل مختلفة لسطحك الحالي ","Distinct masses for your current surface ")+NUM(distCur)+" / "+NUM(4),distCur>=4],
        [TT("الاستخراج مفتوح من قراءاتك","The extraction is open from your readings"),ex.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :TT("الإنهاء من لوحة الرسم والاستخراج بعد فتح الاستخراج","Finishing is from the graph and extraction panel once the extraction opens"),!!s.finished||ex.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs23-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale23){
      var html="";
      if(!rows.length){
        html='<p class="fs23-lnote">'+TT("لا صفوف بعد. الأسطح الثلاثة هي عينات التجربة، ولكل سطح صفوفه الخاصة، ويلزم أربع كتل مختلفة (0 و200 و400 و600 g) لسطح واحد لفتح استخراجه.","No rows yet. The three surfaces are the samples of this experiment, each surface keeps its own rows, and four different masses (0, 200, 400 and 600 g) for one surface are required to open its extraction.")+"</p>";
      }else{
        ["wood","glass","rough"].forEach(function(sk){
          var rs=rows.filter(function(r){return r.surf===sk;});
          if(!rs.length)return;
          var seen={},d=0;
          rs.forEach(function(r){if(!seen[r.added]){seen[r.added]=1;d++;}});
          html+='<div class="fs23-lrow"><span class="grow">'+surfNameFs23(sk)+'</span><span class="fs23-lstat">'+TT("صفوف ","rows ")+NUM(rs.length)+TT(" · كتل "," · masses ")+NUM(d)+"/"+NUM(4)+"</span></div>";
        });
        html+='<p class="fs23-lnote">'+TT("أفضل سطح عندك أكمل ","Your best surface has ")+NUM(dist)+" / "+NUM(4)+TT(" كتل مختلفة · أكمل كتل سطح واحد حتى يفتح استخراجه بمعامليه."," distinct masses · complete the masses of one surface so its extraction opens with its two coefficients.")+"</p>";
      }
      list.innerHTML=html;
    }
    if(railStale23){railSigCache23=railSig23;railGatesEl23=gates;railListEl23=list;}
    var badge=document.getElementById("fs23TblCount");
    if(badge)badge.textContent=NUM(rows.length);
  }catch(e){}
}
function openOrbi23(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:987,button:0}));}catch(e){}
  });
}
function applyFs23(session){
  curSession23=session;
  var els=fricEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs23-shell")){refreshRail23();return;}
  panel23=null;
  document.body.classList.add("fs23");
  stage.classList.add("fs23-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs23-shell";
  var top=document.createElement("div");top.className="fs23-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs23-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs23-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs23-prog";prog.id="fs23Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs23-main";main.id="fs23Main";
  var railS=document.createElement("aside");railS.className="fs23-rail fs23-rail-stage";
  var card1=document.createElement("div");card1.className="fs23-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs23Gates";gates.className="fs23-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs23-card";
  var h2=document.createElement("h3");h2.textContent=TT("أسطحك وكتلها","Your surfaces and their masses");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs23Surfaces";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs23-card";
  var h3=document.createElement("h3");h3.textContent=TT("الميزان: كتلة القالب وحده","The balance: the block alone");card3.appendChild(h3);
  if(els.bal)card3.appendChild(els.bal);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs23-centre";
  centre.appendChild(els.scene);
  if(els.meter)centre.appendChild(els.meter);
  var ctl=document.createElement("div");ctl.className="fs23-ctl";
  if(els.surfs)ctl.appendChild(els.surfs);
  if(els.added)ctl.appendChild(els.added);
  if(els.rec)ctl.appendChild(els.rec);
  centre.appendChild(ctl);
  if(els.read)centre.appendChild(els.read);
  if(els.note)centre.appendChild(els.note);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs23-rail fs23-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs23-tool";bT.id="fs23BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs23-badge";badge.id="fs23TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel23=panel23==="table"?null:"table";applyPanel23();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs23-tool";bG.id="fs23BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم","Graph");
  bG.onclick=function(){panel23=panel23==="graph"?null:"graph";applyPanel23();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs23-orbi";orbi.id="fs23OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs23-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi23;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs23-dock";dock.id="fs23Dock";
  var dhead=document.createElement("div");dhead.className="fs23-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs23DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs23-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel23=null;applyPanel23();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs23-dock-body";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel23=null;applyPanel23();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs23-scrim";scrim.id="fs23Scrim";
  scrim.onclick=function(){panel23=null;applyPanel23();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel23();
  refreshRail23();
  if(railObs23){try{railObs23.disconnect();}catch(e){}railObs23=null;}
  if(window.MutationObserver){
    railObs23=new MutationObserver(function(){
      if(railRaf23)return;railRaf23=true;
      requestAnimationFrame(function(){railRaf23=false;refreshRail23();});
    });
    if(els.state)railObs23.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs23.observe(els.tbl,{childList:true,subtree:true});
  }
}
function teardown23(){
  document.body.classList.remove("fs23");
  panel23=null;curSession23=null;railSigCache23=null;railGatesEl23=null;railListEl23=null;
  if(railObs23){try{railObs23.disconnect();}catch(e){}railObs23=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel23){panel23=null;applyPanel23();}
});
/* The bench's own delete-row path rebuilds the stage through
   its builder; when that happens under the fullscreen shell,
   re-apply the shell around the rebuilt bench (the same hook
   the platform itself uses), so the workspace survives the
   bench's own repaint paths untouched. */
if(window.MutationObserver){
  var shellObs23=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs23"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#fricScene")&&!st.querySelector(".fs23-shell")&&curSession23)applyFs23(curSession23);
    }catch(e){}
  });
  var stageRootFs23=document.getElementById("expStage");
  if(stageRootFs23)shellObs23.observe(stageRootFs23,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs23=applyWorkspace;
    applyWorkspace=function(session){
      if(is23Session(session)){try{applyFs23(session);return;}catch(e){}}
      return prevWs23.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep23=showExpStep;
    showExpStep=function(step){var r=prevStep23.apply(this,arguments);try{if(step!=="lab")teardown23();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr23=showScreen;
    showScreen=function(id){var r=prevScr23.apply(this,arguments);try{if(id!=="scr-exp")teardown23();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns23=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns23.apply(this,arguments);try{teardown23();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs23=openExp;
    openExp=function(n){var r=prevOpenFs23.apply(this,arguments);try{if(+n!==23)teardown23();}catch(e){}return r;};
  }
}catch(e){}
})();
