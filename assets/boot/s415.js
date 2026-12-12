
"use strict";
/* =====================================================================
   Exp 2 ONLY (Lab System V2, forty-seventh conversion and the
   first of the heat specialty): the fullscreen workspace,
   mirroring the shipped shells of the converted benches.
   Additive and confined to experiment 2: it wraps the desktop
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
   engine (CL2, the cooling model, the record gates, the
   extraction and scoring) is not touched: every node the
   builder creates is only re-parented, never rebuilt, and every
   row still lands in the same records, graph, extraction and
   score through the same paint path. The rail lists the three
   vessel samples, showing only what the bench itself states
   openly and what the learner's own work shows (the vessel
   name, whether it is fitted now, and how many of its rows are
   kept); no cooling constant is ever shown before the
   extraction. A rail sample row switches the vessel through
   the bench's own shelf hit test, by a synthetic tap on the
   drawn shelf cell, so the switch is the bench's own. Every
   other experiment keeps the existing workspace exactly as it
   is, and leaving the lab removes the body class that scopes
   every style above, with no residue.
   ===================================================================== */
(function(){
var panel2=null,curSession2=null,railObs2=null,railRaf2=false,railSigCache2=null,railGatesEl2=null,railListEl2=null;
function L2(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L2(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is2Session(s){return !!(s&&s.exp&&s.exp.n===2&&s.bench&&s.bench.rowsBy);}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#cl2Scene"),state:st.querySelector("#cl2State"),
    read:st.querySelector("#cl2Read"),rec:st.querySelector("#cl2Rec"),
    tbl:st.querySelector("#cl2TblPanel"),data:st.querySelector("#cl2Data"),
    hint:st.querySelector("#cl2Hint"),
    instr:st.querySelector("#labInstrBtn")};
}
function calcOf2(b){
  try{
    if(window.ORB_LAB_2&&typeof window.ORB_LAB_2.calc==="function")return window.ORB_LAB_2.calc(b);
  }catch(e){}
  return null;
}
function applyPanel2(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel2==="table"?"":"none";
  if(els.data)els.data.style.display=panel2==="graph"?"":"none";
  var dock=document.getElementById("fs2Dock"),main=document.getElementById("fs2Main"),
      scrim=document.getElementById("fs2Scrim"),bT=document.getElementById("fs2BtnTable"),
      bG=document.getElementById("fs2BtnGraph"),title=document.getElementById("fs2DockTitle");
  if(dock)dock.classList.toggle("open",!!panel2);
  if(main)main.classList.toggle("dock-open",!!panel2);
  if(scrim)scrim.classList.toggle("open",!!panel2);
  if(bT){bT.classList.toggle("on",panel2==="table");bT.setAttribute("aria-pressed",panel2==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel2==="graph");bG.setAttribute("aria-pressed",panel2==="graph"?"true":"false");}
  if(title)title.textContent=panel2==="table"?TT("جدول القراءات","Readings table"):panel2==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function vesselName(c){var v=c.perVessel.filter(function(x){return x.current;})[0];return v?((typeof LANG!=="undefined"&&LANG==="en")?v.en:v.ar):"";}
function refreshRail2(){
  var s=curSession2;if(!s||!s.bench||!s.bench.rowsBy)return;
  var b=s.bench;
  try{
    var c=calcOf2(b);if(!c)return;
    var g=c.gate,vn=vesselName(c);
    var prog=document.getElementById("fs2Prog");
    if(prog)prog.textContent=TT("صفوف ","rows ")+NUM(c.n)+"/"+NUM(6)
      +(c.ok?TT(" · اكتملت البوابات"," · gates complete"):"");
    var railSig2=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.vessel
      +"|"+(c.immersed?1:0)+"|"+(c.running?1:0)+"|"+c.n+"|"+Math.round(g.range)
      +"|"+(g.firstOk?1:0)+"|"+Math.round(g.minDiff)+"|"+(c.ok?1:0)
      +"|"+c.perVessel.map(function(x){return x.n+(x.gateOk?"g":"");}).join(",");
    var gates=document.getElementById("fs2Gates");
    var list=document.getElementById("fs2Lines");
    var stand=document.getElementById("fs2Stand");
    var railStale2=railSig2!==railSigCache2||gates!==railGatesEl2||list!==railListEl2;
    var miss=[];
    if(g.n<6)miss.push(TT("صفوف لا تقل عن 6 (عندك ","at least 6 rows (you have ")+NUM(g.n)+")");
    if(g.n&&!g.firstOk)miss.push(TT("صف أول خلال 4 درجات من T0","a first row within 4 degrees of T0"));
    if(g.range<40)miss.push(TT("مدى حرارة لا يقل عن 40 درجة (عندك ","a temperature range of at least 40 degrees (yours is ")+NUM(Math.round(g.range))+")");
    if(g.n&&g.minDiff<12)miss.push(TT("حذف أي صف أقرب إلى الوسط من 12 درجة","deleting any row closer than 12 degrees to ambient"));
    if(gates&&railStale2){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :c.ok?[TT("اكتملت بوابات وعاء ","The gates are complete for the ")+vn+TT(": افتح لوحة الرسم والاستخراج واقرأ ثابت التبريد k من ميل خط اللوغاريتم واضغط زر الإنهاء فيها"," vessel: open the graph and extraction panel, read the cooling constant k from the slope of your logarithm line, and press the finish button in it"),true]
        :!c.immersed?[TT("الترمومتر في حامله خارج السائل ويقرأ حرارة الوسط، والتسجيل مرفوض ما دام خارجًا: المس الترمومتر نفسه لإنزاله في السائل عبر الغطاء","The thermometer stands out of the liquid in its stand reading the ambient temperature, and recording is refused while it is out: tap the thermometer itself to lower it into the liquid through the lid"),false]
        :[TT("الترمومتر مغمور في وعاء ","The thermometer is immersed in the ")+vn+TT(" وساعة الإيقاف "," vessel and the stopwatch is ")+(c.running?TT("تعمل وزمن التجربة يمر","running and experiment time is passing"):TT("واقفة والتبريد واقف معها","held and the cooling is held with it"))+TT(": سجّل صفوفًا متباعدة على مدى واسع من الحرارة"," : record well separated rows over a wide temperature range"),true];
      var grows=[
        phaseGate,
        [TT("حرارة الوسط المعلنة Ta = ","The stated ambient temperature is Ta = ")+c.Tamb+TT(" °م والحرارة الابتدائية المعلنة T0 = "," °C and the stated initial temperature is T0 = ")+c.T0+TT(" °م، ومقياس الزمن معلن ×٨: كل ثانية حقيقية تساوي 8 ثوانٍ من زمن التجربة الذي تعرضه ساعة الإيقاف المرسومة وتحكم به التبريد"," °C, and the time scale is stated x8: one real second equals 8 experiment seconds, which the drawn stopwatch displays and which govern the cooling"),true],
        [TT("العينات هي الأوعية الثلاثة في قائمة العينات، ولكل وعاء صفوفه وساعته واستخراجه المحفوظة، وإكمال وعاء واحد يكفي لإنهاء التجربة، وثابت تبريد كل وعاء مخفي حتى استخراجه","The samples are the three vessels in the sample popover, every vessel keeps its own rows, clock and extraction, completing one vessel is enough to finish the experiment, and the cooling constant of each vessel stays hidden until its extraction"),true],
        [g.n>=6?TT("صفوف وعاء ","Rows of the ")+vn+TT(" المسجلة: "," vessel recorded: ")+NUM(g.n)+TT("، وهي ستة على الأقل كما تطلب البوابة",", at least six as the gate asks")
          :TT("صفوف وعاء ","Rows of the ")+vn+TT(" المسجلة: "," vessel recorded: ")+NUM(g.n)+TT(" من 6. الناقص الآن: "," of 6. Still missing: ")+miss.join(" · "),g.n>=6],
        [!g.n?TT("الصف الأول لم يُسجَّل بعد: سجّله مبكرًا خلال 4 درجات من T0 قبل أن يبرد السائل كثيرًا","The first row is not recorded yet: record it early, within 4 degrees of T0, before the liquid cools a long way")
          :g.firstOk?TT("الصف الأول قريب من البداية كما تطلب البوابة، خلال 4 درجات من T0","The first row is near the start as the gate asks, within 4 degrees of T0")
          :TT("الصف الأول متأخر، أبعد من 4 درجات عن T0، فهو مستبعد من فتح الاستخراج: ابدأ تشغيلًا جديدًا لهذا الوعاء وسجّل أول صف مبكرًا","The first row is late, more than 4 degrees from T0, so it is excluded from unlocking the extraction: start a new run for this vessel and record the first row early"),!!g.firstOk],
        [g.range>=40?TT("مدى حرارة صفوفك ","The temperature range of your rows is ")+NUM(Math.round(g.range))+TT(" درجة، وهو أربعون على الأقل كما تطلب البوابة"," degrees, at least forty as the gate asks")
          :TT("مدى حرارة صفوفك ","The temperature range of your rows is ")+NUM(Math.round(g.range))+TT(" درجة من 40. الناقص الآن: "," degrees of 40. Still missing: ")+miss.join(" · "),g.range>=40],
        [!g.n?TT("لا صف يقترب من حرارة الوسط بعد، وابقَ على مسافة 12 درجة منها على الأقل في كل صف","No row approaches the ambient temperature yet, and keep at least 12 degrees from it in every row")
          :g.minDiff>=12?TT("أقرب صفوفك إلى الوسط على بعد ","Your closest row to ambient is ")+NUM(Math.round(g.minDiff))+TT(" درجة منه، فلا صف مستبعد بسبب القرب"," degrees from it, so no row is excluded for closeness")
          :TT("عندك صف أقرب إلى الوسط من 12 درجة، وهو مستبعد من الخط: احذفه من لوحة الجدول، لأن تدريج الدرجة الواحدة يفسد اللوغاريتم في ذيل المنحنى","You have a row closer than 12 degrees to ambient, and it is excluded from the line: delete it from the Table panel, because the one degree graduation corrupts the logarithm in the tail of the curve"),!g.n||g.minDiff>=12],
        [c.ok?TT("استخراجك من صفوفك: ثابت التبريد k لوعاء ","Your extraction from your rows: the cooling constant k of the ")+vn+TT(" هو "," vessel is ")+c.k.toFixed(4)+TT(" لكل ثانية من ميل خط اللوغاريتم، وقارنه بالمقبولة في لوحة الرسم والاستخراج"," per second from the slope of your logarithm line, compared with the accepted value in the graph and extraction panel")
          :TT("ثابت التبريد k يظهر في لوحة الرسم والاستخراج بعد اكتمال البوابات. الناقص الآن: ","The cooling constant k appears in the graph and extraction panel once the gates are complete. Still missing: ")+miss.join(" · "),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى تكتمل بوابات وعاء واحد","Finishing is locked until the gates of one vessel are complete"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs2-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale2){
      var html="";
      c.perVessel.forEach(function(x){
        html+='<button type="button" class="fs2-srow" data-vessel2="'+x.key+'"><span class="grow">'
          +((typeof LANG!=="undefined"&&LANG==="en")?x.en:x.ar)
          +(x.current?TT(" · الوعاء الحالي"," · current vessel"):"")
          +'</span><span class="fs2-lstat">'+TT("صفوف ","rows ")+NUM(x.n)+(x.gateOk?TT(" · اكتملت ✓"," · complete ✓"):"")+"</span></button>";
      });
      html+='<p class="fs2-lnote">'+TT("المس وعاءً هنا أو خليته على رف العينات في المشهد لتبديل العينة: صفوف كل وعاء وساعته محفوظة كما تركتها، وإكمال وعاء واحد يكفي. ثابت تبريد كل وعاء مخفي حتى استخراجه.","Tap a vessel here or its cell on the sample shelf in the scene to change the sample: every vessel's rows and clock are kept exactly as you left them, and completing one vessel is enough. The cooling constant of each vessel stays hidden until its extraction.")+"</p>";
      list.innerHTML=html;
      list.querySelectorAll("[data-vessel2]").forEach(function(btn){
        btn.onclick=function(){switchVessel2(btn.getAttribute("data-vessel2"));};
      });
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :c.ok?TT("اكتملت البوابات والإنهاء من لوحة الاستخراج","the gates complete, finishing from the extraction panel")
        :!c.immersed?TT("إنزال الترمومتر في السائل","lowering the thermometer into the liquid")
        :TT("تبريد وتسجيل صفوف متباعدة","cooling and recording well separated rows");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("الوعاء الحالي: ","Current vessel: ")+"<b>"+vn+"</b>"
        +TT(" · الترمومتر: "," · Thermometer: ")+"<b>"+(c.immersed?TT("مغمور","immersed"):TT("في حامله","in its stand"))+"</b><br>"
        +'<b dir="ltr">Ta = '+c.Tamb+' °C · T0 = '+c.T0+' °C</b>'
        +TT(" · مقياس الزمن: "," · Time scale: ")+'<b dir="ltr">x8</b><br>'
        +TT("ساعة الإيقاف: ","Stopwatch: ")+"<b>"+(c.running?TT("تعمل","running"):TT("واقفة","held"))+"</b>"
        +TT(" · صفوف هذا الوعاء: "," · Rows of this vessel: ")+"<b>"+NUM(c.n)+"</b> / <b>"+NUM(6)+"</b><br>"
        +TT("مدى الحرارة: ","Temperature range: ")+"<b>"+NUM(Math.round(g.range))+" °C</b>"
        +(c.ok?("<br>"+TT("ثابت التبريد k: ","Cooling constant k: ")+'<b dir="ltr">'+c.k.toFixed(4)+" /s</b>"):"")
        +"</p>";
    }
    if(railStale2){railSigCache2=railSig2;railGatesEl2=gates;railListEl2=list;}
    var badge=document.getElementById("fs2TblCount");
    if(badge)badge.textContent=NUM(c.n);
  }catch(e){}
}
function switchVessel2(key){
  var s=curSession2;if(!s||!s.bench||s.bench.vessel===key)return;
  var svg=document.querySelector("#expStage #cl2Svg");if(!svg)return;
  var keys=["bare","insulated","double"],i=keys.indexOf(key);if(i<0)return;
  var r=svg.getBoundingClientRect();if(!r.width)return;
  var sc=Math.min(r.width/720,r.height/470);
  var ox=(r.width-720*sc)/2,oy=(r.height-470*sc)/2;
  var cx=16+i*(216+12)+108,cy=372+32;
  try{svg.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true,
    clientX:r.left+ox+cx*sc,clientY:r.top+oy+cy*sc,pointerId:977,button:0}));}catch(e){}
}
function openOrbi2(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs2(session){
  curSession2=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs2-shell")){refreshRail2();return;}
  panel2=null;
  document.body.classList.add("fs2");
  stage.classList.add("fs2-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs2-shell";
  var top=document.createElement("div");top.className="fs2-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs2-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs2-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs2-prog";prog.id="fs2Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs2-main";main.id="fs2Main";
  var railS=document.createElement("aside");railS.className="fs2-rail fs2-rail-stage";
  var card1=document.createElement("div");card1.className="fs2-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs2Gates";gates.className="fs2-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs2-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات الأوعية الثلاثة","The three vessel samples");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs2Lines";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs2-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs2Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs2-centre";
  centre.appendChild(els.scene);
  if(els.read)centre.appendChild(els.read);
  var btnRow=els.rec?els.rec.parentElement:null;
  if(btnRow&&btnRow!==stage){btnRow.classList.add("fs2-btnrow");centre.appendChild(btnRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs2-rail fs2-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs2-tool";bT.id="fs2BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs2-badge";badge.id="fs2TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel2=panel2==="table"?null:"table";applyPanel2();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs2-tool";bG.id="fs2BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel2=panel2==="graph"?null:"graph";applyPanel2();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs2-orbi";orbi.id="fs2OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs2-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi2;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs2-dock";dock.id="fs2Dock";
  var dhead=document.createElement("div");dhead.className="fs2-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs2DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs2-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel2=null;applyPanel2();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs2-dock-body";dbody.id="fs2DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>58){panel2=null;applyPanel2();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs2-scrim";scrim.id="fs2Scrim";
  scrim.onclick=function(){panel2=null;applyPanel2();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel2();
  refreshRail2();
  if(railObs2){try{railObs2.disconnect();}catch(e){}railObs2=null;}
  if(window.MutationObserver){
    railObs2=new MutationObserver(function(){
      if(railRaf2)return;railRaf2=true;
      requestAnimationFrame(function(){railRaf2=false;refreshRail2();});
    });
    if(els.state)railObs2.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs2.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs2.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs2.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown2(){
  document.body.classList.remove("fs2");
  panel2=null;curSession2=null;railSigCache2=null;railGatesEl2=null;railListEl2=null;
  if(railObs2){try{railObs2.disconnect();}catch(e){}railObs2=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel2){panel2=null;applyPanel2();}
});
if(window.MutationObserver){
  var shellObs2=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs2"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#cl2Scene")&&!st.querySelector(".fs2-shell")&&curSession2)applyFs2(curSession2);
    }catch(e){}
  });
  var stageRootFs2=document.getElementById("expStage");
  if(stageRootFs2)shellObs2.observe(stageRootFs2,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs2=applyWorkspace;
    applyWorkspace=function(session){
      if(is2Session(session)){try{applyFs2(session);return;}catch(e){}}
      return prevWs2.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep2=showExpStep;
    showExpStep=function(step){var r=prevStep2.apply(this,arguments);try{if(step!=="lab")teardown2();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr2=showScreen;
    showScreen=function(id){var r=prevScr2.apply(this,arguments);try{if(id!=="scr-exp")teardown2();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns2=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns2.apply(this,arguments);try{teardown2();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs2=openExp;
    openExp=function(n){var r=prevOpenFs2.apply(this,arguments);try{if(+n!==2)teardown2();}catch(e){}return r;};
  }
}catch(e){}
})();
