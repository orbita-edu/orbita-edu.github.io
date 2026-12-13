
"use strict";
/* =====================================================================
   ORB_MODERN_KIT - realistic modern-physics apparatus kit
   (Modern physics retrofit, Exp 33, 34, 35, 37, 51, 53, 54, 55,
   56, 57, 58 and 60, 2026-12-12). One parameterised SVG component
   library shared by the twelve benches, mirroring ORB_ELEC_KIT:
   every component takes ONE options object and returns an SVG
   string in the 720x500 room, reusing the room gradients of the
   same scene prefix (EK.room(p) is drawn first). One light
   direction (upper left). Labels are the apparatus's own plates,
   English in both language modes.
     photocell(o)     evacuated photocell tube {p,cx,cy,on,col}
     filterWheel(o)   rotating source/filter wheel {p,cx,cy,r,ix,cols}
     beamTube(o)      e/m beam tube with circle {p,cx,cy,r,beamR,on}
     coilPair(o)      Helmholtz coil pair {p,cx,cy,r}
     fhTube(o)        Franck-Hertz tube in oven {p,x,y,w,h,on,glow}
     dischargeTube(o) hydrogen discharge tube {p,x,y,w,on}
     gratingTable(o)  spectrometer table + telescope arm
                      {p,cx,cy,r,angle,lines}
     xrayUnit(o)      X-ray tube housing {p,x,y,w,h,on,label}
     detectorArm(o)   goniometer arm + detector {p,cx,cy,r,angle,label}
     arcScale(o)      printed degree arc {p,cx,cy,r,from,to,step}
     dotScreen(o)     photon dot screen {p,x,y,w,h,dots,seed}
     ringScreen(o)    fluorescent ring screen {p,cx,cy,r,rings,on}
     cryostat(o)      cryostat vessel + sample {p,x,y,w,h,cold,lev}
     stmHead(o)       STM tip over atom lattice {p,x,y,gap,scan}
     cuvette(o)       scattering cuvette {p,x,y,w,h,on}
     polarizer(o)     analyser disc on degree scale {p,cx,cy,r,angle,label}
     targetBlock(o)   graphite/sample block {p,x,y,w,h,label}
   ===================================================================== */
window.ORB_MODERN_KIT=(function(){
  function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
  function n(v){return Math.round(v*10)/10;}
  function plate(p,x,y,w,text){
    return '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="20" rx="4" fill="url(#'+p+'-anod)" stroke="#0e1114"/>'
    +'<text x="'+(x+w/2)+'" y="'+(y+14)+'" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d7dee6">'+esc(text)+'</text></g>';
  }
  function photocell(o){
    var s='<g>';
    if(o.on)s+='<polygon points="'+(o.cx-190)+','+(o.cy-14)+' '+(o.cx-58)+','+(o.cy-30)+' '+(o.cx-58)+','+(o.cy+30)+' '+(o.cx-190)+','+(o.cy+14)+'" fill="'+(o.col||"#f5c542")+'" opacity="0.20"/>';
    s+='<circle cx="'+o.cx+'" cy="'+o.cy+'" r="62" fill="url(#'+o.p+'-glass)" stroke="#9fc6d8" stroke-width="2"/>'
    +'<circle cx="'+(o.cx-22)+'" cy="'+(o.cy-24)+'" r="16" fill="#ffffff" opacity="0.20"/>'
    +'<path d="M'+(o.cx-52)+' '+(o.cy-34)+' Q'+(o.cx-20)+' '+o.cy+' '+(o.cx-52)+' '+(o.cy+34)+'" fill="none" stroke="url(#'+o.p+'-copper)" stroke-width="9" stroke-linecap="round"/>'
    +'<line x1="'+(o.cx+30)+'" y1="'+(o.cy-26)+'" x2="'+(o.cx+30)+'" y2="'+(o.cy+26)+'" stroke="url(#'+o.p+'-steel)" stroke-width="4" stroke-linecap="round"/>'
    +'<line x1="'+(o.cx-44)+'" y1="'+(o.cy+40)+'" x2="'+(o.cx-44)+'" y2="'+(o.cy+86)+'" stroke="url(#'+o.p+'-steel)" stroke-width="4"/>'
    +'<line x1="'+(o.cx+30)+'" y1="'+(o.cy+26)+'" x2="'+(o.cx+30)+'" y2="'+(o.cy+86)+'" stroke="url(#'+o.p+'-steel)" stroke-width="4"/>'
    +'<rect x="'+(o.cx-58)+'" y="'+(o.cy+84)+'" width="104" height="16" rx="4" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>';
    if(o.on)for(var i=0;i<5;i++){
      var yy=o.cy-24+i*12;
      s+='<circle cx="'+n(o.cx-6+((i*17)%26))+'" cy="'+yy+'" r="2.6" fill="#7dd3fc" opacity="0.9"/>';}
    s+=plate(o.p,o.cx-80,o.cy+108,160,o.label||"PHOTOCELL")+'</g>';
    return s;
  }
  function filterWheel(o){
    var s='<g><circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+o.r+'" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>';
    var cols=o.cols||["#f5c542"];
    for(var i=0;i<cols.length;i++){
      var a=(-90+i*360/cols.length)*Math.PI/180;
      var x=o.cx+Math.cos(a)*(o.r-17),y=o.cy+Math.sin(a)*(o.r-17);
      s+='<circle cx="'+n(x)+'" cy="'+n(y)+'" r="12" fill="'+cols[i]+'" stroke="'+(i===o.ix?"#ffffff":"#0b0e11")+'" stroke-width="'+(i===o.ix?3:1.4)+'"/>';
    }
    s+='<circle cx="'+o.cx+'" cy="'+o.cy+'" r="13" fill="url(#'+o.p+'-alu)" stroke="#10141a"/>'
    +'<polygon points="'+o.cx+','+(o.cy-o.r-16)+' '+(o.cx-9)+','+(o.cy-o.r-2)+' '+(o.cx+9)+','+(o.cy-o.r-2)+'" fill="#f5c542" stroke="#0b0e11"/>';
    s+=plate(o.p,o.cx-84,o.cy+o.r+12,168,o.label||"FILTER WHEEL · TAP")+'</g>';
    return s;
  }
  function coilPair(o){
    var s='<g>';
    [-1,1].forEach(function(sg){
      var x=o.cx+sg*(o.r+34);
      s+='<ellipse cx="'+x+'" cy="'+o.cy+'" rx="17" ry="'+o.r+'" fill="none" stroke="url(#'+o.p+'-copper)" stroke-width="11"/>'
      +'<ellipse cx="'+x+'" cy="'+o.cy+'" rx="17" ry="'+o.r+'" fill="none" stroke="#5a3418" stroke-width="1.4" opacity="0.6"/>';
    });
    return s+'</g>';
  }
  function beamTube(o){
    var s='<g><circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+o.r+'" fill="url(#'+o.p+'-glass)" stroke="#9fc6d8" stroke-width="2"/>'
    +'<circle cx="'+(o.cx-o.r*0.4)+'" cy="'+(o.cy-o.r*0.45)+'" r="'+n(o.r*0.22)+'" fill="#ffffff" opacity="0.14"/>';
    if(o.on&&o.beamR>4){
      s+='<circle cx="'+o.cx+'" cy="'+n(o.cy-o.r+o.beamR+16)+'" r="'+n(o.beamR)+'" fill="none" stroke="#5ef2c0" stroke-width="3.4" opacity="0.95"/>'
      +'<circle cx="'+o.cx+'" cy="'+n(o.cy-o.r+o.beamR+16)+'" r="'+n(o.beamR)+'" fill="none" stroke="#5ef2c0" stroke-width="9" opacity="0.18"/>';
    }
    s+='<rect x="'+(o.cx-16)+'" y="'+(o.cy-o.r+2)+'" width="32" height="18" rx="4" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>'
    +'<circle cx="'+o.cx+'" cy="'+(o.cy-o.r+11)+'" r="4" fill="'+(o.on?"#ffcf5e":"#59636e")+'"/>';
    s+=plate(o.p,o.cx-92,o.cy+o.r+12,184,o.label||"e/m TUBE · HELMHOLTZ COILS")+'</g>';
    return s;
  }
  function fhTube(o){
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="12" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="12" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.5"/>'
    +'<rect x="'+(o.x+14)+'" y="'+(o.y+14)+'" width="'+(o.w-28)+'" height="'+(o.h-52)+'" rx="9" fill="#1a1208" stroke="#39414a"/>';
    if(o.on)s+='<ellipse cx="'+(o.x+o.w/2)+'" cy="'+(o.y+(o.h-52)/2+14)+'" rx="'+(o.w/2-34)+'" ry="'+((o.h-52)/2-12)+'" fill="url(#'+o.p+'-glow)" opacity="'+n(0.35+0.6*(o.glow||0))+'"/>';
    s+='<circle cx="'+(o.x+o.w/2)+'" cy="'+(o.y+(o.h-52)/2+14)+'" r="34" fill="url(#'+o.p+'-glass)" stroke="#9fc6d8" stroke-width="1.8"/>'
    +'<line x1="'+(o.x+o.w/2-20)+'" y1="'+(o.y+(o.h-52)/2+14)+'" x2="'+(o.x+o.w/2+20)+'" y2="'+(o.y+(o.h-52)/2+14)+'" stroke="url(#'+o.p+'-steel)" stroke-width="3"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h-14)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#d7dee6" letter-spacing="1">'+esc(o.label||"Hg TUBE · OVEN")+'</text></g>';
    return s;
  }
  function dischargeTube(o){
    var s='<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="54" rx="10" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>';
    if(o.on)s+='<rect x="'+(o.x+16)+'" y="'+(o.y+19)+'" width="'+(o.w-32)+'" height="16" rx="8" fill="#ff5e7a" opacity="0.85"/>'
    +'<rect x="'+(o.x+16)+'" y="'+(o.y+19)+'" width="'+(o.w-32)+'" height="16" rx="8" fill="url(#'+o.p+'-glow)" opacity="0.5"/>';
    else s+='<rect x="'+(o.x+16)+'" y="'+(o.y+19)+'" width="'+(o.w-32)+'" height="16" rx="8" fill="#39414a"/>';
    s+='<rect x="'+(o.x+8)+'" y="'+(o.y+12)+'" width="10" height="30" rx="3" fill="url(#'+o.p+'-steel)"/>'
    +'<rect x="'+(o.x+o.w-18)+'" y="'+(o.y+12)+'" width="10" height="30" rx="3" fill="url(#'+o.p+'-steel)"/>';
    s+=plate(o.p,o.x+o.w/2-92,o.y+62,184,o.label||"HYDROGEN DISCHARGE TUBE")+'</g>';
    return s;
  }
  function gratingTable(o){
    var a=(o.angle||0)*Math.PI/180;
    var tx=o.cx+Math.sin(a)*o.r,ty=o.cy-Math.cos(a)*o.r;
    var s='<g><circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+o.r+'" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.5"/>';
    for(var d=0;d<360;d+=10){
      var t=d*Math.PI/180,big=d%30===0;
      s+='<line x1="'+n(o.cx+Math.sin(t)*(o.r-(big?15:9)))+'" y1="'+n(o.cy-Math.cos(t)*(o.r-(big?15:9)))+'" x2="'+n(o.cx+Math.sin(t)*o.r)+'" y2="'+n(o.cy-Math.cos(t)*o.r)+'" stroke="#9fb0bd" stroke-width="'+(big?1.7:0.9)+'"/>';
      if(big)s+='<text x="'+n(o.cx+Math.sin(t)*(o.r-27))+'" y="'+n(o.cy-Math.cos(t)*(o.r-27)+3.5)+'" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c9d4de" font-family="ui-monospace,Menlo,Consolas,monospace">'+d+'</text>';
    }
    s+='<rect x="'+(o.cx-30)+'" y="'+(o.cy-8)+'" width="60" height="16" rx="3" fill="url(#'+o.p+'-glass)" stroke="#9fc6d8" transform="rotate(24 '+o.cx+' '+o.cy+')"/>';
    for(var i=-2;i<=2;i++)
      s+='<line x1="'+(o.cx+i*9-14)+'" y1="'+(o.cy+6)+'" x2="'+(o.cx+i*9+14)+'" y2="'+(o.cy-6)+'" stroke="#7dd3fc" stroke-width="1" opacity="0.7"/>';
    s+='<line x1="'+o.cx+'" y1="'+o.cy+'" x2="'+n(tx)+'" y2="'+n(ty)+'" stroke="url(#'+o.p+'-steel)" stroke-width="13" stroke-linecap="round"/>'
    +'<circle cx="'+n(tx)+'" cy="'+n(ty)+'" r="15" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
    +'<circle cx="'+n(tx)+'" cy="'+n(ty)+'" r="7" fill="#0d2b22" stroke="#39414a"/>'
    +'<circle cx="'+o.cx+'" cy="'+o.cy+'" r="9" fill="url(#'+o.p+'-alu)" stroke="#10141a"/>';
    (o.lines||[]).forEach(function(ln){
      var t2=ln.angle*Math.PI/180;
      var x2=o.cx+Math.sin(t2)*(o.r-44),y2=o.cy-Math.cos(t2)*(o.r-44);
      s+='<line x1="'+o.cx+'" y1="'+o.cy+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+ln.col+'" stroke-width="2.4" opacity="'+(ln.on?0.95:0.35)+'"/>';
    });
    s+=plate(o.p,o.cx-104,o.cy+o.r+12,208,o.label||"GRATING TABLE · DRAG TELESCOPE")+'</g>';
    return s;
  }
  function xrayUnit(o){
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="10" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="10" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
    +'<rect x="'+(o.x+8)+'" y="'+(o.y+8)+'" width="'+(o.w-16)+'" height="22" rx="4" fill="url(#'+o.p+'-anod)"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+23)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4" letter-spacing="1">'+esc(o.label||"X-RAY TUBE")+'</text>'
    +'<circle cx="'+(o.x+o.w/2)+'" cy="'+(o.y+o.h/2+12)+'" r="24" fill="url(#'+o.p+'-epoxy)" stroke="#0b0e11"/>'
    +'<circle cx="'+(o.x+o.w/2)+'" cy="'+(o.y+o.h/2+12)+'" r="9" fill="'+(o.on?"#7dd3fc":"#39414a")+'"/>';
    if(o.on)s+='<circle cx="'+(o.x+o.w/2)+'" cy="'+(o.y+o.h/2+12)+'" r="34" fill="url(#'+o.p+'-glow)" opacity="0.55"/>';
    s+='<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h-10)+'" text-anchor="middle" font-size="10" font-weight="800" fill="#39414a">'+(o.on?"RADIATION ON":"TAP TO SWITCH")+'</text></g>';
    return s;
  }
  function arcScale(o){
    var s='<g>';
    for(var d=o.from;d<=o.to+1e-9;d+=o.step){
      var t=d*Math.PI/180,big=Math.abs(d/(o.step*5)-Math.round(d/(o.step*5)))<1e-9;
      s+='<line x1="'+n(o.cx+Math.sin(t)*(o.r-(big?15:9)))+'" y1="'+n(o.cy-Math.cos(t)*(o.r-(big?15:9)))+'" x2="'+n(o.cx+Math.sin(t)*o.r)+'" y2="'+n(o.cy-Math.cos(t)*o.r)+'" stroke="#9fb0bd" stroke-width="'+(big?1.7:0.9)+'"/>';
      if(big)s+='<text x="'+n(o.cx+Math.sin(t)*(o.r-27))+'" y="'+n(o.cy-Math.cos(t)*(o.r-27)+3.5)+'" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c9d4de" font-family="ui-monospace,Menlo,Consolas,monospace">'+Math.round(d)+'</text>';
    }
    return s+'</g>';
  }
  function detectorArm(o){
    var a=(o.angle||0)*Math.PI/180;
    var tx=o.cx+Math.sin(a)*o.r,ty=o.cy-Math.cos(a)*o.r;
    var s='<g><line x1="'+o.cx+'" y1="'+o.cy+'" x2="'+n(tx)+'" y2="'+n(ty)+'" stroke="url(#'+o.p+'-steel)" stroke-width="11" stroke-linecap="round"/>'
    +'<rect x="'+n(tx-27)+'" y="'+n(ty-21)+'" width="54" height="42" rx="7" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.4" transform="rotate('+n(o.angle||0)+' '+n(tx)+' '+n(ty)+')"/>'
    +'<circle cx="'+n(tx)+'" cy="'+n(ty)+'" r="8" fill="'+(o.on?"#5ef2c0":"#39414a")+'" stroke="#0b0e11"/>'
    +'<circle cx="'+o.cx+'" cy="'+o.cy+'" r="10" fill="url(#'+o.p+'-alu)" stroke="#10141a"/>';
    if(o.label)s+=plate(o.p,tx-62,ty+30,124,o.label);
    return s+'</g>';
  }
  function dotScreen(o){
    var s='<g><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="8" fill="#0a1418" stroke="#39414a" stroke-width="1.6"/>';
    var seed=o.seed||7;
    function rnd(i){var h=Math.sin(seed*127.1+i*311.7)*43758.5453;return h-Math.floor(h);}
    var count=Math.min(o.dots||0,900),placed=0;
    for(var i=0;placed<count&&i<count*8;i++){
      var u=rnd(i),v=rnd(i+9000);
      /* double-slit envelope: cos^2 fringes inside sinc envelope */
      var x01=0.5+(u-0.5)*0.92;
      var env=Math.exp(-Math.pow((x01-0.5)/0.30,2));
      var fringe=Math.pow(Math.cos((x01-0.5)*Math.PI*2*(o.fringes||7)),2);
      if(v>0.02+0.98*env*fringe)continue;
      placed++;
      s+='<circle cx="'+n(o.x+x01*o.w)+'" cy="'+n(o.y+8+rnd(i+18000)*(o.h-16))+'" r="1.7" fill="#a7f3d0" opacity="0.9"/>';
    }
    s+=plate(o.p,o.x+o.w/2-86,o.y+o.h+10,172,o.label||"DETECTOR SCREEN")+'</g>';
    return s;
  }
  function ringScreen(o){
    var s='<g><circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+o.r+'" fill="#0a1a14" stroke="#39414a" stroke-width="2"/>'
    +'<circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+n(o.r*0.94)+'" fill="none" stroke="#1d3a2e" stroke-width="1.4"/>';
    (o.rings||[]).forEach(function(rg){
      if(rg.r>2&&rg.r<o.r-4)
        s+='<circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+n(rg.r)+'" fill="none" stroke="#5ef2c0" stroke-width="'+(rg.w||3)+'" opacity="'+(o.on?0.92:0.15)+'"/>';
    });
    s+='<circle cx="'+o.cx+'" cy="'+o.cy+'" r="4" fill="'+(o.on?"#a7f3d0":"#39414a")+'"/>';
    s+=plate(o.p,o.cx-92,o.cy+o.r+12,184,o.label||"FLUORESCENT SCREEN")+'</g>';
    return s;
  }
  function cryostat(o){
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="16" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="16" fill="url(#'+o.p+'-alu)" stroke="#10141a" stroke-width="1.5"/>'
    +'<rect x="'+(o.x+16)+'" y="'+(o.y+18)+'" width="'+(o.w-32)+'" height="'+(o.h-70)+'" rx="12" fill="#0d2b3a" stroke="#39414a"/>';
    if(o.cold)for(var i=0;i<7;i++)
      s+='<path d="M'+(o.x+30+i*(o.w-60)/6)+' '+(o.y+o.h-58)+' q6 -16 0 -30 q-6 -14 0 -26" fill="none" stroke="#bfe3f2" stroke-width="2.4" opacity="0.55" stroke-linecap="round"/>';
    var ly=o.y+o.h-96-(o.lev||0)*34;
    s+='<rect x="'+(o.x+o.w/2-44)+'" y="'+n(ly)+'" width="88" height="17" rx="5" fill="url(#'+o.p+'-epoxy)" stroke="#0b0e11"/>'
    +'<rect x="'+(o.x+o.w/2-30)+'" y="'+(o.y+o.h-72)+'" width="60" height="15" rx="4" fill="url(#'+o.p+'-copper)" stroke="#5a3418"/>'
    +'<text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h-16)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#39414a" letter-spacing="1">'+esc(o.label||"CRYOSTAT")+'</text></g>';
    return s;
  }
  function stmHead(o){
    var s='<g>';
    for(var r=0;r<3;r++)for(var c=0;c<9;c++){
      var ax=o.x+c*34+(r%2)*17,ay=o.y+118+r*26;
      s+='<circle cx="'+ax+'" cy="'+ay+'" r="13" fill="url(#'+o.p+'-alu)" stroke="#10141a" opacity="'+(1-r*0.22)+'"/>';
    }
    var tipX=o.x+4*34+(o.scan||0),tipY=o.y+118-(o.gap||40);
    s+='<polygon points="'+(tipX-15)+','+(tipY-86)+' '+(tipX+15)+','+(tipY-86)+' '+tipX+','+tipY+'" fill="url(#'+o.p+'-steel)" stroke="#10141a" stroke-width="1.3"/>'
    +'<rect x="'+(tipX-30)+'" y="'+(tipY-116)+'" width="60" height="32" rx="6" fill="url(#'+o.p+'-anod)" stroke="#0b0e11"/>';
    if(o.on)s+='<line x1="'+tipX+'" y1="'+tipY+'" x2="'+tipX+'" y2="'+(o.y+104)+'" stroke="#f5c542" stroke-width="2" stroke-dasharray="3 4" opacity="0.9"/>';
    s+=plate(o.p,o.x+52,o.y+196,190,o.label||"STM TIP · SURFACE ATOMS")+'</g>';
    return s;
  }
  function cuvette(o){
    var s='<g>';
    if(o.on)s+='<polygon points="'+(o.x-120)+','+(o.y+44)+' '+o.x+','+(o.y+36)+' '+o.x+','+(o.y+58)+' '+(o.x-120)+','+(o.y+52)+'" fill="#ff5e5e" opacity="0.35"/>';
    s+='<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="7" fill="url(#'+o.p+'-glass)" stroke="#9fc6d8" stroke-width="1.8"/>'
    +'<rect x="'+(o.x+5)+'" y="'+(o.y+16)+'" width="'+(o.w-10)+'" height="'+(o.h-22)+'" rx="5" fill="#7db8dd" opacity="0.34"/>';
    if(o.on)for(var i=0;i<16;i++){
      var px=o.x+10+((i*37)%(o.w-20)),py=o.y+24+((i*53)%(o.h-40));
      s+='<circle cx="'+px+'" cy="'+py+'" r="2.4" fill="#e8f6ff" opacity="0.85"/>';}
    s+=plate(o.p,o.x+o.w/2-76,o.y+o.h+10,152,o.label||"NANOPARTICLE CUVETTE")+'</g>';
    return s;
  }
  function polarizer(o){
    var s='<g><circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+o.r+'" fill="url(#'+o.p+'-anod)" stroke="#0b0e11" stroke-width="1.5"/>';
    for(var d=0;d<360;d+=15){
      var t=d*Math.PI/180,big=d%45===0;
      s+='<line x1="'+n(o.cx+Math.sin(t)*(o.r-(big?14:8)))+'" y1="'+n(o.cy-Math.cos(t)*(o.r-(big?14:8)))+'" x2="'+n(o.cx+Math.sin(t)*o.r)+'" y2="'+n(o.cy-Math.cos(t)*o.r)+'" stroke="#9fb0bd" stroke-width="'+(big?1.7:0.9)+'"/>';
      if(big)s+='<text x="'+n(o.cx+Math.sin(t)*(o.r-25))+'" y="'+n(o.cy-Math.cos(t)*(o.r-25)+3.5)+'" text-anchor="middle" font-size="9" font-weight="700" fill="#c9d4de" font-family="ui-monospace,Menlo,Consolas,monospace">'+d+'</text>';
    }
    var a=(o.angle||0)*Math.PI/180;
    s+='<circle cx="'+o.cx+'" cy="'+o.cy+'" r="'+n(o.r-34)+'" fill="url(#'+o.p+'-glass)" stroke="#9fc6d8" stroke-width="1.6"/>';
    for(var k=-3;k<=3;k++){
      var off=k*11,ox=Math.cos(a)*off,oy=Math.sin(a)*off;
      s+='<line x1="'+n(o.cx+ox-Math.sin(a)*(o.r-40))+'" y1="'+n(o.cy+oy+Math.cos(a)*(o.r-40))+'" x2="'+n(o.cx+ox+Math.sin(a)*(o.r-40))+'" y2="'+n(o.cy+oy-Math.cos(a)*(o.r-40))+'" stroke="#7dd3fc" stroke-width="1.6" opacity="0.75"/>';
    }
    s+='<polygon points="'+n(o.cx+Math.sin(a)*(o.r+13))+','+n(o.cy-Math.cos(a)*(o.r+13))+' '+n(o.cx+Math.sin(a)*(o.r-2)-8)+','+n(o.cy-Math.cos(a)*(o.r-2))+' '+n(o.cx+Math.sin(a)*(o.r-2)+8)+','+n(o.cy-Math.cos(a)*(o.r-2))+'" fill="#f5c542" stroke="#0b0e11"/>';
    s+=plate(o.p,o.cx-62,o.cy+o.r+12,124,o.label||"ANALYSER")+'</g>';
    return s;
  }
  function targetBlock(o){
    var s='<g><rect x="'+(o.x+3)+'" y="'+(o.y+4)+'" width="'+o.w+'" height="'+o.h+'" rx="6" fill="#000" opacity="0.3"/>'
    +'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="6" fill="url(#'+o.p+'-epoxy)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<rect x="'+(o.x+6)+'" y="'+(o.y+5)+'" width="'+(o.w-18)+'" height="6" rx="3" fill="#ffffff" opacity="0.18"/>';
    s+=plate(o.p,o.x+o.w/2-62,o.y+o.h+10,124,o.label||"TARGET")+'</g>';
    return s;
  }
  return {photocell:photocell,filterWheel:filterWheel,coilPair:coilPair,
    beamTube:beamTube,fhTube:fhTube,dischargeTube:dischargeTube,
    gratingTable:gratingTable,xrayUnit:xrayUnit,arcScale:arcScale,
    detectorArm:detectorArm,dotScreen:dotScreen,ringScreen:ringScreen,
    cryostat:cryostat,stmHead:stmHead,cuvette:cuvette,
    polarizer:polarizer,targetBlock:targetBlock,plate:plate};
})();
