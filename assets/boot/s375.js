
"use strict";
/* =====================================================================
   Exp 51 ONLY (Lab System V2, thirty-ninth conversion and the
   fifth of the modern physics specialty): the fullscreen
   workspace, mirroring the shipped shells of the converted
   benches. Additive and confined to experiment 51: it wraps the
   desktop workspace hook so that, for this bench alone, the
   stage is rebuilt as a fullscreen three-zone workspace: a slim
   top bar (exit, title, counted chip), a stage/gates/samples
   rail, the bench's ring chips and scene centred as large as
   the viewport allows with the record button and the hint under
   it, a tools rail (table and graph/extraction panel buttons,
   instructions, a compact Orbi entry), and the bench's own data
   blocks re-homed as a panel: a dock beside the bench on
   desktop, a bottom sheet on mobile, holding the bench's
   readings table pane and its graph and extraction pane in
   their shipped order, the table and graph buttons opening the
   same dock on their own pane. The bench engine (LAB_XRD, the
   stated wavelength model, the centring gate, the record path,
   the extraction and scoring) is not touched: every node the
   builder creates is only re-parented, never rebuilt, and every
   reading still lands in the same rows, graph, extraction and
   score through the same paint path. The rail lists the three
   powder samples, showing only what the bench itself states
   openly and what the learner's own work shows (the sample
   letter, whether it is fitted now, and its recorded ring
   count): the rail never displays any hidden or accepted
   lattice constant. Every other experiment keeps the existing
   workspace exactly as it is, and leaving the lab removes the
   body class that scopes every style above, with no residue.
   ===================================================================== */
(function(){
var panel51=null,curSession51=null,railObs51=null,railRaf51=false,railSigCache51=null,railGatesEl51=null,railListEl51=null;
function L51(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function TT(ar,en){return (typeof T==="function")?T(ar,en):L51(ar,en);}
function NUM(n){try{return (typeof AR==="function")?AR(n):String(n);}catch(e){return String(n);}}
function is51Session(s){return !!(s&&s.exp&&s.exp.n===51&&s.bench&&Array.isArray(s.bench.samples));}
function wsEls(){
  var st=document.getElementById("expStage");if(!st)return null;
  return {stage:st,scene:st.querySelector("#xrScene"),state:st.querySelector("#xrState"),
    chips:st.querySelector(".lab-matrow"),
    tbl:st.querySelector("#xrTblPanel"),data:st.querySelector("#xrData"),
    hint:st.querySelector("#xrHint"),rec:st.querySelector("#xrRec"),
    instr:st.querySelector("#labInstrBtn")};
}
function calcOf51(b){
  try{
    if(window.ORB_LAB_51&&typeof window.ORB_LAB_51.calc==="function")return window.ORB_LAB_51.calc(b);
  }catch(e){}
  return null;
}
function applyPanel51(){
  var els=wsEls();if(!els)return;
  if(els.tbl)els.tbl.style.display=panel51==="table"?"":"none";
  if(els.data)els.data.style.display=panel51==="graph"?"":"none";
  var dock=document.getElementById("fs51Dock"),main=document.getElementById("fs51Main"),
      scrim=document.getElementById("fs51Scrim"),bT=document.getElementById("fs51BtnTable"),
      bG=document.getElementById("fs51BtnGraph"),title=document.getElementById("fs51DockTitle");
  if(dock)dock.classList.toggle("open",!!panel51);
  if(main)main.classList.toggle("dock-open",!!panel51);
  if(scrim)scrim.classList.toggle("open",!!panel51);
  if(bT){bT.classList.toggle("on",panel51==="table");bT.setAttribute("aria-pressed",panel51==="table"?"true":"false");}
  if(bG){bG.classList.toggle("on",panel51==="graph");bG.setAttribute("aria-pressed",panel51==="graph"?"true":"false");}
  if(title)title.textContent=panel51==="table"?TT("جدول القراءات","Readings table"):panel51==="graph"?TT("الرسم والاستخراج","Graph and extraction"):"";
}
function refreshRail51(){
  var s=curSession51;if(!s||!s.bench||!Array.isArray(s.bench.samples))return;
  var b=s.bench;
  try{
    var c=calcOf51(b);if(!c)return;
    var prog=document.getElementById("fs51Prog");
    if(prog)prog.textContent=TT("حلقات مسجلة ","Recorded rings ")+NUM(c.done)+" / "+NUM(4)+TT(" · عينة "," · sample ")+c.sampleName+(c.ok?TT(" · الاستخراج جاهز"," · extraction ready"):"");
    var railSig51=(typeof LANG!=="undefined"?LANG:"")+"|"+(s.finished?1:0)+"|"+c.ix+"|"+(c.power?1:0)
      +"|"+c.ang+"|"+c.ring+"|"+c.done+"|"+(c.ok?1:0)+"|"+c.doneSamples
      +"|"+c.perRing.map(function(x){return x.rec==null?"-":x.rec;}).join(",")
      +"|"+c.perSample.map(function(x){return x.done;}).join(",");
    var gates=document.getElementById("fs51Gates");
    var list=document.getElementById("fs51Lines");
    var stand=document.getElementById("fs51Stand");
    var railStale51=railSig51!==railSigCache51||gates!==railGatesEl51||list!==railListEl51;
    var miss=c.perRing.filter(function(x){return x.rec==null;}).map(function(x){return x.hkl;});
    if(gates&&railStale51){
      var phaseGate=
        s.finished?[TT("انتهت التجربة وحُفظت نتيجتها: راجع جدولك ورسمك واستخراجك من لوحتيهما","The experiment is finished and its result is saved: review your table, graph and extraction from their panels"),true]
        :!c.power?[TT("الطاقة مطفأة ونافذة قراءة الكاشف وعدّاد الإشعاع مظلمان ولا قمم: اضغط جسم أنبوبة الأشعة السينية في المشهد لتشغيلها، فمن غير أشعة لا قمة تُحاذى ولا زاوية تُسجَّل","The power is off, the detector readout window and the radiation counter are dark and there are no peaks: tap the body of the X-ray tube in the scene to switch it on, for with no beam no peak can be aligned and no angle recorded"),false]
        :c.ok?[TT("استخراج عينة ","The extraction of sample ")+c.sampleName+TT(" مكتمل من حلقاتها الأربع: افتح لوحة الرسم والاستخراج واقرأ متوسط ثابت الشبيكة من أرقامك واضغط زر الإنهاء فيها، أو ركّب عينة أخرى من الصينية أسفل المشهد وقس حلقاتها"," is complete from its four rings: open the graph and extraction panel, read the mean lattice constant from your numbers, and press the finish button in it, or fit another sample from the tray at the bottom of the scene and measure its rings"),true]
        :[TT("الطاقة تعمل والعينة المركّبة ","The power is on, the fitted sample is ")+c.sampleName+TT(" والحلقة الهدف "," and the target ring is ")+c.ringHkl+TT(" وزاوية الكاشف الواقفة 2θ = "," and the standing detector angle is 2θ = ")+c.ang.toFixed(1)+"°"+TT(": اسحب ذراع الكاشف حتى تجلس قمة الحلقة على الشعيرة الصفراء في منظر الكاشف، واضبط بوسادتي الفيرنير 0.1° في كل ضغطة، ثم اضغط زر التسجيل"," : drag the detector arm until the peak of the ring sits on the yellow crosshair in the detector view, refine with the vernier pads at 0.1 degree per tap, then press the record button"),true];
      var grows=[
        phaseGate,
        [c.power?TT("أنبوبة الأشعة السينية تعمل ونافذة القراءة وعدّاد الإشعاع يعملان، والطول الموجي المعلن λ = 0.154 nm، وثابت شبيكة كل عينة مخفي حتى استخراجها","The X-ray tube is on, the readout window and the radiation counter work, the stated wavelength is λ = 0.154 nm, and the lattice constant of every sample stays hidden until its extraction")
          :TT("لا قياس ولا تسجيل حتى تعمل الطاقة بضغط جسم الأنبوبة، وزواياك المسجلة محفوظة كما هي","No measurement and no recording until the power is on, by tapping the tube body, and your recorded angles are kept as they are"),c.power],
        [c.ok?TT("حلقات عينة ","Rings of sample ")+c.sampleName+TT(" المسجلة: "," recorded: ")+NUM(c.done)+TT(" من 4، اكتملت الأربع ففتح الرسم والاستخراج"," of 4, all four complete, opening the graph and extraction")
          :TT("حلقات عينة ","Rings of sample ")+c.sampleName+TT(" المسجلة: "," recorded: ")+NUM(c.done)+TT(" من 4، والناقص الآن: "," of 4, and still missing: ")+miss.join(" · ")+TT("، فاختر كل حلقة بشريحتها وحاذِ قمتها على الشعيرة وسجّل زاويتها"," , so choose each ring with its chip, align its peak on the crosshair and record its angle"),c.ok],
        [TT("كل زاوية مسجلة تدخل الجدول والرسم والاستخراج: بوابات المنصة ترفض التسجيل والطاقة مطفأة أو القمة ليست على الشعيرة قبل أن يقع، فلا صفوف مستبعدة في جدولك، وإعادة تسجيل حلقة يحل صفّها الجديد محل القديم وحذف صف من الجدول يزيله وحده. والرسم والاستخراج يسمّيان الحلقات الناقصة حتى تكتمل الأربع","Every recorded angle enters the table, the graph and the extraction: the bench gates refuse recording while the power is off or the peak is not on the crosshair before it lands, so there are no excluded rows in your table, recording a ring again replaces its old row with the new one, and deleting a row from the table removes that row alone. The graph and extraction name the missing rings until all four are complete"),true],
        [c.ok?TT("استخراجك من زواياك: متوسط ثابت شبيكة عينة ","Your extraction from your angles: mean lattice constant of sample ")+c.sampleName+TT(" جاء "," is ")+(c.meanHat!=null?c.meanHat.toFixed(4):"")+" nm"+TT(" من حلقاتها الأربع بقانون براج"," , from its four rings by Bragg's law")
          :TT("متوسط ثابت الشبيكة يظهر في لوحة الرسم والاستخراج بعد تسجيل حلقات العينة المركّبة الأربع كلها، وتُكشف القيمة المقبولة هناك فقط","The mean lattice constant appears in the graph and extraction panel once all four rings of the fitted sample are recorded, and the accepted value is revealed there only"),c.ok],
        [s.finished
          ?TT("انتهت التجربة وحُفظت نتيجتها","The experiment is finished and its result is saved")
          :c.ok?TT("الإنهاء من لوحة الرسم والاستخراج","Finishing is from the graph and extraction panel")
          :TT("الإنهاء مقفل حتى تسجّل حلقات عينة واحدة الأربع كلها","Finishing is locked until all four rings of one sample are recorded"),!!s.finished||c.ok]
      ];
      gates.innerHTML=grows.map(function(r){return '<div class="fs51-gate'+(r[1]?" ok":"")+'"><span aria-hidden="true">'+(r[1]?"✓":"•")+"</span><span>"+r[0]+"</span></div>";}).join("");
    }
    if(list&&railStale51){
      var html="";
      c.perSample.forEach(function(x){
        var st=x.complete?TT("مكتملة ✓","complete ✓"):TT("حلقات ","rings ")+NUM(x.done)+" / "+NUM(4);
        html+='<div class="fs51-lrow"><span class="grow">'+TT("عينة المسحوق ","Powder sample ")+x.name
          +(x.current?TT(" · مركّبة الآن"," · fitted now"):"")
          +'</span><span class="fs51-lstat">'+st+"</span></div>";
      });
      c.perRing.forEach(function(x){
        var st2=x.rec!=null?TT("مسجلة ✓","recorded ✓"):TT("لم تُسجّل","not yet");
        html+='<div class="fs51-lrow"><span class="grow">'+TT("الحلقة ","Ring ")+x.hkl+TT(" · h²+k²+l² = "," · h²+k²+l² = ")+x.N+(x.key===c.ring?TT(" · الهدف الآن"," · target now"):"")
          +(x.rec!=null?(TT(" · زاويتك 2θ = "," · your 2θ = ")+x.rec.toFixed(1)+"°"+TT(" · ثابتك منها "," · your constant from it ")+x.a.toFixed(4)+" nm"):"")
          +'</span><span class="fs51-lstat">'+st2+"</span></div>";
      });
      html+='<p class="fs51-lnote">'+TT("اضغط عينة على الصينية أسفل المشهد لتركيبها، ولكل عينة حلقاتها وجدولها واستخراجها المحفوظة، وإكمال عينة واحدة يكفي هدف التجربة. ثوابت شبيكة العينات مخفية حتى الاستخراج.","Tap a sample on the tray at the bottom of the scene to fit it; each sample keeps its own preserved rings, table and extraction, and completing one sample is enough for the goal of the experiment. The lattice constants of the samples are hidden until the extraction.")+"</p>";
      list.innerHTML=html;
    }
    if(stand){
      var phaseName=s.finished?TT("انتهت التجربة","the experiment finished")
        :!c.power?TT("الطاقة مطفأة وتشغيلها","the power off, switching it on")
        :c.ok?TT("الاستخراج مكتمل والإنهاء من لوحته","the extraction complete, finishing from its panel")
        :TT("محاذاة قمم الحلقات وتسجيل زواياها","aligning the ring peaks and recording their angles");
      stand.innerHTML='<p style="margin:0">'+TT("المرحلة: ","Phase: ")+"<b>"+phaseName+"</b><br>"
        +TT("الطول الموجي المعلن: ","Stated wavelength: ")+'<b dir="ltr">λ = 0.154 nm</b>'
        +TT(" · الطاقة: "," · Power: ")+"<b>"+(c.power?TT("تعمل","on"):TT("مطفأة","off"))+"</b><br>"
        +TT("العينة المركّبة: ","Fitted sample: ")+"<b>"+c.sampleName+"</b>"
        +TT(" · الحلقة الهدف: "," · Target ring: ")+"<b>"+c.ringHkl+"</b>"
        +TT(" · زاوية الكاشف الواقفة "," · standing detector angle ")+'<b dir="ltr">2θ = '+c.ang.toFixed(1)+"°</b><br>"
        +TT("حلقات العينة المسجلة: ","Recorded rings of the sample: ")+"<b>"+NUM(c.done)+"</b> / <b>"+NUM(4)+"</b>"
        +TT(" · عينات مكتملة: "," · Completed samples: ")+"<b>"+NUM(c.doneSamples)+"</b> / <b>"+NUM(3)+"</b>"
        +(c.ok?("<br>"+TT("متوسط ثابت شبيكتك: ","Your mean lattice constant: ")+'<b dir="ltr">'+(c.meanHat!=null?c.meanHat.toFixed(4):"")+" nm</b>"):"")
        +"</p>";
    }
    if(railStale51){railSigCache51=railSig51;railGatesEl51=gates;railListEl51=list;}
    var badge=document.getElementById("fs51TblCount");
    if(badge)badge.textContent=NUM(c.done);
  }catch(e){}
}
function openOrbi51(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function applyFs51(session){
  curSession51=session;
  var els=wsEls();if(!els||!els.scene)return;
  var stage=els.stage;
  if(stage.querySelector(".fs51-shell")){refreshRail51();return;}
  panel51=null;
  document.body.classList.add("fs51");
  stage.classList.add("fs51-stage");
  stage.classList.remove("ws-on");
  var shell=document.createElement("div");shell.className="fs51-shell";
  var top=document.createElement("div");top.className="fs51-top";
  var exit=document.createElement("button");exit.type="button";exit.className="btn ghost sm fs51-exit";
  exit.textContent=TT("خروج من المعمل","Exit the lab");
  exit.onclick=function(){var b=document.getElementById("backToTheoryBtn");if(b)b.click();};
  var title=document.createElement("div");title.className="fs51-title";
  var tt=document.getElementById("expTitle");title.textContent=tt?tt.textContent:"";
  var prog=document.createElement("span");prog.className="chip fs51-prog";prog.id="fs51Prog";
  top.appendChild(exit);top.appendChild(title);top.appendChild(prog);
  var main=document.createElement("div");main.className="fs51-main";main.id="fs51Main";
  var railS=document.createElement("aside");railS.className="fs51-rail fs51-rail-stage";
  var card1=document.createElement("div");card1.className="fs51-card";
  var h1=document.createElement("h3");h1.textContent=TT("المرحلة الحالية","Current stage");card1.appendChild(h1);
  if(els.state)card1.appendChild(els.state);
  var gates=document.createElement("div");gates.id="fs51Gates";gates.className="fs51-gates";card1.appendChild(gates);
  var card2=document.createElement("div");card2.className="fs51-card";
  var h2=document.createElement("h3");h2.textContent=TT("عينات المسحوق وحلقات العينة المركّبة","The powder samples and the rings of the fitted sample");card2.appendChild(h2);
  var list=document.createElement("div");list.id="fs51Lines";card2.appendChild(list);
  var card3=document.createElement("div");card3.className="fs51-card";
  var h3=document.createElement("h3");h3.textContent=TT("قراءات المنصة الواقفة","The bench's standing readings");card3.appendChild(h3);
  var stand=document.createElement("div");stand.id="fs51Stand";card3.appendChild(stand);
  railS.appendChild(card1);railS.appendChild(card2);railS.appendChild(card3);
  var centre=document.createElement("section");centre.className="fs51-centre";
  if(els.chips)centre.appendChild(els.chips);
  centre.appendChild(els.scene);
  var recRow=els.rec?els.rec.parentElement:null;
  if(recRow&&recRow!==stage){recRow.classList.add("fs51-recrow");centre.appendChild(recRow);}
  if(els.hint)centre.appendChild(els.hint);
  var fb=stage.querySelector("#expFeedback");if(fb)centre.appendChild(fb);
  var railT=document.createElement("aside");railT.className="fs51-rail fs51-rail-tools";
  var bT=document.createElement("button");bT.type="button";bT.className="btn fs51-tool";bT.id="fs51BtnTable";
  bT.setAttribute("aria-pressed","false");
  var bTlab=document.createElement("span");bTlab.textContent=TT("الجدول","Table");bT.appendChild(bTlab);
  var badge=document.createElement("span");badge.className="fs51-badge";badge.id="fs51TblCount";badge.textContent=NUM(0);bT.appendChild(badge);
  bT.onclick=function(){panel51=panel51==="table"?null:"table";applyPanel51();};
  var bG=document.createElement("button");bG.type="button";bG.className="btn fs51-tool";bG.id="fs51BtnGraph";
  bG.setAttribute("aria-pressed","false");
  bG.textContent=TT("الرسم والاستخراج","Graph and extraction");
  bG.onclick=function(){panel51=panel51==="graph"?null:"graph";applyPanel51();};
  railT.appendChild(bT);railT.appendChild(bG);
  if(els.instr)railT.appendChild(els.instr);
  var orbi=document.createElement("button");orbi.type="button";orbi.className="fs51-orbi";orbi.id="fs51OrbiBtn";
  var oimg=document.createElement("img");oimg.src="assets/orbi-fab.webp";oimg.alt="";oimg.className="fs51-orbi-img";
  var otxt=document.createElement("span");
  var ob=document.createElement("b");ob.textContent=TT("أوربي","Orbi");
  var os=document.createElement("small");os.textContent=TT("اسأل أوربي عن خطوتك الجاية في التجربة دي","Ask Orbi about your next step in this experiment");
  otxt.appendChild(ob);otxt.appendChild(os);
  orbi.appendChild(oimg);orbi.appendChild(otxt);
  orbi.onclick=openOrbi51;
  railT.appendChild(orbi);
  var dock=document.createElement("div");dock.className="fs51-dock";dock.id="fs51Dock";
  var dhead=document.createElement("div");dhead.className="fs51-dock-head";
  var dtitle=document.createElement("b");dtitle.id="fs51DockTitle";
  var dclose=document.createElement("button");dclose.type="button";dclose.className="fs51-dock-close";
  dclose.setAttribute("aria-label",TT("إغلاق اللوحة","Close the panel"));dclose.textContent="✕";
  dclose.onclick=function(){panel51=null;applyPanel51();};
  dhead.appendChild(dtitle);dhead.appendChild(dclose);
  var dbody=document.createElement("div");dbody.className="fs51-dock-body";dbody.id="fs51DockBody";
  if(els.tbl)dbody.appendChild(els.tbl);
  if(els.data)dbody.appendChild(els.data);
  dock.appendChild(dhead);dock.appendChild(dbody);
  var swipeY=null;
  dhead.addEventListener("pointerdown",function(e){swipeY=e.clientY;});
  dhead.addEventListener("pointerup",function(e){if(swipeY!=null&&e.clientY-swipeY>56){panel51=null;applyPanel51();}swipeY=null;});
  var scrim=document.createElement("div");scrim.className="fs51-scrim";scrim.id="fs51Scrim";
  scrim.onclick=function(){panel51=null;applyPanel51();};
  main.appendChild(railS);main.appendChild(centre);main.appendChild(railT);main.appendChild(dock);
  shell.appendChild(top);shell.appendChild(main);shell.appendChild(scrim);
  stage.appendChild(shell);
  applyPanel51();
  refreshRail51();
  if(railObs51){try{railObs51.disconnect();}catch(e){}railObs51=null;}
  if(window.MutationObserver){
    railObs51=new MutationObserver(function(){
      if(railRaf51)return;railRaf51=true;
      requestAnimationFrame(function(){railRaf51=false;refreshRail51();});
    });
    if(els.state)railObs51.observe(els.state,{childList:true,characterData:true,subtree:true});
    if(els.tbl)railObs51.observe(els.tbl,{childList:true,subtree:true});
    if(els.data)railObs51.observe(els.data,{childList:true,subtree:true});
    if(els.scene)railObs51.observe(els.scene,{childList:true,subtree:true});
  }
}
function teardown51(){
  document.body.classList.remove("fs51");
  panel51=null;curSession51=null;railSigCache51=null;railGatesEl51=null;railListEl51=null;
  if(railObs51){try{railObs51.disconnect();}catch(e){}railObs51=null;}
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel51){panel51=null;applyPanel51();}
});
if(window.MutationObserver){
  var shellObs51=new MutationObserver(function(){
    try{
      if(!document.body.classList.contains("fs51"))return;
      var st=document.getElementById("expStage");if(!st)return;
      if(st.querySelector("#xrScene")&&!st.querySelector(".fs51-shell")&&curSession51)applyFs51(curSession51);
    }catch(e){}
  });
  var stageRootFs51=document.getElementById("expStage");
  if(stageRootFs51)shellObs51.observe(stageRootFs51,{childList:true});
}
try{
  if(typeof applyWorkspace==="function"){
    var prevWs51=applyWorkspace;
    applyWorkspace=function(session){
      if(is51Session(session)){try{applyFs51(session);return;}catch(e){}}
      return prevWs51.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof showExpStep==="function"){
    var prevStep51=showExpStep;
    showExpStep=function(step){var r=prevStep51.apply(this,arguments);try{if(step!=="lab")teardown51();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof showScreen==="function"){
    var prevScr51=showScreen;
    showScreen=function(id){var r=prevScr51.apply(this,arguments);try{if(id!=="scr-exp")teardown51();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof renderLabInstructions==="function"){
    var prevIns51=renderLabInstructions;
    renderLabInstructions=function(){var r=prevIns51.apply(this,arguments);try{teardown51();}catch(e){}return r;};
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpenFs51=openExp;
    openExp=function(n){var r=prevOpenFs51.apply(this,arguments);try{if(+n!==51)teardown51();}catch(e){}return r;};
  }
}catch(e){}
})();
