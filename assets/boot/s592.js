
"use strict";
/* =====================================================================
   Electronics and measure specialty generic system (Exp 1, 29, 30, 38 and 39):
   one engine, one shell, one prep/prediction, one Orbi guide, one
   free-play and one sound layer, parameterised per bench by
   window.ORB_ELEC_CFG[n] (texts) and by the bench module in
   labs/expNN.v1.js (physics, scene, extraction), mirroring the
   nuclear specialty system element for element (fsNN-shell/top/
   main/centre/rail-stage/rail-tools/dock/scrim, fsNNBtnTable/
   BtnGraph/FpBtn/SndBtn/OrbiBtn, fsNN-srow sample rows, fsNNg-strip
   guide), so the shared WORKSPACE WORLD layer dismantles it into
   the same immersive room as every converted bench: glass side
   menu from session._orbMenuControls(), sample popover from the
   srow rows and session._orbFitSample(ix), table/graph glass
   drawers, transient toasts from the hint, exam lock untouched.
   Apparatus is drawn with window.ORB_ELEC_KIT (below). Reading
   scatter is the shared per-session seeded orbScatter at
   instrument granularity, applied by each bench to its displayed
   response or alignment, so no two students record identical
   stamped readings and one student's readings are
   self-consistent. The engine adds two necessities over the
   nuclear engine: an animation tick (spec.tick, for settling needles,
   thermometer columns, balance needles and the crossing ball) and a
   real tone (api.tone(freq), for switch clicks),
   both respecting the sound toggle.
   ===================================================================== */
(function(){
var ELEC=[1,29,30,38,39,11,12,16,17,18,19,26,27,50,61,76,77,78,79,33,34,35,37,51,53,54,55,56,57,58,60];
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function cfg(n){return (window.ORB_ELEC_CFG||{})[n];}
function curN(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function sess(){try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
  return (s&&s.exp&&ELEC.indexOf(s.exp.n)>=0)?s:null;}catch(e){return null;}}

/* ---------- sound ---------- */
var sndOff=false;
try{sndOff=localStorage.getItem("orbSndOff")==="1";}catch(e){}
var AC=null;
function tone(freq,dur,delay){
  if(sndOff)return;
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==="suspended")AC.resume();
    var t=AC.currentTime+(delay||0),o=AC.createOscillator(),g=AC.createGain();
    o.type="sine";o.frequency.value=freq;
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(0.16,t+0.015);
    g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+0.05);
  }catch(e){}
}
ELEC.forEach(function(n){
  window["__fs"+n+"Snd"]={counts:{record:0,reject:0,success:0,tick:0,tap:0},
    play:function(kind){
      var c=this.counts;if(c[kind]!=null)c[kind]++;
      if(kind==="record")tone(880,0.12);
      else if(kind==="reject")tone(220,0.18);
      else if(kind==="success"){tone(660,0.14);tone(880,0.16,0.12);tone(1320,0.22,0.26);}
      else if(kind==="tick")tone(1560,0.04);
      else tone(520,0.07);
    },
    isOff:function(){return sndOff;},
    toggle:function(){sndOff=!sndOff;
      try{localStorage.setItem("orbSndOff",sndOff?"1":"0");}catch(e){}
      return sndOff;}};
});
function snd(n,kind){var s=window["__fs"+n+"Snd"];if(s)s.play(kind);}

/* ---------- bench engine (called by each module) ---------- */
/* spec: {n, samples:[{nameAr,nameEn,...}], init(b,sm),
   state(b,sm)->st, scene(b,sm,st)->svgInner, record(b,sm,st)->
   {row} | {refuse:msg} , rowCells(row)->[..], colsAr, colsEn,
   extract(rows,sm)->ex {ok,pts,excluded,gates,fit,slopeTxt,
   xrows:[[labelAr,labelEn,value]], result:{sym,value,unit,
   accepted,errPct}, explainAr, explainEn, graph:{xTitleAr,...,
   xMin,xMax,yMin,yMax,xFmt,yFmt,prefix}, gatesList(ex)->
   [[label,ok]...], progress(ex)->str, menu(b,sm,st,api)->groups,
   tap(b,sm,st,p,api), drag(b,sm,st,p,api)->bool handled,
   recLabel(b,sm,st), stateText(b,sm,st,ex), hint0,
   causeText(cause)->str, countedText(row,ex), excludedText(row,ex), tick(b,sm,api)->bool repaint,
   reportRows(rows), reportCols, meta(sm,ex)} */
window.ORB_ELEC_ENGINE=function(spec){
  var n=spec.n;
  function build(session){
    session.view="bench";
    var b=session.bench;
    if(!Array.isArray(b.samples)){
      b.samples=spec.samples.map(function(sd,i){
        var sm=Object.assign({},sd);sm.ix0=i;sm.rows=[];
        if(spec.init)spec.init(b,sm);
        return sm;
      });
      b.ix=0;b.tblOpen=false;
      if(spec.initBench)spec.initBench(b);
    }
    var stage=document.getElementById("expStage");if(!stage)return;
    var pre="ele"+n;
    stage.innerHTML=
      '<div class="lab-top"><div class="lab-lawbox"><span class="fxl" data-tex="'+session.def.formula+'"></span></div>'
      +'<button class="btn ghost sm" id="labInstrBtn">'+L("التعليمات","Instructions")+'</button></div>'
      +'<p class="small ele-state" id="'+pre+'State" style="margin:0 0 8px"></p>'
      +'<div class="lab-scene" id="'+pre+'Scene" dir="ltr" tabindex="0" aria-label="'+spec.sceneAria()+'">'
      +'<svg id="'+pre+'Svg" viewBox="0 0 720 500" role="img" aria-label="'+spec.sceneAria()+'"></svg></div>'
      +'<div style="display:flex;gap:8px;margin-top:10px">'
      +'<button type="button" class="btn ghost" id="'+pre+'TblBtn" style="min-height:52px"></button>'
      +'<button type="button" class="btn amber" id="'+pre+'Rec" style="flex:1;min-height:52px"></button></div>'
      +'<div class="fs'+n+'-ctl" id="'+pre+'CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">'
      +'<span id="'+pre+'Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span></div>'
      +'<p class="small lab-hint" id="'+pre+'Hint"></p>'
      +'<div id="'+pre+'TblPanel" style="display:none"></div>'
      +'<div id="'+pre+'Data"></div>'
      +feedbackBox();
    try{typesetInlineTex(stage);}catch(e){}
    var q=function(s){return stage.querySelector(s);};
    var hint=q("#"+pre+"Hint"),svg=q("#"+pre+"Svg");
    var smp=function(){return b.samples[b.ix||0];};
    var api={paintAll:function(){paintAll();},hint:function(t){hint.textContent=t;},
      snd:function(k){snd(n,k);},session:session,b:b,smp:smp,
      paintScene:function(){paintScene();},paintState:function(){paintState();},
      tone:function(freq,dur){tone(freq,dur||1.6);}};
    function paintScene(){
      var sm=smp(),st=spec.state(b,sm);
      if(svg)svg.innerHTML=spec.scene(b,sm,st);
    }
    function paintState(){
      var sm=smp(),st=spec.state(b,sm),ex=spec.extract(sm.rows,sm);
      var tb=q("#"+pre+"TblBtn");
      if(tb)tb.textContent=L("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
      var rb=q("#"+pre+"Rec");
      if(rb)rb.textContent=session.finished?L("انتهت التجربة","Experiment finished"):spec.recLabel(b,sm,st);
      var ro=q("#"+pre+"Readout");
      if(ro)ro.textContent=spec.readout(b,sm,st);
      var stx=q("#"+pre+"State");
      if(stx)stx.textContent=session.finished
        ?L("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
        :spec.stateText(b,sm,st,ex);
    }
    function paintData(){
      var sm=smp(),ex=spec.extract(sm.rows,sm);
      var pT=q("#"+pre+"TblPanel"),pD=q("#"+pre+"Data");
      var cols=spec.colsFn?spec.colsFn(sm,b):(spec.enLabels?spec.colsEn:(EN()?spec.colsEn:spec.colsAr));
      var th='<p class="small" style="margin:8px 0 0">'+(spec.enLabels?"Table of ":L("جدول ","Table of "))
        +"<b>"+(spec.enLabels?sm.nameEn:L(sm.nameAr,sm.nameEn))+"</b>"+(spec.enLabels&&spec.tableIntroEn?spec.tableIntroEn(sm,b):spec.tableIntro(sm,b))+"</p>";
      th+='<table class="tt"><thead><tr>'+cols.map(function(c){return "<th>"+c+"</th>";}).join("")
        +"</tr></thead><tbody>";
      sm.rows.forEach(function(r,i){
        var cells=spec.rowCells(r,i);
        th+="<tr>"+cells.map(function(c){return "<td>"+c+"</td>";}).join("")
          +"<td>"+(r.counted?(spec.enLabels?"counted":L("محسوب","counted"))
            :(spec.enLabels?"excluded: ":L("مستبعد: ","excluded: "))+spec.causeText(r.cause))+"</td>"
          +'<td><button type="button" class="btn sm ghost" data-eledel="'+i+'">'
          +(spec.enLabels?"Delete":L("حذف","Delete"))+"</button></td></tr>";
      });
      th+="</tbody></table>";
      if(sm.rows.length)
        th+='<button type="button" class="btn ghost" id="'+pre+'Clear" style="margin-top:8px">'
          +L("مسح صفوف هذه العينة","Clear this sample's rows")+"</button>";
      if(pT){pT.innerHTML=th;
        pT.querySelectorAll("[data-eledel]").forEach(function(btn){
          btn.onclick=function(){
            sm.rows.splice(+btn.getAttribute("data-eledel"),1);paintAll();
            hint.textContent=L("حذفت الصف من الجدول.","You deleted the row from the table.");
          };});
        var cl=pT.querySelector("#"+pre+"Clear");
        if(cl)cl.onclick=function(){sm.rows=[];paintAll();
          hint.textContent=L("مسحت صفوف هذه العينة كلها.","You cleared all rows of this sample.");};
      }
      var g=spec.graphFn?spec.graphFn(sm,b):spec.graph;
      var out='<h3 style="margin:14px 0 4px">'+(spec.enLabels?"Graph and extraction":L("الرسم والاستخراج","Graph and extraction"))
        +" · "+(spec.enLabels?sm.nameEn:L(sm.nameAr,sm.nameEn))+(spec.enLabels&&spec.graphIntroEn?spec.graphIntroEn(sm,b):spec.graphIntro(sm,b))+"</h3>";
      out+=labPlot12(ex.pts,{prefix:g.prefix,
        aria:L("رسم نقاطك المسجلة وخط أفضل مطابقة","Your recorded points and the best fit line"),
        xTitle:(spec.enLabels||EN())?g.xEn:g.xAr,yTitle:(spec.enLabels||EN())?g.yEn:g.yAr,
        xMin:g.xMin,xMax:g.xMax,yMin:g.yMin,yMax:g.yMax,
        xFmt:g.xFmt,yFmt:g.yFmt,fit:ex.fit||null,mark:ex.mark||null});
      if(ex.ok){
        out+='<div class="lab-extract">';
        (ex.xrows||[]).forEach(function(xr){
          out+='<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">'
            +L(xr[0],xr[1])+'</span><b dir="ltr">'+xr[2]+"</b></div>";
        });
        var score=(typeof orbGrade==="function")?orbGrade(ex.result.errPct)
          :Math.max(40,Math.min(100,Math.round(100-ex.result.errPct*4)));
        out+='<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">'
          +L("التصحيح من 100","Grading (out of 100)")+'</span><b dir="ltr">'
          +((typeof orbGradeText==="function")?orbGradeText(ex.result.errPct)
            :("Deviation "+ex.result.errPct.toFixed(2)+"% · Marks "+score+"/100"))
          +"</b></div>";
        if(!spec.finishReady||spec.finishReady(b,sm,ex))
          out+='<button type="button" class="btn primary" id="'+pre+'Finish" style="margin-top:12px;min-height:52px"'
            +(session.finished?" disabled":"")+">"
            +L("إنهاء التجربة","Finish the experiment")+"</button>";
        else out+='<p class="small" style="margin:8px 0 0">'+spec.gateText(sm,ex)+"</p>";
        out+="</div>";
      }else{
        out+='<p class="small" style="margin:8px 0 0">'+spec.gateText(sm,ex)+"</p>";
      }
      var done=b.samples.filter(function(s2){return spec.extract(s2.rows,s2).ok;}).length;
      out+='<p class="small" style="margin:10px 0 0">'+L("تقدّم العينات: ","Samples progress: ")
        +b.samples.map(function(s2,i2){
          var e2=spec.extract(s2.rows,s2);
          return L("العينة ","Sample ")+(i2+1)+": "+(e2.ok
            ?L("مكتملة","complete"):spec.progress(e2));
        }).join(" · ")+" ("+done+"/"+b.samples.length+")</p>";
      if(pD){pD.innerHTML=out;
        var fb=pD.querySelector("#"+pre+"Finish");
        if(fb)fb.onclick=function(){
          if(session.finished)return;
          session.finished=true;fb.disabled=true;
          var score2=(typeof orbGrade==="function")?orbGrade(ex.result.errPct)
            :Math.max(40,Math.min(100,Math.round(100-ex.result.errPct*4)));
          try{window.LAB_REPORT={n:n,rows:spec.reportRows(sm.rows.filter(function(r){return r.counted;})),
            cols:spec.reportCols,meta:spec.meta(sm,ex),
            graph:{pts:ex.pts.map(function(p){return[p.x,p.y];})},
            result:ex.result};}catch(e){}
          snd(n,"success");
          completeExp(session.exp,score2,L(ex.explainAr,ex.explainEn)
            +((typeof orbGradeText==="function")
              ?" "+orbGradeText(ex.result.errPct)+".":""));
          paintAll();
        };
      }
    }
    function paintAll(){paintScene();paintState();paintData();
      if(session._eleRail)session._eleRail();}
    session._elePaint=paintAll;
    session._orbFitSample=function(ix){
      if(ix===b.ix)return;
      b.ix=ix;if(spec.onSwitch)spec.onSwitch(b,smp());paintAll();
      var sm=smp();
      hint.textContent=L("بدّلت العينة إلى "+sm.nameAr+": صفوفها محفوظة كما تركتها، وبيانات العينات الأخرى محفوظة ولا تتداخل أبدًا.",
        "You switched the sample to "+sm.nameEn+": its rows are preserved exactly as you left them, and the other samples' data are preserved and never mix.");
      snd(n,"tap");
    };
    session._orbMenuControls=function(){
      var sm=smp(),st=spec.state(b,sm);
      return spec.menu(b,sm,st,api);
    };
    session._eleRailInfo=function(){
      var sm=smp(),ex=spec.extract(sm.rows,sm);
      return {prog:spec.progress(ex),rows:sm.rows.length,
        gates:spec.gatesList(ex),ix:b.ix||0,
        samples:b.samples.map(function(s2,i2){
          var e2=spec.extract(s2.rows,s2);
          return {name:L(s2.nameAr,s2.nameEn),
            stat:e2.ok?L("مكتملة ✓","complete ✓"):spec.progress(e2),
            on:i2===(b.ix||0)};
        })};
    };
    var instr=q("#labInstrBtn");
    if(instr)instr.onclick=function(){renderLabInstructions(session,true);};
    var tblBtn=q("#"+pre+"TblBtn");
    if(tblBtn)tblBtn.onclick=function(){
      b.tblOpen=!b.tblOpen;
      var p=q("#"+pre+"TblPanel");if(p)p.style.display=b.tblOpen?"":"none";
    };
    q("#"+pre+"Rec").onclick=function(){
      if(session.finished){hint.textContent=L("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
      var sm=smp(),st=spec.state(b,sm);
      var fields=(spec.keypad)?spec.keypad(b,sm,st):null;
      if(fields&&fields.length&&typeof orbKeypad==="function"){
        orbKeypad({fields:fields,onDone:function(vals){doRecord(vals);},
          onReject:function(){snd(n,"reject");}});
        return;
      }
      doRecord(null);
    };
    function doRecord(vals){
      var sm=smp(),st=spec.state(b,sm);
      var res=spec.record(b,sm,st,api,vals);
      if(res.refuse){
        hint.textContent=res.refuse;snd(n,"reject");
        session._eleLastRej=res.refuse;paintState();return;
      }
      if(res.action){ /* a stage step, not a table row */
        hint.textContent=res.action;snd(n,"tap");paintAll();return;
      }
      var row=res.row;
      sm.rows.push(row);
      if(spec.sortRows)spec.sortRows(sm.rows);
      paintAll();
      var ex=spec.extract(sm.rows,sm);
      if(row.counted){hint.textContent=spec.countedText(row,ex,sm);snd(n,"record");}
      else{hint.textContent=spec.excludedText(row,ex,sm);snd(n,"reject");
        session._eleLastRej=hint.textContent;}
    };
    /* hand manipulation: pointer drag/tap in scene coordinates */
    var drag=null;
    function svgPt(e){
      var r=svg.getBoundingClientRect();
      var s=Math.min(r.width/720,r.height/500);
      var ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
      return{x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
    }
    svg.addEventListener("pointerdown",function(e){
      if(session.finished||drag)return;
      var p=svgPt(e),sm=smp(),st=spec.state(b,sm);
      if(spec.dragStart&&spec.dragStart(b,sm,st,p,api)){
        drag={id:e.pointerId};
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        e.preventDefault();return;
      }
      if(spec.tap)spec.tap(b,sm,st,p,api);
    });
    svg.addEventListener("pointermove",function(e){
      if(!drag||e.pointerId!==drag.id)return;
      var sm=smp(),st=spec.state(b,sm);
      if(spec.dragMove)spec.dragMove(b,sm,st,svgPt(e),api);
    });
    function endDrag(e){
      if(!drag)return;
      if(e&&e.pointerId!==undefined&&e.pointerId!==drag.id)return;
      drag=null;paintAll();
    }
    svg.addEventListener("pointerup",endDrag);
    svg.addEventListener("pointercancel",endDrag);
    var sceneBox=q("#"+pre+"Scene");
    if(sceneBox&&spec.keys)sceneBox.addEventListener("keydown",function(e){
      if(session.finished)return;
      if(spec.keys(b,smp(),spec.state(b,smp()),e,api))e.preventDefault();
    });
    hint.textContent=spec.hint0(b,smp());
    paintAll();
    if(spec.tick){
      var lastTick=0;
      var tickLoop=function(now){
        if(!document.getElementById(pre+"Svg"))return;
        if(now-lastTick>66){lastTick=now;
          try{if(spec.tick(b,smp(),api))paintScene();}catch(e){}}
        requestAnimationFrame(tickLoop);
      };
      requestAnimationFrame(tickLoop);
    }
  }
  LAB_BENCH_BUILDERS[n]=build;
  window["ORB_LAB_"+n]={meta:{id:n,engine:"elec1"},
    mount:function(session){return build(session);},
    extract:function(rows,sm){return spec.extract(rows,sm);},
    spec:spec};
  return build;
};
})();
