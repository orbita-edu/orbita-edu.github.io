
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
SCENES[116]=function(p,b,sm,st){
  var s="",x0=92,y0=344,v0=st.x,g=9.81;
  var Rvac=v0*v0/g,R=st.on?st.read:Rvac;
  var sc=Math.min(52,520/Math.max(Rvac,10));
  s+=txt(150,66,L(sm.nameAr,sm.nameEn),"#c9d4de",14);
  s+=txt(150,90,L("مدى الفراغ","vacuum range")+" "+Rvac.toFixed(1)+" m","#9fb0bd",12);
  s+=disp(p,330,44,190,96,"RANGE · R",st.on?st.read.toFixed(1):"- -","m · LC 0.1 m");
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
  if(st.on)s+=circ(x0+R*sc,y0-8,8,"#f0b93e","#0b0e11",1.6);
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
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===116;});
  if(_cfg&&SCENES[116])_cfg.scene=SCENES[116];
})();
