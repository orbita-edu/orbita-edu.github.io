
"use strict";
/* =====================================================================
   Exp 3 ONLY (Lab System V2, forty-eighth conversion and the
   second of the heat specialty): the fullscreen workspace,
   mirroring the shipped shells of the converted benches.
   Additive and confined to experiment 3: it wraps the desktop
   workspace hook so that, for this bench alone, the stage is
   rebuilt as a fullscreen three-zone workspace: a slim top bar
   (exit, title, counted chip), a stage/gates/samples rail, the
   bench scene, reading line, record row and hint centred in
   the bench's own order, a tools rail (table and
   graph/extraction panel buttons, instructions, a compact Orbi
   entry), and the bench's own data blocks re-homed as a panel:
   a dock beside the bench on desktop, a bottom sheet on mobile,
   holding the bench's readings table pane and its graph and
   extraction pane in their shipped order, the table and graph
   buttons opening the same dock on their own pane. The bench
   engine (CAL2, the heating model, the record gates, the
   extraction and scoring) is not touched: every node the
   builder creates is only re-parented, never rebuilt, and every
   row still lands in the same records, graph, extraction and
   score through the same paint path. The rail lists the four
   metal samples, showing only what the bench itself states
   openly and what the learner's own work shows (the metal
   name, whether it is fitted now, and how many of its rows and
   different energies are kept); no specific heat is ever shown
   before the extraction. A rail sample row switches the metal
   through the bench's own tray hit test, by a synthetic tap on
   the drawn tray cell, so the switch is the bench's own. Every
   other experiment keeps the existing workspace exactly as it
   is, and leaving the lab removes the body class that scopes
   every style above, with no residue.
   ===================================================================== */
(function(){
var panel3=null,curSession3=null,railObs3=null,railRaf3=false,railSigCache3=null,railGatesEl3=null,railListEl3=null;
function L3(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L3(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is3Session(s){return !!(s&&s.exp&&s.exp.n===3&&s.bench&&s.bench.mat);}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#cal2Scene"),state:st.querySelector("#cal2State"),
    read:st.querySelector("#cal2Read"),rec:st.querySelector("#cal2Rec"),
    tbl:st.querySelector("#cal2TblPanel"),data:st.querySelector("#cal2Data"),
    hint:st.querySelector("#cal2Hint"),
    instr:st.querySelector("#labInstrBtn")};
}
function calcOf3(s){
  try{
    if(window.ORB_LAB_3&&typeof window.ORB_LAB_3.calc==="function")return window.ORB_LAB_3.calc(s);
  }catch(e){}
  return null;
}
function applyPanel3(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel3==="table"?"":"none";
  if(els.data)els.data.style.display=panel3==="graph"?"":"none";
  var dock=document.getElementById("fs3Dock"),main=document.getElementById("fs3Main"),
      scrim=document.getElementById("fs3Scrim"),bT=document.getElementById("fs3BtnTable"),
      bG=document.getElementById("fs3BtnGraph"),title=document.getElementById("fs3DockTitle");
  if(dock)dock.classList.toggle("open",!!panel3);
  if(main)main.classList.toggle("dock-open",!!panel3);
  if(scrim)scrim.classList.toggle("open",!!panel3);
  if(bT){bT.classList.toggle("on",panel3==="table");bT.setAttribute("aria-pressed",panel3==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel3==="graph");bG.setAttribute("aria-pressed",panel3==="graph"?"true":"false");}
  if(title)title.textContent=panel3==="table"?TT("جدول القراءات","Readings table"):panel3==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function metalName(c){var v=c.perMetal.filter(function(x){return x.current;})[0];return v?((typeof LANG!=="undefined"&&LANG==="en")?v.en:v.ar):"";}
function xMetalName(c){var v=c.perMetal.filter(function(x){return x.key===c.xMat;})[0];return v?((typeof LANG!=="undefined"&&LANG==="en")?v.en:v.ar):"";}
function refreshRail3(){
  var s=curSession3;if(!s||!s.bench||!s.bench.mat)return;
  try{
    var c=calcOf3(s);if(!c)return;
    var mn=metalName(c),xn=xMetalName(c);
    var prog=document.getElementById("fs3Prog");
    if(prog)prog.textContent=TT("طاقات مختلفة ","different energies ")+NUM(c.distinct)+"/"+NUM(5)
      +(c.ok?TT(" · اكتملت البوابات"," · gates complete"):"");
    var railSig3=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.mat+"|"+(c.xMat||"")
      +"|"+(c.powerOn?1:0)+"|"+(c.heating?1:0)+"|"+(c.heated?1:0)+"|"+c.tSec
      +"|"+c.n+"|"+c.distinct+"|"+c.total+"|"+(c.ok?1:0)
      +"|"+c.perMetal.map(function(x){return x.n+"/"+x.distinct+(x.gateOk?"g":"");}).join(",");
    var gates=document.getElementById("fs3Gates");
    var list=document.getElementById("fs3Lines");
    var stand=document.getElementById("fs3Stand");
    var railStale3=railSig3!==railSigCache3||gates!==railGatesEl3||list!==railListEl3;
    var miss=[];
    if(c.distinct<5)miss.push(TT("طاقات مختلفة 5 لمعدن واحد (عندك ","5 different energies for one metal (you have ")+NUM(c.distinct)+TT(" لمعدن "," for ")+mn+")");
    if(gates&&railStale3){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :c.ok?[TT("اكتملت بوابات معدن ","The gates are complete for ")+xn+TT(": افتح لوحة الرسم والاستخراج واقرأ الحرارة النوعية c من ميل خط ارتفاع الحرارة ضد الطاقة واضغط زر الإنهاء فيها"," : open the graph and extraction panel, read the specific heat c from the slope of your temperature rise against energy line, and press the finish button in it"),true]
        :!c.powerOn?[TT("مصدر الطاقة مطفأ ولمبته مطفأة، وقرص الزمن ووسادة السخان لا يعملان والتسجيل متوقف: المس مفتاحه المتأرجح المرسوم على واجهته لتشغيله","The power supply is off and its lamp is dark, the time knob and the heater pad do not work, and recording is paused: tap its drawn rocker switch on its front to switch it on"),false]
        :c.heating?[TT("السخان يعمل لعينة ","The heater is running for the ")+mn+TT(" وعمود الترمومتر يصعد: انتظر حتى يستقر عند الحرارة النهائية ثم اقرأها على الشريط المكبر"," sample and the thermometer column is climbing: wait until it settles at the final temperature, then read it on the magnified strip"),true]
        :c.heated?[TT("انتهى تسخين عينة ","Heating of the ")+mn+TT(" واستقر الترمومتر: اقرأ الكتلة عند إبرة الميزان والحرارة النهائية على الشريط المكبر ثم اضغط تسجيل الصف"," sample is done and the thermometer has settled: read the mass at the balance needle and the final temperature on the magnified strip, then press Record row"),true]
        :[TT("مصدر الطاقة يعمل وعينتك الحالية ","The power supply is on and your current sample is ")+mn+TT(": اقرأ كتلتها وحرارتها الابتدائية، واختر زمن تسخين بقرص الزمن، ثم المس وسادة التسخين"," : read its mass and initial temperature, choose a heating time with the time knob, then tap the heater pad"),true];
      var grows=[
        phaseGate,
        [TT("قدرة السخان ثابتة ومعلنة P = 24 W، وزمن التسخين من قرص الزمن المرسوم من 20 إلى 200 ثانية بخطوات 5 ثوانٍ، فالطاقة المسلمة Q تساوي 24 في الزمن الذي اخترته","The heater power is fixed and stated, P = 24 W, and the heating time comes from the drawn time knob, from 20 to 200 seconds in 5 second steps, so the energy delivered Q equals 24 times the time you chose"),true],
        [TT("العينات هي المعادن الأربعة في قائمة العينات، ولكل معدن عينة واحدة ثابتة الكتلة وصفوفه المحفوظة، وإكمال معدن واحد يكفي لإنهاء التجربة، والحرارة النوعية لكل معدن مخفية حتى استخراجه","The samples are the four metals in the sample popover, every metal keeps its one sample of fixed mass and its own rows, completing one metal is enough to finish the experiment, and the specific heat of each metal stays hidden until its extraction"),true],
        [c.distinct>=5?TT("طاقات معدن ","Different energies for ")+mn+TT(" المختلفة المسجلة: "," recorded: ")+NUM(c.distinct)+TT("، وهي خمس على الأقل كما تطلب البوابة",", at least five as the gate asks")
          :TT("طاقات معدن ","Different energies for ")+mn+TT(" المختلفة المسجلة: "," recorded: ")+NUM(c.distinct)+TT(" من 5. الناقص الآن: "," of 5. Still missing: ")+miss.join(" · "),c.distinct>=5],
        [TT("بوابة الارتفاع معلنة: لا يُسجَّل صف بارتفاع حرارة أقل من 15 درجة، فأي تشغيل أقصر من ذلك مرفوض ولا يدخل جدولك، وصفوفك المسجلة كلها فوق البوابة. اختر أزمنة طويلة بما يكفي وغيّر الزمن من تشغيل لآخر","The rise gate is stated: no row is recorded with a temperature rise below 15 degrees, so any shorter run is refused and never enters your table, and every recorded row of yours is above the gate. Choose long enough times and change the time from run to run"),true],
        [c.ok?TT("استخراجك من صفوفك: الحرارة النوعية c لمعدن ","Your extraction from your rows: the specific heat c of ")+xn+TT(" هي "," is ")+c.c.toFixed(0)+TT(" J/(kg·K) من ميل خط ارتفاع الحرارة ضد الطاقة، وقارنها بالمقبولة في لوحة الرسم والاستخراج"," J/(kg·K) from the slope of your temperature rise against energy line, compared with the accepted value in the graph and extraction panel")
          :TT("الحرارة النوعية c تظهر في لوحة الرسم والاستخراج بعد اكتمال بوابات معدن واحد. الناقص الآن: ","The specific heat c appears in the graph and extraction panel once the gates of one metal are complete. Still missing: ")+miss.join(" · "),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى تكتمل بوابات معدن واحد","Finishing is locked until the gates of one metal are complete"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs3-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale3){
      var html="";
      c.perMetal.forEach(function(x){
        html+='<button type="button" class="fs3-srow" data-metal3="'+x.key+'"><span class="grow">'
          +((typeof LANG!=="undefined"&&LANG==="en")?x.en:x.ar)
          +(x.current?TT(" · العينة الحالية"," · current sample"):"")
          +'</span><span class="fs3-lstat">'+TT("صفوف ","rows ")+NUM(x.n)+TT(" · طاقات "," · energies ")+NUM(x.distinct)+"/"+NUM(5)+(x.gateOk?TT(" · اكتملت ✓"," · complete ✓"):"")+"</span></button>";
      });
      html+='<p class="fs3-lnote">'+TT("المس معدنًا هنا أو خليته على صينية العينات في المشهد لتبديل العينة: كتلة عينة كل معدن وصفوفه محفوظة كما تركتها، وإكمال معدن واحد يكفي. الحرارة النوعية لكل معدن مخفية حتى استخراجه.","Tap a metal here or its cell on the sample tray in the scene to change the sample: the sample mass and rows of every metal are kept exactly as you left them, and completing one metal is enough. The specific heat of each metal stays hidden until its extraction.")+"</p>";
      list.innerHTML=html;
      list.querySelectorAll("[data-metal3]").forEach(function(btn){
        btn.onclick=function(){switchMetal3(btn.getAttribute("data-metal3"));};
      });
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :c.ok?TT("اكتملت البوابات والإنهاء من لوحة الاستخراج","the gates complete, finishing from the extraction panel")
        :!c.powerOn?TT("تشغيل مصدر الطاقة","switching the power supply on")
        :c.heating?TT("التسخين جارٍ والترمومتر يصعد","heating running, the thermometer climbing")
        :c.heated?TT("قراءة الحرارة النهائية وتسجيل الصف","reading the final temperature and recording the row")
        :TT("اختيار زمن التسخين وتشغيل السخان","choosing the heating time and running the heater");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("العينة الحالية: ","Current sample: ")+"<b>"+mn+"</b>"
        +TT(" · مصدر الطاقة: "," · Power supply: ")+"<b>"+(c.powerOn?TT("يعمل","on"):TT("مطفأ","off"))+"</b><br>"
        +'<b dir="ltr">P = 24 W · t = '+c.tSec+' s · Q = '+(24*c.tSec)+' J</b><br>'
        +TT("كتلة العينة على الميزان: ","Sample mass on the balance: ")+"<b>"+NUM(c.massG)+" g</b>"
        +TT(" · حرارة الترمومتر الواقفة: "," · Standing thermometer temperature: ")+"<b>"+NUM(Math.round(c.dispT))+" °C</b>"
        +(c.T1held!=null?("<br>"+TT("الحرارة الابتدائية المحفوظة على شاشة المصدر: ","Initial temperature held on the supply screen: ")+"<b>"+NUM(c.T1held)+" °C</b>"):"")
        +"<br>"+TT("صفوف هذا المعدن: ","Rows of this metal: ")+"<b>"+NUM(c.n)+"</b>"
        +TT(" · طاقاته المختلفة: "," · Its different energies: ")+"<b>"+NUM(c.distinct)+"</b> / <b>"+NUM(5)+"</b>"
        +(c.ok?("<br>"+TT("الحرارة النوعية c: ","Specific heat c: ")+'<b dir="ltr">'+c.c.toFixed(0)+" J/(kg·K)</b>"):"")
        +"</p>";
    }
    if(railStale3){railSigCache3=railSig3;railGatesEl3=gates;railListEl3=list;}
    var badge=document.getElementById("fs3TblCount");
    if(badge)badge.textContent=NUM(c.total);
  }catch(e){}
}
function switchMetal3(key){
  var s=curSession3;if(!s||!s.bench||s.bench.mat===key)return;
  var svg=document.querySelector("#expStage #cal2Svg");if(!svg)return;
  var keys=["aluminium","copper","iron","brass"],i=keys.indexOf(key);if(i<0)return;
  var r=svg.getBoundingClientRect();if(!r.width)return;
  var sc=Math.min(r.width/800,r.height/470);
  var ox=(r.width-800*sc)/2,oy=(r.height-470*sc)/2;
  var cx=16+i*(88+8)+44,cy=10+28;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,
    clientX:r.left+ox+cx*sc,clientY:r.top+oy+cy*sc,pointerId:977,button:0}));}catch(e){}
}
function openOrbi3(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs3(session){
  curSession3=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs3-shell")){refreshRail3();return;}
  panel3=null;
  document.body.classList.add("fs3");
  stage.classList.add("fs3-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs3-shell";
  var top=document.createElement("div");top.className="fs3-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs3-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs3-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs3-prog";prog.id="fs3Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs3-main";main.id="fs3Main";
  var railS=document.createElement("aside");railS.className="fs3-rail fs3-rail-stage";
  var card1=document.createElement("div");card1.className="fs3-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs3Gates";gates.className="fs3-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs3-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات المعادن الأربعة","The four metal samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs3Lines";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs3-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs3Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs3-centre";
  centre.appendChild(els.scene);
  if(els.read)centre.appendChild(els.read);
  var btnRow=els.rec?els.rec.parentElement:null;
  if(btnRow&&btnRow!==stage){btnRow.classList.add("fs3-btnrow");centre.appendChild(btnRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs3-rail fs3-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs3-tool";bT.id="fs3BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs3-badge";badge.id="fs3TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel3=panel3==="table"?null:"table";applyPanel3();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs3-tool";bG.id="fs3BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel3=panel3==="graph"?null:"graph";applyPanel3();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs3-orbi";orbi.id="fs3OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs3-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi3;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs3-dock";dock.id="fs3Dock";
  var dhead=document.createElement("div");dhead.className="fs3-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs3DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs3-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel3=null;applyPanel3();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs3-dock-body";dbody.id="fs3DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>58){panel3=null;applyPanel3();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs3-scrim";scrim.id="fs3Scrim";
  scrim.onclick=function(){panel3=null;applyPanel3();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel3();
  refreshRail3();
  if(railObs3){try{railObs3.disconnect();}catch(e){}railObs3=null;}
  if(window.MutationObserver){
    railObs3=new MutationObserver(function(){
      if(railRaf3)return;railRaf3=true;
      requestAnimationFrame(function(){railRaf3=false;refreshRail3();});
    });
    if(els.state)railObs3.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs3.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs3.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs3.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown3(){
  document.body.classList.remove("fs3");
  panel3=null;curSession3=null;railSigCache3=null;railGatesEl3=null;railListEl3=null;
  if(railObs3){try{railObs3.disconnect();}catch(e){}railObs3=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel3){panel3=null;applyPanel3();}
});
if(window.MutationObserver){
  var shellObs3=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs3"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#cal2Scene")&&!st.querySelector(".fs3-shell")&&curSession3)applyFs3(curSession3);
    }catch(e){}
  });
  var stageRootFs3=document.getElementById("expStage");
  if(stageRootFs3)shellObs3.observe(stageRootFs3,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs3=applyWorkspace;
    applyWorkspace=function(session){
      if(is3Session(session)){try{applyFs3(session);return;}catch(e){}}
      return prevWs3.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep3=showExpStep;
    showExpStep=function(step){var r=prevStep3.apply(this,arguments);try{if(step!=="lab")teardown3();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr3=showScreen;
    showScreen=function(id){var r=prevScr3.apply(this,arguments);try{if(id!=="scr-exp")teardown3();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns3=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns3.apply(this,arguments);try{teardown3();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs3=openExp;
    openExp=function(n){var r=prevOpenFs3.apply(this,arguments);try{if(+n!==3)teardown3();}catch(e){}return r;};
  }
}catch(e){}
})();
