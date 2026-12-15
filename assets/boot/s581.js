
"use strict";
/* =====================================================================
   ORB_WAVE_KIT - realistic waves apparatus kit (Waves specialty,
   2026-12-12). One parameterised SVG component library shared by
   Exp 25, 63, 64, 89 and 90, mirroring ORB_MAG_KIT and
   ORB_NUC_KIT: every component takes ONE options object and
   returns an SVG string; static gradients only (no SVG filters),
   ONE key light from the upper left (glints north-west, shadows
   south-east), brushed aluminium, anodised black metal, brass,
   copper, wood, glass and water. Bench modules call the kit,
   never copy it. Sample selection is never drawn in a scene.
   Each component documents the rectangle it occupies and where
   its hand control sits, so drag/tap zones line up with the
   drawing. Values live on the instruments themselves: meter
   faces, engraved plates and ruler scales.
   Components:
     defs(p)                 gradient defs, prefix p
     room(p)                 720x500 dark lab room + bench top
     plate(o)                engraved label plate {p,x,y,w,text}
     cable(o)                sagging cable {x1,y1,x2,y2,sag}
     psu(o)                  supply/generator {p,x,y,w,h,on,label}
                             rocker centre x+w-38, y+h-36
     knob(o)                 rotary knob {p,cx,cy,r,angle,label,labelW}
     pads(o)                 step pads {p,minus:{x,y,w,h},plus:{...}}
     counter(o)              digital readout {p,x,y,w,h,value,label,sub}
     meterAnalog(o)          analogue meter {p,x,y,w,h,value,max,
                             label,sub} needle pivot x+w/2, y+h-34
     capturePad(o)           labelled scene pad {p,x,y,w,h,label,on}
     fork(o)                 tuning fork {p,x,y,h,label,vib}
                             tines up from y, handle foot y+h,
                             tap centre x, y+h/2
     stand(o)                retort stand {p,x,y,h} rod at x,
                             base on y+h
     tank(o)                 water reservoir {p,x,y,w,h,waterY}
     glassTubeV(o)           vertical glass tube {p,x,y,w,h,waterY}
     rulerV(o)               vertical ruler {p,x,y,pxCm,cmMax}
                             zero at y, numbers every 10 cm
     rulerH(o)               horizontal ruler {p,x,y,px,from,to,
                             step,numEvery,unit} value v at
                             x+(v-from)*px
     tapValve(o)             brass drain tap {p,x,y,open}
                             handle centre x, y
     thermometer(o)          thermometer {p,x,y,h,tempC,label}
     board(o)                wooden sounding board {p,x,y,w,h}
     bridge(o)               sonometer bridge {p,x,y,selected}
                             apex at (x,y), foot y+34
     pulley(o)               bench pulley {p,cx,cy,r}
     massStack(o)            hanging masses {p,x,yTop,label}
                             stack centre x, top hook yTop
     rider(o)                paper rider {x,y,off}
     speaker(o)              loudspeaker {p,x,y,w,h,on,label}
     kundtTube(o)            Kundt glass tube {p,x,y,w,h,pistonX,
                             heaps:[px...],dust,resp} piston face
                             at pistonX, drag handle pistonX+16
     cursor(o)               measuring cursor {p,x,yTop,yBot,col,
                             label,selected} hairline at x,
                             flag above yTop
     rodBar(o)               clamped metal rod {p,x,y,w,label,
                             ringing} centre clamp x+w/2
     dustTray(o)             lycopodium tray {p,x,y,w,label,used}
     horn(o)                 microwave horn {p,x,y,w,h,dir,on,
                             label} mouth toward dir (+1 right)
     barrier(o)              double-slit barrier {p,x,y,w,h,
                             slitSepPx,label}
     track(o)                receiver track {p,x,y,w,label}
     vibrator(o)             electric vibrator {p,x,y,w,h,on,
                             label,phase} reed tip x+w, y+14
     stringWave(o)           standing wave {x0,x1,y,n,amp,phase,
                             locked,col} loops between x0 and x1
   ===================================================================== */
window.ORB_WAVE_KIT=(function(){
  function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
  function n(v){return Math.round(v*10)/10;}
  function defs(p){
    return '<defs>'
    +'<linearGradient id="'+p+'-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232a31"/><stop offset="1" stop-color="#161b20"/></linearGradient>'
    +'<radialGradient id="'+p+'-pool" cx="0.5" cy="0.45" r="0.65"><stop offset="0" stop-color="#ffffff" stop-opacity="0.10"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>'
    +'<linearGradient id="'+p+'-bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b333b"/><stop offset="1" stop-color="#1b2127"/></linearGradient>'
    +'<linearGradient id="'+p+'-alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c7ced6"/><stop offset="0.45" stop-color="#8d97a3"/><stop offset="0.55" stop-color="#aab3bd"/><stop offset="1" stop-color="#6e7883"/></linearGradient>'
    +'<linearGradient id="'+p+'-anod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a434d"/><stop offset="0.5" stop-color="#232a31"/><stop offset="1" stop-color="#14191e"/></linearGradient>'
    +'<linearGradient id="'+p+'-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#79828a"/><stop offset="0.35" stop-color="#dde2e6"/><stop offset="0.6" stop-color="#9aa2a8"/><stop offset="1" stop-color="#646c74"/></linearGradient>'
    +'<linearGradient id="'+p+'-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c97a"/><stop offset="0.5" stop-color="#b8933f"/><stop offset="1" stop-color="#85682a"/></linearGradient>'
    +'<linearGradient id="'+p+'-copper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a06a"/><stop offset="0.5" stop-color="#b06a35"/><stop offset="1" stop-color="#7e4a22"/></linearGradient>'
    +'<linearGradient id="'+p+'-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a06a"/><stop offset="0.5" stop-color="#a87f4c"/><stop offset="1" stop-color="#7d5a30"/></linearGradient>'
    +'<linearGradient id="'+p+'-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe3f2" stop-opacity="0.50"/><stop offset="0.4" stop-color="#7fb6cc" stop-opacity="0.16"/><stop offset="1" stop-color="#4d7d94" stop-opacity="0.32"/></linearGradient>'
    +'<linearGradient id="'+p+'-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7db8dd" stop-opacity="0.85"/><stop offset="1" stop-color="#3d7cae" stop-opacity="0.9"/></linearGradient>'
    +'<radialGradient id="'+p+'-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffe9a8" stop-opacity="0.9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>'
    +'<linearGradient id="'+p+'-screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2b22"/><stop offset="1" stop-color="#071a14"/></linearGradient>'
    +'</defs>';
  }
 /* Arena room art (2026-12-15): light cone from above, bench front shading, contact shadow band, vignette. Geometry unchanged. */
  function room(p){
    var holes="";
    for(var x=40;x<720;x+=40)for(var y=36;y<272;y+=40)
      holes+='<circle cx="'+x+'" cy="'+y+'" r="2.2" fill="#0e1216" opacity="0.55"/>';
    var seams="";
    for(var sx=180;sx<720;sx+=180)seams+='<line x1="'+sx+'" y1="0" x2="'+sx+'" y2="392" stroke="#10151a" stroke-width="2" opacity="0.5"/>';
    return defs(p)
    +'<rect x="0" y="0" width="720" height="500" fill="url(#'+p+'-wall)"/>'
    +seams+holes
    +'<rect x="0" y="0" width="720" height="5" fill="#5ef2c0" opacity="0.16"/>'
    +'<ellipse cx="360" cy="200" rx="350" ry="190" fill="url(#'+p+'-pool)"/>'
    +'<rect x="0" y="392" width="720" height="108" fill="url(#'+p+'-bench)"/>'
    +'<rect x="0" y="392" width="720" height="3" fill="#6b7682" opacity="0.8"/>'
    +'<rect x="0" y="395" width="720" height="10" fill="#ffffff" opacity="0.045"/>'
    +'<rect x="0" y="462" width="720" height="38" fill="#12171c"/>'
    +'<rect x="0" y="462" width="720" height="2" fill="#0a0d10"/>'
    +'<defs><radialGradient id="'+p+'-vig" cx=".5" cy=".42" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient><linearGradient id="'+p+'-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8" stop-opacity=".13"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient><linearGradient id="'+p+'-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient></defs>'+'<polygon points="190,0 530,0 660,392 60,392" fill="url(#'+p+'-cone)"/>'+'<rect x="0" y="0" width="720" height="6" fill="#5ef2c0" opacity=".14"/>'+'<rect x="0" y="392" width="720" height="108" fill="url(#'+p+'-front)"/>'+'<ellipse cx="360" cy="408" rx="330" ry="13" fill="#000" opacity=".30"/>'+'<rect x="0" y="395" width="720" height="2" fill="#d7e6f2" opacity=".28"/>'+'<rect width="720" height="500" fill="url(#'+p+'-vig)"/>';
  }
  function plate(o){
    return '<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="20" rx="4" fill="url(#'+o.p+'-anod)" stroke="#0e1114"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+14)+'" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d7dee6">'+esc(o.text)+'</text></g>';
  }
  function cable(o){
    var mx=(o.x1+o.x2)/2,my=Math.max(o.y1,o.y2)+(o.sag||24);
    return '<path d="M'+o.x1+' '+o.y1+' Q'+mx+' '+my+' '+o.x2+' '+o.y2+'" fill="none" stroke="#0c0f12" stroke-width="3.4" stroke-linecap="round"/>'
    +'<path d="M'+o.x1+' '+o.y1+' Q'+mx+' '+my+' '+o.x2+' '+o.y2+'" fill="none" stroke="#3d4650" stroke-width="1.2" stroke-linecap="round"/>';
  }
  function psu(o){
    var rx=o.x+o.w-38,ry=o.y+o.h-36;
    return '<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="8" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="8" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
    +'<rect x="'+(o.x+6)+'" y="'+(o.y+6)+'" width="'+(o.w-12)+'" height="20" rx="4" fill="url(#'+o.p+'-anod)"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+20)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4" letter-spacing="1">'+esc(o.label||"SUPPLY")+'</text>'
    +'<circle cx="'+(o.x+22)+'" cy="'+ry+'" r="7" fill="'+(o.on?"#ffcf5e":"#4a545e")+'" stroke="#10141a"/>'
    +(o.on?'<circle cx="'+(o.x+22)+'" cy="'+ry+'" r="15" fill="url(#'+o.p+'-glow)"/>':"")
    +'<rect x="'+(rx-15)+'" y="'+(ry-19)+'" width="30" height="38" rx="5" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<rect x="'+(rx-10)+'" y="'+(ry+(o.on?-16:2))+'" width="20" height="14" rx="3" fill="'+(o.on?"#2dd4a7":"#59636e")+'"/>'
    +'<text x="'+rx+'" y="'+(ry+32)+'" text-anchor="middle" font-size="9" fill="#39414a" font-weight="700">'+(o.on?"ON":"OFF")+'</text>'
    +screw(o.x+9,o.y+o.h-9)+screw(o.x+o.w-9,o.y+o.h-9)
    +'<g stroke="#39414a" stroke-width="2" opacity="0.55"><line x1="'+(o.x+14)+'" y1="'+(o.y+36)+'" x2="'+(o.x+44)+'" y2="'+(o.y+36)+'"/><line x1="'+(o.x+14)+'" y1="'+(o.y+43)+'" x2="'+(o.x+44)+'" y2="'+(o.y+43)+'"/><line x1="'+(o.x+14)+'" y1="'+(o.y+50)+'" x2="'+(o.x+44)+'" y2="'+(o.y+50)+'"/></g></g>';
  }
  function knob(o){
    var a=(o.angle||0)*Math.PI/180,px=o.cx+Math.sin(a)*(o.r-7),py=o.cy-Math.cos(a)*(o.r-7);
    var s='<g><circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+(o.r+7)+'" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>';
    for(var i=0;i<11;i++){var t=(-135+i*27)*Math.PI/180;
      s+='<line x1="'+n(o.cx+Math.sin(t)*(o.r+3))+'" y1="'+n(o.cy-Math.cos(t)*(o.r+3))+'" x2="'+n(o.cx+Math.sin(t)*(o.r+7))+'" y2="'+n(o.cy-Math.cos(t)*(o.r+7))+'" stroke="#9fb0bd" stroke-width="1.4"/>';}
    s+='<circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+o.r+'" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
    +'<line x1="'+o.cx+'" y1="'+o.cy+'" x2="'+n(px)+'" y2="'+n(py)+'" stroke="#14191e" stroke-width="4" stroke-linecap="round"/>'
    +'<circle cx="'+o.cx+'" cy="'+o.cy+'" r="5" fill="#39414a"/>';
    if(o.label)s+=plate({p:o.p,x:o.cx-(o.labelW||110)/2,y:o.cy+o.r+12,w:o.labelW||110,text:o.label});
    return s+'</g>';
  }
  function pads(o){
    function pad(r,t){return '<g><rect x="'+r.x+'" y="'+r.y+'" width="'+r.w+'" height="'+r.h+'" rx="8" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
      +'<text x="'+(r.x+r.w/2)+'" y="'+(r.y+r.h/2+7)+'" text-anchor="middle" font-size="20" font-weight="800" fill="#d7dee6">'+t+'</text></g>';}
    return pad(o.minus,"−")+pad(o.plus,"+");
  }
  function screw(cx,cy){
    return '<circle cx="'+cx+'" cy="'+cy+'" r="3.2" fill="#59636e" stroke="#0b0e11" stroke-width="0.8"/>'
    +'<line x1="'+(cx-2)+'" y1="'+cy+'" x2="'+(cx+2)+'" y2="'+cy+'" stroke="#14191e" stroke-width="1.1"/>';
  }
  function counter(o){
    return '<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="9" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="9" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<rect x="'+(o.x+2)+'" y="'+(o.y+2)+'" width="'+(o.w-4)+'" height="3" rx="1.5" fill="#ffffff" opacity="0.10"/>'
    +screw(o.x+9,o.y+9)+screw(o.x+o.w-9,o.y+9)+screw(o.x+9,o.y+o.h-9)+screw(o.x+o.w-9,o.y+o.h-9)
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+17)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#9fb0bd" letter-spacing="1">'+esc(o.label||"READOUT")+'</text>'
    +'<rect x="'+(o.x+10)+'" y="'+(o.y+23)+'" width="'+(o.w-20)+'" height="'+(o.h-46)+'" rx="5" fill="url(#'+o.p+'-screen)" stroke="#0b0e11"/>'
    +'<path d="M'+(o.x+16)+' '+(o.y+o.h-23)+' L'+(o.x+o.w*0.42)+' '+(o.y+23)+' L'+(o.x+o.w*0.60)+' '+(o.y+23)+' L'+(o.x+34)+' '+(o.y+o.h-23)+' Z" fill="#ffffff" opacity="0.055"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h-30)+'" text-anchor="middle" font-size="27" font-weight="800" fill="#5ef2c0"'+(/[\u0600-\u06FF]/.test(String(o.value))?'':' font-family="ui-monospace,Menlo,Consolas,monospace"')+'>'+esc(o.value)+'</text>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h-8)+'" text-anchor="middle" font-size="10.5" fill="#c9d4de">'+esc(o.sub||o.unit||"")+'</text></g>';
  }
  function meterAnalog(o){
    var cx=o.x+o.w/2,cy=o.y+o.h-34,R=Math.min(o.w/2-16,o.h-58);
    var frac=Math.max(0,Math.min(1,o.value/o.max));
    var a=(-160+140*frac)*Math.PI/180;
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="9" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="9" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
    +'<rect x="'+(o.x+8)+'" y="'+(o.y+8)+'" width="'+(o.w-16)+'" height="'+(o.h-16)+'" rx="7" fill="#eef1f3" stroke="#39414a"/>';
    for(var i=0;i<=10;i++){var t=(-160+i*14)*Math.PI/180,big=i%5===0;
      s+='<line x1="'+n(cx+Math.cos(t)*(R-(big?11:7)))+'" y1="'+n(cy+Math.sin(t)*(R-(big?11:7)))+'" x2="'+n(cx+Math.cos(t)*R)+'" y2="'+n(cy+Math.sin(t)*R)+'" stroke="#39414a" stroke-width="'+(big?1.8:1)+'"/>';
      if(big)s+='<text x="'+n(cx+Math.cos(t)*(R-20))+'" y="'+n(cy+Math.sin(t)*(R-20)+3.5)+'" text-anchor="middle" font-size="9.5" font-weight="700" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">'+Math.round(o.max*i/10)+'</text>';}
    s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+n(cx+Math.cos(a)*(R-4))+'" y2="'+n(cy+Math.sin(a)*(R-4))+'" stroke="#c0392b" stroke-width="2.6" stroke-linecap="round"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="6" fill="#39414a" stroke="#10141a"/>'
    +'<text x="'+cx+'" y="'+(o.y+22)+'" text-anchor="middle" font-size="10.5" font-weight="800" fill="#39414a" letter-spacing="1">'+esc(o.label||"METER")+'</text>'
    +'<text x="'+cx+'" y="'+(o.y+o.h-10)+'" text-anchor="middle" font-size="10.5" font-weight="700" fill="#39414a">'+esc(o.sub||"")+'</text></g>';
    return s;
  }
  function capturePad(o){
    return '<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="8" fill="'+(o.on?"#14532d":"url(#"+o.p+"-anod)")+'" stroke="'+(o.on?"#2dd4a7":"#0b0e11")+'" stroke-width="1.4"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h/2+4.5)+'" text-anchor="middle" font-size="12" font-weight="800" fill="'+(o.on?"#a7f3d0":"#d7dee6")+'">'+esc(o.label)+'</text></g>';
  }
  function fork(o){
    var vib=o.vib||0,tineH=o.h*0.62;
    var s='<g>';
    if(o.vib)s+='<path d="M'+n(o.x-24)+' '+n(o.y+8)+' A 26 26 0 0 0 '+n(o.x-24)+' '+n(o.y+tineH-8)+'" fill="none" stroke="#f0b93e" stroke-width="2" opacity="0.75"/>'
      +'<path d="M'+n(o.x+24)+' '+n(o.y+8)+' A 26 26 0 0 1 '+n(o.x+24)+' '+n(o.y+tineH-8)+'" fill="none" stroke="#f0b93e" stroke-width="2" opacity="0.75"/>';
    s+='<rect x="'+n(o.x-13+vib)+'" y="'+o.y+'" width="9" height="'+n(tineH)+'" rx="4" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>'
    +'<rect x="'+n(o.x+4-vib)+'" y="'+o.y+'" width="9" height="'+n(tineH)+'" rx="4" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>'
    +'<path d="M'+n(o.x-13)+' '+n(o.y+tineH-6)+' L'+n(o.x+13)+' '+n(o.y+tineH-6)+' L'+n(o.x+5)+' '+n(o.y+tineH+10)+' L'+n(o.x-5)+' '+n(o.y+tineH+10)+' Z" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>'
    +'<rect x="'+n(o.x-4)+'" y="'+n(o.y+tineH+10)+'" width="8" height="'+n(o.h-tineH-10)+'" rx="3" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>';
    if(o.label)s+=plate({p:o.p,x:o.x-46,y:o.y+o.h+6,w:92,text:o.label});
    return s+'</g>';
  }
  function stand(o){
    return '<g><rect x="'+(o.x-52)+'" y="'+(o.y+o.h-8)+'" width="104" height="10" rx="3" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<rect x="'+(o.x-4)+'" y="'+o.y+'" width="8" height="'+(o.h-6)+'" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>'
    +'<circle cx="'+o.x+'" cy="'+o.y+'" r="6" fill="url(#'+o.p+'-steel)" stroke="#10141a"/></g>';
  }
  function tank(o){
    var s='<g><path d="M'+o.x+' '+o.y+' L'+o.x+' '+(o.y+o.h-10)+' Q'+o.x+' '+(o.y+o.h)+' '+(o.x+10)+' '+(o.y+o.h)+' L'+(o.x+o.w-10)+' '+(o.y+o.h)+' Q'+(o.x+o.w)+' '+(o.y+o.h)+' '+(o.x+o.w)+' '+(o.y+o.h-10)+' L'+(o.x+o.w)+' '+o.y+'" fill="url(#'+o.p+'-glass)" stroke="#9fd4e8" stroke-width="1.6"/>';
    if(o.waterY!=null&&o.waterY<o.y+o.h)
      s+='<path d="M'+(o.x+3)+' '+n(o.waterY)+' L'+(o.x+3)+' '+(o.y+o.h-9)+' Q'+(o.x+3)+' '+(o.y+o.h-3)+' '+(o.x+10)+' '+(o.y+o.h-3)+' L'+(o.x+o.w-10)+' '+(o.y+o.h-3)+' Q'+(o.x+o.w-3)+' '+(o.y+o.h-3)+' '+(o.x+o.w-3)+' '+(o.y+o.h-9)+' L'+(o.x+o.w-3)+' '+n(o.waterY)+' Z" fill="url(#'+o.p+'-water)"/>'
      +'<rect x="'+(o.x+3)+'" y="'+n(o.waterY)+'" width="'+(o.w-6)+'" height="2.4" fill="#dff3ff" opacity="0.8"/>';
    s+='<rect x="'+(o.x+7)+'" y="'+(o.y+8)+'" width="7" height="'+(o.h-22)+'" rx="3.5" fill="#ffffff" opacity="0.20"/></g>';
    return s;
  }
  function glassTubeV(o){
    var s='<g>';
    if(o.waterY!=null&&o.waterY<o.y+o.h)
      s+='<rect x="'+(o.x+2)+'" y="'+n(o.waterY)+'" width="'+(o.w-4)+'" height="'+n(o.y+o.h-o.waterY-2)+'" fill="url(#'+o.p+'-water)"/>'
      +'<rect x="'+(o.x+2)+'" y="'+n(o.waterY)+'" width="'+(o.w-4)+'" height="2.4" fill="#dff3ff" opacity="0.9"/>';
    s+='<path d="M'+o.x+' '+o.y+' L'+o.x+' '+(o.y+o.h-8)+' Q'+o.x+' '+(o.y+o.h)+' '+(o.x+8)+' '+(o.y+o.h)+' L'+(o.x+o.w-8)+' '+(o.y+o.h)+' Q'+(o.x+o.w)+' '+(o.y+o.h)+' '+(o.x+o.w)+' '+(o.y+o.h-8)+' L'+(o.x+o.w)+' '+o.y+'" fill="url(#'+o.p+'-glass)" stroke="#cfeaf6" stroke-width="1.8"/>'
    +'<rect x="'+(o.x+4)+'" y="'+(o.y+6)+'" width="5" height="'+(o.h-16)+'" rx="2.5" fill="#ffffff" opacity="0.28"/></g>';
    return s;
  }
  function rulerV(o){
    var s='<g><rect x="'+(o.x-16)+'" y="'+(o.y-8)+'" width="32" height="'+n(o.cmMax*o.pxCm+16)+'" rx="3" fill="#e8e2d2" stroke="#8a7f63"/>';
    for(var cm=0;cm<=o.cmMax;cm+=2){
      var y=o.y+cm*o.pxCm,big=cm%10===0;
      s+='<line x1="'+(o.x+(big?2:7))+'" y1="'+n(y)+'" x2="'+(o.x+15)+'" y2="'+n(y)+'" stroke="#4a4232" stroke-width="'+(big?1.4:0.8)+'"/>';
      if(big)s+='<text x="'+(o.x-3)+'" y="'+n(y+3.5)+'" text-anchor="end" font-size="9.5" font-weight="700" fill="#4a4232" font-family="ui-monospace,Menlo,Consolas,monospace">'+cm+'</text>';
    }
    return s+'</g>';
  }
  function rulerH(o){
    var w=(o.to-o.from)*o.px;
    var s='<g><rect x="'+(o.x-6)+'" y="'+o.y+'" width="'+n(w+12)+'" height="30" rx="3" fill="#e8e2d2" stroke="#8a7f63"/>';
    for(var v=o.from;v<=o.to+1e-9;v+=o.step){
      var x=o.x+(v-o.from)*o.px,big=Math.abs(v/o.numEvery-Math.round(v/o.numEvery))<1e-9;
      s+='<line x1="'+n(x)+'" y1="'+o.y+'" x2="'+n(x)+'" y2="'+(o.y+(big?12:7))+'" stroke="#4a4232" stroke-width="'+(big?1.4:0.8)+'"/>';
      if(big)s+='<text x="'+n(x)+'" y="'+(o.y+25)+'" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4a4232" font-family="ui-monospace,Menlo,Consolas,monospace">'+Math.round(v)+'</text>';
    }
    if(o.unit)s+='<text x="'+n(o.x+w+2)+'" y="'+(o.y-5)+'" text-anchor="end" font-size="9.5" font-weight="700" fill="#d7dee6">'+esc(o.unit)+'</text>';
    return s+'</g>';
  }
  function tapValve(o){
    return '<g><rect x="'+(o.x-7)+'" y="'+(o.y+8)+'" width="14" height="26" rx="3" fill="url(#'+o.p+'-brass)" stroke="#10141a"/>'
    +'<path d="M'+(o.x-7)+' '+(o.y+34)+' L'+(o.x+7)+' '+(o.y+34)+' L'+(o.x+3)+' '+(o.y+46)+' L'+(o.x-3)+' '+(o.y+46)+' Z" fill="url(#'+o.p+'-brass)" stroke="#10141a"/>'
    +'<circle cx="'+o.x+'" cy="'+(o.y+2)+'" r="7" fill="url(#'+o.p+'-brass)" stroke="#10141a"/>'
    +'<g transform="rotate('+(o.open?48:0)+' '+o.x+' '+o.y+')">'
    +'<rect x="'+(o.x-24)+'" y="'+(o.y-4)+'" width="48" height="8" rx="4" fill="#a34a38" stroke="#10141a"/></g>'
    +(o.open?'<path d="M'+o.x+' '+(o.y+48)+' q2 8 0 16" stroke="#7db8dd" stroke-width="3.4" fill="none" stroke-linecap="round"/><ellipse cx="'+o.x+'" cy="'+(o.y+68)+'" rx="10" ry="2.4" fill="#7db8dd" opacity="0.5"/>':"")
    +'</g>';
  }
  function thermometer(o){
    var frac=Math.max(0,Math.min(1,(o.tempC-0)/50));
    var bulbY=o.y+o.h-16,colH=(o.h-44)*frac;
    var s='<g><rect x="'+(o.x-17)+'" y="'+o.y+'" width="34" height="'+o.h+'" rx="10" fill="#eef1f3" stroke="#39414a"/>'
    +'<rect x="'+(o.x-2.4)+'" y="'+n(bulbY-colH)+'" width="4.8" height="'+n(colH)+'" fill="#c0392b"/>'
    +'<circle cx="'+o.x+'" cy="'+bulbY+'" r="7.5" fill="#c0392b" stroke="#7b241c"/>';
    for(var t=0;t<=50;t+=10){
      var y=bulbY-(o.h-44)*t/50;
      s+='<line x1="'+(o.x+3)+'" y1="'+n(y)+'" x2="'+(o.x+9)+'" y2="'+n(y)+'" stroke="#39414a" stroke-width="1"/>'
      +'<text x="'+(o.x-5)+'" y="'+n(y+3)+'" text-anchor="end" font-size="8.5" font-weight="700" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">'+t+'</text>';
    }
    if(o.label)s+=plate({p:o.p,x:o.x-46,y:o.y+o.h+6,w:92,text:o.label});
    return s+'</g>';
  }
  function board(o){
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="6" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="6" fill="url(#'+o.p+'-wood)" stroke="#4a3418" stroke-width="1.4"/>';
    for(var i=1;i<4;i++)
      s+='<path d="M'+(o.x+8)+' '+n(o.y+o.h*i/4)+' Q'+n(o.x+o.w/2)+' '+n(o.y+o.h*i/4+3)+' '+(o.x+o.w-8)+' '+n(o.y+o.h*i/4)+'" fill="none" stroke="#7d5a30" stroke-width="1" opacity="0.55"/>';
    return s+'</g>';
  }
  function bridge(o){
    return '<g><polygon points="'+n(o.x-13)+','+(o.y+34)+' '+n(o.x+13)+','+(o.y+34)+' '+n(o.x)+','+o.y+'" fill="'+(o.selected?"#f0b93e":"url(#"+o.p+"-alu)")+'" stroke="#10141a" stroke-width="1.4"/>'
    +'<rect x="'+n(o.x-3)+'" y="'+(o.y-9)+'" width="6" height="11" rx="2" fill="'+(o.selected?"#f0b93e":"#59636e")+'" stroke="#10141a"/></g>';
  }
  function pulley(o){
    var s='<g><circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+o.r+'" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+n(o.r-5)+'" fill="none" stroke="#59636e" stroke-width="2.4"/>';
    for(var i=0;i<4;i++){var a=i*Math.PI/2+0.5;
      s+='<line x1="'+o.cx+'" y1="'+o.cy+'" x2="'+n(o.cx+Math.cos(a)*(o.r-6))+'" y2="'+n(o.cy+Math.sin(a)*(o.r-6))+'" stroke="#9fb0bd" stroke-width="2.4"/>';}
    return s+'<circle cx="'+o.cx+'" cy="'+o.cy+'" r="4.5" fill="#d7dee6" stroke="#10141a"/></g>';
  }
  function massStack(o){
    var s='<g><line x1="'+o.x+'" y1="'+o.yTop+'" x2="'+o.x+'" y2="'+(o.yTop+14)+'" stroke="#9fb0bd" stroke-width="2"/>'
    +'<path d="M'+(o.x-8)+' '+(o.yTop+14)+' A 8 8 0 0 1 '+(o.x+8)+' '+(o.yTop+14)+'" fill="none" stroke="#9fb0bd" stroke-width="2.4"/>';
    var discs=o.discs||3;
    for(var i=0;i<discs;i++){
      var y=o.yTop+16+i*17;
      s+='<rect x="'+(o.x-27)+'" y="'+y+'" width="54" height="15" rx="4" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>'
      +'<rect x="'+(o.x-27)+'" y="'+y+'" width="54" height="4" rx="2" fill="#ffffff" opacity="0.28"/>';
    }
    if(o.label)s+='<text x="'+o.x+'" y="'+(o.yTop+16+discs*17+16)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#e8eef4" stroke="#14181d" stroke-width="3" paint-order="stroke">'+esc(o.label)+'</text>';
    return s+'</g>';
  }
  function rider(o){
    if(o.off)return '<g transform="translate('+o.x+' '+o.y+') rotate(38)"><path d="M-7 5 L0 -7 L7 5 Z" fill="#f4c542" stroke="#10141a"/></g>';
    return '<g transform="translate('+o.x+' '+o.y+')"><path d="M-7 3 L0 -9 L7 3 Z" fill="#f4c542" stroke="#10141a"/></g>';
  }
  function speaker(o){
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="8" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="8" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<circle cx="'+(o.x+o.w/2)+'" cy="'+(o.y+o.h/2-6)+'" r="'+n(Math.min(o.w,o.h)/2-14)+'" fill="#14191e" stroke="#59636e" stroke-width="2"/>'
    +'<circle cx="'+(o.x+o.w/2)+'" cy="'+(o.y+o.h/2-6)+'" r="'+n(Math.min(o.w,o.h)/4-6)+'" fill="url(#'+o.p+'-alu)" stroke="#10141a"/>';
    if(o.on)for(var i=1;i<=3;i++)
      s+='<path d="M'+n(o.x+o.w+6+i*9)+' '+n(o.y+o.h/2-16-i*5)+' A '+(18+i*8)+' '+(18+i*8)+' 0 0 1 '+n(o.x+o.w+6+i*9)+' '+n(o.y+o.h/2+4+i*5)+'" fill="none" stroke="#5ef2c0" stroke-width="2.2" opacity="'+(0.85-i*0.22)+'"/>';
    if(o.label)s+=plate({p:o.p,x:o.x+o.w/2-52,y:o.y+o.h+6,w:104,text:o.label});
    return s+'</g>';
  }
  function kundtTube(o){
    var cy=o.y+o.h/2;
    var s='<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="'+n(o.h/2)+'" fill="url(#'+o.p+'-glass)" stroke="#cfeaf6" stroke-width="1.8"/>';
    if(o.dust){
      s+='<rect x="'+(o.x+6)+'" y="'+(o.y+o.h-13)+'" width="'+n(o.pistonX-o.x-8)+'" height="7" rx="3" fill="#e8e2d2" opacity="'+(0.25+0.4*(o.resp||0))+'"/>';
      (o.heaps||[]).forEach(function(hx){
        var hh=6+20*(o.resp||0);
        s+='<path d="M'+n(hx-9)+' '+(o.y+o.h-6)+' Q'+n(hx)+' '+n(o.y+o.h-6-hh)+' '+n(hx+9)+' '+(o.y+o.h-6)+' Z" fill="#f2ecd8" stroke="#b8ab84" stroke-width="0.8"/>';
      });
    }
    s+='<rect x="'+n(o.pistonX)+'" y="'+(o.y+3)+'" width="12" height="'+(o.h-6)+'" rx="3" fill="url(#'+o.p+'-copper)" stroke="#10141a"/>'
    +'<line x1="'+n(o.pistonX+12)+'" y1="'+cy+'" x2="'+n(o.pistonX+44)+'" y2="'+cy+'" stroke="#9fb0bd" stroke-width="4"/>'
    +'<rect x="'+n(o.pistonX+40)+'" y="'+(cy-17)+'" width="13" height="34" rx="5" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<rect x="'+(o.x+10)+'" y="'+(o.y+6)+'" width="'+n(o.w-30)+'" height="6" rx="3" fill="#ffffff" opacity="0.22"/></g>';
    return s;
  }
  function cursor(o){
    var col=o.col||"#f0b93e";
    var s='<g><line x1="'+n(o.x)+'" y1="'+o.yTop+'" x2="'+n(o.x)+'" y2="'+o.yBot+'" stroke="'+col+'" stroke-width="'+(o.selected?2.8:2)+'"/>'
    +'<polygon points="'+n(o.x)+','+(o.yTop-9)+' '+n(o.x-6)+','+(o.yTop+2)+' '+n(o.x+6)+','+(o.yTop+2)+'" fill="'+col+'" stroke="#0e1114" stroke-width="0.7"/>'
    +'<rect x="'+n(o.x-12)+'" y="'+(o.yBot-2)+'" width="24" height="11" rx="3" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>';
    if(o.label)s+='<text x="'+n(o.x)+'" y="'+(o.yTop-14)+'" text-anchor="middle" font-size="11" font-weight="800" fill="'+col+'" stroke="#14181d" stroke-width="3" paint-order="stroke">'+esc(o.label)+'</text>';
    return s+'</g>';
  }
  function rodBar(o){
    var s='<g>';
    if(o.ringing){
      s+='<path d="M'+(o.x-8)+' '+(o.y-6)+' A 14 14 0 0 0 '+(o.x-8)+' '+(o.y+16)+'" fill="none" stroke="#5ef2c0" stroke-width="2" opacity="0.8"/>'
      +'<path d="M'+(o.x+o.w+8)+' '+(o.y-6)+' A 14 14 0 0 1 '+(o.x+o.w+8)+' '+(o.y+16)+'" fill="none" stroke="#5ef2c0" stroke-width="2" opacity="0.8"/>';
    }
    s+='<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="13" rx="6" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="4" rx="2" fill="#ffffff" opacity="0.35"/>'
    +'<rect x="'+n(o.x+o.w/2-11)+'" y="'+(o.y-9)+'" width="22" height="31" rx="4" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<line x1="'+n(o.x+o.w/2)+'" y1="'+(o.y+22)+'" x2="'+n(o.x+o.w/2)+'" y2="'+(o.y+52)+'" stroke="#59636e" stroke-width="5"/>';
    if(o.label)s+=plate({p:o.p,x:o.x+o.w/2-78,y:o.y+56,w:156,text:o.label});
    return s+'</g>';
  }
  function dustTray(o){
    return '<g><path d="M'+o.x+' '+o.y+' L'+(o.x+o.w)+' '+o.y+' L'+(o.x+o.w-12)+' '+(o.y+26)+' L'+(o.x+12)+' '+(o.y+26)+' Z" fill="url(#'+o.p+'-alu)" stroke="#10141a"/>'
    +'<ellipse cx="'+(o.x+o.w/2)+'" cy="'+o.y+'" rx="'+(o.w/2-8)+'" ry="6" fill="'+(o.used?"#8a7f63":"#f2ecd8")+'" stroke="#b8ab84"/>'
    +(o.label?plate({p:o.p,x:o.x+o.w/2-58,y:o.y+32,w:116,text:o.label}):"")+'</g>';
  }
  function horn(o){
    var cy=o.y+o.h/2,dir=o.dir||1;
    var x0=dir>0?o.x:o.x+o.w,x1=dir>0?o.x+o.w:o.x;
    var s='<g><rect x="'+n(Math.min(x0,x1))+'" y="'+n(cy-13)+'" width="34" height="26" rx="4" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" transform="translate('+(dir>0?0:-34)+' 0)"/>'
    +'<path d="M'+n(x0+dir*30)+' '+n(cy-11)+' L'+n(x1)+' '+n(cy-o.h/2)+' L'+n(x1)+' '+n(cy+o.h/2)+' L'+n(x0+dir*30)+' '+n(cy+11)+' Z" fill="url(#'+o.p+'-copper)" stroke="#10141a" stroke-width="1.4"/>'
    +'<ellipse cx="'+n(x1)+'" cy="'+cy+'" rx="5" ry="'+n(o.h/2)+'" fill="#5e3a1a" stroke="#10141a"/>';
    if(o.on)for(var i=1;i<=3;i++)
      s+='<path d="M'+n(x1+dir*(8+i*11))+' '+n(cy-14-i*7)+' A '+(20+i*9)+' '+(20+i*9)+' 0 0  '+(dir>0?1:0)+' '+n(x1+dir*(8+i*11))+' '+n(cy+14+i*7)+'" fill="none" stroke="#5ef2c0" stroke-width="2.2" opacity="'+(0.85-i*0.22)+'"/>';
    if(o.label)s+=plate({p:o.p,x:o.x+o.w/2-56,y:o.y+o.h+8,w:112,text:o.label});
    return s+'</g>';
  }
  function barrier(o){
    var cy=o.y+o.h/2,sep=o.slitSepPx||60;
    return '<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="4" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="4" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
    +'<rect x="'+(o.x+3)+'" y="'+n(cy-sep/2-26)+'" width="'+(o.w-6)+'" height="52" rx="3" fill="#14191e"/>'
    +'<rect x="'+(o.x+3)+'" y="'+n(cy+sep/2-26)+'" width="'+(o.w-6)+'" height="52" rx="3" fill="#14191e"/>'
    +'<rect x="'+(o.x+o.w/2-2)+'" y="'+n(cy-sep/2-26)+'" width="4" height="52" fill="#5ef2c0" opacity="0.55"/>'
    +'<rect x="'+(o.x+o.w/2-2)+'" y="'+n(cy+sep/2-26)+'" width="4" height="52" fill="#5ef2c0" opacity="0.55"/>'
    +(o.label?plate({p:o.p,x:o.x+o.w/2-62,y:o.y+o.h+8,w:124,text:o.label}):"")+'</g>';
  }
  function track(o){
    var s='<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="14" rx="4" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<line x1="'+(o.x+6)+'" y1="'+(o.y+7)+'" x2="'+(o.x+o.w-6)+'" y2="'+(o.y+7)+'" stroke="#59636e" stroke-width="2.4"/>';
    if(o.label)s+=plate({p:o.p,x:o.x+o.w/2-66,y:o.y+20,w:132,text:o.label});
    return s+'</g>';
  }
  function vibrator(o){
    var tipX=o.x+o.w,tipY=o.y+14+(o.phase||0);
    return '<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="8" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="8" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<circle cx="'+(o.x+26)+'" cy="'+(o.y+o.h/2)+'" r="17" fill="none" stroke="url(#'+o.p+'-copper)" stroke-width="6"/>'
    +'<line x1="'+(o.x+44)+'" y1="'+(o.y+14)+'" x2="'+tipX+'" y2="'+n(tipY)+'" stroke="url(#'+o.p+'-steel)" stroke-width="5" stroke-linecap="round"/>'
    +'<circle cx="'+tipX+'" cy="'+n(tipY)+'" r="4.5" fill="#d7dee6" stroke="#10141a"/>'
    +'<circle cx="'+(o.x+o.w-18)+'" cy="'+(o.y+o.h-16)+'" r="6" fill="'+(o.on?"#ffcf5e":"#4a545e")+'" stroke="#10141a"/>'
    +(o.on?'<circle cx="'+(o.x+o.w-18)+'" cy="'+(o.y+o.h-16)+'" r="13" fill="url(#'+o.p+'-glow)"/>':"")
    +(o.label?plate({p:o.p,x:o.x+o.w/2-56,y:o.y+o.h+8,w:112,text:o.label}):"")+'</g>';
  }
  function stringWave(o){
    var amp=o.amp||0,nn=Math.max(1,o.n||1),ph=o.phase||0;
    var s='<line x1="'+o.x0+'" y1="'+o.y+'" x2="'+o.x1+'" y2="'+o.y+'" stroke="#39414a" stroke-width="1" stroke-dasharray="3 4" opacity="0.7"/>';
    function path(scale){
      var pts=[];
      for(var i=0;i<=64;i++){
        var u=i/64,x=o.x0+(o.x1-o.x0)*u;
        var y=o.y-amp*scale*Math.sin(nn*Math.PI*u);
        pts.push(n(x)+","+n(y));
      }
      return '<polyline points="'+pts.join(" ")+'" fill="none" ';
    }
    if(amp>1){
      s+=path(1)+'stroke="'+(o.col||"#5ef2c0")+'" stroke-width="1" stroke-dasharray="4 4" opacity="0.45"/>';
      s+=path(-1)+'stroke="'+(o.col||"#5ef2c0")+'" stroke-width="1" stroke-dasharray="4 4" opacity="0.45"/>';
      s+=path(Math.sin(ph))+'stroke="'+(o.col||"#5ef2c0")+'" stroke-width="'+(o.locked?3:2.2)+'" stroke-linecap="round"/>';
    }else{
      s+='<line x1="'+o.x0+'" y1="'+o.y+'" x2="'+o.x1+'" y2="'+o.y+'" stroke="#9fb0bd" stroke-width="2.2"/>';
    }
    return s;
  }
  return {defs:defs,room:room,plate:plate,cable:cable,psu:psu,knob:knob,
    pads:pads,counter:counter,meterAnalog:meterAnalog,capturePad:capturePad,
    fork:fork,stand:stand,tank:tank,glassTubeV:glassTubeV,rulerV:rulerV,
    rulerH:rulerH,tapValve:tapValve,thermometer:thermometer,board:board,
    bridge:bridge,pulley:pulley,massStack:massStack,rider:rider,
    speaker:speaker,kundtTube:kundtTube,cursor:cursor,rodBar:rodBar,
    dustTray:dustTray,horn:horn,barrier:barrier,track:track,
    vibrator:vibrator,stringWave:stringWave};
})();
