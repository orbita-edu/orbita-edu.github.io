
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
  /* arrows start at the ball's edge so the m label stays clear */
  s+=arrow(bx+txv*26,by+tyv*26,bx+txv*88,by+tyv*88,"#5ef2c0",3.4)
    +txt(bx+txv*102,by+tyv*102+4,"v","#5ef2c0",16);
  var fx=(cx-bx)/R,fy=(cy-by)/R;
  s+=arrow(bx+fx*26,by+fy*26,bx+fx*74,by+fy*74,"#ff9a8a",3.4)
    +txt(bx+fx*88,by+fy*88-8,"F","#ff9a8a",16);
  s+=txt(cx,cy+R+30,L(sm.nameAr,sm.nameEn)+" · v = "+st.x.toFixed(1)+" m/s","#c9d4de",13);
  s+=disp(p,500,250,180,104,"FORCE SENSOR",st.on?st.read.toFixed(2):"— —","N · LC 0.01 N");
  s+=txt(405,390,L("السرعة مماسية والقوة نحو المركز: F = m v² / r","Velocity is tangent, force is toward the centre: F = m v² / r"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===101;});
  if(_cfg&&SCENES[101])_cfg.scene=SCENES[101];
})();
