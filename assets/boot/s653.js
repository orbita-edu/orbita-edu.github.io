"use strict";
/* ============================================================
   ARENA PASS: REALISTIC 3D APPARATUS BENCHES (2026-12-16,
   Mohamed: focus, understand how things work, correct work
   beats speed; simulation quality itself must be far better;
   experiments should become 3D with realistic apparatus;
   run Arena on everything; simple, and they truly learn).

   Arena bracket, judged before building:
   A) Convert every core bench to three.js in one pass.
      FATAL: 130 graded benches share engines and saved
      progress; one sweep breaks grading and phone performance.
   B) Fake depth with shaded SVG everywhere.
      FATAL: not 3D, apparatus still reads as icons.
   C) One shared realistic 3D apparatus engine, mounted on
      the virtual-world benches (mechanics, optics, thermo),
      driven by the SAME pure physics solvers the 2D bench
      grades with (window.__ORB_VWORLD.solve), fixed-step
      integration for motion, orbit camera by drag and pinch,
      2D bench always one tap away as fallback and for
      component dragging. WINNER: real 3D, real physics,
      nothing graded is touched, and the engine is the
      foundation the core benches roll onto one by one.
   three.js loads lazily, only when a bench is first opened.
   ============================================================ */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
var DOMS=[["mech","scr-vworld-mech"],["optics","scr-vworld-optics"],["thermo","scr-vworld-thermo"]];
var reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;

function ensureStyle(){
  if(document.getElementById("vw3dStyle"))return;
  var st=document.createElement("style");st.id="vw3dStyle";
  st.textContent=[
  ".vw3d-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 10px}",
  ".vw3d-bar button{min-height:48px;padding:8px 16px;border-radius:13px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}",
  ".vw3d-bar button.on{background:var(--teal);border-color:var(--teal);color:#fff}",
  ".vw3d-bar .vw3d-hint{color:var(--muted);font-size:.86rem;line-height:1.6}",
  ".vw3d-box{position:relative;border-radius:18px;overflow:hidden;background:#10262b;border:1px solid rgba(47,212,167,.35);height:min(62vh,520px);min-height:340px}",
  "@media(max-width:640px){.vw3d-box{height:380px;min-height:320px}}",
  ".vw3d-box canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}",
  ".vw3d-box canvas:active{cursor:grabbing}",
  ".vw3d-hud{position:absolute;top:10px;inset-inline-start:10px;display:flex;gap:6px;flex-wrap:wrap;max-width:92%;pointer-events:none}",
  ".vw3d-hud span{background:rgba(8,24,28,.82);color:#e9f3f0;border:1px solid rgba(47,212,167,.45);border-radius:10px;padding:5px 10px;font-size:.84rem;font-weight:700;direction:ltr}",
  ".vw3d-legend{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}",
  ".vw3d-legend span{background:var(--chip);color:var(--ink);border-radius:99px;padding:4px 11px;font-size:.82rem}",
  ".vw3d-err{padding:22px;color:#e9f3f0;line-height:1.9}"
  ].join("\n");
  document.head.appendChild(st);
}

var threePromise=null;
function loadThree(){
  if(window.THREE)return Promise.resolve(true);
  if(threePromise)return threePromise;
  threePromise=new Promise(function(resolve){
    var sc=document.createElement("script");
    sc.src="assets/three.min.js?v=20261216a";
    sc.onload=function(){if(!window.THREE)threePromise=null;resolve(!!window.THREE);};
    sc.onerror=function(){threePromise=null;resolve(false);};
    document.head.appendChild(sc);
  });
  return threePromise;
}

/* components are read from the live 2D bench DOM, so the 3D
   apparatus always mirrors the build the student made */
function readComps(scr){
  var out=[];
  scr.querySelectorAll("[data-vw-stage] .vw-comp").forEach(function(g){
    var m=/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(g.getAttribute("transform")||"");
    out.push({type:g.getAttribute("data-type")||"",
      label:g.getAttribute("aria-label")||"",
      x:m?parseFloat(m[1]):480,y:m?parseFloat(m[2]):300,
      v:parseFloat(g.getAttribute("data-val")||"0")||0});
  });
  return out;
}
function signature(comps){
  return comps.map(function(c){return c.type+"@"+Math.round(c.x)+","+Math.round(c.y)+"="+c.v;}).join("|");
}
function solve(dom,comps){
  try{
    var s=window.__ORB_VWORLD&&window.__ORB_VWORLD.solve;
    if(!s)return null;
    return dom==="mech"?s.mechSolve(comps):dom==="optics"?s.opticsSolve(comps):s.thermoSolve(comps);
  }catch(e){return null;}
}
function mapX(x){return clamp((x-480)/105,-4.3,4.3);}
function mapZ(y){return clamp((y-300)/190,-1.15,1.15);}

/* ---------- materials: one honest lab palette ---------- */
function mats(T){
  function std(c,r,m){return new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
  return {
    steel:std(0xb9c2c7,.32,.9), darkMetal:std(0x2b3338,.45,.75),
    black:std(0x171c1f,.55,.35), brass:std(0xc9a24b,.3,1),
    copper:std(0xb87333,.35,1), wood:std(0x9a7350,.78,0),
    benchTop:std(0x6e5638,.72,0), red:std(0xb23a2e,.5,.15),
    teal:std(0x177e6b,.45,.2), amber:std(0xd9902f,.5,.2),
    white:std(0xf2f0e9,.6,0), rubber:std(0x22262a,.9,0),
    glass:new T.MeshPhysicalMaterial({color:0xcfe8ef,roughness:.08,metalness:0,
      transparent:true,opacity:.38,side:T.DoubleSide}),
    hot:new T.MeshStandardMaterial({color:0x8a3324,roughness:.5,metalness:.3,
      emissive:0xff5a26,emissiveIntensity:.55}),
    cold:std(0x3d6e8f,.45,.3)
  };
}
function box(T,M,w,h,d,x,y,z,mat){
  var m=new T.Mesh(new T.BoxGeometry(w,h,d),mat||M.steel);
  m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;return m;
}
function cyl(T,M,r1,r2,h,x,y,z,mat,seg){
  var m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,seg||28),mat||M.steel);
  m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;return m;
}
function tubeBetween(T,M,a,b,r,mat){
  var dir=new T.Vector3().subVectors(b,a),len=dir.length();
  var m=new T.Mesh(new T.CylinderGeometry(r,r,len,10),mat||M.steel);
  m.position.copy(a).addScaledVector(dir,.5);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());
  m.castShadow=true;return m;
}
function dial(T,M,r){
  var g=new T.Group();
  var face=cyl(T,M,r,r,.05,0,0,0,M.white,36);face.rotation.x=Math.PI/2;g.add(face);
  var rim=new T.Mesh(new T.TorusGeometry(r,.035,10,40),M.darkMetal);g.add(rim);
  for(var i=0;i<=10;i++){
    var a=Math.PI*.75-i*(Math.PI*1.5/10);
    var tick=box(T,M,.018,r*.16,.012,Math.cos(a)*r*.8,Math.sin(a)*r*.8,.035,M.black);
    tick.rotation.z=a-Math.PI/2;g.add(tick);
  }
  var needle=box(T,M,.03,r*.78,.014,0,r*.3,.045,M.red);
  var pivot=new T.Group();pivot.add(needle);pivot.position.z=.01;g.add(pivot);
  g.userData.needle=pivot;
  return g;
}
function labelPlate(T,M,w){
  return box(T,M,w,.16,.03,0,0,0,M.brass);
}

/* ---------- realistic apparatus, one builder per component ---------- */
function buildComp(T,M,c){
  var g=new T.Group(),t=c.type;
  function base(w,d){g.add(box(T,M,w,.09,d,0,.045,0,M.darkMetal));}
  function post(h){g.add(cyl(T,M,.035,.045,h,0,h/2+.08,0,M.steel));}
  if(t==="glider"||t==="block"){
    /* air-track glider: channel body, flag, bumper springs */
    g.add(box(T,M,.95,.16,.42,0,.30,0,t==="glider"?M.teal:M.amber));
    g.add(box(T,M,.95,.20,.07,0,.20,.20,M.darkMetal));
    g.add(box(T,M,.95,.20,.07,0,.20,-.20,M.darkMetal));
    g.add(box(T,M,.05,.34,.30,0,.55,0,M.white)); /* photogate flag */
    g.add(cyl(T,M,.05,.05,.22,.55,.30,0,M.brass)).children;
    g.children[g.children.length-1].rotation.z=Math.PI/2;
    var p=labelPlate(T,M,.5);p.position.set(0,.31,.245);g.add(p);
    g.userData.moving=true;
  }else if(t==="hangmass"){
    var discs=Math.max(1,Math.round(c.v/0.05));
    for(var i=0;i<Math.min(discs,8);i++)
      g.add(cyl(T,M,.24,.24,.07,0,.55-i*.075,0,i%2?M.darkMetal:M.steel,32));
    g.add(cyl(T,M,.03,.03,.5,0,.85,0,M.steel));
    var hook=new T.Mesh(new T.TorusGeometry(.09,.025,10,24),M.steel);
    hook.position.y=1.12;hook.castShadow=true;g.add(hook);
    g.userData.hanging=true;
  }else if(t==="pulley"){
    base(.4,.4);post(.62);
    var wheel=new T.Group();wheel.position.set(0,.78,0);
    var disc=cyl(T,M,.30,.30,.07,0,0,0,M.brass,40);disc.rotation.x=Math.PI/2;wheel.add(disc);
    var groove=new T.Mesh(new T.TorusGeometry(.30,.035,10,44),M.darkMetal);wheel.add(groove);
    for(var s=0;s<4;s++){var sp=box(T,M,.05,.52,.09,0,0,0,M.darkMetal);sp.rotation.z=s*Math.PI/4;wheel.add(sp);}
    g.add(wheel);g.userData.wheel=wheel;
  }else if(t==="spring"){
    base(.34,.34);post(.5);
    var pts=[],turns=9,len=1.15;
    for(var k=0;k<=140;k++){var u=k/140,a=u*turns*Math.PI*2;
      pts.push(new T.Vector3(.18+u*len,Math.cos(a)*.13,.0+Math.sin(a)*.13));}
    var helix=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),220,.022,8),M.steel);
    helix.position.y=.42;helix.castShadow=true;g.add(helix);
    g.userData.spring=helix;
  }else if(t==="motor"){
    base(.8,.6);
    var body=cyl(T,M,.30,.30,.72,0,.48,0,M.teal,32);body.rotation.z=Math.PI/2;g.add(body);
    for(var f=0;f<7;f++){var fin=new T.Mesh(new T.TorusGeometry(.315,.02,8,32),M.darkMetal);
      fin.position.set(-.28+f*.09,.48,0);fin.rotation.y=Math.PI/2;g.add(fin);}
    var shaft=cyl(T,M,.05,.05,.4,.55,.48,0,M.steel);shaft.rotation.z=Math.PI/2;g.add(shaft);
    g.add(box(T,M,.34,.22,.3,-.1,.86,0,M.black));
  }else if(t==="photogate"){
    /* two U-shaped gates on the track */
    [-0.85,0.85].forEach(function(off){
      var gate=new T.Group();gate.position.x=off;
      gate.add(box(T,M,.10,.95,.10,0,.48,.34,M.black));
      gate.add(box(T,M,.10,.95,.10,0,.48,-.34,M.black));
      gate.add(box(T,M,.10,.12,.78,0,.98,0,M.black));
      var eye=cyl(T,M,.045,.045,.04,0,.72,.28,new T.MeshStandardMaterial(
        {color:0x330000,emissive:0xff2222,emissiveIntensity:1.4}));
      eye.rotation.x=Math.PI/2;gate.add(eye);
      gate.userData.eye=eye;g.add(gate);
    });
    g.userData.gates=g.children.slice();
  }else if(t==="forcesensor"||t==="encoder"){
    base(.55,.5);post(.45);
    g.add(box(T,M,.62,.5,.34,0,.78,0,M.black));
    var d=dial(T,M,.19);d.position.set(0,.80,.19);g.add(d);
    g.userData.dial=d;
    if(t==="encoder"){
      var disc2=cyl(T,M,.26,.26,.04,0,.78,-.24,M.darkMetal,40);disc2.rotation.x=Math.PI/2;g.add(disc2);
      g.userData.wheel=disc2;
    }
  }else if(t==="flywheel"){
    base(.9,.7);
    g.add(box(T,M,.12,1.0,.12,-.34,.55,0,M.darkMetal));
    g.add(box(T,M,.12,1.0,.12,.34,.55,0,M.darkMetal));
    var fw=new T.Group();fw.position.set(0,1.02,0);
    var rim=new T.Mesh(new T.TorusGeometry(.52,.11,14,48),M.steel);rim.castShadow=true;fw.add(rim);
    for(var q=0;q<6;q++){var spoke=box(T,M,.07,.96,.07,0,0,0,M.darkMetal);spoke.rotation.z=q*Math.PI/6;fw.add(spoke);}
    fw.add(cyl(T,M,.13,.13,.2,0,0,0,M.brass,24)).children;
    fw.children[fw.children.length-1].rotation.x=Math.PI/2;
    g.add(fw);g.userData.wheel=fw;
  }else if(t==="laser"||t==="whitesource"){
    base(.95,.55);
    g.add(box(T,M,.95,.52,.5,0,.42,0,t==="laser"?M.black:M.darkMetal));
    g.add(box(T,M,.7,.08,.34,0,.72,0,M.teal));
    var ap=cyl(T,M,.11,.13,.16,.55,.48,0,M.brass,24);ap.rotation.z=Math.PI/2;g.add(ap);
    var lensGlow=cyl(T,M,.075,.075,.03,.64,.48,0,new T.MeshStandardMaterial(
      {color:0x220000,emissive:t==="laser"?0xff3b30:0xfff2cc,emissiveIntensity:2.2}));
    lensGlow.rotation.z=Math.PI/2;g.add(lensGlow);
    var pl=labelPlate(T,M,.55);pl.position.set(0,.42,.27);g.add(pl);
    g.userData.aperture=new T.Vector3(.66,.48,0);
  }else if(t==="lens"||t==="polarizer"||t==="grating"||t==="slit"||t==="mirror"){
    base(.5,.5);post(.30);
    var ring=new T.Mesh(new T.TorusGeometry(.42,.055,12,48),
      t==="mirror"?M.brass:M.darkMetal);
    ring.position.y=.82;ring.rotation.y=Math.PI/2;ring.castShadow=true;g.add(ring);
    var disc3;
    if(t==="lens"){
      disc3=new T.Mesh(new T.SphereGeometry(.40,36,20),M.glass);
      disc3.scale.set(.22,1,1);disc3.position.y=.82;g.add(disc3);
    }else if(t==="mirror"){
      disc3=cyl(T,M,.40,.40,.035,0,.82,0,new T.MeshStandardMaterial(
        {color:0xe8f2f5,roughness:.05,metalness:1}),44);
      disc3.rotation.z=Math.PI/2;g.add(disc3);
    }else if(t==="polarizer"){
      disc3=cyl(T,M,.40,.40,.03,0,.82,0,new T.MeshPhysicalMaterial(
        {color:0x5a4a72,roughness:.15,transparent:true,opacity:.55,side:T.DoubleSide}),44);
      disc3.rotation.z=Math.PI/2;g.add(disc3);
      var marker=box(T,M,.03,.78,.05,0,.82,0,M.amber);
      var holder=new T.Group();holder.position.y=.82;marker.position.y=0;
      holder.add(marker);g.add(holder);g.userData.polar=holder;
      holder.rotation.x=(c.v||0)*Math.PI/180;
    }else if(t==="grating"){
      disc3=box(T,M,.03,.76,.76,0,.82,0,new T.MeshPhysicalMaterial(
        {color:0x9fd8e8,roughness:.1,transparent:true,opacity:.4,side:T.DoubleSide}));
      g.add(disc3);
      for(var ln=-5;ln<=5;ln++)g.add(box(T,M,.045,.76,.012,0,.82,ln*.065,M.steel));
    }else{ /* slit */
      g.add(box(T,M,.04,.8,.30,0,.82,.24,M.black));
      g.add(box(T,M,.04,.8,.30,0,.82,-.24,M.black));
    }
    g.add(cyl(T,M,.05,.05,.16,0,.34,0,M.brass));
  }else if(t==="prism"){
    base(.6,.6);post(.28);
    var shape=new T.Shape();
    shape.moveTo(-.34,0);shape.lineTo(.34,0);shape.lineTo(0,.62);shape.closePath();
    var prism=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.5,bevelEnabled:true,
      bevelThickness:.02,bevelSize:.02,bevelSegments:2}),M.glass);
    prism.position.set(0,.40,-.25);prism.castShadow=true;g.add(prism);
  }else if(t==="screen"){
    base(.5,.9);post(.25);
    g.add(box(T,M,.07,1.25,1.15,0,.95,0,M.white));
    g.add(box(T,M,.05,1.35,1.25,-.03,.95,0,M.darkMetal));
    g.userData.screenFace=.05;
  }else if(t==="detector"){
    base(.6,.55);post(.35);
    g.add(box(T,M,.55,.62,.5,0,.82,0,M.black));
    var eye2=cyl(T,M,.14,.16,.08,-.30,.88,0,M.brass,28);eye2.rotation.z=Math.PI/2;g.add(eye2);
    var dd=dial(T,M,.16);dd.position.set(0,.82,.27);g.add(dd);g.userData.dial=dd;
  }else if(t==="hotres"||t==="coldres"){
    var tank=cyl(T,M,.52,.52,1.05,0,.62,0,t==="hotres"?M.hot:M.cold,36);g.add(tank);
    g.add(cyl(T,M,.56,.56,.09,0,1.18,0,M.darkMetal,36));
    g.add(cyl(T,M,.56,.56,.09,0,.06,0,M.darkMetal,36));
    var gd=dial(T,M,.17);gd.position.set(0,.78,.53);g.add(gd);g.userData.dial=gd;
    g.add(cyl(T,M,.07,.07,.4,.3,1.38,0,M.copper));
  }else if(t==="boiler"){
    var drum=cyl(T,M,.55,.55,1.25,0,.78,0,M.steel,36);drum.rotation.z=Math.PI/2;g.add(drum);
    [-.45,0,.45].forEach(function(off){
      var band=new T.Mesh(new T.TorusGeometry(.56,.035,10,40),M.darkMetal);
      band.position.set(off,.78,0);band.rotation.y=Math.PI/2;g.add(band);});
    g.add(box(T,M,.9,.34,.8,0,.17,0,M.red));
    var bd=dial(T,M,.16);bd.position.set(.3,1.05,.48);g.add(bd);g.userData.dial=bd;
    g.add(cyl(T,M,.08,.08,.55,-.35,1.55,0,M.copper));
  }else if(t==="turbine"){
    base(1.15,.85);
    var casing=cyl(T,M,.52,.52,.72,0,.72,0,M.teal,36);casing.rotation.z=Math.PI/2;g.add(casing);
    var rotor=new T.Group();rotor.position.set(.40,.72,0);
    for(var b=0;b<9;b++){
      var blade=box(T,M,.04,.42,.16,0,.24,0,M.brass);
      var holder2=new T.Group();holder2.rotation.x=b*Math.PI*2/9;
      blade.rotation.x=.5;holder2.add(blade);rotor.add(holder2);
    }
    rotor.add(cyl(T,M,.12,.12,.16,0,0,0,M.darkMetal,20)).children;
    rotor.children[rotor.children.length-1].rotation.z=Math.PI/2;
    g.add(rotor);g.userData.rotor=rotor;
    g.add(cyl(T,M,.13,.16,.5,-.55,.95,0,M.copper));
  }else if(t==="piston"){
    base(1.25,.7);
    var barrel=cyl(T,M,.40,.40,1.05,-.05,.68,0,M.steel,36);barrel.rotation.z=Math.PI/2;g.add(barrel);
    var head=cyl(T,M,.44,.44,.1,-.6,.68,0,M.darkMetal,36);head.rotation.z=Math.PI/2;g.add(head);
    var rod=cyl(T,M,.06,.06,.85,.75,.68,0,M.brass);rod.rotation.z=Math.PI/2;g.add(rod);
    var cross=box(T,M,.16,.5,.5,1.05,.68,0,M.darkMetal);g.add(cross);
    g.userData.piston={rod:rod,cross:cross};
  }else if(t==="nozzle"){
    base(.8,.6);post(.35);
    var cone=cyl(T,M,.13,.42,.95,0,.78,0,M.copper,36);cone.rotation.z=Math.PI/2;g.add(cone);
    var throat=new T.Mesh(new T.TorusGeometry(.20,.045,10,32),M.brass);
    throat.position.set(.05,.78,0);throat.rotation.y=Math.PI/2;g.add(throat);
  }else if(t==="pump"||t==="compressor"){
    base(.95,.75);
    var volute=cyl(T,M,.44,.44,.42,0,.62,0,t==="pump"?M.teal:M.amber,36);
    volute.rotation.x=Math.PI/2;g.add(volute);
    var imp=new T.Group();imp.position.set(0,.62,.24);
    for(var v=0;v<6;v++){var vb=box(T,M,.06,.34,.04,0,.17,0,M.brass);
      var vh=new T.Group();vh.rotation.z=v*Math.PI/3;vh.add(vb);imp.add(vh);}
    g.add(imp);g.userData.rotor=imp;g.userData.rotorAxis="z";
    var mot=cyl(T,M,.27,.27,.6,-.62,.62,0,M.darkMetal,28);mot.rotation.z=Math.PI/2;g.add(mot);
    g.add(cyl(T,M,.09,.09,.5,.25,1.25,0,M.copper));
  }else if(t==="condenser"){
    base(1.1,.8);
    for(var coil=0;coil<5;coil++){
      var loop=new T.Mesh(new T.TorusGeometry(.34,.045,10,36),M.copper);
      loop.position.set(-.42+coil*.21,.68,0);loop.rotation.y=Math.PI/2;
      loop.castShadow=true;g.add(loop);
    }
    g.add(box(T,M,1.05,.1,.75,0,1.12,0,M.darkMetal));
    var fan=cyl(T,M,.26,.26,.07,0,1.22,0,M.black,32);g.add(fan);
    g.userData.rotor=fan;g.userData.rotorAxis="y";
  }else if(t==="throttle"){
    base(.7,.6);
    var pipe=cyl(T,M,.16,.16,.95,0,.55,0,M.copper,28);pipe.rotation.z=Math.PI/2;g.add(pipe);
    g.add(cyl(T,M,.07,.07,.45,0,.92,0,M.steel));
    var wheel2=new T.Group();wheel2.position.y=1.18;
    var wr=new T.Mesh(new T.TorusGeometry(.30,.04,10,40),M.red);
    wr.rotation.x=Math.PI/2;wr.castShadow=true;wheel2.add(wr);
    for(var w2=0;w2<3;w2++){var wsp=box(T,M,.56,.04,.05,0,0,0,M.red);
      wsp.rotation.y=w2*Math.PI/3;wheel2.add(wsp);}
    g.add(wheel2);g.userData.rotor=wheel2;g.userData.rotorAxis="y";
  }else{
    base(.7,.6);
    g.add(box(T,M,.7,.62,.5,0,.55,0,M.darkMetal));
    var fd=dial(T,M,.18);fd.position.set(0,.58,.27);g.add(fd);g.userData.dial=fd;
  }
  g.userData.type=t;g.userData.comp=c;
  return g;
}

/* ---------- bench scene ---------- */
var envTex=null;
function buildScene(T,dom,comps,sol,renderer){
  var M=mats(T);
  var scene=new T.Scene();
  scene.background=new T.Color(0x17363f);
  scene.fog=new T.Fog(0x17363f,17,32);
  var hemi=new T.HemisphereLight(0xdff3ee,0x24333a,1.1);scene.add(hemi);
  var key=new T.DirectionalLight(0xffffff,1.9);
  key.position.set(5,8,5);key.castShadow=true;
  var shadowPx=window.innerWidth<640?512:1024;key.shadow.mapSize.set(shadowPx,shadowPx);
  key.shadow.camera.left=-7;key.shadow.camera.right=7;
  key.shadow.camera.top=7;key.shadow.camera.bottom=-7;
  scene.add(key);
  var rim=new T.DirectionalLight(0x9fe8d4,1.0);rim.position.set(-6,4,-5);scene.add(rim);
  try{
    if(renderer&&T.RoomEnvironment&&T.PMREMGenerator){
      if(!envTex){
        var pm=new T.PMREMGenerator(renderer);
        envTex=pm.fromScene(new T.RoomEnvironment(),.04).texture;
        pm.dispose();
      }
      scene.environment=envTex;
    }
  }catch(e){}

  /* bench: wooden top, steel legs, floor fading into backdrop */
  var bench=new T.Group();
  var top=box(T,M,10.2,.28,3.9,0,-.14,0,M.benchTop);bench.add(top);
  bench.add(box(T,M,10.2,.07,3.9,0,.035,0,M.wood));
  [[-4.7,-1.6],[4.7,-1.6],[-4.7,1.6],[4.7,1.6]].forEach(function(p){
    bench.add(box(T,M,.22,2.1,.22,p[0],-1.32,p[1],M.darkMetal));});
  var floor=new T.Mesh(new T.PlaneGeometry(60,40),
    new T.MeshStandardMaterial({color:0x16303a,roughness:.95}));
  floor.rotation.x=-Math.PI/2;floor.position.y=-2.38;floor.receiveShadow=true;
  scene.add(floor);scene.add(bench);
  var back=new T.Mesh(new T.PlaneGeometry(60,22),
    new T.MeshStandardMaterial({color:0x14313a,roughness:1}));
  back.position.set(0,6,-7.5);scene.add(back);

  var anim={groups:[],dom:dom,sol:sol,comps:comps};
  if(dom==="mech"){
    /* air track with drilled holes and ruler */
    var track=new T.Group();
    track.add(box(T,M,8.8,.16,.62,0,.16,0,M.steel));
    track.add(box(T,M,8.8,.10,.10,0,.28,.30,M.darkMetal));
    track.add(box(T,M,8.8,.10,.10,0,.28,-.30,M.darkMetal));
    for(var hx=-4.2;hx<=4.2;hx+=.3)
      track.add(cyl(T,M,.022,.022,.02,hx,.245,0,M.black,10));
    for(var rx=-4;rx<=4;rx+=.5)
      track.add(box(T,M,.02,.012,rx%1===0?.16:.09,rx,.245,.42,M.white));
    track.add(box(T,M,.5,.5,.8,-4.55,.25,0,M.darkMetal)); /* blower end */
    scene.add(track);
  }else if(dom==="optics"){
    var rail=new T.Group();
    rail.add(box(T,M,9.2,.14,.5,0,.10,0,M.darkMetal));
    rail.add(box(T,M,9.2,.06,.12,0,.20,.14,M.steel));
    rail.add(box(T,M,9.2,.06,.12,0,.20,-.14,M.steel));
    for(var tx=-4.4;tx<=4.4;tx+=.4)
      rail.add(box(T,M,.018,.012,.3,tx,.175,0,M.white));
    scene.add(rail);
  }else{
    /* thermo: pipe loop the components sit on */
    var loopPts=[[-3.4,-1.25],[3.4,-1.25],[3.4,1.25],[-3.4,1.25],[-3.4,-1.25]];
    for(var pi=0;pi<4;pi++){
      scene.add(tubeBetween(T,M,
        new T.Vector3(loopPts[pi][0],.34,loopPts[pi][1]),
        new T.Vector3(loopPts[pi+1][0],.34,loopPts[pi+1][1]),.085,M.copper));
    }
    /* flow particles travel the loop, speed from efficiency */
    var N=90,pos=new Float32Array(N*3);
    var geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.BufferAttribute(pos,3));
    var pts=new T.Points(geo,new T.PointsMaterial({color:0xffc46b,size:.09,
      transparent:true,opacity:.9,depthWrite:false}));
    scene.add(pts);anim.flow={pts:pts,pos:pos,N:N,loop:loopPts};
  }

  comps.forEach(function(c){
    var grp=buildComp(T,M,c);
    if(dom==="thermo"){
      grp.position.set(mapX(c.x),0,mapZ(c.y)*1.05);
    }else if(c.type==="hangmass"){
      grp.position.set(mapX(c.x)+.55,-.55,1.05);
    }else if(c.type==="photogate"){
      grp.position.set(mapX(c.x),.22,0);
    }else{
      grp.position.set(mapX(c.x),dom==="optics"?.17:.24,mapZ(c.y)*.55);
    }
    scene.add(grp);anim.groups.push(grp);
  });

  /* connections that teach: string, beam, diffraction */
  if(dom==="mech"){
    var lineGeo=new T.BufferGeometry();
    lineGeo.setAttribute("position",new T.BufferAttribute(new Float32Array(9),3));
    anim.string=new T.Line(lineGeo,new T.LineBasicMaterial({color:0xf5e9c9}));
    scene.add(anim.string);
  }
  if(dom==="optics"&&sol){
    var src=comps.filter(function(c){return c.type==="laser"||c.type==="whitesource";})[0];
    if(src){
      var sx=mapX(src.x)+.66;
      var endC=comps.filter(function(c){return (c.type==="screen"||c.type==="mirror")&&c.x>src.x;})
        .sort(function(a,b){return a.x-b.x;})[0];
      var ex=endC?mapX(endC.x):4.5;
      var beamMat=new T.MeshBasicMaterial({color:src.type==="laser"?0xff5040:0xffe9b0,
        transparent:true,opacity:.28+.5*clamp(sol.I/Math.max(sol.I0,.01),0,1),
        blending:T.AdditiveBlending,depthWrite:false});
      var beam=cyl(T,M,.028,.028,Math.max(ex-sx,.1),0,0,0,beamMat,12);
      beam.rotation.z=Math.PI/2;beam.position.set((sx+ex)/2,1.0,mapZ(src.y)*.55);
      beam.castShadow=false;scene.add(beam);anim.beam=beam;
      var grat=comps.filter(function(c){return c.type==="grating";})[0];
      var scrC=comps.filter(function(c){return c.type==="screen"&&(!grat||c.x>grat.x);})[0];
      if(grat&&scrC&&sol.orders&&sol.orders.length){
        sol.orders.forEach(function(o){
          var dy=Math.tan(o.theta*Math.PI/180)*(mapX(scrC.x)-mapX(grat.x))*.55;
          var y2=clamp(1.0+dy,.35,1.9);
          var ray=tubeBetween(T,M,new T.Vector3(mapX(grat.x),1.0,0),
            new T.Vector3(mapX(scrC.x)-.02,y2,0),.014,
            new T.MeshBasicMaterial({color:0x7fc4f2,transparent:true,opacity:.75,
              blending:T.AdditiveBlending,depthWrite:false}));
          ray.castShadow=false;scene.add(ray);
          var spot=new T.Mesh(new T.CircleGeometry(o.m===0?.09:.06,20),
            new T.MeshBasicMaterial({color:0xbfe3ff,transparent:true,opacity:.95}));
          spot.position.set(mapX(scrC.x)-.06,y2,0);spot.rotation.y=-Math.PI/2;
          scene.add(spot);
        });
      }
    }
  }
  return {scene:scene,anim:anim};
}

/* ---------- fixed-step physics animation ---------- */
function makeSim(dom,sol){
  return {dom:dom,sol:sol,t:0,s:0,v:0,acc:0,phase:0,gateHit:0};
}
function stepSim(sim,dt){
  /* 240 Hz substeps: motion is integrated, never tweened */
  sim.acc+=dt;var h=1/240,guard=0;
  while(sim.acc>=h&&guard++<80){
    sim.acc-=h;sim.t+=h;
    if(sim.dom==="mech"&&sim.sol&&sim.sol.a>0){
      if(sim.phase===0){
        sim.v+=sim.sol.a*h;sim.s+=sim.v*h;
        if(sim.s>=0.80){sim.s=0.80;sim.phase=1;sim.tHold=0;}
      }else{
        sim.tHold=(sim.tHold||0)+h;
        if(sim.tHold>1.1){sim.s=0;sim.v=0;sim.t=0;sim.phase=0;}
      }
    }
  }
}
function applySim(T,built,sim,now){
  var anim=built.anim,sol=anim.sol;
  anim.groups.forEach(function(g){
    var u=g.userData;
    if(u.moving&&sim.dom==="mech"){
      var startX=-3.55;
      g.position.x=startX+(sim.s/0.80)*7.1;
      g.position.y=.24;
    }
    if(u.hanging&&sim.dom==="mech"){
      g.position.y=-.55-(sim.s/0.80)*.85;
    }
    if(u.wheel){
      if(u.type==="pulley")u.wheel.rotation.z=-(sim.s/0.80)*7.1/.30;
      else if(u.type==="flywheel"||u.type==="encoder")
        u.wheel.rotation.z-= (sol&&sol.a>0?sol.a*2.2:.4)*0.016;
    }
    if(u.rotor){
      var speed=sim.dom==="thermo"?(sol?sol.eta*26:0):2;
      if(u.rotorAxis==="z")u.rotor.rotation.z-=speed*.016;
      else if(u.rotorAxis==="y")u.rotor.rotation.y+=speed*.016;
      else u.rotor.rotation.x+=speed*.016;
    }
    if(u.piston){
      var off=Math.sin(now*.004)*(sol&&sol.eta>0?.22:.04);
      u.piston.rod.position.x=.75+off;u.piston.cross.position.x=1.05+off;
    }
    if(u.dial&&u.dial.userData.needle){
      var frac=.5;
      if(sim.dom==="optics"&&sol)frac=clamp(sol.I/Math.max(sol.I0,.01),0,1);
      else if(sim.dom==="thermo"&&sol)frac=clamp(sol.eta/.7,0,1);
      else if(sim.dom==="mech"&&sol)frac=clamp(sol.a/6,0,1);
      u.dial.userData.needle.rotation.z=Math.PI*.75-frac*Math.PI*1.5;
    }
    if(u.gates){
      u.gates.forEach(function(gate,i){
        var eye=gate.userData.eye;
        if(eye)eye.material.emissiveIntensity=
          (sim.dom==="mech"&&Math.abs(sim.s-(i?0.80:0.40))<.03)?4:1.4;
      });
    }
  });
  if(anim.string){
    var mover=anim.groups.filter(function(g){return g.userData.moving;})[0];
    var pulley=anim.groups.filter(function(g){return g.userData.type==="pulley";})[0];
    var hang=anim.groups.filter(function(g){return g.userData.hanging;})[0];
    var pos=anim.string.geometry.attributes.position;
    if(mover&&pulley&&hang){
      pos.setXYZ(0,mover.position.x+.55,.62,0);
      pos.setXYZ(1,pulley.position.x,1.30,0);
      pos.setXYZ(2,hang.position.x,hang.position.y+1.12,hang.position.z);
    }else{
      pos.setXYZ(0,0,-10,0);pos.setXYZ(1,0,-10,0);pos.setXYZ(2,0,-10,0);
    }
    pos.needsUpdate=true;
  }
  if(anim.flow){
    var f=anim.flow,per=2*(6.8+2.5),speed=sol?sol.eta*1.6:0;
    for(var i=0;i<f.N;i++){
      var d=((i/f.N)*per+now*.001*speed)%per,x,z;
      if(d<6.8){x=-3.4+d;z=-1.25;}
      else if(d<9.3){x=3.4;z=-1.25+(d-6.8);}
      else if(d<16.1){x=3.4-(d-9.3);z=1.25;}
      else{x=-3.4;z=1.25-(d-16.1);}
      f.pos[i*3]=x;f.pos[i*3+1]=.34;f.pos[i*3+2]=z;
    }
    f.pts.geometry.attributes.position.needsUpdate=true;
  }
}
function hudText(dom,sol,sim){
  if(!sol)return [];
  if(dom==="mech")return ["a = "+sol.a.toFixed(2)+" m/s²",
    "s = "+sim.s.toFixed(2)+" m","v = "+sim.v.toFixed(2)+" m/s",
    "t = "+sim.t.toFixed(2)+" s"];
  if(dom==="optics")return ["λ = "+Math.round(sol.lambda)+" nm",
    "I = "+sol.I.toFixed(2)+" mW","I0 = "+sol.I0.toFixed(2)+" mW",
    sol.theta1===null?"θ 1 : -":"θ 1 = "+sol.theta1.toFixed(2)+"°"];
  return ["Th = "+Math.round(sol.Th)+" K","Tc = "+Math.round(sol.Tc)+" K",
    "η = "+sol.eta.toFixed(3),"W = "+sol.W.toFixed(1)+" kW"];
}

/* ---------- mounting: toggle, camera, lifecycle ---------- */
function disposeScene(scene){
  scene.traverse(function(o){
    if(o.geometry)o.geometry.dispose();
    if(o.material){(Array.isArray(o.material)?o.material:[o.material])
      .forEach(function(m){if(m.map)m.map.dispose();m.dispose();});}
  });
}
/* One mount per domain, kept across bench rebuilds: buildDomain
   rewrites the whole screen on every component change, and the
   3D bar, canvas, camera, view choice and render loop must
   survive that rewrite instead of resetting to 3D, dropping
   the canvas, or stacking a new renderer and loop each time.
   Loading rule (2026-12-16 verification): the 2D bench is the
   fallback and stays visible and usable from the first frame;
   three.js is fetched only when a 3D bench screen is actually
   opened, the bar states plainly that 3D is loading or failed,
   and the 3D view upgrades in place when ready, only if the
   student has not chosen to stay on the 2D bench. Readings and
   step state live in the bench itself and are never touched. */
var mounts={};
function mount(dom,scr){
  var stage=scr.querySelector("[data-vw-stage]");
  if(!stage)return;
  ensureStyle();
  var M=mounts[dom];
  if(M&&M.scr===scr&&M.stage===stage&&scr.contains(M.bar)){
    if(M.state.on&&!M.state.ready&&!M.state.failed)startMount(M);
    if(M.state.ready&&!M.state.raf&&scr.classList.contains("on"))
      M.state.raf=requestAnimationFrame(function(n){loopMount(M,n);});
    return;
  }
  if(!M){
    var bar=document.createElement("div");bar.className="vw3d-bar";
    /* Workshop repair (2026-12-16): short full labels on the bar
       itself, the long meaning in aria-label and the hint line.
       The long Arabic labels were clipped with an ellipsis on a
       360px phone ("عرض ثنائي الأبعاد للسح..."). */
    bar.innerHTML='<button type="button" data-vw3d-toggle aria-pressed="true"></button>'
      +'<button type="button" data-vw3d-cam aria-label="'+L("إعادة زاوية الكاميرا","Reset camera")+'">'+L("الكاميرا","Camera")+'</button>'
      +'<button type="button" data-vw3d-pause aria-pressed="false"></button>'
      +'<span class="vw3d-hint" role="status"></span>';
    var boxEl=document.createElement("div");boxEl.className="vw3d-box";
    boxEl.setAttribute("role","img");
    boxEl.setAttribute("aria-label",L("منضدة أجهزة ثلاثية الأبعاد","Three-dimensional apparatus bench"));
    boxEl.innerHTML='<div class="vw3d-hud"></div>';
    var legend=document.createElement("div");legend.className="vw3d-legend";
    M=mounts[dom]={dom:dom,bar:bar,box:boxEl,legend:legend,scr:scr,stage:stage,
      observer:null,
      state:{on:true,ready:false,loading:false,failed:false,slow:false,
        paused:reduced,renderer:null,camera:null,built:null,
        sim:null,sig:"",az:.52,el:.44,dist:9.4,raf:0,last:0,hudAt:0}};
    wireMount(M);
  }
  M.scr=scr;M.stage=stage;
  stage.parentNode.insertBefore(M.bar,stage);
  stage.parentNode.insertBefore(M.box,stage);
  stage.parentNode.insertBefore(M.legend,stage.nextSibling);
  if(M.observer)M.observer.disconnect();
  var queued=false;
  M.observer=new MutationObserver(function(){
    if(queued)return;queued=true;
    setTimeout(function(){queued=false;rebuildMount(M);},0);
  });
  M.observer.observe(stage,{childList:true,subtree:true,attributes:true});
  syncMount(M);
  rebuildMount(M);
  if(M.state.on&&!M.state.ready&&!M.state.failed)startMount(M);
  if(M.state.ready&&!M.state.raf&&scr.classList.contains("on"))
    M.state.raf=requestAnimationFrame(function(n){loopMount(M,n);});
}
function syncMount(M){
  var st=M.state,showBox=st.on&&st.ready;
  var toggle=M.bar.querySelector("[data-vw3d-toggle]");
  var pauseBtn=M.bar.querySelector("[data-vw3d-pause]");
  var hint=M.bar.querySelector(".vw3d-hint");
  toggle.classList.toggle("on",showBox);
  M.bar.classList.toggle("vw3d-failed",!!(st.failed&&!st.ready));
  toggle.setAttribute("aria-pressed",st.on?"true":"false");
  toggle.textContent=st.failed&&!st.ready
    ?L("جرّب 3D تاني","Retry 3D")
    :showBox?L("عرض ثنائي الأبعاد","2D view")
    :st.on?L("ثنائي الأبعاد","2D bench")
    :L("جهاز ثلاثي الأبعاد","3D apparatus");
  toggle.setAttribute("aria-label",showBox
    ?L("عرض ثنائي الأبعاد للسحب والترتيب","2D view for dragging and ordering")
    :L("المنضدة ثلاثية الأبعاد","3D apparatus bench"));
  pauseBtn.textContent=st.paused?L("تشغيل","Run"):L("إيقاف","Pause");
  pauseBtn.setAttribute("aria-label",st.paused
    ?L("تشغيل الحركة","Run motion"):L("إيقاف الحركة","Pause motion"));
  pauseBtn.setAttribute("aria-pressed",st.paused?"true":"false");
  pauseBtn.disabled=!showBox;
  M.bar.querySelector("[data-vw3d-cam]").disabled=!showBox;
  M.box.style.display=showBox?"":"none";
  M.legend.style.display=showBox?"":"none";
  if(M.stage)M.stage.style.display=showBox?"none":"";
  hint.textContent=st.failed&&!st.ready
    ?L("تعذر تحميل محرك ثلاثي الأبعاد، والمنضدة ثنائية الأبعاد شغالة قدامك كالمعتاد.",
       "The 3D engine could not load; the 2D bench in front of you works as usual.")
    :st.on&&!st.ready
    ?(st.slow
      ?L("محرك ثلاثي الأبعاد لسه بيتحمل على اتصال بطيء. المنضدة ثنائية الأبعاد شغالة دلوقتي، وثلاثي الأبعاد هيظهر مكانه أول ما يجهز.",
         "The 3D engine is still loading on a slow connection. The 2D bench works now, and 3D will appear in its place as soon as it is ready.")
      :L("جارٍ تحميل المنضدة ثلاثية الأبعاد. المنضدة ثنائية الأبعاد شغالة دلوقتي لحد ما تجهز.",
         "Loading the 3D apparatus bench. The 2D bench works now until it is ready."))
    :showBox
    ?L("اسحب لتدوير الكاميرا، وقرّب بإصبعين أو بعجلة الفأرة. ركّب المكونات من المكتبة وستظهر هنا كأجهزة حقيقية.",
       "Drag to orbit, pinch or scroll to zoom. Mount components from the library and they appear here as real apparatus.")
    :L("أنت على المنضدة ثنائية الأبعاد للسحب والترتيب والقياس.",
       "You are on the 2D bench for dragging, ordering and measuring.");
}
function frameMountCamera(M){
  var st=M.state;
  if(!st.camera)return;
  var ce=Math.cos(st.el),se=Math.sin(st.el);
  st.camera.position.set(Math.sin(st.az)*ce*st.dist,
    se*st.dist+.4,Math.cos(st.az)*ce*st.dist);
  st.camera.lookAt(0,.45,0);
}
function rebuildMount(M){
  var st=M.state,comps=readComps(M.scr),sig=signature(comps);
  M.legend.innerHTML=comps.map(function(c){
    return "<span>"+c.label.replace(/</g,"&lt;")+"</span>";}).join("");
  if(!st.renderer||sig===st.sig)return;
  st.sig=sig;
  if(st.built)disposeScene(st.built.scene);
  var sol=solve(M.dom,comps);
  st.built=buildScene(window.THREE,M.dom,comps,sol,st.renderer);
  st.sim=makeSim(M.dom,sol);
  frameMountCamera(M);
}
function loopMount(M,now){
  var st=M.state;
  if(!M.scr.classList.contains("on")||st.failed){st.raf=0;return;}
  st.raf=requestAnimationFrame(function(n){loopMount(M,n);});
  if(!st.on||!st.ready||!st.renderer||!st.built)return;
  var dt=Math.min((now-(st.last||now))/1000,.05);st.last=now;
  if(!st.paused)stepSim(st.sim,dt);
  applySim(window.THREE,st.built,st.sim,st.paused?0:now);
  if(now-st.hudAt>120){
    st.hudAt=now;
    M.box.querySelector(".vw3d-hud").innerHTML=
      hudText(M.dom,st.built.anim.sol,st.sim)
        .map(function(s){return "<span>"+s+"</span>";}).join("");
  }
  var w=M.box.clientWidth,h=M.box.clientHeight;
  if(w&&h&&(st.renderer.domElement.width!==Math.round(w*st.renderer.getPixelRatio())
    ||st.renderer.domElement.height!==Math.round(h*st.renderer.getPixelRatio()))){
    st.renderer.setSize(w,h,false);
    st.camera.aspect=w/h;st.camera.updateProjectionMatrix();
    st.dist=w<560?13.6:9.4;frameMountCamera(M);
  }
  try{st.renderer.render(st.built.scene,st.camera);}
  catch(e){failMount(M);}
}
function failMount(M){
  var st=M.state;
  st.ready=false;st.failed=true;st.loading=false;st.built=null;st.sig="";
  if(st.renderer){
    try{st.renderer.dispose();}catch(e){}
    if(st.renderer.domElement&&st.renderer.domElement.parentNode)
      st.renderer.domElement.parentNode.removeChild(st.renderer.domElement);
    st.renderer=null;
  }
  syncMount(M);
}
function startMount(M){
  var st=M.state;
  if(st.ready||st.loading)return;
  /* never fetch the 865 KB engine for a bench nobody opened */
  if(!M.scr.classList.contains("on"))return;
  st.loading=true;st.failed=false;st.slow=false;syncMount(M);
  var slowTimer=setTimeout(function(){
    if(!st.ready&&st.loading){st.slow=true;syncMount(M);}
  },6000);
  loadThree().then(function(ok){
    clearTimeout(slowTimer);
    st.loading=false;
    if(!ok||!window.THREE){
      st.failed=true;syncMount(M);return;
    }
    if(!st.renderer){
      try{
        st.renderer=new window.THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
      }catch(e){
        st.failed=true;syncMount(M);return;
      }
      st.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.innerWidth<640?1.5:2));
      st.renderer.domElement.addEventListener("webglcontextlost",function(ev){
        ev.preventDefault();failMount(M);
      });
      st.renderer.shadowMap.enabled=true;
      st.renderer.shadowMap.type=window.THREE.PCFShadowMap;
      st.renderer.outputColorSpace=window.THREE.SRGBColorSpace;
      st.renderer.toneMapping=window.THREE.ACESFilmicToneMapping;
      st.renderer.toneMappingExposure=1.08;
      M.box.appendChild(st.renderer.domElement);
      st.camera=new window.THREE.PerspectiveCamera(42,1.6,.1,80);
      wireCamera(st,M.box,function(){frameMountCamera(M);});
    }
    st.ready=true;st.failed=false;st.sig="";
    try{rebuildMount(M);}catch(e){failMount(M);return;}
    syncMount(M);
    if(!st.raf)st.raf=requestAnimationFrame(function(n){loopMount(M,n);});
  });
}
function wireMount(M){
  var st=M.state;
  M.bar.querySelector("[data-vw3d-toggle]").onclick=function(){
    if(st.failed&&!st.ready){st.on=true;startMount(M);syncMount(M);return;}
    st.on=!st.on;syncMount(M);
    if(st.on){rebuildMount(M);startMount(M);
      if(st.ready&&!st.raf)st.raf=requestAnimationFrame(function(n){loopMount(M,n);});}
  };
  M.bar.querySelector("[data-vw3d-cam]").onclick=function(){
    st.az=.52;st.el=.44;
    st.dist=M.box.clientWidth<560?13.6:9.4;frameMountCamera(M);
  };
  M.bar.querySelector("[data-vw3d-pause]").onclick=function(){
    st.paused=!st.paused;syncMount(M);
  };
}
function wireCamera(state,boxEl,frameCamera){
  var pointers={},lastPinch=0;
  var cv=function(){return boxEl.querySelector("canvas");};
  boxEl.addEventListener("pointerdown",function(e){
    pointers[e.pointerId]={x:e.clientX,y:e.clientY};
    if(cv())cv().setPointerCapture&&e.target.setPointerCapture(e.pointerId);
  });
  boxEl.addEventListener("pointermove",function(e){
    var p=pointers[e.pointerId];if(!p)return;
    var ids=Object.keys(pointers);
    if(ids.length===2){
      pointers[e.pointerId]={x:e.clientX,y:e.clientY};
      var a=pointers[ids[0]],b=pointers[ids[1]];
      var d=Math.hypot(a.x-b.x,a.y-b.y);
      if(lastPinch)state.dist=clamp(state.dist*lastPinch/Math.max(d,1),6.5,19);
      lastPinch=d;frameCamera();return;
    }
    state.az-=(e.clientX-p.x)*.007;
    state.el=clamp(state.el+(e.clientY-p.y)*.006,.14,1.25);
    pointers[e.pointerId]={x:e.clientX,y:e.clientY};
    frameCamera();
  });
  function up(e){delete pointers[e.pointerId];lastPinch=0;}
  boxEl.addEventListener("pointerup",up);
  boxEl.addEventListener("pointercancel",up);
  boxEl.addEventListener("wheel",function(e){
    e.preventDefault();
    state.dist=clamp(state.dist*(e.deltaY>0?1.09:.92),6.5,19);
    frameCamera();
  },{passive:false});
}
function scan(){
  DOMS.forEach(function(pair){
    var scr=document.getElementById(pair[1]);
    if(scr&&scr.querySelector("[data-vw-stage]"))mount(pair[0],scr);
  });
  /* hub cards say plainly that these benches are 3D now */
  var hub=document.getElementById("scr-vworld");
  if(hub)hub.querySelectorAll("[data-vw-open]").forEach(function(card){
    if(card.querySelector(".vw3d-badge"))return;
    var b=document.createElement("span");b.className="vw3d-badge vw-enter";
    b.textContent=L("منضدة أجهزة ثلاثية الأبعاد واقعية","Realistic 3D apparatus bench");
    card.appendChild(b);
  });
}
var queued=false;
function init(){
  ensureStyle();scan();
  new MutationObserver(function(){
    if(queued)return;queued=true;
    setTimeout(function(){queued=false;scan();},0);
  }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
}
window.__ORB_VW3D={scan:scan,version:"2026-12-16"};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
})();
