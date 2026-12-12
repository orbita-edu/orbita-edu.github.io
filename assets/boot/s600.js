
"use strict";
/* LAZY SPLIT 2026-12-12: per-experiment theory documents moved to assets/exp/th600-N.js; this shell keeps the renderer and wrapper. */
/* ================================================================
   THEORY CAMPAIGN batch 3 — NUCLEAR 7 + WAVES 5 (Mohamed,
   2026-12-12): every theory rewritten in his Internal Friction
   PDF method, exactly as the optics and heat/magnetism batches:
   1 Aim, 2 Tools, 3 Steps, 4 Theory with numbered subsections
   deriving the working equation, captioned apparatus figure,
   5 Experimentally (empty table shape, at least six readings,
   expected graph with titled axes and no stamped points),
   6 Conclusion. Site identity, LaTeX through the app KaTeX
   engine, Arabic and English. PDF links stay secondary under
   the document. Also in this layer: the catalogue goals of
   52 (calibration line, not a bare ratio) and 63 ((2fL)^2
   against T, not f against 1/L) are corrected to match the
   benches students actually enter, in both languages; and a
   whole-site equation sweep re-typesets any equation node
   KaTeX has not owned yet (theories, prep, instructions,
   Orbi, quizzes, extraction), so no raw TeX and no fallback
   text ever stays on screen once KaTeX is present. KaTeX
   itself is now self-hosted under assets/katex (see head),
   with the CDN only as a second chance.
   ================================================================ */
(function(){
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function rich(s){
  return esc(s).replace(/\$([^$]+)\$/g,function(_,tex){
    return '<span class="fxl" dir="ltr" data-tex="'+esc(tex)+'"></span>';
  });
}
function eqHTML(tex,n){
  return '<div class="th-eq" dir="ltr" data-tex="'+esc(tex)+'"><span class="th-eqn">('+n+')</span></div>';
}
/* ---- apparatus figure: one schematic per bench, English plate
   labels in both languages (scientific terms stay English) ---- */
function figSVG4(kind){
  var ink="var(--ink)",mut="var(--muted)",teal="var(--teal)",amb="var(--amber)";
  function lab(x,y,t,anchor){return '<text x="'+x+'" y="'+y+'" font-size="15" font-weight="700" fill="'+ink+'" text-anchor="'+(anchor||"middle")+'">'+t+'</text>';}
  function box(x,y,w,h,t){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="none" stroke="'+mut+'" stroke-width="2"/>'+lab(x+w/2,y+h/2+5,t);}
  function line(x1,y1,x2,y2,c,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||mut)+'" stroke-width="2"'+(dash?' stroke-dasharray="6 5"':'')+'/>';}
  var s="";
  if(kind==="rutherford"){
    s=box(40,120,110,64,"alpha source")+box(430,60,130,64,"scintillation counter")
      +'<circle cx="300" cy="152" r="86" fill="none" stroke="'+mut+'" stroke-width="2"/>'
      +line(150,152,300,152,amb)+line(300,152,392,86,teal)+line(300,152,386,152,mut,1)
      +'<rect x="296" y="118" width="8" height="68" fill="'+amb+'"/>'
      +lab(300,262,"gold foil")+lab(300,292,"evacuated chamber, detector arm at angle θ");
  }else if(kind==="geiger"){
    s=box(40,120,120,64,"Co-60 source")+box(430,120,140,64,"Geiger tube")
      +line(160,152,430,152,amb,1)+line(160,220,570,220,mut)
      +lab(365,208,"distance d on the rail")+lab(365,262,"lead shutter + counter (240 s counts)");
  }else if(kind==="decay"){
    s=box(60,120,140,64,"Ba generator")+box(400,120,150,64,"Geiger counter")
      +line(200,152,400,152,amb,1)+lab(320,262,"shield lever + 20 s interval counts");
  }else if(kind==="binding"){
    s=box(40,120,150,64,"nucleus tray")+box(250,110,150,84,"mass spectrometer")
      +box(460,120,130,64,"mass readout")+line(190,152,250,152,amb,1)+line(400,152,460,152,teal,1)
      +lab(320,262,"magnet current at its nominal value");
  }else if(kind==="absorber"){
    s=box(30,120,110,64,"α / β / γ source")+box(240,104,120,96,"absorber wheel")
      +box(450,120,140,64,"Geiger counter")+line(140,152,240,152,amb,1)+line(360,152,450,152,teal,1)
      +lab(320,262,"paper · aluminium · lead thicknesses x");
  }else if(kind==="carbon"){
    s=box(40,120,150,64,"sample tray")+box(430,120,140,64,"counter (600 s)")
      +line(190,152,430,152,amb,1)+lab(320,262,"7 standards of known age + 2 unknowns");
  }else if(kind==="accelerator"){
    s=box(30,120,130,64,"electron gun")+box(440,60,140,64,"voltmeter")
      +'<circle cx="320" cy="152" r="78" fill="none" stroke="'+teal+'" stroke-width="2.5"/>'
      +line(160,152,242,152,amb,1)+line(242,230,398,230,mut)+lab(320,262,"diameter 2r on the chamber ruler, field B");
  }else if(kind==="resonance"){
    s='<rect x="290" y="60" width="60" height="190" fill="none" stroke="'+mut+'" stroke-width="2"/>'
      +'<rect x="290" y="170" width="60" height="80" fill="'+teal+'" opacity="0.35"/>'
      +lab(320,44,"tuning fork")+lab(430,180,"water level L", "start")+lab(320,292,"closed tube: first and second resonance");
  }else if(kind==="sonometer"){
    s=line(70,140,520,140,teal)+line(520,140,520,220,mut)
      +box(486,220,68,44,"load")+lab(120,118,"fork")+lab(300,118,"rider")
      +line(150,128,450,128,amb)+lab(300,262,"movable bridge on the ruler, length L");
  }else if(kind==="kundt"){
    s='<rect x="80" y="120" width="480" height="64" rx="32" fill="none" stroke="'+mut+'" stroke-width="2"/>'
      +'<circle cx="180" cy="182" r="7" fill="'+amb+'"/><circle cx="265" cy="182" r="7" fill="'+amb+'"/><circle cx="350" cy="182" r="7" fill="'+amb+'"/><circle cx="435" cy="182" r="7" fill="'+amb+'"/>'
      +lab(320,104,"lycopodium heaps at the nodes")+lab(320,262,"reflector piston + cursors A and B");
  }else if(kind==="microwave"){
    s=box(30,120,120,64,"10.5 GHz sender")
      +'<rect x="250" y="60" width="14" height="80" fill="'+mut+'"/><rect x="250" y="164" width="14" height="80" fill="'+mut+'"/>'
      +box(450,120,140,64,"receiver + meter")+line(150,152,250,152,amb,1)
      +line(264,110,450,140,teal,1)+line(264,194,450,164,teal,1)
      +lab(320,292,"two slits, separation d · track at D = 60 cm");
  }else if(kind==="melde"){
    s=box(30,116,120,72,"50 Hz vibrator")
      +'<path d="M150 152 Q 210 92 270 152 Q 330 212 390 152 Q 450 92 510 152" fill="none" stroke="'+teal+'" stroke-width="2.5"/>'
      +line(510,152,510,220,mut)+box(478,220,64,44,"mass")
      +lab(330,262,"loops n on length L, pulley on the ruler");
  }
  return '<svg viewBox="0 0 640 320" role="img" aria-hidden="true">'+s+'</svg>';
}
function graphSVG4(kind,xlab,ylab){
  var mut="var(--muted)",teal="var(--teal)",amb="var(--amber)",ink="var(--ink)";
  var x0=86,x1=596,y0=34,y1=262;
  function X(t){return (x0+(x1-x0)*t).toFixed(1);}
  function Y(v){return (y1-(y1-y0)*v).toFixed(1);}
  var curve="";
  function path(fn){var d="";for(var i=0;i<=60;i++){var t=i/60;d+=(i?"L":"M")+X(t)+" "+Y(Math.max(0,Math.min(1,fn(t))));}
    return '<path d="'+d+'" fill="none" stroke="'+teal+'" stroke-width="3"/>';}
  if(kind==="line0")curve=path(function(t){return t*0.92;});
  else if(kind==="lineInt")curve=path(function(t){return 0.16+t*0.76;});
  else if(kind==="lineNeg")curve=path(function(t){return 0.92-t*0.8;});
  else if(kind==="peak")curve=path(function(t){return 0.12+0.8*Math.exp(-Math.pow((t-0.34)/0.30,2));});
  else if(kind==="lineC"){
    curve='<line x1="'+X(0.06)+'" y1="'+Y(0.08)+'" x2="'+X(0.94)+'" y2="'+Y(0.92)+'" stroke="'+teal+'" stroke-width="3"/>'
      +line0Axis();
  }
  function line0Axis(){return '<line x1="'+X(0.5)+'" y1="'+y1+'" x2="'+X(0.5)+'" y2="'+y0+'" stroke="'+mut+'" stroke-width="1" stroke-dasharray="4 4"/>'
    +'<line x1="'+x0+'" y1="'+Y(0.5)+'" x2="'+x1+'" y2="'+Y(0.5)+'" stroke="'+mut+'" stroke-width="1" stroke-dasharray="4 4"/>';}
  var slopeTri="";
  if(kind==="line0"||kind==="lineInt"||kind==="lineNeg"){
    var neg=(kind==="lineNeg");
    var yA=neg?0.476:(kind==="lineInt"?0.578:0.506), yB=neg?0.236:(kind==="lineInt"?0.806:0.782);
    slopeTri='<line x1="'+X(0.55)+'" y1="'+Y(yA)+'" x2="'+X(0.85)+'" y2="'+Y(yA)+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<line x1="'+X(0.85)+'" y1="'+Y(yA)+'" x2="'+X(0.85)+'" y2="'+Y(yB)+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<text x="'+X(0.70)+'" y="'+(Y(yA)-8)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Δx</text>'
      +'<text x="'+(X(0.85)-26)+'" y="'+Y((yA+yB)/2)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Δy</text>';
  }
  if(kind==="peak"){
    slopeTri='<line x1="'+X(0.34)+'" y1="'+Y(0.92)+'" x2="'+X(0.34)+'" y2="'+y1+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<text x="'+X(0.34)+'" y="'+(Y(0.92)-10)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Fe-56 peak</text>';
  }
  return '<svg viewBox="0 0 640 330" role="img" aria-hidden="true">'
    +'<line x1="'+x0+'" y1="'+y1+'" x2="'+x1+'" y2="'+y1+'" stroke="'+mut+'" stroke-width="1.8"/>'
    +'<line x1="'+x0+'" y1="'+y1+'" x2="'+x0+'" y2="'+y0+'" stroke="'+mut+'" stroke-width="1.8"/>'
    +'<path d="M'+x1+','+y1+' l-10,-4 v8 Z" fill="'+mut+'"/><path d="M'+x0+','+y0+' l-4,10 h8 Z" fill="'+mut+'"/>'
    +curve+slopeTri
    +'<text x="'+((x0+x1)/2)+'" y="306" font-size="16" font-weight="700" fill="'+ink+'" text-anchor="middle">'+esc(xlab)+'</text>'
    +'<text x="30" y="'+((y0+y1)/2)+'" font-size="16" font-weight="700" fill="'+ink+'" text-anchor="middle" transform="rotate(-90 30 '+((y0+y1)/2)+')">'+esc(ylab)+'</text>'
    +'</svg>';
}
var NW_TH={};












function thDocHTML4(e){
  var en=(typeof LANG!=="undefined"&&LANG==="en");
  var d=NW_TH[e.n][en?"en":"ar"];
  var eqN=0,figN=0;
  function secH(num,title){
    return '<h3 class="thsec-h"><span class="thnum">'+num+'</span><span>'+title+'</span></h3>';
  }
  function figCap(cap){
    figN++;
    return '<figcaption><b>'+(en?"Figure ":"شكل ")+figN+'.</b> '+rich(cap)+'</figcaption>';
  }
  var h='<div class="thdoc">';
  h+='<div class="thdoc-head"><img class="lg-l" src="assets/orb-logo-l.webp" alt="">'
    +'<img class="lg-d" src="assets/orb-logo-d.webp" alt="">'
    +'<div><div class="thdoc-brand">'+esc(en?NW_TH[e.n].brandEn:NW_TH[e.n].brandAr)+'</div>'
    +'<div class="thdoc-title">'+(en?"Experiment ":"تجربة ")+e.n+': '
    +esc(en?((typeof EN_T!=="undefined"&&EN_T[e.n])||e.t):e.t)+'</div></div></div>';
  h+=secH(1,en?"Aim":"الهدف (Aim)")+'<p>'+rich(d.aim)+'</p>';
  h+=secH(2,en?"Tools":"الأدوات (Tools)")+'<ul class="thtools">'
    +d.tools.map(function(t){return '<li>'+rich(t)+'</li>';}).join("")+'</ul>';
  h+=secH(3,en?"Steps":"الخطوات (Steps)")+'<ol class="thsteps thsteps-pilot">'
    +d.steps.map(function(t,i){return '<li><span class="thstep-n">'+(i+1)+'.</span><span class="thstep-t">'+rich(t)+'</span></li>';}).join("")+'</ol>';
  h+='<figure class="thfig2">'+figSVG4(NW_TH[e.n].fig)+figCap(d.figcap)+'</figure>';
  h+=secH(4,en?"Theory":"النظرية (Theory)");
  d.secs.forEach(function(sec,i){
    h+='<h4 class="thsub-h"><span class="thsub-num">4.'+(i+1)+'</span> '+esc(sec[0])+'</h4>';
    sec[1].forEach(function(p){h+='<p>'+rich(p)+'</p>';});
    (sec[2]||[]).forEach(function(tex){eqN++;h+=eqHTML(tex,eqN);});
    if(sec[3])sec[3].forEach(function(p){h+='<p>'+rich(p)+'</p>';});
    if(sec[4])sec[4].forEach(function(tex){eqN++;h+=eqHTML(tex,eqN);});
  });
  h+=secH(5,en?"Experimentally":"عمليًا (Experimentally)");
  d.tabs.forEach(function(tab,ti){
    h+='<p class="thtab-cap"><b>'+(en?"Table ":"جدول ")+(ti+1)+'.</b> '+rich(tab.cap)+'</p>';
    h+='<table class="thtab"><thead><tr>'
      +tab.cols.map(function(c){return '<th>'+rich(c)+'</th>';}).join("")
      +'</tr></thead><tbody>';
    for(var r=0;r<tab.rows;r++){
      h+='<tr>'+tab.cols.map(function(){return '<td></td>';}).join("")+'</tr>';
    }
    h+='</tbody></table>';
    if(tab.note)h+='<p class="thnote">'+rich(tab.note)+'</p>';
  });
  var g=NW_TH[e.n];
  h+='<figure class="thfig2">'
    +graphSVG4(g.graph,en?g.xEn:g.xAr,en?g.yEn:g.yAr)
    +figCap(d.gcap)+'</figure>';
  if(d.gnote)h+='<p>'+rich(d.gnote)+'</p>';
  h+=secH(6,en?"Conclusion":"الاستنتاج (Conclusion)")+'<p>'+rich(d.concl)+'</p>';
  try{
    var entry=(typeof THEORY_LINKS!=="undefined")?THEORY_LINKS[e.n]:null;
    if(entry&&(entry.ar||entry.en)){
      h+='<div class="thpdf-row">';
      if(entry.ar)h+='<a class="btn sm" href="'+esc(entry.ar)+'" target="_blank" rel="noopener">'
        +(en?"Theory PDF (Arabic)":"نظرية PDF (بالعربية)")+'</a>';
      if(entry.en)h+='<a class="btn sm" href="'+esc(entry.en)+'" target="_blank" rel="noopener">'
        +(en?"Theory PDF (English)":"نظرية PDF (بالإنجليزية)")+'</a>';
      h+='</div>';
    }
  }catch(err){/* PDF links are a courtesy, never a blocker */}
  h+='</div>';
  return h;
}
/* ---- catalogue goal corrections: 52 is a calibration line
   and 63 is (2fL)^2 against T in the rooms students enter ---- */
var GOAL_FIX4_AR={
52:"تأريخ عينتين أثريتين مجهولتين بالكربون-14 من خط معايرة تبنيه بنفسك: تسجّل الخلفية والمصراع مغلق أولًا، ثم تقيس القياسيات السبع معلومة العمر كلها بعدّ 600 ثانية لكل واحدة وتطرح الخلفية، وترسم ln المعدل الصافي ضد عمر القياسيات فيخرج خط معايرة ميله سالب ثابت الاضمحلال ومنه عمر النصف. ثم تقيس المجهولتين وتقرأ عمريهما من معدليهما على خطك وتقارنهما بالمقبول، وإكمال موقع واحد يكفي.",
63:"قياس الكثافة الخطية μ لسلك فولاذي بالسونوميتر: تختار شوكة وكتلة معلقة وتضرب الشوكة، وتحرّك الجسر المتحرك على مسطرة المنصة ملليمترًا بملليمتر وأنت تراقب سعة اهتزاز الوتر والراكب الورقي فوقه حتى تبلغ السعة أقصاها ويقفز الراكب، فتقرأ طول الرنين وتسجّله قبل خفوت الصوت. تكرر الصيد لست تركيبات مختلفة على الأقل بينها ثلاث كتل وثلاث شوكات، على أي سلك من ثلاثة أسلاك فولاذية معايرة أقطارها معلنة، وترسم (2fL)² ضد الشد T فيخرج خط مستقيم يمر بالأصل ميله مقلوب الكثافة الخطية، وتستخرج μ وتقارنها بقيمتها التي تُكشف عند الاستخراج."};
var GOAL_FIX4_EN={
52:"To date two unknown archaeological samples by carbon-14 from a calibration line you build yourself: you record the background with the shutter closed first, then measure all seven standards of known age with a 600 s count each and subtract the background, and the graph of ln net rate against standard age is a calibration line whose slope is the negative decay constant, giving the half-life. Then you measure the two unknowns and read their ages from their rates on your line and compare them with the accepted ages, and completing one site is enough.",
63:"To measure the linear density mu of a steel wire with the sonometer: you choose a fork and hanging load and strike the fork, and move the movable bridge along the bench ruler millimetre by millimetre while watching the string amplitude and the paper rider on it until the amplitude peaks and the rider jumps, reading and recording the resonance length before the sound dies. You repeat the hunt for at least six distinct combinations including three loads and three forks, on any of three calibrated steel wires of stated diameters, and the graph of (2fL) squared against tension T is a straight line through the origin whose slope is the reciprocal linear density, giving mu to compare with its value revealed at the extraction."};
try{
  if(typeof CATALOG!=="undefined")CATALOG.forEach(function(e){
    if(GOAL_FIX4_AR[e.n])e.goal=GOAL_FIX4_AR[e.n];
  });
  if(typeof EN_G!=="undefined")Object.keys(GOAL_FIX4_EN).forEach(function(k){
    EN_G[k]=GOAL_FIX4_EN[k];
  });
  if(typeof curExp!=="undefined"&&curExp&&GOAL_FIX4_AR[curExp.n]){
    var gEl=document.getElementById("expGoal");
    if(gEl)gEl.textContent=(typeof LANG!=="undefined"&&LANG==="en")
      ?(EN_G[curExp.n]||curExp.goal):curExp.goal;
  }
}catch(err){/* goal text is a courtesy, never a blocker */}
/* wrap theoryBlock after the heat/magnetism layer: nuclear
   and waves render the new document; all else delegates */
if(typeof theoryBlock==="function"){
  var _nwPrevBlock=theoryBlock;
  theoryBlock=function(e,forPrint){
    if(e&&NW_TH[e.n]){
      try{return thDocHTML4(e);}
      catch(err){return _nwPrevBlock(e,forPrint);}
    }
    return _nwPrevBlock(e,forPrint);
  };
  try{
    if(typeof curExp!=="undefined"&&curExp&&NW_TH[curExp.n]){
      var tb=document.getElementById("theoryBody");
      if(tb)tb.innerHTML=theoryBlock(curExp,false);
    }
    if(typeof renderTheory==="function"){
      var ts=document.getElementById("thSearch");
      renderTheory(ts?ts.value.trim():"");
    }
  }catch(err){/* refresh is a courtesy, never a blocker */}
}
/* ---- whole-site equation sweep (Mohamed, 2026-12-12):
   every equation everywhere must render typeset KaTeX,
   never raw TeX and never fallback text. KaTeX is now
   self-hosted (assets/katex) so it is present from the
   first paint; this sweep is the safety net for any node
   created before a typeset pass owned it, in theories,
   prep, instructions, Orbi, quizzes and extraction. It
   only touches nodes KaTeX has not owned yet, and it
   re-typesets fallback-marked nodes once KaTeX exists. */
function orbEqSweep(){
  if(!window.katex||typeof katex.render!=="function")return;
  var els=document.querySelectorAll(".fxl[data-tex],.th-eq[data-tex]");
  els.forEach(function(el){
    if(el.querySelector(".katex"))return;
    var tex=el.getAttribute("data-tex");
    if(!tex)return;
    var display=el.classList.contains("th-eq");
    var num=el.querySelector(".th-eqn");
    var numHTML=num?num.outerHTML:"";
    try{
      var span=document.createElement("span");
      katex.render(tex,span,{displayMode:display,throwOnError:false,strict:false});
      el.innerHTML=span.innerHTML+numHTML;
      el.setAttribute("data-done","1");
      el.classList.remove("mj-pending");
      if(el.dataset)delete el.dataset.orbTexFixed;
    }catch(err){/* keep the node for the next sweep */}
  });
  var pend=document.querySelectorAll(".mj-pending");
  pend.forEach(function(el){
    if(el.querySelector(".katex")){el.classList.remove("mj-pending");return;}
    var t=(el.textContent||"").trim();
    var m=t.match(/^\\\(([\s\S]*)\\\)$/)||t.match(/^\\\[([\s\S]*)\\\]$/);
    if(!m)return;
    try{
      katex.render(m[1],el,{displayMode:t.charAt(1)==="[",throwOnError:false,strict:false});
      el.classList.remove("mj-pending");
      el.setAttribute("data-done","1");
    }catch(err){/* keep pending for the next sweep */}
  });
}
var _orbEqTimer=null;
function orbEqQueue(){
  if(_orbEqTimer)return;
  _orbEqTimer=setTimeout(function(){_orbEqTimer=null;try{orbEqSweep();}catch(e){}},250);
}
try{
  new MutationObserver(orbEqQueue).observe(document.documentElement,{childList:true,subtree:true});
}catch(e){/* observer is a courtesy; the interval below still runs */}
var _orbEqTries=0;
var _orbEqIv=setInterval(function(){
  _orbEqTries++;
  try{orbEqSweep();}catch(e){}
  if(window.katex&&_orbEqTries>24)clearInterval(_orbEqIv);
  if(_orbEqTries>120)clearInterval(_orbEqIv);
},500);
window.__NW_TH=NW_TH;
window.__orbEqSweep=orbEqSweep;
})();
