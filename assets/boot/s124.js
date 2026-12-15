
"use strict";
/* =====================================================================
   ORBITA HEAT EQUIPMENT KIT (shared drawn-equipment library,
   Heat Specialty Batch 1, 2026-12-11). The heat benches inherit
   the optics standard: one library of realistic, parameterised
   SVG components in the same art direction as ORB_OPTICS_KIT
   (key light upper left, brushed aluminium, black anodised
   metal, glass with a white glint, engraved labels only, no SVG
   filters), extended into heat hardware: thermometer with
   magnified scale strip, calorimeter in its insulation jacket
   with stirrer and immersion heater, heater power supply with
   analog voltmeter and ammeter, steam generator with pressure
   gauge and valve wheel, dial balance, dial gauge, Bourdon
   pressure gauge, gas syringe with piston, graduated cylinder
   with magnified strip, stopwatch unit, control knob, rocker
   switch and step pads. The library is the global ORB_HEAT_KIT,
   also published as window.ORB_HEAT_KIT; bench modules must
   call it, never copy it. Sample selection is never drawn in a
   scene: it lives in the dock sample popover and the glass side
   menu only, so no kit component draws a sample tray.
   Every component takes one options object and returns an SVG
   string. Common options: p = gradient-id prefix (call
   HK.defs(p) once per scene), x/y = anchor in scene units,
   on = powered state where the hardware has one, label =
   engraved text. Hit areas are the caller's: each component
   documents the rectangle its drawing occupies.
   ===================================================================== */
const ORB_HEAT_KIT=(()=>{
  const n=v=>Math.round(v*10)/10;
  const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  function defs(p){
    p=p||"hk";
    return `<defs>
    <linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e353f"/><stop offset=".62" stop-color="#22272f"/><stop offset="1" stop-color="#1b1f26"/></linearGradient>
    <linearGradient id="${p}-bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a414b"/><stop offset=".08" stop-color="#2c323b"/><stop offset="1" stop-color="#20242b"/></linearGradient>
    <radialGradient id="${p}-pool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f2e2cf" stop-opacity=".13"/><stop offset="1" stop-color="#f2e2cf" stop-opacity="0"/></radialGradient>
    <linearGradient id="${p}-alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3ccd5"/><stop offset=".28" stop-color="#98a3ae"/><stop offset=".55" stop-color="#78828d"/><stop offset="1" stop-color="#565f6a"/></linearGradient>
    <linearGradient id="${p}-aluFace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8794"/><stop offset=".18" stop-color="#5d6672"/><stop offset="1" stop-color="#39414b"/></linearGradient>
    <linearGradient id="${p}-anod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a525c"/><stop offset=".16" stop-color="#2e343c"/><stop offset="1" stop-color="#191d23"/></linearGradient>
    <linearGradient id="${p}-anodSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#232830"/><stop offset="1" stop-color="#12151a"/></linearGradient>
    <linearGradient id="${p}-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d7784"/><stop offset=".35" stop-color="#d3dbe3"/><stop offset=".62" stop-color="#9aa6b2"/><stop offset="1" stop-color="#59636e"/></linearGradient>
    <linearGradient id="${p}-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fb2cf" stop-opacity=".45"/><stop offset=".38" stop-color="#e6f3fa" stop-opacity=".75"/><stop offset=".72" stop-color="#a9cade" stop-opacity=".55"/><stop offset="1" stop-color="#6f9fbc" stop-opacity=".45"/></linearGradient>
    <linearGradient id="${p}-dial" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0ead8"/><stop offset="1" stop-color="#ddd3ba"/></linearGradient>
    <radialGradient id="${p}-knob" cx=".36" cy=".32" r=".85"><stop offset="0" stop-color="#8b96a1"/><stop offset=".55" stop-color="#454e59"/><stop offset="1" stop-color="#22272f"/></radialGradient>
    <linearGradient id="${p}-copper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8a06a"/><stop offset=".3" stop-color="#c97a45"/><stop offset=".62" stop-color="#a55a30"/><stop offset="1" stop-color="#7c3f20"/></linearGradient>
    <linearGradient id="${p}-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd28a"/><stop offset=".3" stop-color="#c9a854"/><stop offset=".62" stop-color="#a3823c"/><stop offset="1" stop-color="#75602a"/></linearGradient>
    <linearGradient id="${p}-iron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b939c"/><stop offset=".3" stop-color="#5d656e"/><stop offset=".62" stop-color="#454d55"/><stop offset="1" stop-color="#2e343b"/></linearGradient>
    <linearGradient id="${p}-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc4e8" stop-opacity=".75"/><stop offset="1" stop-color="#2f7fb8" stop-opacity=".85"/></linearGradient>
    <linearGradient id="${p}-jacket" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d5a56"/><stop offset=".3" stop-color="#5d7d77"/><stop offset=".6" stop-color="#46655f"/><stop offset="1" stop-color="#2f4742"/></linearGradient>
    <linearGradient id="${p}-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a7850"/><stop offset=".5" stop-color="#86643f"/><stop offset="1" stop-color="#6f5233"/></linearGradient>
    <radialGradient id="${p}-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb63e" stop-opacity=".8"/><stop offset=".45" stop-color="#f07f2e" stop-opacity=".32"/><stop offset="1" stop-color="#f07f2e" stop-opacity="0"/></radialGradient>
    </defs>`;
  }
  function shadow(cx,cy,rx,op){
    return `<ellipse cx="${n(cx+rx*.07)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(Math.min(9,Math.max(2.4,rx*.11)))}" fill="#000" opacity="${op==null?.34:op}"/>`;
  }
  /* The room: wall, light pool, bench surface. 720 x 500 scene,
     bench top at benchY (default 404). */
 /* Arena room art (2026-12-15): light cone from above, bench front shading, contact shadow band, vignette. Geometry unchanged. */
  function room(o){
    o=o||{};const p=o.p||"hk",by=o.benchY||404;
    return `<rect x="0" y="0" width="720" height="500" fill="url(#${p}-wall)"/>
   <ellipse cx="360" cy="190" rx="350" ry="200" fill="url(#${p}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="${by}" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="${by}" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="${by}" width="720" height="${500-by}" fill="url(#${p}-bench)"/>
   <rect x="0" y="${by}" width="720" height="3" fill="#59636e" opacity=".7"/>
   <defs><radialGradient id="${p}-vig" cx=".5" cy=".42" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient><linearGradient id="${p}-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8" stop-opacity=".13"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient><linearGradient id="${p}-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient></defs>
   <polygon points="190,0 530,0 660,${by} 60,${by}" fill="url(#${p}-cone)"/>
   <rect x="0" y="0" width="720" height="6" fill="#5ef2c0" opacity=".14"/>
   <rect x="0" y="${by}" width="720" height="${500-by}" fill="url(#${p}-front)"/>
   <ellipse cx="360" cy="${by+16}" rx="330" ry="13" fill="#000" opacity=".30"/>
   <rect x="0" y="${by+3}" width="720" height="2" fill="#d7e6f2" opacity=".28"/>
   <rect width="720" height="500" fill="url(#${p}-vig)"/>`;
  }
  function plate(o){
    const w=o.w||84,h=o.h||18;
    return `<g><rect x="${n(o.x-w/2)}" y="${n(o.y-h/2)}" width="${n(w)}" height="${n(h)}" rx="3" fill="#14181d" stroke="#4a545f" stroke-width=".9"/><rect x="${n(o.x-w/2+1.5)}" y="${n(o.y-h/2+1.5)}" width="${n(w-3)}" height="${n(h-3)}" rx="2" fill="none" stroke="#ffffff" stroke-opacity=".07"/><text x="${n(o.x)}" y="${n(o.y+3.4)}" text-anchor="middle" font-size="${o.fs||9.5}" font-weight="700" letter-spacing=".6" fill="${o.col||"#d7dee6"}">${esc(o.label||"")}</text></g>`;
  }
  function screw(x,y,r,angle,p){
    r=r||2.6;
    return `<g><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${p||"hk"}-knob)" stroke="#0e1114" stroke-width=".7"/><line x1="${n(x-r*.72)}" y1="${n(y)}" x2="${n(x+r*.72)}" y2="${n(y)}" stroke="#14181d" stroke-width="1" transform="rotate(${angle||35} ${n(x)} ${n(y)})"/></g>`;
  }
  /* Steam wisps above a hot surface. phase in seconds (caller
     passes performance.now()/1000); strength 0..1. */
  function steam(o){
    const ph=o.phase||0,st=o.strength==null?.6:o.strength;
    return (o.xs||[0]).map((x,i)=>{
      const oy=(Math.sin(ph*1.4+i*2.2)*3).toFixed(1);
      const op=(st*(0.6+0.4*Math.sin(ph*1.4+i*2.2))).toFixed(2);
      const h=o.h||44;
      return `<path d="M${x} ${o.y} q8 ${-h*.3} 0 ${-h*.58} q-8 ${-h*.28} 0 ${-h*.42}" fill="none" stroke="#cfdde6" stroke-width="3.2" stroke-linecap="round" opacity="${op}" transform="translate(0 ${oy})"/>`;
    }).join("");
  }
  /* Thermometer with magnified scale strip. Anchor: tube centre
     x; scale from top (tMax) to bot (tMin), value in degrees.
     strip:{x,w,win} draws the magnified window beside it whose
     red line stands exactly at the value; the strip label sits
     on a plate above the strip so it can never clip. Occupies
     x-34..x+34 plus the strip rectangle. */
  function thermometer(o){
    const p=o.p||"hk",x=o.x,top=o.top,bot=o.bot;
    const tMin=o.tMin==null?-10:o.tMin,tMax=o.tMax==null?110:o.tMax;
    const v=Math.max(tMin,Math.min(tMax,o.value));
    const yOf=t=>bot-(t-tMin)*(bot-top)/(tMax-tMin);
    let ticks="";
    const step=o.step||1,numEvery=o.numEvery||10;
    for(let t=tMin;t<=tMax+1e-9;t+=step){
      const y=yOf(t),isNum=Math.abs(t/numEvery-Math.round(t/numEvery))<1e-9;
      const is5=Math.abs(t/5-Math.round(t/5))<1e-9;
      ticks+=`<line x1="${n(x+8)}" y1="${n(y)}" x2="${n(x+8+(isNum?11:is5?8:5))}" y2="${n(y)}" stroke="#39414b" stroke-width="${isNum?1.3:.8}"/>`;
      if(isNum)ticks+=`<text x="${n(x+23)}" y="${n(y+3.5)}" font-size="9.5" fill="#39414b" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.round(t)}</text>`;
    }
    const cTop=yOf(v),bulbY=bot+14;
    let s=`<g>
   <rect x="${n(x-15)}" y="${n(top-10)}" width="46" height="${n(bot-top+38)}" rx="8" fill="url(#${p}-dial)" stroke="#0e1114" stroke-width="1.1"/>
   <rect x="${n(x-5)}" y="${n(top-4)}" width="10" height="${n(bot-top+10)}" rx="5" fill="url(#${p}-glass)" stroke="#5d6b78" stroke-width=".8"/>
   <rect x="${n(x-2.2)}" y="${n(cTop)}" width="4.4" height="${n(bulbY-cTop)}" fill="#d43a2f"/>
   <circle cx="${n(x)}" cy="${n(bulbY)}" r="10" fill="url(#${p}-glass)" stroke="#5d6b78" stroke-width=".9"/><circle cx="${n(x)}" cy="${n(bulbY)}" r="6" fill="#d43a2f"/>
   ${ticks}
   <text x="${n(x+8)}" y="${n(top-16)}" text-anchor="middle" font-size="10" font-weight="700" fill="#d7dee6">${esc(o.label||"°C")}</text>
  </g>`;
    if(o.strip){
      const S=o.strip,win=S.win||6,h=bot-top;
      const sY=val=>top+h/2-(val-o.value)*(h/(2*win));
      let st="";
      for(let d=-win;d<=win;d++){
        const val=Math.round(o.value)+d,y=sY(val);
        if(y<top+3||y>bot-3)continue;
        st+=`<line x1="${n(S.x+S.w-13)}" y1="${n(y)}" x2="${n(S.x+S.w-2)}" y2="${n(y)}" stroke="#39414b" stroke-width="1.2"/><text x="${n(S.x+3)}" y="${n(y+3.5)}" font-size="9.5" fill="#39414b" font-family="ui-monospace,Menlo,Consolas,monospace">${val}</text>`;
      }
      s+=`<g>
   <rect x="${n(S.x)}" y="${n(top)}" width="${n(S.w)}" height="${n(h)}" rx="6" fill="url(#${p}-dial)" stroke="#0e1114" stroke-width="1.1"/>
   ${st}
   <line x1="${n(S.x+2)}" y1="${n(sY(o.value))}" x2="${n(S.x+S.w-2)}" y2="${n(sY(o.value))}" stroke="#d43a2f" stroke-width="2.4"/>
   ${plate({x:S.x+S.w/2,y:top-16,w:Math.max(64,S.w+22),h:16,label:S.label||"×",fs:8.5})}
  </g>`;
    }
    return s;
  }
  /* Analog panel meter: cream dial, ticks, numerals, needle.
     Anchor: centre (cx,cy), radius r; value in [min,max]. */
  function analogMeter(o){
    const p=o.p||"hk",cx=o.cx,cy=o.cy,r=o.r||44;
    const min=o.min||0,max=o.max||100;
    const frac=Math.max(0,Math.min(1,(o.value-min)/(max-min)));
    const pt=(f,rr)=>{const a=(-120+240*f)*Math.PI/180;return [cx+rr*Math.sin(a),cy-rr*Math.cos(a)];};
    let ticks="";
    const div=o.div||10;
    for(let i=0;i<=div;i++){
      const f=i/div,maj=i% (o.majEvery||2)===0;
      const p1=pt(f,r-3),p2=pt(f,r-(maj?13:8));
      ticks+=`<line x1="${n(p1[0])}" y1="${n(p1[1])}" x2="${n(p2[0])}" y2="${n(p2[1])}" stroke="#39414b" stroke-width="${maj?1.4:.8}"/>`;
      if(maj){const pn=pt(f,r-23);const val=min+(max-min)*f;
        ticks+=`<text x="${n(pn[0])}" y="${n(pn[1]+3.5)}" text-anchor="middle" font-size="9" fill="#39414b" font-family="ui-monospace,Menlo,Consolas,monospace">${o.fmt?o.fmt(val):Math.round(val)}</text>`;}
    }
    const nd=pt(frac,r-16),tl=pt(frac,-11);
    return `<g>
   <circle cx="${n(cx+2)}" cy="${n(cy+3)}" r="${n(r+4)}" fill="#000" opacity=".35"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r+4)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.2"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#${p}-dial)" stroke="#0e1114" stroke-width="1"/>
   ${ticks}
   <text x="${n(cx)}" y="${n(cy+r*.52)}" text-anchor="middle" font-size="10" font-weight="700" fill="#39414b">${esc(o.unit||"")}</text>
   ${o.label?`<text x="${n(cx)}" y="${n(cy-r*.42)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#6d7784">${esc(o.label)}</text>`:""}
   <line x1="${n(tl[0])}" y1="${n(tl[1])}" x2="${n(nd[0])}" y2="${n(nd[1])}" stroke="#c22f24" stroke-width="2.2" stroke-linecap="round"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="4.5" fill="#2c333c" stroke="#0e1114" stroke-width=".8"/>
   <path d="M ${n(cx-r*.62)} ${n(cy-r*.55)} Q ${n(cx-r*.2)} ${n(cy-r*.92)} ${n(cx+r*.4)} ${n(cy-r*.8)}" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
  }
  /* Rocker switch on a panel. Anchor: centre (x,y), w/h size. */
  function rocker(o){
    const p=o.p||"hk",w=o.w||42,h=o.h||54;
    return `<g>
   <rect x="${n(o.x-w/2)}" y="${n(o.y-h/2)}" width="${n(w)}" height="${n(h)}" rx="6" fill="#0f1518" stroke="#5d6b78" stroke-width="1.2"/>
   <g transform="rotate(${o.on?-11:11} ${n(o.x)} ${n(o.y)})">
     <rect x="${n(o.x-w/2+5)}" y="${n(o.y-h/2+5)}" width="${n(w-10)}" height="${n(h-10)}" rx="4" fill="url(#${p}-aluFace)" stroke="#10151a" stroke-width="1"/>
     <rect x="${n(o.x-w/2+8)}" y="${n(o.y-h/2+8)}" width="${n(w-16)}" height="5" rx="2.5" fill="${o.on?"#2fd4a7":"#79838a"}"/>
     <rect x="${n(o.x-w/2+8)}" y="${n(o.y+h/2-13)}" width="${n(w-16)}" height="5" rx="2.5" fill="${o.on?"#79838a":"#e0483e"}"/>
   </g>
  </g>`;
  }
  /* Step / action pad button. Anchor: top-left (x,y), w/h. */
  function pad(o){
    const fill=o.fill||"#46525b";
    return `<g>
   <rect x="${n(o.x)}" y="${n(o.y+3)}" width="${n(o.w)}" height="${n(o.h)}" rx="9" fill="#000" opacity=".35"/>
   <rect x="${n(o.x)}" y="${n(o.y)}" width="${n(o.w)}" height="${n(o.h)}" rx="9" fill="${fill}" stroke="#0e1114" stroke-width="1.1"/>
   <rect x="${n(o.x+2)}" y="${n(o.y+2)}" width="${n(o.w-4)}" height="4" rx="2" fill="#ffffff" opacity=".22"/>
   <text x="${n(o.x+o.w/2)}" y="${n(o.y+o.h/2+ (o.fs||13)*.36)}" text-anchor="middle" font-size="${o.fs||13}" font-weight="700" fill="#ffffff">${esc(o.label||"")}</text>
  </g>`;
  }
  /* Control knob with engraved tick ring. Anchor: centre
     (cx,cy); angle in degrees from straight up, -135..135;
     ticks: [{a,label}] drawn around it. */
  function knob(o){
    const p=o.p||"hk",r=o.r||28,a=(o.angle||0)*Math.PI/180;
    let ticks="";
    (o.ticks||[]).forEach(t=>{
      const ta=t.a*Math.PI/180;
      const x1=o.cx+Math.sin(ta)*(r+5),y1=o.cy-Math.cos(ta)*(r+5);
      const x2=o.cx+Math.sin(ta)*(r+11),y2=o.cy-Math.cos(ta)*(r+11);
      ticks+=`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="#aeb9c4" stroke-width="1.2"/>`;
      if(t.label!=null)ticks+=`<text x="${n(o.cx+Math.sin(ta)*(r+22))}" y="${n(o.cy-Math.cos(ta)*(r+22)+3.5)}" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${esc(t.label)}</text>`;
    });
    const kx=o.cx+Math.sin(a)*(r-9),ky=o.cy-Math.cos(a)*(r-9);
    let knurl="";
    for(let k=0;k<16;k++){
      const ka=(k*22.5+(o.angle||0))*Math.PI/180;
      knurl+=`M ${n(o.cx+Math.cos(ka)*r*.86)} ${n(o.cy+Math.sin(ka)*r*.86)} L ${n(o.cx+Math.cos(ka)*r*.98)} ${n(o.cy+Math.sin(ka)*r*.98)} `;
    }
    return `<g>${ticks}
   <circle cx="${n(o.cx+2)}" cy="${n(o.cy+3)}" r="${n(r)}" fill="#000" opacity=".35"/>
   <circle cx="${n(o.cx)}" cy="${n(o.cy)}" r="${n(r)}" fill="url(#${p}-knob)" stroke="#0e1114" stroke-width="1.3"/>
   <path d="${knurl}" stroke="#14181d" stroke-width="1.1"/>
   <line x1="${n(o.cx)}" y1="${n(o.cy)}" x2="${n(kx)}" y2="${n(ky)}" stroke="#f5c542" stroke-width="3.4" stroke-linecap="round"/>
   <circle cx="${n(o.cx)}" cy="${n(o.cy)}" r="5" fill="#5d6b78" stroke="#0e1114" stroke-width=".8"/>
  </g>`;
  }
  /* Valve / tap hand wheel. Anchor: centre (cx,cy), radius r;
     angle rotates the spokes; on colours it teal, off red. */
  function valveWheel(o){
    const r=o.r||24,col=o.on?"#2fd4a7":"#e0483e";
    let spokes="";
    for(let k=0;k<3;k++){
      const a=((o.angle||0)+k*120)*Math.PI/180;
      spokes+=`<line x1="${n(o.cx)}" y1="${n(o.cy)}" x2="${n(o.cx+Math.sin(a)*(r-4))}" y2="${n(o.cy-Math.cos(a)*(r-4))}" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/>`;
    }
    return `<g>
   <circle cx="${n(o.cx+2)}" cy="${n(o.cy+3)}" r="${n(r)}" fill="#000" opacity=".3"/>
   <circle cx="${n(o.cx)}" cy="${n(o.cy)}" r="${n(r)}" fill="url(#${o.p||"hk"}-anod)" stroke="${col}" stroke-width="2.8"/>
   ${spokes}
   <circle cx="${n(o.cx)}" cy="${n(o.cy)}" r="4" fill="#2c333c" stroke="#0e1114" stroke-width=".8"/>
  </g>`;
  }
  /* Calorimeter: insulation jacket box, inner vessel with
     liquid, lid, immersion heater coil and stirrer. Anchor:
     top-left (x,y) of the jacket, w/h size. tempF 0..1 warms
     the liquid colour; on glows the coil; stirY offsets the
     stirrer paddle (hand stirring). */
  function calorimeter(o){
    const p=o.p||"hk",x=o.x,y=o.y,w=o.w,h=o.h;
    const f=Math.max(0,Math.min(1,o.tempF||0));
    const wt=`rgb(${Math.round(120+110*f)},${Math.round(185-70*f)},${Math.round(225-150*f)})`;
    const wb=`rgb(${Math.round(70+110*f)},${Math.round(140-60*f)},${Math.round(200-130*f)})`;
    const vx=x+18,vw=w-36,vy=y+26,vh=h-44;
    const liqY=vy+vh*.22;
    const coilCol=o.on?"#e8762c":"#5d6b78";
    const sy=o.stirY||0;
    return `<g>
   ${shadow(x+w/2,y+h+8,w/2,.32)}
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="10" fill="url(#${p}-jacket)" stroke="#0e1114" stroke-width="1.4"/>
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="5" rx="2.5" fill="#ffffff" opacity=".16"/>
   <rect x="${n(vx)}" y="${n(vy)}" width="${n(vw)}" height="${n(vh)}" rx="7" fill="url(#${p}-alu)" stroke="#0e1114" stroke-width="1.2"/>
   <rect x="${n(vx+5)}" y="${n(liqY)}" width="${n(vw-10)}" height="${n(vy+vh-liqY-5)}" fill="${wb}" opacity=".9"/>
   <ellipse cx="${n(vx+vw/2)}" cy="${n(liqY)}" rx="${n(vw/2-5)}" ry="5" fill="${wt}"/>
   ${o.on?`<ellipse cx="${n(vx+vw*.32)}" cy="${n(vy+vh*.62)}" rx="${n(vw*.3)}" ry="${n(vh*.3)}" fill="url(#${p}-glow)"/>`:""}
   <path d="M ${n(vx+vw*.18)} ${n(vy+vh*.42)} L ${n(vx+vw*.42)} ${n(vy+vh*.5)} L ${n(vx+vw*.18)} ${n(vy+vh*.58)} L ${n(vx+vw*.42)} ${n(vy+vh*.66)} L ${n(vx+vw*.18)} ${n(vy+vh*.74)}" fill="none" stroke="${coilCol}" stroke-width="${o.on?6:3}" stroke-linecap="round" opacity="${o.on?.35:1}"/>
   <path d="M ${n(vx+vw*.18)} ${n(vy+vh*.42)} L ${n(vx+vw*.42)} ${n(vy+vh*.5)} L ${n(vx+vw*.18)} ${n(vy+vh*.58)} L ${n(vx+vw*.42)} ${n(vy+vh*.66)} L ${n(vx+vw*.18)} ${n(vy+vh*.74)}" fill="none" stroke="${coilCol}" stroke-width="3" stroke-linecap="round"/>
   <line x1="${n(vx+vw*.3)}" y1="${n(y-16)}" x2="${n(vx+vw*.3)}" y2="${n(vy+vh*.42)}" stroke="url(#${p}-steel)" stroke-width="4"/>
   <g transform="translate(0 ${n(sy)})">
     <circle cx="${n(vx+vw*.74)}" cy="${n(y-22)}" r="9" fill="none" stroke="url(#${p}-steel)" stroke-width="3.4"/>
     <line x1="${n(vx+vw*.74)}" y1="${n(y-13)}" x2="${n(vx+vw*.74)}" y2="${n(vy+vh*.8)}" stroke="url(#${p}-steel)" stroke-width="3.4"/>
     <rect x="${n(vx+vw*.74-15)}" y="${n(vy+vh*.8)}" width="30" height="7" rx="3" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".8"/>
   </g>
   <rect x="${n(x-6)}" y="${n(y-12)}" width="${n(w+12)}" height="14" rx="6" fill="url(#${p}-alu)" stroke="#0e1114" stroke-width="1.2"/>
   <rect x="${n(x-6)}" y="${n(y-12)}" width="${n(w+12)}" height="4" rx="2" fill="#ffffff" opacity=".35"/>
   ${o.label?plate({x:x+w/2,y:y+h-16,w:o.labelW||150,h:17,label:o.label,fs:9}):""}
  </g>`;
  }
  /* Heater power supply: case, analog voltmeter + ammeter,
     pilot lamp, rocker. Anchor: top-left (x,y), w/h size.
     volts/amps are the standing meter values. */
  function heaterPSU(o){
    const p=o.p||"hk",x=o.x,y=o.y,w=o.w,h=o.h;
    const lamp=o.on?(o.heating
      ?`<circle cx="${n(x+w-34)}" cy="${n(y+26)}" r="12" fill="#f5c542" opacity=".35"/><circle cx="${n(x+w-34)}" cy="${n(y+26)}" r="7.5" fill="#f5c542" stroke="#8a5f06" stroke-width="1.2"/>`
      :`<circle cx="${n(x+w-34)}" cy="${n(y+26)}" r="7.5" fill="#e0483e" stroke="#7c231c" stroke-width="1.2"/>`)
      :`<circle cx="${n(x+w-34)}" cy="${n(y+26)}" r="7.5" fill="#5d6b78" stroke="#0e1114" stroke-width="1.2"/>`;
    return `<g>
   ${shadow(x+w/2,y+h+8,w/2,.32)}
   <path d="M ${n(x)} ${n(y)} L ${n(x+9)} ${n(y-7)} L ${n(x+w+9)} ${n(y-7)} L ${n(x+w)} ${n(y)} Z" fill="url(#${p}-aluFace)" stroke="#0e1114" stroke-width="1"/>
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="10" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.4"/>
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="4" rx="2" fill="#ffffff" opacity=".16"/>
   ${analogMeter({p:p,cx:x+58,cy:y+62,r:42,min:0,max:o.vMax||24,value:o.on?(o.volts||0):0,unit:"V",label:"VOLTS",div:12,majEvery:3})}
   ${analogMeter({p:p,cx:x+152,cy:y+62,r:42,min:0,max:o.aMax||3,value:o.on?(o.amps||0):0,unit:"A",label:"AMPS",div:12,majEvery:3,fmt:v=>v.toFixed(1)})}
   ${lamp}
   ${rocker({p:p,x:x+w-34,y:y+78,w:40,h:52,on:!!o.on})}
   ${o.label?plate({x:x+w/2-16,y:y+h-16,w:o.labelW||170,h:17,label:o.label,fs:9}):""}
   ${screw(x+12,y+12,2.6,40,p)}${screw(x+w-12,y+h-12,2.6,130,p)}
  </g>`;
  }
  /* Steam generator: boiler chest, pressure gauge, valve wheel
     on top, water sight glass. Anchor: top-left (x,y), w/h.
     pressureF 0..1 drives the gauge needle. */
  function steamGenerator(o){
    const p=o.p||"hk",x=o.x,y=o.y,w=o.w,h=o.h;
    return `<g>
   ${shadow(x+w/2,y+h+8,w/2,.32)}
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="12" fill="url(#${p}-alu)" stroke="#0e1114" stroke-width="1.4"/>
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="6" rx="3" fill="#ffffff" opacity=".3"/>
   <rect x="${n(x+10)}" y="${n(y+h-34)}" width="${n(w-20)}" height="24" rx="6" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1"/>
   ${analogMeter({p:p,cx:x+w/2,cy:y+58,r:40,min:0,max:2,value:(o.pressureF||0)*2,unit:"bar",label:"STEAM",div:10,majEvery:5,fmt:v=>v.toFixed(1)})}
   <rect x="${n(x+w-26)}" y="${n(y+112)}" width="12" height="${n(h-160)}" rx="6" fill="url(#${p}-glass)" stroke="#5d6b78" stroke-width=".9"/>
   <rect x="${n(x+w-23.5)}" y="${n(y+112+(h-160)*.38)}" width="7" height="${n((h-160)*.62)}" rx="3.5" fill="url(#${p}-water)"/>
   ${o.label?plate({x:x+w/2-8,y:y+h-22,w:o.labelW||130,h:17,label:o.label,fs:9}):""}
  </g>`;
  }
  /* Dial balance: pan with sample block, cream dial, needle at
     massG of maxG. Anchor: dial centre (cx,cy), radius R. */
  function balance(o){
    const p=o.p||"hk",cx=o.cx,cy=o.cy,R=o.R||72,maxG=o.maxG||500;
    const pt=(v,rr)=>{const a=(-135+270*v/maxG)*Math.PI/180;return [cx+rr*Math.sin(a),cy-rr*Math.cos(a)];};
    let ticks="";
    for(let gv=0;gv<=maxG;gv+=5){
      const maj=gv%50===0,mid=gv%25===0;
      const p1=pt(gv,R-3),p2=pt(gv,R-(maj?18:mid?13:8));
      ticks+=`<line x1="${n(p1[0])}" y1="${n(p1[1])}" x2="${n(p2[0])}" y2="${n(p2[1])}" stroke="#39414b" stroke-width="${maj?1.4:.8}"/>`;
      if(maj){const pn=pt(gv,R-32);ticks+=`<text x="${n(pn[0])}" y="${n(pn[1]+4)}" text-anchor="middle" font-size="9.5" fill="#39414b" font-family="ui-monospace,Menlo,Consolas,monospace">${gv}</text>`;}
    }
    const nd=pt(o.massG||0,R-20);
    const tint=o.tint||["#c9d2da","#8b96a1"];
    return `<g>
   ${shadow(cx,cy+R+34,R+22,.3)}
   <rect x="${n(cx-92)}" y="${n(cy+R+2)}" width="184" height="30" rx="6" fill="url(#${p}-wood)" stroke="#0e1114" stroke-width="1.2"/>
   <rect x="${n(cx-86)}" y="${n(cy-86)}" width="172" height="${n(R+92)}" rx="16" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>
   <rect x="${n(cx-8)}" y="${n(cy-118)}" width="16" height="34" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".9"/>
   <path d="M ${n(cx-58)} ${n(cy-118)} Q ${n(cx)} ${n(cy-102)} ${n(cx+58)} ${n(cy-118)} L ${n(cx+58)} ${n(cy-126)} Q ${n(cx)} ${n(cy-112)} ${n(cx-58)} ${n(cy-126)} Z" fill="url(#${p}-alu)" stroke="#0e1114" stroke-width="1"/>
   <rect x="${n(cx-27)}" y="${n(cy-150)}" width="54" height="24" rx="3" fill="${tint[0]}" stroke="${tint[1]}" stroke-width="1.2"/>
   <rect x="${n(cx-27)}" y="${n(cy-150)}" width="54" height="6" rx="3" fill="#ffffff" opacity=".3"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R)}" fill="url(#${p}-dial)" stroke="#0e1114" stroke-width="1.2"/>
   ${ticks}
   <text x="${n(cx)}" y="${n(cy-36)}" text-anchor="middle" font-size="11" font-weight="700" fill="#39414b">g</text>
   <line x1="${n(cx)}" y1="${n(cy)}" x2="${n(nd[0])}" y2="${n(nd[1])}" stroke="#c22f24" stroke-width="2.4" stroke-linecap="round"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="6" fill="#2c333c" stroke="#0e1114" stroke-width=".9"/>
   <text x="${n(cx)}" y="${n(cy+R-12)}" text-anchor="middle" font-size="9.5" fill="#6d7784" font-family="ui-monospace,Menlo,Consolas,monospace">LC = 5 g</text>
  </g>`;
  }
  /* Dial gauge (expansion): large needle one revolution per
     1 mm over 100 divisions, small dial counts whole mm.
     Anchor: centre (cx,cy), radius R; valueMm standing. */
  function dialGauge(o){
    const p=o.p||"hk",cx=o.cx,cy=o.cy,R=o.R||78,v=o.valueMm||0;
    const pt=(a,rr)=>[cx+rr*Math.sin(a),cy-rr*Math.cos(a)];
    let ticks="";
    for(let d=0;d<100;d++){
      const a=d*3.6*Math.PI/180,maj=d%10===0;
      const p1=pt(a,R-2),p2=pt(a,R-(maj?15:8));
      ticks+=`<line x1="${n(p1[0])}" y1="${n(p1[1])}" x2="${n(p2[0])}" y2="${n(p2[1])}" stroke="#39414b" stroke-width="${maj?1.4:.8}"/>`;
      if(maj){const pn=pt(a,R-27);ticks+=`<text x="${n(pn[0])}" y="${n(pn[1]+3.5)}" text-anchor="middle" font-size="9.5" fill="#39414b" font-family="ui-monospace,Menlo,Consolas,monospace">${d}</text>`;}
    }
    const na=(((v%1)+1)%1)*2*Math.PI,nd=pt(na,R-19),tl=pt(na+Math.PI,13);
    const sm={cx:cx,cy:cy+R*.52,r:19};
    let ct="";
    for(let k=0;k<10;k++){
      const a=k*36*Math.PI/180;
      ct+=`<line x1="${n(sm.cx+(sm.r-2)*Math.sin(a))}" y1="${n(sm.cy-(sm.r-2)*Math.cos(a))}" x2="${n(sm.cx+(sm.r-6)*Math.sin(a))}" y2="${n(sm.cy-(sm.r-6)*Math.cos(a))}" stroke="#39414b" stroke-width=".9"/>`;
      ct+=`<text x="${n(sm.cx+(sm.r-11.5)*Math.sin(a))}" y="${n(sm.cy-(sm.r-11.5)*Math.cos(a)+2.2)}" text-anchor="middle" font-size="6.5" fill="#39414b" font-family="ui-monospace,Menlo,Consolas,monospace">${k}</text>`;
    }
    const ca=(v%10)*36*Math.PI/180;
    const cnd=[sm.cx+(sm.r-4)*Math.sin(ca),sm.cy-(sm.r-4)*Math.cos(ca)];
    return `<g>
   <circle cx="${n(cx+2)}" cy="${n(cy+3)}" r="${n(R+6)}" fill="#000" opacity=".35"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R+6)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R)}" fill="url(#${p}-dial)" stroke="#0e1114" stroke-width="1.1"/>
   ${ticks}
   <text x="${n(cx)}" y="${n(cy-R*.44)}" text-anchor="middle" font-size="9" font-weight="700" fill="#6d7784">0.01 mm</text>
   <circle cx="${n(sm.cx)}" cy="${n(sm.cy)}" r="${n(sm.r)}" fill="#f7f2e2" stroke="#39414b" stroke-width="1"/>
   ${ct}
   <line x1="${n(sm.cx)}" y1="${n(sm.cy)}" x2="${n(cnd[0])}" y2="${n(cnd[1])}" stroke="#39414b" stroke-width="1.6" stroke-linecap="round"/>
   <line x1="${n(tl[0])}" y1="${n(tl[1])}" x2="${n(nd[0])}" y2="${n(nd[1])}" stroke="#c22f24" stroke-width="2.4" stroke-linecap="round"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="5.5" fill="#2c333c" stroke="#0e1114" stroke-width=".9"/>
   <path d="M ${n(cx-R*.62)} ${n(cy-R*.55)} Q ${n(cx-R*.2)} ${n(cy-R*.92)} ${n(cx+R*.4)} ${n(cy-R*.8)}" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
  }
  /* Bourdon pressure gauge. Anchor: centre (cx,cy), radius R;
     value in unit, full scale max, least count lc. */
  function pressureGauge(o){
    const p=o.p||"hk",cx=o.cx,cy=o.cy,R=o.R||92,max=o.max||150,lc=o.lc||1;
    const pt=(val,rr)=>{const a=(-135+270*val/max)*Math.PI/180;return [cx+rr*Math.sin(a),cy-rr*Math.cos(a)];};
    let ticks="";
    for(let val=0;val<=max;val+=lc){
      const maj=val%(o.numEvery||25)===0,mid=val%5===0;
      const p1=pt(val,R-2),p2=pt(val,R-(maj?17:mid?12:7));
      ticks+=`<line x1="${n(p1[0])}" y1="${n(p1[1])}" x2="${n(p2[0])}" y2="${n(p2[1])}" stroke="#39414b" stroke-width="${maj?1.5:.8}"/>`;
      if(maj){const pn=pt(val,R-32);ticks+=`<text x="${n(pn[0])}" y="${n(pn[1]+4)}" text-anchor="middle" font-size="11" fill="#39414b" font-family="ui-monospace,Menlo,Consolas,monospace">${val}</text>`;}
    }
    const nd=pt(o.value||0,R-24),tl=pt(o.value||0,-16);
    return `<g>
   <circle cx="${n(cx+2)}" cy="${n(cy+3)}" r="${n(R+8)}" fill="#000" opacity=".35"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R+8)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.4"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R)}" fill="url(#${p}-dial)" stroke="#0e1114" stroke-width="1.1"/>
   ${ticks}
   <text x="${n(cx)}" y="${n(cy+R*.5)}" text-anchor="middle" font-size="12" font-weight="700" fill="#39414b">${esc(o.unit||"kPa")}</text>
   ${o.label?`<text x="${n(cx)}" y="${n(cy-R*.42)}" text-anchor="middle" font-size="9" font-weight="700" fill="#6d7784">${esc(o.label)}</text>`:""}
   <line x1="${n(tl[0])}" y1="${n(tl[1])}" x2="${n(nd[0])}" y2="${n(nd[1])}" stroke="#c22f24" stroke-width="2.6" stroke-linecap="round"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="6" fill="#2c333c" stroke="#0e1114" stroke-width=".9"/>
   <path d="M ${n(cx-R*.62)} ${n(cy-R*.55)} Q ${n(cx-R*.2)} ${n(cy-R*.92)} ${n(cx+R*.4)} ${n(cy-R*.8)}" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="2.6" stroke-linecap="round"/>
  </g>`;
  }
  /* Gas syringe: vertical glass barrel, graduated scale,
     piston with handle the student drags. Anchor: barrel
     top-left (x,yTop), width w, bottom yBot; volume V between
     vMin (face low) and vMax (face high) via faceY supplied by
     the caller so drawing and drag share one map. */
  function syringe(o){
    const p=o.p||"hk",x=o.x,w=o.w,yTop=o.yTop,yBot=o.yBot;
    const faceY=o.faceY;
    let ticks="";
    for(let V=o.vMin;V<=o.vMax;V+=o.step||5){
      const y=o.yOfV(V),maj=V%20===0;
      ticks+=`<line x1="${n(x+w-(maj?16:10))}" y1="${n(y)}" x2="${n(x+w-3)}" y2="${n(y)}" stroke="#39414b" stroke-width="${maj?1.4:.9}"/>`;
      if(maj)ticks+=`<text x="${n(x+w-20)}" y="${n(y+3.5)}" text-anchor="end" font-size="9.5" fill="#39414b" font-family="ui-monospace,Menlo,Consolas,monospace">${V}</text>`;
    }
    const tint=o.tint||"#e8a33d";
    return `<g>
   ${shadow(x+w/2,yBot+16,w*.8,.3)}
   <rect x="${n(x)}" y="${n(yTop)}" width="${n(w)}" height="${n(yBot-yTop)}" rx="8" fill="url(#${p}-glass)" stroke="#5d6b78" stroke-width="1.6"/>
   <rect x="${n(x+4)}" y="${n(faceY+14)}" width="${n(w-8)}" height="${n(yBot-faceY-18)}" fill="${tint}" opacity=".28"/>
   ${ticks}
   <rect x="${n(x+3)}" y="${n(faceY)}" width="${n(w-6)}" height="14" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.1"/>
   <rect x="${n(x+3)}" y="${n(faceY)}" width="${n(w-6)}" height="4" fill="#ffffff" opacity=".25"/>
   <rect x="${n(x+w/2-5)}" y="${n(yTop-58)}" width="10" height="${n(faceY-yTop+58)}" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".9"/>
   <rect x="${n(x-8)}" y="${n(yTop-72)}" width="${n(w+16)}" height="16" rx="8" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.2"/>
   <rect x="${n(x-8)}" y="${n(yTop-72)}" width="${n(w+16)}" height="4" rx="2" fill="#ffffff" opacity=".25"/>
   <path d="M ${n(x+w*.2)} ${n(yTop+8)} L ${n(x+w*.34)} ${n(yBot-8)}" stroke="#ffffff" stroke-opacity=".4" stroke-width="5" stroke-linecap="round"/>
   <rect x="${n(x+w/2-7)}" y="${n(yBot)}" width="14" height="20" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".9"/>
  </g>`;
  }
  /* Graduated cylinder with magnified strip. Anchor: top-left
     (x,y), w/h; vol of max mL; strip:{x,w,label} optional. */
  function cylinder(o){
    const p=o.p||"hk",x=o.x,y=o.y,w=o.w,h=o.h,max=o.max||100,lc=o.lc||2;
    const yOf=v=>y+h-8-(v/max)*(h-26);
    let ticks="";
    for(let v=0;v<=max;v+=lc){
      const yy=yOf(v),maj=v%10===0;
      ticks+=`<line x1="${n(x+w-(maj?17:11))}" y1="${n(yy)}" x2="${n(x+w-4)}" y2="${n(yy)}" stroke="#39414b" stroke-width="${maj?1.3:.8}"/>`;
      if(maj)ticks+=`<text x="${n(x+w-21)}" y="${n(yy+3.5)}" text-anchor="end" font-size="9" fill="#39414b" font-family="ui-monospace,Menlo,Consolas,monospace">${v}</text>`;
    }
    const vol=Math.max(0,Math.min(max,o.vol||0)),wTop=yOf(vol);
    let s=`<g>
   ${shadow(x+w/2,y+h+8,w*.75,.3)}
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="5" fill="url(#${p}-glass)" stroke="#5d6b78" stroke-width="1.6"/>
   <rect x="${n(x+4)}" y="${n(wTop)}" width="${n(w-8)}" height="${n(y+h-8-wTop)}" fill="url(#${p}-water)"/>
   <ellipse cx="${n(x+w/2)}" cy="${n(wTop)}" rx="${n(w/2-4)}" ry="3" fill="#bfe0f2" opacity=".8"/>
   ${ticks}
   <path d="M ${n(x+w*.22)} ${n(y+8)} L ${n(x+w*.36)} ${n(y+h-10)}" stroke="#ffffff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>
   ${plate({x:x+w/2,y:y-14,w:Math.max(76,w),h:16,label:o.label||("mL · LC = "+lc+" mL"),fs:8.5})}
  </g>`;
    if(o.strip){
      const S=o.strip,win=S.win||6;
      const sY=val=>y+h/2-(val-vol)*((h-26)/(2*win));
      let st="";
      const base=Math.round(vol/lc)*lc;
      for(let d=-3;d<=3;d++){
        const val=base+d*lc,yy=sY(val);
        if(yy<y+4||yy>y+h-4)continue;
        st+=`<line x1="${n(S.x+S.w-13)}" y1="${n(yy)}" x2="${n(S.x+S.w-2)}" y2="${n(yy)}" stroke="#39414b" stroke-width="1.2"/><text x="${n(S.x+3)}" y="${n(yy+3.5)}" font-size="9.5" fill="#39414b" font-family="ui-monospace,Menlo,Consolas,monospace">${val}</text>`;
      }
      s+=`<g>
   <rect x="${n(S.x)}" y="${n(y)}" width="${n(S.w)}" height="${n(h)}" rx="6" fill="url(#${p}-dial)" stroke="#0e1114" stroke-width="1.1"/>
   ${st}
   <line x1="${n(S.x+2)}" y1="${n(sY(vol))}" x2="${n(S.x+S.w-2)}" y2="${n(sY(vol))}" stroke="#d43a2f" stroke-width="2.4"/>
   ${plate({x:S.x+S.w/2,y:y-14,w:Math.max(64,S.w+22),h:16,label:S.label||"×",fs:8.5})}
  </g>`;
    }
    return s;
  }
  /* Stopwatch unit: display, state line, start/pause and reset
     pads. Anchor: top-left (x,y), w/h. The caller hit-tests
     the two pad rectangles: start at (x+14,y+h-52,w/2-20,38),
     reset at (x+w/2+6,y+h-52,w/2-20,38). */
  function stopwatch(o){
    const p=o.p||"hk",x=o.x,y=o.y,w=o.w,h=o.h;
    const bw=w/2-20,by=y+h-52;
    return `<g>
   ${shadow(x+w/2,y+h+8,w/2,.32)}
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="12" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.4"/>
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="4" rx="2" fill="#ffffff" opacity=".16"/>
   <rect x="${n(x+14)}" y="${n(y+12)}" width="${n(w-28)}" height="48" rx="6" fill="#171f24" stroke="#0e1114" stroke-width="1"/>
   <text x="${n(x+w/2)}" y="${n(y+47)}" text-anchor="middle" fill="#dfe7ea" font-size="27" font-weight="700" font-family="ui-monospace,Menlo,Consolas,monospace">${esc(o.text||"00:00.00")}</text>
   <text x="${n(x+w/2)}" y="${n(y+76)}" text-anchor="middle" fill="${o.running?"#7fb069":"#9fb2ba"}" font-size="10.5" font-weight="700">${esc(o.state||"")}</text>
   ${pad({x:x+14,y:by,w:bw,h:38,fill:o.running?"#8a5f06":"#17a37b",label:o.startLabel||"Start",fs:13})}
   ${pad({x:x+w/2+6,y:by,w:bw,h:38,fill:"#46525b",label:o.resetLabel||"Reset",fs:13})}
  </g>`;
  }
  /* Metal bar with temperature gradient tint. Anchor: left end
     (x,y), length len, thickness th; mat gradient name
     (copper/brass/iron/steel); hotF 0..1 red overlay. */
  function metalBar(o){
    const p=o.p||"hk",grad=o.mat==="copper"?"copper":o.mat==="brass"?"brass":"iron";
    return `<g>
   <rect x="${n(o.x)}" y="${n(o.y)}" width="${n(o.len)}" height="${n(o.th)}" rx="4" fill="url(#${p}-${grad})" stroke="#0e1114" stroke-width="1.2"/>
   ${o.hotF?`<rect x="${n(o.x)}" y="${n(o.y)}" width="${n(o.len)}" height="${n(o.th)}" rx="4" fill="#d3382c" opacity="${n(.28*o.hotF)}"/>`:""}
   <rect x="${n(o.x)}" y="${n(o.y)}" width="${n(o.len)}" height="4" rx="2" fill="#ffffff" opacity=".3"/>
  </g>`;
  }
  /* Cooling jacket around a bar end: glass sleeve with water
     and flow arrows. Anchor: top-left (x,y), w/h. */
  function coolingJacket(o){
    const p=o.p||"hk",x=o.x,y=o.y,w=o.w,h=o.h;
    return `<g>
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="12" fill="url(#${p}-water)" opacity=".55"/>
   <path d="M ${n(x+12)} ${n(y+h*.62)} c4 -12 10 -12 14 0 c4 12 10 12 14 0 c4 -12 10 -12 14 0 c4 12 10 12 14 0" fill="none" stroke="#2f7fb8" stroke-width="3" opacity=".6"/>
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="12" fill="url(#${p}-glass)" stroke="#5d6b78" stroke-width="1.8"/>
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="4" rx="2" fill="#ffffff" opacity=".3"/>
  </g>`;
  }
  /* Rubber cable between two points with sag. */
  function cable(o){
    const sag=o.sag||26,mx=(o.x1+o.x2)/2,my=Math.max(o.y1,o.y2)+sag;
    return `<path d="M ${n(o.x1)} ${n(o.y1)} Q ${n(mx)} ${n(my)} ${n(o.x2)} ${n(o.y2)}" fill="none" stroke="#14181d" stroke-width="4" stroke-linecap="round"/><path d="M ${n(o.x1)} ${n(o.y1)} Q ${n(mx)} ${n(my)} ${n(o.x2)} ${n(o.y2)}" fill="none" stroke="#3c454f" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  /* Horizontal syringe barrel (Boyle bench): anchor top-left
     (x,y), w/h; V between vMin and vMax mL, piston face mapped
     linearly, handle rod to the right, graduated scale. */
  function syringeH(o){
    const p=o.p||"hk",x=o.x,y=o.y,w=o.w,h=o.h;
    const faceX=x+w*(o.V-o.vMin)/(o.vMax-o.vMin);
    let ticks="";
    for(let V=o.vMin;V<=o.vMax;V+=o.step||5){
      const tx=x+w*(V-o.vMin)/(o.vMax-o.vMin),maj=V%20===0;
      ticks+=`<line x1="${n(tx)}" y1="${n(y+h-(maj?16:10))}" x2="${n(tx)}" y2="${n(y+h-3)}" stroke="#39414b" stroke-width="${maj?1.4:.9}"/>`;
      if(maj)ticks+=`<text x="${n(tx)}" y="${n(y+h+15)}" text-anchor="middle" font-size="9.5" fill="#c7d2dc" font-family="ui-monospace,Menlo,Consolas,monospace">${V}</text>`;
    }
    const tint=o.tint||"#e8a33d";
    return `<g>
   ${shadow(x+w/2,y+h+26,w*.8,.3)}
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="8" fill="url(#${p}-glass)" stroke="#5d6b78" stroke-width="1.6"/>
   <rect x="${n(x+4)}" y="${n(y+4)}" width="${n(Math.max(0,faceX-x-8))}" height="${n(h-8)}" fill="${tint}" opacity=".28"/>
   ${ticks}
   <rect x="${n(faceX-7)}" y="${n(y+3)}" width="14" height="${n(h-6)}" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.1"/>
   <rect x="${n(faceX-7)}" y="${n(y+3)}" width="4" height="${n(h-6)}" fill="#ffffff" opacity=".25"/>
   <rect x="${n(faceX+7)}" y="${n(y+h/2-5)}" width="${n(x+w-faceX+44)}" height="10" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".9"/>
   <rect x="${n(x+w+44)}" y="${n(y+h/2-24)}" width="16" height="48" rx="8" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.2"/>
   <rect x="${n(x+w+44)}" y="${n(y+h/2-24)}" width="4" height="48" fill="#ffffff" opacity=".25"/>
   <path d="M ${n(x+10)} ${n(y+h*.22)} L ${n(x+w-14)} ${n(y+h*.36)}" stroke="#ffffff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>
   <rect x="${n(x-18)}" y="${n(y+h/2-7)}" width="18" height="14" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".9"/>
  </g>`;
  }
  return {defs,shadow,room,plate,screw,steam,thermometer,analogMeter,
    rocker,pad,knob,valveWheel,calorimeter,heaterPSU,steamGenerator,
    balance,dialGauge,pressureGauge,syringe,syringeH,cylinder,stopwatch,
    metalBar,coolingJacket,cable};
})();
if(typeof window!=="undefined")window.ORB_HEAT_KIT=ORB_HEAT_KIT;
