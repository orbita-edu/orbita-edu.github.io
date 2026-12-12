
"use strict";
/* ===== Experiments 101-120 audited and redrawn (Mohamed, 2026-12-12) =====
   Every scene: correct topology/flow, labels clear of the pads and plate
   (nothing below y=410), no hidden value leaked by a label, captions that
   state the physics. Constants harmonised: speed of sound uses one formula
   v = 331.3 + 0.606 T in 109 and 119; Wien cavities differ in emissivity
   (spectrum height) while the peak, a universal constant, stays fixed. */
(function(){
var O=window.__ORB101; if(!O)return;
var H=O.H, disp=O.disp, psuBox=O.psuBox, L=O.L;
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function txt(x,y,t,col,size,anchor){
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" font-size="'+(size||13)
    +'" font-weight="600" fill="'+(col||"#c9d4de")+'">'+esc(t)+'</text>';
}
function wire(x1,y1,x2,y2,col,w){
  return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" fill="none" stroke="'+(col||"#5b6a76")
    +'" stroke-width="'+(w||3)+'" stroke-linecap="round"/>';
}
function arrow(x1,y1,x2,y2,col,w){
  var a=Math.atan2(y2-y1,x2-x1);
  return wire(x1,y1,x2,y2,col,w||3)
    +'<path d="M'+x2+' '+y2+' L'+(x2-12*Math.cos(a-.42)).toFixed(1)+' '+(y2-12*Math.sin(a-.42)).toFixed(1)
    +' L'+(x2-12*Math.cos(a+.42)).toFixed(1)+' '+(y2-12*Math.sin(a+.42)).toFixed(1)+' Z" fill="'+(col||"#5ef2c0")+'"/>';
}
function circ(cx,cy,r,fill,stroke,w){
  return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+(fill||"none")+'" stroke="'
    +(stroke||"#9fb0bd")+'" stroke-width="'+(w||2)+'"/>';
}
function dial(p,x,y,label,sub){
  return H.box(p,x,y,150,104,label,sub)
    +circ(x+75,y+58,27,"#1b242c","#9fb0bd",2)
    +wire(x+75,y+58,x+58,y+42,"#e8eef4",4)
    +circ(x+75,y+58,5,"#e8eef4","#e8eef4",1);
}
var SCENES={};

/* 101 centripetal: top view, tangent velocity, inward force, radius stated */
SCENES[101]=function(p,b,sm,st){
  var s="",cx=290,cy=212,R=118,a=-0.62;
  var bx=cx+R*Math.cos(a),by=cy+R*Math.sin(a);
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#3d5a66" stroke-width="2" stroke-dasharray="7 6"/>';
  s+=wire(cx,cy,bx,by,"#f0b93e",5);
  s+=circ(cx,cy,30,"#16202a","#5ef2c0",2.4)+txt(cx,cy-2,"MOTOR","#e8eef4",11)+txt(cx,cy+14,"r = 0.60 m","#9fb0bd",10.5);
  s+=circ(bx,by,24,"#1d4e79","#7ec8ff",2.6)+txt(bx,by+6,"m","#ffffff",16);
  var txv=-Math.sin(a),tyv=Math.cos(a);
  s+=arrow(bx,by,bx+txv*74,by+tyv*74,"#5ef2c0",3.4)+txt(bx+txv*88,by+tyv*88+4,"v","#5ef2c0",16);
  s+=arrow(bx,by,bx+(cx-bx)*0.42,by+(cy-by)*0.42,"#ff9a8a",3.4)
    +txt(bx+(cx-bx)*0.52,by+(cy-by)*0.52-8,"F","#ff9a8a",16);
  s+=txt(cx,cy+R+30,L(sm.nameAr,sm.nameEn)+" · v = "+st.x.toFixed(1)+" m/s","#c9d4de",13);
  s+=disp(p,500,250,180,104,"FORCE SENSOR",st.on?st.read.toFixed(2):"— —","N · LC 0.01 N");
  s+=txt(405,390,L("السرعة مماسية والقوة نحو المركز: F = m v² / r","Velocity is tangent, force is toward the centre: F = m v² / r"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* 102 AC: series loop generator-ammeter-resistor-coil, phase on scope */
SCENES[102]=function(p,b,sm,st){
  var s="";
  s+=dial(p,52,86,"GENERATOR","5.0 V amplitude");
  s+=wire(202,118,268,118);
  s+=circ(292,118,24,"#10181f","#5ef2c0",2.4)+txt(292,124,"A","#5ef2c0",16);
  s+=wire(316,118,352,118);
  s+='<rect x="352" y="104" width="76" height="28" rx="6" fill="#8a5a1d" stroke="#0b0e11"/>'
    +txt(390,123,"100 Ω","#ffffff",13);
  s+=wire(428,118,452,118);
  var coil="M452 118 ";
  for(var i=0;i<4;i++)coil+="q11 -20 22 0 ";
  s+='<path d="'+coil+'" fill="none" stroke="#f0b93e" stroke-width="4" stroke-linecap="round"/>';
  s+=txt(496,92,L(sm.nameAr,sm.nameEn)+" · L = ?","#f0b93e",12.5);
  s+=wire(540,118,540,196)+wire(540,196,127,196)+wire(127,196,127,190);
  var phi=0;
  if(st.on){var XL=2*Math.PI*st.x*(sm.Lmh||10)/1000;phi=Math.atan2(XL,100);}
  s+=H.scope(p,360,232,300,150,"OSCILLOSCOPE · V / I",
    st.on?function(t){return Math.sin(t*Math.PI*4);} :null,"#5ef2c0",
    st.on?function(t){return 0.82*Math.sin(t*Math.PI*4-phi);} :null,"#f0b93e");
  s+=disp(p,52,252,210,104,"AMMETER · I",st.on?st.read.toFixed(1):"— —","mA · LC 0.1 mA");
  s+=txt(510,390,st.on?("φ = "+(phi*180/Math.PI).toFixed(0)+"° · "+L("التيار يتأخر عن الجهد","current lags the voltage"))
                       :L("شغّل الطاقة لترى الطور","Switch the power on to see the phase"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* 103 RC low-pass: series R, shunt C to common rail, Vout across C */
SCENES[103]=function(p,b,sm,st){
  var s="";
  s+=dial(p,52,86,"GENERATOR","Vin = 5000 mV");
  s+=wire(202,118,300,118);
  s+='<rect x="300" y="104" width="84" height="28" rx="6" fill="#8a5a1d" stroke="#0b0e11"/>'
    +txt(342,123,"1.0 kΩ","#ffffff",13);
  s+=wire(384,118,470,118)+circ(470,118,5,"#f0b93e","#f0b93e",1)
    +txt(470,100,"Vout","#f0b93e",14);
  s+=wire(470,118,470,150);
  s+=wire(438,150,502,150,"#5ef2c0",5)+wire(438,164,502,164,"#5ef2c0",5);
  s+=txt(470,190,L(sm.nameAr,sm.nameEn)+" · C = ?","#5ef2c0",12.5);
  s+=wire(470,164,470,206)+wire(470,206,127,206)+wire(127,206,127,190);
  s+=wire(438,206,502,206,"#9fb0bd",2.4);
  var ratio=st.on?Math.min(1,st.read/5000):0;
  var ph=st.on?Math.atan(Math.sqrt(Math.max(0,Math.pow(5000/Math.max(1,st.read),2)-1))):0;
  s+=H.scope(p,360,232,300,150,"OSCILLOSCOPE · Vin / Vout",
    st.on?function(t){return Math.sin(t*Math.PI*4);} :null,"#5ef2c0",
    st.on?function(t){return ratio*Math.sin(t*Math.PI*4-ph);} :null,"#f0b93e");
  s+=disp(p,52,252,210,104,"VOLTMETER · Vout",st.on?st.read.toFixed(0):"— —","mV · LC 1 mV");
  s+=txt(510,390,st.on?("Vout/Vin = "+ratio.toFixed(3)+" · "+L("عند القطع تساوي 0.707","at cutoff it is 0.707"))
                       :L("شغّل الطاقة لترى الخرج","Switch the power on to see the output"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* 104 common-emitter: bias rails, collector load, coupling, clipping */
SCENES[104]=function(p,b,sm,st){
  var s="";
  s+=dial(p,42,96,"SIGNAL GEN","Vin step");
  s+=wire(192,140,238,140);
  s+=wire(238,118,238,162,"#5ef2c0",5)+wire(252,118,252,162,"#5ef2c0",5);
  s+=wire(252,140,318,140)+txt(282,128,L("قاعدة","base"),"#9fb0bd",11);
  s+=circ(372,150,54,"#10181f","#9fb0bd",2.2);
  s+=wire(348,112,348,188,"#e8eef4",5);
  s+=wire(318,140,348,140,"#e8eef4",3.4);
  s+=wire(348,122,390,92,"#e8eef4",3.4)+wire(398,92,390,64,"#e8eef4",3.4);
  s+='<rect x="382" y="34" width="32" height="30" rx="4" fill="#8a5a1d" stroke="#0b0e11"/>';
  s+=txt(376,52,"Rc → +Vcc","#f0b93e",12,"end");
  s+=arrow(348,178,402,208,"#5ef2c0",3.4);
  s+=wire(402,208,402,238,"#e8eef4",3);
  s+='<rect x="386" y="238" width="32" height="26" rx="4" fill="#8a5a1d" stroke="#0b0e11"/>'
    +wire(402,264,402,282,"#9fb0bd",3)+wire(378,282,426,282,"#9fb0bd",3)+wire(390,290,414,290,"#9fb0bd",3);
  s+=txt(372,226,L(sm.nameAr,sm.nameEn)+" · Av = ?","#c9d4de",12.5);
  s+=wire(398,92,452,92)+circ(452,92,5,"#f0b93e","#f0b93e",1)+txt(466,96,"Vout","#f0b93e",14,"start");
  var sat=st.on&&sm.gain*st.x/1000>8.5;
  s+=H.scope(p,452,232,228,150,"SCOPE · Vin / Vout",
    st.on?function(t){return 0.35*Math.sin(t*Math.PI*4);} :null,"#5ef2c0",
    st.on?function(t){var v=-0.92*Math.sin(t*Math.PI*4);
      return sat?Math.max(-0.78,Math.min(0.78,v)):v;} :null,"#f0b93e");
  s+=disp(p,42,252,210,104,"VOLTMETER · Vout",st.on?st.read.toFixed(2):"— —","V · LC 0.01 V");
  s+=txt(405,390,sat?L("الخرج مشبّع مقصوص عند حد التغذية — مستبعد وسببه مسمّى","Output saturated and clipped at the supply limit — excluded, cause named")
                     :L("الخرج معكوس الطور عن الدخل","The output is inverted against the input"),
         sat?"#ff9a8a":"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* 105 inverting op-amp: virtual earth, Rf feedback, rails, no gain leak */
SCENES[105]=function(p,b,sm,st){
  var s="";
  s+=H.box(p,42,104,150,92,"Vin = +0.50 V",L("دخل معلن","stated input"));
  s+=wire(192,140,232,140);
  s+='<rect x="232" y="126" width="76" height="28" rx="6" fill="#8a5a1d" stroke="#0b0e11"/>'
    +txt(270,145,"R1 = ?","#ffffff",13);
  s+=wire(308,140,352,140)+circ(352,140,5,"#f0b93e","#f0b93e",1);
  s+=txt(300,118,L("أرض افتراضية 0 V","virtual earth 0 V"),"#f0b93e",12,"end");
  s+='<path d="M352 104 L352 216 L478 160 Z" fill="#10181f" stroke="#9fb0bd" stroke-width="2.4"/>';
  s+=txt(386,132,"−","#e8eef4",20)+txt(386,196,"+","#e8eef4",18)+txt(414,166,"OP-AMP","#c9d4de",12);
  s+=wire(352,140,352,140);
  s+=wire(352,140,352,66)+wire(352,66,392,66);
  s+='<rect x="392" y="52" width="84" height="28" rx="6" fill="#8a5a1d" stroke="#0b0e11"/>'
    +txt(434,71,"Rf = "+st.x+" kΩ","#ffffff",12.5);
  s+=wire(476,66,512,66)+wire(512,66,512,160)+wire(478,160,512,160);
  s+=circ(512,160,5,"#f0b93e","#f0b93e",1)+txt(512,140,"Vout","#f0b93e",14);
  s+=wire(352,188,352,252)+wire(326,252,378,252,"#9fb0bd",3)+wire(336,260,368,260,"#9fb0bd",3)
    +txt(352,282,"GND","#9fb0bd",11.5);
  s+=wire(414,132,414,104)+txt(422,100,"+12 V","#9fb0bd",11,"start")
    +wire(414,188,414,220)+txt(422,238,"−12 V","#9fb0bd",11,"start");
  s+=txt(430,306,L(sm.nameAr,sm.nameEn)+" · R1 = ?","#c9d4de",13);
  var sat=st.on&&0.50*st.x/sm.R1>9.5;
  s+=disp(p,42,252,210,104,"VOLTMETER · Vout",st.on?st.read.toFixed(2):"— —","V · LC 0.01 V");
  s+=txt(430,390,sat?L("الخرج مشبّع عند حد التغذية — مستبعد وسببه مسمّى","Output saturated at the supply limit — excluded, cause named")
                     :L("الكسب نسبة مقاومتين فقط وبإشارة سالبة","Gain is a ratio of two resistors only, with a negative sign"),
         sat?"#ff9a8a":"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* 106 logic gate: straight wiring, DIP box, lamp */
SCENES[106]=function(p,b,sm,st){
  var s="",A=Math.floor(st.x/2),B=st.x%2,Y=st.on?st.read:0;
  [["A",A,72],["B",B,202]].forEach(function(r){
    s+=H.box(p,64,r[2],104,84,r[0],"");
    s+='<rect x="96" y="'+(r[2]+34)+'" width="40" height="34" rx="7" fill="'
      +(r[1]?"#14532d":"#1b242c")+'" stroke="#5ef2c0" stroke-width="2"/>'
      +txt(116,r[2]+57,String(r[1]),r[1]?"#5ef2c0":"#9fb0bd",17);
    s+=wire(168,r[2]+42,286,r[2]+42,r[1]?"#5ef2c0":"#5b6a76",3.4);
  });
  s+=H.chip(p,286,96,170,170,"? ? ?");
  s+=txt(371,292,L(sm.nameAr,sm.nameEn)+" · 5 V","#c9d4de",13);
  s+=wire(456,201,516,201,Y?"#ffcf5e":"#5b6a76",3.4);
  s+=H.led(540,201,!!Y);
  s+=txt(540,242,"Y = "+(st.on?Y:"—"),Y?"#ffcf5e":"#9fb0bd",15);
  s+=txt(405,390,"A = "+A+" · B = "+B+" · "
    +(st.on?(Y?L("المصباح مضيء","lamp lit"):L("المصباح مظلم","lamp dark")):L("شغّل الطاقة","switch the power on")),
    "#9fb0bd",13);
  s+=psuBox(p,st.on);return s;
};

/* 107 flip-flop chain: as many stages as the division really holds */
SCENES[107]=function(p,b,sm,st){
  var s="",n=Math.max(1,Math.round(Math.log2(sm.div||2)));
  s+=dial(p,42,86,"CLOCK GEN","fin step");
  var x=232;
  s+=wire(192,138,x,138);
  for(var i=0;i<n;i++){
    s+=H.chip(p,x,96,84,84,"FF");
    s+=txt(x+42,202,"÷2","#5ef2c0",13);
    if(i<n-1)s+=wire(x+84,138,x+112,138);
    x+=112;
  }
  s+=txt(360,232,L(sm.nameAr,sm.nameEn)+" · "+L("نسبة القسمة مخفية","division ratio hidden"),"#c9d4de",13);
  s+=H.scope(p,360,252,300,140,"OSCILLOSCOPE · fin / fout",
    st.on?function(t){return Math.sin(t*Math.PI*8)>0?0.8:-0.8;} :null,"#5ef2c0",
    st.on?function(t){return Math.sin(t*Math.PI*8/(sm.div||2))>0?0.62:-0.62;} :null,"#f0b93e");
  s+=disp(p,42,252,210,104,"FREQ COUNTER · fout",st.on?st.read.toFixed(1):"— —","Hz · LC 0.1 Hz");
  s+=txt(510,390,L("كل مرحلة تقسم التردد على اثنين بالضبط","Each stage divides the frequency by exactly two"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* 108 stepper: motor, protractor, pointer at the measured angle */
SCENES[108]=function(p,b,sm,st){
  var s="",cx=372,cy=196,R=128;
  s+=dial(p,42,96,"CONTROLLER","pulses N");
  s+=wire(192,148,244,148);
  s+=circ(cx,cy,R,"#10181f","#9fb0bd",2.2);
  for(var d=0;d<360;d+=10){
    var a=(d-90)*Math.PI/180,maj=d%30===0;
    s+=wire(cx+(R-(maj?16:9))*Math.cos(a),cy+(R-(maj?16:9))*Math.sin(a),
            cx+R*Math.cos(a),cy+R*Math.sin(a),"#5b6a76",maj?2.4:1.4);
    if(maj)s+=txt(cx+(R-32)*Math.cos(a),cy+(R-32)*Math.sin(a)+4,String(d),"#9fb0bd",11);
  }
  var th=(st.on?st.read:0),pa=(th-90)*Math.PI/180;
  s+=arrow(cx,cy,cx+(R-24)*Math.cos(pa),cy+(R-24)*Math.sin(pa),"#ff7a6e",4);
  s+=circ(cx,cy,34,"#1b242c","#5ef2c0",2.4)+txt(cx,cy+5,"STEP","#e8eef4",11);
  s+=txt(cx,cy+R+34,L(sm.nameAr,sm.nameEn)+" · θstep = ?","#c9d4de",13);
  s+=txt(405,390,"N = "+st.x+" · θ = "+(st.on?th.toFixed(1)+"°":"—"),"#9fb0bd",13);
  s+=psuBox(p,st.on);return s;
};

/* 109 ultrasonic robot: cone to the wall, tape scale, round trip */
SCENES[109]=function(p,b,sm,st){
  var s="",x0=254,scale=1.7,wallX=x0+st.x*scale;
  s+=disp(p,42,52,220,96,"ECHO TIME",st.on?st.read.toFixed(0):"— —","µs · LC 1 µs");
  s+=H.box(p,64,238,150,92,"ROBOT",L(sm.nameAr,sm.nameEn));
  s+=circ(96,362,24,"#10181f","#9fb0bd",2.4)+circ(178,362,24,"#10181f","#9fb0bd",2.4);
  s+=circ(96,362,7,"#9fb0bd","#9fb0bd",1)+circ(178,362,7,"#9fb0bd","#9fb0bd",1);
  s+='<rect x="196" y="246" width="58" height="42" rx="9" fill="#10181f" stroke="#5ef2c0" stroke-width="2"/>'
    +circ(214,267,10,"#0b0e11","#e8eef4",2.4)+circ(238,267,10,"#0b0e11","#e8eef4",2.4);
  if(st.on){
    s+='<path d="M254 252 L'+wallX+' 196 L'+wallX+' 338 L254 282 Z" fill="#5ef2c0" opacity="0.10"/>';
    s+=arrow(258,258,wallX-8,258,"#5ef2c0",3);
    s+=arrow(wallX-8,282,258,282,"#f0b93e",3);
    s+=txt(wallX-8,246,L("ذهاب","out"),"#5ef2c0",11.5,"end");
    s+=txt(wallX-8,304,L("عودة","echo back"),"#f0b93e",11.5,"end");
  }
  s+='<rect x="'+wallX+'" y="186" width="26" height="196" rx="4" fill="#8a5a1d" stroke="#0b0e11"/>'
    +txt(wallX+13,172,"d = "+st.x+" cm","#f0b93e",13);
  s+=wire(x0,392,x0+220*scale,392,"#9fb0bd",2.4);
  for(var d=0;d<=220;d+=20){
    s+=wire(x0+d*scale,392,x0+d*scale,382,"#9fb0bd",2)
      +txt(x0+d*scale,410,String(d),"#9fb0bd",10);
  }
  s+=txt(x0+220*scale+14,410,"cm","#9fb0bd",10.5,"start");
  s+=psuBox(p,st.on);return s;
};

/* 110 sensor in a stirred water bath, labels separated */
SCENES[110]=function(p,b,sm,st){
  var s="";
  s+=disp(p,42,66,210,104,"VOLTMETER · Vout",st.on?st.read.toFixed(0):"— —","mV · LC 1 mV");
  s+=H.box(p,42,216,170,92,"BATH CONTROL","T = "+st.x+" °C "+L("معلنة","stated"));
  s+=txt(430,86,L("حمام مائي","Water bath")+" · "+L(sm.nameAr,sm.nameEn),"#c9d4de",14);
  s+='<path d="M300 118 L300 356 Q300 376 320 376 L540 376 Q560 376 560 356 L560 118" fill="none" stroke="#7ec8ff" stroke-width="3.4"/>';
  s+='<rect x="304" y="168" width="252" height="204" fill="#1d4e79" opacity="0.55"/>';
  s+=wire(304,168,556,168,"#7ec8ff",3);
  s+='<rect x="344" y="128" width="14" height="196" rx="7" fill="#e8eef4"/>'
    +'<rect x="348" y="'+(324-Math.max(0,Math.min(90,st.x))*1.9).toFixed(0)+'" width="6" height="'+(14+Math.max(0,Math.min(90,st.x))*1.9).toFixed(0)+'" rx="3" fill="#ff7a6e"/>'
    +circ(351,338,17,"#ff7a6e","#ff7a6e",1)
    +txt(351,112,L("ترمومتر","thermometer"),"#9fb0bd",11.5);
  s+='<rect x="478" y="128" width="26" height="150" rx="8" fill="#10181f" stroke="#5ef2c0" stroke-width="2.4"/>'
    +'<rect x="485" y="238" width="12" height="34" rx="5" fill="#c9d4de"/>'
    +txt(491,112,L("حساس","sensor"),"#5ef2c0",11.5);
  s+=wire(491,128,491,96,"#5b6a76",3)+wire(491,96,252,96,"#5b6a76",3);
  s+=txt(405,390,L("الحساس والترمومتر في الحمام نفسه حتى تتساوى حرارتهما","Sensor and thermometer share the bath so their temperatures match"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* 111 fibre: acceptance cone into the face, coil, output to power meter */
SCENES[111]=function(p,b,sm,st){
  var s="";
  s+=H.box(p,36,118,138,96,"LASER","P0 = 10.00 mW");
  s+=circ(105,172,17,st.on?"#ff7a6e":"#39414a","#0b0e11",2);
  if(st.on){
    s+='<path d="M174 166 L252 121 L252 211 Z" fill="#ff7a6e" opacity="0.30"/>';
    s+=wire(174,166,252,166,"#ff9a8a",2.4);
  }
  s+=txt(214,112,"NA = 0.50 · θa = 30°","#f0b93e",12.5);
  s+=txt(196,232,L("مخروط القبول","acceptance cone"),"#9fb0bd",11.5);
  /* fibre face: core and cladding */
  s+='<rect x="252" y="118" width="16" height="96" fill="#14532d" stroke="#5ef2c0" stroke-width="2"/>'
    +'<rect x="258" y="140" width="4" height="52" fill="#5ef2c0"/>';
  s+=txt(260,246,L("وجه الليف","fibre face"),"#5ef2c0",11.5);
  /* coil: loops growing with length */
  var loops=2+Math.round(st.x/4);
  for(var i=0;i<loops;i++){
    var cx=330+i*38;
    s+='<ellipse cx="'+cx+'" cy="166" rx="30" ry="62" fill="none" stroke="'
      +(st.on?"#5ef2c0":"#3d5a66")+'" stroke-width="4" opacity="'+(st.on?0.95:0.6)+'"/>';
  }
  s+=wire(268,166,302,166,st.on?"#5ef2c0":"#3d5a66",4);
  var endX=330+(loops-1)*38+30;
  s+=wire(endX,166,575,166,st.on?"#5ef2c0":"#3d5a66",4)+wire(575,166,575,252,st.on?"#5ef2c0":"#3d5a66",4);
  s+=txt(392,258,L(sm.nameAr,sm.nameEn)+" · L = "+st.x+" m","#c9d4de",13.5);
  s+=disp(p,470,252,210,104,"POWER METER · Pout",st.on?st.read.toFixed(2):"— —","mW · LC 0.01 mW");
  s+=H.box(p,52,268,250,76,L("داخل المخروط: انعكاس كلي","INSIDE: TOTAL REFLECTION"),
           L("خارجه: يتسرب الضوء","outside: light leaks away"));
  s+=txt(405,390,L("كل متر يخصم نسبة ثابتة من القدرة: التوهين بالديسيبل لكل متر","Each metre takes a fixed fraction of the power: attenuation in dB per metre"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* 112 Beer-Lambert: beam attenuated through the cuvette */
SCENES[112]=function(p,b,sm,st){
  var s="";
  s+=H.box(p,42,110,150,96,"SOURCE",L("أحادي اللون","monochromatic"));
  s+=circ(117,162,17,st.on?"#7ec8ff":"#39414a","#0b0e11",2);
  var A=st.on?st.read:0,T=Math.pow(10,-A);
  if(st.on){
    s+=wire(192,162,318,162,"#7ec8ff",5);
    s+=wire(382,162,452,162,"#7ec8ff",5).replace('stroke-width="5"','stroke-width="5" opacity="'+Math.max(0.12,T).toFixed(2)+'"');
  }
  s+='<rect x="318" y="92" width="64" height="150" rx="5" fill="none" stroke="#9fb0bd" stroke-width="2.6"/>';
  var depth=Math.min(1,A/1.3);
  s+='<rect x="322" y="118" width="56" height="120" fill="#7b2d8b" opacity="'+(0.30+0.60*depth).toFixed(2)+'"/>'
    +wire(322,118,378,118,"#c9a0dc",2.4);
  s+=txt(350,76,L(sm.nameAr,sm.nameEn)+" · c = "+st.x+" µM","#f0b93e",13);
  s+=txt(350,268,L("كوفيت","cuvette")+" · l = 1.00 cm","#9fb0bd",12);
  s+=H.box(p,452,110,118,96,"DETECTOR",st.on?("T = "+(T*100).toFixed(0)+" %"):"T = —");
  s+=H.box(p,52,268,250,76,L("اللون يعمق مع التركيز","COLOUR DEEPENS WITH c"),
           L("النفاذية تهبط أسيًا","transmittance falls exponentially"));
  s+=disp(p,380,282,210,104,"ABSORBANCE · A",st.on?st.read.toFixed(3):"— —","AU · LC 0.005");
  s+=txt(405,390,"A = ε l c = −log₁₀ T","#9fb0bd",13);
  s+=psuBox(p,st.on);return s;
};

/* 113 Rankine loop with true flow and heat arrows */
SCENES[113]=function(p,b,sm,st){
  var s="",fl=st.on?0.95:0.35;
  s+=H.box(p,64,96,150,92,"BOILER","TH = 540 °C");
  s+=circ(139,144,13,"#f0b93e","#0b0e11",2);
  s+=H.box(p,330,96,150,92,"TURBINE",L("البخار يتمدد","steam expands"));
  s+=circ(405,144,20,"none","#5ef2c0",3.4)+wire(405,124,405,164,"#5ef2c0",3)+wire(385,144,425,144,"#5ef2c0",3);
  s+=H.box(p,330,272,150,84,"CONDENSER","TL = 35 °C");
  s+=H.box(p,64,272,150,84,"PUMP",L("سائل راجع","liquid back"));
  s+=arrow(214,132,326,132,"#ff9a8a",4).replace('stroke-width="4"','stroke-width="4" opacity="'+fl+'"');
  s+=txt(270,120,L("بخار","steam"),"#ff9a8a",12);
  s+=arrow(405,188,405,268,"#f0b93e",4);
  s+=txt(438,232,L("عادم","exhaust"),"#f0b93e",12,"start");
  s+=arrow(330,314,218,314,"#7ec8ff",4);
  s+=txt(274,302,L("مكثّف سائل","condensate"),"#7ec8ff",12);
  s+=arrow(139,272,139,192,"#7ec8ff",4);
  s+=txt(104,236,L("ماء تغذية","feedwater"),"#7ec8ff",12,"end");
  s+=arrow(28,142,62,142,"#ff7a6e",4);
  s+=txt(139,80,"Qin = "+st.x+" kW","#ff9a8a",13);
  s+=arrow(405,356,405,392,"#7ec8ff",4);
  s+=txt(405,390,L("حرارة مطرودة Qout","heat rejected Qout"),"#7ec8ff",12);
  s+=disp(p,508,240,172,104,"OUTPUT · W",st.on?st.read.toFixed(1):"— —","kW · LC 0.1 kW");
  s+=txt(594,196,L(sm.nameAr,sm.nameEn),"#c9d4de",12.5);
  s+=txt(594,220,"η Carnot = 62 %","#9fb0bd",12);
  s+=psuBox(p,st.on);return s;
};

/* 114 vapour-compression loop with true flow and heat arrows */
SCENES[114]=function(p,b,sm,st){
  var s="";
  s+=H.box(p,64,96,160,92,"EVAPORATOR",L("حيز بارد 4 °C","cold space 4 °C"));
  s+='<path d="M92 162 q14 -16 28 0 q14 16 28 0 q14 -16 28 0" fill="none" stroke="#7ec8ff" stroke-width="4"/>';
  s+=H.box(p,330,96,160,92,"COMPRESSOR",L("شغل داخل","work in"));
  s+=circ(410,144,20,"none","#f0b93e",3.4)+wire(410,124,410,164,"#f0b93e",3)+wire(390,144,430,144,"#f0b93e",3);
  s+=H.box(p,330,272,160,84,"CONDENSER",L("غرفة 32 °C","room 32 °C"));
  s+=H.box(p,64,272,160,84,"EXPANSION VALVE",L("خنق","throttling"));
  s+=arrow(224,132,326,132,"#7ec8ff",4);
  s+=txt(275,120,L("بخار بارد","cold vapour"),"#7ec8ff",12);
  s+=arrow(410,188,410,268,"#ff9a8a",4);
  s+=txt(443,232,L("بخار ساخن","hot vapour"),"#ff9a8a",12,"start");
  s+=arrow(330,314,228,314,"#f0b93e",4);
  s+=txt(279,302,L("سائل دافئ","warm liquid"),"#f0b93e",12);
  s+=arrow(144,272,144,192,"#7ec8ff",4);
  s+=txt(110,236,L("خليط بارد","cold mixture"),"#7ec8ff",12,"end");
  s+=arrow(28,142,62,142,"#7ec8ff",4);
  s+=txt(144,80,"QL = "+st.x.toFixed(1)+" kW","#7ec8ff",13);
  s+=arrow(410,356,410,392,"#ff9a8a",4);
  s+=txt(410,390,L("حرارة مطرودة QH = QL + W","heat rejected QH = QL + W"),"#ff9a8a",12);
  s+=disp(p,508,240,172,104,"COMPRESSOR · W",st.on?st.read.toFixed(2):"— —","kW · LC 0.01 kW");
  s+=txt(594,196,L(sm.nameAr,sm.nameEn),"#c9d4de",12.5);
  s+=txt(594,220,"COP Carnot = 9.9","#9fb0bd",12);
  s+=psuBox(p,st.on);return s;
};

/* 115 Planck spectrum with a real peak at the measured wavelength */
SCENES[115]=function(p,b,sm,st){
  var s="",T=st.x,lam=st.on?st.read:2898000/T;
  var glow=T<1000?"#8a2d1d":T<1300?"#c1440e":T<1600?"#e8762d":T<1850?"#f0a83e":"#f5d98b";
  s+=H.box(p,42,86,170,150,"BLACKBODY","T = "+T+" K");
  s+=circ(127,168,st.on?46:40,st.on?glow:"#2a2f36","#0b0e11",2);
  s+=txt(127,262,L(sm.nameAr,sm.nameEn),"#c9d4de",13);
  var gx=262,gy=86,gw=318,gh=176;
  s+='<rect x="'+gx+'" y="'+gy+'" width="'+gw+'" height="'+gh+'" rx="8" fill="#050d0f" stroke="#173a3a"/>';
  s+=txt(gx+gw/2,gy-12,L("الطيف","SPECTRUM")+" · λ →","#c9d4de",12);
  var eps=sm.eps||0.95,pts="";
  for(var i=0;i<=90;i++){
    var lnm=300+i*(4200/90),x=lam/lnm;
    var planck=Math.pow(x,5)/(Math.exp(4.965*x)-1);
    var norm=planck/0.00695;
    var px=gx+gw*(lnm-300)/4200,py=gy+gh-8-Math.min(1,norm)*eps*(gh-34);
    pts+=(i?"L":"M")+px.toFixed(1)+" "+py.toFixed(1)+" ";
  }
  if(st.on)s+='<path d="'+pts+'" fill="none" stroke="#f0b93e" stroke-width="3"/>';
  var peakX=gx+gw*(lam-300)/4200;
  if(st.on){
    s+=wire(peakX,gy+18,peakX,gy+gh-8,"#5ef2c0",2).replace('stroke-width="2"','stroke-width="2" stroke-dasharray="5 4"');
    s+=txt(Math.max(gx+74,Math.min(gx+gw-74,peakX)),gy+16,"λmax = "+lam.toFixed(0)+" nm","#5ef2c0",12.5);
  }
  [500,1500,2500,3500].forEach(function(v){
    var px=gx+gw*(v-300)/4200;
    s+=wire(px,gy+gh-8,px,gy+gh-2,"#5b6a76",2)+txt(px,gy+gh+22,String(v),"#9fb0bd",10);
  });
  s+=H.box(p,42,292,220,72,L("أحمر ثم برتقالي ثم أبيض","RED, ORANGE, THEN WHITE"),
           L("القمة تنزلق نحو الأزرق","peak slides toward blue"));
  s+=disp(p,330,292,210,104,"PEAK · λmax",st.on?st.read.toFixed(0):"— —","nm · LC 5 nm");
  s+=txt(405,390,"λmax × T = 2898 µm·K","#9fb0bd",13);
  s+=psuBox(p,st.on);return s;
};

/* 116 projectile: solid drag trajectory, dashed vacuum parabola */
SCENES[116]=function(p,b,sm,st){
  var s="",x0=92,y0=344,v0=st.x,g=9.81;
  var Rvac=v0*v0/g,R=st.on?st.read:Rvac;
  var sc=Math.min(52,520/Math.max(Rvac,10));
  s+=txt(150,66,L(sm.nameAr,sm.nameEn),"#c9d4de",14);
  s+=txt(150,90,L("مدى الفراغ","vacuum range")+" "+Rvac.toFixed(1)+" m","#9fb0bd",12);
  s+=disp(p,330,44,190,96,"RANGE · R",st.on?st.read.toFixed(1):"— —","m · LC 0.1 m");
  /* vacuum parabola */
  var pts="";
  for(var i=0;i<=60;i++){
    var t=i/60,x=Rvac*t,y=x*(1-x/Rvac);
    pts+=(i?"L":"M")+(x0+x*sc).toFixed(1)+" "+(y0-y*sc).toFixed(1)+" ";
  }
  s+='<path d="'+pts+'" fill="none" stroke="#9fb0bd" stroke-width="2.4" stroke-dasharray="7 6"/>';
  /* drag trajectory integrated with the ball's own k */
  var k=sm.k||0.008,vx=v0*Math.SQRT1_2,vy=v0*Math.SQRT1_2,x=0,y=0,dt=0.02,dpts="M"+x0+" "+y0+" ";
  for(var j=0;j<400&&y>=-0.01;j++){
    var sp=Math.sqrt(vx*vx+vy*vy);
    vx+=-k*sp*vx*dt;vy+=(-g-k*sp*vy)*dt;x+=vx*dt;y+=vy*dt;
    if(y<0)y=0;
    dpts+="L"+(x0+x*sc).toFixed(1)+" "+(y0-y*sc).toFixed(1)+" ";
    if(y===0&&j>5)break;
  }
  if(st.on)s+='<path d="'+dpts+'" fill="none" stroke="#5ef2c0" stroke-width="3.2"/>';
  s+=circ(x0+R*sc,y0-8,8,"#f0b93e","#0b0e11",1.6);
  s+=wire(x0+Rvac*sc,y0,x0+Rvac*sc,y0-26,"#9fb0bd",2).replace('stroke-width="2"','stroke-width="2" stroke-dasharray="4 4"');
  s+=txt(x0+Rvac*sc,y0-34,"Rvac","#9fb0bd",11.5);
  /* cannon at 45 degrees */
  s+='<g transform="rotate(-45 '+x0+' '+y0+')"><rect x="'+(x0-10)+'" y="'+(y0-14)
    +'" width="72" height="28" rx="8" fill="#1b242c" stroke="#9fb0bd" stroke-width="2"/></g>';
  s+=circ(x0,y0,13,"#10181f","#5ef2c0",2.4);
  s+='<path d="M'+(x0+44)+' '+y0+' A44 44 0 0 0 '+(x0+31)+' '+(y0-31)
    +'" fill="none" stroke="#f0b93e" stroke-width="2.4"/>'
    +txt(x0+58,y0-16,"45°","#f0b93e",13,"start");
  var tapeMax=Math.max(10,Math.ceil(Rvac/10)*10);
  s+=wire(x0,y0+16,x0+tapeMax*sc,y0+16,"#9fb0bd",2.4);
  for(var d=0;d<=tapeMax;d+=10){
    s+=wire(x0+d*sc,y0+16,x0+d*sc,y0+8,"#9fb0bd",2)
      +txt(x0+d*sc,y0+34,String(d),"#9fb0bd",10);
  }
  s+=txt(x0+tapeMax*sc+16,y0+34,"m","#9fb0bd",10.5,"start");
  s+=txt(405,390,st.on?("v0 = "+v0+" m/s · R = "+R.toFixed(1)+" m · "
      +L("المتصل مع الهواء والمتقطع فراغ","solid with air, dashed vacuum"))
    :L("شغّل الطاقة لإطلاق الكرة","Switch the power on to launch"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* 117 collision: approaching carts, photogate, centre of mass */
SCENES[117]=function(p,b,sm,st){
  var s="";
  s+=disp(p,380,44,200,96,"PHOTOGATE · v",st.on?st.read.toFixed(3):"— —","m/s · LC 0.001 m/s");
  s+=wire(52,318,668,318,"#9fb0bd",3.4);
  for(var i=0;i<12;i++)s+=wire(70+i*52,318,58+i*52,332,"#5b6a76",2);
  /* cart 1 moving */
  s+='<rect x="120" y="252" width="150" height="52" rx="9" fill="#1d4e79" stroke="#7ec8ff" stroke-width="2.4"/>'
    +txt(195,284,L(sm.nameAr,sm.nameEn)+" · m1 = ?","#ffffff",13);
  s+=circ(152,312,13,"#10181f","#9fb0bd",2.2)+circ(238,312,13,"#10181f","#9fb0bd",2.2);
  s+=arrow(150,224,262,224,"#7ec8ff",3.6)+txt(206,210,"u = 1.20 m/s","#7ec8ff",13);
  /* cart 2 at rest */
  s+='<rect x="392" y="252" width="150" height="52" rx="9" fill="#8a5a1d" stroke="#f0b93e" stroke-width="2.4"/>'
    +txt(467,284,"m2 = "+st.x+" g","#ffffff",14);
  s+=circ(424,312,13,"#10181f","#9fb0bd",2.2)+circ(510,312,13,"#10181f","#9fb0bd",2.2);
  s+=txt(467,224,L("ساكنة","at rest"),"#f0b93e",12.5);
  /* photogate arch after the collision point */
  s+=wire(586,318,586,214,"#5ef2c0",4)+wire(586,214,646,214,"#5ef2c0",4)+wire(646,214,646,318,"#5ef2c0",4);
  s+=txt(616,200,L("بوابة ضوئية","photogate"),"#5ef2c0",11.5);
  if(st.on)s+=arrow(430,176,566,176,"#5ef2c0",3.6)
    +txt(498,162,"v = "+st.read.toFixed(3)+" m/s","#5ef2c0",13);
  s+=txt(405,390,L("يلتصقان بعد التصادم ومركز الكتلة يتحرك بالسرعة نفسها قبل وبعد",
                    "They stick after impact; the centre of mass moves at the same speed before and after"),
         "#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* 118 resonance: shaker-driven support, spring, mass, amplitude ruler */
SCENES[118]=function(p,b,sm,st){
  var s="",A=st.on?st.read:0,off=Math.min(100,A*4.2);
  s+=H.box(p,42,268,180,84,"DRIVE MOTOR","")+txt(132,370,"f = "+st.x+" Hz","#9fb0bd",12.5);
  s+=circ(132,322,22,"none","#5ef2c0",3)+wire(132,300,132,344,"#5ef2c0",2.6)+wire(110,322,154,322,"#5ef2c0",2.6);
  /* eccentric rod from motor to the moving support */
  s+=wire(154,310,300,104,"#9fb0bd",3.4);
  s+=circ(300,104,7,"#f0b93e","#f0b93e",1);
  /* support beam */
  s+='<rect x="238" y="92" width="250" height="16" rx="6" fill="#8a5a1d" stroke="#0b0e11"/>';
  s+=txt(363,80,L("دعامة مهتزة","shaken support"),"#9fb0bd",12);
  /* spring */
  var spring="M363 108 ";
  for(var i=1;i<=8;i++)spring+="L"+(363+(i%2?26:-26))+" "+(108+i*13)+" ";
  spring+="L363 224";
  s+='<path d="'+spring+'" fill="none" stroke="#c9d4de" stroke-width="3.4"/>';
  /* amplitude envelope */
  if(st.on&&A>0){
    s+=wire(452,252-off,560,252-off,"#f0b93e",2).replace('stroke-width="2"','stroke-width="2" stroke-dasharray="5 4"');
    s+=wire(452,252+off,560,252+off,"#f0b93e",2).replace('stroke-width="2"','stroke-width="2" stroke-dasharray="5 4"');
    s+=arrow(566,252-off,566,252+off,"#f0b93e",2.6);
    s+=txt(584,256,"2A","#f0b93e",13,"start");
  }
  if(st.on&&A>0){
    s+='<rect x="288" y="'+(224-off).toFixed(0)+'" width="150" height="58" rx="10" fill="none" stroke="#f0b93e" stroke-width="1.8" stroke-dasharray="6 5" opacity="0.65"/>'
      +'<rect x="288" y="'+(224+off).toFixed(0)+'" width="150" height="58" rx="10" fill="none" stroke="#f0b93e" stroke-width="1.8" stroke-dasharray="6 5" opacity="0.65"/>';
  }
  s+=H.box(p,288,224,150,58,L(sm.nameAr,sm.nameEn),"");
  s+=wire(438,253,452,253,"#ff7a6e",3.4);
  /* ruler */
  s+='<rect x="452" y="140" width="46" height="214" rx="4" fill="#e8e2d0"/>';
  for(var v=0;v<=24;v+=2){
    var ry=252-v*4.2;
    s+=wire(452,ry,452+(v%6===0?20:12),ry,"#333333",1.6);
    if(v%6===0)s+=txt(492,ry+4,String(v),"#333333",10,"end");
  }
  s+=txt(475,130,"mm","#9fb0bd",11);
  s+=txt(405,390,"f = "+st.x+" Hz · A = "+(st.on?A.toFixed(1)+" mm":"—")
    +" · "+L("القمة عند التردد الطبيعي","the peak stands at the natural frequency"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* 119 closed pipe: speaker, piston at L, node/antinode labels apart */
SCENES[119]=function(p,b,sm,st){
  var s="",x0=196,sc=5.4,pistonX=x0+st.x*sc;
  s+=txt(150,66,L(sm.nameAr,sm.nameEn),"#c9d4de",14);
  s+=txt(150,90,"L = "+st.x+" cm","#f0b93e",13);
  s+=disp(p,386,44,196,96,"RESONANCE · f1",st.on?st.read.toFixed(0):"— —","Hz · LC 1 Hz");
  s+=H.box(p,52,196,110,110,L("مكبر صوت","SPEAKER"),"");
  s+=circ(107,251,30,"#10181f","#9fb0bd",2.6)+circ(107,251,12,"#c9d4de","#c9d4de",1);
  s+=wire(162,252,196,252,"#5ef2c0",4);
  /* tube */
  s+='<rect x="'+x0+'" y="206" width="'+(84*sc)+'" height="92" fill="#10181f" stroke="#9fb0bd" stroke-width="2.6"/>';
  if(st.on){
    var env="M"+x0+" 206 ";
    for(var i=0;i<=40;i++){
      var t=i/40,xx=x0+(pistonX-x0)*t,yy=252-44*Math.cos(t*Math.PI/2);
      env+="L"+xx.toFixed(1)+" "+yy.toFixed(1)+" ";
    }
    var env2="M"+x0+" 298 ";
    for(var j=0;j<=40;j++){
      var t2=j/40,xx2=x0+(pistonX-x0)*t2,yy2=252+44*Math.cos(t2*Math.PI/2);
      env2+="L"+xx2.toFixed(1)+" "+yy2.toFixed(1)+" ";
    }
    s+='<path d="'+env+'" fill="none" stroke="#5ef2c0" stroke-width="3"/>'
      +'<path d="'+env2+'" fill="none" stroke="#5ef2c0" stroke-width="3"/>';
  }
  s+='<rect x="'+pistonX+'" y="198" width="20" height="108" rx="4" fill="#8a5a1d" stroke="#0b0e11"/>';
  s+=txt(x0+6,190,L("بطن عند الفوهة","antinode at mouth"),"#5ef2c0",11.5,"start");
  s+=txt(Math.min(pistonX+10,636),190,L("عقدة عند المكبس","node at piston"),"#f0b93e",11.5,"middle");
  /* scale */
  s+='<rect x="'+x0+'" y="322" width="'+(84*sc)+'" height="26" rx="4" fill="#e8e2d0"/>';
  for(var d=0;d<=80;d+=10){
    s+=wire(x0+d*sc,322,x0+d*sc,334,"#333333",1.8)
      +txt(x0+d*sc,344,String(d),"#333333",10.5);
  }
  s+=txt(x0+84*sc+14,340,"cm","#9fb0bd",11,"start");
  s+=txt(405,390,L("الأساسي: ربع طول موجي داخل العمود، L + e = λ/4",
                    "Fundamental: a quarter wavelength in the column, L + e = λ/4"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* 120 light sensor product: source rays, sensor, amplifier, output */
SCENES[120]=function(p,b,sm,st){
  var s="",E=st.x;
  s+=H.box(p,42,96,160,104,"LIGHT SOURCE","E = "+E+" lux "+L("معلنة","stated"));
  s+=circ(122,158,18,st.on&&E>0?"#ffcf5e":"#39414a","#0b0e11",2);
  if(st.on&&E>0){
    var op=Math.min(0.95,0.18+E/900);
    [-34,0,34].forEach(function(dy){
      s+=arrow(202,158+dy*0.4,300,158+dy,"#ffcf5e",3)
        .replace('stroke-width="3"','stroke-width="3" opacity="'+op.toFixed(2)+'"');
    });
  }
  s+=H.box(p,300,86,190,150,"ORBITA SENSE",L(sm.nameAr,sm.nameEn));
  s+=circ(395,152,38,st.on&&E>0?"#8a6d2d":"#2a2f36","#f0b93e",2.6);
  s+=txt(395,158,L("حساس","sensor"),"#ffffff",12);
  s+=wire(490,161,508,161)
    +'<path d="M508 134 L508 188 L550 161 Z" fill="#10181f" stroke="#5ef2c0" stroke-width="2.4"/>'
    +wire(550,161,560,161)+wire(560,161,560,268)
    +txt(529,122,L("مضخّم","amplifier"),"#9fb0bd",11);
  s+=H.box(p,42,268,220,76,L("بطاقة المواصفات","SPECIFICATION CARD"),
           L("الحساسية مخفية حتى الاستخراج","sensitivity hidden until extraction"));
  s+=disp(p,350,268,210,104,"OUTPUT · Vout",st.on?st.read.toFixed(0):"— —","mV · LC 1 mV");
  s+=txt(405,390,E===0?L("في الظلام يبقى جهد الظلام وحده","In darkness only the dark voltage remains")
                       :L("الخرج يتناسب مع الإضاءة فوق جهد الظلام","Output grows with illuminance above the dark voltage"),
         "#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};

/* apply scenes + harmonise constants */
(window.__ORB101_EXPS||[]).forEach(function(cfg){
  if(SCENES[cfg.n])cfg.scene=SCENES[cfg.n];
  if(cfg.n===119){
    cfg.samples.forEach(function(sm){
      var T=sm.nameEn.indexOf("20")>=0?20:(sm.nameEn.indexOf("25")>=0?25:30);
      sm.v=331.3+0.606*T;
    });
  }
  if(cfg.n===115){
    var eps=[0.95,0.85,0.75];
    cfg.samples.forEach(function(sm,i){sm.eps=eps[i];});
  }
  if(cfg.n===109&&cfg.fromFit){
    var prev=cfg.fromFit;
    cfg.fromFit=function(fit,sm,pts){
      var out=prev(fit,sm,pts);
      out.accepted=331.3+0.606*(sm.temp||20);
      return out;
    };
  }
});
})();
