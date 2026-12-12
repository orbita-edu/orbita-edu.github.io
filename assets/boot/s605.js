
"use strict";
/* LAZY SPLIT 2026-12-12: per-experiment theory documents moved to assets/exp/th605-N.js; this shell keeps the renderer and wrapper. */
(function(){
/* ================= pilot theories in the Internal Friction method ================= */
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function rich(s){
  return esc(s)
    .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
    .replace(/\$([^$]+)\$/g,function(_,tex){
      return '<span class="fxl" dir="ltr" data-tex="'+esc(tex)+'"></span>';
    });
}
function eqHTML(tex,n){
  return '<div class="th-eq" dir="ltr" data-tex="'+esc(tex)+'"><span class="th-eqn">('+n+')</span></div>';
}
/* ---- figures: plain labelled line diagrams, English plate labels ---- */
var INK="var(--ink)",MUT="var(--muted)",TEAL="var(--teal-d)",AMB="var(--amber)";
function lab(x,y,t,anchor,c,size){return '<text x="'+x+'" y="'+y+'" font-size="'+(size||14)+'" fill="'+(c||INK)+'" text-anchor="'+(anchor||"middle")+'">'+t+'</text>';}
function line(x1,y1,x2,y2,c,w,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||INK)+'" stroke-width="'+(w||1.8)+'"'+(dash?' stroke-dasharray="5 4"':'')+'/>';}
function box(x,y,w,h,t){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="none" stroke="'+INK+'" stroke-width="1.8"/>'+(t?lab(x+w/2,y+h/2+5,t):"");}
function ground(x1,x2,y){var s=line(x1,y,x2,y,INK,2);for(var x=x1+8;x<x2;x+=22)s+=line(x,y,x-8,y+10,MUT,1.4);return s;}
function arrow(x1,y1,x2,y2,c){var a=Math.atan2(y2-y1,x2-x1);
  return line(x1,y1,x2,y2,c||TEAL,2.2)
    +'<path d="M'+x2+','+y2+' L'+(x2-10*Math.cos(a-.42))+','+(y2-10*Math.sin(a-.42))
    +' L'+(x2-10*Math.cos(a+.42))+','+(y2-10*Math.sin(a+.42))+' Z" fill="'+(c||TEAL)+'"/>';}
function svgWrap(inner,h){return '<svg viewBox="0 0 640 '+(h||300)+'" role="img" aria-hidden="true">'+inner+'</svg>';}
function figPilot(kind){
  var s="";
  if(kind==="young"){
    s=box(30,118,86,54,"laser")+line(116,145,238,145,AMB,2.4)
      +line(238,70,238,220,INK,3)+line(238,128,238,138,"var(--surface)",5)+line(238,152,238,162,"var(--surface)",5)
      +lab(238,52,"double slit")+lab(238,246,"separation d",null,MUT,13)
      +line(238,133,540,60,AMB,1.4)+line(238,133,540,145,AMB,1.4)+line(238,157,540,230,AMB,1.4)
      +line(540,40,540,250,INK,3)+lab(540,28,"screen")
      +[70,100,130,145,160,190,220].map(function(y,i){return line(532,y,548,y,AMB,i===3?4:2.6);}).join("")
      +line(238,262,540,262,MUT,1.4)+line(238,256,238,268,MUT,1.4)+line(540,256,540,268,MUT,1.4)
      +lab(389,286,"screen distance D",null,TEAL,14)
      +lab(552,100,"bright","start",MUT,12)+lab(552,116,"fringes","start",MUT,12);
    return svgWrap(s,300);
  }
  if(kind==="fringes"){
    var pts="M60,240 ";
    for(var x=60;x<=580;x+=4){var t=(x-320)/52;var y=240-185*Math.pow(Math.cos(Math.PI*t),2)*Math.exp(-Math.pow((x-320)/230,2));pts+="L"+x+","+y.toFixed(1)+" ";}
    s=line(60,240,600,240,INK,1.8)+line(60,240,60,40,INK,1.8)
      +'<path d="'+pts+'" fill="none" stroke="'+TEAL+'" stroke-width="2.4"/>'
      +[216,268,320,372,424].map(function(x){return line(x,240,x,252,MUT,1.4);}).join("")
      +arrow(268,262,320,262,AMB)+lab(294,284,"x",null,AMB,15)
      +lab(330,30,"intensity on the screen")+lab(592,262,"position","end",MUT,13)
      +lab(320,86,"central maximum",null,MUT,13);
    return svgWrap(s,300);
  }
  if(kind==="stefan"){
    s=box(60,96,110,110,"heater")+ '<circle cx="225" cy="151" r="42" fill="none" stroke="'+INK+'" stroke-width="2.4"/>'
      +'<circle cx="225" cy="151" r="42" fill="'+AMB+'" opacity=".28"/>'
      +lab(225,82,"blackened disc")+lab(225,222,"diameter 5.0 cm",null,MUT,13)
      +line(267,120,470,138,AMB,1.6)+line(267,151,470,151,AMB,1.6)+line(267,182,470,164,AMB,1.6)
      +line(330,104,330,198,INK,4)+lab(330,88,"shutter")
      +box(470,106,110,90,"thermopile")+lab(525,222,"detector",null,MUT,13)
      +line(225,252,525,252,MUT,1.4)+line(225,246,225,258,MUT,1.4)+line(525,246,525,258,MUT,1.4)
      +lab(375,276,"distance d",null,TEAL,14);
    return svgWrap(s,292);
  }
  if(kind==="planck"){
    function curve(T,peak,h){var p="M70,248 ";for(var x=70;x<=580;x+=5){var u=(x-70)/510;var lam=.25+u*2.6;var y=248-h*Math.pow(peak/lam,5)/(Math.exp(peak/lam*2.2)-1)*2.4;p+="L"+x+","+Math.max(36,y).toFixed(1)+" ";}return p;}
    s=line(70,248,600,248,INK,1.8)+line(70,248,70,34,INK,1.8)
      +'<path d="'+curve(0,1.15,150)+'" fill="none" stroke="'+TEAL+'" stroke-width="2.4"/>'
      +'<path d="'+curve(0,1.7,78)+'" fill="none" stroke="'+AMB+'" stroke-width="2.4"/>'
      +'<path d="'+curve(0,2.5,34)+'" fill="none" stroke="'+MUT+'" stroke-width="2.2"/>'
      +lab(215,58,"hotter",null,TEAL)+lab(300,120,"warm",null,AMB)+lab(420,196,"cooler",null,MUT)
      +lab(600,272,"wavelength","end",MUT,13)+lab(58,30,"radiated power","start",MUT,13)
      +lab(340,292,"area under each curve is proportional to T⁴",null,TEAL,14);
    return svgWrap(s,304);
  }
  if(kind==="coil"){
    s='<ellipse cx="200" cy="150" rx="34" ry="92" fill="none" stroke="'+INK+'" stroke-width="2.6"/>'
      +'<ellipse cx="200" cy="150" rx="34" ry="92" fill="none" stroke="'+MUT+'" stroke-width="1.4" transform="translate(9 0)"/>'
      +lab(200,36,"circular coil, N turns")+lab(200,272,"radius R",null,MUT,13)
      +line(90,150,600,150,MUT,1.4,1)+lab(600,138,"axis","end",MUT,13)
      +arrow(250,150,330,150,TEAL)+arrow(370,150,425,150,TEAL)+arrow(465,150,500,150,TEAL)
      +lab(290,132,"B",null,TEAL,16)
      +box(452,120,58,60,"Hall")+lab(481,204,"probe",null,MUT,13)
      +line(200,236,481,236,MUT,1.4)+line(200,230,200,242,MUT,1.4)+line(481,230,481,242,MUT,1.4)
      +lab(340,260,"position x from the centre",null,TEAL,14);
    return svgWrap(s,286);
  }
  if(kind==="bellfield"){
    var p="M60,248 ";for(var x=60;x<=580;x+=4){var u=(x-320)/105;var y=248-196*Math.pow(1+u*u,-1.5);p+="L"+x+","+y.toFixed(1)+" ";}
    s=line(60,248,600,248,INK,1.8)+line(60,248,60,34,INK,1.8)
      +'<path d="'+p+'" fill="none" stroke="'+TEAL+'" stroke-width="2.4"/>'
      +line(320,248,320,52,MUT,1.3,1)+line(60,150,520,150,MUT,1.3,1)
      +lab(320,40,"centre: B₀",null,TEAL)+lab(530,146,"B₀/2","start",MUT,13)
      +lab(600,272,"position x on the axis","end",MUT,13)+lab(52,30,"B","start",MUT,15)
      +arrow(320,262,400,262,AMB)+lab(360,284,"0.766 R",null,AMB,14);
    return svgWrap(s,296);
  }
  if(kind==="sonometer"){
    s=box(28,150,92,64,"")+lab(74,132,"fixed end",null,MUT,13)
      +line(120,150,520,150,INK,2.6)
      +'<path d="M120,150 Q320,58 520,150 Q320,242 120,150" fill="none" stroke="'+TEAL+'" stroke-width="2.2"/>'
      +'<path d="M150,196 L190,196 L176,150 L164,150 Z" fill="none" stroke="'+INK+'" stroke-width="1.8"/>'
      +'<path d="M492,196 L532,196 L520,150 L504,150 Z" fill="none" stroke="'+INK+'" stroke-width="1.8"/>'
      +lab(170,222,"fixed bridge",null,MUT,13)+lab(512,222,"movable bridge",null,MUT,13)
      +line(520,150,580,150,INK,1.8)+line(580,150,580,196,INK,1.8)
      +box(556,196,48,44,"")+lab(580,262,"mass",null,MUT,13)
      +line(120,96,520,96,MUT,1.4)+line(120,90,120,102,MUT,1.4)+line(520,90,520,102,MUT,1.4)
      +lab(320,84,"vibrating length L",null,TEAL,14)
      +'<rect x="300" y="128" width="40" height="10" fill="none" stroke="'+AMB+'" stroke-width="2"/>'
      +lab(320,118,"paper rider",null,AMB,13)
      +ground(40,620,252);
    return svgWrap(s,268);
  }
  if(kind==="standing"){
    s="";
    [[70,"fundamental:  L = λ/2",1],[160,"second harmonic:  L = λ",2],[250,"third harmonic:  L = 3λ/2",3]].forEach(function(r){
      var y=r[0],n=r[2],p="M150,"+y+" ";
      for(var x=150;x<=490;x+=4){var yy=y-34*Math.sin(n*Math.PI*(x-150)/340);p+="L"+x+","+yy.toFixed(1)+" ";}
      s+=line(150,y-44,150,y+44,INK,2.4)+line(490,y-44,490,y+44,INK,2.4)
        +'<path d="'+p+'" fill="none" stroke="'+TEAL+'" stroke-width="2.2"/>'
        +lab(320,y+58,r[1],null,MUT,13);
    });
    return svgWrap(s,330);
  }
  if(kind==="cantilever"){
    s=box(52,60,86,170,"")+lab(95,46,"clamp")
      +'<path d="M138,96 L520,96 L520,122 Q320,108 138,122 Z" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'
      +'<path d="M138,109 Q330,112 520,109" fill="none" stroke="'+TEAL+'" stroke-width="1.8" stroke-dasharray="6 4"/>'
      +lab(330,84,"beam, rectangular section b × d")
      +line(520,122,520,168,INK,1.8)+box(492,168,56,46,"")+lab(520,234,"load W",null,MUT,13)
      +arrow(566,109,566,160,AMB)+lab(578,140,"δ","start",AMB,16)
      +line(138,262,520,262,MUT,1.4)+line(138,256,138,268,MUT,1.4)+line(520,256,520,268,MUT,1.4)
      +lab(329,286,"free length L = 0.60 m",null,TEAL,14)
      +ground(40,150,230);
    return svgWrap(s,300);
  }
  if(kind==="bending"){
    s=box(258,26,124,34,"")+lab(320,18,"clamped end",null,MUT,13)
      +'<path d="M292,60 Q300,180 352,262 L404,262 Q356,176 348,60 Z" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'
      +'<path d="M320,60 Q328,178 378,262" fill="none" stroke="'+TEAL+'" stroke-width="2" stroke-dasharray="7 5"/>'
      +lab(452,110,"neutral surface","start",TEAL,13)+line(356,112,446,110,MUT,1.2)
      +lab(150,150,"tension","middle",AMB,14)+lab(150,170,"(stretched side)","middle",MUT,12)
      +line(196,152,300,160,MUT,1.2)
      +lab(500,196,"compression","middle",AMB,14)+lab(500,216,"(squeezed side)","middle",MUT,12)
      +line(448,196,388,196,MUT,1.2)
      +lab(452,266,"free end","start",MUT,13)+line(404,262,446,264,MUT,1.2)
      +arrow(300,292,392,292,TEAL)+lab(346,316,"sideways displacement",null,TEAL,13);
    return svgWrap(s,326);
  }
  if(kind==="photo"){
    s=box(36,104,96,64,"lamp")+line(132,136,300,136,AMB,2.4)
      +lab(216,116,"light of frequency f",null,MUT,13)
      +'<circle cx="392" cy="136" r="76" fill="none" stroke="'+INK+'" stroke-width="2.4"/>'
      +line(348,92,348,180,INK,4)+lab(330,76,"cathode")
      +line(436,92,436,180,INK,4)+lab(458,76,"collector")
      +[112,136,160].map(function(y){return arrow(356,y,424,y,TEAL);}).join("")
      +lab(392,238,"photoelectrons",null,TEAL,13)
      +line(348,212,348,252,INK,1.8)+line(436,212,436,252,INK,1.8)
      +box(300,252,184,40,"retarding voltage Vs")
      +lab(392,20,"evacuated photocell",null,MUT,13);
    return svgWrap(s,306);
  }
  if(kind==="photon"){
    s=line(60,236,600,236,INK,1.8)
      +[0,1,2,3].map(function(i){var x=110+i*120;
        return arrow(x,196,x,120-i*22,AMB)+lab(x,216,"hf",null,AMB,14)
          +'<circle cx="'+x+'" cy="'+(104-i*22)+'" r="7" fill="none" stroke="'+TEAL+'" stroke-width="2.2"/>';}).join("")
      +line(60,120,600,120,MUT,1.4,1)+lab(600,108,"escape level: work function φ","end",MUT,13)
      +lab(330,42,"each photon gives all its energy to one electron")
      +lab(330,64,"the excess appears as kinetic energy",null,MUT,13)
      +lab(600,260,"increasing frequency f","end",MUT,13);
    return svgWrap(s,272);
  }
  if(kind==="ohm"){
    s=box(44,116,104,66,"supply")+lab(96,102,"0–15 V",null,MUT,13)
      +line(148,132,250,132,INK,1.8)+box(250,114,120,36,"rheostat")
      +line(370,132,470,132,INK,1.8)+box(470,114,110,36,"sample R")
      +line(525,150,525,222,INK,1.8)+line(525,222,96,222,INK,1.8)+line(96,222,96,182,INK,1.8)
      +'<circle cx="310" cy="222" r="24" fill="var(--surface)" stroke="'+INK+'" stroke-width="1.8"/>'+lab(310,228,"A",null,INK,16)
      +line(486,150,486,196,INK,1.6)+line(564,150,564,196,INK,1.6)
      +'<circle cx="525" cy="196" r="0" fill="none"/>'
      +box(478,168,94,34,"V")+lab(525,96,"voltmeter across R",null,MUT,13)
      +lab(310,268,"ammeter in series",null,MUT,13);
    return svgWrap(s,284);
  }
  if(kind==="ivcurve"){
    s=line(80,248,600,248,INK,1.8)+line(80,248,80,36,INK,1.8)
      +line(80,248,520,66,TEAL,2.6)
      +[[150,219],[230,186],[320,149],[420,108],[500,75]].map(function(p){
        return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="'+AMB+'"/>';}).join("")
      +line(230,186,420,186,MUT,1.4,1)+line(420,186,420,108,MUT,1.4,1)
      +lab(325,206,"ΔI",null,MUT,14)+lab(436,150,"ΔV","start",MUT,14)
      +lab(600,272,"current I","end",MUT,13)+lab(72,30,"voltage V","start",MUT,13)
      +lab(380,52,"slope = ΔV/ΔI = R",null,TEAL,15);
    return svgWrap(s,288);
  }
  return svgWrap("",60);
}
/* ---- expected graph: titled axes, ticks, the expected curve, no stamped data ---- */
function graphPilot(g,en){
  var x0=84,y0=252,x1=592,y1=44,s="";
  s+=line(x0,y0,x1,y0,INK,1.8)+line(x0,y0,x0,y1,INK,1.8);
  for(var i=1;i<=5;i++){var gx=x0+(x1-x0)*i/5,gy=y0-(y0-y1)*i/5;
    s+=line(gx,y0,gx,y1,MUT,.7)+line(x0,gy,x1,gy,MUT,.7);
    s+=line(gx,y0,gx,y0+6,INK,1.4)+line(x0-6,gy,x0,gy,INK,1.4);}
  if(g.kind==="line0"||g.kind==="lineInt"){
    var ya=g.kind==="line0"?y0:y0-52;
    s+=line(x0,ya,x1-40,y1+26,TEAL,2.6);
    if(g.kind==="line0"){
      s+=line(300,168,452,168,MUT,1.5,1)+line(452,168,452,102,MUT,1.5,1)
        +lab(376,190,g.dx||"Δx",null,MUT,14)+lab(464,140,g.dy||"Δy","start",MUT,14)
        +lab(300,84,en?"best-fit line through the origin":"خط أفضل مطابقة مار بالأصل",null,TEAL,14);
    }else{
      s+=lab(x0+8,ya-10,"1","start",TEAL,15)
        +lab(330,84,en?"straight line, intercept 1":"خط مستقيم مقطعه واحد",null,TEAL,14);
    }
  }else if(g.kind==="bell"){
    var p="M"+x0+","+y0+" ";
    for(var x=x0;x<=x1;x+=4){var u=(x-(x0+x1)/2)/92;var y=y0-188*Math.pow(1+u*u,-1.5);p+="L"+x+","+y.toFixed(1)+" ";}
    s+='<path d="'+p+'" fill="none" stroke="'+TEAL+'" stroke-width="2.6"/>'
      +line((x0+x1)/2,y0,(x0+x1)/2,y1+16,MUT,1.3,1);
  }else if(g.kind==="cross"){
    s+=line(196,y0,552,y1+22,TEAL,2.6)
      +lab(196,y0+22,"f₀",null,TEAL,15)
      +lab(430,80,en?"slope = h/e":"الميل = h/e",null,TEAL,14);
  }
  s+=lab((x0+x1)/2,292,en?g.xEn:g.xAr,null,INK,14);
  s+='<text x="26" y="'+((y0+y1)/2)+'" font-size="14" fill="'+INK+'" text-anchor="middle" transform="rotate(-90 26 '+((y0+y1)/2)+')">'+esc(en?g.yEn:g.yAr)+'</text>';
  return svgWrap(s,306);
}
var PILOT={};







/* ---- document renderer: the PDF method, section by section ---- */
function pilotHTML(e){
  var en=(typeof LANG!=="undefined"&&LANG==="en");
  var P=PILOT[e.n], d=P[en?"en":"ar"];
  var eqN=0,figN=0;
  function secH(num,title){
    return '<h3 class="thsec-h"><span class="thnum">'+num+'</span><span>'+title+'</span></h3>';
  }
  function figBlock(kind,cap){
    figN++;
    return '<figure class="thfig2">'+figPilot(kind)
      +'<figcaption><b>'+(en?"Figure ":"شكل ")+figN+'.</b> '+rich(cap)+'</figcaption></figure>';
  }
  var h='<div class="thdoc">';
  h+='<div class="thdoc-head"><div class="thdoc-brand">'+esc(en?P.brandEn:P.brandAr)+'</div>'
    +'<div class="thdoc-title">'+(en?"Experiment ":"تجربة ")+e.n+': '
    +esc(en?((typeof EN_T!=="undefined"&&EN_T[e.n])||e.t):e.t)+'</div></div>';
  h+=secH(1,en?"Aim":"الهدف (Aim)")+'<p>'+rich(d.aim)+'</p>';
  h+=secH(2,en?"Tools":"الأدوات (Tools)")+'<ul class="thtools">'
    +d.tools.map(function(t){return '<li>'+rich(t)+'</li>';}).join("")+'</ul>';
  h+=secH(3,en?"Steps":"الخطوات (Steps)")+'<ol class="thsteps thsteps-pilot">'
    +d.steps.map(function(t,i){return '<li><span class="thstep-n">'+(i+1)+'.</span><span class="thstep-t">'+rich(t)+'</span></li>';}).join("")+'</ol>';
  h+=figBlock(P.fig,d.figcap);
  h+=secH(4,en?"Theory":"النظرية (Theory)");
  d.secs.forEach(function(sec,i){
    h+='<h4 class="thsub-h"><span class="thsub-num">4.'+(i+1)+'</span>'+esc(sec[0])+'</h4>';
    sec[1].forEach(function(b){
      if(typeof b==="string"){h+='<p>'+rich(b)+'</p>';}
      else if(b[0]==="eq"){eqN++;h+=eqHTML(b[1],eqN);}
      else if(b[0]==="fig"){h+=figBlock(b[1],b[2]);}
    });
  });
  h+=secH(5,en?"Experimentally":"عمليًا (Experimentally)");
  if(d.expIntro)h+='<p>'+rich(d.expIntro)+'</p>';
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
  (d.expAfter||[]).forEach(function(p){h+='<p>'+rich(p)+'</p>';});
  figN++;
  h+='<figure class="thfig2">'+graphPilot(P.graph,en)
    +'<figcaption><b>'+(en?"Figure ":"شكل ")+figN+'.</b> '+rich(d.gcap)+'</figcaption></figure>';
  (d.gnote||[]).forEach(function(p){h+='<p>'+rich(p)+'</p>';});
  h+=secH(6,en?"Conclusion":"الاستنتاج (Conclusion)");
  d.concl.forEach(function(p){h+='<p>'+rich(p)+'</p>';});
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
/* display equations: KaTeX through the app engine, numbered like the PDF */
function pilotTypeset(){
  try{ if(typeof typesetInlineTex==="function")typesetInlineTex(document); }catch(err){}
  document.querySelectorAll(".th-eq[data-tex]:not([data-done])").forEach(function(el){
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
var _pilotTimer=null;
function pilotQueue(){
  if(_pilotTimer)return;
  _pilotTimer=setTimeout(function(){_pilotTimer=null;pilotTypeset();},40);
}
try{
  new MutationObserver(function(muts){
    for(var i=0;i<muts.length;i++){
      var nodes=muts[i].addedNodes;
      for(var j=0;j<nodes.length;j++){
        var nd=nodes[j];
        if(nd.nodeType===1&&nd.querySelector&&nd.querySelector(".thdoc")){pilotQueue();return;}
      }
    }
  }).observe(document.documentElement,{childList:true,subtree:true});
}catch(err){/* observer is a courtesy; the queue below still runs */}
/* wrap theoryBlock LAST: pilot experiments render the rewritten document
   on the prep screen, in the catalogue and in print; all else delegates
   to the previous renderer, now restyled by the document CSS above */
if(typeof theoryBlock==="function"){
  var _pilotPrev=theoryBlock;
  theoryBlock=function(e,forPrint){
    if(e&&PILOT[e.n]){
      try{var h=pilotHTML(e);pilotQueue();return h;}
      catch(err){return _pilotPrev(e,forPrint);}
    }
    return _pilotPrev(e,forPrint);
  };
  try{
    if(typeof curExp!=="undefined"&&curExp&&PILOT[curExp.n]){
      var tb=document.getElementById("theoryBody");
      if(tb)tb.innerHTML=theoryBlock(curExp,false);
    }
    if(typeof renderTheory==="function"){
      var ts=document.getElementById("thSearch");
      renderTheory(ts?ts.value.trim():"");
    }
  }catch(err){/* refresh is a courtesy, never a blocker */}
  pilotQueue();
}
window.__PILOT_TH=PILOT;
})();
