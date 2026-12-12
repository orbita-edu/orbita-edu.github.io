
"use strict";
/* =====================================================================
   Exp 17 ONLY (Lab System V2, twenty-fourth conversion and the
   fourth of the electricity specialty): the fullscreen
   workspace, mirroring the shipped shells of Experiments 11,
   12 and 16. Additive and confined to experiment 17: it wraps
   the desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/sets rail,
   the bench scene centred as large as the viewport allows with
   the capture slots, the record button and the hint under it, a
   tools rail (table and verdict panel buttons, instructions, a
   compact Orbi entry), and the bench's own data block re-homed
   as a panel: a dock beside the bench on desktop, a bottom
   sheet on mobile, the table and verdict buttons opening the
   same dock scrolled to their own section of the bench's block.
   The bench engine (kirSolve, buildKirBench, paintKirData, the
   gates, tolerances, scoring and extraction) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same table,
   verdict and score through the same paint path. The sets rail
   lists only what the bench itself states openly and what the
   learner's own work shows (the stated resistor values printed
   on the board and the tray, the capture counts per set and
   which sets are recorded): this bench hides no resistor value,
   and the rail never computes or displays a current or voltage
   the learner has not captured. Every other experiment keeps
   the existing workspace exactly as it is, and leaving the lab
   removes the body class that scopes every style above, with
   no residue.
   ===================================================================== */
(function(){
var panel17=null,curSession17=null,railObs17=null,railRaf17=false,railSigCache17=null,railGatesEl17=null,railListEl17=null;
function L17(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L17(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is17Session(s){return !!(s&&s.exp&&s.exp.n===17);}
function kirEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#kirScene"),state:st.querySelector("#kir2State"),
    caps:st.querySelector("#kir2Caps"),data:st.querySelector("#kirData"),hint:st.querySelector("#kirHint"),
    rec:st.querySelector("#kirRecord"),instr:st.querySelector("#labInstrBtn")};
}
function exOf17(rows){
  try{
    if(window.ORB_LAB_17&&typeof window.ORB_LAB_17.extract==="function")return window.ORB_LAB_17.extract(rows);
  }catch(e){}
  return {ok:false};
}
function calcOf17(b){
  try{
    if(window.ORB_LAB_17&&typeof window.ORB_LAB_17.calc==="function")return window.ORB_LAB_17.calc(b);
  }catch(e){}
  return null;
}
function scrollDock17(){
  if(!panel17)return;
  var db=document.getElementById("fs17DockBody");if(!db)return;
  var data=document.getElementById("kirData");if(!data)return;
  var target=null;
  var h3s=data.querySelectorAll("h3");
  if(panel17==="table")target=h3s[0]||data;
  else if(panel17==="verdict")target=h3s[h3s.length-1]||data;
  if(target){
    var top=target.getBoundingClientRect().top-db.getBoundingClientRect().top+db.scrollTop-6;
    db.scrollTop=Math.max(0,top);
  }
}
function applyPanel17(){
  var els=kirEls();if(!els)return;
  var dock=document.getElementById("fs17Dock"),main=document.getElementById("fs17Main"),
      scrim=document.getElementById("fs17Scrim"),bT=document.getElementById("fs17BtnTable"),
      bG=document.getElementById("fs17BtnVerdict"),title=document.getElementById("fs17DockTitle");
  if(dock)dock.classList.toggle("open",!!panel17);
  if(main)main.classList.toggle("dock-open",!!panel17);
  if(scrim)scrim.classList.toggle("open",!!panel17);
  if(bT){bT.classList.toggle("on",panel17==="table");bT.setAttribute("aria-pressed",panel17==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel17==="verdict");bG.setAttribute("aria-pressed",panel17==="verdict"?"true":"false");}
  if(title)title.textContent=panel17==="table"?TT("جدول المجموعات المسجلة","Recorded sets table"):panel17==="verdict"?TT("لوحة الحكم","Verdict panel"):"";
  if(panel17)setTimeout(scrollDock17,30);
}
var BR17={b1:["الفرع الأول","branch 1"],b2:["الفرع الأوسط","the middle branch"],b3:["الفرع الثالث","branch 3"]};
function refreshRail17(){
  var s=curSession17;if(!s||!s.bench||!Array.isArray(s.rows))return;
  var b=s.bench;
  try{
    if(!b.sets||!b.meas)return;
    var ix=b.setIx||0,m=b.meas[ix]||{amSeen:{},cap:{}};
    var seen=["b1","b2","b3"].filter(function(p){return m.amSeen[p]||p===b.amPos;});
    var capN=["I1","I2","I3","V1","V2","V3"].filter(function(k){return m.cap[k]!=null;}).length;
    var fittedRec=s.rows.some(function(r){return r.setIx===ix;});
    var ex=exOf17(s.rows);
    var prog=document.getElementById("fs17Prog");
    if(prog)prog.textContent=TT("مجموعات مسجلة ","Recorded sets ")+NUM(s.rows.length)+TT(" · على "," · on ")+NUM(ex.distinct||0)+TT(" من المجموعات المختلفة / "," different sets / ")+NUM(2);
    var railSig17=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+ix+"|"+b.amPos+"|"+b.vmPos
      +"|"+seen.join(",")+"|"+capN+"|"+s.rows.map(function(r){return r.setIx;}).join(",")+"|"+(ex.ok?1:0);
    var gates=document.getElementById("fs17Gates");
    var list=document.getElementById("fs17Samples");
    var stand=document.getElementById("fs17Stand");
    var railStale17=railSig17!==railSigCache17||gates!==railGatesEl17||list!==railListEl17;
    if(gates&&railStale17){
      var grows=[
        [seen.length>=3?TT("فيشة الأميتر جلست في الفروع الثلاثة كلها في المجموعة المركبة","The ammeter plug has sat in all three branches in the fitted set"):TT("الأميتر جلس في ","The ammeter has sat in ")+NUM(seen.length)+TT(" من 3 فروع في المجموعة المركبة: باقي "," of 3 branches in the fitted set: still to sit in ")+["b1","b2","b3"].filter(function(p){return seen.indexOf(p)<0;}).map(function(p){return TT(BR17[p][0],BR17[p][1]);}).join(TT("، ", ", ")),seen.length>=3],
        [capN>=6?TT("القراءات الست ملتقطة للمجموعة المركبة من شاشتي العدادين","The six readings are captured for the fitted set from the two displays"):TT("قراءات ملتقطة للمجموعة المركبة: ","Readings captured for the fitted set: ")+NUM(capN)+" / "+NUM(6),capN>=6],
        [fittedRec?TT("المجموعة المركبة مسجلة في الجدول بقراءاتها الست","The fitted set is recorded in the table with its six readings"):TT("المجموعة المركبة غير مسجلة بعد: سجّلها بعد اكتمال جولة الفيشة والقراءات الست","The fitted set is not recorded yet: record it once the plug tour and the six readings are complete"),fittedRec],
        [ex.ok?TT("لوحة الحكم مفتوحة من قراءاتك: مجموعتان على مجموعتين مختلفتين","The verdict panel is open from your readings: two sets on two different sets"):TT("الحكم مقفل حتى مجموعتين مسجلتين على مجموعتين مختلفتين","The verdict is locked until two recorded sets on two different sets"),!!ex.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :TT("الإنهاء من لوحة الحكم بعد فتحها بمجموعتين مختلفتين","Finishing is from the verdict panel once it opens with two different sets"),!!s.finished||!!ex.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs17-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale17){
      var html="";
      b.sets.forEach(function(st,i){
        var mm=b.meas[i]||{cap:{}};
        var cn=["I1","I2","I3","V1","V2","V3"].filter(function(k){return mm.cap[k]!=null;}).length;
        var recd=s.rows.some(function(r){return r.setIx===i;});
        html+='<div class="fs17-lrow"><span class="grow">'+TT("المجموعة ","Set ")+NUM(i+1)+TT(" · "," · ")+"<b dir=\"ltr\">"+st.R1.toFixed(1)+" · "+st.R2.toFixed(1)+" · "+st.R3.toFixed(1)+" Ω</b>"+TT(" · التقطت "," · captured ")+NUM(cn)+" / "+NUM(6)+'</span><span class="fs17-lstat">'+(recd?TT("مسجلة","recorded"):i===ix?TT("مركبة الآن","fitted now"):TT("على الصينية","on the tray"))+"</span></div>";
      });
      html+='<p class="fs17-lnote">'+TT("ركّب أي مجموعة بلمسها على الصينية داخل المشهد، ولكل مجموعة خانات التقاطها ومسار فيشتها المحفوظة عند التبديل. سجّل مجموعتين كاملتين على مجموعتين مختلفتين حتى تفتح لوحة الحكم.","Fit any set by tapping it on the tray inside the scene; each set keeps its own capture slots and plug path when you switch. Record two complete sets on two different sets to open the verdict panel.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var c=calcOf17(b),R=b.set;
      var amK=b.amPos==="b1"?"I1":(b.amPos==="b2"?"I2":"I3"),vmK=b.vmPos==="r1"?"V1":(b.vmPos==="r2"?"V2":"V3");
      stand.innerHTML='<p style="margin:0">'+TT("المجموعة المركبة: ","Fitted set: ")+"<b>"+NUM(ix+1)+"</b>"+TT(" من 3"," of 3")+"<br>"
        +TT("المصدران المعلنان: ","Stated supplies: ")+"<b dir=\"ltr\">E1 = 12 V · E2 = 9 V</b><br>"
        +TT("مقاومات المجموعة المعلنة: ","Stated resistors of the set: ")+"<b dir=\"ltr\">R1 = "+R.R1.toFixed(1)+" Ω · R2 = "+R.R2.toFixed(1)+" Ω · R3 = "+R.R3.toFixed(1)+" Ω</b><br>"
        +(c?TT("الأميتر في ","The ammeter is in ")+"<b>"+TT(BR17[b.amPos][0],BR17[b.amPos][1])+"</b>"+TT(" ويعرض "," and shows ")+"<b dir=\"ltr\">"+c[amK].toFixed(2)+" A</b><br>"
        +TT("الفولتميتر عبر ","The voltmeter is across ")+"<b>"+(b.vmPos==="r1"?"R1":(b.vmPos==="r2"?"R2":"R3"))+"</b>"+TT(" ويعرض "," and shows ")+"<b dir=\"ltr\">"+c[vmK].toFixed(1)+" V</b>":"")+"</p>";
    }
    if(railStale17){railSigCache17=railSig17;railGatesEl17=gates;railListEl17=list;}
    var badge=document.getElementById("fs17TblCount");
    if(badge)badge.textContent=NUM(s.rows.length);
  }catch(e){}
}
function openOrbi17(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:923,button:0}));}catch(e){}
  });
}
function applyFs17(session){
  curSession17=session;
  var els=kirEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs17-shell")){refreshRail17();return;}
  panel17=null;
  document.body.classList.add("fs17");
  stage.classList.add("fs17-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs17-shell";
  var top=document.createElement("div");top.className="fs17-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs17-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs17-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs17-prog";prog.id="fs17Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs17-main";main.id="fs17Main";
  var railS=document.createElement("aside");railS.className="fs17-rail fs17-rail-stage";
  var card1=document.createElement("div");card1.className="fs17-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs17Gates";gates.className="fs17-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs17-card";
  var h2=document.createElement("h3");h2.textContent=TT("مجموعات المقاومات","Your resistor sets");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs17Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs17-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs17Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs17-centre";
  centre.appendChild(els.scene);
  if(els.caps)centre.appendChild(els.caps);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs17-rail fs17-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs17-tool";bT.id="fs17BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs17-badge";badge.id="fs17TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel17=panel17==="table"?null:"table";applyPanel17();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs17-tool";bG.id="fs17BtnVerdict";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الحكم والاستخراج","Verdict and extraction");
  bG.onclick=function(){panel17=panel17==="verdict"?null:"verdict";applyPanel17();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs17-orbi";orbi.id="fs17OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs17-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi17;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs17-dock";dock.id="fs17Dock";
  var dhead=document.createElement("div");dhead.className="fs17-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs17DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs17-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel17=null;applyPanel17();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs17-dock-body";dbody.id="fs17DockBody";
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel17=null;applyPanel17();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs17-scrim";scrim.id="fs17Scrim";
  scrim.onclick=function(){panel17=null;applyPanel17();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel17();
  refreshRail17();
  if(railObs17){try{railObs17.disconnect();}catch(e){}railObs17=null;}
  if(window.MutationObserver){
    railObs17=new MutationObserver(function(){
      if(railRaf17)return;railRaf17=true;
      requestAnimationFrame(function(){railRaf17=false;refreshRail17();});
    });
    if(els.state)railObs17.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.data)railObs17.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs17.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown17(){
  document.body.classList.remove("fs17");
  panel17=null;curSession17=null;railSigCache17=null;railGatesEl17=null;railListEl17=null;
  if(railObs17){try{railObs17.disconnect();}catch(e){}railObs17=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel17){panel17=null;applyPanel17();}
});
if(window.MutationObserver){
  var shellObs17=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs17"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#kirScene")&&!st.querySelector(".fs17-shell")&&curSession17)applyFs17(curSession17);
    }catch(e){}
  });
  var stageRootFs17=document.getElementById("expStage");
  if(stageRootFs17)shellObs17.observe(stageRootFs17,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs17=applyWorkspace;
    applyWorkspace=function(session){
      if(is17Session(session)){try{applyFs17(session);return;}catch(e){}}
      return prevWs17.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep17=showExpStep;
    showExpStep=function(step){var r=prevStep17.apply(this,arguments);try{if(step!=="lab")teardown17();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr17=showScreen;
    showScreen=function(id){var r=prevScr17.apply(this,arguments);try{if(id!=="scr-exp")teardown17();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns17=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns17.apply(this,arguments);try{teardown17();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs17=openExp;
    openExp=function(n){var r=prevOpenFs17.apply(this,arguments);try{if(+n!==17)teardown17();}catch(e){}return r;};
  }
}catch(e){}
})();
