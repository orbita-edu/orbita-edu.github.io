
"use strict";
/* =====================================================================
   Exp 79 ONLY (Lab System V2, thirty-fourth conversion and the
   fourteenth and final of the electricity specialty): the
   fullscreen workspace, mirroring the shipped shells of
   Experiments 11, 12, 16, 17, 18, 19, 26, 27, 50, 61, 76, 77
   and 78. Additive and confined to experiment 79: it wraps the
   desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/unknowns
   rail, the bench's scene centred as large as the viewport
   allows with the bench's own zero adjustment buttons above it
   and the record button and the hint under it, a tools rail
   (table and graph/extraction panel buttons, instructions, a
   compact Orbi entry), and the bench's own data blocks re-homed
   as a panel: a dock beside the bench on desktop, a bottom
   sheet on mobile, holding the bench's readings table pane and
   its graph and extraction pane in their shipped order, the
   table and graph buttons opening the same dock on their own
   pane. The bench engine (the exp79 module: RANGES multiplier ranges, the series ohmmeter model,
   the record path, the extraction and scoring) is not touched:
   every node the builder creates is only re-parented, never
   rebuilt, and every reading still lands in the same rows,
   graph, extraction and score through the same paint path.
   The unknowns rail lists only what the bench itself states
   openly and what the learner's own work shows (the unknown
   number, whether it is fitted, and its recorded, counted and
   excluded run counts): the rail never displays an unknown's
   hidden true value, the knob error, the body resistance or
   the scale reading standing on the dial. Every other
   experiment keeps the existing workspace exactly as it is, and
   leaving the lab removes the body class that scopes every
   style above, with no residue.
   ===================================================================== */
(function(){
var panel79=null,curSession79=null,railObs79=null,railRaf79=false,railSigCache79=null,railGatesEl79=null,railListEl79=null;
function L79(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L79(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is79Session(s){return !!(s&&s.exp&&s.exp.n===79&&s.bench&&s.bench.runs);}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#avScene"),state:st.querySelector("#avState"),
    tbl:st.querySelector("#avPaneT"),data:st.querySelector("#avPaneG"),
    hint:st.querySelector("#avHint"),rec:st.querySelector("#avRec"),
    matrow:st.querySelector(".lab-matrow"),
    instr:st.querySelector("#labInstrBtn")};
}
function exOf79(b){
  try{
    if(window.ORB_LAB_79&&typeof window.ORB_LAB_79.extract==="function")return window.ORB_LAB_79.extract(b);
  }catch(e){}
  return {ok:false,counted:[],excluded:[],per:[],gates:{counted:0,distinct:0,need:4}};
}
function calcOf79(b){
  try{
    if(window.ORB_LAB_79&&typeof window.ORB_LAB_79.calc==="function")return window.ORB_LAB_79.calc(b);
  }catch(e){}
  return null;
}
function gateOf79(s){
  try{
    if(window.ORB_LAB_79&&typeof window.ORB_LAB_79.gateKey==="function")return window.ORB_LAB_79.gateKey(s);
  }catch(e){}
  return null;
}
function applyPanel79(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel79==="table"?"":"none";
  if(els.data)els.data.style.display=panel79==="graph"?"":"none";
  var dock=document.getElementById("fs79Dock"),main=document.getElementById("fs79Main"),
      scrim=document.getElementById("fs79Scrim"),bT=document.getElementById("fs79BtnTable"),
      bG=document.getElementById("fs79BtnGraph"),title=document.getElementById("fs79DockTitle");
  if(dock)dock.classList.toggle("open",!!panel79);
  if(main)main.classList.toggle("dock-open",!!panel79);
  if(scrim)scrim.classList.toggle("open",!!panel79);
  if(bT){bT.classList.toggle("on",panel79==="table");bT.setAttribute("aria-pressed",panel79==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel79==="graph");bG.setAttribute("aria-pressed",panel79==="graph"?"true":"false");}
  if(title)title.textContent=panel79==="table"?TT("جدول القراءات","Readings table"):panel79==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail79(){
  var s=curSession79;if(!s||!s.bench||!s.bench.runs)return;
  var b=s.bench;
  try{
    var c=calcOf79(b);if(!c)return;
    var prog=document.getElementById("fs79Prog");
    if(prog)prog.textContent=TT("قياسات محسوبة ","Counted runs ")+NUM(c.counted)+" / "+NUM(4)+TT(" · الكل "," · total ")+NUM(c.runs)+(c.ok?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig79=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.phase+"|"+(c.zeroOk?1:0)+"|"+c.unk+"|"+c.range
      +"|"+(c.touch?1:0)+"|"+(c.connected?1:0)
      +"|"+c.runs+"|"+c.counted+"|"+c.distinct+"|"+c.excluded+"|"+(c.ok?1:0)
      +"|"+c.per.map(function(x){return x.runs+":"+x.counted+":"+x.excluded;}).join(",");
    var gates=document.getElementById("fs79Gates");
    var list=document.getElementById("fs79Samples");
    var stand=document.getElementById("fs79Stand");
    var railStale79=railSig79!==railSigCache79||gates!==railGatesEl79||list!==railListEl79;
    if(gates&&railStale79){
      var phaseGate=
        c.phase==="zero"?(c.zeroSide==="on"
          ?[TT("الضبط الصفري: الطرفان مقصّران والمؤشر يقف على علامة صفر أوم: اضغط زر تأكيد الضبط الصفري فوق المشهد فيُعايَر الجهاز وينتقل إلى القياس","The zero adjustment: the leads are shorted and the needle stands on the zero ohm mark: press the confirm zero adjustment button above the scene and the instrument is calibrated and moves to measuring"),true]
          :[TT("الضبط الصفري: الطرفان مقصّران في مقبس القياس والمؤشر لا يقف على الصفر بعد لأن بطارية الجهاز ضعفت: اسحب مقبض الضبط الصفري دائريًا أو المس نصفه لخطوات دقيقة حتى يقف المؤشر على صفر أوم ثم أكّد، فلا قياس يُحسب قبل التأكيد","The zero adjustment: the leads are shorted in the test socket and the needle does not stand on zero yet because the battery of the instrument has weakened: drag the zero adjustment knob in a circle, or tap its half for fine steps, until the needle stands on zero ohm, then confirm, for no run counts before the confirmation"),false])
        :c.connected?[TT("المجهولة ","Unknown ")+NUM(c.unk+1)+TT(" موصّلة على مدى "," is connected on the ")+"×"+c.range+TT(" range"," range")+(c.touch?TT(" وأصابعك تلمس طرفيها معًا فمقاومة جسمك على التوازي معها الآن"," and your fingers touch both its ends together, so your body resistance is in parallel with it now"):"")+TT(": اقرأ موضع المؤشر على تدريج الأوم ثم اضغط زر التسجيل فيُلتقط كما يعرض بالضبط وتُحسب المقاومة بضربه في مضاعف المدى"," : read the position of the needle on the ohm scale, then press the record button and it is captured exactly as displayed and the resistance is computed by multiplying it by the range multiplier"),true]
        :c.ok?[TT("الاستخراج مكتمل من قياساتك المحسوبة: افتح لوحة الرسم والاستخراج واقرأ متوسط نسبة خطئك ودقتك المتوسطة ثم اضغط زر الإنهاء فيها","The extraction is complete from your counted runs: open the graph and extraction panel, read your mean percentage error and mean accuracy, then press the finish button in it"),true]
        :[TT("المجهولة المركبة ","The fitted unknown is ")+NUM(c.unk+1)+TT(" والمدى "," and the range is ")+"×"+c.range+TT(" ومقاومته الداخلية على هذا المدى "," and its internal resistance on this range is ")+NUM(c.ri)+" Ω"+TT(": المس المقاومة في مقبس القياس لتوصيلها، واختر مدى يضع المؤشر قرب منتصف المقياس لا في طرفه المضغوط ولا ملتصقًا بالصفر"," : tap the resistor in the test socket to connect it, choosing a range that puts the needle near the centre of the scale, neither in its compressed end nor pressed against zero"),false];
      var causeParts=[];
      if(c.causeZero)causeParts.push(TT("ضبط صفري غير مؤكد ","zero adjustment unconfirmed ")+NUM(c.causeZero));
      if(c.causeRange)causeParts.push(TT("مؤشر خارج نافذة الانحراف الصادقة ","needle outside the honest deflection window ")+NUM(c.causeRange));
      if(c.causeTouch)causeParts.push(TT("لمس الطرفين معًا على مقاومة كبيرة ","both terminals touched on a large resistance ")+NUM(c.causeTouch));
      var grows=[
        phaseGate,
        [c.zeroOk?TT("الضبط الصفري مؤكد والمؤشر يقف على صفر أوم عند تقصير الطرفين: المقاومة الداخلية معايرة وقياساتك بمدى مناسب تُحسب","The zero adjustment is confirmed and the needle stands on zero ohm when the leads are shorted: the internal resistance is calibrated and your runs at a suitable range count")
          :TT("الضبط الصفري غير مؤكد بعد: أي قياس تسجّله الآن منزاح إزاحة منهجية ويُستبعد من الاستخراج حتى ترجع إلى خطوة الضبط وتؤكده والمؤشر على الصفر","The zero adjustment is not confirmed yet: any run you record now is shifted by a systematic shift and is excluded from the extraction until you return to the adjustment step and confirm it with the needle on zero"),c.zeroOk],
        [(c.counted>=4&&c.distinct>=4)?TT("قياسات محسوبة في جدولك: ","Counted runs in your table: ")+NUM(c.counted)+TT(" لمجهولات مختلفة "," for distinct unknowns ")+NUM(c.distinct)+TT(" (بلغت الأربعة المطلوبة لفتح الاستخراج)"," (the required four are reached, opening the extraction)")
          :TT("قياسات محسوبة في جدولك: ","Counted runs in your table: ")+NUM(c.counted)+TT(" لمجهولات مختلفة "," for distinct unknowns ")+NUM(c.distinct)+TT(" من 4 على الأقل لفتح الاستخراج"," of at least 4 to open the extraction"),c.counted>=4&&c.distinct>=4],
        [c.excluded===0?TT("لا قياس مستبعدًا في جدولك حتى الآن: كل قياس مسجل محسوب في الاستخراج","No excluded run in your table so far: every recorded run counts in the extraction")
          :TT("قياسات مستبعدة في جدولك: ","Excluded runs in your table: ")+NUM(c.excluded)+TT("، أسبابها المعلنة: "," , their stated causes: ")+causeParts.join(TT("، "," , "))+TT(". العلاج بحسب السبب: تأكيد الضبط الصفري، أو تغيير المدى خطوة نحو المنتصف، أو إطفاء لوحة لمس الطرفين، ثم إعادة القياس",". The remedy follows the cause: confirm the zero adjustment, or change the range one step toward the centre, or switch off the touch both ends pad, then repeat the run"),c.excluded===0],
        [c.ok?TT("متوسط نسبة خطأ قياساتك المحسوبة ضد القيم الحقيقية: ","The mean percentage error of your counted runs against the true values: ")+(c.meanErr!=null?c.meanErr.toFixed(2):"")+"%"+TT(" ودقتك المتوسطة: "," and your mean accuracy: ")+(c.acc!=null?c.acc.toFixed(2):"")+"%"
          :TT("متوسط نسبة الخطأ والدقة المتوسطة يظهران في لوحة الرسم والاستخراج بعد اكتمال 4 قياسات محسوبة لأربع مجهولات مختلفة، وتُكشف القيم الحقيقية هناك فقط","The mean percentage error and the mean accuracy appear in the graph and extraction panel once 4 counted runs for four different unknowns are complete, and the true values are revealed there only"),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى يكتمل الاستخراج بأربع قياسات محسوبة لمجهولات مختلفة","Finishing is locked until the extraction is complete with four counted runs for different unknowns"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs79-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale79){
      var html="";
      c.per.forEach(function(x){
        var st=x.counted?TT("محسوبة ✓","counted ✓"):x.runs?TT("لا قياس محسوبًا بعد","no counted run yet"):TT("لم تُقَس بعد","not measured yet");
        html+='<div class="fs79-lrow"><span class="grow">'+TT("المجهولة ","Unknown ")+NUM(x.k+1)+(x.k===c.unk?TT(" · المركبة الآن"," · fitted now"):"")
          +TT(" · قياساتها "," · its runs ")+NUM(x.runs)+(x.excluded?TT(" · مستبعد "," · excluded ")+NUM(x.excluded):"")
          +'</span><span class="fs79-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs79-lnote">'+TT("المس مجهولة في صينية المشهد لتركيبها، وقياسات كل المجهولات محفوظة في جدولك عند التبديل، والمطلوب أربع مجهولات مختلفة بقياسات محسوبة. اختر لكل مجهولة مدى يضع مؤشرها قرب منتصف المقياس.","Touch an unknown on the scene tray to fit it; the runs of all the unknowns are kept in your table when you switch, and four different unknowns with counted runs are required. Choose for each unknown a range that puts its needle near the centre of the scale.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=c.phase==="zero"?TT("الضبط الصفري والطرفان مقصّران","the zero adjustment, with the leads shorted")
        :c.connected?TT("المجهولة موصّلة وتسجيل قراءة المؤشر","the unknown connected, recording the needle reading")
        :c.ok?TT("الاستخراج مكتمل والإنهاء من لوحته","the extraction complete, finishing from its panel")
        :TT("اختيار المجهولة والمدى وتوصيلها","choosing the unknown and the range and connecting it");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("المجهولة المركبة: ","Fitted unknown: ")+"<b>"+NUM(c.unk+1)+"</b>"
        +TT(" · المدى "," · range ")+"<b dir=\"ltr\">×"+c.range+"</b>"
        +TT(" · المقاومة الداخلية على هذا المدى "," · internal resistance on this range ")+"<b dir=\"ltr\">"+NUM(c.ri)+" Ω</b><br>"
        +TT("الضبط الصفري: ","Zero adjustment: ")+"<b>"+(c.zeroOk?TT("مؤكد","confirmed"):TT("غير مؤكد","unconfirmed"))+"</b>"
        +TT(" · لمس الطرفين: "," · touching both ends: ")+"<b>"+(c.touch?TT("شغّال","on"):TT("مطفأ","off"))+"</b><br>"
        +TT("قياسات مسجلة: ","Recorded runs: ")+"<b>"+NUM(c.runs)+"</b>"+TT(" · محسوبة "," · counted ")+"<b>"+NUM(c.counted)+"</b>"+TT(" · مجهولات مختلفة "," · distinct unknowns ")+"<b>"+NUM(c.distinct)+"</b>"+TT(" · مستبعدة "," · excluded ")+"<b>"+NUM(c.excluded)+"</b>"
        +(c.ok?("<br>"+TT("متوسط نسبة خطئك: ","Your mean percentage error: ")+"<b dir=\"ltr\">"+(c.meanErr!=null?c.meanErr.toFixed(2):"")+"%</b>"+TT(" · دقتك المتوسطة "," · your mean accuracy ")+"<b dir=\"ltr\">"+(c.acc!=null?c.acc.toFixed(2):"")+"%</b>"):"")
        +"</p>";
    }
    if(railStale79){railSigCache79=railSig79;railGatesEl79=gates;railListEl79=list;}
    var badge=document.getElementById("fs79TblCount");
    if(badge)badge.textContent=NUM(c.runs);
  }catch(e){}
}
function openOrbi79(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs79(session){
  curSession79=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs79-shell")){refreshRail79();return;}
  panel79=null;
  document.body.classList.add("fs79");
  stage.classList.add("fs79-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs79-shell";
  var top=document.createElement("div");top.className="fs79-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs79-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs79-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs79-prog";prog.id="fs79Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs79-main";main.id="fs79Main";
  var railS=document.createElement("aside");railS.className="fs79-rail fs79-rail-stage";
  var card1=document.createElement("div");card1.className="fs79-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs79Gates";gates.className="fs79-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs79-card";
  var h2=document.createElement("h3");h2.textContent=TT("المجهولات الخمس","The five unknowns");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs79Samples";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs79-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs79Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs79-centre";
  if(els.matrow)centre.appendChild(els.matrow);
  centre.appendChild(els.scene);
  if(els.rec)centre.appendChild(els.rec);
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs79-rail fs79-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs79-tool";bT.id="fs79BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs79-badge";badge.id="fs79TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel79=panel79==="table"?null:"table";applyPanel79();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs79-tool";bG.id="fs79BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel79=panel79==="graph"?null:"graph";applyPanel79();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs79-orbi";orbi.id="fs79OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs79-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi79;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs79-dock";dock.id="fs79Dock";
  var dhead=document.createElement("div");dhead.className="fs79-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs79DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs79-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel79=null;applyPanel79();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs79-dock-body";dbody.id="fs79DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel79=null;applyPanel79();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs79-scrim";scrim.id="fs79Scrim";
  scrim.onclick=function(){panel79=null;applyPanel79();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel79();
  refreshRail79();
  if(railObs79){try{railObs79.disconnect();}catch(e){}railObs79=null;}
  if(window.MutationObserver){
    railObs79=new MutationObserver(function(){
      if(railRaf79)return;railRaf79=true;
      requestAnimationFrame(function(){railRaf79=false;refreshRail79();});
    });
    if(els.state)railObs79.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs79.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs79.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs79.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown79(){
  document.body.classList.remove("fs79");
  panel79=null;curSession79=null;railSigCache79=null;railGatesEl79=null;railListEl79=null;
  if(railObs79){try{railObs79.disconnect();}catch(e){}railObs79=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel79){panel79=null;applyPanel79();}
});
if(window.MutationObserver){
  var shellObs79=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs79"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#avScene")&&!st.querySelector(".fs79-shell")&&curSession79)applyFs79(curSession79);
    }catch(e){}
  });
  var stageRootFs79=document.getElementById("expStage");
  if(stageRootFs79)shellObs79.observe(stageRootFs79,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs79=applyWorkspace;
    applyWorkspace=function(session){
      if(is79Session(session)){try{applyFs79(session);return;}catch(e){}}
      return prevWs79.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep79=showExpStep;
    showExpStep=function(step){var r=prevStep79.apply(this,arguments);try{if(step!=="lab")teardown79();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr79=showScreen;
    showScreen=function(id){var r=prevScr79.apply(this,arguments);try{if(id!=="scr-exp")teardown79();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns79=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns79.apply(this,arguments);try{teardown79();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs79=openExp;
    openExp=function(n){var r=prevOpenFs79.apply(this,arguments);try{if(+n!==79)teardown79();}catch(e){}return r;};
  }
}catch(e){}
})();
