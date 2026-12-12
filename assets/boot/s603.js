
"use strict";
/* LAZY SPLIT 2026-12-12: per-experiment theory documents moved to assets/exp/th603-N.js; this shell keeps the renderer and wrapper. */
/* ================================================================
   THEORY CAMPAIGN batch 5 (final) — ELECTRICITY 11, 12, 16, 17,
   18, 19, 26, 27, 50, 61, 76, 77, 78, 79 + ELECTRONICS 29, 30,
   38, 39 + MODERN 33, 34, 35, 37, 51, 53, 54, 55, 56, 57, 58,
   60 + MEASUREMENT 1 (Mohamed, 2026-12-12): every theory
   rewritten in his Internal Friction PDF method, exactly as the
   four earlier batches, completing all 100 theories: 1 Aim,
   2 Tools, 3 Steps, 4 Theory with numbered subsections deriving
   the working equation, captioned apparatus figure,
   5 Experimentally (empty table shape, at least six readings,
   expected graph with titled axes and no stamped points),
   6 Conclusion. Site identity, LaTeX through the app KaTeX
   engine, Arabic and English. PDF links stay secondary under
   the document. Also in this layer: catalogue goals that no
   longer matched the benches students enter (12, 30, 33, 34,
   35, 37, 51, 53, 54, 55, 56, 57, 58, 60) are corrected in
   both languages.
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
function figSVG6(kind){
  var ink="var(--ink)",mut="var(--muted)",teal="var(--teal)",amb="var(--amber)";
  function lab(x,y,t,anchor,c){return '<text x="'+x+'" y="'+y+'" font-size="15" font-weight="700" fill="'+(c||ink)+'" text-anchor="'+(anchor||"middle")+'">'+t+'</text>';}
  function box(x,y,w,h,t){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="none" stroke="'+mut+'" stroke-width="2"/>'+(t?lab(x+w/2,y+h/2+5,t):"");}
  function line(x1,y1,x2,y2,c,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||mut)+'" stroke-width="2"'+(dash?' stroke-dasharray="6 5"':'')+'/>';}
  function meter(cx,cy,r,t){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+teal+'" stroke-width="2.4"/>'+lab(cx,cy+5,t)+line(cx,cy,cx+r*0.55,cy-r*0.6,amb);}
  function res(x,y,w,t){var s=line(x,y,x+14,y,ink);for(var i=0;i<6;i++){s+=line(x+14+i*(w-28)/6,y+(i%2?-11:11),x+14+(i+1)*(w-28)/6,y+(i%2?11:-11),ink);}s+=line(x+w-14,y,x+w,y,ink);return s+(t?lab(x+w/2,y-22,t):"");}
  function batt(x,y,t){return line(x,y-26,x,y+26,ink)+line(x+12,y-14,x+12,y+14,ink)+(t?lab(x+6,y+48,t):"");}
  var s="";
  if(kind==="measure"){
    s=box(30,60,170,54,"ruler · 1 mm")+box(235,60,190,54,"vernier · 0.05 mm")+box(460,60,160,54,"micrometer")
     +box(30,160,170,54,"dial balance")+box(235,160,190,54,"thermometer")+box(460,160,160,54,"cylinder")
     +lab(320,262,"seven stations · three objects each · stopwatch in your hand",null,amb);
  }else if(kind==="ohm"||kind==="power"){
    s=batt(90,150,"DC supply")+line(102,124,102,90)+line(102,90,250,90)+meter(300,90,42,"V")
     +line(342,90,470,90)+res(470,90,110,kind==="ohm"?"R = ?":"lamp")+line(580,90,580,210)+line(580,210,102,210)+line(102,210,102,176)
     +meter(340,210,42,"A")+lab(320,272,kind==="ohm"?"rheostat in series · V against I":"P = V I · P against V²",null,amb);
  }else if(kind==="seriespar"){
    s=batt(80,150,"supply")+res(220,80,110,"R1")+res(220,220,110,"R2")
     +line(92,124,92,80)+line(92,80,220,80)+line(330,80,540,80)+line(540,80,540,220)+line(540,220,330,220)
     +line(220,220,92,220)+line(92,220,92,176)+meter(460,150,42,"A")+lab(320,272,"alone · series · parallel — four slopes",null,amb);
  }else if(kind==="capacitor"){
    s=line(250,60,250,190,teal)+line(285,60,285,190,teal)+lab(267,222,"C = ?")
     +line(250,125,130,125)+batt(110,125,"12 V")+line(285,125,430,125)+res(430,125,110,"10 kΩ")
     +line(540,125,540,230)+line(540,230,130,230)+meter(360,230,40,"V")+lab(320,290,"discharge · ln V against t",null,amb);
  }else if(kind==="kirchhoff"){
    s=batt(90,90,"E1")+res(190,90,100,"R1")+line(290,90,470,90)+lab(470,76,"X",null,amb)
     +line(470,90,470,150)+res(420,190,100,"R2")+line(470,150,470,190)
     +line(470,90,580,90)+line(580,90,580,150)+res(530,190,100,"R3")
     +line(420,230,630,230)+line(90,230,630,230)+line(90,116,90,230)+batt(600,140,"9 V")
     +lab(320,272,"two loops · junction X · I1 against E1",null,amb);
  }else if(kind==="field"){
    s='<rect x="150" y="50" width="340" height="180" fill="none" stroke="'+mut+'" stroke-width="2"/>'
     +line(190,60,190,220,teal)+line(450,60,450,220,amb)+lab(190,42,"plate +")+lab(450,42,"plate −")
     +line(255,60,255,220,mut,1)+line(320,60,320,220,mut,1)+line(385,60,385,220,mut,1)
     +'<circle cx="320" cy="150" r="8" fill="'+amb+'"/>'+lab(320,262,"probe on conductive sheet · equipotentials are vertical",null,amb);
  }else if(kind==="ac"||kind==="rlc"){
    s=box(40,110,150,64,"generator")+line(190,142,270,142)
     +(kind==="rlc"?'<path d="M270 142 q10 -26 20 0 q10 26 20 0 q10 -26 20 0" fill="none" stroke="'+ink+'" stroke-width="2.4"/>'+lab(300,104,"L = ?")+line(330,142,360,142)+line(360,112,360,172,teal)+line(372,112,372,172,teal)+lab(366,196,"C 1.0 µF")+line(372,142,430,142):'<path d="M270 142 q12 -30 24 0 q12 30 24 0 q12 -30 24 0 q12 30 24 0" fill="none" stroke="'+ink+'" stroke-width="2.4"/>'+lab(318,104,"coil L = ?")+line(366,142,430,142))
     +res(430,142,100,"sense 10 Ω")+line(530,142,580,142)+box(430,30,190,60,"oscilloscope CH1·CH2")
     +lab(320,262,kind==="ac"?"Z² against f²":"sweep f · hunt the resonance peak",null,amb);
  }else if(kind==="diode"){
    s=batt(90,150,"supply 0–3 V")+line(102,124,102,90)+line(102,90,280,90)
     +'<path d="M280 68 L280 112 L322 90 Z" fill="none" stroke="'+teal+'" stroke-width="2.4"/>'+line(322,68,322,112,teal)+lab(301,140,"diode")
     +line(322,90,420,90)+res(420,90,100,"47 Ω")+line(520,90,520,210)+line(520,210,102,210)+line(102,210,102,176)
     +meter(310,210,40,"mA")+lab(320,272,"forward knee · reverse blocking",null,amb);
  }else if(kind==="logic"){
    s=box(230,80,180,110,"sealed gate ?")+line(120,110,230,110)+line(120,160,230,160)
     +lab(105,115,"A","end")+lab(105,165,"B","end")+line(410,135,510,135)+'<circle cx="545" cy="135" r="30" fill="none" stroke="'+amb+'" stroke-width="2.6"/>'+lab(545,140,"Y")
     +lab(320,240,"truth table first · then the transfer curve",null,amb);
  }else if(kind==="transistor"){
    s=line(320,60,320,220,ink)+line(200,120,320,120)+lab(185,125,"Ib","end")
     +line(320,95,450,60)+line(450,60,450,40)+lab(450,30,"Ic · collector")
     +line(320,185,450,225)+lab(465,230,"emitter","start")+lab(320,262,"common emitter · Ic against Ib",null,amb);
  }else if(kind==="ldr"){
    s='<circle cx="130" cy="130" r="34" fill="none" stroke="'+amb+'" stroke-width="2.6"/>'+lab(130,196,"lamp")
     +line(180,110,430,110,amb,1)+line(180,150,430,150,amb,1)
     +box(430,95,130,70,"LDR")+line(90,240,560,240,mut)+lab(320,272,"drag the lamp · distance d on the rail",null,amb);
  }else if(kind==="photo"){
    s=box(40,105,150,60,"source f")+line(190,135,300,135,amb)+line(300,80,300,190,teal)+lab(300,222,"photocathode")
     +line(430,80,430,190,mut)+lab(430,222,"collector")+meter(530,135,42,"µA")
     +lab(320,262,"raise retarding voltage until current is zero",null,amb);
  }else if(kind==="em"){
    s='<circle cx="320" cy="140" r="78" fill="none" stroke="'+teal+'" stroke-width="2.6"/>'
     +'<circle cx="320" cy="140" r="46" fill="none" stroke="'+amb+'" stroke-width="2" stroke-dasharray="6 5"/>'
     +lab(320,140,"beam circle D")+box(40,105,130,60,"electron gun")
     +lab(320,262,"Helmholtz coils · B stated per ampere",null,amb);
  }else if(kind==="franck"){
    s=box(70,90,180,110,"Hg tube · oven")+line(250,145,400,145)+meter(470,145,44,"I")
     +lab(320,250,"accelerating voltage 0–15 V · peaks every 4.9 V",null,amb);
  }else if(kind==="bohr"){
    s=box(40,110,150,60,"H2 tube")+line(190,140,290,140,amb)+'<rect x="290" y="80" width="14" height="120" fill="none" stroke="'+teal+'" stroke-width="2.4"/>'
     +lab(297,232,"grating")+line(304,140,520,80,amb)+line(304,140,520,140,amb)+line(304,140,520,200,amb)
     +lab(540,84,"Hγ","start")+lab(540,144,"Hβ","start")+lab(540,204,"Hα","start")
     +lab(320,272,"telescope arm · angle θ per line and order",null,amb);
  }else if(kind==="galv"){
    s='<circle cx="320" cy="135" r="86" fill="none" stroke="'+teal+'" stroke-width="2.6"/>'
     +line(320,135,380,80,amb)+lab(320,160,"G")+lab(320,248,"centre-zero · 50 divisions · k µA/div",null,amb);
  }else if(kind==="xrd"){
    s=box(40,110,140,60,"X-ray tube")+line(180,140,300,140,amb)+'<circle cx="320" cy="140" r="20" fill="none" stroke="'+teal+'" stroke-width="2.4"/>'
     +lab(320,190,"powder")+line(340,140,520,70,amb)+line(340,140,520,140,amb)+line(340,140,520,210,amb)
     +lab(540,74,"ring","start")+lab(320,262,"detector arm · read 2θ at each ring peak",null,amb);
  }else if(kind==="photon"){
    s=box(30,110,140,60,"photon source")+line(170,140,280,140,amb)+line(280,70,280,210,ink)
     +lab(280,242,"double slit")+line(280,120,500,90,amb,1)+line(280,160,500,190,amb,1)
     +line(510,60,510,220,ink)+lab(510,252,"screen")+lab(395,262,"dots accumulate · peaks −3 to +3",null,amb);
  }else if(kind==="ediff"){
    s=box(30,110,140,60,"electron gun")+line(170,140,300,140,teal)+'<circle cx="320" cy="140" r="18" fill="none" stroke="'+teal+'" stroke-width="2.4"/>'
     +lab(320,190,"foil")+line(338,140,520,80,amb)+line(338,140,520,200,amb)
     +line(530,60,530,220,ink)+lab(530,252,"screen")+lab(320,272,"ring diameter D against voltage",null,amb);
  }else if(kind==="compton"){
    s=box(30,110,150,60,"X-ray source")+line(180,140,310,140,amb)+'<rect x="310" y="105" width="26" height="70" fill="none" stroke="'+teal+'" stroke-width="2.4"/>'
     +lab(323,205,"graphite")+line(336,140,520,75,amb)+box(500,40,120,54,"analyser")
     +lab(320,262,"scattering angle θ · scattered wavelength",null,amb);
  }else if(kind==="super"){
    s=box(70,90,200,110,"cryostat")+lab(170,230,"sample")+meter(420,110,42,"Ω")+meter(540,110,42,"B")
     +lab(320,262,"cool through Tc · resistance falls to zero",null,amb);
  }else if(kind==="stm"){
    s=line(320,40,320,150,ink)+'<path d="M306 150 L334 150 L320 178 Z" fill="none" stroke="'+amb+'" stroke-width="2.4"/>'
     +lab(360,120,"tip","start")+line(150,215,490,215,teal)+lab(320,248,"conducting surface")
     +lab(320,282,"gap z in picometres · tunnelling current I",null,amb);
  }else if(kind==="nano"){
    s=box(30,110,130,60,"laser 532 nm")+line(160,140,300,140,amb)+'<rect x="300" y="85" width="60" height="110" fill="none" stroke="'+teal+'" stroke-width="2.4"/>'
     +lab(330,225,"cuvette")+line(360,140,520,80,amb)+box(490,40,140,54,"correlator")
     +lab(320,262,"detector angle θ · decay rate Γ",null,amb);
  }else if(kind==="entangle"){
    s=box(245,105,150,70,"pair source")+line(245,140,150,140,teal)+line(395,140,490,140,teal)
     +'<circle cx="110" cy="140" r="42" fill="none" stroke="'+teal+'" stroke-width="2.4"/>'+lab(110,145,"A")
     +'<circle cx="530" cy="140" r="42" fill="none" stroke="'+amb+'" stroke-width="2.4"/>'+lab(530,145,"B")
     +lab(320,240,"analysers at CHSH settings · coincidence counts",null,amb);
  }else if(kind==="bridge"){
    s=line(320,60,170,150)+line(320,60,470,150)+line(170,150,320,240)+line(470,150,320,240)
     +res(215,88,90,"R1")+res(375,88,90,"R2")+res(215,185,90,"Rx = ?")+res(375,185,90,"R3 decade")
     +line(170,150,470,150,mut,1)+meter(320,150,34,"G")+lab(320,282,"balance until the needle rests at zero",null,amb);
  }else if(kind==="electrochem"){
    s='<path d="M220 70 L220 220 L420 220 L420 70" fill="none" stroke="'+mut+'" stroke-width="2.4"/>'
     +'<rect x="222" y="120" width="196" height="98" fill="'+teal+'" opacity="0.25"/>'
     +line(275,60,275,190,amb)+line(365,60,365,190,mut)+lab(275,245,"cathode")+lab(365,245,"anode")
     +meter(110,130,42,"A")+lab(520,130,"balance",null,ink)+lab(320,282,"weigh · pass charge Q = I t · reweigh",null,amb);
  }else if(kind==="conduct"){
    s='<path d="M240 70 L240 220 L400 220 L400 70" fill="none" stroke="'+mut+'" stroke-width="2.4"/>'
     +'<rect x="242" y="125" width="156" height="93" fill="'+teal+'" opacity="0.25"/>'
     +line(290,60,290,185,ink)+line(350,60,350,185,ink)+lab(320,250,"conductivity cell")
     +meter(120,130,42,"Ω")+lab(520,130,"thermometer")+lab(320,288,"calibrate · dilute · measure",null,amb);
  }else if(kind==="leadacid"){
    s='<rect x="200" y="80" width="240" height="140" fill="none" stroke="'+mut+'" stroke-width="2.4"/>'
     +'<rect x="202" y="120" width="236" height="98" fill="'+amb+'" opacity="0.22"/>'
     +line(260,70,260,200,ink)+line(380,70,380,200,mut)+lab(260,248,"Pb")+lab(380,248,"PbO2")
     +lab(320,288,"hydrometer density · terminal voltage under load",null,amb);
  }else if(kind==="avometer"){
    s='<circle cx="320" cy="140" r="92" fill="none" stroke="'+teal+'" stroke-width="2.6"/>'
     +line(320,140,385,95,amb)+lab(320,175,"Ω scale")+lab(320,262,"zero the probes · choose the multiplier range",null,amb);
  }
  return '<svg viewBox="0 0 640 300" role="img" aria-hidden="true">'+s+'</svg>';
}
function graphSVG6(kind,xlab,ylab){
  var mut="var(--muted)",teal="var(--teal)",amb="var(--amber)",ink="var(--ink)";
  var x0=86,x1=596,y0=34,y1=262;
  function X(t){return (x0+(x1-x0)*t).toFixed(1);}
  function Y(v){return (y1-(y1-y0)*v).toFixed(1);}
  var curve="";
  function path(fn,c){var d="";for(var i=0;i<=80;i++){var t=i/80;d+=(i?"L":"M")+X(t)+" "+Y(Math.max(0,Math.min(1,fn(t))));}
    return '<path d="'+d+'" fill="none" stroke="'+(c||teal)+'" stroke-width="3"/>';}
  if(kind==="line0")curve=path(function(t){return t*0.92;});
  else if(kind==="lineInt")curve=path(function(t){return 0.2+t*0.72;});
  else if(kind==="lineNeg")curve=path(function(t){return 0.92-t*0.8;});
  else if(kind==="lineCross")curve=path(function(t){return -0.25+t*1.15;});
  else if(kind==="multi")curve=path(function(t){return t*0.92;})+path(function(t){return t*0.55;},amb)+path(function(t){return t*0.3;},mut);
  else if(kind==="peak")curve=path(function(t){return 0.12+0.8*Math.exp(-Math.pow((t-0.5)/0.16,2));});
  else if(kind==="diode")curve=path(function(t){return 0.02+0.93/(1+Math.exp(-(t-0.62)/0.055));});
  else if(kind==="sigmoid")curve=path(function(t){return 0.04+0.92/(1+Math.exp(-(t-0.5)/0.07));});
  else if(kind==="stepDown")curve=path(function(t){return 0.06+0.86/(1+Math.exp(-(t-0.5)/0.045));});
  else if(kind==="peaks")curve=path(function(t){return 0.18+0.62*Math.pow(Math.max(0,Math.sin(t*Math.PI*3.2)),1.4)*(0.55+0.45*t);});
  else if(kind==="cos")curve=path(function(t){return 0.5+0.42*Math.cos((t-0.5)*Math.PI*1.6);});
  else if(kind==="mean")curve=path(function(){return 0.55;},amb);
  var slopeTri="";
  if(kind==="line0"||kind==="lineInt"){
    var yA=(kind==="lineInt"?0.596:0.506),yB=(kind==="lineInt"?0.812:0.782);
    slopeTri='<line x1="'+X(0.55)+'" y1="'+Y(yA)+'" x2="'+X(0.85)+'" y2="'+Y(yA)+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<line x1="'+X(0.85)+'" y1="'+Y(yA)+'" x2="'+X(0.85)+'" y2="'+Y(yB)+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<text x="'+X(0.70)+'" y="'+(Y(yA)-8)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Δx</text>'
      +'<text x="'+(X(0.85)-26)+'" y="'+Y((yA+yB)/2)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Δy</text>';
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
var EM_TH={};































function thDocHTML6(e){
  var en=(typeof LANG!=="undefined"&&LANG==="en");
  var d=EM_TH[e.n][en?"en":"ar"];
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
    +'<div><div class="thdoc-brand">'+esc(en?EM_TH[e.n].brandEn:EM_TH[e.n].brandAr)+'</div>'
    +'<div class="thdoc-title">'+(en?"Experiment ":"تجربة ")+e.n+': '
    +esc(en?((typeof EN_T!=="undefined"&&EN_T[e.n])||e.t):e.t)+'</div></div></div>';
  h+=secH(1,en?"Aim":"الهدف (Aim)")+'<p>'+rich(d.aim)+'</p>';
  h+=secH(2,en?"Tools":"الأدوات (Tools)")+'<ul class="thtools">'
    +d.tools.map(function(t){return '<li>'+rich(t)+'</li>';}).join("")+'</ul>';
  h+=secH(3,en?"Steps":"الخطوات (Steps)")+'<ol class="thsteps thsteps-pilot">'
    +d.steps.map(function(t,i){return '<li><span class="thstep-n">'+(i+1)+'.</span><span class="thstep-t">'+rich(t)+'</span></li>';}).join("")+'</ol>';
  h+='<figure class="thfig2">'+figSVG6(EM_TH[e.n].fig)+figCap(d.figcap)+'</figure>';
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
  var g=EM_TH[e.n];
  h+='<figure class="thfig2">'
    +graphSVG6(g.graph,en?g.xEn:g.xAr,en?g.yEn:g.yAr)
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
/* ---- catalogue goal corrections: goals that no longer matched
   the benches students enter, in both languages ---- */
var GOAL_FIX6_AR={
12:"إثبات قانوني التوصيل من قياساتك أنت: تقيس مقاومتين مخفيتين كل وحدها بطريقة قانون أوم، ثم الزوج على التوالي، ثم على التوازي، وموضع الوصلة النحاسية هو التوصيلة. عند كل توصيلة تقرأ إبرتي الفولتميتر والأميتر وتكتبهما عند ثلاثة إعدادات على الأقل، فتخرج أربع مقاومات من أربعة ميول، وتقارن كلية التوالي بمجموع ميلَيك الفرديين وكلية التوازي بحاصل ضربهما على مجموعهما. ثلاثة أزواج عينات، وإكمال أي زوج يحقق الهدف.",
30:"بوابة منطقية واحدة مخبأة في صندوق مختوم على مصدر معلن 5 V: تضبط تركيبات المدخلين الأربع بمفتاحي التبديل وتبني جدول الحقيقة من المصباح والفولتميتر فتسمي البوابة من صفوفك، ثم تمسح جهد المدخل الأول من صفر إلى 5 V بخطوات 0.5 V والمدخل الثاني مثبت على قيمة تختارها، وتسجل جهد الخرج عند كل خطوة، فمماس انتقال منحنى النقل يحدد جهد العتبة المنطقية وميله كسب الانتقال. ثلاثة صناديق مختومة، وإكمال أي صندوق يحقق الهدف.",
33:"قياس ثابت بلانك h ودالة شغل معدن كاثود ضوئي من قياساتك أنت: ثمانية مصادر معلنة التردد على عجلة مرشحات تديرها بيدك، وعند كل مصدر باعث ترفع جهد الإعاقة ببكرته حتى يصفر التيار الضوئي فتقرأ الفولتميتر وتكتب جهد الإيقاف، والمصدر تحت العتبة لا انبعاث منه وصفّه مستبعد وسببه مسمّى. ستة مصادر باعثة محسوبة على الأقل، وميل خط جهد الإيقاف ضد التردد في شحنة الإلكترون هو ثابت بلانك، ومقطعه يعطي دالة الشغل. ثلاث عينات معادن، وإكمال أي واحدة يحقق الهدف.",
34:"قياس نسبة شحنة الإلكترون إلى كتلته e/m من قياساتك أنت: عينة تيار ملفات تجعل ملفي هلمهولتز يولدان مجالًا معلومًا من الثابت المعلن 0.80 mT/A، وتضبط جهد التسريع بيدك وتقرأ الفولتميتر وقطر دائرة الشعاع على مسطرة الأنبوبة وتكتبهما عند ستة جهود على الأقل تمتد 120 V على الأقل. رسم مربع نصف القطر ضد الجهد عند المجال الثابت ميله يعطي النسبة، تقارنها بالمقبولة. ثلاث عينات تيار ملفات، وإكمال أي واحدة يحقق الهدف.",
35:"قياس طاقة إثارة ذرة الزئبق من قياساتك أنت: أنبوبة زئبق في فرنها، وتضبط جهد التسريع بيدك بخطوات دقيقة وتقرأ تيار المجمّع وتكتبه عند ثماني عشرة نقطة على الأقل تمتد 13 V على الأقل وتشمل قمتي تيار وهبوطًا حقيقيًا بينهما. رسم التيار ضد الجهد قممه تُعلَّم من بياناتك نفسها، ومتوسط التباعد بين القمم المتتالية بالفولت هو طاقة الإثارة بالإلكترون فولت، تقارنها بالمقبولة 4.9 eV. ثلاث أنابيب عينات، وإكمال أي واحدة يحقق الهدف.",
37:"قياس ثابت ريدبرغ R من قياساتك أنت: أنبوبة تفريغ هيدروجين تغذي مطياف محزز معلن كثافته 600 خط في المليمتر، وتختار خط بالمر ورتبة حيود وتسحب ذراع التلسكوب بيدك حتى يجلس الخط على الشعيرة، وتقرأ زاوية الورنية وتكتبها عند ست قراءات خط ورتبة على الأقل من الثمانية المتاحة. رسم مقلوب الطول الموجي ضد عامل بالمر خط مار بالأصل ميله ثابت ريدبرغ، تقارنه بالمقبول. ثلاث عينات محزز، وإكمال أي واحدة يحقق الهدف.",
51:"قياس ثابت الشبيكة a لمسحوق بلوري مكعب مجهول من قياساتك أنت: تركّب عينة مسحوق وتشغّل أنبوبة الأشعة السينية بطول موجي معلن 0.154 nm، وتسحب ذراع الكاشف بيدك حول مقياس الزوايا حتى تبلغ شدة كل حلقة من الحلقات الست قمتها، وتقرأ زاوية 2θ وتكتبها. رسم مربع جيب نصف الزاوية ضد مجموع مربعات مؤشرات الحلقة خط مار بالأصل ميله يعطي ثابت الشبيكة، تقارنه بالمقبول. ثلاث عينات مسحوق، وإكمال أي واحدة يحقق الهدف.",
53:"قياس الطول الموجي لمصدر فوتونات مفردة من تداخله مع نفسه: تباعد شقين معلن 0.25 mm وبعد شاشة معلن 1.00 m، وتشغّل المصدر وتتراكم الفوتونات جولة بعد جولة على شاشة الكاشف حتى ثلاث جولات تراكم على الأقل، ثم تقيس مواضع القمم المضيئة للرتب من سالب ثلاث إلى موجب ثلاث على مسطرة الشاشة وتكتبها، ست قمم محسوبة على الأقل. رسم موضع القمة ضد رتبتها ميله تباعد الهدب، ومنه والتباعد والبعد المعلنين الطول الموجي تقارنه بالمقبول. ثلاث عينات مصادر، وإكمال أي واحدة يحقق الهدف.",
54:"التحقق من فرضية دي برولي وقياس تباعد مستويات رقاقة بلورية من قياساتك أنت: تشغّل مدفع الإلكترونات وبعد شاشة معلن 135 mm، وتضبط جهد التسريع بيدك وتقرأ الكيلوفولتميتر وقطر حلقة الحيود الرئيسية على مسطرة الشاشة وتكتبهما عند ستة جهود على الأقل تمتد 2 kV على الأقل. رسم مربع قطر الحلقة ضد مقلوب الجهد خط مار بالأصل ميله يعطي تباعد المستويات، تقارنه بالمقبول للهدف. ثلاث رقائق عينات، وإكمال أي واحدة يحقق الهدف.",
55:"قياس طول موجة كومبتون من انزياح الطول الموجي لأشعة سينية تتشتت عن الجرافيت: تشغّل مصدر أشعة سينية طوله الموجي معلن، وتسحب ذراع الكاشف بيدك إلى ست زوايا تشتت على الأقل تمتد في (1 ناقص cos θ) بمقدار 1.2 على الأقل، وتقرأ الطول الموجي المشتت على شاشة المحلل البلوري وتكتبه عند كل زاوية. ميل خط الانزياح ضد (1 ناقص cos θ) المار بالأصل هو طول موجة كومبتون المقاس، تقارنه بالمقبول 2.43 pm. ثلاث عينات مصادر، وإكمال أي واحدة يحقق الهدف.",
56:"قياس الحرارة الحرجة Tc لعينة فائقة التوصيل من منحنى مقاومتها الذي ترسمه بنفسك وإثبات طرد المجال بقراءات مجسك: تشغّل وحدة تحكم المبرد وتضبط الحرارة ببكرتها، وتقرأ الترمومتر والأومميتر ومجس المجال وتكتب القراءات الثلاث عند ثماني حرارات على الأقل تمتد عبر الانتقال بصفوف جيدة أسفله وأعلاه. حرارة منتصف هبوط المقاومة على منحنى قراءاتك هي الحرارة الحرجة، وهبوط قراءة مجس المجال أسفل الانتقال يثبت طرد مايسنر، وتقارن الحرجة بالمقبولة. ثلاث عينات، وإكمال أي واحدة يحقق الهدف.",
57:"قياس ارتفاع حاجز سطح موصل من اضمحلال تيار النفق مع فجوة الطرف: تشغّل وحدة تحكم المجهر وتقرّب الطرف وتضبط فجوته بالبيكومتر بيدك عند جهد انحياز ثابت معلن 0.50 V، وتقرأ تيار النفق على الشاشة وتكتبه عند ست فجوات مختلفة على الأقل تمتد 100 pm على الأقل. ميل خط لوغاريتم التيار ضد الفجوة يعطي ثابت الاضمحلال ومنه ارتفاع الحاجز، تقارنه بالمقبول. ثلاث عينات أسطح، وإكمال أي واحدة يحقق الهدف.",
58:"قياس حجم جسيمات نانوية بتشتت الضوء الديناميكي من قياساتك أنت: ليزر معلن 532 nm ومعامل انكسار وحرارة ولزوجة معلنة، وتشغّل الليزر وتسحب ذراع الكاشف بيدك إلى ست زوايا تشتت على الأقل تمتد 60 درجة على الأقل، وتقرأ معدل اضمحلال الارتباط على شاشة المترابط وتكتبه عند كل زاوية. ميل خط المعدل ضد مربع متجه التشتت هو معامل الانتشار، ومنه نصف قطر الجسيم بعلاقة ستوكس أينشتاين تقارنه بالمقبول. ثلاث عينات معلقات، وإكمال أي واحدة يحقق الهدف.",
60:"إجراء اختبار بل كامل بخطة CHSH من عدّاتك أنت: تشغّل مصدر أزواج متشابكة وتضبط زاويتَي المحللين بيدك عند الإعدادات الستة عشر المعلنة، أ عند صفر و45 درجة وب عند 22.5 و67.5 درجة وعمودياتها، وتقرأ عداد التوافق على فترة معلنة 20 ثانية وتكتب العدّ عند كل إعداد. من عدّاتك تخرج قيم الارتباط الأربع ثم قيمتك S بعلامات CHSH، وتحكم إن تجاوزت الحد الكلاسيكي 2 الذي لا تستطيع أي قصة متغيرات خفية محلية تخطيه. ثلاث عينات مصادر، وإكمال أي واحدة يحقق الهدف."};
var GOAL_FIX6_EN={
12:"To prove the two connection laws from your own measurements: you measure two hidden resistors each alone by the Ohm's law method, then the pair in series, then in parallel, the brass link position being the connection. At every connection you read the voltmeter and ammeter needles and type them at at least three settings, giving four resistances from four slopes; you compare the series total with the sum of your own individual slopes and the parallel total with their product over their sum. Three resistor pairs, and completing any pair meets the goal.",
30:"One logic gate hidden in a sealed box on a stated 5 V supply: you set the four input combinations with the toggle switches and build the truth table from the lamp and voltmeter, naming the gate from your rows, then sweep input A voltage from zero to 5 V in 0.5 V steps with input B held at a value you choose, recording the output voltage at every step, so the transfer curve's transition tangent fixes the logic threshold voltage and its slope the transition gain. Three sealed boxes, and completing any box meets the goal.",
33:"To measure Planck's constant h and a photocathode metal's work function from your own measurements: eight stated sources on a filter wheel you turn by hand, and at each emitting source you raise the retarding voltage with its knob until the photocurrent falls to zero, read the voltmeter and type the stopping voltage; a below-threshold source gives no emission and its row is excluded with its cause named. At least six counted emitting sources, and the slope of stopping voltage against frequency times the electron charge is Planck's constant, its intercept giving the work function. Three metal samples, and completing any one meets the goal.",
34:"To measure the electron charge-to-mass ratio e/m from your own measurements: a coil-current sample makes the Helmholtz coils produce a known field from the stated bench constant 0.80 mT/A, you set the accelerating voltage by hand and read the voltmeter and beam circle diameter on the tube ruler and type them at at least six voltages spanning at least 120 V. The slope of radius squared against voltage at the fixed field gives the ratio, compared with the accepted value. Three coil-current samples, and completing any one meets the goal.",
35:"To measure the mercury atom excitation energy from your own measurements: a mercury tube in its oven, you set the accelerating voltage by hand in fine steps and read the collector current and type it at at least eighteen points spanning at least 13 V and including two current peaks with a real dip between them. The current against voltage graph has its peaks marked from your own data, and the mean spacing of successive peaks in volts is the excitation energy in electron volts, compared with the accepted 4.9 eV. Three tube samples, and completing any one meets the goal.",
37:"To measure the Rydberg constant R from your own measurements: a hydrogen discharge tube feeds a grating spectrometer of stated density 600 lines per millimetre, you choose a Balmer line and diffraction order and drag the telescope arm by hand until the line sits on the crosshair, and read the vernier angle and type it at at least six line and order readings of the eight available. The graph of inverse wavelength against the Balmer factor is a line through the origin whose slope is the Rydberg constant, compared with the accepted value. Three grating samples, and completing any one meets the goal.",
51:"To measure the lattice constant a of an unknown cubic crystal powder from your own measurements: you fit a powder sample and switch the X-ray tube on at a stated wavelength 0.154 nm, drag the detector arm by hand around the goniometer until each of the six rings' intensity peaks, and read the 2-theta angle and type it. The graph of sine squared of half the angle against the ring's sum of squared indices is a line through the origin whose slope gives the lattice constant, compared with the accepted value. Three powder samples, and completing any one meets the goal.",
53:"To measure a single-photon source's wavelength from its self-interference: a stated slit separation 0.25 mm and stated screen distance 1.00 m, you switch the source on and accumulate photons run by run on the detector screen to at least three accumulation runs, then measure the bright-peak positions for orders minus three to plus three on the screen ruler and type them, at least six counted peaks. The slope of peak position against order is the fringe spacing, and from it and the stated separation and distance the wavelength is compared with the accepted value. Three source samples, and completing any one meets the goal.",
54:"To test the de Broglie hypothesis and measure a crystalline foil's plane spacing from your own measurements: you switch the electron gun on with a stated screen distance 135 mm, set the accelerating voltage by hand and read the kilovoltmeter and main diffraction ring diameter on the screen ruler and type them at at least six voltages spanning at least 2 kV. The graph of ring diameter squared against inverse voltage is a line through the origin whose slope gives the plane spacing, compared with the target's accepted value. Three foil samples, and completing any one meets the goal.",
55:"To measure the Compton wavelength from the wavelength shift of X-rays scattering off graphite: you switch an X-ray source of stated wavelength on, drag the detector arm by hand to at least six scattering angles spanning at least 1.2 in (1 minus cos theta), and read the scattered wavelength on the crystal analyser display and type it at each angle. The slope of the shift against (1 minus cos theta) line through the origin is the measured Compton wavelength, compared with the accepted 2.43 pm. Three source samples, and completing any one meets the goal.",
56:"To measure a superconducting sample's critical temperature Tc from its resistance curve that you plot yourself and prove field expulsion with your probe readings: you switch the cryostat controller on and set the temperature with its knob, and read thermometer, ohmmeter and field probe and type all three at at least eight temperatures spanning the transition with rows well below and well above it. The midpoint temperature of the resistance drop on your readings curve is the critical temperature, and the field-probe reading's fall below the transition proves Meissner expulsion, the critical temperature compared with the accepted value. Three samples, and completing any one meets the goal.",
57:"To measure a conducting surface's barrier height from the decay of tunnelling current with tip gap: you switch the microscope controller on, approach the tip and set its gap in picometres by hand at a stated fixed bias 0.50 V, and read the tunnelling current on the display and type it at at least six different gaps spanning at least 100 pm. The slope of the logarithm of current against gap gives the decay constant and from it the barrier height, compared with the accepted value. Three surface samples, and completing any one meets the goal.",
58:"To measure nanoparticle size by dynamic light scattering from your own measurements: a stated 532 nm laser with stated refractive index, temperature and viscosity, you switch the laser on and drag the detector arm by hand to at least six scattering angles spanning at least 60 degrees, and read the correlation decay rate on the correlator display and type it at each angle. The slope of rate against scattering-vector squared is the diffusion coefficient, and from it the particle radius by Stokes-Einstein is compared with the accepted value. Three suspension samples, and completing any one meets the goal.",
60:"To run a complete Bell test on the CHSH plan from your own counts: you switch an entangled-pair source on and set the analyser angles by hand at the sixteen stated settings, A at zero and 45 degrees and B at 22.5 and 67.5 degrees and their perpendiculars, and read the coincidence counter over the stated 20 second interval and type the count at each setting. From your counts come the four correlation values and then your S value with the CHSH signs, and you judge whether it passes the classical bound 2 that no local hidden-variable story can exceed. Three source samples, and completing any one meets the goal."};
try{
  if(typeof CATALOG!=="undefined")CATALOG.forEach(function(e){
    if(GOAL_FIX6_AR[e.n])e.goal=GOAL_FIX6_AR[e.n];
  });
  if(typeof EN_G!=="undefined")Object.keys(GOAL_FIX6_EN).forEach(function(k){
    EN_G[k]=GOAL_FIX6_EN[k];
  });
  if(typeof curExp!=="undefined"&&curExp&&GOAL_FIX6_AR[curExp.n]){
    var gEl=document.getElementById("expGoal");
    if(gEl)gEl.textContent=(typeof LANG!=="undefined"&&LANG==="en")
      ?(EN_G[curExp.n]||curExp.goal):curExp.goal;
  }
}catch(err){/* goal text is a courtesy, never a blocker */}
/* wrap theoryBlock after the fluids/matter/mechanics layer:
   electricity, electronics, modern and measurement render the
   new document; all else delegates. This completes 100. */
if(typeof theoryBlock==="function"){
  var _emPrevBlock=theoryBlock;
  theoryBlock=function(e,forPrint){
    if(e&&EM_TH[e.n]){
      try{return thDocHTML6(e);}
      catch(err){return _emPrevBlock(e,forPrint);}
    }
    return _emPrevBlock(e,forPrint);
  };
  try{
    if(typeof curExp!=="undefined"&&curExp&&EM_TH[curExp.n]){
      var tb=document.getElementById("theoryBody");
      if(tb)tb.innerHTML=theoryBlock(curExp,false);
    }
    if(typeof renderTheory==="function"){
      var ts=document.getElementById("thSearch");
      renderTheory(ts?ts.value.trim():"");
    }
  }catch(err){/* refresh is a courtesy, never a blocker */}
}
window.__EM_TH=EM_TH;
})();
