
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
  s+=txt(Math.min(pistonX+26,560),190,L("عقدة عند المكبس","node at piston"),"#f0b93e",11.5,"start");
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
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===119;});
  if(_cfg&&SCENES[119])_cfg.scene=SCENES[119];

  var _cfg119=(window.__ORB101_EXPS||[]).find(function(c){return c.n===119;});
  if(_cfg119){_cfg119.samples.forEach(function(sm){var T=sm.nameEn.indexOf("20")>=0?20:(sm.nameEn.indexOf("25")>=0?25:30);sm.v=331.3+0.606*T;});}
})();
