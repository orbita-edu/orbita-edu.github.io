
"use strict";
/* Experiment 119 scene, Arena physics pass 2026-12-15.
   Closed-end pipe driven at its fundamental by a speaker at the
   mouth, piston dragged by hand along a centimetre ruler.
   Physics carried by the drawing itself:
   - displacement amplitude cos(k(z+e)) from the virtual
     antinode a schematic end correction e outside the mouth,
     node exactly at the piston; air particles oscillate
     horizontally with that amplitude in stated slow motion
     (visual rate f/160, proportional to the real frequency);
   - pressure amplitude sin(k(z+e)), the exact opposite:
     pressure node at the mouth, antinode at the piston,
     drawn as an amber envelope behind the particles;
   - harmonic spectrum on one frequency axis: closed pipe
     peaks at f1, 3f1, 5f1 only, an open-open pipe of the same
     effective length at 2f1, 4f1, 6f1, interleaved;
   - pipe diameter grows with the room sample so the hidden
     end correction (e = 0.6 radius) grows with it, but e is
     never drawn to scale or labelled numerically.
   The frequency meter (LC 1 Hz) is the only reading source. */
(function(){
var O=window.__ORB101; if(!O)return;
var H=O.H, disp=O.disp, psuBox=O.psuBox, L=O.L;
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function txt(x,y,t,col,size,anchor){
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" font-size="'+(size||13)
    +'" font-weight="600" fill="'+(col||"#c9d4de")+'">'+esc(t)+'</text>';
}
function wire(x1,y1,x2,y2,col,w,dash){
  return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" fill="none" stroke="'+(col||"#5b6a76")
    +'" stroke-width="'+(w||3)+'" stroke-linecap="round"'
    +(dash?' stroke-dasharray="'+dash+'"':"")+'/>';
}
function circ(cx,cy,r,fill,stroke,w){
  return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+(fill||"none")+'" stroke="'
    +(stroke||"#9fb0bd")+'" stroke-width="'+(w||2)+'"/>';
}

function scene119(p,b,sm,st){
  var s="";
  var x0=170,px=5.2,pistonX=x0+st.x*px,cy=252;
  var diam=sm.diam||6;
  var halfH=28+diam*4;              /* 44, 52, 60 px schematic */
  var top=cy-halfH,bot=cy+halfH;
  var reduced=false;
  try{reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
  var f=st.on?st.read:0;
  var phase=st.on&&!reduced?(2*Math.PI*(f/160)*(Date.now()/1000))%(2*Math.PI):0;
  var osc=st.on?Math.cos(phase):0;

  /* room, temperature and current length */
  s+=txt(36,58,L(sm.nameAr,sm.nameEn),"#c9d4de",15,"start");
  s+=txt(36,84,"L = "+st.x+" cm","#f0b93e",14,"start");
  /* thermometer: mercury height follows the stated room temp */
  var thX=318,thTop=42,thBot=132;
  var thFrac=Math.max(0,Math.min(1,((sm.temp||20)-10)/30));
  s+='<rect x="'+(thX-5)+'" y="'+thTop+'" width="10" height="'+(thBot-thTop)
    +'" rx="5" fill="#10181f" stroke="#9fb0bd" stroke-width="1.8"/>'
    +'<rect x="'+(thX-3)+'" y="'+(thBot-(thBot-thTop)*thFrac).toFixed(1)
    +'" width="6" height="'+((thBot-thTop)*thFrac).toFixed(1)+'" fill="#ff7a6e"/>'
    +circ(thX,thBot+10,11,"#ff7a6e","#9fb0bd",1.8)
    +txt(thX,thTop-10,(sm.temp||20)+" °C","#ff9d94",12);
  /* frequency meter: the reading source */
  s+=disp(p,386,44,196,96,"RESONANCE · f1",st.on?st.read.toFixed(0):"- -","Hz · LC 1 Hz");
  s+=txt(188,122,st.on?L("المولد مقفل على الرنين الأساسي","generator locked to the fundamental")
    :L("المولد صامت","generator silent"),"#8fb6d9",11.5);
  s+=txt(188,146,L("حركة بطيئة ×1/160 من التردد الحقيقي","slow motion ×1/160 of the real frequency"),"#8fb6d9",11);

  /* speaker at the mouth, cone moving with the drive phase */
  s+=H.box(p,36,196,104,112,L("مكبر صوت","SPEAKER"),"");
  var coneX=88+osc*5;
  s+=circ(88,258,30,"#10181f","#9fb0bd",2.6)
    +circ(coneX,258,14,st.on?"#5ef2c0":"#39414a","#0b0e11",1.4)
    +circ(coneX,258,5,"#0b1418","#0b1418",1);
  if(st.on){
    for(var a=0;a<3;a++){
      var ar=18+a*13+((phase/(2*Math.PI))*13);
      s+='<path d="M'+(128+ar*0.35).toFixed(1)+' '+(252-ar*0.62).toFixed(1)
        +' A'+ar.toFixed(1)+' '+ar.toFixed(1)+' 0 0 1 '+(128+ar*0.35).toFixed(1)+' '
        +(252+ar*0.62).toFixed(1)+'" fill="none" stroke="#5ef2c0" stroke-width="2.4" opacity="'
        +(0.75-a*0.2).toFixed(2)+'"/>';
    }
  }

  /* schematic end correction: dashed ghost extension, virtual
     antinode outside the mouth, deliberately not to scale */
  s+='<rect x="'+(x0-26)+'" y="'+top+'" width="26" height="'+(2*halfH)
    +'" fill="none" stroke="#5ef2c0" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.65"/>'
    +wire(x0-26,top-8,x0-26,bot+8,"#5ef2c0",2,"3 4")
    +txt(x0-13,top-14,"e","#5ef2c0",13);

  /* tube body to the end of the ruler, air column to piston */
  s+='<rect x="'+x0+'" y="'+top+'" width="'+(80*px+34)+'" height="'+(2*halfH)
    +'" rx="8" fill="#10181f" stroke="#9fb0bd" stroke-width="2.6"/>'
    +'<rect x="'+x0+'" y="'+top+'" width="'+(pistonX-x0)+'" height="'+(2*halfH)
    +'" fill="rgba(126,200,255,0.10)"/>'
    +'<rect x="'+(pistonX+22)+'" y="'+top+'" width="'+Math.max(0,80*px+34-(pistonX-x0)-22)
    +'" height="'+(2*halfH)+'" fill="rgba(20,26,32,0.55)"/>';

  if(st.on){
    var Leff=st.x+sm.e,k=Math.PI/(2*Leff);
    /* pressure envelope: sin(k(z+e)), node at mouth, antinode
       at piston, amber filled band behind the particles */
    var pTop="",pBot="";
    for(var i=0;i<=48;i++){
      var z=st.x*i/48,xx=x0+z*px;
      var pa=Math.sin(k*(z+sm.e))*(halfH-8);
      pTop+=(i?"L":"M")+xx.toFixed(1)+" "+(cy-pa).toFixed(1)+" ";
      pBot="L"+xx.toFixed(1)+" "+(cy+pa).toFixed(1)+" "+pBot;
    }
    s+='<path d="'+pTop+pBot+'Z" fill="rgba(240,185,62,0.16)" stroke="#f0b93e" '
      +'stroke-width="1.8" stroke-dasharray="6 4"/>';
    /* displacement envelope: cos(k(z+e)), antinode at mouth,
       node at piston, teal outline */
    var dTop="",dBot="";
    for(var j=0;j<=48;j++){
      var z2=st.x*j/48,xx2=x0+z2*px;
      var da=Math.cos(k*(z2+sm.e))*(halfH-8);
      dTop+=(j?"L":"M")+xx2.toFixed(1)+" "+(cy-da).toFixed(1)+" ";
      dBot+=(j?"L":"M")+xx2.toFixed(1)+" "+(cy+da).toFixed(1)+" ";
    }
    s+='<path d="'+dTop+'" fill="none" stroke="#5ef2c0" stroke-width="2.6"/>'
      +'<path d="'+dBot+'" fill="none" stroke="#5ef2c0" stroke-width="2.6" opacity="0.6"/>';
    /* air particles: three rows oscillating horizontally with
       the local displacement amplitude */
    var rows=[cy-halfH*0.45,cy,cy+halfH*0.45];
    for(var r=0;r<rows.length;r++){
      for(var zc=2;zc<st.x;zc+=4){
        var amp=Math.cos(k*(zc+sm.e));
        var dx=amp*11*osc;
        s+=circ((x0+zc*px+dx).toFixed(1),rows[r].toFixed(1),3.4,
          amp>0.55?"#5ef2c0":"#8fb6d9","none",0);
      }
    }
  }

  /* piston, rod and drag handle */
  s+='<rect x="'+pistonX+'" y="'+(top-8)+'" width="22" height="'+(2*halfH+16)
    +'" rx="5" fill="url(#'+p+'-wood)" stroke="#0b0e11" stroke-width="1.6"/>'
    +wire(pistonX+22,cy,Math.min(pistonX+78,676),cy,"#c9d4de",5)
    +'<rect x="'+Math.min(pistonX+72,664)+'" y="'+(cy-26)+'" width="16" height="52" rx="7" '
    +'fill="#f0b93e" stroke="#0b0e11" stroke-width="1.6"/>'
    +txt(Math.min(pistonX+80,672),cy+44,L("اسحب","drag"),"#f0b93e",11);
  /* pressure sensor at the closed end, where pressure peaks */
  s+=circ(pistonX+11,top-8,6,st.on?"#f0b93e":"#39414a","#0b0e11",1.4);

  s+=txt(x0+6,top-16,L("بطن إزاحة · عقدة ضغط","ξ antinode · p node"),"#5ef2c0",11.5,"start");
  s+=txt(pistonX+11,top-16,L("عقدة إزاحة · بطن ضغط","ξ node · p antinode"),"#f0b93e",11.5);

  /* centimetre ruler with the current length marked */
  s+='<rect x="'+x0+'" y="322" width="'+(80*px)+'" height="26" rx="4" fill="#e8e2d0"/>';
  for(var d=0;d<=80;d+=5){
    var major=d%20===0;
    s+=wire(x0+d*px,322,x0+d*px,major?338:332,"#333333",major?1.9:1.2);
    if(major)s+=txt(x0+d*px+(d===0?8:0),345,String(d),"#333333",10.5);
  }
  s+='<path d="M'+pistonX+' 318 L'+(pistonX-7)+' 306 L'+(pistonX+7)+' 306 Z" fill="#f0b93e"/>'
    +txt(x0+80*px+16,340,"cm","#9fb0bd",11,"start");

  /* harmonic spectrum on one frequency axis: closed odd peaks,
     open pipe of the same effective length at even multiples */
  var specX=196,specW=396,baseC=392,baseO=422;
  s+=txt(36,368,L("طيف التوافقيات","Harmonic spectrum"),"#c9d4de",12,"start")
    +txt(36,baseC+4,L("مغلقة","closed"),"#5ef2c0",11.5,"start")
    +txt(36,baseO+4,L("مفتوحة","open"),"#f0b93e",11.5,"start")
    +wire(specX,baseC,specX+specW,baseC,"#5b6a76",1.6)
    +wire(specX,baseO,specX+specW,baseO,"#5b6a76",1.6);
  for(var n=1;n<=6;n++){
    var bx=specX+(n-0.5)*(specW/6);
    var hgt=30/Math.sqrt(n);
    if(n%2===1){
      s+='<rect x="'+(bx-13)+'" y="'+(baseC-hgt).toFixed(1)+'" width="26" height="'
        +hgt.toFixed(1)+'" rx="3" fill="'+(st.on?"#5ef2c0":"#2c3e4a")+'"/>'
        +txt(bx,baseC-hgt-6,(n===1?"f1":n+"f1"),"#5ef2c0",11);
    }else{
      s+=wire(bx-9,baseC-16,bx+9,baseC-2,"#5b6a76",2)
        +wire(bx-9,baseC-2,bx+9,baseC-16,"#5b6a76",2);
    }
    if(n%2===0){
      s+='<rect x="'+(bx-13)+'" y="'+(baseO-hgt).toFixed(1)+'" width="26" height="'
        +hgt.toFixed(1)+'" rx="3" fill="'+(st.on?"#f0b93e":"#2c3e4a")+'"/>'
        +txt(bx,baseO-hgt-6,n+"f1","#f0b93e",11);
    }
  }
  s+=txt(specX+specW,368,L("نفس الطول الفعال","same effective length"),"#8fb6d9",11,"end");

  s+=psuBox(p,st.on);
  return s;
}

window.__ORB119_SCENE=scene119;
var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===119;});
if(_cfg)_cfg.scene=scene119;
})();
