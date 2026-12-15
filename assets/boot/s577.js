
"use strict";
/* =====================================================================
   ORB_NUC_KIT - realistic nuclear apparatus kit (Nuclear specialty,
   2026-12-12). One parameterised SVG component library shared by
   Exp 36, 41, 42, 43, 44, 52 and 59, mirroring ORB_MAG_KIT:
   every component takes ONE options object and returns an SVG
   string; static gradients only (no SVG filters), ONE key light
   from the upper left, brushed aluminium, anodised black metal,
   copper, brass, lead grey and glass glint. Bench modules call
   the kit, never copy it. Sample selection is never drawn in a
   scene. Each component documents the rectangle it occupies and
   where its hand control sits, so drag/tap zones line up with
   the drawing.
   Components:
     defs(p)                 gradient defs, prefix p
     room(p)                 720x500 dark lab room + bench top
     plate(o)                engraved label plate {x,y,w,text}
     cable(o)                sagging cable {x1,y1,x2,y2,sag}
     psu(o)                  HV/counting supply {x,y,w,h,on,label}
                             rocker centre x+w-38, y+h-36
     knob(o)                 rotary knob {cx,cy,r,angle,label,labelW}
     pads(o)                 step pads {minus:{x,y,w,h},plus:{...}}
     counter(o)              digital counter/timer {x,y,w,h,value,unit,label,sub}
     gmTube(o)               Geiger tube on stand {x,y,len,vertical}
                             occupies x..x+len, y-16..y+16 (horizontal)
     sourcePot(o)            lead source pot + shutter {x,y,open,label}
                             shutter lever at x+52,y+6
     absorberRack(o)         absorber foils rack {x,y,items:[{t,mat,on}]}
     foilWheel(o)            absorber wheel {cx,cy,r,angle}
     scintillator(o)         scintillation detector + PMT {x,y,w,h,on}
     vacuumChamber(o)        scattering chamber {cx,cy,r,angle,foil}
                             detector arm handle at angle on rim
     rail(o)                 graduated rail {x,y,len,marks:[{v,label}],pos}
     sampleTray(o)           sample vials tray {x,y,items:[{label,on}]}
     magnet(o)               electromagnet yoke + coils {x,y,w,h,on}
     electronTube(o)         e/m tube bulb {cx,cy,r,beamR,on}
     massSpec(o)             mass spectrometer sector {x,y,w,h,angle}
     warning(o)              radiation trefoil plate {x,y,r}
   ===================================================================== */
window.ORB_NUC_KIT=(function(){
  function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
  function defs(p){
    return '<defs>'
    +'<linearGradient id="'+p+'-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232a31"/><stop offset="1" stop-color="#161b20"/></linearGradient>'
    +'<radialGradient id="'+p+'-pool" cx="0.5" cy="0.45" r="0.65"><stop offset="0" stop-color="#ffffff" stop-opacity="0.10"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>'
    +'<linearGradient id="'+p+'-bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b333b"/><stop offset="1" stop-color="#1b2127"/></linearGradient>'
    +'<linearGradient id="'+p+'-alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c7ced6"/><stop offset="0.45" stop-color="#8d97a3"/><stop offset="0.55" stop-color="#aab3bd"/><stop offset="1" stop-color="#6e7883"/></linearGradient>'
    +'<linearGradient id="'+p+'-anod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a434d"/><stop offset="0.5" stop-color="#232a31"/><stop offset="1" stop-color="#14191e"/></linearGradient>'
    +'<linearGradient id="'+p+'-lead" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c8794"/><stop offset="0.5" stop-color="#525c66"/><stop offset="1" stop-color="#39414a"/></linearGradient>'
    +'<linearGradient id="'+p+'-copper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a06a"/><stop offset="0.5" stop-color="#b06a35"/><stop offset="1" stop-color="#7e4a22"/></linearGradient>'
    +'<linearGradient id="'+p+'-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c97a"/><stop offset="0.5" stop-color="#b8933f"/><stop offset="1" stop-color="#85682a"/></linearGradient>'
    +'<linearGradient id="'+p+'-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe3f2" stop-opacity="0.55"/><stop offset="0.4" stop-color="#7fb6cc" stop-opacity="0.18"/><stop offset="1" stop-color="#4d7d94" stop-opacity="0.35"/></linearGradient>'
    +'<radialGradient id="'+p+'-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffe9a8" stop-opacity="0.9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>'
    +'<linearGradient id="'+p+'-screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2b22"/><stop offset="1" stop-color="#071a14"/></linearGradient>'
    +'</defs>';
  }
 /* Arena room art (2026-12-15): light cone from above, bench front shading, contact shadow band, vignette. Geometry unchanged. */
  function room(p){
    var holes="";
    for(var x=40;x<720;x+=40)for(var y=36;y<272;y+=40)
      holes+='<circle cx="'+x+'" cy="'+y+'" r="2.2" fill="#0e1216" opacity="0.55"/>';
    return defs(p)
    +'<rect x="0" y="0" width="720" height="500" fill="url(#'+p+'-wall)"/>'
    +holes
    +'<ellipse cx="360" cy="200" rx="350" ry="190" fill="url(#'+p+'-pool)"/>'
    +'<rect x="0" y="272" width="720" height="228" fill="url(#'+p+'-bench)"/>'
    +'<rect x="0" y="272" width="720" height="3" fill="#59636e" opacity="0.7"/>'
    +'<defs><radialGradient id="'+p+'-vig" cx=".5" cy=".42" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient><linearGradient id="'+p+'-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8" stop-opacity=".13"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient><linearGradient id="'+p+'-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient></defs>'+'<polygon points="190,0 530,0 660,272 60,272" fill="url(#'+p+'-cone)"/>'+'<rect x="0" y="0" width="720" height="6" fill="#5ef2c0" opacity=".14"/>'+'<rect x="0" y="272" width="720" height="228" fill="url(#'+p+'-front)"/>'+'<ellipse cx="360" cy="288" rx="330" ry="13" fill="#000" opacity=".30"/>'+'<rect x="0" y="275" width="720" height="2" fill="#d7e6f2" opacity=".28"/>'+'<rect width="720" height="500" fill="url(#'+p+'-vig)"/>';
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
    return '<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="8" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
    +'<rect x="'+(o.x+6)+'" y="'+(o.y+6)+'" width="'+(o.w-12)+'" height="20" rx="4" fill="url(#'+o.p+'-anod)"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+20)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4" letter-spacing="1">'+esc(o.label||"HV SUPPLY")+'</text>'
    +'<circle cx="'+(o.x+22)+'" cy="'+ry+'" r="7" fill="'+(o.on?"#ffcf5e":"#4a545e")+'" stroke="#10141a"/>'
    +(o.on?'<circle cx="'+(o.x+22)+'" cy="'+ry+'" r="15" fill="url(#'+o.p+'-glow)"/>':"")
    +'<rect x="'+(rx-15)+'" y="'+(ry-19)+'" width="30" height="38" rx="5" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<rect x="'+(rx-10)+'" y="'+(ry+(o.on?-16:2))+'" width="20" height="14" rx="3" fill="'+(o.on?"#2dd4a7":"#59636e")+'"/>'
    +'<text x="'+rx+'" y="'+(ry+32)+'" text-anchor="middle" font-size="9" fill="#39414a" font-weight="700">'+(o.on?"ON":"OFF")+'</text></g>';
  }
  function knob(o){
    var a=(o.angle||0)*Math.PI/180,px=o.cx+Math.sin(a)*(o.r-7),py=o.cy-Math.cos(a)*(o.r-7);
    var s='<g><circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+(o.r+7)+'" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>';
    for(var i=0;i<11;i++){var t=(-135+i*27)*Math.PI/180;
      s+='<line x1="'+(o.cx+Math.sin(t)*(o.r+3))+'" y1="'+(o.cy-Math.cos(t)*(o.r+3))+'" x2="'+(o.cx+Math.sin(t)*(o.r+7))+'" y2="'+(o.cy-Math.cos(t)*(o.r+7))+'" stroke="#9fb0bd" stroke-width="1.4"/>';}
    s+='<circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+o.r+'" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
    +'<line x1="'+o.cx+'" y1="'+o.cy+'" x2="'+px+'" y2="'+py+'" stroke="#14191e" stroke-width="4" stroke-linecap="round"/>'
    +'<circle cx="'+o.cx+'" cy="'+o.cy+'" r="5" fill="#39414a"/>';
    if(o.label)s+=plate({p:o.p,x:o.cx-(o.labelW||110)/2,y:o.cy+o.r+12,w:o.labelW||110,text:o.label});
    return s+'</g>';
  }
  function pads(o){
    function pad(r,t){return '<g><rect x="'+r.x+'" y="'+r.y+'" width="'+r.w+'" height="'+r.h+'" rx="8" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
      +'<text x="'+(r.x+r.w/2)+'" y="'+(r.y+r.h/2+7)+'" text-anchor="middle" font-size="20" font-weight="800" fill="#d7dee6">'+t+'</text></g>';}
    return pad(o.minus,"−")+pad(o.plus,"+");
  }
  function counter(o){
    return '<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="9" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+17)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#9fb0bd" letter-spacing="1">'+esc(o.label||"COUNTER")+'</text>'
    +'<rect x="'+(o.x+10)+'" y="'+(o.y+23)+'" width="'+(o.w-20)+'" height="'+(o.h-46)+'" rx="5" fill="url(#'+o.p+'-screen)" stroke="#0b0e11"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h-30)+'" text-anchor="middle" font-size="27" font-weight="800" fill="#5ef2c0"'+(/[\u0600-\u06FF]/.test(String(o.value))?'':' font-family="ui-monospace,Menlo,Consolas,monospace"')+'>'+esc(o.value)+'</text>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h-8)+'" text-anchor="middle" font-size="10.5" fill="#c9d4de">'+esc(o.sub||o.unit||"")+'</text></g>';
  }
  function warning(o){
    var s='<g><circle cx="'+o.x+'" cy="'+o.y+'" r="'+o.r+'" fill="#f4c542" stroke="#14191e" stroke-width="1.6"/>';
    for(var i=0;i<3;i++){var a=(-90+i*120)*Math.PI/180;
      var x1=o.x+Math.cos(a)*o.r*0.24,y1=o.y+Math.sin(a)*o.r*0.24;
      var x2=o.x+Math.cos(a-0.52)*o.r*0.82,y2=o.y+Math.sin(a-0.52)*o.r*0.82;
      var x3=o.x+Math.cos(a+0.52)*o.r*0.82,y3=o.y+Math.sin(a+0.52)*o.r*0.82;
      s+='<path d="M'+x1+' '+y1+' L'+x2+' '+y2+' A'+(o.r*0.82)+' '+(o.r*0.82)+' 0 0 1 '+x3+' '+y3+' Z" fill="#14191e"/>';}
    return s+'<circle cx="'+o.x+'" cy="'+o.y+'" r="'+(o.r*0.17)+'" fill="#14191e"/></g>';
  }
  function sourcePot(o){
    /* lead pot 92x76 at x,y; aperture faces right; shutter lever
       handle centred x+52,y+6 (drag/tap zone +-30) */
    var s='<g><rect x="'+o.x+'" y="'+(o.y+14)+'" width="92" height="62" rx="10" fill="url(#'+o.p+'-lead)" stroke="#10141a" stroke-width="1.5"/>'
    +'<rect x="'+(o.x+8)+'" y="'+(o.y+22)+'" width="76" height="10" rx="4" fill="#ffffff" opacity="0.14"/>'
    +'<circle cx="'+(o.x+46)+'" cy="'+(o.y+45)+'" r="17" fill="#20262d" stroke="#0b0e11"/>'
    +warning({x:o.x+46,y:o.y+45,r:14});
    if(o.open){
      s+='<circle cx="'+(o.x+92)+'" cy="'+(o.y+45)+'" r="9" fill="#ffe9a8"/>'
      +'<path d="M'+(o.x+92)+' '+(o.y+45)+' L'+(o.x+150)+' '+(o.y+24)+' L'+(o.x+150)+' '+(o.y+66)+' Z" fill="#ffe9a8" opacity="0.16"/>';
    }else{
      s+='<rect x="'+(o.x+86)+'" y="'+(o.y+28)+'" width="12" height="34" rx="3" fill="url(#'+o.p+'-brass)" stroke="#10141a"/>';
    }
    s+='<line x1="'+(o.x+46)+'" y1="'+(o.y+14)+'" x2="'+(o.x+52)+'" y2="'+(o.y+6)+'" stroke="#9fb0bd" stroke-width="5" stroke-linecap="round"/>'
    +'<circle cx="'+(o.x+52)+'" cy="'+(o.y+6)+'" r="10" fill="'+(o.open?"#2dd4a7":"#f0b93e")+'" stroke="#10141a" stroke-width="1.4"/>'
    +plate({p:o.p,x:o.x-4,y:o.y+82,w:104,text:o.label||""})+'</g>';
    return s;
  }
  function gmTube(o){
    /* horizontal GM tube: body x..x+len at height y, window left */
    var len=o.len||170;
    return '<g><rect x="'+o.x+'" y="'+(o.y-15)+'" width="'+len+'" height="30" rx="15" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
    +'<rect x="'+o.x+'" y="'+(o.y-15)+'" width="16" height="30" rx="8" fill="url(#'+o.p+'-glass)" stroke="#10141a"/>'
    +'<line x1="'+(o.x+20)+'" y1="'+o.y+'" x2="'+(o.x+len-14)+'" y2="'+o.y+'" stroke="#39414a" stroke-width="1.6"/>'
    +'<rect x="'+(o.x+len-26)+'" y="'+(o.y-19)+'" width="26" height="38" rx="6" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<line x1="'+(o.x+len/2)+'" y1="'+(o.y+15)+'" x2="'+(o.x+len/2)+'" y2="'+(o.y+52)+'" stroke="#59636e" stroke-width="6"/>'
    +'<rect x="'+(o.x+len/2-34)+'" y="'+(o.y+52)+'" width="68" height="10" rx="4" fill="url(#'+o.p+'-anod)"/></g>';
  }
  function scintillator(o){
    return '<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="10" fill="url(#'+o.p+'-lead)" stroke="#10141a" stroke-width="1.5"/>'
    +'<circle cx="'+(o.x+o.w/2)+'" cy="'+(o.y+o.h/2)+'" r="'+(Math.min(o.w,o.h)/3)+'" fill="'+(o.on?"#bfe9ff":"#39414a")+'" stroke="#0b0e11"/>'
    +(o.on?'<circle cx="'+(o.x+o.w/2)+'" cy="'+(o.y+o.h/2)+'" r="'+(Math.min(o.w,o.h)/2)+'" fill="url(#'+o.p+'-glow)"/>':"")
    +plate({p:o.p,x:o.x+o.w/2-58,y:o.y+o.h+8,w:116,text:o.label||"NaI(Tl) + PMT"})+'</g>';
  }
  function rail(o){
    var s='<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.len+'" height="16" rx="5" fill="url(#'+o.p+'-alu)" stroke="#10141a"/>';
    (o.marks||[]).forEach(function(m){
      var x=o.x+m.frac*o.len;
      s+='<line x1="'+x+'" y1="'+o.y+'" x2="'+x+'" y2="'+(o.y+9)+'" stroke="#39414a" stroke-width="1.6"/>'
      +'<text x="'+x+'" y="'+(o.y+30)+'" text-anchor="middle" font-size="10" fill="#c9d4de" font-family="ui-monospace,Menlo,Consolas,monospace">'+esc(m.label)+'</text>';
    });
    if(o.pos!=null){var px=o.x+o.pos*o.len;
      s+='<path d="M'+px+' '+(o.y-8)+' l7 -12 l-14 0 Z" fill="#f0b93e" stroke="#10141a"/>';}
    return s+'</g>';
  }
  function absorberRack(o){
    var s='<g><rect x="'+o.x+'" y="'+o.y+'" width="'+(o.items.length*44+16)+'" height="86" rx="9" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>';
    o.items.forEach(function(it,i){
      var x=o.x+12+i*44,col=it.mat==="Pb"?"url(#"+o.p+"-lead)":it.mat==="Al"?"url(#"+o.p+"-alu)":"#e8e2d2";
      s+='<rect x="'+x+'" y="'+(o.y+12)+'" width="34" height="44" rx="4" fill="'+col+'" stroke="'+(it.on?"#2dd4a7":"#10141a")+'" stroke-width="'+(it.on?3:1.2)+'"/>'
      +'<text x="'+(x+17)+'" y="'+(o.y+72)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#d7dee6">'+esc(it.t)+'</text>';
    });
    return s+'</g>';
  }
  function sampleTray(o){
    var s='<g><rect x="'+o.x+'" y="'+o.y+'" width="'+(o.items.length*58+16)+'" height="92" rx="9" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>';
    o.items.forEach(function(it,i){
      var x=o.x+16+i*58;
      s+='<rect x="'+x+'" y="'+(o.y+14)+'" width="30" height="46" rx="7" fill="url(#'+o.p+'-glass)" stroke="'+(it.on?"#2dd4a7":"#10141a")+'" stroke-width="'+(it.on?3:1.2)+'"/>'
      +'<rect x="'+(x+4)+'" y="'+(o.y+34)+'" width="22" height="22" rx="4" fill="'+(it.col||"#c98a4b")+'" opacity="0.85"/>'
      +'<text x="'+(x+15)+'" y="'+(o.y+78)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#d7dee6">'+esc(it.label)+'</text>';
    });
    return s+'</g>';
  }
  function vacuumChamber(o){
    var a=(o.angle||40)*Math.PI/180;
    var dx=o.cx+Math.sin(a)*(o.r-6),dy=o.cy-Math.cos(a)*(o.r-6);
    var s='<g><circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+o.r+'" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="2"/>'
    +'<circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+(o.r-16)+'" fill="#12181e" stroke="#39414a"/>';
    for(var t=0;t<=90;t+=10){var ta=t*Math.PI/180;
      var x1=o.cx+Math.sin(ta)*(o.r-16),y1=o.cy-Math.cos(ta)*(o.r-16);
      var x2=o.cx+Math.sin(ta)*(o.r-26),y2=o.cy-Math.cos(ta)*(o.r-26);
      s+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#9fb0bd" stroke-width="1.4"/>'
      +'<text x="'+(o.cx+Math.sin(ta)*(o.r-40))+'" y="'+(o.cy-Math.cos(ta)*(o.r-40)+4)+'" text-anchor="middle" font-size="10" fill="#c9d4de">'+t+'°</text>';}
    s+='<line x1="'+o.cx+'" y1="'+o.cy+'" x2="'+dx+'" y2="'+dy+'" stroke="#f0b93e" stroke-width="5" stroke-linecap="round"/>'
    +'<circle cx="'+dx+'" cy="'+dy+'" r="15" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.6"/>'
    +'<circle cx="'+dx+'" cy="'+dy+'" r="6" fill="#20262d"/>'
    +'<rect x="'+(o.cx-3)+'" y="'+(o.cy-34)+'" width="6" height="68" fill="url(#'+o.p+'-brass)" stroke="#10141a"/>'
    +'<circle cx="'+o.cx+'" cy="'+o.cy+'" r="7" fill="#ffe9a8"/>'
    +plate({p:o.p,x:o.cx-70,y:o.cy+o.r+10,w:140,text:o.label||""})+'</g>';
    return s;
  }
  function magnet(o){
    var s='<g><path d="M'+o.x+' '+(o.y+o.h)+' L'+o.x+' '+o.y+' L'+(o.x+o.w)+' '+o.y+' L'+(o.x+o.w)+' '+(o.y+o.h)+' L'+(o.x+o.w-34)+' '+(o.y+o.h)+' L'+(o.x+o.w-34)+' '+(o.y+34)+' L'+(o.x+34)+' '+(o.y+34)+' L'+(o.x+34)+' '+(o.y+o.h)+' Z" fill="url(#'+o.p+'-lead)" stroke="#10141a" stroke-width="1.6"/>';
    [o.x+6,o.x+o.w-40].forEach(function(cx){
      for(var i=0;i<5;i++)s+='<rect x="'+cx+'" y="'+(o.y+44+i*17)+'" width="34" height="12" rx="5" fill="url(#'+o.p+'-copper)" stroke="#5e3a1c"/>';
    });
    s+='<text x="'+(o.x+o.w/2)+'" y="'+(o.y+22)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">'+esc(o.label||"")+'</text></g>';
    return s;
  }
  function electronTube(o){
    var s='<g><circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+o.r+'" fill="url(#'+o.p+'-glass)" stroke="#9fc6d8" stroke-width="2"/>'
    +'<ellipse cx="'+(o.cx-o.r*0.35)+'" cy="'+(o.cy-o.r*0.45)+'" rx="'+(o.r*0.4)+'" ry="'+(o.r*0.18)+'" fill="#ffffff" opacity="0.20" transform="rotate(-24 '+(o.cx-o.r*0.35)+' '+(o.cy-o.r*0.45)+')"/>';
    if(o.on&&o.beamR){
      s+='<circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+o.beamR+'" fill="none" stroke="#5ef2c0" stroke-width="3.4" opacity="0.9"/>'
      +'<circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+o.beamR+'" fill="none" stroke="#b8ffe6" stroke-width="8" opacity="0.18"/>';
    }
    s+='<rect x="'+(o.cx-o.r-6)+'" y="'+(o.cy-16)+'" width="34" height="32" rx="7" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +(o.on?'<circle cx="'+(o.cx-o.r+11)+'" cy="'+o.cy+'" r="6" fill="#ffb35e"/>':"")
    +'</g>';
    return s;
  }
  function massSpec(o){
    return '<g><path d="M'+o.x+' '+(o.y+o.h)+' L'+o.x+' '+o.y+' A'+o.w+' '+o.h+' 0 0 1 '+(o.x+o.w)+' '+(o.y+o.h)+' Z" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'
    +'<path d="M'+(o.x+26)+' '+(o.y+o.h)+' L'+(o.x+26)+' '+(o.y+30)+' A'+(o.w-52)+' '+(o.h-30)+' 0 0 1 '+(o.x+o.w-26)+' '+(o.y+o.h)+' Z" fill="#12181e" stroke="#39414a"/>'
    +plate({p:o.p,x:o.x+o.w/2-80,y:o.y+o.h+10,w:160,text:o.label||""})+'</g>';
  }
  return {defs:defs,room:room,plate:plate,cable:cable,psu:psu,knob:knob,
    pads:pads,counter:counter,warning:warning,sourcePot:sourcePot,
    gmTube:gmTube,scintillator:scintillator,rail:rail,
    absorberRack:absorberRack,sampleTray:sampleTray,
    vacuumChamber:vacuumChamber,magnet:magnet,electronTube:electronTube,
    massSpec:massSpec};
})();
