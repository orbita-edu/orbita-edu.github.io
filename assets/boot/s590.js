
"use strict";
/* =====================================================================
   ORB_ELEC_KIT - realistic electronics and measurement apparatus
   kit (Electronics and measure specialty, Exp 1, 29, 30, 38 and
   39, 2026-12-12). One parameterised SVG component library shared
   by the five benches, mirroring ORB_WAVE_KIT and ORB_NUC_KIT:
   every component takes ONE options object and returns an SVG
   string in the 720x500 room. One light direction (upper left):
   highlights sit on upper-left edges, shadows fall lower right.
   Static gradients only, defined once per scene prefix by room().
   No component carries permanent explanatory text: labels are the
   apparatus's own plates and instrument faces.
     room(p)                 wall, pegboard, light pool, bench top
     plate(o)                engraved label plate {p,x,y,w,text}
     cable(o)                sagging lead {x1,y1,x2,y2,sag}
     psu(o)                  supply cabinet {p,x,y,w,h,on,label}
     knob(o)                 rotary knob {p,cx,cy,r,angle,label}
     pads(o)                 fine step pads {p,minus,plus}
     counter(o)              digital readout {p,x,y,w,h,value,
                             label,sub}
     meterAnalog(o)          panel meter {p,x,y,w,h,value,max,
                             label,sub,fmt}
     capturePad(o)           capture pad {p,x,y,w,h,label,on}
     rulerH(o)               horizontal ruler {p,x,y,px,from,to,
                             step,numEvery,unit}
     board(o)                wooden bench board {p,x,y,w,h}
     diodeComp(o)            axial diode {p,x,y,glow,label}
     resistor(o)             axial resistor {p,x,y,w,label}
     transistor(o)           TO-92 transistor {p,x,y,label}
     chip(o)                 DIP logic chip {p,x,y,w,h,label,sub}
     toggle(o)               toggle switch {p,x,y,on,label}
     lamp(o)                 indicator lamp {p,x,y,r,on,label}
     ldrComp(o)              LDR disc {p,x,y,r,label}
     lampHead(o)             reflector lamp {p,x,y,on,shutter}
     caliper(o)              vernier caliper {p,x,y,jaw,block}
     micrometer(o)           micrometer {p,x,y,open,rot,label}
     balanceDial(o)          dial balance {p,cx,cy,value,max,
                             label}
     thermo(o)               glass thermometer {p,x,y,h,tempC,
                             min,max}
     cylinder(o)             graduated cylinder {p,x,y,w,h,frac,
                             stone}
     beaker(o)               beaker of liquid {p,x,y,w,h,frac}
     stopwatch(o)            hand stopwatch {p,cx,cy,r,value,
                             label}
     metalBar(o)             metal bar {p,x,y,w,h,label}
   ===================================================================== */
window.ORB_ELEC_KIT=(function(){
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
    +'<linearGradient id="'+p+'-epoxy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5058"/><stop offset="0.45" stop-color="#23272c"/><stop offset="1" stop-color="#101215"/></linearGradient>'
    +'<radialGradient id="'+p+'-bulb" cx="0.42" cy="0.38" r="0.65"><stop offset="0" stop-color="#fff6d8"/><stop offset="0.55" stop-color="#f5c542"/><stop offset="1" stop-color="#c0730a"/></radialGradient>'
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
    +'<rect x="0" y="392" width="720" height="108" fill="url(#'+p+'-bench)"/>'
    +'<rect x="0" y="392" width="720" height="3" fill="#59636e" opacity="0.7"/>'
    +'<defs><radialGradient id="'+p+'-vig" cx=".5" cy=".42" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient><linearGradient id="'+p+'-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8" stop-opacity=".13"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient><linearGradient id="'+p+'-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient></defs>'+'<polygon points="190,0 530,0 660,392 60,392" fill="url(#'+p+'-cone)"/>'+'<rect x="0" y="0" width="720" height="6" fill="#5ef2c0" opacity=".14"/>'+'<rect x="0" y="392" width="720" height="108" fill="url(#'+p+'-front)"/>'+'<ellipse cx="360" cy="408" rx="330" ry="13" fill="#000" opacity=".30"/>'+'<rect x="0" y="395" width="720" height="2" fill="#d7e6f2" opacity=".28"/>'+'<rect width="720" height="500" fill="url(#'+p+'-vig)"/>';
  }
  function plate(o){
    return '<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="20" rx="4" fill="url(#'+o.p+'-anod)" stroke="#0e1114"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+14)+'" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d7dee6">'+esc(o.text)+'</text></g>';
  }
  function cable(o){
    var mx=(o.x1+o.x2)/2,my=Math.max(o.y1,o.y2)+(o.sag||24);
    return '<path d="M'+o.x1+' '+o.y1+' Q'+mx+' '+my+' '+o.x2+' '+o.y2+'" fill="none" stroke="#0c0f12" stroke-width="3.4" stroke-linecap="round"/>'
    +'<path d="M'+o.x1+' '+o.y1+' Q'+mx+' '+my+' '+o.x2+' '+o.y2+'" fill="none" stroke="'+(o.col||"#3d4650")+'" stroke-width="1.2" stroke-linecap="round"/>';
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
    +'<text x="'+rx+'" y="'+(ry+32)+'" text-anchor="middle" font-size="9" fill="#39414a" font-weight="700">'+(o.on?"ON":"OFF")+'</text></g>';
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
  function counter(o){
    return '<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="9" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+17)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#9fb0bd" letter-spacing="1">'+esc(o.label||"READOUT")+'</text>'
    +'<rect x="'+(o.x+10)+'" y="'+(o.y+23)+'" width="'+(o.w-20)+'" height="'+(o.h-46)+'" rx="5" fill="url(#'+o.p+'-screen)" stroke="#0b0e11"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h-30)+'" text-anchor="middle" font-size="27" font-weight="800" fill="#5ef2c0"'+(/[؀-ۿ]/.test(String(o.value))?'':' font-family="ui-monospace,Menlo,Consolas,monospace"')+'>'+esc(o.value)+'</text>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h-8)+'" text-anchor="middle" font-size="10.5" fill="#c9d4de">'+esc(o.sub||o.unit||"")+'</text></g>';
  }
  function meterAnalog(o){
    var cx=o.x+o.w/2,cy=o.y+o.h-34,R=Math.min(o.w/2-16,o.h-58);
    var frac=Math.max(0,Math.min(1,o.value/o.max));
    var a=(-160+140*frac)*Math.PI/180;
    var fmt=o.fmt||function(v){return String(Math.round(v));};
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="9" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="9" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
    +'<rect x="'+(o.x+8)+'" y="'+(o.y+8)+'" width="'+(o.w-16)+'" height="'+(o.h-16)+'" rx="7" fill="#eef1f3" stroke="#39414a"/>';
    /* Fifty divisions: a numbered major every half scale, a
       medium tick every tenth and four minor ticks between, so
       the stated least count can be interpolated on the face
       itself (core-specialty tour, 2026-12-16). */
    for(var i=0;i<=50;i++){var t=(-160+i*2.8)*Math.PI/180,big=i%25===0,med=i%5===0;
      var tl=big?12:(med?8:4.5);
      s+='<line x1="'+n(cx+Math.cos(t)*(R-tl))+'" y1="'+n(cy+Math.sin(t)*(R-tl))+'" x2="'+n(cx+Math.cos(t)*R)+'" y2="'+n(cy+Math.sin(t)*R)+'" stroke="#39414a" stroke-width="'+(big?1.9:(med?1.1:.7))+'"/>';
      if(big)s+='<text x="'+n(cx+Math.cos(t)*(R-21))+'" y="'+n(cy+Math.sin(t)*(R-21)+3.5)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">'+esc(fmt(o.max*i/50))+'</text>';}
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
  function board(o){
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="6" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="6" fill="url(#'+o.p+'-wood)" stroke="#4a3418" stroke-width="1.4"/>';
    for(var i=1;i<4;i++)
      s+='<path d="M'+(o.x+8)+' '+n(o.y+o.h*i/4)+' Q'+n(o.x+o.w/2)+' '+n(o.y+o.h*i/4+3)+' '+(o.x+o.w-8)+' '+n(o.y+o.h*i/4)+'" fill="none" stroke="#7d5a30" stroke-width="1" opacity="0.55"/>';
    return s+'</g>';
  }
  function diodeComp(o){
    var g=Math.max(0,Math.min(1,o.glow||0));
    return '<g>'
    +(g>0.03?'<circle cx="'+o.x+'" cy="'+o.y+'" r="'+n(30+34*g)+'" fill="url(#'+o.p+'-glow)" opacity="'+n(0.35+0.65*g)+'"/>':"")
    +'<line x1="'+(o.x-86)+'" y1="'+o.y+'" x2="'+(o.x-34)+'" y2="'+o.y+'" stroke="url(#'+o.p+'-steel)" stroke-width="4" stroke-linecap="round"/>'
    +'<line x1="'+(o.x+34)+'" y1="'+o.y+'" x2="'+(o.x+86)+'" y2="'+o.y+'" stroke="url(#'+o.p+'-steel)" stroke-width="4" stroke-linecap="round"/>'
    +'<rect x="'+(o.x-34)+'" y="'+(o.y-15)+'" width="68" height="30" rx="13" fill="url(#'+o.p+'-epoxy)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<rect x="'+(o.x-28)+'" y="'+(o.y-11)+'" width="42" height="6" rx="3" fill="#ffffff" opacity="0.22"/>'
    +'<rect x="'+(o.x+16)+'" y="'+(o.y-15)+'" width="9" height="30" fill="#e8eef4" opacity="0.92"/>'
    +'<path d="M'+(o.x-14)+' '+(o.y-9)+' L'+(o.x+4)+' '+o.y+' L'+(o.x-14)+' '+(o.y+9)+' Z" fill="none" stroke="#d7dee6" stroke-width="2"/>'
    +'<line x1="'+(o.x+7)+'" y1="'+(o.y-9)+'" x2="'+(o.x+7)+'" y2="'+(o.y+9)+'" stroke="#d7dee6" stroke-width="2.4"/>'
    +(o.label?plate({p:o.p,x:o.x-70,y:o.y+26,w:140,text:o.label}):"")+'</g>';
  }
  function resistor(o){
    var w=o.w||110,x0=o.x-w/2;
    var bands=["#f5c542","#7d4a9e","#3a2a1a","#b8933f"];
    var s='<g><line x1="'+(x0-40)+'" y1="'+o.y+'" x2="'+x0+'" y2="'+o.y+'" stroke="url(#'+o.p+'-steel)" stroke-width="3.4" stroke-linecap="round"/>'
    +'<line x1="'+(x0+w)+'" y1="'+o.y+'" x2="'+(x0+w+40)+'" y2="'+o.y+'" stroke="url(#'+o.p+'-steel)" stroke-width="3.4" stroke-linecap="round"/>'
    +'<rect x="'+x0+'" y="'+(o.y-13)+'" width="'+w+'" height="26" rx="12" fill="#d9b98a" stroke="#7d5a30" stroke-width="1.3"/>'
    +'<rect x="'+(x0+6)+'" y="'+(o.y-10)+'" width="'+(w-20)+'" height="5" rx="2.5" fill="#ffffff" opacity="0.35"/>';
    bands.forEach(function(c,i){
      s+='<rect x="'+n(x0+16+i*20)+'" y="'+(o.y-13)+'" width="8" height="26" fill="'+c+'" opacity="0.9"/>';});
    if(o.label)s+=plate({p:o.p,x:o.x-70,y:o.y+22,w:140,text:o.label});
    return s+'</g>';
  }
  function transistor(o){
    var s='<g>';
    [-26,0,26].forEach(function(dx){
      s+='<path d="M'+(o.x+dx)+' '+(o.y+34)+' L'+(o.x+dx)+' '+(o.y+78)+'" stroke="url(#'+o.p+'-steel)" stroke-width="4" stroke-linecap="round"/>';});
    s+='<path d="M'+(o.x-40)+' '+(o.y-34)+' L'+(o.x+40)+' '+(o.y-34)+' L'+(o.x+40)+' '+(o.y+22)+' Q'+(o.x+40)+' '+(o.y+38)+' '+(o.x+24)+' '+(o.y+38)+' L'+(o.x-24)+' '+(o.y+38)+' Q'+(o.x-40)+' '+(o.y+38)+' '+(o.x-40)+' '+(o.y+22)+' Z" fill="url(#'+o.p+'-epoxy)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<rect x="'+(o.x-34)+'" y="'+(o.y-29)+'" width="52" height="7" rx="3.5" fill="#ffffff" opacity="0.20"/>'
    +'<text x="'+o.x+'" y="'+(o.y+4)+'" text-anchor="middle" font-size="13" font-weight="800" fill="#d7dee6" letter-spacing="1">NPN</text>'
    +'<text x="'+(o.x-26)+'" y="'+(o.y+96)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#d7dee6">E</text>'
    +'<text x="'+o.x+'" y="'+(o.y+96)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#d7dee6">B</text>'
    +'<text x="'+(o.x+26)+'" y="'+(o.y+96)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#d7dee6">C</text>';
    if(o.label)s+=plate({p:o.p,x:o.x-80,y:o.y-68,w:160,text:o.label});
    return s+'</g>';
  }
  function chip(o){
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="7" fill="#000" opacity="0.3"/>';
    for(var i=0;i<4;i++){
      var px=o.x+18+i*(o.w-36)/3;
      s+='<rect x="'+n(px-4)+'" y="'+(o.y-12)+'" width="8" height="14" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>'
      +'<rect x="'+n(px-4)+'" y="'+(o.y+o.h-2)+'" width="8" height="14" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>';}
    s+='<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="7" fill="url(#'+o.p+'-epoxy)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<rect x="'+(o.x+7)+'" y="'+(o.y+6)+'" width="'+(o.w-30)+'" height="6" rx="3" fill="#ffffff" opacity="0.18"/>'
    +'<circle cx="'+(o.x+15)+'" cy="'+(o.y+15)+'" r="4" fill="#39414a"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h/2+2)+'" text-anchor="middle" font-size="17" font-weight="800" fill="#e8eef4" letter-spacing="2">'+esc(o.label||"GATE")+'</text>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h/2+22)+'" text-anchor="middle" font-size="10.5" fill="#9fb0bd">'+esc(o.sub||"")+'</text></g>';
    return s;
  }
  function toggle(o){
    var tipX=o.x+(o.on?16:-16),tipY=o.y-34;
    return '<g><rect x="'+(o.x-30)+'" y="'+(o.y-14)+'" width="60" height="52" rx="8" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.3"/>'
    +'<circle cx="'+o.x+'" cy="'+o.y+'" r="11" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<line x1="'+o.x+'" y1="'+o.y+'" x2="'+tipX+'" y2="'+tipY+'" stroke="url(#'+o.p+'-steel)" stroke-width="7" stroke-linecap="round"/>'
    +'<circle cx="'+tipX+'" cy="'+tipY+'" r="8" fill="'+(o.on?"#2dd4a7":"#59636e")+'" stroke="#0b0e11"/>'
    +'<text x="'+o.x+'" y="'+(o.y+30)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#39414a">'+(o.on?"1":"0")+'</text>'
    +(o.label?plate({p:o.p,x:o.x-46,y:o.y+44,w:92,text:o.label}):"")+'</g>';
  }
  function lamp(o){
    var r=o.r||22;
    return '<g>'
    +(o.on?'<circle cx="'+o.x+'" cy="'+o.y+'" r="'+(r*2.1)+'" fill="url(#'+o.p+'-glow)"/>':"")
    +'<circle cx="'+o.x+'" cy="'+o.y+'" r="'+(r+7)+'" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<circle cx="'+o.x+'" cy="'+o.y+'" r="'+r+'" fill="'+(o.on?"url(#"+o.p+"-bulb)":"#39414a")+'" stroke="#10141a" stroke-width="1.4"/>'
    +'<circle cx="'+n(o.x-r*0.35)+'" cy="'+n(o.y-r*0.4)+'" r="'+n(r*0.28)+'" fill="#ffffff" opacity="'+(o.on?0.75:0.18)+'"/>'
    +(o.label?plate({p:o.p,x:o.x-60,y:o.y+r+14,w:120,text:o.label}):"")+'</g>';
  }
  function ldrComp(o){
    var r=o.r||34;
    var s='<g><line x1="'+(o.x-14)+'" y1="'+(o.y+r-4)+'" x2="'+(o.x-14)+'" y2="'+(o.y+r+34)+'" stroke="url(#'+o.p+'-steel)" stroke-width="3.6" stroke-linecap="round"/>'
    +'<line x1="'+(o.x+14)+'" y1="'+(o.y+r-4)+'" x2="'+(o.x+14)+'" y2="'+(o.y+r+34)+'" stroke="url(#'+o.p+'-steel)" stroke-width="3.6" stroke-linecap="round"/>'
    +'<circle cx="'+o.x+'" cy="'+o.y+'" r="'+r+'" fill="url(#'+o.p+'-epoxy)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<circle cx="'+o.x+'" cy="'+o.y+'" r="'+(r-6)+'" fill="#8a6a3a" stroke="#5a421f"/>';
    for(var i=0;i<3;i++){
      var yy=o.y-14+i*14;
      s+='<path d="M'+(o.x-18)+' '+yy+' h9 l4 7 l4 -7 h9 l4 7 l4 -7 h2" fill="none" stroke="#f5c542" stroke-width="2.2" stroke-linejoin="round"/>';}
    s+='<circle cx="'+n(o.x-r*0.4)+'" cy="'+n(o.y-r*0.45)+'" r="'+n(r*0.22)+'" fill="#ffffff" opacity="0.20"/>';
    if(o.label)s+=plate({p:o.p,x:o.x-46,y:o.y+r+42,w:92,text:o.label});
    return s+'</g>';
  }
  function lampHead(o){
    var s='<g>';
    if(o.on&&!o.shutter)
      s+='<polygon points="'+(o.x+34)+','+(o.y-26)+' 660,'+(o.y-52)+' 660,'+(o.y+52)+' '+(o.x+34)+','+(o.y+26)+'" fill="#f5c542" opacity="0.13"/>';
    s+='<rect x="'+(o.x-16)+'" y="'+(o.y+30)+'" width="34" height="52" rx="5" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<path d="M'+(o.x-38)+' '+(o.y-40)+' L'+(o.x+30)+' '+(o.y-24)+' L'+(o.x+30)+' '+(o.y+24)+' L'+(o.x-38)+' '+(o.y+40)+' Z" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<circle cx="'+(o.x+8)+'" cy="'+o.y+'" r="19" fill="'+(o.on?"url(#"+o.p+"-bulb)":"#39414a")+'" stroke="#10141a" stroke-width="1.3"/>';
    if(o.on)s+='<circle cx="'+(o.x+2)+'" cy="'+(o.y-7)+'" r="5.5" fill="#ffffff" opacity="0.8"/>';
    if(o.shutter)
      s+='<rect x="'+(o.x+34)+'" y="'+(o.y-34)+'" width="14" height="68" rx="4" fill="url(#'+o.p+'-steel)" stroke="#10141a" stroke-width="1.3"/>'
      +'<line x1="'+(o.x+39)+'" y1="'+(o.y-26)+'" x2="'+(o.x+39)+'" y2="'+(o.y+26)+'" stroke="#39414a" stroke-width="1.6"/>'
      +'<line x1="'+(o.x+44)+'" y1="'+(o.y-26)+'" x2="'+(o.x+44)+'" y2="'+(o.y+26)+'" stroke="#39414a" stroke-width="1.6"/>';
    else
      s+='<g transform="rotate(-42 '+(o.x+38)+' '+(o.y-30)+')"><rect x="'+(o.x+32)+'" y="'+(o.y-62)+'" width="13" height="36" rx="4" fill="url(#'+o.p+'-steel)" stroke="#10141a"/></g>';
    return s+'</g>';
  }
  function caliper(o){
    /* o.jaw: slider zero position px from o.x; o.block: block width px */
    var x=o.x,y=o.y,jx=x+o.jaw;
    var s='<g><rect x="'+(x-16)+'" y="'+(y-6)+'" width="560" height="34" rx="4" fill="url(#'+o.p+'-alu)" stroke="#10141a"/>'
    +'<rect x="'+(x-16)+'" y="'+(y-6)+'" width="560" height="7" fill="#ffffff" opacity="0.35"/>';
    for(var mm=0;mm<=60;mm++){
      var tx=x+mm*8.4,big=mm%10===0,mid=mm%5===0;
      s+='<line x1="'+n(tx)+'" y1="'+(y+28)+'" x2="'+n(tx)+'" y2="'+(y+28-(big?13:(mid?9:6)))+'" stroke="#39414a" stroke-width="'+(big?1.5:0.9)+'"/>';
      if(big)s+='<text x="'+n(tx)+'" y="'+(y+2)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">'+(mm/10)+'</text>';}
    /* fixed jaw + block */
    s+='<path d="M'+(x-16)+' '+(y+28)+' L'+(x-16)+' '+(y+104)+' L'+x+' '+(y+104)+' L'+x+' '+(y+28)+' Z" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>'
    +'<rect x="'+x+'" y="'+(y+44)+'" width="'+n(o.block)+'" height="60" rx="3" fill="url(#'+o.p+'-copper)" stroke="#5a3418" stroke-width="1.3"/>'
    +'<rect x="'+x+'" y="'+(y+44)+'" width="'+n(o.block)+'" height="9" fill="#ffffff" opacity="0.28"/>'
    /* slider with vernier */
    +'<rect x="'+n(jx-8)+'" y="'+(y+28)+'" width="150" height="40" rx="5" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<path d="M'+n(jx)+' '+(y+28)+' L'+n(jx)+' '+(y+104)+' L'+n(jx+16)+' '+(y+104)+' L'+n(jx+16)+' '+(y+68)+' L'+n(jx+8)+' '+(y+68)+' L'+n(jx+8)+' '+(y+28)+' Z" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>';
    for(var j=0;j<=20;j++){
      var vx=jx+j*0.95*8.4,big2=j%5===0;
      s+='<line x1="'+n(vx)+'" y1="'+(y+30)+'" x2="'+n(vx)+'" y2="'+(y+30+(big2?13:8))+'" stroke="#d7dee6" stroke-width="'+(big2?1.5:0.9)+'"/>';
      if(big2)s+='<text x="'+n(vx)+'" y="'+(y+60)+'" text-anchor="middle" font-size="9" font-weight="700" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">'+j+'</text>';}
    s+='<circle cx="'+n(jx+118)+'" cy="'+(y+48)+'" r="11" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>'
    +'<line x1="'+n(jx+111)+'" y1="'+(y+48)+'" x2="'+n(jx+125)+'" y2="'+(y+48)+'" stroke="#39414a" stroke-width="2"/></g>';
    return s;
  }
  function micrometer(o){
    /* o.open: gap px between anvil face and spindle face */
    var x=o.x,y=o.y,ax=x+120,sx=ax+o.open;
    var s='<g>'
    +'<path d="M'+x+' '+y+' L'+(x+96)+' '+y+' L'+(x+96)+' '+(y+34)+' L'+ax+' '+(y+34)+' L'+ax+' '+(y+58)+' L'+(x+60)+' '+(y+58)+' Q'+x+' '+(y+58)+' '+x+' '+(y+96)+' L'+x+' '+(y+150)+' Q'+x+' '+(y+186)+' '+(x+40)+' '+(y+186)+' L'+(x+300)+' '+(y+186)+' L'+(x+300)+' '+(y+150)+' L'+(x+120)+' '+(y+150)+' Q'+(x+52)+' '+(y+150)+' '+(x+52)+' '+(y+96)+' L'+(x+52)+' '+(y+58)+' Z" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
    /* sheet between anvil and spindle */
    +(o.sheet?'<rect x="'+ax+'" y="'+(y+30)+'" width="'+n(o.sheet)+'" height="64" fill="url(#'+o.p+'-copper)" stroke="#5a3418"/>':"")
    /* anvil + spindle */
    +'<rect x="'+(ax-16)+'" y="'+(y+38)+'" width="16" height="20" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>'
    +'<rect x="'+n(sx)+'" y="'+(y+38)+'" width="'+n(x+330-sx)+'" height="20" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>'
    /* sleeve with mm scale */
    +'<rect x="'+(x+300)+'" y="'+(y+30)+'" width="150" height="36" fill="url(#'+o.p+'-alu)" stroke="#10141a"/>';
    for(var mm=0;mm<=7;mm++){
      var tx=x+312+mm*12;
      s+='<line x1="'+tx+'" y1="'+(y+48)+'" x2="'+tx+'" y2="'+(y+36)+'" stroke="#39414a" stroke-width="1.4"/>'
      +'<text x="'+tx+'" y="'+(y+62)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">'+mm+'</text>'
      +(mm<7?'<line x1="'+(tx+6)+'" y1="'+(y+48)+'" x2="'+(tx+6)+'" y2="'+(y+58)+'" stroke="#39414a" stroke-width="1"/>':"");}
    s+='<line x1="'+(x+306)+'" y1="'+(y+48)+'" x2="'+(x+444)+'" y2="'+(y+48)+'" stroke="#39414a" stroke-width="1.2"/>'
    /* thimble: left edge follows the opening, divisions rotate */
    +'<g><rect x="'+n(x+312+o.open*12/14)+'" y="'+(y+22)+'" width="120" height="52" rx="7" fill="url(#'+o.p+'-steel)" stroke="#10141a" stroke-width="1.3"/>';
    for(var d=0;d<10;d++){
      var dy=y+27+d*4.6+((o.rot||0)%4.6);
      if(dy>y+70)dy-=46;
      s+='<line x1="'+n(x+318+o.open*12/14)+'" y1="'+n(dy)+'" x2="'+n(x+334+o.open*12/14)+'" y2="'+n(dy)+'" stroke="#39414a" stroke-width="1.1"/>';}
    s+='<rect x="'+n(x+404+o.open*12/14)+'" y="'+(y+30)+'" width="34" height="36" rx="6" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/></g>';
    if(o.label)s+=plate({p:o.p,x:x+120,y:y+196,w:220,text:o.label});
    return s+'</g>';
  }
  function balanceDial(o){
    var cx=o.cx,cy=o.cy,R=104;
    var frac=Math.max(0,Math.min(1,o.value/o.max));
    var a=(-135+270*frac)*Math.PI/180;
    var s='<g><rect x="'+(cx-128)+'" y="'+(cy+R-6)+'" width="256" height="26" rx="6" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="'+(R+14)+'" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.5"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#eef1f3" stroke="#39414a"/>';
    for(var v=0;v<=o.max;v+=o.max/20){
      var t=(-135+270*v/o.max)*Math.PI/180,big=Math.round(v/(o.max/4))===v/(o.max/4);
      s+='<line x1="'+n(cx+Math.sin(t)*(R-(big?15:9)))+'" y1="'+n(cy-Math.cos(t)*(R-(big?15:9)))+'" x2="'+n(cx+Math.sin(t)*R)+'" y2="'+n(cy-Math.cos(t)*R)+'" stroke="#39414a" stroke-width="'+(big?2:1)+'"/>';
      if(big)s+='<text x="'+n(cx+Math.sin(t)*(R-30))+'" y="'+n(cy-Math.cos(t)*(R-30)+4)+'" text-anchor="middle" font-size="13" font-weight="800" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">'+Math.round(v)+'</text>';}
    s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+n(cx+Math.sin(a)*(R-8))+'" y2="'+n(cy-Math.cos(a)*(R-8))+'" stroke="#c0392b" stroke-width="3.4" stroke-linecap="round"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="9" fill="#39414a" stroke="#10141a"/>'
    +'<text x="'+cx+'" y="'+(cy+44)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#39414a" letter-spacing="1">'+esc(o.label||"BALANCE")+'</text></g>';
    return s;
  }
  function thermo(o){
    var min=o.min==null?-10:o.min,max=o.max==null,frac;
    max=o.max==null?110:o.max;
    frac=Math.max(0,Math.min(1,(o.tempC-min)/(max-min)));
    var bulbY=o.y+o.h-18,colH=(o.h-52)*frac;
    var s='<g><rect x="'+(o.x-19)+'" y="'+o.y+'" width="38" height="'+o.h+'" rx="12" fill="#eef1f3" stroke="#39414a"/>'
    +'<rect x="'+(o.x-3)+'" y="'+n(bulbY-colH)+'" width="6" height="'+n(colH)+'" fill="#c0392b"/>'
    +'<circle cx="'+o.x+'" cy="'+bulbY+'" r="10" fill="#c0392b" stroke="#7b241c"/>';
    var tStep=(max-min)<=30?1:5,tLab=(max-min)<=30?5:20;
    for(var t=Math.ceil(min/tStep)*tStep;t<=max;t+=tStep){
      var yy=bulbY-(o.h-52)*(t-min)/(max-min),isLab=Math.abs(t/tLab-Math.round(t/tLab))<1e-9;
      s+='<line x1="'+(o.x+4)+'" y1="'+n(yy)+'" x2="'+(o.x+(isLab?12:8))+'" y2="'+n(yy)+'" stroke="#39414a" stroke-width="'+(isLab?1.2:0.8)+'"/>'
      +(isLab?'<text x="'+(o.x-6)+'" y="'+n(yy+3.5)+'" text-anchor="end" font-size="10" font-weight="700" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">'+t+'</text>':'');}
    return s+'</g>';
  }
  function cylinder(o){
    var frac=Math.max(0,Math.min(1,o.frac||0));
    var wy=o.y+o.h-8-frac*(o.h-30);
    var s='<g>';
    if(frac>0)s+='<path d="M'+(o.x+3)+' '+n(wy)+' L'+(o.x+3)+' '+(o.y+o.h-10)+' Q'+(o.x+3)+' '+(o.y+o.h-3)+' '+(o.x+10)+' '+(o.y+o.h-3)+' L'+(o.x+o.w-10)+' '+(o.y+o.h-3)+' Q'+(o.x+o.w-3)+' '+(o.y+o.h-3)+' '+(o.x+o.w-3)+' '+(o.y+o.h-10)+' L'+(o.x+o.w-3)+' '+n(wy)+' Z" fill="url(#'+o.p+'-water)"/>'
    +'<rect x="'+(o.x+3)+'" y="'+n(wy)+'" width="'+(o.w-6)+'" height="3" fill="#dff3ff" opacity="0.9"/>';
    if(o.stone)s+='<path d="M'+(o.x+o.w/2-24)+' '+(o.y+o.h-34)+' q6 -18 26 -16 q20 1 22 14 q1 13 -14 16 l-24 1 q-13 -3 -10 -15 Z" fill="#6e7883" stroke="#39414a" stroke-width="1.3"/>'
    +'<path d="M'+(o.x+o.w/2-14)+' '+(o.y+o.h-44)+' q12 -7 26 -3" fill="none" stroke="#c7ced6" stroke-width="2.4" opacity="0.7"/>';
    s+='<path d="M'+o.x+' '+o.y+' L'+o.x+' '+(o.y+o.h-10)+' Q'+o.x+' '+(o.y+o.h)+' '+(o.x+10)+' '+(o.y+o.h)+' L'+(o.x+o.w-10)+' '+(o.y+o.h)+' Q'+(o.x+o.w)+' '+(o.y+o.h)+' '+(o.x+o.w)+' '+(o.y+o.h-10)+' L'+(o.x+o.w)+' '+o.y+'" fill="url(#'+o.p+'-glass)" stroke="#cfeaf6" stroke-width="2"/>'
    +'<rect x="'+(o.x+8)+'" y="'+(o.y+10)+'" width="7" height="'+(o.h-30)+'" rx="3.5" fill="#ffffff" opacity="0.25"/>';
    for(var i=0;i<=10;i++){
      var yy=o.y+o.h-8-i*(o.h-30)/10,big=i%5===0;
      s+='<line x1="'+(o.x+o.w-(big?26:16))+'" y1="'+n(yy)+'" x2="'+(o.x+o.w-3)+'" y2="'+n(yy)+'" stroke="#d7dee6" stroke-width="'+(big?1.6:1)+'"/>';
      if(big)s+='<text x="'+(o.x+o.w-30)+'" y="'+n(yy+3.5)+'" text-anchor="end" font-size="10" font-weight="700" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">'+(i*10)+'</text>';}
    return s+'</g>';
  }
  function beaker(o){
    var frac=Math.max(0,Math.min(1,o.frac==null?0.62:o.frac));
    var wy=o.y+o.h-6-frac*(o.h-24);
    return '<g><path d="M'+(o.x+3)+' '+n(wy)+' L'+(o.x+3)+' '+(o.y+o.h-9)+' Q'+(o.x+3)+' '+(o.y+o.h-3)+' '+(o.x+10)+' '+(o.y+o.h-3)+' L'+(o.x+o.w-10)+' '+(o.y+o.h-3)+' Q'+(o.x+o.w-3)+' '+(o.y+o.h-3)+' '+(o.x+o.w-3)+' '+(o.y+o.h-9)+' L'+(o.x+o.w-3)+' '+n(wy)+' Z" fill="url(#'+o.p+'-water)"/>'
    +'<rect x="'+(o.x+3)+'" y="'+n(wy)+'" width="'+(o.w-6)+'" height="3" fill="#dff3ff" opacity="0.85"/>'
    +'<path d="M'+o.x+' '+o.y+' L'+o.x+' '+(o.y+o.h-10)+' Q'+o.x+' '+(o.y+o.h)+' '+(o.x+10)+' '+(o.y+o.h)+' L'+(o.x+o.w-10)+' '+(o.y+o.h)+' Q'+(o.x+o.w)+' '+(o.y+o.h)+' '+(o.x+o.w)+' '+(o.y+o.h-10)+' L'+(o.x+o.w)+' '+o.y+'" fill="url(#'+o.p+'-glass)" stroke="#cfeaf6" stroke-width="2"/>'
    +'<rect x="'+(o.x+9)+'" y="'+(o.y+10)+'" width="8" height="'+(o.h-28)+'" rx="4" fill="#ffffff" opacity="0.22"/></g>';
  }
  function stopwatch(o){
    var r=o.r||74,cx=o.cx,cy=o.cy;
    var s='<g><rect x="'+(cx-9)+'" y="'+(cy-r-26)+'" width="18" height="20" rx="4" fill="url(#'+o.p+'-steel)" stroke="#10141a"/>'
    +'<circle cx="'+cx+'" cy="'+(cy-r-34)+'" r="11" fill="none" stroke="url(#'+o.p+'-steel)" stroke-width="5"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="'+(r+8)+'" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.5"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#eef1f3" stroke="#39414a"/>';
    for(var i=0;i<60;i++){
      var t=i*Math.PI/30,big=i%5===0;
      s+='<line x1="'+n(cx+Math.sin(t)*(r-(big?13:7)))+'" y1="'+n(cy-Math.cos(t)*(r-(big?13:7)))+'" x2="'+n(cx+Math.sin(t)*r)+'" y2="'+n(cy-Math.cos(t)*r)+'" stroke="#39414a" stroke-width="'+(big?1.8:0.9)+'"/>';
      if(big&&i%15===0)s+='<text x="'+n(cx+Math.sin(t)*(r-26))+'" y="'+n(cy-Math.cos(t)*(r-26)+5)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">'+(i===0?60:i)+'</text>';}
    var sec=(o.value||0)%60,ha=sec*Math.PI/30;
    s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+n(cx+Math.sin(ha)*(r-16))+'" y2="'+n(cy-Math.cos(ha)*(r-16))+'" stroke="#c0392b" stroke-width="3.2" stroke-linecap="round"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="7" fill="#39414a" stroke="#10141a"/>'
    +'<text x="'+cx+'" y="'+(cy+38)+'" text-anchor="middle" font-size="15" font-weight="800" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">'+esc(o.label||"")+'</text></g>';
    return s;
  }
  function metalBar(o){
    return '<g><rect x="'+(o.x+3)+'" y="'+(o.y+o.h)+'" width="'+o.w+'" height="6" rx="3" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="3" fill="url(#'+o.p+'-copper)" stroke="#5a3418" stroke-width="1.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="8" fill="#ffffff" opacity="0.30"/>'
    +'<rect x="'+o.x+'" y="'+(o.y+o.h-7)+'" width="'+o.w+'" height="7" fill="#000000" opacity="0.22"/>'
    +(o.label?'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h/2+4)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#3a2410">'+esc(o.label)+'</text>':"")+'</g>';
  }
  /* Electricity retrofit kit (2026-12-12): oscilloscope, centre-zero
     galvanometer, sliding rheostat, capacitor, coil, lamp bulb,
     decade resistance box, electrode sheet, hydrometer and the
     analogue avometer ohm scale. Same light, same room. */
  function scope(o){
    var gx=o.x+18,gy=o.y+34,gw=o.w-120,gh=o.h-64;
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="10" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="10" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+20)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#39414a" letter-spacing="1.5">'+esc(o.label||"OSCILLOSCOPE")+'</text>'
    +'<rect x="'+gx+'" y="'+gy+'" width="'+gw+'" height="'+gh+'" rx="8" fill="url(#'+o.p+'-screen)" stroke="#0b0e11"/>';
    for(var i=0;i<=10;i++){var xx=gx+gw*i/10;
      s+='<line x1="'+n(xx)+'" y1="'+gy+'" x2="'+n(xx)+'" y2="'+(gy+gh)+'" stroke="#2dd4a7" stroke-width="'+(i===5?1:0.5)+'" opacity="'+(i===5?0.55:0.28)+'"/>';}
    for(var j=0;j<=8;j++){var yy=gy+gh*j/8;
      s+='<line x1="'+gx+'" y1="'+n(yy)+'" x2="'+(gx+gw)+'" y2="'+n(yy)+'" stroke="#2dd4a7" stroke-width="'+(j===4?1:0.5)+'" opacity="'+(j===4?0.55:0.28)+'"/>';}
    function trace(ampDiv,col,phase){
      var pts="";var amp=Math.min(4,Math.abs(ampDiv||0))*(gh/8);
      for(var k=0;k<=60;k++){var px=gx+gw*k/60;
        var py=gy+gh/2-amp*Math.sin(k/60*Math.PI*4+(phase||0));
        pts+=(k?"L":"M")+n(px)+" "+n(py)+" ";}
      return '<path d="'+pts+'" fill="none" stroke="'+col+'" stroke-width="2.4" stroke-linecap="round"/>';
    }
    if(o.ch1!=null)s+=trace(o.ch1,"#5ef2c0",0);
    if(o.ch2!=null)s+=trace(o.ch2,"#f5c542",o.phase||0);
    var kx=o.x+o.w-78;
    [0.28,0.52,0.76].forEach(function(f,i){
      s+='<circle cx="'+kx+'" cy="'+n(o.y+o.h*f)+'" r="17" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
      +'<line x1="'+kx+'" y1="'+n(o.y+o.h*f)+'" x2="'+n(kx+11*Math.sin(i*1.7-1))+'" y2="'+n(o.y+o.h*f-11*Math.cos(i*1.7-1))+'" stroke="#d7dee6" stroke-width="3" stroke-linecap="round"/>';});
    s+='<text x="'+kx+'" y="'+(o.y+o.h-8)+'" text-anchor="middle" font-size="9.5" font-weight="700" fill="#39414a">'+esc(o.sub||"")+'</text></g>';
    return s;
  }
  function galv(o){ /* centre-zero galvanometer, deflection in divisions */
    var cx=o.x+o.w/2,cy=o.y+o.h-36,R=Math.min(o.w/2-18,o.h-62);
    var frac=Math.max(-1,Math.min(1,(o.value||0)/(o.max||50)));
    var a=(-90+62*frac)*Math.PI/180;
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="9" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="9" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
    +'<rect x="'+(o.x+8)+'" y="'+(o.y+8)+'" width="'+(o.w-16)+'" height="'+(o.h-16)+'" rx="7" fill="#eef1f3" stroke="#39414a"/>';
    for(var i=-10;i<=10;i++){var t=(-90+i*6.2)*Math.PI/180,big=i%5===0;
      s+='<line x1="'+n(cx+Math.cos(t)*(R-(big?12:7)))+'" y1="'+n(cy+Math.sin(t)*(R-(big?12:7)))+'" x2="'+n(cx+Math.cos(t)*R)+'" y2="'+n(cy+Math.sin(t)*R)+'" stroke="#39414a" stroke-width="'+(big?1.8:1)+'"/>';
      if(big)s+='<text x="'+n(cx+Math.cos(t)*(R-22))+'" y="'+n(cy+Math.sin(t)*(R-22)+3.5)+'" text-anchor="middle" font-size="9.5" font-weight="700" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">'+(i*(o.max||50)/10)+'</text>';}
    s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+n(cx+Math.cos(a)*(R-4))+'" y2="'+n(cy+Math.sin(a)*(R-4))+'" stroke="#c0392b" stroke-width="2.6" stroke-linecap="round"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="6" fill="#39414a" stroke="#10141a"/>'
    +'<text x="'+cx+'" y="'+(o.y+22)+'" text-anchor="middle" font-size="10.5" font-weight="800" fill="#39414a" letter-spacing="1">'+esc(o.label||"GALVANOMETER")+'</text>'
    +'<text x="'+cx+'" y="'+(o.y+o.h-10)+'" text-anchor="middle" font-size="10.5" font-weight="700" fill="#39414a">'+esc(o.sub||"")+'</text></g>';
    return s;
  }
  function rheostat(o){ /* sliding rheostat, frac 0..1 wiper position */
    var x1=o.x+26,x2=o.x+o.w-26,wy=o.y+34,wx=x1+(x2-x1)*Math.max(0,Math.min(1,o.frac||0));
    var s='<g><rect x="'+o.x+'" y="'+(o.y+52)+'" width="'+o.w+'" height="26" rx="5" fill="url(#'+o.p+'-wood)" stroke="#4a3418" stroke-width="1.3"/>'
    +'<line x1="'+x1+'" y1="'+wy+'" x2="'+x2+'" y2="'+wy+'" stroke="url(#'+o.p+'-steel)" stroke-width="7" stroke-linecap="round"/>';
    for(var i=0;i<=28;i++){var xx=x1+(x2-x1)*i/28;
      s+='<line x1="'+n(xx)+'" y1="'+(wy-11)+'" x2="'+n(xx)+'" y2="'+(wy+11)+'" stroke="#8a5a34" stroke-width="2.2"/>';}
    s+='<rect x="'+n(wx-15)+'" y="'+(o.y+8)+'" width="30" height="52" rx="6" fill="url(#'+o.p+'-brass)" stroke="#5e4712" stroke-width="1.3"/>'
    +'<circle cx="'+n(wx)+'" cy="'+(o.y+2)+'" r="8" fill="url(#'+o.p+'-brass)" stroke="#5e4712"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+70)+'" text-anchor="middle" font-size="10.5" font-weight="800" fill="#3a2a12" letter-spacing="1">'+esc(o.label||"RHEOSTAT")+'</text></g>';
    return s;
  }
  function capacitor(o){
    var s='<g><rect x="'+(o.x-46)+'" y="'+(o.y-34)+'" width="92" height="68" rx="12" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<rect x="'+(o.x-46)+'" y="'+(o.y-34)+'" width="92" height="16" rx="8" fill="url(#'+o.p+'-alu)" opacity="0.85"/>'
    +'<line x1="'+(o.x-14)+'" y1="'+(o.y-34)+'" x2="'+(o.x-14)+'" y2="'+(o.y-58)+'" stroke="url(#'+o.p+'-steel)" stroke-width="4" stroke-linecap="round"/>'
    +'<line x1="'+(o.x+14)+'" y1="'+(o.y-34)+'" x2="'+(o.x+14)+'" y2="'+(o.y-58)+'" stroke="url(#'+o.p+'-steel)" stroke-width="4" stroke-linecap="round"/>'
    +'<text x="'+o.x+'" y="'+(o.y+8)+'" text-anchor="middle" font-size="15" font-weight="800" fill="#d7dee6">C</text>'
    +(o.label?plate({p:o.p,x:o.x-70,y:o.y+42,w:140,text:o.label}):"")+'</g>';
    return s;
  }
  function coil(o){
    var s='<g><rect x="'+(o.x-58)+'" y="'+(o.y-30)+'" width="116" height="60" rx="10" fill="#2b333b" stroke="#0b0e11" stroke-width="1.4"/>';
    for(var i=0;i<9;i++){var xx=o.x-44+i*11;
      s+='<path d="M'+xx+' '+(o.y-24)+' q7 24 0 48" fill="none" stroke="url(#'+o.p+'-copper)" stroke-width="5" stroke-linecap="round"/>';}
    s+='<line x1="'+(o.x-58)+'" y1="'+o.y+'" x2="'+(o.x-92)+'" y2="'+o.y+'" stroke="url(#'+o.p+'-steel)" stroke-width="3.4" stroke-linecap="round"/>'
    +'<line x1="'+(o.x+58)+'" y1="'+o.y+'" x2="'+(o.x+92)+'" y2="'+o.y+'" stroke="url(#'+o.p+'-steel)" stroke-width="3.4" stroke-linecap="round"/>'
    +(o.label?plate({p:o.p,x:o.x-70,y:o.y+38,w:140,text:o.label}):"")+'</g>';
    return s;
  }
  function bulb(o){
    var g=Math.max(0,Math.min(1,o.glow||0));
    var s='<g>'+(g>0.03?'<circle cx="'+o.x+'" cy="'+o.y+'" r="'+n(44+40*g)+'" fill="url(#'+o.p+'-glow)" opacity="'+n(0.3+0.7*g)+'"/>':"")
    +'<circle cx="'+o.x+'" cy="'+o.y+'" r="34" fill="url(#'+o.p+'-glass)" stroke="#cfeaf6" stroke-width="2"/>'
    +'<path d="M'+(o.x-13)+' '+(o.y+16)+' l6 -16 l7 10 l7 -10 l6 16" fill="none" stroke="'+(g>0.03?"#ffb02e":"#8d97a3")+'" stroke-width="2.6" stroke-linejoin="round"/>'
    +'<rect x="'+(o.x-13)+'" y="'+(o.y+30)+'" width="26" height="18" rx="3" fill="url(#'+o.p+'-steel)" stroke="#39414a"/>'
    +(o.label?plate({p:o.p,x:o.x-70,y:o.y+56,w:140,text:o.label}):"")+'</g>';
    return s;
  }
  function decade(o){ /* four-dial decade resistance box, value shown on dials */
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="9" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="9" fill="url(#'+o.p+'-wood)" stroke="#4a3418" stroke-width="1.4"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+19)+'" text-anchor="middle" font-size="10.5" font-weight="800" fill="#3a2a12" letter-spacing="1">'+esc(o.label||"DECADE BOX")+'</text>';
    var digits=String(Math.round(o.value||0)).padStart(4,"0").slice(-4);
    for(var i=0;i<4;i++){var cx=o.x+o.w*(i+0.5)/4,cy=o.y+o.h/2+12;
      var a=(-135+27*(+digits[i]))*Math.PI/180;
      s+='<circle cx="'+n(cx)+'" cy="'+cy+'" r="24" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
      +'<line x1="'+n(cx)+'" y1="'+cy+'" x2="'+n(cx+Math.sin(a)*17)+'" y2="'+n(cy-Math.cos(a)*17)+'" stroke="#f5c542" stroke-width="3.4" stroke-linecap="round"/>'
      +'<text x="'+n(cx)+'" y="'+(cy+42)+'" text-anchor="middle" font-size="13" font-weight="800" fill="#3a2a12" font-family="ui-monospace,Menlo,Consolas,monospace">'+digits[i]+'</text>';}
    return s+'</g>';
  }
  function sheet(o){ /* conductive sheet, parallel plates, probe at fx,fy 0..1 */
    var s='<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="8" fill="#1d2b26" stroke="#3d5a4c" stroke-width="1.6"/>';
    for(var i=1;i<10;i++){var xx=o.x+o.w*i/10;
      s+='<line x1="'+n(xx)+'" y1="'+o.y+'" x2="'+n(xx)+'" y2="'+(o.y+o.h)+'" stroke="#2dd4a7" stroke-width="0.6" opacity="0.30"/>';}
    for(var j=1;j<7;j++){var yy=o.y+o.h*j/7;
      s+='<line x1="'+o.x+'" y1="'+n(yy)+'" x2="'+(o.x+o.w)+'" y2="'+n(yy)+'" stroke="#2dd4a7" stroke-width="0.6" opacity="0.30"/>';}
    s+='<rect x="'+(o.x+14)+'" y="'+(o.y+16)+'" width="12" height="'+(o.h-32)+'" rx="4" fill="url(#'+o.p+'-copper)" stroke="#5e3410"/>'
    +'<rect x="'+(o.x+o.w-26)+'" y="'+(o.y+16)+'" width="12" height="'+(o.h-32)+'" rx="4" fill="url(#'+o.p+'-steel)" stroke="#39414a"/>'
    +'<text x="'+(o.x+20)+'" y="'+(o.y+12)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#f5c542">+</text>'
    +'<text x="'+(o.x+o.w-20)+'" y="'+(o.y+12)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#d7dee6">−</text>';
    (o.marks||[]).forEach(function(m){
      s+='<circle cx="'+n(o.x+o.w*m[0])+'" cy="'+n(o.y+o.h*m[1])+'" r="4" fill="#f5c542" stroke="#7a5510"/>';});
    var px=o.x+o.w*Math.max(0,Math.min(1,o.fx||0.5)),py=o.y+o.h*Math.max(0,Math.min(1,o.fy==null?0.5:o.fy));
    s+='<line x1="'+n(px+34)+'" y1="'+n(py-64)+'" x2="'+n(px)+'" y2="'+n(py)+'" stroke="url(#'+o.p+'-steel)" stroke-width="5" stroke-linecap="round"/>'
    +'<rect x="'+n(px+26)+'" y="'+n(py-92)+'" width="17" height="40" rx="7" transform="rotate(28 '+n(px+34)+' '+n(py-64)+')" fill="#a34a38" stroke="#5e2418"/>'
    +'<circle cx="'+n(px)+'" cy="'+n(py)+'" r="6" fill="#f5c542" stroke="#7a5510" stroke-width="1.6"/></g>';
    return s;
  }
  function hydrometer(o){ /* float stem in a cylinder; density 1.10..1.30 */
    var frac=Math.max(0,Math.min(1,((o.value||1.2)-1.10)/0.20));
    var top=(o.y+34)-8-frac*37; /* surface line crosses the stem at the density tick */
    var s='<g><path d="M'+o.x+' '+o.y+' L'+o.x+' '+(o.y+o.h-12)+' Q'+o.x+' '+(o.y+o.h)+' '+(o.x+12)+' '+(o.y+o.h)+' L'+(o.x+o.w-12)+' '+(o.y+o.h)+' Q'+(o.x+o.w)+' '+(o.y+o.h)+' '+(o.x+o.w)+' '+(o.y+o.h-12)+' L'+(o.x+o.w)+' '+o.y+'" fill="url(#'+o.p+'-glass)" stroke="#cfeaf6" stroke-width="2"/>'
    +'<path d="M'+(o.x+3)+' '+(o.y+34)+' L'+(o.x+3)+' '+(o.y+o.h-10)+' Q'+(o.x+3)+' '+(o.y+o.h-3)+' '+(o.x+12)+' '+(o.y+o.h-3)+' L'+(o.x+o.w-12)+' '+(o.y+o.h-3)+' Q'+(o.x+o.w-3)+' '+(o.y+o.h-3)+' '+(o.x+o.w-3)+' '+(o.y+o.h-10)+' L'+(o.x+o.w-3)+' '+(o.y+34)+' Z" fill="#7a4a1e" opacity="0.75"/>'
    +'<rect x="'+(o.x+o.w/2-5)+'" y="'+n(top)+'" width="10" height="86" rx="5" fill="#eef1f3" stroke="#39414a"/>'
    +'<ellipse cx="'+(o.x+o.w/2)+'" cy="'+n(top+104)+'" rx="17" ry="24" fill="url(#'+o.p+'-glass)" stroke="#39414a"/>';
    for(var i=0;i<=10;i++){var yy=top+8+i*3.7,big=i%5===0;
      s+='<line x1="'+(o.x+o.w/2-5)+'" y1="'+n(yy)+'" x2="'+(o.x+o.w/2+(big?9:3))+'" y2="'+n(yy)+'" stroke="#39414a" stroke-width="'+(big?1.5:0.9)+'"/>';
      if(big)s+='<text x="'+(o.x+o.w/2+13)+'" y="'+n(yy+3.5)+'" font-size="9" font-weight="700" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">'+(1.10+i*0.02).toFixed(2)+'</text>';}
    s+='<line x1="'+(o.x+4)+'" y1="'+(o.y+34)+'" x2="'+(o.x+o.w-4)+'" y2="'+(o.y+34)+'" stroke="#f5c542" stroke-width="1.6" stroke-dasharray="5 4"/></g>';
    return s;
  }
  function avometer(o){ /* analogue ohmmeter: reversed nonlinear scale, frac=deflection */
    var cx=o.x+o.w/2,cy=o.y+o.h-40,R=Math.min(o.w/2-20,o.h-70);
    var frac=Math.max(0,Math.min(1,o.frac||0));
    var a=(-160+140*frac)*Math.PI/180;
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="12" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="12" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<rect x="'+(o.x+10)+'" y="'+(o.y+10)+'" width="'+(o.w-20)+'" height="'+(o.h-64)+'" rx="8" fill="#eef1f3" stroke="#39414a"/>';
    var marks=[0,1,2,3,5,7,10,15,20,30,50,70,100];
    marks.forEach(function(v){var f=15/(15+v);var t=(-160+140*f)*Math.PI/180;
      s+='<line x1="'+n(cx+Math.cos(t)*(R-10))+'" y1="'+n(cy+Math.sin(t)*(R-10))+'" x2="'+n(cx+Math.cos(t)*R)+'" y2="'+n(cy+Math.sin(t)*R)+'" stroke="#39414a" stroke-width="1.5"/>'
      +'<text x="'+n(cx+Math.cos(t)*(R-21))+'" y="'+n(cy+Math.sin(t)*(R-21)+3.5)+'" text-anchor="middle" font-size="9" font-weight="700" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">'+v+'</text>';});
    var ti=(-160)*Math.PI/180;
    s+='<line x1="'+n(cx+Math.cos(ti)*(R-10))+'" y1="'+n(cy+Math.sin(ti)*(R-10))+'" x2="'+n(cx+Math.cos(ti)*R)+'" y2="'+n(cy+Math.sin(ti)*R)+'" stroke="#39414a" stroke-width="1.5"/>'
      +'<text x="'+n(cx+Math.cos(ti)*(R-21))+'" y="'+n(cy+Math.sin(ti)*(R-21)+3.5)+'" text-anchor="middle" font-size="9" font-weight="700" fill="#39414a" font-family="ui-monospace,Menlo,Consolas,monospace">∞</text>';
    s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+n(cx+Math.cos(a)*(R-4))+'" y2="'+n(cy+Math.sin(a)*(R-4))+'" stroke="#c0392b" stroke-width="2.6" stroke-linecap="round"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="6" fill="#39414a" stroke="#10141a"/>'
    +'<text x="'+cx+'" y="'+(o.y+26)+'" text-anchor="middle" font-size="10.5" font-weight="800" fill="#39414a" letter-spacing="1">Ω SCALE</text>'
    +'<text x="'+cx+'" y="'+(o.y+o.h-14)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#d7dee6">'+esc(o.label||"AVOMETER")+'</text></g>';
    return s;
  }
  return {room:room,plate:plate,cable:cable,psu:psu,knob:knob,pads:pads,
    counter:counter,meterAnalog:meterAnalog,capturePad:capturePad,
    rulerH:rulerH,board:board,diodeComp:diodeComp,resistor:resistor,
    transistor:transistor,chip:chip,toggle:toggle,lamp:lamp,
    ldrComp:ldrComp,lampHead:lampHead,caliper:caliper,
    micrometer:micrometer,balanceDial:balanceDial,thermo:thermo,
    cylinder:cylinder,beaker:beaker,stopwatch:stopwatch,
    metalBar:metalBar,scope:scope,galv:galv,rheostat:rheostat,
    capacitor:capacitor,coil:coil,bulb:bulb,decade:decade,
    sheet:sheet,hydrometer:hydrometer,avometer:avometer};
})();
