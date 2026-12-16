
"use strict";
/* =====================================================================
   Exp 12 ONLY (Lab System V2, twenty-second conversion and the
   second of the electricity specialty): the fullscreen workspace,
   mirroring the shipped shells of Experiments 11, 21, 22, 23, 65,
   66 and 70. Additive and confined to experiment 12: it wraps the
   desktop workspace hook so that, for this bench alone, the stage
   is rebuilt as a fullscreen three-zone workspace: a slim top bar
   (exit, title, counted chip), a stage/gates/pairs rail, the
   bench scene centred as large as the viewport allows with the
   bench's own capture chips, record button and hint under it, a
   tools rail (tables and extraction panel buttons, instructions,
   a compact Orbi entry), and the bench's own tables and
   extraction block re-homed as a panel: a dock beside the bench
   on desktop, a bottom sheet on mobile, the table and extraction
   buttons opening the same dock scrolled to their own section of
   the bench's block. The bench engine (sp2Calc, sp2GenPair,
   buildSPBench, paintSPData, the gates, tolerances, scoring and
   extraction) is not touched: every node the builder creates is
   only re-parented, never rebuilt, and every reading still lands
   in the same tables and extraction through the same paint path.
   The pairs rail lists only what the learner's own rows state
   (row counts per connection and completion per pair): it never
   names, computes or displays any of the hidden pair resistances,
   and the true values appear only where the bench itself states
   them, inside its own extraction. Every other experiment keeps
   the existing workspace exactly as it is, and leaving the lab
   removes the body class that scopes every style above, with no
   residue.
   ===================================================================== */
(function(){
var panel12=null,curSession12=null,railObs12=null,railRaf12=false,railSigCache12=null,railGatesEl12=null,railListEl12=null;
function L12(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L12(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is12Session(s){return !!(s&&s.exp&&s.exp.n===12);}
function spEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#spScene"),state:st.querySelector("#spState"),
    data:st.querySelector("#spData"),hint:st.querySelector("#spHint"),rec:st.querySelector("#spRecord"),
    caps:st.querySelector("#spCaps"),instr:st.querySelector("#labInstrBtn")};
}
function exOf12(rows){
  try{
    if(window.ORB_LAB_12&&typeof window.ORB_LAB_12.extract==="function")return window.ORB_LAB_12.extract(rows);
  }catch(e){}
  return {ok:false};
}
function calcOf12(b){
  try{
    if(window.ORB_LAB_12&&typeof window.ORB_LAB_12.calc==="function")return window.ORB_LAB_12.calc(b);
  }catch(e){}
  return null;
}
function scrollDock12(){
  if(!panel12)return;
  var db=document.getElementById("fs12DockBody");if(!db)return;
  var data=document.getElementById("spData");if(!data)return;
  var target=null;
  var h3s=data.querySelectorAll("h3");
  if(panel12==="table")target=h3s[0]||data;
  else if(panel12==="extract")target=h3s[h3s.length-1]||data;
  if(target){
    var top=target.getBoundingClientRect().top-db.getBoundingClientRect().top+db.scrollTop-6;
    db.scrollTop=Math.max(0,top);
  }
}
function applyPanel12(){
  var els=spEls();if(!els)return;
  var dock=document.getElementById("fs12Dock"),main=document.getElementById("fs12Main"),
      scrim=document.getElementById("fs12Scrim"),bT=document.getElementById("fs12BtnTable"),
      bE=document.getElementById("fs12BtnExtract"),title=document.getElementById("fs12DockTitle");
  if(dock)dock.classList.toggle("open",!!panel12);
  if(main)main.classList.toggle("dock-open",!!panel12);
  if(scrim)scrim.classList.toggle("open",!!panel12);
  if(bT){bT.classList.toggle("on",panel12==="table");bT.setAttribute("aria-pressed",panel12==="table"?"true":"false");}
  if(bE){bE.classList.toggle("on",panel12==="extract");bE.setAttribute("aria-pressed",panel12==="extract"?"true":"false");}
  if(title)title.textContent=panel12==="table"?TT("جداول القراءات","Readings tables"):panel12==="extract"?TT("الاستخراج والمقارنة","Extraction and comparison"):"";
  if(panel12)setTimeout(scrollDock12,30);
}
function refreshRail12(){
  var s=curSession12;if(!s||!s.bench||!Array.isArray(s.rows))return;
  var b=s.bench;
  try{
    var sets=(b.rowsSet&&b.rowsSet.length===3)?b.rowsSet:[s.rows,[],[]];
    var fitted=sets[b.pairIx]||s.rows;
    var exFit=exOf12(fitted);
    var doneCount=sets.filter(function(rw){return exOf12(rw).ok;}).length;
    var prog=document.getElementById("fs12Prog");
    if(prog)prog.textContent=TT("صفوف الزوج المركب ","Fitted pair rows ")+NUM(fitted.length)+TT(" · أزواج مكتملة "," · completed pairs ")+NUM(doneCount)+" / "+NUM(3);
    var has1=fitted.some(function(r){return r.kind==="ind"&&r.which===1;});
    var has2=fitted.some(function(r){return r.kind==="ind"&&r.which===2;});
    var nS=fitted.filter(function(r){return r.kind==="series";}).length;
    var nP=fitted.filter(function(r){return r.kind==="parallel";}).length;
    var railSig12=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+b.pairIx+"|"+b.mode+"|"+doneCount
      +"|"+sets.map(function(rw){return rw.length;}).join(",")+"|"+(has1?1:0)+(has2?1:0)+"|"+nS+"|"+nP;
    var gates=document.getElementById("fs12Gates");
    var list=document.getElementById("fs12Pairs");
    var stand=document.getElementById("fs12Stand");
    var railStale12=railSig12!==railSigCache12||gates!==railGatesEl12||list!==railListEl12;
    if(gates&&railStale12){
      var grows=[
        [has1?TT("R1 مقيسة وحدها من قراءتيك","R1 measured alone from your readings"):TT("R1 لم تُقَس بعد: صف فردي واحد والتيار المعروض 0.70 A فأكثر","R1 not measured yet: one individual row with the shown current 0.70 A or more"),has1],
        [has2?TT("R2 مقيسة وحدها من قراءتيك","R2 measured alone from your readings"):TT("R2 لم تُقَس بعد: صف فردي واحد والتيار المعروض 0.70 A فأكثر","R2 not measured yet: one individual row with the shown current 0.70 A or more"),has2],
        [TT("صفوف التوالي: ","Series rows: ")+NUM(nS)+" / "+NUM(2)+TT(" عند إعدادين مختلفين"," at two different settings"),nS>=2],
        [TT("صفوف التوازي: ","Parallel rows: ")+NUM(nP)+" / "+NUM(2)+TT(" عند إعدادين مختلفين"," at two different settings"),nP>=2],
        [exFit.ok?TT("استخراج الزوج المركب مفتوح من قراءاتك","The extraction of the fitted pair is open from your readings"):TT("الاستخراج مقفول حتى تكتمل القياسات الفردية وصفّا كل توصيلة","The extraction is locked until the individual measurements and the two rows of each connection are complete"),exFit.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :TT("الإنهاء من لوحة الاستخراج بعد اكتمال زوج واحد","Finishing is from the extraction panel once one pair is complete"),!!s.finished||doneCount>0]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs12-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale12){
      var html="";
      sets.forEach(function(rw,i){
        var done=exOf12(rw).ok;
        var ni=rw.filter(function(r){return r.kind==="ind";}).length;
        var ns=rw.filter(function(r){return r.kind==="series";}).length;
        var np=rw.filter(function(r){return r.kind==="parallel";}).length;
        html+='<div class="fs12-lrow"><span class="grow">'+TT("الزوج ","Pair ")+NUM(i+1)+(i===b.pairIx?TT(" (مركب الآن)"," (fitted now)"):"")+TT(" · فردي "," · individual ")+NUM(ni)+TT(" · توالي "," · series ")+NUM(ns)+TT(" · توازي "," · parallel ")+NUM(np)+'</span><span class="fs12-lstat">'+(done?TT("مكتمل","complete"):rw.length?TT("قيد القياس","in progress"):TT("لم يبدأ","not started"))+"</span></div>";
      });
      html+='<p class="fs12-lnote">'+TT("ركّب أي زوج بلمسه على الصينية داخل المشهد. أكمل زوجًا واحدًا على الأقل بقياسيه الفرديين وصفّي كل توصيلة حتى يفتح استخراجه والإنهاء، وجرّب الباقيين إن شئت.","Fit any pair by tapping it on the tray inside the scene. Complete at least one pair with its two individual measurements and the two rows of each connection to open its extraction and finishing, and try the other two if you wish.")+"</p>";
      list.innerHTML=html;
    }
    if(stand&&railStale12){
      var c=calcOf12(b);
      var modeName=b.mode==="r1"?TT("R1 وحدها","R1 alone"):b.mode==="r2"?TT("R2 وحدها","R2 alone"):b.mode==="series"?TT("التوالي","series"):TT("التوازي","parallel");
      var vmPosName=b.mode==="series"?(b.vmPos==="r1"?TT("عبر R1","across R1"):b.vmPos==="r2"?TT("عبر R2","across R2"):TT("عبر الزوج كله","across the whole pair")):TT("عبر ما تقيسه التوصيلة","across what the connection measures");
      var amPosName=b.mode==="parallel"?(b.amPos==="b1"?TT("في الفرع الأول","in branch 1"):b.amPos==="b2"?TT("في الفرع الثاني","in branch 2"):TT("في الخط الرئيسي","in the main line")):TT("في الخط الرئيسي","in the main line");
      var capTxt="";
      if(b.mode==="series"||b.mode==="parallel"){
        var keys=b.mode==="series"?["Vt","V1","V2"]:["Vt","It","I1","I2"];
        var names={Vt:TT("الجهد الكلي","total voltage"),V1:"V1",V2:"V2",It:TT("التيار الكلي","total current"),I1:"I1",I2:"I2"};
        capTxt="<br>"+TT("الملتقط حتى الآن: ","Captured so far: ")+keys.map(function(k){return names[k]+" "+(b.cap&&b.cap[k]!=null?"✓":"-");}).join(" · ");
      }
      stand.innerHTML='<p style="margin:0">'+TT("الزوج المركب: ","Fitted pair: ")+"<b>"+NUM(b.pairIx+1)+"</b><br>"
        +TT("التوصيلة: ","Connection: ")+"<b>"+modeName+"</b><br>"
        +TT("جهد المصدر المضبوط: ","Supply set to: ")+"<b dir=\"ltr\">"+(+b.Vset).toFixed(1)+" V</b><br>"
        +(c?TT("الفولتميتر ","The voltmeter ")+"<b dir=\"ltr\">"+c.dispV.toFixed(1)+" V</b>"+TT(" ("," (")+vmPosName+")<br>"
        +TT("الأميتر ","The ammeter ")+"<b dir=\"ltr\">"+c.dispI.toFixed(2)+" A</b>"+TT(" ("," (")+amPosName+")":"")
        +capTxt+"</p>";
    }
    if(railStale12){railSigCache12=railSig12;railGatesEl12=gates;railListEl12=list;}
    var badge=document.getElementById("fs12TblCount");
    if(badge)badge.textContent=NUM(fitted.length);
  }catch(e){}
}
function openOrbi12(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:921,button:0}));}catch(e){}
  });
}
function applyFs12(session){
  curSession12=session;
  var els=spEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs12-shell")){refreshRail12();return;}
  panel12=null;
  document.body.classList.add("fs12");
  stage.classList.add("fs12-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs12-shell";
  var top=document.createElement("div");top.className="fs12-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs12-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs12-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs12-prog";prog.id="fs12Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs12-main";main.id="fs12Main";
  var railS=document.createElement("aside");railS.className="fs12-rail fs12-rail-stage";
  var card1=document.createElement("div");card1.className="fs12-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs12Gates";gates.className="fs12-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs12-card";
  var h2=document.createElement("h3");h2.textContent=TT("أزواج المقاومات","Your resistor pairs");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs12Pairs";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs12-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs12Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs12-centre";
  centre.appendChild(els.scene);
  if(els.caps)centre.appendChild(els.caps);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs12-rail fs12-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs12-tool";bT.id="fs12BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs12-badge";badge.id="fs12TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel12=panel12==="table"?null:"table";applyPanel12();};
  var bE=document.createElement("button");bE.type="button";bE.className="btn fs12-tool";bE.id="fs12BtnExtract";
  bE.setAttribute("aria-pressed","false");
  bE.textContent=TT("الاستخراج","Extraction");
  bE.onclick=function(){panel12=panel12==="extract"?null:"extract";applyPanel12();};
  railT.appendChild(bT);railT.appendChild(bE);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs12-orbi";orbi.id="fs12OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs12-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi12;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs12-dock";dock.id="fs12Dock";
  var dhead=document.createElement("div");dhead.className="fs12-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs12DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs12-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel12=null;applyPanel12();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs12-dock-body";dbody.id="fs12DockBody";
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel12=null;applyPanel12();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs12-scrim";scrim.id="fs12Scrim";
  scrim.onclick=function(){panel12=null;applyPanel12();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel12();
  refreshRail12();
  if(railObs12){try{railObs12.disconnect();}catch(e){}railObs12=null;}
  if(window.MutationObserver){
    railObs12=new MutationObserver(function(){
      if(railRaf12)return;railRaf12=true;
      requestAnimationFrame(function(){railRaf12=false;refreshRail12();});
    });
    if(els.state)railObs12.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.data)railObs12.observe(els.data,{childList:true,subtree:true});
    if(els.caps)railObs12.observe(els.caps,{childList:true,subtree:true});
  }
}
function teardown12(){
  document.body.classList.remove("fs12");
  panel12=null;curSession12=null;railSigCache12=null;railGatesEl12=null;railListEl12=null;
  if(railObs12){try{railObs12.disconnect();}catch(e){}railObs12=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel12){panel12=null;applyPanel12();}
});
if(window.MutationObserver){
  var shellObs12=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs12"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#spScene")&&!st.querySelector(".fs12-shell")&&curSession12)applyFs12(curSession12);
    }catch(e){}
  });
  var stageRootFs12=document.getElementById("expStage");
  if(stageRootFs12)shellObs12.observe(stageRootFs12,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs12=applyWorkspace;
    applyWorkspace=function(session){
      if(is12Session(session)){try{applyFs12(session);return;}catch(e){}}
      return prevWs12.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep12=showExpStep;
    showExpStep=function(step){var r=prevStep12.apply(this,arguments);try{if(step!=="lab")teardown12();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr12=showScreen;
    showScreen=function(id){var r=prevScr12.apply(this,arguments);try{if(id!=="scr-exp")teardown12();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns12=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns12.apply(this,arguments);try{teardown12();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs12=openExp;
    openExp=function(n){var r=prevOpenFs12.apply(this,arguments);try{if(+n!==12)teardown12();}catch(e){}return r;};
  }
}catch(e){}
})();
