
"use strict";
/* =====================================================================
   ORB_FLUID_KIT / ORB_MATTER_KIT extension (Exp 6, 7, 8, 9, 24,
   67, 68 and 69): fluids and matter apparatus drawn in the same
   room, one light direction (upper left), static gradients from
   the shared kit defs, parameterised components documented at
   each function. Scene coordinates are the 720x500 bench.
     balance(o)      digital balance {p,x,y,w,h,valueText,label,unit}
     cylinder(o)     graduated cylinder {p,x,y,w,h,levelFrac,label,marks}
     tray(o)         sample tray {p,x,y,w,items:[{label,on,col}]}
     capillary(o)    capillary tube in dish {p,cx,yTop,yDish,risePx,
                     label} column rises risePx above dish surface
     fallTube(o)     Stokes tube {p,x,y,w,h,ballY,ballR,gate1Y,gate2Y,
                     label} ball centre at ballY (null = held at top)
     manometer(o)    U-tube {p,x,y,w,h,diffPx,label} mercury arms
                     differ by diffPx, left arm lower
     springBal(o)    spring balance {p,x,y,w,h,valueText,label,unit}
     beam(o)         rod on two knife edges {p,x1,x2,y,sagPx,col,label}
                     centre sags sagPx under the hanging load
     cantilever(o)   clamped beam {p,x,y,len,sagPx,col,label} free
                     end at x+len sags sagPx
     dialGauge(o)    dial gauge {p,cx,cy,r,valueText,label,unit}
     caliper(o)      vernier caliper {p,x,y,label,valueText}
     torsion(o)      wire and disc {p,cx,yTop,yDisc,rDisc,rings,angle,
                     label} rings stacked on the disc
     stopBox(o)      stopwatch box {p,x,y,w,h,valueText,label,unit}
   ===================================================================== */
(function(){
var K=window.ORB_FLUID_KIT;if(!K)return;
window.ORB_MATTER_KIT=K;
var plate0=K.plate;
K.plate=function(o){
  if(o.label!=null)return plate0({p:o.p,x:o.x-o.w/2,y:o.y-10,w:o.w,text:o.label});
  return plate0(o);};
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function n(v){return Math.round(v*10)/10;}
K.balance=function(o){
  var p=o.p,x=o.x,y=o.y,w=o.w||200,h=o.h||120;
  return '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>'
  +'<rect x="'+(x+3)+'" y="'+(y+3)+'" width="'+(w-6)+'" height="'+(h/2-6)+'" rx="9" fill="#ffffff" opacity=".06"/>'
  +'<ellipse cx="'+(x+w/2)+'" cy="'+(y+34)+'" rx="'+(w/2-26)+'" ry="13" fill="url(#'+p+'-alu)" stroke="#0b0e11"/>'
  +'<ellipse cx="'+(x+w/2)+'" cy="'+(y+31)+'" rx="'+(w/2-34)+'" ry="9" fill="#39414a"/>'
  +'<rect x="'+(x+22)+'" y="'+(y+h-46)+'" width="'+(w-90)+'" height="34" rx="6" fill="#101a16" stroke="#2e4a3e"/>'
  +'<text x="'+(x+22+(w-90)/2)+'" y="'+(y+h-22)+'" text-anchor="middle" font-size="21" font-weight="700" fill="#5ee0b8" font-family="ui-monospace,Menlo,Consolas,monospace">'+esc(o.valueText||"0.0")+'</text>'
  +'<text x="'+(x+w-36)+'" y="'+(y+h-22)+'" text-anchor="middle" font-size="13" font-weight="700" fill="#5ee0b8">'+esc(o.unit||"g")+'</text>'
  +(o.label?K.plate({p:p,x:x+w/2,y:y+h+16,w:Math.min(w,210),label:o.label}):"")+'</g>';};
K.cylinder=function(o){
  var p=o.p,x=o.x,y=o.y,w=o.w||110,h=o.h||260,lv=Math.max(0,Math.min(1,o.levelFrac||0.4));
  var s='<g><path d="M'+x+' '+y+' L'+x+' '+(y+h-14)+' Q'+x+' '+(y+h)+' '+(x+14)+' '+(y+h)
   +' L'+(x+w-14)+' '+(y+h)+' Q'+(x+w)+' '+(y+h)+' '+(x+w)+' '+(y+h-14)+' L'+(x+w)+' '+y+'" fill="#9fc4d8" opacity=".16" stroke="#c7d6de" stroke-width="2"/>';
  var ly=y+h-8-lv*(h-30);
  s+='<rect x="'+(x+4)+'" y="'+n(ly)+'" width="'+(w-8)+'" height="'+n(y+h-6-ly)+'" fill="#4a90c2" opacity=".75"/>'
   +'<rect x="'+(x+10)+'" y="'+(y+8)+'" width="9" height="'+(h-24)+'" rx="4" fill="#ffffff" opacity=".18"/>';
  var marks=o.marks||[];
  marks.forEach(function(m){
    var my=y+h-8-m[0]*(h-30);
    s+='<line x1="'+(x+w-26)+'" y1="'+n(my)+'" x2="'+(x+w-6)+'" y2="'+n(my)+'" stroke="#d7dee6" stroke-width="1.4"/>'
     +'<text x="'+(x+w-30)+'" y="'+n(my+3.5)+'" text-anchor="end" font-size="9.5" font-weight="700" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">'+esc(m[1])+'</text>';});
  s+='<ellipse cx="'+(x+w/2)+'" cy="'+(y+h+8)+'" rx="'+(w/2+8)+'" ry="7" fill="#0e1114" opacity=".5"/>'
   +(o.label?K.plate({p:p,x:x+w/2,y:y+h+26,w:Math.min(w+60,220),label:o.label}):"")+'</g>';
  return s;};
K.tray=function(o){
  var p=o.p,x=o.x,y=o.y,w=o.w||300,items=o.items||[],iw=(w-16)/Math.max(1,items.length);
  var s='<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="74" rx="10" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>'
   +'<rect x="'+(x+3)+'" y="'+(y+3)+'" width="'+(w-6)+'" height="32" rx="8" fill="#ffffff" opacity=".06"/>';
  items.forEach(function(it,i){
    var cx=x+8+iw*i+iw/2;
    s+='<rect x="'+n(cx-17)+'" y="'+(y+14)+'" width="34" height="30" rx="5" fill="'+(it.col||"#8d97a3")+'" stroke="'+(it.on?"#2fd4a7":"#0b0e11")+'" stroke-width="'+(it.on?2.6:1)+'"/>'
     +'<rect x="'+n(cx-17)+'" y="'+(y+14)+'" width="34" height="12" rx="5" fill="#ffffff" opacity=".18"/>'
     +'<text x="'+n(cx)+'" y="'+(y+64)+'" text-anchor="middle" font-size="10.5" font-weight="700" fill="'+(it.on?"#2fd4a7":"#9aa6b2")+'" font-family="ui-monospace,Menlo,Consolas,monospace">'+esc(it.label)+'</text>';});
  return s+'</g>';};
K.capillary=function(o){
  var p=o.p,cx=o.cx,yTop=o.yTop,yDish=o.yDish,rise=o.risePx||0;
  var s='<g><ellipse cx="'+cx+'" cy="'+(yDish+34)+'" rx="118" ry="12" fill="#0e1114" opacity=".5"/>'
   +'<path d="M'+(cx-112)+' '+yDish+' L'+(cx-96)+' '+(yDish+30)+' Q'+cx+' '+(yDish+42)+' '+(cx+96)+' '+(yDish+30)
   +' L'+(cx+112)+' '+yDish+'" fill="#9fc4d8" opacity=".2" stroke="#c7d6de" stroke-width="2"/>'
   +'<path d="M'+(cx-104)+' '+(yDish+8)+' L'+(cx-92)+' '+(yDish+28)+' Q'+cx+' '+(yDish+38)+' '+(cx+92)+' '+(yDish+28)
   +' L'+(cx+104)+' '+(yDish+8)+' Z" fill="'+(o.liquidCol||"#4a90c2")+'" opacity=".8"/>'
   +'<rect x="'+(cx-7)+'" y="'+yTop+'" width="14" height="'+(yDish+26-yTop)+'" rx="6" fill="#c7d6de" opacity=".28" stroke="#d7dee6" stroke-width="1.6"/>';
  if(rise>0)s+='<rect x="'+(cx-4)+'" y="'+n(yDish+8-rise)+'" width="8" height="'+n(rise+16)+'" fill="'+(o.liquidCol||"#4a90c2")+'"/>'
   +'<line x1="'+(cx+12)+'" y1="'+n(yDish+8-rise)+'" x2="'+(cx+44)+'" y2="'+n(yDish+8-rise)+'" stroke="#f0b93e" stroke-width="2"/>'
   +'<line x1="'+(cx+12)+'" y1="'+(yDish+8)+'" x2="'+(cx+44)+'" y2="'+(yDish+8)+'" stroke="#f0b93e" stroke-width="2" stroke-dasharray="4 3"/>';
  s+='<rect x="'+(cx-4)+'" y="'+yTop+'" width="4" height="'+(yDish+20-yTop)+'" fill="#ffffff" opacity=".22"/>'
   +(o.label?K.plate({p:p,x:cx,y:yDish+62,w:210,label:o.label}):"")+'</g>';
  return s;};
K.fallTube=function(o){
  var p=o.p,x=o.x,y=o.y,w=o.w||120,h=o.h||340;
  var s='<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="14" fill="#9fc4d8" opacity=".14" stroke="#c7d6de" stroke-width="2"/>'
   +'<rect x="'+(x+5)+'" y="'+(y+16)+'" width="'+(w-10)+'" height="'+(h-22)+'" fill="'+(o.liquidCol||"#c98a2d")+'" opacity=".55"/>'
   +'<rect x="'+(x+12)+'" y="'+(y+10)+'" width="10" height="'+(h-26)+'" rx="5" fill="#ffffff" opacity=".16"/>';
  [o.gate1Y,o.gate2Y].forEach(function(gy){
    if(gy==null)return;
    s+='<line x1="'+(x-16)+'" y1="'+gy+'" x2="'+(x+w+16)+'" y2="'+gy+'" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>'
     +'<rect x="'+(x-30)+'" y="'+(gy-9)+'" width="14" height="18" rx="3" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>'
     +'<circle cx="'+(x-23)+'" cy="'+gy+'" r="3.4" fill="#e5484d"/>';});
  var by=o.ballY==null?y+26:o.ballY,br=o.ballR||11;
  s+='<circle cx="'+(x+w/2)+'" cy="'+n(by)+'" r="'+br+'" fill="url(#'+p+'-alu)" stroke="#39414a"/>'
   +'<circle cx="'+n(x+w/2-br*0.35)+'" cy="'+n(by-br*0.35)+'" r="'+n(br*0.32)+'" fill="#ffffff" opacity=".65"/>'
   +(o.label?K.plate({p:p,x:x+w/2,y:y+h+20,w:220,label:o.label}):"")+'</g>';
  return s;};
K.manometer=function(o){
  var p=o.p,x=o.x,y=o.y,w=o.w||130,h=o.h||300,diff=Math.max(0,o.diffPx||0);
  var midY=y+h*0.55,leftY=midY+diff/2,rightY=midY-diff/2,lx=x+22,rx=x+w-22;
  var s='<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>'
   +'<path d="M'+lx+' '+(y+18)+' L'+lx+' '+(y+h-34)+' Q'+lx+' '+(y+h-14)+' '+(x+w/2)+' '+(y+h-14)
   +' Q'+rx+' '+(y+h-14)+' '+rx+' '+(y+h-34)+' L'+rx+' '+(y+18)+'" fill="none" stroke="#c7d6de" stroke-width="13" opacity=".3"/>'
   +'<path d="M'+lx+' '+n(leftY)+' L'+lx+' '+(y+h-34)+' Q'+lx+' '+(y+h-14)+' '+(x+w/2)+' '+(y+h-14)
   +' Q'+rx+' '+(y+h-14)+' '+rx+' '+(y+h-34)+' L'+rx+' '+n(rightY)+'" fill="none" stroke="#b8c4ce" stroke-width="9"/>'
   +'<line x1="'+(lx-16)+'" y1="'+n(leftY)+'" x2="'+(rx+16)+'" y2="'+n(leftY)+'" stroke="#f0b93e" stroke-width="1.6" stroke-dasharray="5 4"/>'
   +'<line x1="'+(lx-16)+'" y1="'+n(rightY)+'" x2="'+(rx+16)+'" y2="'+n(rightY)+'" stroke="#f0b93e" stroke-width="1.6" stroke-dasharray="5 4"/>';
  for(var i=0;i<=10;i++){
    var ty=y+30+i*(h-80)/10;
    s+='<line x1="'+(x+w/2-9)+'" y1="'+n(ty)+'" x2="'+(x+w/2+9)+'" y2="'+n(ty)+'" stroke="#5d6672" stroke-width="1.2"/>';}
  s+=(o.label?K.plate({p:p,x:x+w/2,y:y+h+20,w:200,label:o.label}):"")+'</g>';
  return s;};
K.springBal=function(o){
  var p=o.p,x=o.x,y=o.y,w=o.w||86,h=o.h||190;
  return '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>'
  +'<rect x="'+(x+3)+'" y="'+(y+3)+'" width="'+(w-6)+'" height="'+(h/2)+'" rx="9" fill="#ffffff" opacity=".06"/>'
  +'<rect x="'+(x+12)+'" y="'+(y+34)+'" width="'+(w-24)+'" height="40" rx="6" fill="#101a16" stroke="#2e4a3e"/>'
  +'<text x="'+(x+w/2)+'" y="'+(y+62)+'" text-anchor="middle" font-size="20" font-weight="700" fill="#5ee0b8" font-family="ui-monospace,Menlo,Consolas,monospace">'+esc(o.valueText||"0.00")+'</text>'
  +'<text x="'+(x+w/2)+'" y="'+(y+94)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#9aa6b2">'+esc(o.unit||"N")+'</text>'
  +'<circle cx="'+(x+w/2)+'" cy="'+(y+16)+'" r="7" fill="none" stroke="#c7ced6" stroke-width="3"/>'
  +'<path d="M'+(x+w/2)+' '+(y+h)+' q0 16 -12 16 q-11 0 -9 -11" fill="none" stroke="#c7ced6" stroke-width="4" stroke-linecap="round"/>'
  +(o.label?K.plate({p:p,x:x+w/2,y:y+h+44,w:190,label:o.label}):"")+'</g>';};
K.beam=function(o){
  var p=o.p,x1=o.x1,x2=o.x2,y=o.y,sag=o.sagPx||0,mid=(x1+x2)/2;
  var s='<g>';
  [x1+40,x2-40].forEach(function(sx){
    s+='<polygon points="'+sx+','+y+' '+(sx-17)+','+(y+42)+' '+(sx+17)+','+(y+42)+'" fill="url(#'+p+'-alu)" stroke="#0b0e11"/>'
     +'<rect x="'+(sx-30)+'" y="'+(y+42)+'" width="60" height="12" rx="4" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>';});
  s+='<path d="M'+x1+' '+(y-13)+' Q'+mid+' '+(y-13+sag*2)+' '+x2+' '+(y-13)
   +' L'+x2+' '+y+' Q'+mid+' '+(y+sag*2)+' '+x1+' '+y+' Z" fill="'+(o.col||"#8d97a3")+'" stroke="#0b0e11"/>'
   +'<path d="M'+x1+' '+(y-13)+' Q'+mid+' '+(y-13+sag*2)+' '+x2+' '+(y-13)+'" fill="none" stroke="#ffffff" stroke-opacity=".3" stroke-width="3"/>'
   +(o.label?K.plate({p:p,x:mid,y:y-42,w:230,label:o.label}):"")+'</g>';
  return s;};
K.cantilever=function(o){
  var p=o.p,x=o.x,y=o.y,len=o.len||380,sag=o.sagPx||0;
  var s='<g><rect x="'+(x-56)+'" y="'+(y-64)+'" width="62" height="150" rx="8" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>'
   +'<rect x="'+(x-56)+'" y="'+(y-64)+'" width="62" height="70" rx="8" fill="#ffffff" opacity=".06"/>'
   +'<circle cx="'+(x-25)+'" cy="'+(y-38)+'" r="8" fill="url(#'+p+'-alu)" stroke="#0b0e11"/>'
   +'<circle cx="'+(x-25)+'" cy="'+(y+48)+'" r="8" fill="url(#'+p+'-alu)" stroke="#0b0e11"/>'
   +'<path d="M'+x+' '+(y-8)+' Q'+(x+len*0.55)+' '+(y-8+sag*0.55)+' '+(x+len)+' '+(y-8+sag)
   +' L'+(x+len)+' '+(y+8+sag)+' Q'+(x+len*0.55)+' '+(y+8+sag*0.55)+' '+x+' '+(y+8)+' Z" fill="'+(o.col||"#8d97a3")+'" stroke="#0b0e11"/>'
   +'<path d="M'+x+' '+(y-8)+' Q'+(x+len*0.55)+' '+(y-8+sag*0.55)+' '+(x+len)+' '+(y-8+sag)+'" fill="none" stroke="#ffffff" stroke-opacity=".3" stroke-width="3"/>'
   +(o.label?K.plate({p:p,x:x+len/2,y:y-52,w:230,label:o.label}):"")+'</g>';
  return s;};
K.dialGauge=function(o){
  var p=o.p,cx=o.cx,cy=o.cy,r=o.r||58;
  var s='<g><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>'
   +'<circle cx="'+cx+'" cy="'+cy+'" r="'+(r-9)+'" fill="#eef1f3" stroke="#39414a"/>';
  for(var i=0;i<=20;i++){
    var a=(-210+i*12)*Math.PI/180,big=i%5===0;
    s+='<line x1="'+n(cx+Math.cos(a)*(r-14))+'" y1="'+n(cy+Math.sin(a)*(r-14))+'" x2="'+n(cx+Math.cos(a)*(r-(big?24:19)))+'" y2="'+n(cy+Math.sin(a)*(r-(big?24:19)))+'" stroke="#39414a" stroke-width="'+(big?1.8:1)+'"/>';}
  var frac=Math.max(0,Math.min(1,o.frac||0)),na=(-210+240*frac)*Math.PI/180;
  s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+n(cx+Math.cos(na)*(r-18))+'" y2="'+n(cy+Math.sin(na)*(r-18))+'" stroke="#c23b30" stroke-width="2.6" stroke-linecap="round"/>'
   +'<circle cx="'+cx+'" cy="'+cy+'" r="5" fill="#39414a"/>'
   +'<text x="'+cx+'" y="'+(cy+r-20)+'" text-anchor="middle" font-size="13" font-weight="800" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">'+esc(o.valueText||"0.00")+' '+esc(o.unit||"mm")+'</text>'
   +'<rect x="'+(cx-5)+'" y="'+(cy+r)+'" width="10" height="34" fill="url(#'+p+'-alu)" stroke="#0b0e11"/>'
   +(o.label?K.plate({p:p,x:cx,y:cy-r-18,w:190,label:o.label}):"")+'</g>';
  return s;};
K.caliper=function(o){
  var p=o.p,x=o.x,y=o.y;
  return '<g><rect x="'+x+'" y="'+y+'" width="230" height="26" rx="6" fill="url(#'+p+'-alu)" stroke="#0b0e11"/>'
  +'<path d="M'+(x+8)+' '+(y+26)+' L'+(x+8)+' '+(y+64)+' L'+(x+26)+' '+(y+64)+' L'+(x+26)+' '+(y+26)+'" fill="url(#'+p+'-alu)" stroke="#0b0e11"/>'
  +'<rect x="'+(x+86)+'" y="'+(y-8)+'" width="74" height="42" rx="6" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>'
  +'<path d="M'+(x+94)+' '+(y+34)+' L'+(x+94)+' '+(y+64)+' L'+(x+112)+' '+(y+64)+' L'+(x+112)+' '+(y+34)+'" fill="url(#'+p+'-alu)" stroke="#0b0e11"/>'
  +'<text x="'+(x+123)+'" y="'+(y+20)+'" text-anchor="middle" font-size="14" font-weight="700" fill="#5ee0b8" font-family="ui-monospace,Menlo,Consolas,monospace">'+esc(o.valueText||"—")+'</text>'
  +(o.label?K.plate({p:p,x:x+115,y:y+88,w:210,label:o.label}):"")+'</g>';};
K.torsion=function(o){
  var p=o.p,cx=o.cx,yTop=o.yTop,yDisc=o.yDisc,r=o.rDisc||105,rings=o.rings||0,ang=o.angle||0;
  var s='<g><rect x="'+(cx-150)+'" y="'+(yTop-26)+'" width="300" height="24" rx="7" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>'
   +'<circle cx="'+cx+'" cy="'+(yTop-14)+'" r="9" fill="url(#'+p+'-alu)" stroke="#0b0e11"/>'
   +'<line x1="'+cx+'" y1="'+yTop+'" x2="'+cx+'" y2="'+yDisc+'" stroke="#c7ced6" stroke-width="3"/>'
   +'<g transform="rotate('+n(ang)+' '+cx+' '+yDisc+')">';
  for(var i=0;i<rings;i++)
    s+='<ellipse cx="'+cx+'" cy="'+(yDisc-16-i*13)+'" rx="'+(r-16)+'" ry="15" fill="none" stroke="#c98a2d" stroke-width="9"/>';
  s+='<ellipse cx="'+cx+'" cy="'+yDisc+'" rx="'+r+'" ry="21" fill="url(#'+p+'-alu)" stroke="#0b0e11"/>'
   +'<ellipse cx="'+cx+'" cy="'+(yDisc-6)+'" rx="'+(r-14)+'" ry="15" fill="#39414a" opacity=".55"/>'
   +'<circle cx="'+(cx+r-24)+'" cy="'+yDisc+'" r="7" fill="#e5484d"/>'
   +'<circle cx="'+cx+'" cy="'+yDisc+'" r="8" fill="#39414a"/></g>'
   +(o.label?K.plate({p:p,x:cx,y:yDisc+52,w:230,label:o.label}):"")+'</g>';
  return s;};
K.stopBox=function(o){
  var p=o.p,x=o.x,y=o.y,w=o.w||190,h=o.h||104;
  return '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>'
  +'<rect x="'+(x+w/2-16)+'" y="'+(y-16)+'" width="32" height="18" rx="5" fill="url(#'+p+'-alu)" stroke="#0b0e11"/>'
  +'<rect x="'+(x+18)+'" y="'+(y+24)+'" width="'+(w-36)+'" height="46" rx="7" fill="#101a16" stroke="#2e4a3e"/>'
  +'<text x="'+(x+w/2)+'" y="'+(y+58)+'" text-anchor="middle" font-size="26" font-weight="700" fill="#5ee0b8" font-family="ui-monospace,Menlo,Consolas,monospace">'+esc(o.valueText||"0.0")+'</text>'
  +'<text x="'+(x+w/2)+'" y="'+(y+h-12)+'" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9aa6b2">'+esc(o.unit||"s")+'</text>'
  +(o.label?K.plate({p:p,x:x+w/2,y:y+h+18,w:200,label:o.label}):"")+'</g>';};
})();
