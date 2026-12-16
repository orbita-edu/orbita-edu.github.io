"use strict";
/* ============================================================
   ORBITA Exp 9 core 3D pilot (2026-12-16, Arena Standard 16
   winner C12). Presentation layer only, tester-only, opt-in.

   This chunk never reimplements the physics. Station h, sample
   identity and colour, and the displayed mercury difference
   all come from the shipped bench state
   (window.ORB_LAB_9.spec.state over labs/exp9.v1.js). It holds
   no liquid density, no scatter formula, no extraction and no
   grading code, so it cannot leak the unknown liquid or drift
   from the audited 2D bench. Depth changes write bench.h and
   repaint through the shipped session paint, exactly like the
   shipped drag and side menu. Recording, the keypad, the table,
   the graph, extraction, finishing and saving are the shipped
   code paths, untouched. Presentation position (x, z, theta),
   the learning gate and the prediction are never saved.

   Reading surface: a flat 2D manometer panel. Panel heights
   follow the design phone stack (196 px measure, 356 px
   reading). The stated px per mm is the separation between the
   two menisci (2.8 measure, 5.6 reading, the largest that keeps
   both menisci inside the panel at 54 mm); each arm moves half
   of that, as a real U-tube does, and the 1 mm tick scale
   beside the open arm is spaced by the arm movement. No
   numeric value is shown before the student types it.
   ============================================================ */
(function(){
if(window.__ORB_EXP9_PILOT&&window.__ORB_EXP9_PILOT.active)return;
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
var STATIONS=[0.10,0.15,0.20,0.25,0.30,0.35,0.40,0.45,0.50,0.55,0.60];
var SURF_Y=0.66,TANK_H=0.72;

var P=null; /* live pilot instance */
function fail(msg){
  if(typeof window.__e9pFail==="function")window.__e9pFail(msg);
}

/* ---------- styles ---------- */
function ensureStyle(){
  if(document.getElementById("e9pStyle"))return;
  var st=document.createElement("style");st.id="e9pStyle";
  st.textContent=[
  ".ww-shell.e9p-on .ww-pdata,.ww-shell.e9p-on .ww-ctlbar,.ww-shell.e9p-on .ww-step{display:none!important}",
  ".ww-shell.e9p-on .ww-scene{flex:1 1 auto!important;height:auto!important;min-height:0;padding:0!important}",
  ".e9p-root{position:absolute;top:0;left:0;right:0;height:calc(100dvh - 202px);z-index:6;display:grid;gap:6px;padding:6px;",
  " grid-template-areas:'stage' 'station' 'chips' 'mano';",
  " grid-template-rows:minmax(140px,1fr) 36px 46px 186px;",
  " background:linear-gradient(180deg,#10262e,#0a1a20);border-radius:inherit;color:#e9f3f0}",
  ".e9p-root.reading{grid-template-rows:minmax(84px,1fr) 38px 50px 356px}",
  ".e9p-stage{grid-area:stage;position:relative;min-height:0;border-radius:14px;overflow:hidden;background:#0d2129}",
  ".e9p-stage canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}",
  ".e9p-stage canvas:active{cursor:grabbing}",
  ".e9p-instr{position:absolute;top:8px;inset-inline:8px;z-index:3;pointer-events:none;",
  " background:rgba(8,24,28,.88);border:1px solid rgba(47,212,167,.45);border-radius:12px;",
  " padding:7px 11px;font-size:.92rem;font-weight:700;line-height:1.55;text-align:center}",
  ".e9p-gate{position:absolute;inset-inline:8px;bottom:8px;z-index:4;",
  " background:rgba(8,24,28,.94);border:1px solid rgba(240,180,80,.65);border-radius:14px;padding:10px 12px}",
  ".e9p-gate p{margin:0 0 7px;font-size:.92rem;line-height:1.5;font-weight:700}",
  ".e9p-gate .row{display:flex;gap:8px;flex-wrap:wrap}",
  ".e9p-gate button{flex:1;min-height:46px;padding:8px 10px;border-radius:12px;border:1px solid rgba(47,212,167,.55);",
  " background:rgba(18,38,42,.9);color:#e9f3f0;font:inherit;font-weight:700;cursor:pointer}",
  ".e9p-gate button.on{background:#0e7c6b;border-color:#2fd4a7;color:#fff}",
  ".e9p-gate button:disabled{opacity:.45;cursor:default}",
  ".e9p-checks{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}",
  ".e9p-checks span{border:1px solid rgba(215,222,230,.35);border-radius:99px;padding:3px 10px;font-size:.85rem;font-weight:700;opacity:.75}",
  ".e9p-checks span.done{border-color:#2fd4a7;color:#5ee0b8;opacity:1}",
  ".e9p-station{grid-area:station;display:flex;gap:4px;align-items:stretch;direction:ltr}",
  ".e9p-station button{flex:1;min-width:0;min-height:40px;padding:2px 0;border-radius:10px;position:relative;",
  " border:1px solid rgba(215,222,230,.28);background:rgba(18,38,42,.85);color:#d7dee6;",
  " font:inherit;font-size:.78rem;font-weight:700;cursor:pointer}",
  ".e9p-station button.on{background:#0e7c6b;border-color:#2fd4a7;color:#fff}",
  ".e9p-station button:disabled{opacity:.45;cursor:default}",
  ".e9p-station button i{position:absolute;left:50%;bottom:3px;width:6px;height:6px;border-radius:50%;",
  " transform:translateX(-50%);background:#f0b93e;display:none}",
  ".e9p-station button.hasrow i{display:block;background:#5ee0b8}",
  ".e9p-station button.suggest i{display:block}",
  ".e9p-chips{grid-area:chips;display:flex;gap:6px;align-items:stretch;flex-wrap:nowrap}",
  ".e9p-chips button{min-height:46px;padding:3px 7px;border-radius:12px;border:1px solid rgba(215,222,230,.3);",
  " background:rgba(18,38,42,.88);color:#e9f3f0;font:inherit;font-size:.9rem;font-weight:700;cursor:pointer;line-height:1.25}",
  ".e9p-chips button small{white-space:nowrap}",
  ".e9p-root[dir=rtl] .e9p-chips button{font-size:.84rem}",
  ".e9p-root[dir=rtl] .e9p-chips button small{font-size:.62rem}",
  ".e9p-chips button small{font-size:.66rem;font-weight:600;opacity:.85}",
  ".e9p-root.reading .e9p-instr{display:none}",
  /* one card at a time: the prediction gate replaces the
     instruction strip instead of stacking over the apparatus */
  ".e9p-stage:has(.e9p-gate:not([style*=none])) .e9p-instr{display:none}",
  ".e9p-instr{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
  ".e9p-gate{padding:8px 10px}",
  ".e9p-gate p{font-size:.88rem;line-height:1.4;margin-bottom:6px}",
  ".e9p-gate button{min-height:42px}",
  ".e9p-chips button.on{background:#0e7c6b;border-color:#2fd4a7;color:#fff}",
  ".e9p-chips button:disabled{opacity:.45;cursor:default}",
  ".e9p-chips .mode{flex:1}",
  ".e9p-mano{grid-area:mano;position:relative;border-radius:14px;overflow:hidden;cursor:pointer;",
  " background:linear-gradient(180deg,#16282f,#0e1e25);border:1px solid rgba(215,222,230,.22)}",
  ".e9p-mano-svg{position:absolute;inset:0}",
  ".e9p-mano svg{display:block;width:100%;height:100%}",
  ".e9p-mano .cap{position:absolute;top:6px;inset-inline-start:10px;z-index:2;font-size:.82rem;font-weight:800;max-width:58%;",
  " color:#d7dee6;pointer-events:none;text-shadow:0 1px 3px #000}",
  ".e9p-root[dir=rtl] .e9p-mano .cap{inset-inline-start:auto;left:10px}",
  ".e9p-mano .tap{position:absolute;bottom:6px;inset-inline-start:10px;z-index:2;font-size:.8rem;font-weight:700;",
  " color:#9fd8c9;pointer-events:none;text-shadow:0 1px 3px #000}",
  /* keypad-open stack, phone portrait: the shipped keypad becomes a
     bottom sheet, the canvas and strips step aside, and the manometer
     stays visible above it at reading magnification, windowed on the
     open-arm meniscus, so the student reads while typing. */
  "@media (max-width:700px){",
  " .ww-shell.e9p-on:has(.ww-keypad.open) .e9p-root{grid-template-rows:0 0 0 232px}",
  " .ww-shell.e9p-on:has(.ww-keypad.open) .e9p-stage,.ww-shell.e9p-on:has(.ww-keypad.open) .e9p-station,",
  " .ww-shell.e9p-on:has(.ww-keypad.open) .e9p-chips{display:none}",
  " .ww-shell.e9p-on .ww-keypad{align-items:flex-end!important;justify-content:center!important;",
  "  padding:8px 8px calc(8px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))!important}",
  " .ww-shell.e9p-on .ww-kp-card{width:min(420px,97vw)!important;max-height:54dvh!important;padding:10px 12px!important}",
  " .ww-shell.e9p-on .ww-kp-hint{display:none!important}",
  " .ww-shell.e9p-on .ww-kp-grid button{min-height:46px!important}",
  " .ww-shell.e9p-on .ww-kp-disp{min-height:46px!important;margin-bottom:6px!important}",
  " .ww-shell.e9p-on .ww-kp-actions button{min-height:46px!important}",
  "}",
  "@media (max-height:760px) and (max-width:700px){",
  " .e9p-root{grid-template-rows:minmax(120px,1fr) 36px 42px 168px}",
  " .e9p-root.reading{grid-template-rows:104px 36px 42px 300px}",
  " .e9p-station button{min-height:36px}.e9p-chips button{min-height:42px}",
  "}",
  /* desktop: manometer column at the inline start, canvas beside it,
     station strip and chips under the canvas. The shipped keypad
     docks at the inline end, so the manometer stays uncovered. */
  "@media (min-width:701px){",
  " .e9p-root{height:100%;grid-template-areas:'mano stage' 'mano station' 'mano chips';",
  "  grid-template-columns:320px 1fr;grid-template-rows:minmax(220px,1fr) 44px 50px;padding:10px;gap:10px}",
  " .e9p-root.reading{grid-template-rows:minmax(220px,1fr) 44px 50px}",
  " .e9p-station button{font-size:.88rem}",
  " .ww-shell.e9p-on .ww-keypad{justify-content:flex-end!important}",
  "}",
  "@media (prefers-reduced-motion:reduce){.e9p-root *{transition:none!important}}"
  ].join("\n");
  document.head.appendChild(st);
}

/* ---------- shipped state access (read-only physics) ---------- */
function benchParts(){
  var shell=document.querySelector(".ww-shell");
  var scene=document.getElementById("wav9Scene");
  var sess=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
  var spec=window.ORB_LAB_9&&window.ORB_LAB_9.spec;
  if(!shell||!scene||!sess||!sess.bench||!spec)return null;
  if(!sess.exp||sess.exp.n!==9)return null;
  return {shell:shell,scene:scene,sess:sess,bench:sess.bench,spec:spec};
}
function shippedState(){
  var b=P.bench,sm=b.samples[b.ix||0];
  return {sm:sm,st:P.spec.state(b,sm)};
}
function totalRows(){
  return P.bench.samples.reduce(function(a,s){return a+s.rows.length;},0);
}
function examLocked(){
  try{return typeof window.ORB_EXAM_LOCKED==="function"&&window.ORB_EXAM_LOCKED();}
  catch(e){return false;}
}
function freePlay(){return document.body.classList.contains("ww-fp");}

/* ---------- manometer panel (flat 2D reading surface) ---------- */
function manometerSVG(dh,reading,keypadWin){
  /* separation px per mm: 3.0 measure, 6.0 reading (design stack).
     Each arm moves half the separation, U-tube honest. */
  var sep=reading?5.6:2.8;
  var arm=sep/2;
  var H=reading?356:196,W=360;
  var zeroY=Math.round(H/2)+ (reading?0:1); /* zero line centred: both arms stay in frame */
  var openY=zeroY-dh*arm;       /* open arm rises */
  var connY=zeroY+dh*arm;       /* connected arm falls */
  var lx=118,rx=196,bendY=H-26;
  var s="";
  /* board + hose entry */
  s+='<rect x="34" y="10" width="292" height="'+(H-20)+'" rx="14" fill="#1b2c34" stroke="#33454f"/>';
  s+='<path d="M70 26 Q96 18 '+lx+' 30" fill="none" stroke="#39414a" stroke-width="7" stroke-linecap="round"/>';
  s+='<circle cx="66" cy="27" r="7" fill="#2b3a42" stroke="#8a97a3" stroke-width="1.5"/>';
  /* glass U-tube */
  s+='<path d="M'+lx+' 30 L'+lx+' '+(bendY-16)+' Q'+lx+' '+bendY+' '+((lx+rx)/2)+' '+bendY
    +' Q'+rx+' '+bendY+' '+rx+' '+(bendY-16)+' L'+rx+' 30" fill="none" stroke="#c7d6de" stroke-width="17" opacity=".28"/>';
  /* mercury */
  s+='<path d="M'+lx+' '+connY.toFixed(1)+' L'+lx+' '+(bendY-16)+' Q'+lx+' '+bendY+' '+((lx+rx)/2)+' '+bendY
    +' Q'+rx+' '+bendY+' '+rx+' '+(bendY-16)+' L'+rx+' '+openY.toFixed(1)
    +'" fill="none" stroke="#c3ced6" stroke-width="11" stroke-linecap="butt"/>';
  s+='<line x1="'+(lx-6)+'" y1="'+connY.toFixed(1)+'" x2="'+(lx+6)+'" y2="'+connY.toFixed(1)+'" stroke="#eef4f8" stroke-width="2.4"/>';
  s+='<line x1="'+(rx-6)+'" y1="'+openY.toFixed(1)+'" x2="'+(rx+6)+'" y2="'+openY.toFixed(1)+'" stroke="#eef4f8" stroke-width="2.4"/>';
  /* dashed meniscus lines across to the scale */
  s+='<line x1="'+(lx-24)+'" y1="'+connY.toFixed(1)+'" x2="252" y2="'+connY.toFixed(1)+'" stroke="#f0b93e" stroke-width="1.6" stroke-dasharray="5 4"/>';
  s+='<line x1="'+(lx-24)+'" y1="'+openY.toFixed(1)+'" x2="252" y2="'+openY.toFixed(1)+'" stroke="#f0b93e" stroke-width="1.6" stroke-dasharray="5 4"/>';
  /* direct scale beside the open arm: 0 at the zero line, ticks
     every 1 mm at arm spacing, labels every 10 mm, to 54 mm */
  var sx=256;
  s+='<line x1="'+sx+'" y1="'+(zeroY-54*arm-6)+'" x2="'+sx+'" y2="'+(zeroY+6)+'" stroke="#8a97a3" stroke-width="1.4"/>';
  for(var v=0;v<=54;v++){
    var y=zeroY-v*arm,big=v%10===0,mid=v%5===0;
    s+='<line x1="'+sx+'" y1="'+y.toFixed(1)+'" x2="'+(sx+(big?18:mid?12:8))+'" y2="'+y.toFixed(1)
      +'" stroke="#d7dee6" stroke-width="'+(big?1.7:1)+'"/>';
    if(big)s+='<text x="'+(sx+22)+'" y="'+(y+4).toFixed(1)+'" font-size="13" font-weight="700" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">'+v+'</text>';
  }
  s+='<text x="'+(sx+2)+'" y="'+(zeroY-54*arm-14)+'" font-size="13" font-weight="800" fill="#d7dee6">Δh (mm)</text>';
  /* zero line */
  s+='<line x1="'+(lx-24)+'" y1="'+zeroY+'" x2="'+(sx+18)+'" y2="'+zeroY+'" stroke="#5d7180" stroke-width="1" stroke-dasharray="2 4"/>';
  var vb="0 0 "+W+" "+H;
  if(keypadWin){
    /* window 232 px tall centred between the two menisci at
       reading magnification, so both dashed lines stay visible */
    var mid=(openY+connY)/2,top=clamp(mid-116,0,Math.max(0,H-232));
    vb="0 "+top.toFixed(0)+" "+W+" 232";
  }
  return '<svg viewBox="'+vb+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'
    +L("لوحة المانومتر الزئبقي: اقرأ فرق ارتفاعي الزئبق على التدريج بالمليمتر",
       "Mercury manometer panel: read the mercury height difference on the scale in millimetres")
    +'">'+s+'</svg>';
}

/* ---------- three.js scene ---------- */
function buildScene(T){
  var scene=new T.Scene();
  scene.background=new T.Color(0x0d2129);
  scene.fog=new T.Fog(0x0d2129,2.6,5.5);
  var cam=new T.PerspectiveCamera(40,1.3,0.05,20);
  scene.add(new T.HemisphereLight(0xeaf7ff,0x27424c,1.35));
  var key=new T.DirectionalLight(0xffffff,2.1);key.position.set(1.2,1.8,1.4);scene.add(key);
  var rim=new T.DirectionalLight(0x63e6c8,0.5);rim.position.set(-1.4,0.8,-0.9);scene.add(rim);
  function mat(c,o){return new T.MeshStandardMaterial(Object.assign({color:c,metalness:.35,roughness:.45},o||{}));}
  var M={
    steel:mat(0xb8c4cc,{metalness:.85,roughness:.32}),
    dark:mat(0x2b3a42,{metalness:.6,roughness:.45}),
    bench:mat(0x39525c,{metalness:.25,roughness:.7}),
    brass:mat(0xd9a94f,{metalness:.9,roughness:.28}),
    teal:mat(0x12b795,{metalness:.3,roughness:.4}),
    amber:mat(0xf0a832,{metalness:.3,roughness:.4}),
    mercury:mat(0xc3ced6,{metalness:.9,roughness:.22}),
    hose:mat(0x39414a,{metalness:.2,roughness:.65}),
    backdrop:mat(0x173c46,{metalness:0,roughness:.95})
  };
  function box(m,w,h,d,x,y,z){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);scene.add(o);return o;}
  function cyl(m,r1,r2,h,x,y,z,seg){var o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,seg||24),m);o.position.set(x,y,z);scene.add(o);return o;}

  /* bench + backdrop */
  box(M.bench,1.5,0.05,0.85,0.12,-0.065,0);
  var wall=new T.Mesh(new T.PlaneGeometry(3.4,2.0),M.backdrop);
  wall.position.set(0.1,0.75,-0.62);scene.add(wall);

  /* tank: interior 0.56 x 0.36 x 0.72 m, liquid to 0.66 m */
  var liquidMat=new T.MeshStandardMaterial({color:0xc98a2d,transparent:true,opacity:.34,
    roughness:.25,metalness:0,depthWrite:false,emissive:0x1a1206});
  var liquid=new T.Mesh(new T.BoxGeometry(0.56,SURF_Y,0.36),liquidMat);
  liquid.position.set(0,SURF_Y/2,0);liquid.renderOrder=1;scene.add(liquid);
  var surfMat=new T.MeshStandardMaterial({color:0xc98a2d,transparent:true,opacity:.50,
    roughness:.15,metalness:0,depthWrite:false,side:T.DoubleSide});
  var surf=new T.Mesh(new T.PlaneGeometry(0.56,0.36),surfMat);
  surf.rotation.x=-Math.PI/2;surf.position.set(0,SURF_Y,0);surf.renderOrder=2;scene.add(surf);
  var glass=new T.Mesh(new T.PlaneGeometry(0.56,TANK_H),
    new T.MeshPhysicalMaterial({color:0xbfe6ef,transparent:true,opacity:.08,
      roughness:.08,metalness:0,depthWrite:false,side:T.DoubleSide}));
  glass.position.set(0,TANK_H/2,0.18);glass.renderOrder=4;scene.add(glass);
  var edges=new T.LineSegments(
    new T.EdgesGeometry(new T.BoxGeometry(0.56,TANK_H,0.36)),
    new T.LineBasicMaterial({color:0x9fc6d4,transparent:true,opacity:.75}));
  edges.position.set(0,TANK_H/2,0);scene.add(edges);
  box(M.dark,0.60,0.03,0.40,0,-0.025,0);            /* tank plinth */
  box(M.steel,0.60,0.018,0.03,0,TANK_H+0.004,0.185); /* front rim */

  /* station ticks on the front glass, right edge */
  var tickPts=[];
  STATIONS.forEach(function(h){
    var y=SURF_Y-h;
    tickPts.push(0.235,y,0.182, 0.275,y,0.182);
  });
  var tickGeo=new T.BufferGeometry();
  tickGeo.setAttribute("position",new T.Float32BufferAttribute(tickPts,3));
  scene.add(new T.LineSegments(tickGeo,new T.LineBasicMaterial({color:0xd7dee6,transparent:true,opacity:.8})));

  /* depth plane + depth line at the probe centre height */
  var planeMat=new T.MeshBasicMaterial({color:0x2fd4a7,transparent:true,opacity:.10,
    depthWrite:false,side:T.DoubleSide});
  var depthPlane=new T.Mesh(new T.PlaneGeometry(0.56,0.36),planeMat);
  depthPlane.rotation.x=-Math.PI/2;depthPlane.renderOrder=3;scene.add(depthPlane);
  var lineGeo=new T.BufferGeometry();
  lineGeo.setAttribute("position",new T.Float32BufferAttribute([0,0,0,0,1,0],3));
  var depthLine=new T.Line(lineGeo,new T.LineBasicMaterial({color:0xf0b93e}));
  scene.add(depthLine);

  /* gate markers: front z +0.08, back z -0.08 */
  /* both gate markers in one instanced draw call */
  var markers=new T.InstancedMesh(new T.TorusGeometry(0.035,0.0045,10,32),
    new T.MeshStandardMaterial({metalness:.3,roughness:.4}),2);
  markers.visible=false;scene.add(markers);
  markers.setColorAt(0,new T.Color(0xf0b93e));
  markers.setColorAt(1,new T.Color(0xf0b93e));

  /* probe: diaphragm r 8 mm at centre C, housing r 14 mm extending
     24 mm behind it, yoke arms at z +-18 mm rising 160 mm to a grip.
     Theta rotates the diaphragm normal from up (0) to sideways (90)
     about the z axle through C. */
  var probe=new T.Group();scene.add(probe);
  var head=new T.Group();probe.add(head);
  var diaphragm=new T.Mesh(new T.CylinderGeometry(0.008,0.008,0.004,24),M.amber);
  diaphragm.position.y=0.002;head.add(diaphragm);
  var housing=new T.Mesh(new T.CylinderGeometry(0.014,0.014,0.024,24),M.steel);
  housing.position.y=-0.012;head.add(housing);
  var nipple=new T.Mesh(new T.CylinderGeometry(0.004,0.004,0.014,12),M.brass);
  nipple.position.y=-0.030;head.add(nipple);
  var axle=new T.Mesh(new T.CylinderGeometry(0.004,0.004,0.052,12),M.steel);
  axle.rotation.x=Math.PI/2;probe.add(axle);
  [-0.018,0.018].forEach(function(z){
    var arm=new T.Mesh(new T.BoxGeometry(0.008,0.160,0.006),M.steel);
    arm.position.set(0,0.080,z);probe.add(arm);
  });
  var grip=new T.Mesh(new T.CylinderGeometry(0.011,0.011,0.075,18),M.teal);
  grip.rotation.x=Math.PI/2;grip.position.y=0.162;probe.add(grip);
  var hit=new T.Mesh(new T.SphereGeometry(0.075,10,8),
    new T.MeshBasicMaterial({visible:false}));
  hit.position.y=0.05;probe.add(hit);

  /* manometer stand on the bench, hose from probe to its manifold.
     The flat panel is the reading surface; this stand is apparatus
     presence and mirrors the same displayed difference. */
  var mano=new T.Group();mano.position.set(0.50,0,0.02);scene.add(mano);
  var board=new T.Mesh(new T.BoxGeometry(0.17,0.52,0.025),M.dark);
  board.position.y=0.26;mano.add(board);
  var tubeMat=new T.MeshPhysicalMaterial({color:0xbfe6ef,transparent:true,opacity:.35,
    roughness:.08,metalness:0,depthWrite:false});
  [-0.035,0.035].forEach(function(x){
    var tube=new T.Mesh(new T.CylinderGeometry(0.011,0.011,0.42,16),tubeMat);
    tube.position.set(x,0.27,0.028);tube.renderOrder=4;mano.add(tube);
  });
  var mercL=new T.Mesh(new T.CylinderGeometry(0.008,0.008,1,14),M.mercury);
  var mercR=mercL.clone();mano.add(mercL);mano.add(mercR);
  var bend=new T.Mesh(new T.TorusGeometry(0.035,0.008,10,24,Math.PI),M.mercury);
  bend.position.set(0,0.075,0.028);bend.rotation.z=Math.PI;mano.add(bend);
  var manifold=new T.Mesh(new T.BoxGeometry(0.045,0.045,0.045),M.brass);
  manifold.position.set(-0.035,0.505,0.028);mano.add(manifold);

  var hose=null;
  function rebuildHose(from){
    var pts=[from,
      new T.Vector3(from.x+0.05,from.y+0.16,from.z+0.03),
      new T.Vector3(0.34,0.78,0.10),
      new T.Vector3(0.465,0.545,0.05)];
    var geo=new T.TubeGeometry(new T.CatmullRomCurve3(pts),36,0.0055,8);
    if(hose){hose.geometry.dispose();hose.geometry=geo;}
    else{hose=new T.Mesh(geo,M.hose);scene.add(hose);}
  }

  return {scene:scene,cam:cam,liquidMat:liquidMat,surfMat:surfMat,
    depthPlane:depthPlane,depthLine:depthLine,markers:markers,
    probe:probe,head:head,hit:hit,mercL:mercL,mercR:mercR,rebuildHose:rebuildHose,
    nipple:nipple};
}

/* ---------- pilot instance ---------- */
function mount(){
  var parts=benchParts();
  if(!parts){fail(L("البنش مش جاهز دلوقتي.","The bench is not ready yet."));return false;}
  ensureStyle();
  var shell=parts.shell,sceneHost=parts.scene;
  var svg=sceneHost.querySelector(":scope > svg");
  var zoom=sceneHost.querySelector(".ww-zoomctl");
  var ac=(typeof AbortController!=="undefined")?new AbortController():null;
  var on=function(el,ev,fn,opts){
    var o=(typeof opts==="boolean")?{capture:opts}:Object.assign({},opts||{});
    if(ac)o.signal=ac.signal;
    el.addEventListener(ev,fn,o);
    P.listeners++;
  };

  P={active:true,shell:shell,sceneHost:sceneHost,sess:parts.sess,bench:parts.bench,
    spec:parts.spec,svg:svg,zoom:zoom,ac:ac,listeners:0,timers:[],raf:0,
    mode:"depth",x:0,z:0,theta:0,reading:false,
    cam:{az:window.innerWidth<701?-20:-28,el:window.innerWidth<701?35:30,zoom:1},
    drag:null,pointers:{},lastPinch:0,sig:"",disposed:false,
    gate:null,exam:examLocked(),lang:EN()?"en":"ar",renderQueued:false};
  if(window.__ORB_EXP9_PILOT)window.__ORB_EXP9_PILOT.active=true;

  /* DOM */
  var root=document.createElement("div");root.className="e9p-root";root.dir=EN()?"ltr":"rtl";
  root.innerHTML=
    '<div class="e9p-stage"><div class="e9p-instr" role="status"></div>'
    +'<div class="e9p-gate" style="display:none"></div></div>'
    +'<div class="e9p-station" role="group" aria-label="'
    +L("محطات العمق بالمتر","Depth stations in metres")+'"></div>'
    +'<div class="e9p-chips"></div>'
    +'<div class="e9p-mano" role="button" tabindex="0" aria-label="'
    +L("لوحة المانومتر، اضغط للتكبير والقراءة","Manometer panel, tap to enlarge and read")+'">'
    +'<span class="cap"></span><span class="tap"></span><div class="e9p-mano-svg"></div></div>';
  P.root=root;
  P.stage=root.querySelector(".e9p-stage");
  P.instr=root.querySelector(".e9p-instr");
  P.gateEl=root.querySelector(".e9p-gate");
  P.stationEl=root.querySelector(".e9p-station");
  P.chipsEl=root.querySelector(".e9p-chips");
  P.manoEl=root.querySelector(".e9p-mano");
  P.manoSvg=root.querySelector(".e9p-mano-svg");
  P.manoCap=root.querySelector(".e9p-mano .cap");
  P.manoTap=root.querySelector(".e9p-mano .tap");

  if(svg)svg.style.visibility="hidden";
  if(zoom)zoom.style.display="none";
  shell.classList.add("e9p-on");
  sceneHost.appendChild(root);

  /* three.js, lazy inside Exp 9 only, after the opt-in tap */
  loadThree(function(ok){
    if(!P||P.disposed)return;
    if(!ok){teardown();fail(L(
      "المحرك ثلاثي الأبعاد ما اتحملش، والبنش ثنائي الأبعاد شغال زي ما هو. تقدر تحاول تاني.",
      "The 3D engine did not load; the 2D bench keeps working as it is. You can retry."));return;}
    try{initGL();}
    catch(e){
      teardown();
      fail(L("الجهاز ما قدرش يشغّل العرض ثلاثي الأبعاد، والبنش ثنائي الأبعاد شغال زي ما هو.",
             "This device could not start the 3D view; the 2D bench keeps working as it is."));
    }
  });

  buildChips();buildStation();initGate();sync(true);
  P.timers.push(setInterval(function(){sync(false);},140));
  on(document,"visibilitychange",function(){queueRender();});
  on(window,"resize",function(){queueRender();});

  /* manometer tap toggles the enlarged reading state */
  on(P.manoEl,"click",function(){P.reading=!P.reading;sync(true);});
  on(P.manoEl,"keydown",function(e){
    if(e.key==="Enter"||e.key===" "){e.preventDefault();P.reading=!P.reading;sync(true);}
  });

  /* record gate: learning set-up only, before the first row.
     Capture phase on the shell so the shipped keypad never opens
     until the predicted encounter is complete. Exam mode and
     free play are never gated. */
  on(shell,"click",function(e){
    if(!P||P.disposed)return;
    var rec=e.target.closest&&e.target.closest("#wav9Rec");
    if(rec&&gateBlocking()){
      e.preventDefault();e.stopPropagation();
      P.instr.textContent=gateInstruction();
      if(P.gateEl)P.gateEl.scrollIntoView({block:"nearest"});
    }
  },true);

  return true;
}

function loadThree(done){
  if(window.THREE){done(true);return;}
  var sc=document.createElement("script");
  sc.src="assets/three.min.js?v=20261216a";
  var settled=false;
  var to=setTimeout(function(){
    if(settled)return;settled=true;sc.remove();done(false);
  },25000);
  sc.onload=function(){
    if(settled)return;settled=true;clearTimeout(to);done(!!window.THREE);
  };
  sc.onerror=function(){
    if(settled)return;settled=true;clearTimeout(to);sc.remove();done(false);
  };
  document.head.appendChild(sc);
}

function initGL(){
  var T=window.THREE;
  var renderer=new T.WebGLRenderer({antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,
    window.innerWidth<701?1.5:2));
  P.renderer=renderer;
  P.stage.insertBefore(renderer.domElement,P.stage.firstChild);
  P.gl=buildScene(T);
  P.canvas=renderer.domElement;
  P.canvas.setAttribute("role","img");
  P.canvas.setAttribute("aria-label",L(
    "خزان سائل ثلاثي الأبعاد فيه مجس ضغط يتحرك بيدك، وخرطوم يوصل لمانومتر زئبقي",
    "A 3D liquid tank with a pressure probe you move by hand, and a hose to a mercury manometer"));
  bindPointer();
  sync(true);queueRender();
}

/* ---------- gate ---------- */
function initGate(){
  var needed=!P.exam&&!freePlay()&&totalRows()===0&&!P.sess.finished;
  P.gate={needed:needed,done:!needed,step:"station",prediction:null,
    front:false,back:false,rotated:false,stationH:null,
    liquidIx:P.bench.ix||0};
  if(needed)P.mode="depth";
}
function gateBlocking(){
  return P.gate&&P.gate.needed&&!P.gate.done&&!examLocked()&&!freePlay();
}
function gateInstruction(){
  var g=P.gate,st=shippedState().st;
  if(!g||g.done)return modeInstruction();
  if(g.step==="station")
    return L("قبل أول قراءة: اختر عمقًا بين 0.20 و0.40 m من شريط المحطات أو اسحب المجس، وبعدها توقّع.",
             "Before your first reading: choose a depth between 0.20 and 0.40 m from the station strip or drag the probe, then predict.");
  if(g.step==="predict")
    return L("المجس عند عمق "+st.h.toFixed(2)+" m. توقّع الأول، وبعدها جرّب.",
             "Probe at depth "+st.h.toFixed(2)+" m. Predict first, then try it.");
  if(g.step==="explore")
    return L("العمق مقفول عند "+g.stationH.toFixed(2)+" m. حرّك ودوّر، وراقب المانومتر.",
             "Depth locked at "+g.stationH.toFixed(2)+" m. Move and rotate, watching the manometer.");
  return L("نفس فرق الزئبق، لأن العمق ما اتغيرش. الضغط في السائل يعتمد على العمق بس.",
           "The same mercury difference, because the depth did not change. Liquid pressure depends on depth only.");
}
function modeInstruction(){
  if(P.exam)
    return L("وضع الامتحان: العمق بس. اسحب المجس بين المحطات، واقرأ المانومتر، وسجّل.",
             "Exam mode: depth only. Drag the probe between stations, read the manometer, and record.");
  if(P.mode==="depth")
    return L("العمق: اسحب المجس لفوق ولتحت بين المحطات. مكانه الجانبي وزاويته ثابتين.",
             "Depth: drag the probe up and down between stations. Its sideways place and angle are held.");
  if(P.mode==="explore")
    return L("استكشاف: حرّك المجس لقدام ولورا وجنب. العمق والزاوية ثابتين، وراقب المانومتر.",
             "Explore: move the probe front, back and sideways. Depth and angle are held; watch the manometer.");
  return L("تدوير: اسحب وجه المجس يمين وشمال. العمق ومكانه ثابتين، وراقب المانومتر.",
           "Rotate: drag the probe face sideways. Depth and place are held; watch the manometer.");
}
function renderGate(){
  var g=P.gate,el=P.gateEl;
  if(!g||!g.needed||g.done||P.exam){el.style.display="none";el.innerHTML="";return;}
  el.style.display="";
  var html="";
  if(g.step==="predict"){
    html="<p>"+L("توقّعك: لما تتحرك وتدوّر عند نفس العمق، فرق الزئبق هيعمل إيه؟",
                 "Your prediction: moving and rotating at the same depth, the mercury difference will:")+"</p>"
      +'<div class="row">'
      +'<button type="button" data-pred="rises">'+L("هيزيد","It rises")+"</button>"
      +'<button type="button" data-pred="falls">'+L("هيقل","It falls")+"</button>"
      +'<button type="button" data-pred="stays">'+L("هيفضل زي ما هو","It stays the same")+"</button></div>";
  }else if(g.step==="explore"){
    html='<div class="e9p-checks" style="margin-top:0">'
      +'<span class="'+(g.front?"done":"")+'">'+(g.front?"✓ ":"")+L("العلامة الأمامية","Front marker")+"</span>"
      +'<span class="'+(g.back?"done":"")+'">'+(g.back?"✓ ":"")+L("العلامة الخلفية","Back marker")+"</span>"
      +'<span class="'+(g.rotated?"done":"")+'">'+(g.rotated?"✓ ":"")+L("تدوير 80 درجة","Rotate 80 degrees")+"</span></div>";
  }else if(g.step==="result"){
    var verdict=g.prediction==="stays"
      ?L("توقّعك كان صح: ","Your prediction was right: ")
      :L("اللي حصل غير التوقّع: ","What happened was different: ");
    html="<p>"+verdict+L(
      "نفس فرق الزئبق في كل مكان وعلى كل زاوية، لأن العمق ما اتغيرش. الضغط يعتمد على العمق بس، ودلوقتي غيّر المحطة وشوفه بيتحرك.",
      "the same mercury difference everywhere and at every angle, because the depth did not change. Pressure depends on depth only; now change station and watch it step.")+"</p>"
      +'<div class="row"><button type="button" data-gate-done="1">'
      +L("ابدأ القياس","Start measuring")+"</button></div>";
  }else{
    el.style.display="none";el.innerHTML="";return;
  }
  if(el.innerHTML!==html){
    el.innerHTML=html;
    el.querySelectorAll("[data-pred]").forEach(function(b){
      b.addEventListener("click",function(){
        g.prediction=b.getAttribute("data-pred");
        g.stationH=shippedState().st.h;
        g.step="explore";P.mode="explore";
        buildChips();sync(true);
      },{signal:P.ac?P.ac.signal:undefined});
      P.listeners++;
    });
    var doneBtn=el.querySelector("[data-gate-done]");
    if(doneBtn){
      doneBtn.addEventListener("click",function(){
        g.done=true;P.mode="depth";buildChips();sync(true);
      },{signal:P.ac?P.ac.signal:undefined});
      P.listeners++;
    }
  }
}
function gateProgress(){
  var g=P.gate;
  if(!g||!g.needed||g.done)return;
  if(g.step==="station"){
    var h=shippedState().st.h;
    if(h>=0.20&&h<=0.40){g.step="predict";}
  }
  if(g.step==="explore"){
    if(Math.abs(P.z-0.08)<=0.03)g.front=true;
    if(Math.abs(P.z+0.08)<=0.03)g.back=true;
    if(P.theta>=80)g.rotated=true;
    if(g.front&&g.back&&g.rotated)g.step="result";
  }
}

/* ---------- chips + station strip ---------- */
function buildChips(){
  var el=P.chipsEl;
  if(P.exam){
    el.innerHTML=
      '<button type="button" class="mode on" disabled>'
      +L("العمق بس، المكان والزاوية مقفولين","Depth only, place and angle locked")+"</button>"
      +'<button type="button" data-act="view">'+L("رجّع الكاميرا","Reset view")+"</button>"
      +'<button type="button" data-act="2d">'+L("عرض ثنائي الأبعاد","2D view")+"</button>";
  }else{
    var locked=P.gate&&P.gate.needed&&!P.gate.done&&P.gate.step==="explore";
    el.innerHTML=
      '<button type="button" class="mode'+(P.mode==="depth"?" on":"")+'" data-mode="depth"'
      +(locked?" disabled":"")+">"+L("العمق","Depth")+"<br><small>"
      +L("المكان والزاوية ثابتين","x, z, angle held")+"</small></button>"
      +'<button type="button" class="mode'+(P.mode==="explore"?" on":"")+'" data-mode="explore">'
      +L("استكشاف","Explore")+"<br><small>"+L("العمق والزاوية ثابتين","depth, angle held")+"</small></button>"
      +'<button type="button" class="mode'+(P.mode==="rotate"?" on":"")+'" data-mode="rotate">'
      +L("تدوير","Rotate")+"<br><small>"+L("العمق والمكان ثابتين","depth, place held")+"</small></button>"
      +'<button type="button" data-act="pos" title="'+L("رجّع المجس للوسط","Reset probe position")+'">⌂</button>'
      +'<button type="button" data-act="view" title="'+L("رجّع الكاميرا","Reset view")+'">⟲</button>'
      +'<button type="button" data-act="2d">'+L("ثنائي الأبعاد","2D")+"</button>";
  }
  el.querySelectorAll("[data-mode]").forEach(function(b){
    b.addEventListener("click",function(){
      P.mode=b.getAttribute("data-mode");buildChips();sync(true);
    },{signal:P.ac?P.ac.signal:undefined});
    P.listeners++;
  });
  el.querySelectorAll("[data-act]").forEach(function(b){
    b.addEventListener("click",function(){
      var act=b.getAttribute("data-act");
      if(act==="2d"){choose2D();}
      else if(act==="view"){
        P.cam={az:window.innerWidth<701?-20:-28,el:window.innerWidth<701?35:30,zoom:1};
        queueRender();
      }else if(act==="pos"){
        P.x=0;P.z=0;P.theta=0;sync(true);
      }
    },{signal:P.ac?P.ac.signal:undefined});
    P.listeners++;
  });
}
function buildStation(){
  var el=P.stationEl;
  el.innerHTML=STATIONS.map(function(h){
    return '<button type="button" data-h="'+h+'">'+h.toFixed(2)+"<i></i></button>";
  }).join("");
  el.querySelectorAll("[data-h]").forEach(function(b){
    b.addEventListener("click",function(){
      setStation(parseFloat(b.getAttribute("data-h")));
    },{signal:P.ac?P.ac.signal:undefined});
    P.listeners++;
  });
}
function setStation(h){
  if(P.gate&&P.gate.needed&&!P.gate.done&&P.gate.step==="explore")return;
  if(P.bench.h===h)return;
  P.bench.h=h;
  if(P.sess._fmPaint)P.sess._fmPaint();
  sync(true);
}
function choose2D(){
  try{localStorage.setItem("orbExp9PilotView","2d");}catch(e){}
  teardown();
  if(typeof window.__e9pChip==="function")window.__e9pChip();
}

/* ---------- sync shipped state into the presentation ---------- */
function sync(force){
  if(!P||P.disposed)return;
  var nowExam=examLocked();
  if(nowExam!==P.exam){
    P.exam=nowExam;
    if(nowExam){P.mode="depth";P.x=0;P.z=0;P.theta=0;}
    buildChips();force=true;
  }
  var s=shippedState(),sm=s.sm,st=s.st;
  /* liquid switch before the gate completes resets its progress,
     because the baseline reading changed; after the gate it
     never repeats per liquid */
  if(P.gate&&P.gate.needed&&!P.gate.done&&(P.bench.ix||0)!==P.gate.liquidIx){
    P.gate.liquidIx=P.bench.ix||0;
    P.gate.step="station";P.gate.prediction=null;
    P.gate.front=P.gate.back=P.gate.rotated=false;P.gate.stationH=null;
    P.mode="depth";buildChips();force=true;
  }
  gateProgress();
  var keypadOpen=!!P.shell.querySelector(".ww-keypad.open");
  var lang=EN()?"en":"ar";
  var sig=[st.h,st.dh,P.bench.ix,sm.rows.length,P.mode,P.reading,keypadOpen,
    P.gate?P.gate.step+":"+P.gate.front+P.gate.back+P.gate.rotated:"",
    P.exam,P.sess.finished,lang,totalRows()].join("|");
  if(!force&&sig===P.sig){updateProbe();return;}
  P.sig=sig;
  if(lang!==P.lang){P.lang=lang;P.root.dir=EN()?"ltr":"rtl";buildChips();buildStation();}
  P.root.classList.toggle("reading",P.reading);
  P.instr.textContent=(P.gate&&P.gate.needed&&!P.gate.done)
    ?gateInstruction():modeInstruction();
  renderGate();
  /* manometer: reading state, or keypad-open window at reading scale */
  var reading=P.reading||keypadOpen;
  P.manoSvg.innerHTML=manometerSVG(st.dh,reading,keypadOpen&&window.innerWidth<=700);
  P.manoCap.textContent=L("المانومتر الزئبقي","Mercury manometer")
    +" · "+L(sm.nameAr,sm.nameEn);
  P.manoTap.textContent=P.reading
    ?L("اضغط للتصغير","Tap to shrink")
    :L("اضغط للتكبير والقراءة","Tap to enlarge and read");
  /* station strip */
  var counted={};
  sm.rows.forEach(function(r){if(r.counted)counted[r.h]=true;});
  var countedHs=Object.keys(counted).map(Number);
  P.stationEl.querySelectorAll("[data-h]").forEach(function(b){
    var h=parseFloat(b.getAttribute("data-h"));
    b.classList.toggle("on",h===st.h);
    b.classList.toggle("hasrow",!!counted[h]);
    var suggest=false;
    if(!P.exam&&!counted[h]&&h!==st.h){
      if(!countedHs.length)suggest=(h===0.10||h===0.60);
      else{
        var mn=Math.min.apply(null,countedHs),mx=Math.max.apply(null,countedHs);
        suggest=(h<mn||h>mx)&&sm.rows.length<11;
      }
    }
    b.classList.toggle("suggest",suggest);
    b.disabled=!!(P.gate&&P.gate.needed&&!P.gate.done&&P.gate.step==="explore");
    b.setAttribute("aria-pressed",h===st.h?"true":"false");
  });
  updateProbe();
  queueRender();
}
function updateProbe(){
  if(!P.gl)return;
  var T=window.THREE,s=shippedState(),st=s.st;
  var cy=SURF_Y-st.h;
  P.gl.probe.position.set(P.x,cy,P.z);
  P.gl.head.rotation.z=-P.theta*Math.PI/180;
  P.gl.depthPlane.position.y=cy;
  var pos=P.gl.depthLine.geometry.getAttribute("position");
  pos.setXYZ(0,P.x,SURF_Y,P.z);pos.setXYZ(1,P.x,cy,P.z);pos.needsUpdate=true;
  var col=new T.Color(s.sm.col);
  P.gl.liquidMat.color.copy(col);
  P.gl.surfMat.color.copy(col).lerp(new T.Color(0xffffff),0.25);
  var showMarks=P.gate&&P.gate.needed&&!P.gate.done&&P.gate.step==="explore";
  P.gl.markers.visible=!!showMarks;
  if(showMarks){
    var mtx=new T.Matrix4(),rot=new T.Matrix4().makeRotationX(Math.PI/2);
    [0.08,-0.08].forEach(function(z,i){
      mtx.makeTranslation(0,cy,z).multiply(rot);
      P.gl.markers.setMatrixAt(i,mtx);
      var done=i===0?P.gate.front:P.gate.back;
      P.gl.markers.setColorAt(i,new T.Color(done?0x2fd4a7:0xf0b93e));
    });
    P.gl.markers.instanceMatrix.needsUpdate=true;
    if(P.gl.markers.instanceColor)P.gl.markers.instanceColor.needsUpdate=true;
  }
  /* 3D manometer mercury mirrors the displayed difference */
  var sepM=st.dh*0.0036,zeroY=0.27;
  var openY=zeroY+sepM/2,connY=zeroY-sepM/2,bendY=0.075;
  function setMerc(mesh,x,topY){
    var hgt=Math.max(0.01,topY-bendY);
    mesh.scale.y=hgt;mesh.position.set(x,bendY+hgt/2,0.028);
  }
  setMerc(P.gl.mercL,-0.035,connY);
  setMerc(P.gl.mercR,0.035,openY);
  /* hose from the housing nipple to the manifold */
  var nip=new T.Vector3(0,-0.037,0);
  P.gl.head.updateMatrixWorld();
  var from=P.gl.head.localToWorld(nip.clone());
  P.gl.rebuildHose(from);
}

/* ---------- rendering: on demand, paused when covered ---------- */
function covered(){
  if(document.hidden)return true;
  return !!P.shell.querySelector(
    ".ww-drawer.open,.ww-menu.open,.ww-info.open,.ww-keypad.open");
}
function queueRender(){
  if(!P||P.disposed||!P.renderer||P.renderQueued)return;
  P.renderQueued=true;
  P.raf=requestAnimationFrame(function(){
    P.renderQueued=false;
    if(!P||P.disposed||!P.renderer)return;
    if(covered())return;
    var w=P.stage.clientWidth,h=P.stage.clientHeight;
    if(w<10||h<10)return;
    if(P.canvas.width!==Math.round(w*P.renderer.getPixelRatio())||
       P.canvas.height!==Math.round(h*P.renderer.getPixelRatio())){
      P.renderer.setSize(w,h,false);
      P.gl.cam.aspect=w/h;P.gl.cam.updateProjectionMatrix();
    }
    var az=P.cam.az*Math.PI/180,el=P.cam.el*Math.PI/180;
    var aspect=w/h;
    var fitH=0.46/Math.tan(20*Math.PI/180);
    var fitW=0.49/(Math.tan(20*Math.PI/180)*aspect);
    var dist=Math.max(fitH,fitW)/P.cam.zoom;
    var target=new window.THREE.Vector3(0.13,0.34,0);
    P.gl.cam.position.set(
      target.x+dist*Math.sin(az)*Math.cos(el),
      target.y+dist*Math.sin(el),
      target.z+dist*Math.cos(az)*Math.cos(el));
    P.gl.cam.lookAt(target);
    P.renderer.render(P.gl.scene,P.gl.cam);
    P.lastCalls=P.renderer.info.render.calls;
    P.lastTris=P.renderer.info.render.triangles;
  });
}

/* ---------- pointer: probe drag per mode, orbit on background ---------- */
function bindPointer(){
  var canvas=P.canvas,T=window.THREE;
  function on(el,ev,fn,opts){
    var o=Object.assign({},opts||{});
    if(P.ac)o.signal=P.ac.signal;
    el.addEventListener(ev,fn,o);P.listeners++;
  }
  function probeScreenDist(e){
    var r=canvas.getBoundingClientRect();
    var v=new T.Vector3();
    P.gl.probe.getWorldPosition(v);v.y+=0.05;v.project(P.gl.cam);
    var px=(v.x*0.5+0.5)*r.width+r.left,py=(-v.y*0.5+0.5)*r.height+r.top;
    return Math.hypot(e.clientX-px,e.clientY-py);
  }
  function rayPlaneY(e,y){
    var r=canvas.getBoundingClientRect();
    var ndc=new T.Vector2(((e.clientX-r.left)/r.width)*2-1,
      -((e.clientY-r.top)/r.height)*2+1);
    var ray=new T.Raycaster();ray.setFromCamera(ndc,P.gl.cam);
    var plane=new T.Plane(new T.Vector3(0,1,0),-y);
    var out=new T.Vector3();
    return ray.ray.intersectPlane(plane,out)?out:null;
  }
  on(canvas,"pointerdown",function(e){
    if(P.drag)return; /* second finger during a probe drag is ignored */
    canvas.setPointerCapture&&canvas.setPointerCapture(e.pointerId);
    var near=probeScreenDist(e)<=64;
    var st=shippedState().st;
    if(near&&!P.sess.finished){
      var grab=null;
      if(P.mode==="explore"){
        var p=rayPlaneY(e,SURF_Y-st.h);
        if(p)grab={dx:P.x-p.x,dz:P.z-p.z};
      }
      P.drag={id:e.pointerId,kind:"probe",x0:e.clientX,y0:e.clientY,
        h0:st.h,theta0:P.theta,grab:grab};
    }else{
      P.pointers[e.pointerId]={x:e.clientX,y:e.clientY};
      P.drag={id:e.pointerId,kind:"orbit",x0:e.clientX,y0:e.clientY};
    }
    e.preventDefault();
  });
  on(canvas,"pointermove",function(e){
    if(!P.drag)return;
    if(P.drag.kind==="orbit"){
      var ids=Object.keys(P.pointers);
      if(ids.length===2&&P.pointers[e.pointerId]){
        P.pointers[e.pointerId]={x:e.clientX,y:e.clientY};
        var a=P.pointers[ids[0]],b=P.pointers[ids[1]];
        var d=Math.hypot(a.x-b.x,a.y-b.y);
        if(P.lastPinch)P.cam.zoom=clamp(P.cam.zoom*d/P.lastPinch,0.8,1.6);
        P.lastPinch=d;queueRender();return;
      }
      if(e.pointerId!==P.drag.id)return;
      P.cam.az=clamp(P.cam.az-(e.clientX-P.drag.x0)*0.22,-40,40);
      P.cam.el=clamp(P.cam.el+(e.clientY-P.drag.y0)*0.18,28,50);
      P.drag.x0=e.clientX;P.drag.y0=e.clientY;
      queueRender();return;
    }
    if(e.pointerId!==P.drag.id)return;
    var st=shippedState().st;
    if(P.mode==="depth"){
      if(P.gate&&P.gate.needed&&!P.gate.done&&P.gate.step==="explore")return;
      var pxPerM=Math.max(180,P.stage.clientHeight/0.84);
      var hRaw=P.drag.h0+(e.clientY-P.drag.y0)/pxPerM;
      var best=STATIONS[0];
      STATIONS.forEach(function(h){
        if(Math.abs(h-hRaw)<Math.abs(best-hRaw))best=h;
      });
      /* 0.012 m hysteresis around the midpoint between stations */
      if(best!==st.h&&Math.abs(hRaw-st.h)>=0.025-0.012)setStation(best);
    }else if(P.mode==="explore"){
      var p=rayPlaneY(e,SURF_Y-st.h);
      if(p&&P.drag.grab){
        P.x=clamp(p.x+P.drag.grab.dx,-0.20,0.20);
        P.z=clamp(p.z+P.drag.grab.dz,-0.11,0.11);
        gateProgress();updateProbe();queueRender();sync(false);
      }
    }else if(P.mode==="rotate"){
      var th=P.drag.theta0+(e.clientX-P.drag.x0)*0.5;
      [0,45,90].forEach(function(snap){
        if(Math.abs(th-snap)<=6)th=snap;
      });
      P.theta=clamp(th,0,90);
      gateProgress();updateProbe();queueRender();sync(false);
    }
  });
  function end(e){
    if(P.drag&&e.pointerId===P.drag.id)P.drag=null;
    delete P.pointers[e.pointerId];
    if(Object.keys(P.pointers).length<2)P.lastPinch=0;
    sync(true);
  }
  on(canvas,"pointerup",end);
  on(canvas,"pointercancel",end);
  on(canvas,"wheel",function(e){
    P.cam.zoom=clamp(P.cam.zoom*(e.deltaY>0?0.92:1.08),0.8,1.6);
    queueRender();e.preventDefault();
  },{passive:false});
  P.stage.tabIndex=0;
  on(P.stage,"keydown",function(e){
    var st=shippedState().st,i=STATIONS.indexOf(st.h),used=true;
    if(P.mode==="depth"){
      if(e.key==="ArrowDown")setStation(STATIONS[Math.min(10,i+1)]);
      else if(e.key==="ArrowUp")setStation(STATIONS[Math.max(0,i-1)]);
      else used=false;
    }else if(P.mode==="explore"){
      if(e.key==="ArrowLeft")P.x=clamp(P.x-0.02,-0.20,0.20);
      else if(e.key==="ArrowRight")P.x=clamp(P.x+0.02,-0.20,0.20);
      else if(e.key==="ArrowUp")P.z=clamp(P.z-0.02,-0.11,0.11);
      else if(e.key==="ArrowDown")P.z=clamp(P.z+0.02,-0.11,0.11);
      else used=false;
      gateProgress();sync(true);
    }else{
      if(e.key==="ArrowRight")P.theta=clamp(P.theta+5,0,90);
      else if(e.key==="ArrowLeft")P.theta=clamp(P.theta-5,0,90);
      else used=false;
      gateProgress();sync(true);
    }
    if(used)e.preventDefault();
  });
}

/* ---------- clean teardown: no leaked listeners or GL ---------- */
function teardown(){
  if(!P||P.disposed)return;
  P.disposed=true;P.active=false;
  P.timers.forEach(clearInterval);P.timers=[];
  if(P.raf)cancelAnimationFrame(P.raf);
  if(P.ac)P.ac.abort();
  if(P.gl){
    P.gl.scene.traverse(function(o){
      if(o.geometry)o.geometry.dispose();
      if(o.material){
        (Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){
          if(m.map)m.map.dispose();m.dispose();
        });
      }
    });
  }
  if(P.renderer){
    P.renderer.dispose();
    if(P.renderer.forceContextLoss)P.renderer.forceContextLoss();
    P.renderer=null;
  }
  if(P.root&&P.root.parentNode)P.root.parentNode.removeChild(P.root);
  if(P.svg)P.svg.style.visibility="";
  if(P.zoom)P.zoom.style.display="";
  if(P.shell)P.shell.classList.remove("e9p-on");
  P.listeners=0;
  var keep=P;
  P=null;
  if(window.__ORB_EXP9_PILOT){
    window.__ORB_EXP9_PILOT.active=false;
    window.__ORB_EXP9_PILOT.lastTeardown={
      listeners:keep.listeners,timers:keep.timers.length,
      rendererDisposed:!keep.renderer,rootRemoved:!keep.root.parentNode};
  }
}

window.__ORB_EXP9_PILOT={active:false,mount:mount,teardown:teardown,
  state:function(){
    if(!P)return{active:false};
    var s=shippedState();
    return{active:true,mode:P.mode,x:P.x,z:P.z,theta:P.theta,
      h:s.st.h,dh:s.st.dh,exam:P.exam,reading:P.reading,
      gate:P.gate?{needed:P.gate.needed,done:P.gate.done,step:P.gate.step,
        prediction:P.gate.prediction,front:P.gate.front,back:P.gate.back,
        rotated:P.gate.rotated}:null,
      calls:P.lastCalls||0,tris:P.lastTris||0,listeners:P.listeners};
  },
  setPose:function(x,z,theta){
    if(!P)return;
    P.x=clamp(x,-0.20,0.20);P.z=clamp(z,-0.11,0.11);P.theta=clamp(theta,0,90);
    gateProgress();updateProbe();queueRender();sync(true);
  },
  setMode:function(m){if(P){P.mode=m;buildChips();sync(true);}}};
mount();
})();
