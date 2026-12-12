
"use strict";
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
PILOT[45]={fig:"young",graph:{kind:"line0",dx:"ΔD",dy:"Δx",xAr:"بعد الشاشة D (m)",xEn:"Screen distance D (m)",yAr:"عرض الهدبة x (mm)",yEn:"Fringe width x (mm)"},
brandAr:"أوربيتا — بصريات",brandEn:"Orbita — Optics",
ar:{aim:"قياس الطول الموجي $\\lambda$ لضوء ليزر مجهول الطول الموجي بتجربة يونج للشق المزدوج، بدراسة العلاقة بين عرض الهدبة $x$ وبعد الشاشة $D$ عن الشقين.",
tools:["ليزر عينة لونه ظاهر وطوله الموجي مخفي.","شق مزدوج تباعد شقيه $d$ معلن للعينة المركّبة.","شاشة على سكة مدرجة تتحرك بين محطات $D$ من $60$ إلى $120\\ \\mathrm{cm}$.","علامتا قياس تُسحبان باليد على وجه الشاشة.","مسطرة مكبّرة تُقرأ لأقرب $0.1\\ \\mathrm{mm}$."],
steps:["اختر عينة الليزر ولاحظ تباعد الشقين $d$ المعلن لها.","حرّك الشاشة على السكة إلى أول محطة، $D = 60\\ \\mathrm{cm}$.","حرّك علامتي القياس باليد إلى مركزي الهدبتين الطرفيتين اللتين تحاصران خمسة عروض هدب مضيئة.","اقرأ موضعي العلامتين على المسطرة المكبّرة وسجّل عرض الخمس هدب $W$.","احسب عرض الهدبة $x = W/5$.","زد بعد الشاشة $10\\ \\mathrm{cm}$ في كل مرة وسجّل $W$ عند كل محطة حتى $120\\ \\mathrm{cm}$.","ارسم الرسم البياني بعرض الهدبة $x$ على المحور الرأسي وبعد الشاشة $D$ على المحور الأفقي."],
figcap:"جهاز التجربة. يمر ضوء الليزر بالشق المزدوج فينتشر منه في حزمتين متراكبتين، وتستقبلهما شاشة على سكة مدرجة. على وجه الشاشة تظهر هدب مضيئة ومظلمة متوازية، وعلامتا القياس تحاصران خمسة عروض هدب مضيئة، ويتكرر القياس عند أبعاد شاشة متدرجة.",
secs:[
["قياس الطول الموجي بالتداخل",[
"الطول الموجي للضوء المرئي صغير جدًا، فهو بترتيب نصف ميكرومتر. لا توجد مسطرة تقيسه مباشرة. لذلك يُقاس الطول الموجي بطريقة غير مباشرة، بظاهرة تكبّره إلى طول تراه العين وتقيسه المسطرة. هذه الظاهرة هي **التداخل**.",
"في هذه التجربة يمر ضوء الليزر بشقين ضيقين متقاربين. يخرج الضوء من الشقين في حزمتين تنتشران وتتراكبان على شاشة بعيدة. في مواضع على الشاشة تتقوى الموجتان فتظهر هدبة مضيئة، وفي مواضع أخرى تلغي إحداهما الأخرى فتظهر هدبة مظلمة. المسافة بين هدبتين مضيئتين متتاليتين تتناسب مع الطول الموجي نفسه. بقياس هذه المسافة وبعد الشاشة وتباعد الشقين يُحسب الطول الموجي. لا حاجة إلى أي قياس زمني أو ترددي في هذه الطريقة."]],
["موجتان متماسكتان من مصدر واحد",[
"التداخل الثابت يحتاج إلى موجتين بينهما فرق طور ثابت لا يتغير مع الزمن. موجتان من مصدرين مستقلين لا تحققان هذا الشرط، لأن طور كل مصدر يقفز عشوائيًا، فتتحرك الهدب بسرعة وتختفي. أما هنا فالموجتان صادرتان من مصدر واحد هو الليزر، قسّمه الشقان إلى موجتين. لذلك فرق الطور بينهما ثابت، وتقف الهدب ثابتة على الشاشة. موجتان بهذه الصفة تسميان **متماسكتين**.",
"عند نقطة على الشاشة تصل الموجتان بعد قطع مسارين مختلفين. الفرق بين طولي المسارين يسمى **فرق المسار**. إذا كان فرق المسار عددًا صحيحًا من الأطوال الموجية، وصلت الموجتان متفقي الطور، قمة مع قمة، فكان التداخل بنّاءً وكانت النقطة مضيئة. وإذا كان فرق المسار نصف طول موجي أو عددًا فرديًا من أنصافه، وصلت قمة مع قاع، فكان التداخل هدّامًا وكانت النقطة مظلمة."]],
["شرط الهدب المضيئة",[
"ليكن تباعد الشقين $d$، ولتكن $\\theta$ الزاوية بين اتجاه النقطة على الشاشة والعمود على مستوى الشقين. الشاشة بعيدة عن الشقين بعدًا كبيرًا بالقياس إلى $d$، لذلك يُعد الشعاعان الواصلان إلى النقطة متوازيين تقريبًا. فرق المسار بينهما عندئذ هو $d\\sin\\theta$. شرط الهدبة المضيئة أن يساوي فرق المسار عددًا صحيحًا $m$ من الأطوال الموجية:",
["eq","d\\,\\sin\\theta = m\\,\\lambda \\qquad (m = 0,\\ \\pm1,\\ \\pm2,\\ \\dots)"],
"العدد $m$ يسمى **رتبة** الهدبة. الهدبة المركزية رتبتها صفر، وهي على امتداد العمود مباشرة، لأن فرق المسار عندها صفر. على جانبيها تتوزع الهدب المضيئة برتب $\\pm1$ و$\\pm2$ وهكذا، وبين كل هدبتين مضيئتين هدبة مظلمة. الشكل كله متماثل حول الهدبة المركزية.",
["fig","fringes","شدة الضوء على الشاشة. الهدب المضيئة قمم منتظمة التباعد، وبين كل قمتين قاع مظلم. المسافة بين قمتين متتاليتين هي عرض الهدبة $x$، وهو ثابت على الشاشة كلها."]]],
["عرض الهدبة على الشاشة",[
"لتكن الشاشة على بعد $D$ من الشقين، ولتكن $y_m$ المسافة بين الهدبة المضيئة رقم $m$ والهدبة المركزية. الزوايا هنا صغيرة، لأن $y_m$ بالمليمترات و$D$ بعشرات السنتيمترات. للزوايا الصغيرة $\\sin\\theta \\approx \\tan\\theta = y_m/D$. بالتعويض في شرط الهدب المضيئة نحصل على موضع الهدبة رقم $m$:",
["eq","y_m = m\\,\\frac{\\lambda D}{d}."],
"المسافة بين هدبتين مضيئتين متتاليتين، أي بين $m$ و$m+1$، تسمى **عرض الهدبة** $x$. من المعادلة السابقة:",
["eq","x = y_{m+1} - y_m = \\frac{\\lambda D}{d}."],
"عرض الهدبة إذن ثابت على الشاشة كلها، لا يكبر ولا يصغر بالابتعاد عن المركز. وهو يتناسب طرديًا مع بعد الشاشة $D$ ومع الطول الموجي $\\lambda$، وعكسيًا مع تباعد الشقين $d$. إذا ضوعف بعد الشاشة ضوعف عرض الهدبة. وإذا كان الشقان أقرب، أي $d$ أصغر، كانت الهدب أعرض وأسهل قياسًا. المعامل $D/d$ ضخم، بترتيب عشرة آلاف، وهو الذي يكبّر الطول الموجي من أجزاء الميكرومتر إلى مليمترات تقيسها المسطرة."]],
["لماذا نقيس خمس هدب دفعة واحدة؟",[
"عرض الهدبة الواحدة بضعة مليمترات. وضع علامة القياس على مركز هدبة واحدة له خطأ لا مفر منه، لأن الهدبة ليست خطًا حادًا بل قمة عريضة تنحدر تدريجيًا. هذا الخطأ إذا نُسب إلى عرض هدبة واحدة كان كبيرًا.",
"لذلك تقيس طريقة المعمل عرض خمسة عروض هدب دفعة واحدة. توضع العلامتان على مركزي الهدبتين الطرفيتين اللتين تحاصران خمسة عروض، فيُقاس الطول الكلي $W$، ثم يكون عرض الهدبة الواحدة $x = W/5$. خطأ وضع العلامتين نفسه الآن موزع على خمسة عروض، فيصغر خطأ $x$ خمس مرات. هذه هي حكمة الطريقة، وهي سبب اشتراط خمس هدب لا هدبة واحدة.",
"انتبه إلى العدّ: خمسة عروض تعني ست هدب مضيئة من الطرف إلى الطرف، والعلامتان على مركزي الهدبتين الأولى والسادسة. من عدّ خمس هدب وقسم على خمسة فقد قاس أربعة عروض وقسمها على خمسة، فأخطأ بمقدار الخمس كله."]],
["معادلة العمل",[
"من معادلة عرض الهدبة، $x$ يتناسب طرديًا مع $D$. رسم $x$ ضد $D$ إذن خط مستقيم يمر بنقطة الأصل. ميل هذا الخط هو",
["eq","\\text{slope} = \\frac{\\Delta x}{\\Delta D} = \\frac{\\lambda}{d}."],
"تباعد الشقين $d$ معلن للعينة المركّبة. الطول الموجي إذن يأتي من الميل والتباعد معًا:",
["eq","\\lambda = \\text{slope} \\times d."],
"الميل يؤخذ من خط أفضل مطابقة عبر المحطات السبع كلها، لا من محطة واحدة. بهذا تتوزع أخطاء وضع العلامات على النقاط كلها، ويخرج الطول الموجي من سلوك الشكل كله لا من قراءة مفردة. النتيجة تُبلَّغ بالنانومتر بعد توحيد الوحدات."]]],
expIntro:"قيس عرض الخمس هدب عند سبع محطات لبعد الشاشة. أول محطة $60\\ \\mathrm{cm}$، ثم زاد البعد $10\\ \\mathrm{cm}$ في كل مرة حتى $120\\ \\mathrm{cm}$. القراءات تُسجَّل في جدول 1.",
tabs:[{cap:"عرض الخمس هدب $W$ وعرض الهدبة $x = W/5$ عند كل بعد شاشة $D$.",
cols:["بعد الشاشة $D$ (cm)","عرض خمس هدب $W$ (mm)","عرض الهدبة $x = W/5$ (mm)"],rows:7,
note:"الخلايا فارغة لقراءاتك أنت من موضعي العلامتين على المسطرة المكبّرة."}],
expAfter:["كلما ابتعدت الشاشة كبر عرض الهدبة بالنسبة نفسها. هذا يوافق العلاقة $x \\propto D$. رسم $x$ ضد $D$ خط مستقيم يمر بنقطة الأصل، كما في شكل 3. الميل يُحسب من نقطتين على الخط نفسه، لا من نقطتين مقاستين: اختر نقطتين بعيدتين على خط أفضل مطابقة واقسم فرق $x$ على فرق $D$."],
gcap:"رسم عرض الهدبة $x$ ضد بعد الشاشة $D$ من القراءات المسجلة. النقاط تتبع خطًا مستقيمًا يمر بنقطة الأصل، والمثلث يحدد النقطتين المستعملتين في حساب الميل، ومن الميل وتباعد الشقين المعلن يأتي الطول الموجي.",
gnote:["مرور الخط بنقطة الأصل ليس تفصيلًا شكليًا. عند $D = 0$ لا شاشة ولا هدب، فعرض الهدبة صفر بالضرورة. خط لا يمر بالأصل يعني خطأ منهجيًا في القياس، غالبًا قياس $D$ من موضع غير موضع الشقين."],
concl:["قيس الطول الموجي لليزر بمسطرة وسكة فقط، لأن عرض الهدبة يكبّر الطول الموجي بمعامل $D/d$ الهائل. الطول الموجي المستخرج من ميل الخط يُقارن بقيمة الليزر عند الاستخراج.",
"هناك ثلاثة مصادر رئيسية للخطأ. أولًا، وضع العلامة على حافة الهدبة لا مركزها يزيح $W$ بمقدار ثابت عند كل محطة. ثانيًا، عدّ العروض خطأً، كقياس أربعة عروض والقسمة على خمسة، يخطئ النتيجة بمقدار الخمس كله. ثالثًا، قياس بعد الشاشة $D$ من غير مستوى الشقين يزيح النقاط كلها في اتجاه واحد ويبعد الخط عن الأصل.",
"دقة هذه التجربة إذن تتوقف أساسًا على أمرين: علامتين على مركزي الهدبتين الطرفيتين بالضبط، وخط مستقيم مرسوم بعناية عبر المحطات السبع. الهدب ثابتة وحادة لأن الموجتين متماسكتان من مصدر واحد، وهذا هو السلوك المتوقع لتداخل الشق المزدوج."]},
en:{aim:"To measure the wavelength $\\lambda$ of a laser of unknown wavelength by Young's double-slit experiment, by investigating the relationship between the fringe width $x$ and the distance $D$ of the screen from the slits.",
tools:["A laser sample whose colour shows but whose wavelength is hidden.","A double slit whose separation $d$ is stated for the fitted sample.","A screen on a graduated rail moving between $D$ stations from $60$ to $120\\ \\mathrm{cm}$.","Two measuring markers dragged by hand on the screen face.","A magnified ruler read to $0.1\\ \\mathrm{mm}$."],
steps:["Choose the laser sample and note its stated slit separation $d$.","Move the screen along the rail to the first station, $D = 60\\ \\mathrm{cm}$.","Drag the two measuring markers by hand to the centres of the two outer fringes that bracket five bright fringe widths.","Read the marker positions on the magnified ruler and record the width $W$ of the five fringes.","Calculate the fringe width $x = W/5$.","Increase the screen distance by $10\\ \\mathrm{cm}$ each time and record $W$ at each station up to $120\\ \\mathrm{cm}$.","Plot the graph with the fringe width $x$ on the Y-axis and the screen distance $D$ on the X-axis."],
figcap:"The apparatus. The laser light passes through the double slit and spreads from it in two overlapping beams, received by a screen on a graduated rail. Parallel bright and dark fringes appear on the screen face, the two measuring markers bracket five bright fringe widths, and the measurement is repeated at stepped screen distances.",
secs:[
["Measuring wavelength by interference",[
"The wavelength of visible light is very small, of the order of half a micrometre. No ruler measures it directly. The wavelength is therefore measured indirectly, by a phenomenon that magnifies it into a length the eye can see and the ruler can measure. This phenomenon is **interference**.",
"In this experiment the laser light passes through two narrow, close slits. The light leaves the slits in two beams that spread and overlap on a distant screen. At some places on the screen the two waves reinforce each other and a bright fringe appears. At other places they cancel and a dark fringe appears. The distance between successive bright fringes is proportional to the wavelength itself. From this distance, the screen distance and the slit separation, the wavelength is calculated. No timing or frequency measurement is needed in this method."]],
["Two coherent waves from one source",[
"Steady interference needs two waves whose phase difference does not change with time. Two waves from independent sources do not satisfy this condition, because the phase of each source jumps at random, so the fringes move quickly and disappear. Here the two waves come from one source, the laser, divided by the two slits into two waves. Their phase difference is therefore constant, and the fringes stand still on the screen. Two waves of this kind are called **coherent**.",
"At a point on the screen the two waves arrive after travelling different paths. The difference between the two path lengths is called the **path difference**. If the path difference is a whole number of wavelengths, the waves arrive in phase, crest with crest, the interference is constructive, and the point is bright. If the path difference is half a wavelength, or an odd number of half wavelengths, crest arrives with trough, the interference is destructive, and the point is dark."]],
["The condition for bright fringes",[
"Let the slit separation be $d$, and let $\\theta$ be the angle between the direction of the point on the screen and the normal to the plane of the slits. The screen is far from the slits compared with $d$, so the two rays reaching the point may be taken as parallel. Their path difference is then $d\\sin\\theta$. The condition for a bright fringe is that the path difference equals a whole number $m$ of wavelengths:",
["eq","d\\,\\sin\\theta = m\\,\\lambda \\qquad (m = 0,\\ \\pm1,\\ \\pm2,\\ \\dots)"],
"The number $m$ is called the **order** of the fringe. The central fringe has order zero. It lies straight along the normal, because the path difference there is zero. On its two sides the bright fringes are distributed with orders $\\pm1$, $\\pm2$ and so on, with a dark fringe between every two bright ones. The whole pattern is symmetric about the central fringe.",
["fig","fringes","The light intensity on the screen. The bright fringes are evenly spaced peaks, with a dark trough between every two peaks. The distance between successive peaks is the fringe width $x$, and it is constant over the whole screen."]]],
["The fringe width on the screen",[
"Let the screen be at distance $D$ from the slits, and let $y_m$ be the distance between the $m$-th bright fringe and the central fringe. The angles here are small, because $y_m$ is in millimetres and $D$ is in tens of centimetres. For small angles $\\sin\\theta \\approx \\tan\\theta = y_m/D$. Substituting in the bright-fringe condition gives the position of the $m$-th fringe:",
["eq","y_m = m\\,\\frac{\\lambda D}{d}."],
"The distance between successive bright fringes, between $m$ and $m+1$, is called the **fringe width** $x$. From the equation above:",
["eq","x = y_{m+1} - y_m = \\frac{\\lambda D}{d}."],
"The fringe width is therefore constant over the whole screen. It does not grow or shrink away from the centre. It is directly proportional to the screen distance $D$ and to the wavelength $\\lambda$, and inversely proportional to the slit separation $d$. If the screen distance is doubled, the fringe width is doubled. If the slits are closer, that is, $d$ is smaller, the fringes are wider and easier to measure. The factor $D/d$ is enormous, of the order of ten thousand, and it is what magnifies the wavelength from fractions of a micrometre to millimetres that the ruler can measure."]],
["Why measure five fringes at once?",[
"One fringe width is a few millimetres. Placing a measuring marker on the centre of one fringe carries an unavoidable error, because a fringe is not a sharp line but a broad peak that falls off gradually. Referred to a single fringe width, this error is large.",
"The laboratory method therefore measures five fringe widths at once. The markers are placed on the centres of the two outer fringes that bracket five widths, the total length $W$ is measured, and the single fringe width is $x = W/5$. The same marker-placement error is now shared over five widths, so the error in $x$ becomes five times smaller. This is the wisdom of the method, and it is why five fringes are required, not one.",
"Mind the counting: five widths mean six bright fringes from end to end, and the markers stand on the centres of the first and the sixth. Whoever counts five fringes and divides by five has measured four widths and divided them by five, and is wrong by a whole fifth."]],
["The working equation",[
"From the fringe-width equation, $x$ is directly proportional to $D$. The graph of $x$ against $D$ is therefore a straight line through the origin. The slope of this line is",
["eq","\\text{slope} = \\frac{\\Delta x}{\\Delta D} = \\frac{\\lambda}{d}."],
"The slit separation $d$ is stated for the fitted sample. The wavelength therefore comes from the slope and the separation together:",
["eq","\\lambda = \\text{slope} \\times d."],
"The slope is taken from the best-fit line through all seven stations, not from one station. In this way the marker-placement errors are shared over all the points, and the wavelength comes from the behaviour of the whole pattern, not from a single reading. The result is reported in nanometres after the units are made consistent."]]],
expIntro:"The width of five fringes was measured at seven screen-distance stations. The first station was $60\\ \\mathrm{cm}$, and the distance was then increased by $10\\ \\mathrm{cm}$ each time up to $120\\ \\mathrm{cm}$. The readings are recorded in Table 1.",
tabs:[{cap:"Width of five fringes $W$ and fringe width $x = W/5$ at each screen distance $D$.",
cols:["Screen distance $D$ (cm)","Width of five fringes $W$ (mm)","Fringe width $x = W/5$ (mm)"],rows:7,
note:"The cells are empty for your own readings from the two marker positions on the magnified ruler."}],
expAfter:["As the screen moves away, the fringe width grows in the same proportion. This agrees with the relation $x \\propto D$. The graph of $x$ against $D$ is a straight line through the origin, as shown in Figure 3. The slope is calculated from two points on the line itself, not from two measured points: choose two distant points on the best-fit line and divide the difference in $x$ by the difference in $D$."],
gcap:"The graph of fringe width $x$ against screen distance $D$ from the recorded readings. The points follow a straight line through the origin, the triangle marks the two points used for the slope, and from the slope and the stated slit separation comes the wavelength.",
gnote:["The line passing through the origin is not a formality. At $D = 0$ there is no screen and no fringes, so the fringe width is necessarily zero. A line that misses the origin means a systematic error in the measurement, usually $D$ measured from a position other than the slits."],
concl:["The wavelength of the laser was measured with a ruler and a rail only, because the fringe width magnifies the wavelength by the enormous factor $D/d$. The wavelength extracted from the slope of the line is compared with the laser value at extraction.",
"There are three main sources of error. First, placing a marker on the edge of a fringe instead of its centre shifts $W$ by a constant amount at every station. Second, counting the widths wrongly, such as measuring four widths and dividing by five, makes the result wrong by a whole fifth. Third, measuring the screen distance $D$ from a plane other than the slits shifts all the points in one direction and moves the line away from the origin.",
"The accuracy of this experiment therefore depends mainly on two things: markers exactly on the centres of the two outer fringes, and a carefully drawn straight line through the seven stations. The fringes are steady and sharp because the two waves are coherent, from one source. This is the expected behaviour of double-slit interference."]}};
PILOT[71]={fig:"stefan",graph:{kind:"line0",dx:"Δ(T⁴−T₀⁴)",dy:"ΔS",xAr:"(T⁴ − T₀⁴)/10⁸ (K⁴)",xEn:"(T⁴ − T0⁴)/10⁸ (K⁴)",yAr:"الإشارة الصافية (mV)",yEn:"Net signal (mV)"},
brandAr:"أوربيتا — حرارة",brandEn:"Orbita — Heat",
ar:{aim:"قياس ثابت ستيفان وبولتزمان $\\sigma$ من إشعاع قرص مسوّد ساخن، بدراسة العلاقة بين القدرة الإشعاعية الصافية والقوة الرابعة لدرجة الحرارة المطلقة.",
tools:["قرص مسوّد قطره $5.0\\ \\mathrm{cm}$ معلن، بسخان درجات متدرجة.","عمود حراري فتحته $1.00\\ \\mathrm{cm^2}$ واستجابته $3.00\\ \\mathrm{mV/mW}$ معلنتان.","غالق يُفتح ويُغلق باليد بين القرص والكاشف.","بيرومتر أصغر تدريج فيه $1\\ ^\\circ\\mathrm{C}$ لقراءة حرارة القرص.","ترمومتر لحرارة الغرفة ومللي فولتميتر أصغر تدريج فيه $0.1\\ \\mathrm{mV}$."],
steps:["اختر مسافة الكاشف من قائمة العينات ولاحظ مساحة القرص وفتحة الكاشف واستجابته المعلنة.","والسخان مطفأ والقرص في حرارة الغرفة، افتح الغالق وسجّل قراءة الأساس وحرارة الغرفة.","ارفع درجة السخان وانتظر استقرار حرارة القرص.","افتح الغالق واقرأ البيرومتر والمللي فولتميتر وسجّل الصف.","كرر حتى تحمل ست درجات على الأقل بمدى $180\\ ^\\circ\\mathrm{C}$ وأحدها عند $320\\ ^\\circ\\mathrm{C}$ أو أكثر.","احسب الإشارة الصافية لكل صف بطرح قراءة الأساس من قراءتك.","ارسم الرسم البياني بالإشارة الصافية على المحور الرأسي و$(T^4 - T_0^4)$ على المحور الأفقي."],
figcap:"جهاز التجربة. قرص مسوّد ساخن يشع في كل الاتجاهات، وعمود حراري على مسافة معلومة يستقبل جزءًا صغيرًا من هذا الإشعاع عبر فتحته. الغالق بينهما يفتح ويغلق باليد، وحرارة القرص تُقرأ على البيرومتر، وخرج العمود الحراري يُقرأ على المللي فولتميتر.",
secs:[
["الإشعاع الحراري",[
"كل جسم يشع طاقة كهرومغناطيسية من سطحه. هذا هو **الإشعاع الحراري**. معدل الإشعاع يتوقف على درجة حرارة الجسم المطلقة وعلى طبيعة سطحه. الجسم الأسخن يشع أكثر، ويشع أيضًا عند أطوال موجية أقصر. قطعة حديد في حرارة الغرفة تشع في الأشعة تحت الحمراء فلا تُرى. فإذا سُخّنت احمرّت، ثم ابيضّت، لأن قمة إشعاعها تحركت نحو الأطوال الموجية المرئية.",
"**الجسم الأسود** هو الباعث المثالي. هو يمتص كل ما يسقط عليه من إشعاع، ويشع عند درجة حرارة معينة أكثر مما يشع أي جسم حقيقي عند الدرجة نفسها. لا يوجد جسم أسود كامل في المعمل، لكن سطحًا مسوّدًا بالسخام يقترب منه اقترابًا جيدًا. القرص في هذه التجربة مسوّد لهذا السبب، وانبعاثيته تُؤخذ واحدًا."]],
["قانون ستيفان وبولتزمان",[
"القدرة التي يشعها الجسم الأسود من وحدة المساحة تتناسب مع القوة الرابعة لدرجة حرارته المطلقة. هذا هو **قانون ستيفان وبولتزمان**:",
["eq","\\frac{P}{A} = \\sigma\\,T^4."],
"هنا $P$ القدرة المشعة، و$A$ مساحة السطح المشع، و$T$ درجة الحرارة المطلقة بالكلفن، و$\\sigma$ ثابت التناسب، ويسمى **ثابت ستيفان وبولتزمان**. قيمته المقبولة $5.67\\times10^{-8}\\ \\mathrm{W/m^2/K^4}$، وهي ثابت طبيعي واحد لكل الأجسام السوداء، لا تتغير بتغير المادة أو الشكل.",
"القوة الرابعة تجعل الإشعاع شديد الحساسية للحرارة. إذا ضوعفت درجة الحرارة المطلقة، ازدادت القدرة المشعة ست عشرة مرة. لهذا يبرد الجسم الساخن بالإشعاع بسرعة في البداية ثم يبطأ، ولهذا أيضًا يجب أن تكون حرارة القرص مستقرة تمامًا قبل أخذ القراءة: خطأ صغير في $T$ يكبر أربع مرات في $T^4$. ودرجة الحرارة في القانون مطلقة دائمًا، بالكلفن لا بالمئوي. من عوّض بالمئوي أخطأ خطأً فادحًا.",
["fig","planck","القدرة المشعة عند كل طول موجي لثلاث درجات حرارة. كلما ارتفعت الحرارة ازدادت المساحة تحت المنحنى بسرعة وتحركت القمة نحو أطوال موجية أقصر. المساحة الكلية تحت المنحنى هي القدرة الكلية، وهي تتناسب مع $T^4$."]]],
["القدرة الصافية: القرص والغرفة يتبادلان الإشعاع",[
"القرص في هذه التجربة لا يشع في فراغ بارد. الغرفة حوله حرارتها $T_0$، وجدرانها تشع بدورها نحو القرص. القرص إذن يشع ويمتص في الوقت نفسه. الذي يخرج منه صافيًا هو الفرق بين ما يشعه وما يمتصه من إشعاع الغرفة. القدرة الصافية من مساحة القرص $A$ هي",
["eq","P_{\\text{net}} = \\sigma A\\,(T^4 - T_0^4)."],
"عندما يكون القرص في حرارة الغرفة نفسها، $T = T_0$، تكون القدرة الصافية صفرًا. القرص ما زال يشع، لكنه يمتص بالمعدل نفسه. لهذا تبدأ التجربة بقراءة الأساس والسخان مطفأ: هذه القراءة هي صفر الصافي الذي تُطرح منه كل القراءات التالية. ولهذا أيضًا يظهر في القانون الفرق $T^4 - T_0^4$ لا $T^4$ وحدها. إهمال حد الغرفة خطأ صغير عند الحرارة العالية، لكنه خطأ كبير عند الدرجات الأولى القريبة من حرارة الغرفة."]],
["هندسة الكشف: ما يصل إلى العمود الحراري",[
"القرص يشع في نصف الفضاء كله أمامه. الكاشف فتحة صغيرة على مسافة $d$ منه، فلا يصله إلا كسر صغير من القدرة الصافية. هذا الكسر تحدده الهندسة وحدها: مساحة القرص $A$، ومساحة فتحة الكاشف $a$، والمسافة $d$ بينهما. القدرة الواصلة إلى الكاشف هي",
["eq","P_{\\text{det}} = \\sigma\\,(T^4 - T_0^4)\\,\\frac{Aa}{\\pi d^2}."],
"العامل $Aa/(\\pi d^2)$ يسمى **العامل الهندسي**. هو صغير جدًا، لأن الفتحة صغيرة والمسافة كبيرة بالقياس إليها. إذا ضوعفت المسافة، نقصت القدرة الواصلة إلى الربع. لهذا تختار مسافة الكاشف من قائمة العينات وتثبتها طوال القياس: تغييرها في المنتصف يغيّر العامل الهندسي ويكسر الخط المستقيم.",
"الكاشف **عمود حراري**: وصلات حرارية متتالية تحوّل القدرة الإشعاعية الساقطة على فتحته إلى جهد بالمللي فولت. معايرته معلنة، واستجابته $3.00\\ \\mathrm{mV/mW}$. خرجه إذن مقياس للقدرة الواصلة إليه، لا لحرارة القرص مباشرة. حرارة القرص تدخل من القانون نفسه، من قراءة البيرومتر."]],
["معادلة العمل",[
"الإشارة الصافية $S$، وهي قراءة المللي فولتميتر بعد طرح الأساس، تساوي الاستجابة في القدرة الواصلة. بالتعويض:",
["eq","S = \\mathcal{R}\\,\\sigma\\,\\frac{Aa}{\\pi d^2}\\,(T^4 - T_0^4),"],
"حيث $\\mathcal{R}$ استجابة العمود الحراري. كل ما في الطرف الأيمن ثابت إلا الفرق $(T^4 - T_0^4)$. رسم الإشارة الصافية ضد هذا الفرق إذن خط مستقيم يمر بنقطة الأصل، وميله",
["eq","\\text{slope} = \\mathcal{R}\\,\\sigma\\,\\frac{Aa}{\\pi d^2}."],
"كل كمية في الميل معلومة أو معلنة إلا $\\sigma$ نفسها. بحل المعادلة لها يأتي ثابت ستيفان وبولتزمان من ميل خطك أنت، ويُقارن بالقيمة المقبولة. الميل يؤخذ من خط أفضل مطابقة عبر الدرجات كلها، وكلما اتسع مدى الحرارة ثبت الميل، ولهذا يُشترط مدى $180\\ ^\\circ\\mathrm{C}$ على الأقل ودرجة عند $320\\ ^\\circ\\mathrm{C}$ أو أكثر."]]],
expIntro:"قِيست الإشارة عند ست درجات حرارة على الأقل للقرص، بعد قراءة الأساس والسخان مطفأ. القراءات تُسجَّل في جدول 1.",
tabs:[{cap:"حرارة القرص $T$ وإشارة العمود الحراري عند كل درجة سخان.",
cols:["حرارة القرص $T$ (°C)","حرارة القرص $T$ (K)","قراءة العداد (mV)","الإشارة الصافية $S$ (mV)"],rows:7,
note:"الصف الأول قراءة الأساس والسخان مطفأ. الخلايا فارغة لقراءاتك أنت على البيرومتر والمللي فولتميتر، والإشارة الصافية هي القراءة ناقص الأساس."}],
expAfter:["كلما ارتفعت حرارة القرص ازدادت الإشارة الصافية بسرعة متزايدة، لا بمعدل ثابت. هذا هو أثر القوة الرابعة. لكن رسم الإشارة ضد $(T^4 - T_0^4)$ يستقيم على خط يمر بنقطة الأصل، كما في شكل 3. الميل يُحسب من نقطتين بعيدتين على الخط نفسه."],
gcap:"رسم الإشارة الصافية ضد $(T^4 - T_0^4)$ من القراءات المسجلة. النقاط تتبع خطًا مستقيمًا يمر بنقطة الأصل، والمثلث يحدد النقطتين المستعملتين في حساب الميل، ومن الميل والعامل الهندسي ومعايرة الكاشف يأتي ثابت ستيفان وبولتزمان.",
gnote:["استقامة هذا الرسم هي اختبار القانون نفسه. لو كانت القدرة تتناسب مع $T^3$ أو $T^5$ لانحنى الرسم انحناءً واضحًا. الخط المستقيم المار بالأصل يعني أن القوة الرابعة هي القوة الصحيحة، وأن طرح حد الغرفة $T_0^4$ كان لازمًا لمرور الخط بالأصل."],
concl:["قيس ثابت ستيفان وبولتزمان من إشعاع قرص مسوّد، واستُخرج من ميل خط الإشارة الصافية ضد $(T^4 - T_0^4)$، وقورن بالقيمة المقبولة $5.67\\times10^{-8}\\ \\mathrm{W/m^2/K^4}$.",
"هناك ثلاثة مصادر رئيسية للخطأ. أولًا، قراءة حرارة القرص قبل استقرارها: القوة الرابعة تضخّم أي خطأ في $T$ أربع مرات نسبيًا. ثانيًا، إهمال قراءة الأساس أو أخذها والقرص ما زال دافئًا من درجة سابقة، فينزاح الصافي كله. ثالثًا، انبعاثية القرص المسوّد أقل من واحد بقليل في الحقيقة، فتخرج $\\sigma$ المقاسة أقل من المقبولة بمقدار هذا النقص نفسه.",
"دقة هذه التجربة إذن تتوقف أساسًا على أمرين: صبر على استقرار الحرارة عند كل درجة، ومدى حراري واسع يثبّت ميل الخط. الإشارة ازدادت بالقوة الرابعة للحرارة المطلقة، وهذا هو السلوك المتوقع لجسم أسود يتبادل الإشعاع مع غرفته."]},
en:{aim:"To measure the Stefan–Boltzmann constant $\\sigma$ from the radiation of a blackened hot disc, by investigating the relationship between the net radiated power and the fourth power of the absolute temperature.",
tools:["A blackened disc of stated diameter $5.0\\ \\mathrm{cm}$, with a stepped heater.","A thermopile of stated aperture $1.00\\ \\mathrm{cm^2}$ and responsivity $3.00\\ \\mathrm{mV/mW}$.","A shutter opened and closed by hand between the disc and the detector.","A pyrometer of least count $1\\ ^\\circ\\mathrm{C}$ for the disc temperature.","A room thermometer and a millivoltmeter of least count $0.1\\ \\mathrm{mV}$."],
steps:["Choose the detector distance from the sample list and note the disc area, the detector aperture and its stated responsivity.","With the heater off and the disc at room temperature, open the shutter and record the baseline reading and the room temperature.","Raise the heater step and wait for the disc temperature to settle.","Open the shutter, read the pyrometer and the millivoltmeter, and record the row.","Repeat until you hold at least six steps spanning $180\\ ^\\circ\\mathrm{C}$, one of them at $320\\ ^\\circ\\mathrm{C}$ or more.","Calculate the net signal for each row by subtracting the baseline reading from your reading.","Plot the graph with the net signal on the Y-axis and $(T^4 - T_0^4)$ on the X-axis."],
figcap:"The apparatus. A blackened hot disc radiates in all directions, and a thermopile at a known distance receives a small part of this radiation through its aperture. The shutter between them opens and closes by hand, the disc temperature is read on the pyrometer, and the thermopile output is read on the millivoltmeter.",
secs:[
["Thermal radiation",[
"Every body radiates electromagnetic energy from its surface. This is **thermal radiation**. The rate of radiation depends on the absolute temperature of the body and on the nature of its surface. A hotter body radiates more, and it also radiates at shorter wavelengths. A piece of iron at room temperature radiates in the infrared and is not seen. Heated, it glows red, then white, because the peak of its radiation has moved towards visible wavelengths.",
"The **black body** is the ideal radiator. It absorbs all the radiation falling on it, and at a given temperature it radiates more than any real body at the same temperature. No complete black body exists in the laboratory, but a surface blackened with soot approaches it well. The disc in this experiment is blackened for this reason, and its emissivity is taken as one."]],
["The Stefan–Boltzmann law",[
"The power radiated by a black body from unit area is proportional to the fourth power of its absolute temperature. This is the **Stefan–Boltzmann law**:",
["eq","\\frac{P}{A} = \\sigma\\,T^4."],
"Here $P$ is the radiated power, $A$ is the area of the radiating surface, $T$ is the absolute temperature in kelvin, and $\\sigma$ is the constant of proportionality, called the **Stefan–Boltzmann constant**. Its accepted value is $5.67\\times10^{-8}\\ \\mathrm{W/m^2/K^4}$, one natural constant for all black bodies, unchanged by material or shape.",
"The fourth power makes radiation extremely sensitive to temperature. If the absolute temperature is doubled, the radiated power increases sixteen times. This is why a hot body cools by radiation quickly at first and then slowly, and it is also why the disc temperature must be completely steady before a reading is taken: a small error in $T$ grows fourfold in $T^4$. The temperature in the law is always absolute, in kelvin, not in Celsius. Whoever substitutes Celsius is badly wrong.",
["fig","planck","The radiated power at each wavelength for three temperatures. As the temperature rises, the area under the curve grows quickly and the peak moves towards shorter wavelengths. The total area under the curve is the total power, and it is proportional to $T^4$."]]],
["Net power: the disc and the room exchange radiation",[
"The disc in this experiment does not radiate into a cold vacuum. The room around it is at temperature $T_0$, and its walls radiate back towards the disc. The disc therefore radiates and absorbs at the same time. What leaves it net is the difference between what it radiates and what it absorbs from the room radiation. The net power from the disc area $A$ is",
["eq","P_{\\text{net}} = \\sigma A\\,(T^4 - T_0^4)."],
"When the disc is at room temperature itself, $T = T_0$, the net power is zero. The disc still radiates, but it absorbs at the same rate. This is why the experiment begins with the baseline reading with the heater off: this reading is the zero of net power from which all later readings are subtracted. It is also why the difference $T^4 - T_0^4$ appears in the law, not $T^4$ alone. Neglecting the room term is a small error at high temperature, but a large error at the first steps near room temperature."]],
["Detection geometry: what reaches the thermopile",[
"The disc radiates into the whole half-space in front of it. The detector is a small aperture at distance $d$ from it, so only a small fraction of the net power reaches it. This fraction is fixed by geometry alone: the disc area $A$, the detector aperture area $a$, and the distance $d$ between them. The power reaching the detector is",
["eq","P_{\\text{det}} = \\sigma\\,(T^4 - T_0^4)\\,\\frac{Aa}{\\pi d^2}."],
"The factor $Aa/(\\pi d^2)$ is called the **geometrical factor**. It is very small, because the aperture is small and the distance is large compared with it. If the distance is doubled, the power reaching the detector falls to one quarter. This is why you choose the detector distance from the sample list and keep it fixed through the measurement: changing it in the middle changes the geometrical factor and breaks the straight line.",
"The detector is a **thermopile**: thermocouple junctions in series that convert the radiant power falling on its aperture into a voltage in millivolts. Its calibration is stated, with responsivity $3.00\\ \\mathrm{mV/mW}$. Its output is therefore a measure of the power reaching it, not of the disc temperature directly. The disc temperature enters through the law itself, from the pyrometer reading."]],
["The working equation",[
"The net signal $S$, the millivoltmeter reading after the baseline is subtracted, equals the responsivity times the power reaching the detector. Substituting:",
["eq","S = \\mathcal{R}\\,\\sigma\\,\\frac{Aa}{\\pi d^2}\\,(T^4 - T_0^4),"],
"where $\\mathcal{R}$ is the thermopile responsivity. Everything on the right side is constant except the difference $(T^4 - T_0^4)$. The graph of the net signal against this difference is therefore a straight line through the origin, with slope",
["eq","\\text{slope} = \\mathcal{R}\\,\\sigma\\,\\frac{Aa}{\\pi d^2}."],
"Every quantity in the slope is known or stated except $\\sigma$ itself. Solving the equation for it gives the Stefan–Boltzmann constant from the slope of your own line, to be compared with the accepted value. The slope is taken from the best-fit line through all the steps, and the wider the temperature range, the firmer the slope. This is why a span of at least $180\\ ^\\circ\\mathrm{C}$ and a step at $320\\ ^\\circ\\mathrm{C}$ or more are required."]]],
expIntro:"The signal was measured at at least six disc temperatures, after the baseline reading with the heater off. The readings are recorded in Table 1.",
tabs:[{cap:"Disc temperature $T$ and thermopile signal at each heater step.",
cols:["Disc temperature $T$ (°C)","Disc temperature $T$ (K)","Meter reading (mV)","Net signal $S$ (mV)"],rows:7,
note:"The first row is the baseline with the heater off. The cells are empty for your own pyrometer and millivoltmeter readings, and the net signal is the reading minus the baseline."}],
expAfter:["As the disc temperature rises, the net signal grows at an ever faster rate, not at a constant rate. This is the effect of the fourth power. But the graph of the signal against $(T^4 - T_0^4)$ straightens onto a line through the origin, as shown in Figure 3. The slope is calculated from two distant points on the line itself."],
gcap:"The graph of net signal against $(T^4 - T_0^4)$ from the recorded readings. The points follow a straight line through the origin, the triangle marks the two points used for the slope, and from the slope, the geometrical factor and the detector calibration comes the Stefan–Boltzmann constant.",
gnote:["The straightness of this graph is the test of the law itself. If the power were proportional to $T^3$ or $T^5$, the graph would curve clearly. The straight line through the origin means the fourth power is the correct power, and that subtracting the room term $T_0^4$ was necessary for the line to pass through the origin."],
concl:["The Stefan–Boltzmann constant was measured from the radiation of a blackened disc, extracted from the slope of the net-signal line against $(T^4 - T_0^4)$, and compared with the accepted value $5.67\\times10^{-8}\\ \\mathrm{W/m^2/K^4}$.",
"There are three main sources of error. First, reading the disc temperature before it settles: the fourth power magnifies any error in $T$ fourfold in relative terms. Second, neglecting the baseline reading, or taking it while the disc is still warm from a previous step, which shifts the whole net signal. Third, the emissivity of the blackened disc is in truth slightly less than one, so the measured $\\sigma$ comes out below the accepted value by just this shortfall.",
"The accuracy of this experiment therefore depends mainly on two things: patience for the temperature to settle at each step, and a wide temperature range to fix the slope of the line. The signal grew with the fourth power of the absolute temperature. This is the expected behaviour of a black body exchanging radiation with its room."]}};
PILOT[82]={fig:"coil",graph:{kind:"lineInt",xAr:"x² (cm²)",xEn:"x² (cm²)",yAr:"(b₀/b)⅔",yEn:"(b0/b)⅔"},
brandAr:"أوربيتا — مغناطيسية",brandEn:"Orbita — Magnetism",
ar:{aim:"قياس كثافة الفيض المغناطيسي على محور ملف دائري معلوم عدد اللفات، واستخراج نصف قطر الملف من شكل المجال على محوره.",
tools:["ملف دائري لفاته $N$ ونصف قطره $R$ معلنان على المنصة.","مسبار هول على عربة يتحرك باليد على مسطرة سنتيمترية صفرها مستوى الملف.","مصدر قدرة ببكرة تيار وأميتر يُقرأ عند كل موضع.","عداد مسبار هول يقرأ كثافة الفيض بالمللي تسلا بأصغر تدريج $0.01\\ \\mathrm{mT}$."],
steps:["اختر الملف ولاحظ لفاته ونصف قطره المعلنين.","اضبط التيار ببكرة المصدر وانتظر ثباته.","حرّك مسبار هول باليد على المسطرة إلى مركز الملف أولًا، واقرأ الأميتر والعداد وسجّل الصف.","حرّك المسبار إلى مواضع متدرجة على المحور في الاتجاهين، وسجّل كثافة الفيض عند كل موضع.","كرر حتى تحمل المركز وثمانية مواضع مختلفة أخرى على الأقل، حتى $11\\ \\mathrm{cm}$ أو أكثر من المركز.","ارسم خريطة المجال: كثافة الفيض ضد الموضع، ثم رسم التخطيط $(b_0/b)^{2/3}$ ضد $x^2$."],
figcap:"جهاز التجربة. ملف دائري يمر فيه تيار معلوم، ومسبار هول يتحرك باليد على مسطرة على محور الملف من المركز إلى الخارج في الاتجاهين. العداد يقرأ كثافة الفيض عند كل موضع، فتُبنى خريطة المجال على المحور نقطة نقطة.",
secs:[
["المجال المغناطيسي لتيار دائري",[
"التيار الكهربائي يولّد حوله مجالًا مغناطيسيًا. في سلك مستقيم يلف المجال حول السلك في دوائر. فإذا لُفّ السلك نفسه في حلقة، اجتمعت مساهمات أجزائه كلها على محور الحلقة في اتجاه واحد، فنشأ على المحور مجال قوي منتظم الاتجاه. لفّ الحلقة $N$ مرة في ملف يضاعف المجال $N$ مرة، لأن كل لفة تساهم بالمساهمة نفسها.",
"هذا الملف الدائري هو أبسط مصدر مجال يمكن حساب مجاله حسابًا تامًا من المبادئ الأولى. التماثل فيه كامل حول المحور، وهذا التماثل وحده يختصر الحساب كله."]],
["اشتقاق مجال المحور من قانون بيو وسافار",[
"**قانون بيو وسافار** يعطي مساهمة عنصر تيار صغير في المجال عند نقطة. خذ عنصرًا من الملف طوله $dl$، ونقطة على المحور على بعد $x$ من مركز الملف. بعد العنصر عن النقطة هو $\\sqrt{R^2 + x^2}$، وهو البعد نفسه لكل عناصر الملف. مساهمة العنصر في كثافة الفيض مقدارها",
["eq","dB = \\frac{\\mu_0 I\\,dl}{4\\pi\\,(R^2 + x^2)}."],
"اتجاه هذه المساهمة عمودي على المستوى الذي يحوي العنصر والنقطة. لها مركبة على المحور ومركبة عمودية عليه. لكل عنصر في الملف عنصر يقابله على الجانب الآخر: مركبتاهما العموديتان متعاكستان فتلغي إحداهما الأخرى، ومركبتاهما على المحور في اتجاه واحد فتتجمعان. المجال الكلي إذن على المحور وحده. مركبة العنصر على المحور هي $dB$ مضروبة في $R/\\sqrt{R^2+x^2}$، وبجمع العناصر على محيط الملف كله، $\\oint dl = 2\\pi R$، ولعدد $N$ من اللفات:",
["eq","B(x) = \\frac{\\mu_0 N I R^2}{2\\,(R^2 + x^2)^{3/2}} = \\frac{\\mu_0 N I}{2R}\\left(1 + \\frac{x^2}{R^2}\\right)^{-3/2}."],
"هنا $\\mu_0$ نفاذية الفراغ، و$I$ التيار، و$R$ نصف قطر الملف، و$x$ البعد عن المركز على المحور. لاحظ أن $x$ يدخل مربعًا: المجال متماثل تمامًا على جانبي المركز، وهو ما ستراه في خريطتك."]],
["قيمة المركز وموضع نصف القيمة",[
"عند مركز الملف، $x = 0$، يبلغ المجال أقصاه:",
["eq","B_0 = \\frac{\\mu_0 N I}{2R}."],
"كلما ابتعدت عن المركز على المحور نقص المجال. يهبط إلى نصف قيمة المركز عند موضع محدد: بمساواة النسبة $B/B_0$ بالنصف وحل المعادلة يخرج $x \\approx 0.766\\,R$ على كل جانب. هذا الموضع ليس نصف القطر ولا نصفه، بل عدد يفرضه الأس $3/2$ في القانون. قياس موضعي نصف القيمة على الجانبين يعطي نصف القطر وحده، وهذه طريقة ثانية لاستخراجه من خريطتك.",
"بعيدًا عن الملف، عندما $x$ أكبر بكثير من $R$، يهبط المجال كمقلوب مكعب البعد، $B \\propto 1/x^3$. هذا سلوك **ثنائي القطب المغناطيسي**: من بعيد لا يرى المجال تفاصيل الملف، بل عزمه المغناطيسي وحده. وملفا هلمهولتز تطبيق مباشر لهذا القانون: ملفان متماثلان على بعد نصف قطر بينهما يجعلان المجال بينهما منتظمًا تقريبًا، لأن هبوط كل ملف يعوّضه صعود الآخر.",
["fig","bellfield","كثافة الفيض على محور الملف الدائري. المنحنى جرس متماثل حول المركز، قمته $B_0$ عند المركز، ويهبط إلى نصف القمة عند $x \\approx 0.766\\,R$ على كل جانب."]]],
["مسبار هول: قياس كثافة الفيض",[
"المسبار شريحة شبه موصلة يمر فيها تيار ثابت. إذا اخترقها مجال مغناطيسي عمودي على وجهها، دفعت قوة لورنتز الشحنات المتحركة إلى جانب واحد من الشريحة، فنشأ جهد عرضي يتناسب مع كثافة الفيض. هذا هو **تأثير هول**، والعداد يحوّل الجهد إلى قراءة بالمللي تسلا مباشرة.",
"المسبار إذن يقيس مركبة المجال العمودية على وجهه وحده. إذا مال المسبار عن المحور، قاس المركبة على محوره هو، فنقصت القراءة بجيب تمام زاوية الميل. وإذا أُزيح شعاعيًا عن خط المحور، قاس مجالًا آخر فعلًا، لأن قانون المحور لا يصف النقاط خارج المحور. الصفان كلاهما يُستبعد وسببه مسمّى: المحاذاة هنا جزء من القياس لا تفصيل شكلي."]],
["تخطيط القانون ومعادلة العمل",[
"التيار قد يتغير قليلًا بين موضع وآخر، لذلك تُقسم كل قراءة على التيار المقروء معها: $b = B/I$. بهذا يزول أثر ضبط التيار من الخريطة كلها، ويبقى شكل المجال وحده. من قانون المحور، نسبة المركز إلى أي موضع هي",
["eq","\\frac{b_0}{b} = \\left(1 + \\frac{x^2}{R^2}\\right)^{3/2}."],
"رفع الطرفين للقوة $2/3$ يلغي الأس $3/2$ ويخطّط القانون تمامًا:",
["eq","\\left(\\frac{b_0}{b}\\right)^{2/3} = 1 + \\frac{x^2}{R^2}."],
"رسم $(b_0/b)^{2/3}$ ضد $x^2$ إذن خط مستقيم مقطعه واحد بالضرورة، لأن عند المركز $x = 0$ والنسبة واحد. ميل الخط هو $1/R^2$، فنصف قطر الملف يأتي من الميل وحده:",
["eq","R = \\frac{1}{\\sqrt{\\text{slope}}}."],
"نصف القطر هنا مستخرج من شكل المجال كله، من مواضع على الجانبين حتى $11\\ \\mathrm{cm}$ أو أكثر، ويُقارن بنصف القطر المعلن على المنصة. وقيمة المركز المقاسة تُقارن بقيمتها النظرية $\\mu_0 NI/(2R)$. التجربة الواحدة تتحقق من الاشتقاق كله ومن قيمته الحدّية معًا، وتصير الهندسة نفسها نتيجة مقاسة لا معطى جاهزًا."]]],
expIntro:"قِيست كثافة الفيض عند المركز وعند ثمانية مواضع مختلفة أخرى على الأقل على جانبيه. القراءات تُسجَّل في جدول 1.",
tabs:[{cap:"موضع المسبار $x$ على المحور وكثافة الفيض $B$ والتيار $I$ عند كل موضع.",
cols:["الموضع $x$ (cm)","كثافة الفيض $B$ (mT)","التيار $I$ (A)","$b = B/I$ (mT/A)"],rows:9,
note:"الخلايا فارغة لقراءاتك أنت على المسطرة والعداد والأميتر. المواضع على الجانبين، وإشارة $x$ تدل على الجانب."}],
expAfter:["كثافة الفيض أكبر ما تكون عند المركز، وتهبط على الجانبين بتماثل، فيخرج منحنى الجرس المتوقع. أما رسم التخطيط $(b_0/b)^{2/3}$ ضد $x^2$ فيستقيم على خط مقطعه واحد، كما في شكل 3. الميل يُحسب من نقطتين بعيدتين على الخط نفسه."],
gcap:"رسم التخطيط $(b_0/b)^{2/3}$ ضد $x^2$ من القراءات المسجلة. النقاط تتبع خطًا مستقيمًا مقطعه واحد، ومن ميله يأتي نصف قطر الملف.",
gnote:["مقطع الخط واحد ليس صدفة رسم. هو نتيجة مباشرة لأن النسبة عند المركز واحد بالتعريف. خط مقطعه بعيد عن الواحد يعني أن قراءة المركز نفسها مشكوك فيها، أو أن صفر المسطرة ليس في مستوى الملف."],
concl:["رُسمت خريطة المجال على محور الملف الدائري من قراءات المسبار، واستُخرج نصف قطر الملف من ميل خط التخطيط وقورن بالمعلن، وقورنت قيمة المركز بقيمتها النظرية $\\mu_0 NI/(2R)$.",
"هناك ثلاثة مصادر رئيسية للخطأ. أولًا، ميل المسبار عن المحور يجعله يقيس مركبة المجال على محوره فقط، فتنقص القراءة بجيب تمام الزاوية. ثانيًا، إزاحة المسبار شعاعيًا عن خط المحور تجعله يقيس مجالًا لا يصفه قانون المحور أصلًا. ثالثًا، قراءة المركز وحدها تدخل في كل نسبة $b_0/b$، فخطأ فيها يزيح الخط كله، ولهذا تُقرأ بعناية والتيار ثابت.",
"دقة هذه التجربة إذن تتوقف أساسًا على أمرين: محاذاة المسبار على خط المحور تمامًا، ومواضع بعيدة بما يكفي على الجانبين لتثبيت ميل الخط. المجال رسم جرسًا متماثلًا حول المركز وهبط إلى نصفه عند $0.766\\,R$، وهذا هو السلوك المتوقع من قانون بيو وسافار."]},
en:{aim:"To measure the magnetic flux density on the axis of a circular coil of known turns, and to extract the radius of the coil from the shape of the field on its axis.",
tools:["A circular coil whose turns $N$ and radius $R$ are stated on the bench.","A Hall probe on a carriage moved by hand on a centimetre ruler whose zero is the plane of the coil.","A power supply with a current knob and an ammeter read at every position.","A Hall probe meter reading flux density in millitesla to a least count of $0.01\\ \\mathrm{mT}$."],
steps:["Choose the coil and note its stated turns and radius.","Set the current with the supply knob and wait for it to settle.","Move the Hall probe by hand on the ruler to the centre of the coil first, read the ammeter and the meter, and record the row.","Move the probe to stepped positions on the axis in both directions, recording the flux density at each position.","Repeat until you hold the centre and at least eight other distinct positions, out to $11\\ \\mathrm{cm}$ or more from the centre.","Draw the field map: flux density against position, then the linearised plot $(b_0/b)^{2/3}$ against $x^2$."],
figcap:"The apparatus. A circular coil carries a known current, and a Hall probe moves by hand on a ruler along the axis of the coil from the centre outwards in both directions. The meter reads the flux density at each position, so the field map on the axis is built point by point.",
secs:[
["The magnetic field of a circular current",[
"An electric current produces a magnetic field around it. In a straight wire the field circles the wire. If the same wire is wound into a loop, the contributions of all its parts add up on the axis of the loop in one direction, and a strong field of steady direction arises on the axis. Winding the loop $N$ times into a coil multiplies the field $N$ times, because every turn contributes the same contribution.",
"This circular coil is the simplest field source whose field can be calculated completely from first principles. Its symmetry about the axis is complete, and this symmetry alone shortens the whole calculation."]],
["Deriving the axial field from the Biot–Savart law",[
"The **Biot–Savart law** gives the contribution of a small current element to the field at a point. Take an element of the coil of length $dl$, and a point on the axis at distance $x$ from the centre of the coil. The distance from the element to the point is $\\sqrt{R^2 + x^2}$, the same distance for every element of the coil. The contribution of the element to the flux density has magnitude",
["eq","dB = \\frac{\\mu_0 I\\,dl}{4\\pi\\,(R^2 + x^2)}."],
"The direction of this contribution is perpendicular to the plane containing the element and the point. It has a component along the axis and a component perpendicular to it. For every element of the coil there is an element opposite it: their perpendicular components are opposite and cancel, and their axial components point the same way and add. The total field is therefore along the axis alone. The axial component of the element is $dB$ multiplied by $R/\\sqrt{R^2+x^2}$, and summing the elements round the whole circumference, $\\oint dl = 2\\pi R$, for $N$ turns:",
["eq","B(x) = \\frac{\\mu_0 N I R^2}{2\\,(R^2 + x^2)^{3/2}} = \\frac{\\mu_0 N I}{2R}\\left(1 + \\frac{x^2}{R^2}\\right)^{-3/2}."],
"Here $\\mu_0$ is the permeability of free space, $I$ the current, $R$ the coil radius, and $x$ the distance from the centre along the axis. Note that $x$ enters squared: the field is completely symmetric on the two sides of the centre, which is what you will see in your map."]],
["The centre value and the half-value position",[
"At the centre of the coil, $x = 0$, the field is greatest:",
["eq","B_0 = \\frac{\\mu_0 N I}{2R}."],
"As you move away from the centre along the axis, the field decreases. It falls to half the centre value at a definite position: setting the ratio $B/B_0$ equal to one half and solving gives $x \\approx 0.766\\,R$ on each side. This position is neither the radius nor half of it, but a number imposed by the exponent $3/2$ in the law. Measuring the two half-value positions gives the radius by itself, a second way of extracting it from your map.",
"Far from the coil, when $x$ is much larger than $R$, the field falls as the inverse cube of the distance, $B \\propto 1/x^3$. This is the behaviour of a **magnetic dipole**: from far away the field does not see the details of the coil, only its magnetic moment. Helmholtz coils are a direct application of this law: two identical coils separated by one radius make the field between them nearly uniform, because the fall of each coil is compensated by the rise of the other.",
["fig","bellfield","The flux density on the axis of the circular coil. The curve is a bell symmetric about the centre, with peak $B_0$ at the centre, falling to half the peak at $x \\approx 0.766\\,R$ on each side."]]],
["The Hall probe: measuring flux density",[
"The probe is a semiconductor slice carrying a steady current. If a magnetic field crosses it perpendicular to its face, the Lorentz force pushes the moving charges to one side of the slice, and a transverse voltage arises, proportional to the flux density. This is the **Hall effect**, and the meter converts the voltage into a reading in millitesla directly.",
"The probe therefore measures only the component of the field perpendicular to its face. If the probe tilts away from the axis, it measures the component along its own axis, and the reading falls by the cosine of the tilt angle. If it is displaced radially from the axis line, it measures a genuinely different field, because the axial law does not describe points off the axis. Both rows are excluded with their cause named: alignment here is part of the measurement, not a formality."]],
["Linearising the law and the working equation",[
"The current may change slightly between one position and another, so each reading is divided by the current read with it: $b = B/I$. In this way the effect of the current setting is removed from the whole map, and only the shape of the field remains. From the axial law, the ratio of the centre to any position is",
["eq","\\frac{b_0}{b} = \\left(1 + \\frac{x^2}{R^2}\\right)^{3/2}."],
"Raising both sides to the power $2/3$ cancels the exponent $3/2$ and linearises the law completely:",
["eq","\\left(\\frac{b_0}{b}\\right)^{2/3} = 1 + \\frac{x^2}{R^2}."],
"The graph of $(b_0/b)^{2/3}$ against $x^2$ is therefore a straight line whose intercept is necessarily one, because at the centre $x = 0$ and the ratio is one. The slope of the line is $1/R^2$, so the coil radius comes from the slope alone:",
["eq","R = \\frac{1}{\\sqrt{\\text{slope}}}."],
"The radius here is extracted from the shape of the whole field, from positions on both sides out to $11\\ \\mathrm{cm}$ or more, and is compared with the radius stated on the bench. The measured centre value is compared with its theoretical value $\\mu_0 NI/(2R)$. The one experiment tests the whole derivation and its limiting value together, and the geometry itself becomes a measured result, not a ready-made given."]]],
expIntro:"The flux density was measured at the centre and at at least eight other distinct positions on its two sides. The readings are recorded in Table 1.",
tabs:[{cap:"Probe position $x$ on the axis, flux density $B$ and current $I$ at each position.",
cols:["Position $x$ (cm)","Flux density $B$ (mT)","Current $I$ (A)","$b = B/I$ (mT/A)"],rows:9,
note:"The cells are empty for your own ruler, meter and ammeter readings. Positions are on both sides, and the sign of $x$ shows the side."}],
expAfter:["The flux density is greatest at the centre and falls symmetrically on the two sides, giving the expected bell curve. The linearised plot $(b_0/b)^{2/3}$ against $x^2$ straightens onto a line of intercept one, as shown in Figure 3. The slope is calculated from two distant points on the line itself."],
gcap:"The linearised plot $(b_0/b)^{2/3}$ against $x^2$ from the recorded readings. The points follow a straight line of intercept one, and from its slope comes the radius of the coil.",
gnote:["The intercept of one is not a drawing accident. It is a direct result of the ratio at the centre being one by definition. A line whose intercept is far from one means the centre reading itself is doubtful, or the ruler zero is not in the plane of the coil."],
concl:["The field map on the axis of the circular coil was drawn from the probe readings, the coil radius was extracted from the slope of the linearised line and compared with the stated value, and the centre value was compared with its theoretical value $\\mu_0 NI/(2R)$.",
"There are three main sources of error. First, tilting the probe away from the axis makes it measure only the component along its own axis, so the reading falls by the cosine of the angle. Second, displacing the probe radially from the axis line makes it measure a field the axial law does not describe at all. Third, the centre reading alone enters every ratio $b_0/b$, so an error in it shifts the whole line, which is why it is read carefully with the current steady.",
"The accuracy of this experiment therefore depends mainly on two things: aligning the probe exactly on the axis line, and positions far enough out on both sides to fix the slope of the line. The field drew a bell symmetric about the centre and fell to half at $0.766\\,R$. This is the behaviour expected from the Biot–Savart law."]}};
PILOT[63]={fig:"sonometer",graph:{kind:"line0",dx:"ΔT",dy:"Δ(2fL)²",xAr:"الشد T (N)",xEn:"Tension T (N)",yAr:"مربع السرعة (2fL)² ((m/s)²)",yEn:"(2fL)² ((m/s)²)"},
brandAr:"أوربيتا — موجات",brandEn:"Orbita — Waves",
ar:{aim:"قياس الكثافة الخطية $\\mu$ لسلك فولاذي بالسونوميتر، بدراسة العلاقة بين طول رنين الوتر المشدود وشدّه وتردد الشوكة الرنانة.",
tools:["سونوميتر بسلك فولاذي قطرُه معلن، فوق صندوق رنين خشبي.","شوكات رنانة تردداتها معلنة.","كتل معلّقة معلّمة تشد السلك فوق بكرة.","جسر متحرك يتحرك باليد على مسطرة المنصة.","راكب ورقي صغير يوضع فوق الوتر."],
steps:["اختر السلك ولاحظ قطره المعلن.","اختر شوكة رنانة وكتلة معلقة، فالشد هو وزن الكتلة.","المس الشوكة لضربها فتطنّ فوق الوتر.","حرّك الجسر المتحرك باليد على المسطرة ملليمترًا بملليمتر وأنت تراقب سعة اهتزاز الوتر والراكب الورقي.","عندما تبلغ السعة أقصاها ويقفز الراكب، اقرأ طول الرنين $L$ وسجّله قبل خفوت الصوت.","كرر الصيد لست تركيبات مختلفة على الأقل، بينها ثلاث كتل وثلاث شوكات.","ارسم الرسم البياني بمربع $(2fL)$ على المحور الرأسي والشد $T$ على المحور الأفقي."],
figcap:"جهاز التجربة. سلك فولاذي مشدود فوق صندوق رنين بين جسر ثابت وجسر متحرك، وطرفه يمر فوق بكرة إلى كتلة معلقة شدُّها هو وزن الكتلة. الشوكة الرنانة المضروبة فوق الوتر هي المُجبِر، والراكب الورقي فوق الوتر يقفز عندما يبلغ الاهتزاز أقصاه عند الرنين.",
secs:[
["الموجات الواقفة في وتر مشدود",[
"السونوميتر منصة لدراسة اهتزاز وتر مشدود. السلك ممدود فوق صندوق خشبي أجوف، صندوق الرنين، بين جسرين: جسر ثابت وجسر متحرك يحدد طول الجزء المهتز. طرف السلك يمر فوق بكرة ويحمل كتلة معلقة، فشد السلك هو وزن الكتلة بالضبط.",
"حين يُجبر الوتر على الاهتزاز بتردد قريب من أحد تردداته الطبيعية، تقف عليه **موجة واقفة**: نقاط لا تتحرك أبدًا تسمى **عقدًا**، ونقاط تهتز بأقصى سعة تسمى **بطونًا**. الشكل لا يسافر على الوتر، بل يهتز في مكانه، ولهذا سميت الموجة واقفة. الصندوق الأجوف تحت الوتر يضخّم الصوت فيُسمع الرنين بوضوح."]],
["سرعة الموجة في الوتر",[
"موجة مستعرضة على وتر شدّه $T$ وكثافته الخطية $\\mu$، أي كتلة وحدة الطول منه، سرعتها",
["eq","v = \\sqrt{\\frac{T}{\\mu}}."],
"المعنى الفيزيائي واضح: الشد الأكبر يعيد كل جزء من الوتر إلى موضعه بقوة أكبر، فتسافر الموجة أسرع. والكتلة الأكبر تقاوم التسارع، فتسافر الموجة أبطأ. السرعة لا تتوقف على سعة الاهتزاز ولا على تردده، بل على الشد والكثافة الخطية وحدهما. الكثافة الخطية لسلك قطره معلوم تتوقف على كثافة مادته ومساحة مقطعه، وهي المجهول الذي تقيسه هذه التجربة: كمية لا تراها العين، تُستخرج من أطوال وترددات وأوزان تراها."]],
["الترددات الطبيعية والنغمة الأساسية",[
"الوتر مثبت عند الجسرين، فعند كل جسر عقدة بالضرورة. أطول موجة واقفة تناسب هذا الشرط لها عقدتان عند الطرفين وبطن واحد في المنتصف، وطولها ضعف طول الوتر المهتز: $\\lambda = 2L$. هذه هي **النغمة الأساسية**، أخفض تردد طبيعي للوتر. ترددها من علاقة الموجة $v = f\\lambda$ وسرعة الوتر:",
["eq","f = \\frac{v}{2L} = \\frac{1}{2L}\\sqrt{\\frac{T}{\\mu}}."],
"فوق النغمة الأساسية توجد نغمات أعلى: موجة طولها $L$ ببطنين، وأخرى طولها $2L/3$ بثلاثة بطون، وهكذا. تردداتها مضاعفات صحيحة لتردد النغمة الأساسية. هذه السلسلة هي أساس الآلات الوترية كلها: تقصير الوتر يرفع النغمة، وزيادة الشد ترفعها، والوتر الأثقل يخفضها.",
["fig","standing","الموجات الواقفة الأولى على وتر مثبت الطرفين. النغمة الأساسية ببطن واحد وطول موجتها ضعف طول الوتر، وفوقها النغمتان الثانية والثالثة ببطنين وثلاثة بطون."]]],
["الرنين والراكب الورقي",[
"الشوكة الرنانة المضروبة هي المُجبِر: تهتز بترددها المعلن الثابت وتدفع الوتر به. ما دام تردد الوتر الطبيعي بطوله الحالي بعيدًا عن تردد الشوكة، بقي اهتزاز الوتر ضعيفًا. فإذا حرّكت الجسر حتى ساوى الطول المهتزُّ الترددَ الطبيعي للوتر ترددَ الشوكة، حدث **الرنين**: قفزت السعة إلى أقصاها، وقذفت الراكب الورقي عن الوتر.",
"الرنين إذن هو أداة القياس هنا. موضعه حاد: تحريك الجسر ملليمترًا واحدًا في أي اتجاه يُهبط السعة بوضوح. الرنين الصحيح هو الموضع الذي تهبط فيه السعة في اتجاهي الملليمتر معًا، لا أول موضع تبدو فيه كبيرة. والراكب الورقي شاهد موضوعي على القمة، لا تقدير بالعين وحدها. ولأن صوت الشوكة يخفت مع الزمن، يُسجَّل طول الرنين قبل خفوت الصوت، وإلا ضاع الصيد. التسجيل والشوكة صامتة مرفوض وسببه مسمّى، لأنه لا رنين بلا مُجبِر."]],
["معادلة العمل",[
"من معادلة النغمة الأساسية، بتربيع الطرفين وتجميع الكميات المقاسة في طرف واحد:",
["eq","(2fL)^2 = \\frac{T}{\\mu}."],
"الطرف الأيسر كله مقاس: التردد معلن على الشوكة، والطول يُقرأ على المسطرة عند الرنين. الطرف الأيمن الشد مقسومًا على المجهول الوحيد $\\mu$. رسم $(2fL)^2$ ضد الشد $T$ إذن خط مستقيم يمر بنقطة الأصل، وميله",
["eq","\\text{slope} = \\frac{1}{\\mu}."],
"الكثافة الخطية هي مقلوب ميل خطك، مستخرجة من ست تركيبات مختلفة على الأقل بينها ثلاث كتل وثلاث شوكات. تنويع الكتلة والشوكة معًا مهم: بهذا لا يأتي الخط من تغيير كمية واحدة، بل من قانون يربط ثلاث كميات، فإذا استقام الرسم تأكد القانون كله. القيمة المستخرجة تُقارن بقيمة السلك التي تُكشف عند الاستخراج."]]],
expIntro:"صِيد طول الرنين لست تركيبات مختلفة على الأقل من الشوكات والكتل. القراءات تُسجَّل في جدول 1.",
tabs:[{cap:"تردد الشوكة $f$ والكتلة المعلقة وطول الرنين $L$ عند كل تركيبة.",
cols:["تردد الشوكة $f$ (Hz)","الكتلة المعلقة (kg)","الشد $T$ (N)","طول الرنين $L$ (m)"],rows:6,
note:"الخلايا فارغة لتركيباتك أنت وأطوال الرنين كما قرأتها على المسطرة عند قفزة الراكب."}],
expAfter:["كلما زاد الشد طال طول الرنين عند الشوكة نفسها، وكلما زاد تردد الشوكة قصُر الطول عند الشد نفسه. هذا يوافق معادلة النغمة الأساسية. رسم $(2fL)^2$ ضد $T$ خط مستقيم يمر بنقطة الأصل، كما في شكل 3. الميل يُحسب من نقطتين بعيدتين على الخط نفسه."],
gcap:"رسم $(2fL)^2$ ضد الشد $T$ من القراءات المسجلة. النقاط تتبع خطًا مستقيمًا يمر بنقطة الأصل، والمثلث يحدد النقطتين المستعملتين في حساب الميل، ومقلوب الميل هو الكثافة الخطية للسلك.",
gnote:["مرور الخط بنقطة الأصل متوقع: بلا شد لا موجة ولا رنين، فالطرف الأيسر صفر. نقطة بعيدة عن الخط غالبًا صيد خارج القمة: طول سُجّل والسعة لم تبلغ أقصاها بعد."],
concl:["قِيست الكثافة الخطية للسلك الفولاذي من أطوال رنينه مع شوكات معلومة التردد وكتل معلومة، واستُخرجت من مقلوب ميل خط $(2fL)^2$ ضد الشد، وقورنت بقيمة السلك المكشوفة عند الاستخراج.",
"هناك ثلاثة مصادر رئيسية للخطأ. أولًا، تسجيل طول خارج قمة الرنين، حيث السعة كبيرة لكنها ليست القصوى، فينزاح الطول عن قيمته الحقيقية. ثانيًا، خفوت صوت الشوكة أثناء الصيد، فتضعف القمة ويصعب تحديد موضعها. ثالثًا، احتكاك البكرة ينقص الشد الفعلي في السلك عن وزن الكتلة قليلًا، فينزاح الخط كله انزياحًا صغيرًا.",
"دقة هذه التجربة إذن تتوقف أساسًا على أمرين: صيد القمة الحقيقية التي تهبط السعة على جانبيها، وتسجيل الطول قبل خفوت الصوت. الراكب قفز عند الرنين وحده، وهذا هو السلوك المتوقع لوتر ترددُه الطبيعي يساوي تردد المُجبِر."]},
en:{aim:"To measure the linear density $\\mu$ of a steel wire with the sonometer, by investigating the relationship between the resonance length of the stretched wire, its tension, and the frequency of the tuning fork.",
tools:["A sonometer with a steel wire of stated diameter, over a wooden resonance box.","Tuning forks of stated frequencies.","Labelled hanging masses stretching the wire over a pulley.","A movable bridge moved by hand on the bench ruler.","A small paper rider placed on the wire."],
steps:["Choose the wire and note its stated diameter.","Choose a tuning fork and a hanging mass; the tension is the weight of the mass.","Touch the fork to strike it, so it sounds above the wire.","Move the movable bridge by hand on the ruler, millimetre by millimetre, watching the vibration amplitude of the wire and the paper rider.","When the amplitude is greatest and the rider jumps, read the resonance length $L$ and record it before the sound dies away.","Repeat the hunt for at least six different combinations, among them three masses and three forks.","Plot the graph with $(2fL)^2$ on the Y-axis and the tension $T$ on the X-axis."],
figcap:"The apparatus. A steel wire is stretched over a resonance box between a fixed bridge and a movable bridge, and its end passes over a pulley to a hanging mass whose weight is the tension. The struck tuning fork above the wire is the driver, and the paper rider on the wire jumps when the vibration is greatest at resonance.",
secs:[
["Standing waves on a stretched wire",[
"The sonometer is a bench for studying the vibration of a stretched wire. The wire is stretched over a hollow wooden box, the resonance box, between two bridges: a fixed bridge and a movable bridge that sets the length of the vibrating part. The end of the wire passes over a pulley and carries a hanging mass, so the tension in the wire is exactly the weight of the mass.",
"When the wire is driven at a frequency near one of its natural frequencies, a **standing wave** stands on it: points that never move, called **nodes**, and points that vibrate with the greatest amplitude, called **antinodes**. The pattern does not travel along the wire but vibrates in place, which is why the wave is called standing. The hollow box under the wire amplifies the sound, so the resonance is heard clearly."]],
["The speed of the wave on the wire",[
"A transverse wave on a wire of tension $T$ and linear density $\\mu$, the mass of unit length of it, has speed",
["eq","v = \\sqrt{\\frac{T}{\\mu}}."],
"The physical meaning is clear: a greater tension pulls each part of the wire back to its position with a greater force, so the wave travels faster. A greater mass resists acceleration, so the wave travels more slowly. The speed depends on neither the amplitude nor the frequency of the vibration, but on the tension and the linear density alone. The linear density of a wire of known diameter depends on the density of its material and its cross-sectional area, and it is the unknown this experiment measures: a quantity the eye does not see, extracted from lengths, frequencies and weights that it does."]],
["Natural frequencies and the fundamental",[
"The wire is fixed at the two bridges, so at each bridge there is necessarily a node. The longest standing wave satisfying this condition has two nodes at the ends and one antinode in the middle, and its wavelength is twice the vibrating length: $\\lambda = 2L$. This is the **fundamental**, the lowest natural frequency of the wire. Its frequency, from the wave relation $v = f\\lambda$ and the wire speed, is",
["eq","f = \\frac{v}{2L} = \\frac{1}{2L}\\sqrt{\\frac{T}{\\mu}}."],
"Above the fundamental there are higher harmonics: a wave of length $L$ with two antinodes, another of length $2L/3$ with three antinodes, and so on. Their frequencies are whole-number multiples of the fundamental frequency. This series is the basis of all stringed instruments: shortening the string raises the note, increasing the tension raises it, and a heavier string lowers it.",
["fig","standing","The first standing waves on a wire fixed at both ends. The fundamental has one antinode and a wavelength twice the wire length, and above it the second and third harmonics with two and three antinodes."]]],
["Resonance and the paper rider",[
"The struck tuning fork is the driver: it vibrates at its stated, constant frequency and drives the wire with it. As long as the natural frequency of the wire at its present length is far from the fork frequency, the vibration of the wire stays weak. If you move the bridge until the natural frequency of the vibrating length equals the fork frequency, **resonance** occurs: the amplitude jumps to its maximum, and throws the paper rider off the wire.",
"Resonance is therefore the measuring instrument here. Its position is sharp: moving the bridge one millimetre in either direction lowers the amplitude clearly. The true resonance is the position where the amplitude falls on both millimetre sides, not the first position where it looks large. The paper rider is an objective witness of the peak, not an estimate by eye alone. And because the fork sound dies away with time, the resonance length is recorded before the sound fades, or the hunt is lost. Recording with the fork silent is excluded with its cause named, because there is no resonance without a driver."]],
["The working equation",[
"From the fundamental equation, squaring both sides and gathering the measured quantities on one side:",
["eq","(2fL)^2 = \\frac{T}{\\mu}."],
"The whole left side is measured: the frequency is stated on the fork, and the length is read on the ruler at resonance. The right side is the tension divided by the single unknown $\\mu$. The graph of $(2fL)^2$ against the tension $T$ is therefore a straight line through the origin, with slope",
["eq","\\text{slope} = \\frac{1}{\\mu}."],
"The linear density is the reciprocal of the slope of your line, extracted from at least six different combinations among them three masses and three forks. Varying the mass and the fork together matters: the line then comes not from changing one quantity, but from a law relating three quantities, so if the graph straightens, the whole law is confirmed. The extracted value is compared with the wire value revealed at extraction."]]],
expIntro:"The resonance length was hunted for at least six different combinations of forks and masses. The readings are recorded in Table 1.",
tabs:[{cap:"Fork frequency $f$, hanging mass and resonance length $L$ at each combination.",
cols:["Fork frequency $f$ (Hz)","Hanging mass (kg)","Tension $T$ (N)","Resonance length $L$ (m)"],rows:6,
note:"The cells are empty for your own combinations and the resonance lengths as you read them on the ruler at the rider's jump."}],
expAfter:["As the tension increases, the resonance length grows for the same fork, and as the fork frequency increases, the length shortens at the same tension. This agrees with the fundamental equation. The graph of $(2fL)^2$ against $T$ is a straight line through the origin, as shown in Figure 3. The slope is calculated from two distant points on the line itself."],
gcap:"The graph of $(2fL)^2$ against tension $T$ from the recorded readings. The points follow a straight line through the origin, the triangle marks the two points used for the slope, and the reciprocal of the slope is the linear density of the wire.",
gnote:["The line passing through the origin is expected: with no tension there is no wave and no resonance, so the left side is zero. A point far from the line is usually a hunt off the peak: a length recorded while the amplitude had not yet reached its maximum."],
concl:["The linear density of the steel wire was measured from its resonance lengths with forks of known frequency and known masses, extracted from the reciprocal of the slope of the $(2fL)^2$ against tension line, and compared with the wire value revealed at extraction.",
"There are three main sources of error. First, recording a length off the resonance peak, where the amplitude is large but not greatest, which shifts the length from its true value. Second, the fork sound dying away during the hunt, so the peak weakens and its position is hard to fix. Third, friction in the pulley reduces the actual tension in the wire slightly below the weight of the mass, shifting the whole line a little.",
"The accuracy of this experiment therefore depends mainly on two things: hunting the true peak where the amplitude falls on both sides, and recording the length before the sound fades. The rider jumped at resonance alone. This is the behaviour expected of a wire whose natural frequency equals the driver frequency."]}};
PILOT[68]={fig:"cantilever",graph:{kind:"line0",dx:"ΔW",dy:"Δδ",xAr:"الحمل W (N)",xEn:"Load W (N)",yAr:"هبوط الطرف الحر δ (mm)",yEn:"Free-end deflection δ (mm)"},
brandAr:"أوربيتا — خواص المادة",brandEn:"Orbita — Matter",
ar:{aim:"قياس معامل يونج لمادة عارضة مثبتة من طرف واحد، بدراسة العلاقة بين هبوط طرفها الحر والحمل المعلق عنده.",
tools:["عارضة مستطيلة المقطع مثبتة من طرف واحد في كتلة تثبيت، طولها الحر $L = 0.60\\ \\mathrm{m}$.","قدمة لقياس عرض العارضة $b$ وسمكها $d$ بالمليمتر.","علّاقة كتل عند الطرف الحر.","مؤشر قياس لقراءة هبوط الطرف الحر $\\delta$."],
steps:["اختر العارضة من قائمة العينات.","المس القدمة وقِس عرض العارضة $b$ وسمكها $d$ بالمليمتر قبل أي حمل، وسجّل قراءتيك.","علّق كتلة عند الطرف الحر واقرأ هبوط الطرف $\\delta$ على مؤشر القياس وسجّله.","كرر عند ستة أحمال متباعدة.","ارسم الرسم البياني بهبوط الطرف $\\delta$ على المحور الرأسي والحمل $W$ على المحور الأفقي."],
figcap:"جهاز التجربة. عارضة مستطيلة المقطع مثبتة تثبيتًا تامًا من طرفها الأيسر في كتلة ثقيلة، وطرفها الأيمن حر يحمل علّاقة كتل. تحت الحمل يهبط الطرف الحر بمقدار $\\delta$ يُقرأ على مؤشر القياس، والطول الحر $L$ يقاس من وجه المشبك إلى نقطة التحميل.",
secs:[
["قياس معامل يونج بالانحناء",[
"معامل يونج $E$ يقاس بطريقتين عامتين. في الاختبار الساكن يُعلَّق حمل على العينة وتُقاس استطالتها. وفي اختبار الانحناء تُثنى العينة بحمل عرضي ويُقاس هبوطها بدل استطالتها. هذه التجربة تستعمل طريقة الانحناء: عارضة مثبتة من طرف واحد، وحمل عند طرفها الحر، والهبوط يُقاس عند أحمال متزايدة. معامل يونج يُحسب بعد ذلك من الهبوط والحمل وأبعاد العارضة.",
"عارضة مثبتة من طرف واحد بهذه الصورة تسمى **كابوليًا**. التثبيت التام يعني أن المقطع عند المشبك لا يهبط ولا يدور. هذا الشرط وحده هو ما يميز الكابولي عن قضيب مستند إلى حافتي سكين وحمله في المنتصف: هناك مسندان بسيطان، وهنا مثبت واحد وحمل عند الطرف الحر."]],
["انحناء العارضة: الشد والضغط والسطح المتعادل",[
"حين يهبط الطرف الحر تحت الحمل تنحني العارضة إلى أسفل. الطبقات داخل العارضة المنحنية لا تتشوه بالصورة نفسها. الطبقات العليا تتمدد، فهي تحت إجهاد شد. والطبقات السفلى تنضغط، فهي تحت إجهاد ضغط. وبين الجانبين، في منتصف العارضة، يوجد سطح لا يتمدد ولا ينضغط. هذا السطح يسمى **السطح المتعادل**، وطوله لا يتغير أثناء الانحناء.",
"قانون هوك يربط الإجهاد في طبقة بانفعالها عن طريق معامل يونج $E$:",
["eq","\\sigma = E\\,\\varepsilon."],
"الانفعال يتوقف على موضع الطبقة. إذا انحنى السطح المتعادل بنصف قطر تقوّس $R$، فطبقة على بعد $z$ من السطح المتعادل انفعالها $\\varepsilon = z/R$، وإجهادها إذن",
["eq","\\sigma = \\frac{E z}{R}."],
"الإجهاد صفر عند السطح المتعادل، ويزداد متناسبًا مع البعد $z$ عنه. كل هذه الإجهادات الداخلية معًا تنتج **عزم انحناء**، وهو الأثر الذي يحاول إعادة العارضة إلى وضعها المستقيم.",
["fig","bending","انحناء الكابولي. العارضة مثبتة من طرف وطرفها الحر منزاح جانبًا. جانب يتمدد (شد) وجانب ينضغط (ضغط)، والسطح المتعادل في المنتصف يحفظ طوله."]]],
["عزم الانحناء وعزم قصور المقطع",[
"عزم الانحناء هو مجموع عزوم الإجهادات الداخلية حول السطح المتعادل:",
["eq","M = \\int z\\,\\sigma\\,dA = \\frac{E}{R}\\int z^2\\,dA = \\frac{EI}{R}, \\qquad I = \\int z^2\\,dA."],
"الكمية $I$ تسمى **عزم قصور** المقطع. لعارضة مستطيلة عرضها $b$ وسمكها في اتجاه الهبوط $d$،",
["eq","I = \\frac{b d^3}{12}."],
"السمك يظهر مكعبًا $d^3$ في هذه المعادلة. هذا يعني أن السمك له أثر قوي في الانحناء: إذا ضوعف السمك صار $I$ ثمانية أمثاله، وصارت العارضة أصعب انحناءً بكثير. ولهذا يُقاس السمك بالقدمة بعناية خاصة: خطأ نسبي صغير في $d$ يتضاعف ثلاث مرات في $I$ وفي $E$ المستخرج.",
"للانحرافات الصغيرة يُكتب التقوّس $1/R \\approx d^2y/dx^2$، حيث $x$ البعد عن المشبك و$y$ هبوط العارضة عند تلك النقطة. عزم الانحناء يُكتب إذن بصورة أويلر وبرنولي:",
["eq","M(x) = E I\\,\\frac{d^2y}{dx^2}."]]],
["عزم الانحناء على طول الكابولي وتكامل الهبوط",[
"حمل $W$ عند الطرف الحر: عزم الانحناء عند مقطع على بعد $x$ من المشبك هو الحمل في بعده عن نقطة التحميل،",
["eq","M(x) = -W\\,(L - x)."],
"العزم صفر عند الطرف الحر، وأقصى ما يكون عند وجه التثبيت، حيث يجب أن يقاوم المشبك عزم الحمل كله. لهذا تنكسر العوارض الكابولية عند التثبيت لا عند الحمل، ولهذا سمك العارضة عند جذرها هو الحاسم في البناء.",
"بتكامل معادلة الانحناء على طول العارضة، مع شرطي التثبيت عند المشبك: هبوط صفري وميل صفري، يخرج هبوط الطرف الحر:",
["eq","\\delta = \\frac{W L^3}{3 E I}."],
"الهبوط يتناسب مع الحمل ومكعب الطول الحر، وعكسيًا مع $EI$. الطول الحر يدخل مكعبًا: زيادة الطول إلى مثليه ترفع الهبوط عند الحمل نفسه إلى ثمانية أمثاله. وقارن بقضيب على مسندين بحره الطول نفسه وحمله في المنتصف، هبوطه $WL^3/(48EI)$: معامل الكابولي أكبر ست عشرة مرة، فالكابولي ينحني أكثر بكثير بالحمل نفسه، وهو ما يجعل هبوطه كبيرًا سهل القياس بمؤشر."]],
["معادلة العمل",[
"من معادلة الهبوط، $\\delta$ يتناسب طرديًا مع $W$. رسم $\\delta$ ضد $W$ إذن خط مستقيم يمر بنقطة الأصل، وميله",
["eq","\\text{slope} = \\frac{\\Delta\\delta}{\\Delta W} = \\frac{L^3}{3EI}."],
"الطول الحر $L$ يقاس من وجه المشبك إلى نقطة التحميل، لا طول العارضة كله، وهو معلن $0.60\\ \\mathrm{m}$. وعزم القصور $I$ يأتي من قياسي القدمة $b$ و$d$. معامل يونج إذن من الميل وحده:",
["eq","E = \\frac{L^3}{3\\,I\\times\\text{slope}}."],
"على المنصة ثلاث عوارض: ألومنيوم ونحاس أصفر وفولاذ، وإكمال أي واحدة يحقق الهدف. الميل يؤخذ من خط أفضل مطابقة عبر الأحمال الستة، لا من حمل واحد، فتتوزع أخطاء قراءة المؤشر على النقاط كلها."]]],
expIntro:"قِيس هبوط الطرف الحر عند ستة أحمال متباعدة، بعد قياس عرض العارضة وسمكها بالقدمة. القراءات تُسجَّل في جدول 1.",
tabs:[{cap:"الحمل $W$ عند الطرف الحر وهبوط الطرف $\\delta$ عند كل حمل.",
cols:["الكتلة المعلقة (kg)","الحمل $W$ (N)","هبوط الطرف $\\delta$ (mm)"],rows:6,
note:"الخلايا فارغة لأحمالك أنت وقراءات المؤشر كما رأيتها. قياسا القدمة $b$ و$d$ يُسجَّلان قبل أي حمل."}],
expAfter:["كلما زاد الحمل زاد الهبوط بالنسبة نفسها. هذا يوافق العلاقة $\\delta \\propto W$ في منطقة المرونة. رسم $\\delta$ ضد $W$ خط مستقيم يمر بنقطة الأصل، كما في شكل 3. الميل يُحسب من نقطتين بعيدتين على الخط نفسه."],
gcap:"رسم هبوط الطرف الحر $\\delta$ ضد الحمل $W$ من القراءات المسجلة. النقاط تتبع خطًا مستقيمًا يمر بنقطة الأصل، والمثلث يحدد النقطتين المستعملتين في حساب الميل، ومن الميل وأبعاد المقطع يأتي معامل يونج.",
gnote:["استقامة الخط هي علامة منطقة المرونة: العارضة تعود إلى وضعها إذا رُفع الحمل. انحناء الخط عند الأحمال الكبيرة يعني تجاوز حد المرونة، وقياسات ما بعده لا تصلح لاستخراج $E$."],
concl:["قِيس معامل يونج لمادة العارضة من انحناء طرفها الحر تحت أحمال متزايدة، واستُخرج من ميل خط الهبوط ضد الحمل، وقورن بالقيمة المقبولة لمادة العارضة.",
"هناك ثلاثة مصادر رئيسية للخطأ. أولًا، قياس السمك $d$: يدخل مكعبًا في عزم القصور، فخطأ صغير فيه يتضاعف ثلاث مرات في $E$. ثانيًا، الطول الحر الفعلي قد يختلف قليلًا عن المعلن إذا قبض المشبك جزءًا من العارضة حُسب في الطول، وهو يدخل مكعبًا أيضًا. ثالثًا، قراءة المؤشر قبل سكون العارضة تمامًا بعد تعليق الحمل، فالاهتزاز المتبقي يزيح القراءة.",
"دقة هذه التجربة إذن تتوقف أساسًا على أمرين: قياس دقيق للسمك بالقدمة، وتثبيت تام لا يدور عنده الجذر. الهبوط تناسب مع الحمل ومكعب الطول، وهذا هو السلوك المتوقع لعارضة مرنة في منطقة هوك."]},
en:{aim:"To measure Young's modulus of the material of a beam fixed at one end, by investigating the relationship between the deflection of its free end and the load hung at that end.",
tools:["A beam of rectangular section fixed at one end in a clamping block, of free length $L = 0.60\\ \\mathrm{m}$.","A caliper for measuring the beam width $b$ and thickness $d$ in millimetres.","A mass hanger at the free end.","A deflection indicator for reading the free-end deflection $\\delta$."],
steps:["Choose the beam from the sample list.","Touch the caliper and measure the beam width $b$ and thickness $d$ in millimetres before any load, and record your two readings.","Hang a mass at the free end, read the free-end deflection $\\delta$ on the indicator, and record it.","Repeat at six spaced loads.","Plot the graph with the free-end deflection $\\delta$ on the Y-axis and the load $W$ on the X-axis."],
figcap:"The apparatus. A beam of rectangular section is clamped completely at its left end in a heavy block, and its right end is free and carries a mass hanger. Under the load the free end deflects by $\\delta$, read on the indicator, and the free length $L$ is measured from the clamp face to the loading point.",
secs:[
["Measuring Young's modulus by bending",[
"Young's modulus $E$ can be measured by two general methods. In a static test, a load is hung on the sample and its extension is measured. In a bending test, the sample is bent by a transverse load and its deflection is measured instead of its extension. This experiment uses the bending method: a beam fixed at one end, a load at its free end, and the deflection measured at increasing loads. Young's modulus is then calculated from the deflections, the loads and the beam dimensions.",
"A beam fixed at one end in this way is called a **cantilever**. Complete clamping means that the section at the clamp neither deflects nor rotates. This condition alone is what distinguishes the cantilever from a bar resting on two knife edges with its load in the middle: there two simple supports, here one clamp and a load at the free end."]],
["Bending of the beam: tension, compression and the neutral surface",[
"When the free end deflects under the load, the beam bends downwards. The layers inside the bent beam are not deformed in the same way. The upper layers are stretched, so they are under tensile stress. The lower layers are compressed, so they are under compressive stress. Between the two sides, in the middle of the beam, there is a surface that is neither stretched nor compressed. This surface is called the **neutral surface**, and its length does not change during bending.",
"Hooke's law relates the stress in a layer to its strain through Young's modulus $E$:",
["eq","\\sigma = E\\,\\varepsilon."],
"The strain depends on the position of the layer. If the neutral surface bends with radius of curvature $R$, then a layer at distance $z$ from the neutral surface has strain $\\varepsilon = z/R$, and its stress is therefore",
["eq","\\sigma = \\frac{E z}{R}."],
"The stress is zero at the neutral surface. It increases in proportion to the distance $z$ from this surface. All of these internal stresses together produce a **bending moment**, the effect that tries to return the beam to its straight position.",
["fig","bending","Bending of the cantilever. The beam is clamped at one end and its free end is displaced sideways. One side is stretched (tension), the other side is squeezed (compression), and the neutral surface in the middle keeps its length."]]],
["The bending moment and the moment of inertia of the section",[
"The bending moment is the sum of the moments of the internal stresses about the neutral surface:",
["eq","M = \\int z\\,\\sigma\\,dA = \\frac{E}{R}\\int z^2\\,dA = \\frac{EI}{R}, \\qquad I = \\int z^2\\,dA."],
"The quantity $I$ is called the **moment of inertia** of the section. For a rectangular beam of width $b$ and thickness $d$ in the direction of deflection,",
["eq","I = \\frac{b d^3}{12}."],
"The thickness appears cubed, as $d^3$, in this equation. This means that the thickness has a strong effect on bending: if the thickness is doubled, $I$ becomes eight times larger, and the beam becomes much harder to bend. This is why the thickness is measured with the caliper with special care: a small relative error in $d$ is tripled in $I$ and in the extracted $E$.",
"For small deflections, the curvature can be written as $1/R \\approx d^2y/dx^2$, where $x$ is the distance from the clamp and $y$ is the deflection of the beam at that point. The bending moment can therefore be written in the Euler–Bernoulli form:",
["eq","M(x) = E I\\,\\frac{d^2y}{dx^2}."]]],
["The bending moment along the cantilever and integrating the deflection",[
"With a load $W$ at the free end, the bending moment at a section at distance $x$ from the clamp is the load times its distance from the loading point,",
["eq","M(x) = -W\\,(L - x)."],
"The moment is zero at the free end, and greatest at the clamp face, where the clamp must resist the whole moment of the load. This is why cantilever beams break at the clamp, not at the load, and why the thickness of the beam at its root is what matters in construction.",
"Integrating the bending equation along the beam, with the clamping conditions at the clamp, zero deflection and zero slope, gives the free-end deflection:",
["eq","\\delta = \\frac{W L^3}{3 E I}."],
"The deflection is proportional to the load and to the cube of the free length, and inversely proportional to $EI$. The free length enters cubed: increasing the length to twice raises the deflection at the same load to eight times. Compare a bar on two supports of the same span with its load in the middle, whose deflection is $WL^3/(48EI)$: the cantilever coefficient is sixteen times larger, so the cantilever bends much more under the same load, which is what makes its deflection large and easy to measure with an indicator."]],
["The working equation",[
"From the deflection equation, $\\delta$ is directly proportional to $W$. The graph of $\\delta$ against $W$ is therefore a straight line through the origin, with slope",
["eq","\\text{slope} = \\frac{\\Delta\\delta}{\\Delta W} = \\frac{L^3}{3EI}."],
"The free length $L$ is measured from the clamp face to the loading point, not the whole length of the beam, and is stated as $0.60\\ \\mathrm{m}$. The moment of inertia $I$ comes from the two caliper measurements $b$ and $d$. Young's modulus therefore comes from the slope alone:",
["eq","E = \\frac{L^3}{3\\,I\\times\\text{slope}}."],
"Three beams stand on the bench: aluminium, brass and steel, and completing any one meets the goal. The slope is taken from the best-fit line through the six loads, not from one load, so the indicator-reading errors are shared over all the points."]]],
expIntro:"The free-end deflection was measured at six spaced loads, after the beam width and thickness were measured with the caliper. The readings are recorded in Table 1.",
tabs:[{cap:"Load $W$ at the free end and free-end deflection $\\delta$ at each load.",
cols:["Hanging mass (kg)","Load $W$ (N)","Free-end deflection $\\delta$ (mm)"],rows:6,
note:"The cells are empty for your own loads and indicator readings as you saw them. The two caliper measurements $b$ and $d$ are recorded before any load."}],
expAfter:["As the load increases, the deflection grows in the same proportion. This agrees with the relation $\\delta \\propto W$ in the elastic region. The graph of $\\delta$ against $W$ is a straight line through the origin, as shown in Figure 3. The slope is calculated from two distant points on the line itself."],
gcap:"The graph of free-end deflection $\\delta$ against load $W$ from the recorded readings. The points follow a straight line through the origin, the triangle marks the two points used for the slope, and from the slope and the section dimensions comes Young's modulus.",
gnote:["The straightness of the line is the sign of the elastic region: the beam returns to its position when the load is removed. Curvature of the line at large loads means the elastic limit has been passed, and measurements beyond it do not serve for extracting $E$."],
concl:["Young's modulus of the beam material was measured from the bending of its free end under increasing loads, extracted from the slope of the deflection against load line, and compared with the accepted value for the beam material.",
"There are three main sources of error. First, measuring the thickness $d$: it enters cubed in the moment of inertia, so a small error in it is tripled in $E$. Second, the actual free length may differ slightly from the stated value if the clamp grips a part of the beam counted in the length, and it too enters cubed. Third, reading the indicator before the beam has completely settled after hanging the load, so the remaining vibration shifts the reading.",
"The accuracy of this experiment therefore depends mainly on two things: a careful caliper measurement of the thickness, and complete clamping with no rotation at the root. The deflection was proportional to the load and to the cube of the length. This is the behaviour expected of an elastic beam in the Hooke region."]}};
PILOT[33]={fig:"photo",graph:{kind:"cross",xAr:"التردد f (10¹⁴ Hz)",xEn:"Frequency f (10¹⁴ Hz)",yAr:"جهد الإيقاف Vs (V)",yEn:"Stopping voltage Vs (V)"},
brandAr:"أوربيتا — الفيزياء الحديثة",brandEn:"Orbita — Modern Physics",
ar:{aim:"قياس ثابت بلانك $h$ ودالة شغل معدن من التأثير الكهروضوئي، بدراسة العلاقة بين جهد إيقاف الإلكترونات المنبعثة وتردد الضوء الساقط.",
tools:["خلية ضوئية مفرّغة بكاثود معدن دالة شغله مخفية ومجمّع.","عجلة مرشحات بثمانية مصادر معلنة التردد من $5.00$ إلى $8.85$ في $10^{14}\\ \\mathrm{Hz}$ تُدار باليد.","بكرة جهد إعاقة وفولتميتر لقراءة جهد الإيقاف.","عداد تيار ضوئي يصفر عند إيقاف أسرع الإلكترونات."],
steps:["اختر عينة المعدن؛ دالة شغلها مخفية.","أدر عجلة المرشحات باليد إلى مصدر معلن التردد.","ارفع جهد الإعاقة ببكرته حتى يصفر عداد التيار الضوئي.","اقرأ الفولتميتر واكتب جهد الإيقاف $V_s$ كما رأيته.","كرر حتى ستة مصادر باعثة محسوبة على الأقل؛ المصدر تحت العتبة لا انبعاث منه وصفّه مستبعد بسببه.","ارسم الرسم البياني بجهد الإيقاف $V_s$ على المحور الرأسي والتردد $f$ على المحور الأفقي."],
figcap:"جهاز التجربة. ضوء معلوم التردد يسقط على كاثود معدني داخل خلية مفرّغة فينبعث منه إلكترونات نحو المجمّع. جهد إعاقة يُرفع بالبكرة حتى يصفر التيار الضوئي، فيكون جهد الإيقاف مقياسًا لطاقة أسرع الإلكترونات المنبعثة.",
secs:[
["التأثير الكهروضوئي وفشل نظرية الموجة",[
"حين يسقط ضوء على سطح معدن نظيف، تنبعث منه إلكترونات. هذا هو **التأثير الكهروضوئي**. نظرية الموجة الكلاسيكية تتنبأ بثلاثة أشياء: أن ينبعث إلكترونات بأي تردد إذا اشتد الضوء وانتظرنا زمنًا كافيًا لتجميع الطاقة، وأن تزداد طاقة الإلكترونات المنبعثة مع شدة الضوء، وأن يتأخر الانبعاث زمنًا حتى تتراكم الطاقة على الإلكترون الواحد.",
"المشاهدة تناقض الثلاثة. تحت تردد معين، **تردد العتبة**، لا ينبعث إلكترون واحد مهما اشتد الضوء ومهما طال التعريض. وفوق العتبة تزداد طاقة أسرع الإلكترونات مع التردد، لا مع الشدة: الشدة الأكبر تزيد عدد الإلكترونات المنبعثة ولا تزيد طاقة الواحد منها. والانبعاث فوري، لا تأخير فيه حتى عند أضعف شدة. هذه الحقائق الثلاث هي التي أسقطت صورة الموجة المستمرة لطاقة الضوء."]],
["فوتونات أينشتاين",[
"فسّر أينشتاين التأثير بفرض أن طاقة الضوء ليست موزعة باستمرار على جبهة الموجة، بل محزومة في كمّات تسمى **فوتونات**. طاقة الفوتون الواحد تتناسب مع تردد الضوء، وثابت التناسب هو **ثابت بلانك** $h$:",
["eq","E_{\\text{photon}} = h f."],
"في التصادم الواحد يمتص إلكترون واحد فوتونًا واحدًا كاملًا، ويأخذ طاقته كلها دفعة واحدة. لهذا لا يوجد تأخير: الطاقة تصل في حزمة واحدة. ولهذا لا تنفع الشدة تحت العتبة: الشدة الأكبر تعني فوتونات أكثر، لكن طاقة كل فوتون ما زالت أصغر من اللازم لتحرير إلكترون واحد.",
["fig","photon","كل فوتون يعطي طاقته كلها لإلكترون واحد. إذا كانت طاقة الفوتون $hf$ أصغر من دالة الشغل $\\phi$ لم ينبعث شيء، والفائض فوقها يظهر طاقة حركية للإلكترون المنبعث."]]],
["دالة الشغل ومعادلة أينشتاين",[
"الإلكترون داخل المعدن مقيد. تحريره إلى خارج السطح يحتاج طاقة دنيا تسمى **دالة الشغل** $\\phi$، وهي خاصية للمعدن وسطحه. طاقة الفوتون تُنفق أولًا في دفع دالة الشغل، والباقي يظهر طاقة حركية للإلكترون المنبعث. أسرع الإلكترونات هي التي لم تخسر شيئًا في طريقها إلى السطح، وطاقتها القصوى من حفظ الطاقة:",
["eq","h f = \\phi + K_{\\max}."],
"هذه **معادلة أينشتاين الكهروضوئية**. عند تردد العتبة $f_0$ تكون الطاقة الحركية صفرًا بالضبط، فيكون $h f_0 = \\phi$: العتبة هي التردد الذي تساوي طاقة فوتونه دالة الشغل تمامًا. تحتها لا انبعاث، وفوقها كل زيادة في التردد تذهب كلها إلى الطاقة الحركية."]],
["جهد الإيقاف: قياس الطاقة القصوى",[
"الطاقة الحركية القصوى لا تُقاس مباشرة، بل بجهد معاكس. يُطبَّق على المجمّع جهد سالب بالنسبة إلى الكاثود، فيصدّ الإلكترونات المنبعثة. كلما زاد جهد الإعاقة قلّ التيار الضوئي، لأن الإلكترونات الأبطأ تتوقف أولًا. عند جهد معين يصفر التيار تمامًا: حتى أسرع الإلكترونات لم تعد تصل. هذا الجهد يسمى **جهد الإيقاف** $V_s$، وطاقته على شحنة الإلكترون تساوي الطاقة الحركية القصوى:",
["eq","e V_s = K_{\\max} = h f - \\phi."],
"جهد الإيقاف إذن مقياس مباشر لطاقة أسرع الإلكترونات، يُقرأ على فولتميتر. ورفعه حتى صفر التيار بالضبط هو مهارة القياس هنا: صفر حقيقي لا قراءة صغيرة، لأن آخر إلكترونات تصل هي الأسرع التي تحمل المعلومة."]],
["معادلة العمل: الميل ثابت بلانك",[
"بقسمة معادلة جهد الإيقاف على شحنة الإلكترون $e$:",
["eq","V_s = \\frac{h}{e}\\,f - \\frac{\\phi}{e}."],
"جهد الإيقاف إذن يزيد خطيًا مع التردد. رسم $V_s$ ضد $f$ خط مستقيم ميله $h/e$، ومقطعه السالب $-\\phi/e$، وعبوره محور التردد هو تردد العتبة $f_0 = \\phi/h$. ثابت بلانك يأتي من الميل وحده:",
["eq","h = e \\times \\text{slope}."],
"لاحظ ما لا يدخل في الخط: شدة الضوء. تغيير الشدة يغيّر عدد الإلكترونات والتيار، ولا يحرّك جهد الإيقاف ولا الخط. ولاحظ أن الميل واحد لكل المعادن، لأن $h$ ثابت طبيعي، بينما المقطع والعتبة يختلفان من معدن لآخر باختلاف دالة الشغل. ثلاث عينات معادن على المنصة، وإكمال أي واحدة يحقق الهدف: الميل نفسه يجب أن يخرج منها كلها."]]],
expIntro:"قِيس جهد الإيقاف عند ستة مصادر باعثة على الأقل من المصادر الثمانية المعلنة التردد. القراءات تُسجَّل في جدول 1.",
tabs:[{cap:"تردد المصدر المعلن وجهد الإيقاف المقروء عند كل مصدر باعث.",
cols:["تردد المصدر $f$ (10¹⁴ Hz)","جهد الإيقاف $V_s$ (V)"],rows:8,
note:"الخلايا فارغة لقراءاتك أنت على الفولتميتر عند صفر التيار الضوئي. المصدر تحت العتبة لا انبعاث منه وصفّه مستبعد بسببه."}],
expAfter:["كلما زاد التردد زاد جهد الإيقاف بمعدل ثابت. رسم $V_s$ ضد $f$ خط مستقيم يعبر محور التردد عند العتبة، كما في شكل 3. الميل يُحسب من نقطتين بعيدتين على الخط نفسه، وثابت بلانك هو الميل في شحنة الإلكترون."],
gcap:"رسم جهد الإيقاف $V_s$ ضد التردد $f$ من القراءات المسجلة. النقاط تتبع خطًا مستقيمًا يعبر محور التردد عند تردد العتبة، وميله $h/e$ ومقطعه السالب يعطي دالة الشغل.",
gnote:["عبور الخط محور التردد ليس نقطة مقاسة بل استقراء: تحت العتبة لا توجد قراءات أصلًا، لأن لا انبعاث. موضع العبور مع ذلك معلوم بدقة من امتداد الخط، وهو تردد العتبة للمعدن."],
concl:["قِيس ثابت بلانك من ميل خط جهد الإيقاف ضد التردد، ودالة شغل المعدن من مقطع الخط وعتبته، وقورن ثابت بلانك بقيمته المقبولة.",
"هناك ثلاثة مصادر رئيسية للخطأ. أولًا، الحكم على صفر التيار: إيقاف الرفع عند تيار صغير لا صفر حقيقي ينقص جهد الإيقاف عند كل مصدر. ثانيًا، سطح الكاثود إذا تلوث تغيرت دالة شغله الفعلية، فينزاح المقطع والعتبة ولا يتغير الميل. ثالثًا، مصادر متقاربة التردد تحصر الخط في مدى ضيق فلا يثبت ميله، ولهذا تُختار مصادر متباعدة عبر المدى كله.",
"دقة هذه التجربة إذن تتوقف أساسًا على أمرين: صفر تيار حقيقي عند كل مصدر، ومدى تردد واسع يثبّت ميل الخط. جهد الإيقاف زاد خطيًا مع التردد ولم يتأثر بالشدة، وهذا هو السلوك المتوقع من فوتونات أينشتاين، لا من موجة كلاسيكية."]},
en:{aim:"To measure Planck's constant $h$ and the work function of a metal from the photoelectric effect, by investigating the relationship between the stopping voltage of the emitted electrons and the frequency of the incident light.",
tools:["An evacuated photocell with a metal cathode of hidden work function and a collector.","A filter wheel with eight sources of stated frequency from $5.00$ to $8.85$ in $10^{14}\\ \\mathrm{Hz}$, turned by hand.","A retarding-voltage knob and a voltmeter for reading the stopping voltage.","A photocurrent meter that reads zero when the fastest electrons are stopped."],
steps:["Choose the metal sample; its work function is hidden.","Turn the filter wheel by hand to a source of stated frequency.","Raise the retarding voltage with its knob until the photocurrent meter reads zero.","Read the voltmeter and write the stopping voltage $V_s$ as you saw it.","Repeat until at least six emitting sources are counted; a source below threshold emits nothing and its row is excluded with its cause.","Plot the graph with the stopping voltage $V_s$ on the Y-axis and the frequency $f$ on the X-axis."],
figcap:"The apparatus. Light of known frequency falls on a metal cathode inside an evacuated cell and electrons are emitted from it towards the collector. A retarding voltage is raised with the knob until the photocurrent reads zero, so the stopping voltage measures the energy of the fastest emitted electrons.",
secs:[
["The photoelectric effect and the failure of the wave theory",[
"When light falls on a clean metal surface, electrons are emitted from it. This is the **photoelectric effect**. The classical wave theory predicts three things: that electrons are emitted at any frequency if the light is strong enough and we wait long enough for the energy to accumulate, that the energy of the emitted electrons increases with the intensity of the light, and that the emission is delayed while the energy accumulates on a single electron.",
"Observation contradicts all three. Below a definite frequency, the **threshold frequency**, not one electron is emitted, however strong the light and however long the exposure. Above the threshold, the energy of the fastest electrons increases with the frequency, not with the intensity: greater intensity increases the number of emitted electrons and does not increase the energy of one of them. And the emission is immediate, with no delay even at the weakest intensity. These three facts are what brought down the picture of light energy as a continuous wave."]],
["Einstein's photons",[
"Einstein explained the effect by supposing that the energy of light is not spread continuously over the wavefront, but packaged in quanta called **photons**. The energy of one photon is proportional to the frequency of the light, and the constant of proportionality is **Planck's constant** $h$:",
["eq","E_{\\text{photon}} = h f."],
"In a single collision, one electron absorbs one whole photon and takes all its energy at once. This is why there is no delay: the energy arrives in one package. And this is why intensity does not help below the threshold: greater intensity means more photons, but the energy of each photon is still smaller than what is needed to free one electron.",
["fig","photon","Each photon gives all its energy to one electron. If the photon energy $hf$ is smaller than the work function $\\phi$, nothing is emitted, and the excess above it appears as kinetic energy of the emitted electron."]]],
["The work function and Einstein's equation",[
"The electron inside the metal is bound. Freeing it to outside the surface needs a minimum energy called the **work function** $\\phi$, a property of the metal and its surface. The photon energy is spent first in paying the work function, and the remainder appears as kinetic energy of the emitted electron. The fastest electrons are those that lost nothing on their way to the surface, and their maximum energy, from conservation of energy, is",
["eq","h f = \\phi + K_{\\max}."],
"This is **Einstein's photoelectric equation**. At the threshold frequency $f_0$ the kinetic energy is exactly zero, so $h f_0 = \\phi$: the threshold is the frequency whose photon energy exactly equals the work function. Below it no emission, and above it every increase in frequency goes entirely into kinetic energy."]],
["The stopping voltage: measuring the maximum energy",[
"The maximum kinetic energy is not measured directly, but with an opposing voltage. A negative voltage is applied to the collector relative to the cathode, repelling the emitted electrons. As the retarding voltage increases, the photocurrent decreases, because the slower electrons stop first. At a definite voltage the current reads exactly zero: even the fastest electrons no longer arrive. This voltage is called the **stopping voltage** $V_s$, and its energy on the electron charge equals the maximum kinetic energy:",
["eq","e V_s = K_{\\max} = h f - \\phi."],
"The stopping voltage is therefore a direct measure of the energy of the fastest electrons, read on a voltmeter. Raising it to exactly zero current is the measuring skill here: a true zero, not a small reading, because the last electrons to arrive are the fastest ones carrying the information."]],
["The working equation: the slope is Planck's constant",[
"Dividing the stopping-voltage equation by the electron charge $e$:",
["eq","V_s = \\frac{h}{e}\\,f - \\frac{\\phi}{e}."],
"The stopping voltage therefore increases linearly with the frequency. The graph of $V_s$ against $f$ is a straight line of slope $h/e$, with negative intercept $-\\phi/e$, crossing the frequency axis at the threshold frequency $f_0 = \\phi/h$. Planck's constant comes from the slope alone:",
["eq","h = e \\times \\text{slope}."],
"Note what does not enter the line: the intensity of the light. Changing the intensity changes the number of electrons and the current, and moves neither the stopping voltage nor the line. Note also that the slope is the same for all metals, because $h$ is a natural constant, while the intercept and the threshold differ from metal to metal with the work function. Three metal samples stand on the bench, and completing any one meets the goal: the same slope must come out of all of them."]]],
expIntro:"The stopping voltage was measured at at least six emitting sources of the eight stated-frequency sources. The readings are recorded in Table 1.",
tabs:[{cap:"Stated source frequency and stopping voltage read at each emitting source.",
cols:["Source frequency $f$ (10¹⁴ Hz)","Stopping voltage $V_s$ (V)"],rows:8,
note:"The cells are empty for your own voltmeter readings at zero photocurrent. A source below threshold emits nothing and its row is excluded with its cause."}],
expAfter:["As the frequency increases, the stopping voltage grows at a constant rate. The graph of $V_s$ against $f$ is a straight line crossing the frequency axis at the threshold, as shown in Figure 3. The slope is calculated from two distant points on the line itself, and Planck's constant is the slope times the electron charge."],
gcap:"The graph of stopping voltage $V_s$ against frequency $f$ from the recorded readings. The points follow a straight line crossing the frequency axis at the threshold frequency, with slope $h/e$ and negative intercept giving the work function.",
gnote:["The line crossing the frequency axis is not a measured point but an extrapolation: below the threshold there are no readings at all, because there is no emission. The crossing position is nevertheless known accurately from extending the line, and it is the threshold frequency of the metal."],
concl:["Planck's constant was measured from the slope of the stopping voltage against frequency line, and the work function of the metal from the intercept of the line and its threshold, and Planck's constant was compared with its accepted value.",
"There are three main sources of error. First, judging the zero of current: stopping the rise at a small current instead of a true zero lowers the stopping voltage at every source. Second, if the cathode surface is contaminated, its actual work function changes, shifting the intercept and the threshold but not the slope. Third, sources close in frequency confine the line to a narrow range so its slope is not fixed, which is why sources spread over the whole range are chosen.",
"The accuracy of this experiment therefore depends mainly on two things: a true zero of current at every source, and a wide frequency range to fix the slope of the line. The stopping voltage increased linearly with frequency and was unaffected by intensity. This is the behaviour expected from Einstein's photons, not from a classical wave."]}};
PILOT[11]={fig:"ohm",graph:{kind:"line0",dx:"ΔI",dy:"ΔV",xAr:"التيار I (A)",xEn:"Current I (A)",yAr:"الجهد V (V)",yEn:"Voltage V (V)"},
brandAr:"أوربيتا — الكهرباء",brandEn:"Orbita — Electricity",
ar:{aim:"قياس مقاومة عينة مخفية القيمة من خاصيتها الكاملة، بدراسة العلاقة بين الجهد عبرها والتيار المار فيها.",
tools:["مصدر تيار مستمر متغير من صفر إلى $15\\ \\mathrm{V}$ ببكرة تُسحب باليد.","ريوستات منزلق من صفر إلى $50\\ \\Omega$ على التوالي مع العينة.","فولتميتر تناظري من صفر إلى $15\\ \\mathrm{V}$ أصغر تدريج فيه $0.1\\ \\mathrm{V}$، عبر العينة.","أميتر تناظري من صفر إلى $1\\ \\mathrm{A}$ أصغر تدريج فيه $0.01\\ \\mathrm{A}$، على التوالي."],
steps:["اختر عينة المقاومة؛ قيمتها مخفية ولا تُنقش عليها.","شغّل المصدر واضبط بكرته وممسحة الريوستات باليد حتى تستقر الإبرتان.","اقرأ الفولتميتر والأميتر بنفسك وسجّل القراءتين كما رأيتهما.","كرر عند ستة إعدادات مختلفة على الأقل موزعة على المدى كله، منها قراءة عند $4\\ \\mathrm{V}$ أو أقل وأخرى عند $10\\ \\mathrm{V}$ أو أكثر.","ارسم الرسم البياني بالجهد $V$ على المحور الرأسي والتيار $I$ على المحور الأفقي."],
figcap:"جهاز التجربة. مصدر متغير وريوستات وعينة مقاومة مخفية القيمة في دائرة واحدة: الفولتميتر عبر العينة يقيس الجهد عليها، والأميتر على التوالي معها يقيس التيار المار فيها، والإبرتان تُقرآن بالعين وتُكتبان كما تُريان.",
secs:[
["التيار والجهد والمقاومة",[
"التيار الكهربائي هو معدل مرور الشحنة في موصل. الجهد بين نقطتين هو الطاقة التي تكسبها أو تفقدها وحدة الشحنة بينهما. حين يُطبَّق جهد على طرفي موصل، تتحرك الشحنات الحرة فيه في اتجاه واحد، لكنها تصطدم بذرات المادة في طريقها. هذه المعارضة لمرور التيار تسمى **المقاومة**.",
"المقاومة خاصية للعينة نفسها: تتوقف على مادتها وطولها ومساحة مقطعها وحرارتها. الموصل الأطول مقاومته أكبر، والأسمك مقاومته أصغر، والمعدن الأسخن مقاومته أكبر من البارد. في هذه التجربة العينة ثابتة، والذي يتغير هو الجهد المطبق عليها بالريوستات وبكرة المصدر."]],
["قانون أوم",[
"لاحظ أوم أن التيار في موصل معدني عند حرارة ثابتة يتناسب طرديًا مع الجهد المطبق عليه:",
["eq","I \\propto V."],
"ثابت التناسب هو مقلوب المقاومة. بإعادة الترتيب يخرج **قانون أوم**:",
["eq","V = I R."],
"شرط القانون ثبات الحرارة. التيار نفسه يسخّن العينة بقدرة $VI$، فإذا اشتد التيار ارتفعت حرارة العينة وتغيرت مقاومتها، وانحنى الرسم عند الطرف العالي. لهذا تُؤخذ القراءات بسرعة معقولة ولا تُترك الدائرة على أعلى إعداد طويلًا.",
"كل قراءة وحدها تعطي نسبة $V/I$. لكن أخطاء قراءة الإبرتين، نصف تدريج هنا وهناك، تجعل النسب تتذبذب حول القيمة الحقيقية. المقاومة لا تُبنى على صف واحد: تُبنى على خاصية العينة كاملة، من قراءات موزعة على المدى كله.",
["fig","ivcurve","خاصية موصل أومي: الجهد ضد التيار خط مستقيم يمر بنقطة الأصل. ميل الخط هو المقاومة، ويُحسب من نقطتين بعيدتين على الخط نفسه."]]],
["الريوستات وضبط نقطة العمل",[
"الريوستات مقاومة متغيرة على التوالي مع العينة. تحريك ممسحته يغيّر المقاومة الكلية في الدائرة، فيتغير التيار، ويتغير معه نصيب العينة من جهد المصدر. بهذا تنتقل نقطة عمل العينة على خاصيتها من الجهد الواطي إلى العالي من غير تغيير العينة نفسها.",
"الفولتميتر يوصل عبر العينة وحدها، لا عبر الريوستات والعينة معًا، لأن المطلوب جهد العينة لا جهد الدائرة. والأميتر على التوالي يقيس تيار العينة نفسه. مقاومة الفولتميتر كبيرة جدًا فلا يسحب تيارًا يذكر، ومقاومة الأميتر صغيرة جدًا فلا يستهلك جهدًا يذكر. بهذا تكون القراءتان للعينة وحدها."]],
["معادلة العمل: الميل هو المقاومة",[
"من قانون أوم، الجهد يتناسب طرديًا مع التيار. رسم $V$ ضد $I$ إذن خط مستقيم يمر بنقطة الأصل، لأن صفر الجهد يعني صفر التيار. ميل هذا الخط هو المقاومة نفسها:",
["eq","\\text{slope} = \\frac{\\Delta V}{\\Delta I} = R."],
"خط أفضل مطابقة عبر القراءات الست على الأقل يوزع أخطاء قراءة الإبرتين على النقاط كلها. وكلما اتسع مدى الإعدادات ثبت الميل: لهذا يُشترط صف واطٍ عند $4\\ \\mathrm{V}$ أو أقل وصف عالٍ عند $10\\ \\mathrm{V}$ أو أكثر. خط محصور في زاوية صغيرة من الرسم لا يثبت ميله، وخطأ صغير في نقطة واحدة يقلبه كله.",
"المقاومة المستخرجة من الميل تُقارن بالقيمة المقبولة التي تُكشف عند الاستخراج. ثلاث عينات مقاومات على المنصة، وإكمال أي واحدة يحقق الهدف."]]],
expIntro:"قِيس الجهد والتيار عند ستة إعدادات مختلفة على الأقل موزعة على المدى كله. القراءات تُسجَّل في جدول 1.",
tabs:[{cap:"الجهد عبر العينة والتيار المار فيها عند كل إعداد.",
cols:["الجهد $V$ (V)","التيار $I$ (A)","النسبة $V/I$ (Ω)"],rows:6,
note:"الخلايا فارغة لقراءاتك أنت على الفولتميتر والأميتر كما رأيتهما. النسبة في العمود الأخير للمراجعة، والمقاومة من ميل الخط لا من صف واحد."}],
expAfter:["كلما زاد الجهد زاد التيار بالنسبة نفسها. رسم $V$ ضد $I$ خط مستقيم يمر بنقطة الأصل، كما في شكل 2. الميل يُحسب من نقطتين بعيدتين على الخط نفسه، وهو المقاومة."],
gcap:"رسم الجهد $V$ ضد التيار $I$ من القراءات المسجلة. النقاط تتبع خطًا مستقيمًا يمر بنقطة الأصل، والمثلث يحدد النقطتين المستعملتين في حساب الميل، والميل هو مقاومة العينة.",
gnote:["مرور الخط بنقطة الأصل متوقع: بلا جهد لا تيار. خط لا يمر بالأصل يعني صفر عداد غير مضبوط في أحد العدادين، تُراجع قراءة الصفر قبل أي استخراج."],
concl:["قِيست مقاومة العينة من خاصيتها الكاملة، واستُخرجت من ميل خط الجهد ضد التيار، وقورنت بالقيمة المقبولة المكشوفة عند الاستخراج.",
"هناك ثلاثة مصادر رئيسية للخطأ. أولًا، قراءة الإبرتين من زاوية مائلة تزيح القراءة عن التدريج الحقيقي، وتُقرأ الإبرة وخط النظر عمودي عليها. ثانيًا، تسخين العينة عند الإعدادات العالية يرفع مقاومتها فينحني طرف الخط. ثالثًا، إعدادات محصورة في مدى ضيق لا تثبّت ميل الخط مهما دقت القراءات.",
"دقة هذه التجربة إذن تتوقف أساسًا على أمرين: قراءات موزعة على المدى كله من الواطي إلى العالي، وخط مستقيم مرسوم بعناية عبر النقاط كلها. الجهد تناسب مع التيار ومر الخط بالأصل، وهذا هو السلوك المتوقع لموصل أومي عند حرارة ثابتة."]},
en:{aim:"To measure the resistance of a sample of hidden value from its complete characteristic, by investigating the relationship between the voltage across it and the current through it.",
tools:["A variable direct-current supply from zero to $15\\ \\mathrm{V}$ with a knob dragged by hand.","A sliding rheostat from zero to $50\\ \\Omega$ in series with the sample.","An analogue voltmeter from zero to $15\\ \\mathrm{V}$, least count $0.1\\ \\mathrm{V}$, across the sample.","An analogue ammeter from zero to $1\\ \\mathrm{A}$, least count $0.01\\ \\mathrm{A}$, in series."],
steps:["Choose the resistance sample; its value is hidden and not engraved on it.","Switch the supply on and set its knob and the rheostat slider by hand until the two needles settle.","Read the voltmeter and the ammeter yourself and record the two readings as you saw them.","Repeat at at least six different settings spread over the whole range, among them a reading at $4\\ \\mathrm{V}$ or less and another at $10\\ \\mathrm{V}$ or more.","Plot the graph with the voltage $V$ on the Y-axis and the current $I$ on the X-axis."],
figcap:"The apparatus. A variable supply, a rheostat and a resistance sample of hidden value in one circuit: the voltmeter across the sample measures the voltage on it, the ammeter in series with it measures the current through it, and the two needles are read by eye and written as seen.",
secs:[
["Current, voltage and resistance",[
"Electric current is the rate of flow of charge in a conductor. The voltage between two points is the energy gained or lost by unit charge between them. When a voltage is applied across a conductor, the free charges in it move in one direction, but they collide with the atoms of the material on their way. This opposition to the flow of current is called **resistance**.",
"Resistance is a property of the sample itself: it depends on its material, its length, its cross-sectional area and its temperature. A longer conductor has greater resistance, a thicker one smaller, and a hotter metal greater resistance than a cold one. In this experiment the sample is fixed, and what changes is the voltage applied to it by the rheostat and the supply knob."]],
["Ohm's law",[
"Ohm observed that the current in a metallic conductor at constant temperature is directly proportional to the voltage applied across it:",
["eq","I \\propto V."],
"The constant of proportionality is the reciprocal of the resistance. Rearranging gives **Ohm's law**:",
["eq","V = I R."],
"The condition of the law is constant temperature. The current itself heats the sample with power $VI$, so if the current is strong the sample temperature rises and its resistance changes, and the graph curves at the high end. This is why the readings are taken at a reasonable speed and the circuit is not left at the highest setting for long.",
"Each reading alone gives a ratio $V/I$. But the reading errors of the two needles, half a division here and there, make the ratios scatter about the true value. The resistance is not built on one row: it is built on the complete characteristic of the sample, from readings spread over the whole range.",
["fig","ivcurve","The characteristic of an ohmic conductor: voltage against current is a straight line through the origin. The slope of the line is the resistance, calculated from two distant points on the line itself."]]],
["The rheostat and setting the working point",[
"The rheostat is a variable resistance in series with the sample. Moving its slider changes the total resistance in the circuit, so the current changes, and with it the sample's share of the supply voltage. In this way the working point of the sample moves along its characteristic from low voltage to high, without changing the sample itself.",
"The voltmeter is connected across the sample alone, not across the rheostat and sample together, because what is wanted is the sample voltage, not the circuit voltage. The ammeter in series measures the sample current itself. The voltmeter resistance is very large, so it draws negligible current, and the ammeter resistance is very small, so it consumes negligible voltage. The two readings are therefore for the sample alone."]],
["The working equation: the slope is the resistance",[
"From Ohm's law, the voltage is directly proportional to the current. The graph of $V$ against $I$ is therefore a straight line through the origin, because zero voltage means zero current. The slope of this line is the resistance itself:",
["eq","\\text{slope} = \\frac{\\Delta V}{\\Delta I} = R."],
"The best-fit line through the six or more readings shares the needle-reading errors over all the points. And the wider the range of settings, the firmer the slope: this is why a low row at $4\\ \\mathrm{V}$ or less and a high row at $10\\ \\mathrm{V}$ or more are required. A line confined to a small corner of the graph has no fixed slope, and a small error in one point overturns it entirely.",
"The resistance extracted from the slope is compared with the accepted value revealed at extraction. Three resistance samples stand on the bench, and completing any one meets the goal."]]],
expIntro:"The voltage and current were measured at at least six different settings spread over the whole range. The readings are recorded in Table 1.",
tabs:[{cap:"Voltage across the sample and current through it at each setting.",
cols:["Voltage $V$ (V)","Current $I$ (A)","Ratio $V/I$ (Ω)"],rows:6,
note:"The cells are empty for your own voltmeter and ammeter readings as you saw them. The ratio in the last column is for checking; the resistance comes from the slope of the line, not from one row."}],
expAfter:["As the voltage increases, the current grows in the same proportion. The graph of $V$ against $I$ is a straight line through the origin, as shown in Figure 2. The slope is calculated from two distant points on the line itself, and it is the resistance."],
gcap:"The graph of voltage $V$ against current $I$ from the recorded readings. The points follow a straight line through the origin, the triangle marks the two points used for the slope, and the slope is the resistance of the sample.",
gnote:["The line passing through the origin is expected: with no voltage there is no current. A line that misses the origin means an unset zero on one of the meters; the zero reading is checked before any extraction."],
concl:["The resistance of the sample was measured from its complete characteristic, extracted from the slope of the voltage against current line, and compared with the accepted value revealed at extraction.",
"There are three main sources of error. First, reading the two needles from a slanting angle shifts the reading from the true division; the needle is read with the line of sight perpendicular to it. Second, heating of the sample at the high settings raises its resistance and curves the end of the line. Third, settings confined to a narrow range do not fix the slope of the line, however accurate the readings.",
"The accuracy of this experiment therefore depends mainly on two things: readings spread over the whole range from low to high, and a carefully drawn straight line through all the points. The voltage was proportional to the current and the line passed through the origin. This is the behaviour expected of an ohmic conductor at constant temperature."]}};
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
