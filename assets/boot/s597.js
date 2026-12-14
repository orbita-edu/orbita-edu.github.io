
"use strict";
/* LAZY SPLIT 2026-12-12: per-experiment theory documents moved to assets/exp/th597-N.js; this shell keeps the renderer and wrapper. */
/* ================================================================
   THEORY CAMPAIGN batch 1 — OPTICS 23 theories in the Internal
   Friction PDF method (see the style block above). This layer
   wraps theoryBlock LAST: the 23 optics experiments render the
   new document in Arabic and English, on the experiment prep
   screen, in the theory catalogue and in print; every other
   experiment delegates to the previous renderer untouched.
   Equations are LaTeX: inline $...$ spans go through the app
   .fxl KaTeX pass, display equations through the observer
   below, numbered (1), (2), ... like the PDF.
   ================================================================ */
(function(){
var OPT_FIG={
31:"film",32:"wedge",40:"polarizer",45:"doubleslit",46:"grating",47:"lasercoh",
48:"fibre",62:"prism",83:"lens",84:"lenspair",85:"concave",86:"apparent",
87:"polarimeter",88:"singleslit",92:"michelson",93:"fabryperot",94:"plate",
95:"newton",96:"airy",97:"biprism",98:"lloyd",99:"brewster",100:"spectrometer"};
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
function figSVG2(kind){
  var ink="var(--ink)",mut="var(--muted)",teal="var(--teal)",amb="var(--amber)";
  function ray(x1,y1,x2,y2,c,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||amb)+'" stroke-width="2.2"'+(dash?' stroke-dasharray="5 4"':'')+'/>';}
  function lab(x,y,t,anchor,c){return '<text x="'+x+'" y="'+y+'" font-size="15" font-weight="700" fill="'+(c||ink)+'" text-anchor="'+(anchor||"middle")+'">'+t+'</text>';}
  function box(x,y,w,h,t){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="var(--surface2)" stroke="'+mut+'" stroke-width="1.6"/>'+(t?lab(x+w/2,y+h/2+5,t):"");}
  function lens(x,y,h,conv){
    var d=conv?("M"+x+","+(y-h/2)+" Q"+(x+16)+","+y+" "+x+","+(y+h/2)+" Q"+(x-16)+","+y+" "+x+","+(y-h/2)+" Z")
              :("M"+(x-11)+","+(y-h/2)+" Q"+x+","+y+" "+(x-11)+","+(y+h/2)+" L"+(x+11)+","+(y+h/2)+" Q"+x+","+y+" "+(x+11)+","+(y-h/2)+" Z");
    return '<path d="'+d+'" fill="rgba(47,212,167,.16)" stroke="'+teal+'" stroke-width="2.2"/>';
  }
  function screen(x,y,h){return '<line x1="'+x+'" y1="'+(y-h/2)+'" x2="'+x+'" y2="'+(y+h/2)+'" stroke="'+ink+'" stroke-width="4"/>';}
  function fringes(x,y,n,gap,w){
    var s="";for(var i=0;i<n;i++){var yy=y+(i-(n-1)/2)*gap;
      s+='<line x1="'+(x-w/2)+'" y1="'+yy+'" x2="'+(x+w/2)+'" y2="'+yy+'" stroke="'+amb+'" stroke-width="3.4" opacity="'+(1-Math.abs(i-(n-1)/2)/(n/2+0.6)).toFixed(2)+'"/>';}
    return s;
  }
  var g="";
  if(kind==="film"){
    g+=box(30,60,110,54,"source")+ray(140,87,300,150)+ray(300,150,470,87)+ray(300,150,470,120,teal,true);
    g+='<rect x="215" y="150" width="230" height="16" fill="rgba(47,212,167,.25)" stroke="'+teal+'" stroke-width="2"/>';
    g+=lab(330,192,"thin film  n , t")+box(470,60,120,54,"detector");
    g+='<line x1="300" y1="150" x2="300" y2="86" stroke="'+mut+'" stroke-dasharray="4 4"/>'+lab(262,104,"θi",null,mut);
  }else if(kind==="wedge"){
    g+='<path d="M90,190 L550,120 L550,190 Z" fill="rgba(47,212,167,.18)" stroke="'+teal+'" stroke-width="2"/>';
    g+=lab(300,214,"wedge film")+lab(560,112,"spacer","end");
    for(var i=0;i<7;i++){var x=150+i*52;g+='<line x1="'+x+'" y1="'+(190-(x-90)*70/460-8)+'" x2="'+x+'" y2="196" stroke="'+amb+'" stroke-width="3"/>';}
    g+=lab(320,84,"dark fringes, spacing β")+box(60,30,150,46,"white light");
  }else if(kind==="polarizer"){
    g+=box(26,118,96,54,"lamp")+ray(122,145,610,145);
    g+='<circle cx="250" cy="145" r="52" fill="none" stroke="'+teal+'" stroke-width="2.4"/><line x1="250" y1="93" x2="250" y2="197" stroke="'+teal+'" stroke-width="2.4"/>';
    g+=lab(250,224,"polarizer");
    g+='<circle cx="420" cy="145" r="52" fill="none" stroke="'+amb+'" stroke-width="2.4"/><line x1="383" y1="182" x2="457" y2="108" stroke="'+amb+'" stroke-width="2.4"/>';
    g+=lab(420,224,"analyser θ")+box(520,118,104,54,"lux meter");
  }else if(kind==="doubleslit"){
    g+=box(26,118,96,54,"laser")+ray(122,145,250,145);
    g+='<line x1="250" y1="55" x2="250" y2="235" stroke="'+ink+'" stroke-width="5"/>';
    g+='<rect x="246" y="128" width="8" height="10" fill="var(--surface)"/><rect x="246" y="152" width="8" height="10" fill="var(--surface)"/>';
    g+=lab(250,262,"double slit  d");
    g+=ray(250,133,540,90,amb,true)+ray(250,157,540,200,amb,true)+screen(545,145,190)+fringes(545,145,7,17,26);
    g+=lab(545,262,"screen")+lab(400,268,"D");
  }else if(kind==="grating"||kind==="spectrometer"){
    g+=box(26,118,110,54,kind==="grating"?"lamp":"Hg lamp")+ray(136,145,290,145);
    g+='<rect x="290" y="70" width="14" height="150" fill="rgba(47,212,167,.2)" stroke="'+teal+'" stroke-width="2"/>';
    for(var j=0;j<9;j++)g+='<line x1="290" y1="'+(82+j*16)+'" x2="304" y2="'+(82+j*16)+'" stroke="'+teal+'" stroke-width="1.6"/>';
    g+=lab(297,252,"grating");
    g+=ray(304,145,560,145)+ray(304,145,540,66)+ray(304,145,540,224)+ray(304,145,500,40,teal,true)+ray(304,145,500,250,teal,true);
    g+=lab(566,150,"m = 0","start")+lab(548,62,"m = 1","start")+lab(548,232,"m = 1","start")+lab(430,96,"θ",null,mut);
  }else if(kind==="lasercoh"){
    g+=box(26,60,110,50,"laser")+ray(136,85,300,66)+ray(136,85,300,104);
    g+=screen(305,85,90)+lab(305,150,"spot D(z)")+lab(220,140,"z");
    g+=box(26,196,110,50,"laser")+ray(136,221,300,221);
    g+='<line x1="300" y1="196" x2="300" y2="246" stroke="'+teal+'" stroke-width="4"/>'+lab(300,272,"beam splitter");
    g+=ray(300,221,470,221)+screen(475,221,80)+lab(475,272,"mirror (travel)");
    g+=ray(300,196,300,160,amb,true)+lab(330,176,"fixed mirror","start");
  }else if(kind==="fibre"){
    g+='<path d="M40,145 C180,145 200,80 330,80" fill="none" stroke="'+teal+'" stroke-width="13" opacity=".35"/>';
    g+='<path d="M40,145 C180,145 200,80 330,80" fill="none" stroke="'+teal+'" stroke-width="2.4"/>';
    g+=lab(150,190,"optical fibre")+ray(330,80,540,34)+ray(330,80,540,126)+screen(545,80,120);
    g+=lab(545,162,"cone D(z)")+lab(545,262,"");
    g+=box(400,196,190,50,"power meter  P(L)");
  }else if(kind==="prism"){
    g+='<path d="M320,52 L430,228 L210,228 Z" fill="rgba(47,212,167,.16)" stroke="'+teal+'" stroke-width="2.4"/>';
    g+=lab(320,44,"A")+ray(60,110,262,140)+ray(262,140,382,168,amb)+ray(382,168,580,120);
    g+=box(20,86,92,48,"collimator")+lab(520,104,"telescope")+lab(320,262,"deviation δ, minimum Dm");
  }else if(kind==="lens"||kind==="lenspair"||kind==="concave"){
    g+='<line x1="40" y1="145" x2="610" y2="145" stroke="'+mut+'" stroke-width="1.6" stroke-dasharray="6 5"/>';
    g+='<line x1="110" y1="145" x2="110" y2="86" stroke="'+ink+'" stroke-width="3.4"/>'+lab(110,72,"object");
    if(kind==="lens"){
      g+=lens(300,145,150,true)+lab(300,248,"convex lens / mirror");
      g+=ray(110,86,300,86)+ray(300,86,500,190)+ray(110,86,500,190,amb,true);
      g+='<line x1="500" y1="145" x2="500" y2="190" stroke="'+ink+'" stroke-width="3.4"/>'+screen(512,145,150)+lab(512,248,"screen");
      g+=lab(205,268,"u")+lab(405,268,"v");
    }else if(kind==="lenspair"){
      g+=lens(292,145,150,true)+lens(322,145,150,true)+lab(307,248,"two lenses in contact");
      g+=ray(110,86,307,86)+ray(307,86,510,188)+ray(110,86,510,188,amb,true);
      g+='<line x1="510" y1="145" x2="510" y2="188" stroke="'+ink+'" stroke-width="3.4"/>'+screen(522,145,150)+lab(522,248,"screen");
    }else{
      g+=lens(250,145,150,true)+lab(250,248,"auxiliary lens");
      g+=lens(400,145,130,false)+lab(400,248,"concave lens");
      g+=ray(110,86,250,86)+ray(250,86,560,206,amb,true)+ray(400,122,520,182);
      g+='<line x1="560" y1="145" x2="560" y2="206" stroke="'+mut+'" stroke-width="3" stroke-dasharray="4 3"/>'+lab(560,232,"I1 virtual object");
      g+='<line x1="520" y1="145" x2="520" y2="182" stroke="'+ink+'" stroke-width="3.4"/>'+lab(520,262,"I2");
    }
  }else if(kind==="apparent"){
    g+='<rect x="170" y="90" width="300" height="140" fill="rgba(47,212,167,.14)" stroke="'+teal+'" stroke-width="2.2"/>';
    g+=lab(320,82,"liquid  n")+lab(320,256,"mark at bottom");
    g+='<circle cx="320" cy="222" r="6" fill="'+amb+'"/><circle cx="320" cy="168" r="6" fill="none" stroke="'+amb+'" stroke-width="2.4"/>';
    g+=lab(352,172,"raised image","start",amb);
    g+=ray(320,222,250,40)+ray(320,168,250,40,amb,true)+box(180,14,140,44,"travelling microscope");
  }else if(kind==="polarimeter"){
    g+=box(20,118,96,54,"lamp")+ray(116,145,620,145);
    g+='<circle cx="190" cy="145" r="46" fill="none" stroke="'+teal+'" stroke-width="2.4"/><line x1="190" y1="99" x2="190" y2="191" stroke="'+teal+'" stroke-width="2.4"/>'+lab(190,222,"polarizer");
    g+='<rect x="270" y="122" width="170" height="46" rx="20" fill="rgba(47,212,167,.16)" stroke="'+teal+'" stroke-width="2"/>'+lab(355,222,"sugar tube  l = 2 dm");
    g+='<circle cx="510" cy="145" r="46" fill="none" stroke="'+amb+'" stroke-width="2.4"/><line x1="478" y1="177" x2="542" y2="113" stroke="'+amb+'" stroke-width="2.4"/>'+lab(510,222,"analyser α");
  }else if(kind==="singleslit"){
    g+=box(26,118,110,54,"He-Ne laser")+ray(136,145,270,145);
    g+='<line x1="270" y1="55" x2="270" y2="120" stroke="'+ink+'" stroke-width="5"/><line x1="270" y1="170" x2="270" y2="235" stroke="'+ink+'" stroke-width="5"/>';
    g+=lab(270,262,"single slit  a");
    g+=ray(270,145,545,86,amb,true)+ray(270,145,545,204,amb,true)+screen(550,145,200);
    g+='<rect x="538" y="128" width="24" height="34" fill="'+amb+'" opacity=".85"/>';
    g+=fringes(550,104,2,16,20)+fringes(550,186,2,16,20)+lab(550,262,"screen")+lab(410,268,"L")+lab(505,150,"W","end");
  }else if(kind==="michelson"||kind==="plate"){
    g+=box(20,196,110,50,"laser")+ray(130,221,300,221);
    g+='<line x1="282" y1="239" x2="318" y2="203" stroke="'+teal+'" stroke-width="4"/>'+lab(300,272,"beam splitter");
    g+=ray(300,221,300,80)+screen(300,74,84)+lab(352,78,"fixed mirror","start");
    g+=ray(300,221,500,221)+screen(505,221,84)+lab(505,272,"moving mirror");
    if(kind==="plate"){
      g+='<rect x="398" y="176" width="12" height="90" fill="rgba(47,212,167,.25)" stroke="'+teal+'" stroke-width="2" transform="rotate(14 404 221)"/>';
      g+=lab(404,160,"glass plate θ");
    }else g+=lab(404,196,"micrometer travel d");
    g+=ray(300,221,300,262,amb,true)+lab(322,262,"fringes","start",amb);
  }else if(kind==="fabryperot"){
    g+=box(20,118,110,54,"laser")+ray(130,145,280,145);
    g+='<line x1="280" y1="70" x2="280" y2="220" stroke="'+teal+'" stroke-width="4"/><line x1="316" y1="70" x2="316" y2="220" stroke="'+teal+'" stroke-width="4"/>';
    g+=lab(298,252,"etalon  d");
    g+=ray(316,145,470,145)+lens(478,145,130,true)+lab(478,252,"lens f");
    for(var r=0;r<4;r++)g+='<circle cx="565" cy="145" r="'+(14+r*17)+'" fill="none" stroke="'+amb+'" stroke-width="2.6" opacity="'+(1-r*0.18)+'"/>';
    g+=lab(565,252,"rings D");
  }else if(kind==="newton"){
    g+='<path d="M170,120 Q320,196 470,120" fill="rgba(47,212,167,.16)" stroke="'+teal+'" stroke-width="2.4"/>';
    g+='<line x1="140" y1="196" x2="500" y2="196" stroke="'+ink+'" stroke-width="4"/>';
    g+=lab(320,96,"plano-convex lens  R")+lab(320,226,"flat plate");
    for(var q=0;q<4;q++)g+='<ellipse cx="320" cy="196" rx="'+(34+q*40)+'" ry="7" fill="none" stroke="'+amb+'" stroke-width="2.6"/>';
    g+=lab(320,262,"dark rings, diameter D")+box(470,30,150,46,"microscope");
  }else if(kind==="airy"){
    g+=box(20,118,110,54,"laser")+ray(130,145,270,145);
    g+='<line x1="270" y1="60" x2="270" y2="132" stroke="'+ink+'" stroke-width="5"/><line x1="270" y1="158" x2="270" y2="230" stroke="'+ink+'" stroke-width="5"/>';
    g+=lab(270,258,"circular aperture");
    g+=lens(400,145,150,true)+lab(400,248,"lens f");
    g+=ray(270,145,400,86,amb,true)+ray(270,145,400,204,amb,true)+ray(400,86,545,145)+ray(400,204,545,145);
    for(var a2=0;a2<3;a2++)g+='<circle cx="552" cy="145" r="'+(12+a2*16)+'" fill="none" stroke="'+amb+'" stroke-width="2.6"/>';
    g+=lab(552,228,"Airy pattern");
  }else if(kind==="biprism"){
    g+=box(20,118,100,54,"Na lamp")+ray(120,145,240,145);
    g+='<path d="M300,70 L340,145 L300,220 L272,145 Z" fill="rgba(47,212,167,.16)" stroke="'+teal+'" stroke-width="2.4"/>';
    g+=lab(306,252,"Fresnel biprism");
    g+=ray(330,110,545,120)+ray(330,180,545,170)+screen(550,145,170)+fringes(550,145,7,13,24);
    g+=lab(550,252,"screen")+lab(150,96,"slit")+lab(440,268,"L");
  }else if(kind==="lloyd"){
    g+=box(20,86,100,50,"laser + slit")+ray(120,111,560,150);
    g+='<rect x="220" y="196" width="330" height="12" fill="rgba(47,212,167,.25)" stroke="'+teal+'" stroke-width="2"/>';
    g+=lab(385,232,"front-surface mirror")+ray(180,111,360,196)+ray(360,196,560,168);
    g+=screen(565,150,170)+fringes(565,150,7,13,24)+lab(565,252,"screen");
    g+=lab(150,176,"source height h")+lab(385,262,"L");
  }else if(kind==="brewster"){
    g+=box(20,60,110,50,"red laser")+ray(130,85,320,180);
    g+='<path d="M320,180 L470,180 L470,240 L320,240 Z" fill="rgba(47,212,167,.16)" stroke="'+teal+'" stroke-width="2.4"/>';
    g+=lab(395,262,"glass block  n")+ray(320,180,500,92)+ray(320,180,420,240,amb,true);
    g+='<line x1="320" y1="180" x2="320" y2="96" stroke="'+mut+'" stroke-dasharray="4 4"/>'+lab(292,120,"θB",null,mut);
    g+=box(500,66,120,50,"analyser + meter");
  }
  return '<svg viewBox="0 0 640 290" role="img" aria-hidden="true">'+g+'</svg>';
}
/* ---- expected graph: titled axes and the shape the law
   predicts, no measured points (readings are the student's) ---- */
function graphSVG2(kind,xlab,ylab){
  var mut="var(--muted)",teal="var(--teal)",amb="var(--amber)",ink="var(--ink)";
  var x0=86,x1=596,y0=34,y1=262;
  function X(t){return (x0+(x1-x0)*t).toFixed(1);}
  function Y(v){return (y1-(y1-y0)*v).toFixed(1);}
  var curve="";
  function path(fn){var d="";for(var i=0;i<=60;i++){var t=i/60;d+=(i?"L":"M")+X(t)+" "+Y(Math.max(0,Math.min(1,fn(t))));}
    return '<path d="'+d+'" fill="none" stroke="'+teal+'" stroke-width="3"/>';}
  if(kind==="line0")curve=path(function(t){return t*0.92;});
  else if(kind==="lineInt")curve=path(function(t){return 0.24+t*0.68;});
  else if(kind==="lineNeg")curve=path(function(t){return 0.92-t*0.84;});
  else if(kind==="slope1")curve=path(function(t){return 0.08+t*0.8;});
  else if(kind==="cos2")curve=path(function(t){return t*0.92;});
  else if(kind==="dip")curve=path(function(t){return 0.14+0.78*Math.pow(2*t-1,2);});
  else if(kind==="devcurve")curve=path(function(t){return 0.18+0.74*Math.pow(2*t-1,2);});
  else if(kind==="decay")curve=path(function(t){return Math.max(0,0.92*(1-t*1.25));});
  else if(kind==="rings"){
    for(var i=0;i<5;i++){var cx=0.14+i*0.19;
      curve+=path(function(t){return 0.06+0.86*Math.exp(-Math.pow((t-cx)/0.028,2));});}
  }
  var slopeTri="";
  if(kind==="line0"||kind==="cos2"||kind==="slope1"){
    slopeTri='<line x1="'+X(0.55)+'" y1="'+Y(kind==="slope1"?0.52:0.506)+'" x2="'+X(0.85)+'" y2="'+Y(kind==="slope1"?0.52:0.506)+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<line x1="'+X(0.85)+'" y1="'+Y(kind==="slope1"?0.52:0.506)+'" x2="'+X(0.85)+'" y2="'+Y(kind==="slope1"?0.76:0.782)+'" stroke="'+amb+'" stroke-width="2" stroke-dasharray="5 4"/>'
      +'<text x="'+X(0.70)+'" y="'+(Y(kind==="slope1"?0.52:0.506)-8)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Δx</text>'
      +'<text x="'+(X(0.85)-26)+'" y="'+Y(kind==="slope1"?0.64:0.645)+'" font-size="15" font-weight="700" fill="'+amb+'" text-anchor="middle">Δy</text>';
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
var OPT_TH={};

























/* ---- document renderer: the PDF method, section by section ---- */
function thDocHTML(e){
  var en=(typeof LANG!=="undefined"&&LANG==="en");
  var d=OPT_TH[e.n][en?"en":"ar"];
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
    +'<div><div class="thdoc-brand">'+(en?"Orbita · Optics":"أوربيتا · بصريات")+'</div>'
    +'<div class="thdoc-title">'+(en?"Experiment ":"تجربة ")+e.n+': '
    +esc(en?((typeof EN_T!=="undefined"&&EN_T[e.n])||e.t):e.t)+'</div></div></div>';
  h+=secH(1,en?"Aim":"الهدف (Aim)")+'<p>'+rich(d.aim)+'</p>';
  h+=secH(2,en?"Tools":"الأدوات (Tools)")+'<ul class="thtools">'
    +d.tools.map(function(t){return '<li>'+rich(t)+'</li>';}).join("")+'</ul>';
  h+=secH(3,en?"Steps":"الخطوات (Steps)")+'<ol class="thsteps thsteps-pilot">'
    +d.steps.map(function(t,i){return '<li><span class="thstep-n">'+(i+1)+'.</span><span class="thstep-t">'+rich(t)+'</span></li>';}).join("")+'</ol>';
  h+='<figure class="thfig2">'+figSVG2(OPT_FIG[e.n])+figCap(d.figcap)+'</figure>';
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
  var g=OPT_TH[e.n];
  h+='<figure class="thfig2">'
    +graphSVG2(g.graph,en?g.xEn:g.xAr,en?g.yEn:g.yAr)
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
/* display equations: KaTeX through the app engine, numbered like
   the PDF; plain TeX text stays readable if KaTeX is absent */
function thTypesetEqs(root){
  var els=(root||document).querySelectorAll(".th-eq[data-tex]:not([data-done])");
  els.forEach(function(el){
    var tex=el.getAttribute("data-tex");
    var num=el.querySelector(".th-eqn");
    var numHTML=num?num.outerHTML:"";
    if(window.katex){
      try{
        var span=document.createElement("span");
        katex.render(tex,span,{displayMode:true,throwOnError:false,strict:false});
        el.innerHTML=span.innerHTML+numHTML;
      }catch(err){el.innerHTML=esc(tex)+numHTML;}
    }else{
      el.innerHTML=esc(tex)+numHTML;
    }
    el.setAttribute("data-done","1");
  });
}
var _thEqTimer=null;
function thQueueEqs(){
  if(_thEqTimer)return;
  _thEqTimer=setTimeout(function(){_thEqTimer=null;try{thTypesetEqs(document);}catch(err){}},40);
}
try{
  new MutationObserver(function(muts){
    for(var i=0;i<muts.length;i++){
      var nodes=muts[i].addedNodes;
      for(var j=0;j<nodes.length;j++){
        var nd=nodes[j];
        if(nd.nodeType===1&&((nd.classList&&nd.classList.contains("th-eq"))
          ||(nd.querySelector&&nd.querySelector(".th-eq")))){thQueueEqs();return;}
      }
    }
  }).observe(document.documentElement,{childList:true,subtree:true});
}catch(err){/* observer is a courtesy; the queue below still runs */}
/* wrap theoryBlock LAST: optics render the new document on the
   prep screen, in the catalogue and in print; all else delegates */
if(typeof theoryBlock==="function"){
  var _thPrevBlock=theoryBlock;
  theoryBlock=function(e,forPrint){
    if(e&&OPT_TH[e.n]){
      try{var h=thDocHTML(e);thQueueEqs();return h;}
      catch(err){return _thPrevBlock(e,forPrint);}
    }
    return _thPrevBlock(e,forPrint);
  };
  try{
    if(typeof curExp!=="undefined"&&curExp&&OPT_TH[curExp.n]){
      var tb=document.getElementById("theoryBody");
      if(tb)tb.innerHTML=theoryBlock(curExp,false);
    }
    if(typeof renderTheory==="function"){
      var ts=document.getElementById("thSearch");
      renderTheory(ts?ts.value.trim():"");
    }
  }catch(err){/* refresh is a courtesy, never a blocker */}
  thQueueEqs();
}
window.__OPT_TH=OPT_TH;
})();
