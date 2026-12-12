
"use strict";
/* =====================================================================
   Exp 37 ONLY (Lab System V2, thirty-eighth conversion and the
   fourth of the modern physics specialty): the fullscreen
   workspace, mirroring the shipped shells of the converted
   benches. Additive and confined to experiment 37: it wraps the
   desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/lines
   rail, the bench's scene centred as large as the viewport
   allows with the record button and the hint under it, a tools
   rail (table and graph/extraction panel buttons, instructions,
   a compact Orbi entry), and the bench's own data blocks
   re-homed as a panel: a dock beside the bench on desktop, a
   bottom sheet on mobile, holding the bench's readings table
   pane and its graph and extraction pane in their shipped
   order, the table and graph buttons opening the same dock on
   their own pane. The bench engine (LAB_BOHR, the stated
   grating model, the warm-up gate, the record path, the
   extraction and scoring) is not touched: every node the
   builder creates is only re-parented, never rebuilt, and every
   reading still lands in the same rows, graph, extraction and
   score through the same paint path. This bench has no measured
   sample by nature: one hydrogen tube and one stated grating
   per session, and the three Balmer lines are three measured
   quantities of that one tube, all three required together, so
   the rail lists the lines, showing only what the bench itself
   states openly and what the learner's own work shows (the line
   name and its transition, whether it is the target, and its
   recorded angle and wavelength): the rail never displays the
   accepted wavelengths or the accepted Rydberg constant. Every
   other experiment keeps the existing workspace exactly as it
   is, and leaving the lab removes the body class that scopes
   every style above, with no residue.
   ===================================================================== */
(function(){
var panel37=null,curSession37=null,railObs37=null,railRaf37=false,railSigCache37=null,railGatesEl37=null,railListEl37=null;
function L37(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L37(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is37Session(s){return !!(s&&s.exp&&s.exp.n===37&&s.bench&&s.bench.rec);}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#boScene"),state:st.querySelector("#boState"),
    tbl:st.querySelector("#boTblPanel"),data:st.querySelector("#boData"),
    hint:st.querySelector("#boHint"),rec:st.querySelector("#boRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function calcOf37(b){
  try{
    if(window.ORB_LAB_37&&typeof window.ORB_LAB_37.calc==="function")return window.ORB_LAB_37.calc(b);
  }catch(e){}
  return null;
}
function applyPanel37(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel37==="table"?"":"none";
  if(els.data)els.data.style.display=panel37==="graph"?"":"none";
  var dock=document.getElementById("fs37Dock"),main=document.getElementById("fs37Main"),
      scrim=document.getElementById("fs37Scrim"),bT=document.getElementById("fs37BtnTable"),
      bG=document.getElementById("fs37BtnGraph"),title=document.getElementById("fs37DockTitle");
  if(dock)dock.classList.toggle("open",!!panel37);
  if(main)main.classList.toggle("dock-open",!!panel37);
  if(scrim)scrim.classList.toggle("open",!!panel37);
  if(bT){bT.classList.toggle("on",panel37==="table");bT.setAttribute("aria-pressed",panel37==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel37==="graph");bG.setAttribute("aria-pressed",panel37==="graph"?"true":"false");}
  if(title)title.textContent=panel37==="table"?TT("جدول القراءات","Readings table"):panel37==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail37(){
  var s=curSession37;if(!s||!s.bench||!s.bench.rec)return;
  var b=s.bench;
  try{
    var c=calcOf37(b);if(!c)return;
    var prog=document.getElementById("fs37Prog");
    if(prog)prog.textContent=TT("خطوط مسجلة ","Recorded lines ")+NUM(c.done)+" / "+NUM(3)+(c.ok?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig37=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.N+"|"+(c.power?1:0)+"|"+(c.warm?1:0)
      +"|"+c.ang+"|"+c.target+"|"+c.done+"|"+(c.ok?1:0)
      +"|"+c.per.map(function(x){return x.rec==null?"-":x.rec;}).join(",");
    var gates=document.getElementById("fs37Gates");
    var list=document.getElementById("fs37Lines");
    var stand=document.getElementById("fs37Stand");
    var railStale37=railSig37!==railSigCache37||gates!==railGatesEl37||list!==railListEl37;
    var en=(typeof LANG!=="undefined"&&LANG==="en");
    var miss=c.per.filter(function(x){return x.rec==null;}).map(function(x){return en?x.en:x.ar;});
    if(gates&&railStale37){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :!c.power?[TT("مصدر الجهد العالي مطفأ والأنبوبة مظلمة ولا طيف: اضغط جسم المصدر في المشهد لتشغيله، وانتظر انتهاء الإحماء حتى تستقر الخطوط، فمن غير تفريغ مستقر لا خط يُحاذى ولا زاوية تُسجَّل","The high-voltage supply is off, the tube is dark and there is no spectrum: tap the body of the supply in the scene to switch it on, and wait out the warm-up until the lines settle, for with no stable discharge no line can be aligned and no angle recorded"),false]
        :c.warm?[TT("الأنبوبة في إحمائها والخطوط تومض ومركزها غير ثابت، والتسجيل مرفوض حتى تستقر: انتظر حتى تقرأ لوحة المصدر «جاهز» ثم حاذِ الخط الهدف على الشعيرة","The tube is warming up, the lines flicker and their centre is not steady, and recording is refused until they settle: wait until the supply panel reads ready, then align the target line on the crosshair"),false]
        :c.ok?[TT("استخراجك مكتمل من خطوطك الثلاثة: افتح لوحة الرسم والاستخراج واقرأ ثابت ريدبرغ من أرقامك واضغط زر الإنهاء فيها، أو أعد قياس أي خط بشريحته لتقوية نتيجتك","Your extraction is complete from your three lines: open the graph and extraction panel, read the Rydberg constant from your numbers, and press the finish button in it, or remeasure any line with its chip to strengthen your result"),true]
        :[TT("التفريغ مستقر والخط الهدف هو ","The discharge is stable and the target line is the ")+(en?c.targetEn:c.targetAr)+TT(" من الانتقال n = "," from the transition n = ")+c.targetN+TT(" إلى 2، وزاوية التلسكوب الواقفة "," to 2, and the standing telescope angle is ")+c.ang.toFixed(1)+"°"+TT(": اسحب ذراع التلسكوب حتى يجلس الخط على الشعيرة الكهرمانية في منظر التلسكوب، واضبط بوسادتي الفيرنير 0.1° في كل ضغطة، ثم اضغط زر التسجيل"," : drag the telescope arm until the line sits on the amber crosshair in the telescope view, refine with the vernier pads at 0.1 degree per tap, then press the record button"),true];
      var grows=[
        phaseGate,
        [(c.power&&!c.warm)?TT("مصدر الجهد العالي يعمل والتفريغ مستقر والخطوط ثابتة قابلة للقياس، والمحزز المعلن ","The high-voltage supply is on, the discharge is stable and the lines are steady and measurable, and the stated grating is ")+c.N+TT(" خطًا في المليمتر بتباعد "," lines per millimetre with a spacing of ")+(1000/c.N).toFixed(3)+" µm"
          :TT("لا قياس ولا تسجيل حتى يعمل المصدر ويستقر التفريغ بعد إحمائه، وزواياك المسجلة محفوظة كما هي","No measurement and no recording until the supply is on and the discharge has settled after its warm-up, and your recorded angles are kept as they are"),c.power&&!c.warm],
        [c.ok?TT("الخطوط المسجلة: ","Recorded lines: ")+NUM(c.done)+TT(" من 3، اكتملت الثلاثة ففتح الرسم والاستخراج"," of 3, all three complete, opening the graph and extraction")
          :TT("الخطوط المسجلة: ","Recorded lines: ")+NUM(c.done)+TT(" من 3، والناقص الآن: "," of 3, and still missing: ")+miss.join(TT(" · "," · "))+TT("، فاختر كل خط بشريحته وحاذِه على الشعيرة وسجّل زاويته"," , so choose each line with its chip, align it on the crosshair and record its angle"),c.ok],
        [TT("كل زاوية مسجلة تدخل الجدول والرسم والاستخراج: بوابات المنصة ترفض التسجيل والمصدر مطفأ أو الأنبوبة في إحمائها قبل أن يقع، فلا صفوف مستبعدة في جدولك، وإعادة تسجيل خط يحل صفّه الجديد محل القديم. والرسم والاستخراج يسمّيان الخطوط الناقصة حتى تكتمل الثلاثة","Every recorded angle enters the table, the graph and the extraction: the bench gates refuse recording while the supply is off or the tube is warming up before it lands, so there are no excluded rows in your table, and recording a line again replaces its old row with the new one. The graph and extraction name the missing lines until all three are complete"),true],
        [c.ok?TT("استخراجك من زواياك: متوسط ثابت ريدبرغ ","Your extraction from your angles: mean Rydberg constant ")+(c.RmeanHat!=null?(c.RmeanHat/1e7).toFixed(4):"")+TT(" ×10⁷ لكل متر من أطوالك الموجية الثلاثة بصيغة بالمر"," x10^7 per metre, from your three wavelengths by the Balmer formula")
          :TT("ثابت ريدبرغ يظهر في لوحة الرسم والاستخراج بعد تسجيل الخطوط الثلاثة كلها، وتُكشف القيمة المقبولة هناك فقط","The Rydberg constant appears in the graph and extraction panel once all three lines are recorded, and the accepted value is revealed there only"),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى تسجّل الخطوط الثلاثة كلها","Finishing is locked until all three lines are recorded"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs37-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale37){
      var html="";
      c.per.forEach(function(x){
        var st=x.rec!=null?TT("مسجل ✓","recorded ✓"):TT("لم يُسجّل","not yet");
        html+='<div class="fs37-lrow"><span class="grow">'+(en?x.en:x.ar)+TT(" · n = "," · n = ")+x.n+(x.key===c.target?TT(" · الهدف الآن"," · target now"):"")
          +(x.rec!=null?(TT(" · زاويته "," · its angle ")+x.rec.toFixed(1)+"°"+TT(" · طولك الموجي "," · your wavelength ")+x.lam.toFixed(1)+" nm"):"")
          +'</span><span class="fs37-lstat">'+st+"</span></div>";
      });
      html+='<p class="fs37-lnote">'+TT("اضغط شريحة خط في المشهد لاختياره هدفًا، والخطوط الثلاثة كلها مطلوبة معًا لاستخراج واحد، وإعادة تسجيل أي خط تحل زاويته الجديدة محل القديمة. الأطوال الموجية المقبولة وثابت ريدبرغ المقبول مخفيان حتى الاستخراج.","Tap a line chip in the scene to choose it as the target; all three lines are required together for the one extraction, and recording a line again replaces its old angle with the new one. The accepted wavelengths and the accepted Rydberg constant are hidden until the extraction.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :!c.power?TT("المصدر مطفأ وتشغيله","the supply off, switching it on")
        :c.warm?TT("إحماء الأنبوبة واستقرار الخطوط","the tube warming up, the lines settling")
        :c.ok?TT("الاستخراج مكتمل والإنهاء من لوحته","the extraction complete, finishing from its panel")
        :TT("محاذاة الخطوط وتسجيل زواياها","aligning the lines and recording their angles");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("المحزز المعلن: ","Stated grating: ")+"<b>"+c.N+TT(" خطًا/مم"," lines/mm")+"</b>"
        +TT(" · تباعده "," · its spacing ")+'<b dir="ltr">d = '+(1000/c.N).toFixed(3)+" µm</b><br>"
        +TT("مصدر الجهد العالي: ","High-voltage supply: ")+"<b>"+(!c.power?TT("مطفأ","off"):c.warm?TT("يُحمّي","warming up"):TT("يعمل والتفريغ مستقر","on, discharge stable"))+"</b><br>"
        +TT("الخط الهدف: ","Target line: ")+"<b>"+(en?c.targetEn:c.targetAr)+"</b>"
        +TT(" · n = "," · n = ")+"<b>"+c.targetN+"</b>"
        +TT(" · زاوية التلسكوب الواقفة "," · standing telescope angle ")+'<b dir="ltr">'+c.ang.toFixed(1)+"°</b><br>"
        +TT("الخطوط المسجلة: ","Recorded lines: ")+"<b>"+NUM(c.done)+"</b> / <b>"+NUM(3)+"</b>"
        +(c.ok?("<br>"+TT("متوسط ثابت ريدبرغ من خطوطك: ","Your mean Rydberg constant: ")+'<b dir="ltr">'+(c.RmeanHat!=null?(c.RmeanHat/1e7).toFixed(4):"")+" ×10⁷ /m</b>"):"")
        +"</p>";
    }
    if(railStale37){railSigCache37=railSig37;railGatesEl37=gates;railListEl37=list;}
    var badge=document.getElementById("fs37TblCount");
    if(badge)badge.textContent=NUM(c.done);
  }catch(e){}
}
function openOrbi37(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs37(session){
  curSession37=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs37-shell")){refreshRail37();return;}
  panel37=null;
  document.body.classList.add("fs37");
  stage.classList.add("fs37-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs37-shell";
  var top=document.createElement("div");top.className="fs37-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs37-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs37-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs37-prog";prog.id="fs37Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs37-main";main.id="fs37Main";
  var railS=document.createElement("aside");railS.className="fs37-rail fs37-rail-stage";
  var card1=document.createElement("div");card1.className="fs37-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs37Gates";gates.className="fs37-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs37-card";
  var h2=document.createElement("h3");h2.textContent=TT("خطوط بالمر المرئية الثلاثة","The three visible Balmer lines");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs37Lines";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs37-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs37Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs37-centre";
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs37-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs37-rail fs37-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs37-tool";bT.id="fs37BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs37-badge";badge.id="fs37TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel37=panel37==="table"?null:"table";applyPanel37();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs37-tool";bG.id="fs37BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel37=panel37==="graph"?null:"graph";applyPanel37();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs37-orbi";orbi.id="fs37OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs37-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi37;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs37-dock";dock.id="fs37Dock";
  var dhead=document.createElement("div");dhead.className="fs37-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs37DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs37-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel37=null;applyPanel37();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs37-dock-body";dbody.id="fs37DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel37=null;applyPanel37();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs37-scrim";scrim.id="fs37Scrim";
  scrim.onclick=function(){panel37=null;applyPanel37();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel37();
  refreshRail37();
  if(railObs37){try{railObs37.disconnect();}catch(e){}railObs37=null;}
  if(window.MutationObserver){
    railObs37=new MutationObserver(function(){
      if(railRaf37)return;railRaf37=true;
      requestAnimationFrame(function(){railRaf37=false;refreshRail37();});
    });
    if(els.state)railObs37.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs37.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs37.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs37.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown37(){
  document.body.classList.remove("fs37");
  panel37=null;curSession37=null;railSigCache37=null;railGatesEl37=null;railListEl37=null;
  if(railObs37){try{railObs37.disconnect();}catch(e){}railObs37=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel37){panel37=null;applyPanel37();}
});
if(window.MutationObserver){
  var shellObs37=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs37"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#boScene")&&!st.querySelector(".fs37-shell")&&curSession37)applyFs37(curSession37);
    }catch(e){}
  });
  var stageRootFs37=document.getElementById("expStage");
  if(stageRootFs37)shellObs37.observe(stageRootFs37,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs37=applyWorkspace;
    applyWorkspace=function(session){
      if(is37Session(session)){try{applyFs37(session);return;}catch(e){}}
      return prevWs37.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep37=showExpStep;
    showExpStep=function(step){var r=prevStep37.apply(this,arguments);try{if(step!=="lab")teardown37();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr37=showScreen;
    showScreen=function(id){var r=prevScr37.apply(this,arguments);try{if(id!=="scr-exp")teardown37();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns37=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns37.apply(this,arguments);try{teardown37();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs37=openExp;
    openExp=function(n){var r=prevOpenFs37.apply(this,arguments);try{if(+n!==37)teardown37();}catch(e){}return r;};
  }
}catch(e){}
})();
