
"use strict";
/* =====================================================================
   Exp 26 ONLY (Lab System V2, twenty-seventh conversion and the
   seventh of the electricity specialty): the fullscreen
   workspace, mirroring the shipped shells of Experiments 11,
   12, 16, 17, 18 and 19. Additive and confined to experiment
   26: it wraps the desktop workspace hook so that, for this
   bench alone, the stage is rebuilt as a fullscreen three-zone
   workspace: a slim top bar (exit, title, counted chip), a
   stage/gates/samples rail, the bench scene centred as large
   as the viewport allows with the record button and the hint
   under it, a tools rail (table and graph/extraction panel
   buttons, instructions, a compact Orbi entry), and the
   bench's own data block re-homed as a panel: a dock beside
   the bench on desktop, a bottom sheet on mobile, the table
   and graph buttons opening the same dock scrolled to their
   own section of the bench's block. The bench engine
   (acTrue, acPickL and its acceptance gate, buildAcBench,
   paintAcData, the gates, tolerances, scoring and extraction)
   is not touched: every node the builder creates is only
   re-parented, never rebuilt, and every reading still lands
   in the same rows, graph, extraction and score through the
   same paint path. The samples rail lists only what the bench
   itself states openly and what the learner's own work shows
   (the sample number, its recorded row and distinct frequency
   counts and whether its extraction is computed): the rail
   never displays a sample's hidden inductance or any value
   the learner has not read on the scope screen. Every other
   experiment keeps the existing workspace exactly as it is,
   and leaving the lab removes the body class that scopes
   every style above, with no residue.
   ===================================================================== */
(function(){
var panel26=null,curSession26=null,railObs26=null,railRaf26=false,railSigCache26=null,railGatesEl26=null,railListEl26=null;
function L26(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L26(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is26Session(s){return !!(s&&s.exp&&s.exp.n===26);}
function acEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#acScene"),state:st.querySelector("#acState"),
    data:st.querySelector("#acData"),hint:st.querySelector("#acHint"),
    rec:st.querySelector("#acRecord"),instr:st.querySelector("#labInstrBtn")};
}
function exOf26(b){
  try{
    if(window.ORB_LAB_26&&typeof window.ORB_LAB_26.extract==="function")return window.ORB_LAB_26.extract(b);
  }catch(e){}
  return {ok:false,samples:[],fitted:null};
}
function calcOf26(b){
  try{
    if(window.ORB_LAB_26&&typeof window.ORB_LAB_26.calc==="function")return window.ORB_LAB_26.calc(b);
  }catch(e){}
  return null;
}
function scrollDock26(){
  if(!panel26)return;
  var db=document.getElementById("fs26DockBody");if(!db)return;
  var data=document.getElementById("acData");if(!data)return;
  var target=null;
  var h3s=data.querySelectorAll("h3");
  if(panel26==="table")target=h3s[0]||data;
  else if(panel26==="graph")target=h3s[h3s.length-1]||data;
  if(target){
    var top=target.getBoundingClientRect().top-db.getBoundingClientRect().top+db.scrollTop-6;
    db.scrollTop=Math.max(0,top);
  }
}
function applyPanel26(){
  var els=acEls();if(!els)return;
  var dock=document.getElementById("fs26Dock"),main=document.getElementById("fs26Main"),
      scrim=document.getElementById("fs26Scrim"),bT=document.getElementById("fs26BtnTable"),
      bG=document.getElementById("fs26BtnGraph"),title=document.getElementById("fs26DockTitle");
  if(dock)dock.classList.toggle("open",!!panel26);
  if(main)main.classList.toggle("dock-open",!!panel26);
  if(scrim)scrim.classList.toggle("open",!!panel26);
  if(bT){bT.classList.toggle("on",panel26==="table");bT.setAttribute("aria-pressed",panel26==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel26==="graph");bG.setAttribute("aria-pressed",panel26==="graph"?"true":"false");}
  if(title)title.textContent=panel26==="table"?TT("جدول القراءات","Readings table"):panel26==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
  if(panel26)setTimeout(scrollDock26,30);
}
function refreshRail26(){
  var s=curSession26;if(!s||!s.bench||!s.bench.samples)return;
  var b=s.bench;
  try{
    var c=calcOf26(b);if(!c)return;
    var ex=exOf26(b);
    var fit=ex.fitted||{rows:0,distinct:0,done:false};
    var prog=document.getElementById("fs26Prog");
    if(prog)prog.textContent=TT("قراءات مسجلة ","Recorded readings ")+NUM(fit.rows)+TT(" · ترددات مختلفة "," · different frequencies ")+NUM(fit.distinct)+TT(" / "," / ")+NUM(5)+(fit.done?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig26=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+c.f+"|"+c.chan+"|"+c.vd2+"|"+c.trig
      +"|"+ex.samples.map(function(p){return p.rows+":"+p.distinct+":"+(p.done?1:0);}).join(",");
    var gates=document.getElementById("fs26Gates");
    var list=document.getElementById("fs26Samples");
    var stand=document.getElementById("fs26Stand");
    var railStale26=railSig26!==railSigCache26||gates!==railGatesEl26||list!==railListEl26;
    if(gates&&railStale26){
      var grows=[
        [c.trigBoth?TT("مستوى الزناد داخل قمتي الموجتين معًا: الأثر ثابت والتسجيل مفتوح","The trigger level is inside the peaks of both waves: the trace is steady and recording is open"):TT("مستوى الزناد خارج قمة إحدى الموجتين: الأثر متدحرج والتسجيل مرفوض حتى تعيد المستوى داخل القمة الأصغر بمقبض الزناد","The trigger level is outside the peak of one of the two waves: the trace is rolling and recording is refused until you bring the level back inside the smaller peak with the trigger knob"),c.trigBoth],
        [c.guard===""?TT("موجة القناة الثانية مقروءة عند الإعداد الحالي: قمتها داخل الشاشة ولا تقل عن قسم ونصف","The channel 2 wave is readable at the current setting: its peak is inside the screen and no less than one and a half divisions"):c.guard==="clip"?TT("موجة القناة الثانية تخرج عن الشاشة عند الإعداد الحالي: أدر مفتاح الفولت لكل قسم الدوّار إلى إعداد أكبر حتى تراها كاملة","The channel 2 wave runs off the screen at the current setting: turn the rotary volts per division switch to a larger setting until you see it whole"):TT("موجة القناة الثانية أصغر من قسم ونصف عند الإعداد الحالي: أدر مفتاح الفولت لكل قسم الدوّار إلى إعداد أنعم حتى تكبر الموجة","The channel 2 wave is smaller than one and a half divisions at the current setting: turn the rotary volts per division switch to a finer setting until the wave grows"),c.guard===""],
        [fit.distinct>=5?TT("ترددات مختلفة مسجلة: ","Different frequencies recorded: ")+NUM(fit.distinct)+TT(" من 5"," of 5"):TT("ترددات مختلفة مسجلة: ","Different frequencies recorded: ")+NUM(fit.distinct)+TT(" من 5 (الاستخراج يحتاج الترددات الخمسة المعلنة كلها)"," of 5 (the extraction needs all five stated frequencies)"),fit.distinct>=5],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :fit.done?TT("الاستخراج محسوب من ميل خطك على العينة المركبة: الإنهاء من لوحة الرسم والاستخراج","The extraction is computed from the slope of your line on the fitted sample: finishing is from the graph and extraction panel")
          :TT("الاستخراج مقفل حتى تكتمل الشروط على عينة واحدة","The extraction is locked until the conditions are complete on one sample"),!!s.finished||fit.done]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs26-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale26){
      var html="";
      ex.samples.forEach(function(p,i){
        html+='<div class="fs26-lrow"><span class="grow">'+TT("العينة ","Sample ")+NUM(i+1)+TT(" · قراءات "," · readings ")+NUM(p.rows)+TT(" · ترددات مختلفة "," · different frequencies ")+NUM(p.distinct)+'</span><span class="fs26-lstat">'+(p.done?TT("الاستخراج جاهز","extraction ready"):i===c.ix?TT("مركّبة الآن","fitted now"):TT("على الصينية","on the tray"))+"</span></div>";
      });
      html+='<p class="fs26-lnote">'+TT("ركّب أي عينة بلمسها على الصينية أعلى يسار المشهد، ولكل عينة قراءاتها ورسمها المحفوظة عند التبديل. أكمل الشروط على عينة واحدة واستخرج حثها الذاتي: إكمال أي عينة واحدة يحقق هدف التجربة.","Fit any sample by tapping it on the tray at the top left of the scene; each sample keeps its own readings and graph when you switch. Complete the conditions on one sample and extract its inductance: completing any one sample achieves the goal of the experiment.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var tb="";try{if(typeof oscTbText==="function")tb=oscTbText(c.f);}catch(e){}
      stand.innerHTML='<p style="margin:0">'+TT("العينة المركبة: ","Fitted sample: ")+"<b>"+NUM(c.ix+1)+"</b>"+TT(" من 3"," of 3")+"<br>"
        +TT("التردد المضبوط: ","Set frequency: ")+"<b dir=\"ltr\">"+c.f+" Hz</b><br>"
        +TT("القناة المعروضة: ","Displayed channel: ")+"<b dir=\"ltr\">"+(c.chan==="ch1"?"CH1 · 2 V/div":"CH2 · "+c.vd2+" V/div")+"</b><br>"
        +TT("قمة الموجة المعروضة الآن: ","Peak of the displayed wave now: ")+"<b dir=\"ltr\">"+c.amp.toFixed(1)+" div</b><br>"
        +TT("مستوى الزناد: ","Trigger level: ")+"<b dir=\"ltr\">"+(c.trig>0?"+":"")+c.trig.toFixed(1)+" div</b>"+TT(" · الأثر "," · the trace is ")+"<b>"+(c.trigDisp?TT("ثابت","steady"):TT("متدحرج","rolling"))+"</b>"
        +(tb?"<br>"+TT("قاعدة الزمن: ","Timebase: ")+"<b dir=\"ltr\">"+tb+"</b>":"")+"</p>";
    }
    if(railStale26){railSigCache26=railSig26;railGatesEl26=gates;railListEl26=list;}
    var badge=document.getElementById("fs26TblCount");
    if(badge)badge.textContent=NUM(fit.rows);
  }catch(e){}
}
function openOrbi26(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:927,button:0}));}catch(e){}
  });
}
function applyFs26(session){
  curSession26=session;
  var els=acEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs26-shell")){refreshRail26();return;}
  panel26=null;
  document.body.classList.add("fs26");
  stage.classList.add("fs26-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs26-shell";
  var top=document.createElement("div");top.className="fs26-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs26-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs26-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs26-prog";prog.id="fs26Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs26-main";main.id="fs26Main";
  var railS=document.createElement("aside");railS.className="fs26-rail fs26-rail-stage";
  var card1=document.createElement("div");card1.className="fs26-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs26Gates";gates.className="fs26-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs26-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات الملفات","Your coil samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs26Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs26-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs26Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs26-centre";
  centre.appendChild(els.scene);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs26-rail fs26-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs26-tool";bT.id="fs26BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs26-badge";badge.id="fs26TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel26=panel26==="table"?null:"table";applyPanel26();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs26-tool";bG.id="fs26BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel26=panel26==="graph"?null:"graph";applyPanel26();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs26-orbi";orbi.id="fs26OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs26-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi26;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs26-dock";dock.id="fs26Dock";
  var dhead=document.createElement("div");dhead.className="fs26-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs26DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs26-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel26=null;applyPanel26();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs26-dock-body";dbody.id="fs26DockBody";
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel26=null;applyPanel26();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs26-scrim";scrim.id="fs26Scrim";
  scrim.onclick=function(){panel26=null;applyPanel26();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel26();
  refreshRail26();
  if(railObs26){try{railObs26.disconnect();}catch(e){}railObs26=null;}
  if(window.MutationObserver){
    railObs26=new MutationObserver(function(){
      if(railRaf26)return;railRaf26=true;
      requestAnimationFrame(function(){railRaf26=false;refreshRail26();});
    });
    if(els.state)railObs26.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.data)railObs26.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs26.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown26(){
  document.body.classList.remove("fs26");
  panel26=null;curSession26=null;railSigCache26=null;railGatesEl26=null;railListEl26=null;
  if(railObs26){try{railObs26.disconnect();}catch(e){}railObs26=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel26){panel26=null;applyPanel26();}
});
if(window.MutationObserver){
  var shellObs26=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs26"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#acScene")&&!st.querySelector(".fs26-shell")&&curSession26)applyFs26(curSession26);
    }catch(e){}
  });
  var stageRootFs26=document.getElementById("expStage");
  if(stageRootFs26)shellObs26.observe(stageRootFs26,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs26=applyWorkspace;
    applyWorkspace=function(session){
      if(is26Session(session)){try{applyFs26(session);return;}catch(e){}}
      return prevWs26.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep26=showExpStep;
    showExpStep=function(step){var r=prevStep26.apply(this,arguments);try{if(step!=="lab")teardown26();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr26=showScreen;
    showScreen=function(id){var r=prevScr26.apply(this,arguments);try{if(id!=="scr-exp")teardown26();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns26=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns26.apply(this,arguments);try{teardown26();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs26=openExp;
    openExp=function(n){var r=prevOpenFs26.apply(this,arguments);try{if(+n!==26)teardown26();}catch(e){}return r;};
  }
}catch(e){}
})();
