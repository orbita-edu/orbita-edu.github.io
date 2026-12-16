"use strict";
/* ============================================================
   ARENA 3D APPARATUS LAYER (2026-12-16, Mohamed: start
   replacing the book-course experiments and converting the
   core experiments to 3D, Arena on everything, simulation
   quality itself far better, realistic apparatus, simple so
   students truly learn).

   Arena bracket, judged before building:
   A) Rewrite all 159 book benches and 130 core benches in
      one sweep. FATAL: grading, saved progress and the
      19 December launch cannot survive one sweep.
   B) Prettier flat SVG scenes. FATAL: Mohamed already
      judged the book scenes very poor; flat icons again is
      the same failure with new paint.
   C) One shared realistic 3D apparatus layer (this file):
      the book bench scene is replaced completely by a real
      three.js apparatus per domain (mechanics, optics,
      thermo, circuits, Arduino, waves, modern), driven by
      the bench's own live setting and displayed reading;
      the core catalogue starts converting bench by bench
      on the same layer (first tranche below). The graded
      engine is never touched: typed readings, table, graph,
      extraction, grade and saving stay exactly as audited.
      The 2D scene stays one tap away as fallback and for
      hand dragging; a blocked or slow engine leaves the
      working 2D bench with a clear retry chip. WINNER.

   Integrity: this layer only mirrors what the bench itself
   already displays (setting, instrument reading, labels).
   It never computes or reveals a hidden constant or an
   expected reading, in exam lock or out of it.
   ============================================================ */
(function(){
if(window.__ORB_3D_BENCH)return;
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
var reduced=false;
try{reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}

/* Core pilot tranche: bench by bench, never one sweep.
   Exp 1 stays untouched until Mohamed verifies it himself. */
var CORE_PILOT={2:"cooling",3:"thermo",5:"thermo",21:"pendulum",22:"freefall",
 101:"rotation",118:"spring",121:"optics",122:"optics",125:"spring",126:"spring",
 /* Tranche 2 (2026-12-16, continue the conversion, meticulous, no
    errors): only benches whose real apparatus matches the builder.
    Liquid tank for density, viscosity, pressure and buoyancy; coil
    bench for field, electromagnet, induction and transformer; DC
    motor; stretched string for sonometer, Melde and pipe resonance;
    projectile launcher; the rest reuse the tranche 1 builders where
    the apparatus genuinely is that bench (circuit board, optical
    rail, heated vessel with piston and gauge, air track, spring). */
 4:"thermo",6:"density",8:"viscometer",10:"thermo", /* 9 removed 2026-12-16: dedicated tester-only pilot chunk, never auto-loaded */
 11:"circuit",12:"circuit",13:"coil",14:"electromagnet",15:"coil",16:"circuit",
 17:"circuit",19:"circuit",20:"motor",23:"mech",24:"liquid",25:"wave",
 26:"circuit",27:"circuit",28:"coil",29:"circuit",33:"modern",34:"helmholtz",
 45:"doubleslit",46:"optics",47:"optics",48:"optics",
 63:"sonometer",65:"rotation",66:"pendulum",70:"spring",
 83:"optics",84:"optics",85:"optics",88:"optics",90:"string",92:"optics",
 100:"optics",
 102:"circuit",103:"circuit",104:"circuit",105:"circuit",106:"arduino",
 107:"arduino",108:"arduino",109:"arduino",110:"thermo",111:"optics",
 112:"optics",113:"thermo",114:"thermo",115:"thermo",116:"projectile",
 117:"mech",119:"string",120:"lightsensor",123:"circuit",124:"circuit",
 127:"thermo",128:"circuit",129:"arduino",130:"arduino",
 /* Tranche 3: field bench, Geiger counter and cantilever builders
    added for the benches that need them.
    Tranche 4 (2026-12-16): the last eight bespoke benches, each
    with its own apparatus below. Exp 1 stays untouched until
    Mohamed verifies it himself; Exp 9 keeps its dedicated
    tester-only pilot chunk and is never auto-loaded here. */
 43:"massspec",56:"cryostat",57:"stm",58:"dls",59:"rigidity",
 60:"bell",89:"microwave",91:"candle",
 7:"liquid",18:"field",30:"arduino",31:"optics",32:"optics",35:"modern",
 36:"modern",37:"modern",38:"circuit",39:"circuit",40:"optics",
 41:"geigerdist",42:"geiger",44:"geiger",49:"field",50:"circuit",51:"optics",
 52:"geiger",53:"optics",54:"modern",55:"modern",61:"circuit",62:"optics",
 64:"string",67:"bending",68:"bending",69:"bending",71:"thermo",72:"thermo",
 73:"thermo",74:"thermo",75:"thermo",76:"liquid",77:"liquid",78:"circuit",
 79:"circuit",80:"coil",81:"coil",82:"coil",86:"optics",87:"optics",
 93:"optics",94:"optics",95:"optics",96:"optics",97:"optics",98:"optics",
 99:"optics"};

function ensureStyle(){
  if(document.getElementById("orb3dStyle"))return;
  var st=document.createElement("style");st.id="orb3dStyle";
  st.textContent=[
  ".orb3d-wrap{position:absolute;inset:0;z-index:6;border-radius:inherit;overflow:hidden;background:linear-gradient(180deg,#12333b,#0b2129)}",
  ".orb3d-wrap canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}",
  ".orb3d-wrap canvas:active{cursor:grabbing}",
  /* Mirror repair (2026-12-16): the HUD chips reserve the toggle's
     corner instead of running under it. On the Serway entry the
     setting chip ("Angle between vectors: 0") was clipped by the
     2D button; chips now wrap inside the space left of the button
     in both directions and languages. */
  ".orb3d-hud{position:absolute;top:8px;inset-inline-start:8px;display:flex;gap:6px;flex-wrap:wrap;max-width:calc(100% - 164px);pointer-events:none;z-index:2}",
  ".orb3d-hud span{background:rgba(8,24,28,.85);color:#e9f3f0;border:1px solid rgba(47,212,167,.45);border-radius:10px;padding:5px 10px;font-size:.84rem;font-weight:700;line-height:1.5;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}",
  ".orb3d-toggle{position:absolute;top:8px;inset-inline-end:8px;z-index:3;min-height:40px;width:auto!important;max-width:min(48vw,148px);padding:6px 11px;font-size:.86rem;border-radius:12px;border:1px solid rgba(47,212,167,.55);background:rgba(8,24,28,.88);color:#e9f3f0;font:inherit;font-weight:700;cursor:pointer;white-space:normal;line-height:1.35}",
  ".orb3d-err{position:absolute;inset:auto 10px 10px 10px;z-index:3;background:rgba(8,24,28,.92);color:#e9f3f0;border:1px solid rgba(240,180,80,.6);border-radius:12px;padding:10px 12px;line-height:1.7;font-size:.9rem}",
  ".orb3d-err button{min-height:44px;margin-inline-start:8px;padding:6px 14px;border-radius:10px;border:0;background:var(--teal,#0e7c6b);color:#fff;font:inherit;font-weight:700;cursor:pointer}",
  ".orb3d-host{position:relative!important}"
  ].join("\n");
  document.head.appendChild(st);
}

var threePromise=null,threeFailed=false;
function loadThree(){
  if(window.THREE)return Promise.resolve(true);
  if(threePromise)return threePromise;
  threePromise=new Promise(function(resolve){
    var sc=document.createElement("script");
    sc.src="assets/three.min.js?v=20261216a";
    sc.onload=function(){threeFailed=!window.THREE;if(threeFailed)threePromise=null;resolve(!!window.THREE);};
    sc.onerror=function(){threePromise=null;threeFailed=true;resolve(false);};
    document.head.appendChild(sc);
  });
  return threePromise;
}

/* ---------- shared apparatus builders ---------- */
function mats(T){
  return {
    steel:new T.MeshStandardMaterial({color:0xb8c4cc,metalness:.85,roughness:.32}),
    dark:new T.MeshStandardMaterial({color:0x2b3a42,metalness:.6,roughness:.45}),
    bench:new T.MeshStandardMaterial({color:0x39525c,metalness:.25,roughness:.7}),
    copper:new T.MeshStandardMaterial({color:0xc47b4a,metalness:.9,roughness:.3}),
    brass:new T.MeshStandardMaterial({color:0xd9a94f,metalness:.9,roughness:.28}),
    glass:new T.MeshPhysicalMaterial({color:0xbfe6ef,metalness:0,roughness:.08,transparent:true,opacity:.32}),
    liquid:new T.MeshStandardMaterial({color:0x1f9d8a,transparent:true,opacity:.82,roughness:.25}),
    teal:new T.MeshStandardMaterial({color:0x12b795,metalness:.3,roughness:.4}),
    amber:new T.MeshStandardMaterial({color:0xf0a832,metalness:.3,roughness:.4}),
    red:new T.MeshStandardMaterial({color:0xd84f4f,metalness:.3,roughness:.45}),
    white:new T.MeshStandardMaterial({color:0xf2f5f4,metalness:.05,roughness:.55}),
    board:new T.MeshStandardMaterial({color:0x0e6e5c,metalness:.2,roughness:.55})
  };
}
function box(T,m,w,h,d,x,y,z){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x||0,y||0,z||0);o.castShadow=true;o.receiveShadow=true;return o;}
function cyl(T,m,r1,r2,h,x,y,z,seg){var o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,seg||28),m);o.position.set(x||0,y||0,z||0);o.castShadow=true;return o;}
function sph(T,m,r,x,y,z){var o=new T.Mesh(new T.SphereGeometry(r,28,20),m);o.position.set(x||0,y||0,z||0);o.castShadow=true;return o;}
function wire(T,m,pts,r){
  var curve=new T.CatmullRomCurve3(pts.map(function(p){return new T.Vector3(p[0],p[1],p[2]);}));
  var o=new T.Mesh(new T.TubeGeometry(curve,32,r||.022,8),m);o.castShadow=true;return o;
}
function base(T,M,g){
  var table=box(T,M.bench,7.4,.22,3.6,0,-1.62,0);g.add(table);
  var legL=box(T,M.dark,.18,1.1,.18,-3.3,-2.25,1.4),legR=box(T,M.dark,.18,1.1,.18,3.3,-2.25,1.4);
  var legL2=box(T,M.dark,.18,1.1,.18,-3.3,-2.25,-1.4),legR2=box(T,M.dark,.18,1.1,.18,3.3,-2.25,-1.4);
  g.add(legL,legR,legL2,legR2);
  var wall=new T.Mesh(new T.PlaneGeometry(16,9),new T.MeshStandardMaterial({color:0x173c46,roughness:.95}));
  wall.position.set(0,1.2,-2.6);wall.receiveShadow=true;g.add(wall);
}
function labelSprite(T,text,scale,color){
  var cv=document.createElement("canvas");cv.width=256;cv.height=96;
  var cx=cv.getContext("2d");
  cx.font="800 52px system-ui,sans-serif";cx.textAlign="center";cx.textBaseline="middle";
  cx.fillStyle=color||"#e9f3f0";cx.fillText(String(text),128,50);
  var tex=new T.CanvasTexture(cv);tex.anisotropy=4;
  var sp=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
  var sc=scale||.5;sp.scale.set(sc*2.2,sc*.82,1);
  return sp;
}
function gauge(T,M,g,x,y,z,r,labels){
  var grp=new T.Group();grp.position.set(x,y,z);
  var body=cyl(T,M.dark,r,r,.16,0,0,0);body.rotation.x=Math.PI/2;grp.add(body);
  var face=cyl(T,M.white,r*.86,r*.86,.03,0,0,.09);face.rotation.x=Math.PI/2;grp.add(face);
  /* Graduated face: eleven ticks and three numbers, the same
     divisions the 2D meter carries (tour repair, 2026-12-16).
     Generic gauges are numbered as fractions of full scale so
     no unit is invented; benches that know their range pass
     their own labels. */
  var labs=labels||["0","1/2","1"];
  for(var i=0;i<=10;i++){
    var a=(0.75-i/10*1.5)*Math.PI,big=i%5===0;
    var tick=box(T,M.dark,.022,r*(big?.2:.12),.015,
      Math.sin(a)*r*.74,Math.cos(a)*r*.74,.115);
    tick.rotation.z=-a;grp.add(tick);
    if(big){
      var num=labelSprite(T,labs[i/5],r*.34,"#22303a");
      num.position.set(Math.sin(a)*r*.52,Math.cos(a)*r*.52,.14);
      grp.add(num);
    }
  }
  var needle=box(T,M.red,.035,r*.72,.02,0,r*.3,.12);
  var pivot=new T.Group();pivot.add(needle);grp.add(pivot);
  grp.add(sph(T,M.dark,r*.12,0,0,.13));
  g.add(grp);
  return {set:function(f){pivot.rotation.z=(0.75-clamp(f,0,1)*1.5)*Math.PI;}};
}
function rulerNumbers(T,g,items){
  items.forEach(function(it){
    var sp=labelSprite(T,it[0],it[3]||.3,it[4]||"#e9f3f0");
    sp.position.set(it[1],it[2],it[5]==null?.55:it[5]);g.add(sp);
  });
}

var BUILDERS={
mech:function(T,M){
  var g=new T.Group();base(T,M,g);
  var track=box(T,M.steel,5.6,.16,.5,0,-1.28,0);g.add(track);
  for(var i=0;i<9;i++)g.add(box(T,M.dark,.05,.05,.54,-2.6+i*.65,-1.17,0));
  var glider=new T.Group();
  glider.add(box(T,M.teal,.85,.34,.62,0,0,0));
  glider.add(box(T,M.dark,.1,.5,.08,0,.4,0));
  glider.position.set(-2.2,-.98,0);g.add(glider);
  [-1.2,1.4].forEach(function(x){
    var gate=new T.Group();
    gate.add(box(T,M.dark,.09,1.15,.09,x-.34,-.72,.3));
    gate.add(box(T,M.dark,.09,1.15,.09,x-.34,-.72,-.3));
    gate.add(box(T,M.dark,.09,.09,.68,x-.34,-.16,0));
    var eye=sph(T,M.red,.05,x-.34,-.55,.3);gate.add(eye);g.add(gate);
  });
  var pulley=new T.Group();pulley.position.set(2.95,-1.05,0);
  var pulleyDisc=cyl(T,M.brass,.3,.3,.1,0,0,0);pulleyDisc.rotation.x=Math.PI/2;pulley.add(pulleyDisc);g.add(pulley);
  g.add(box(T,M.dark,.1,.7,.1,2.95,-1.45,.22));
  var mass=cyl(T,M.steel,.22,.22,.55,3.25,-1.95,0);g.add(mass);
  var string=wire(T,M.white,[[-1.8,-.8,0],[2.7,-.78,0],[3.22,-1.68,0]],.014);g.add(string);
  return {group:g,update:function(t,frac){
    var cyc=(t*.22)%1,run=cyc<.72?cyc/.72:1;
    var ease=run*run*(.35+.65*frac);
    glider.position.x=-2.2+4.15*clamp(ease,0,1);
    mass.position.y=-1.95+ (glider.position.x+2.2)*.12;
    pulley.rotation.z=-glider.position.x*2.2;
  }};
},
pendulum:function(T,M){
  var g=new T.Group();base(T,M,g);
  g.add(box(T,M.dark,.14,4.4,.14,-2.4,.55,0));
  g.add(box(T,M.dark,3.4,.14,.14,-.75,2.72,0));
  g.add(box(T,M.dark,1.1,.16,1.1,-2.4,-1.45,0));
  var pivot=new T.Group();pivot.position.set(.7,2.65,0);g.add(pivot);
  /* Mirror repair (2026-12-16): the string itself lengthens and
     shortens with the bench setting, on the same linear scale as
     the ruler beside it (rod = 0.37 + 1.67 x L metres, so the bob
     centre sits level with its ruler mark). Before, the whole
     pivot was scaled 0.72 to 1.15, the bob grew and shrank with
     it, and the length argument never arrived at all (see the
     update signature below). */
  var rod=cyl(T,M.white,.016,.016,1,0,-1,0);pivot.add(rod);
  var bob=sph(T,M.brass,.34,0,-2,0);pivot.add(bob);
  pivot.add(sph(T,M.dark,.09,0,0,0));
  var prot=new T.Mesh(new T.TorusGeometry(.85,.03,10,40,Math.PI),M.steel);
  prot.position.set(.7,2.65,-.12);prot.rotation.z=Math.PI;g.add(prot);
  [0,.5,1,1.5,2].forEach(function(v){
    var y=2.65-(0.37+1.67*v);
    g.add(box(T,M.white,.3,.035,.04,-2.18,y,.3));
    var sp=labelSprite(T,v.toFixed(1),.27);sp.position.set(-1.78,y,.35);g.add(sp);
  });
  rulerNumbers(T,g,[["m",-1.78,2.62,.28]]);
  var gate=new T.Group();
  gate.add(box(T,M.dark,.09,1,.09,.36,-1.05,.3));gate.add(box(T,M.dark,.09,1,.09,1.04,-1.05,.3));
  gate.add(box(T,M.dark,.76,.09,.09,.7,-.58,.3));g.add(gate);
  var phase=0,lastT=null;
  /* Every builder is called update(t, frac, yFrac, setting, aux).
     This one used to declare (t, frac, setting), so it received
     yFrac in place of the length and the 3D pendulum ignored
     every length adjustment on the bench and in the books. */
  return {group:g,update:function(t,frac,yFrac,setting,aux){
    var len=(setting!=null&&setting>0.1&&setting<2.2)?setting:(0.35+clamp(frac,0,1)*1.05);
    var rodLen=0.37+1.67*len;
    rod.scale.y=rodLen;rod.position.y=-rodLen/2;
    bob.position.y=-rodLen;
    var period=2*Math.PI*Math.sqrt(len/9.81);
    if(aux&&aux.held){phase=0;lastT=t;}
    else{
      var dt=lastT==null?0:clamp(t-lastT,0,.05);lastT=t;
      phase+=dt*2*Math.PI/Math.max(period,.2);
    }
    pivot.rotation.z=.21*Math.cos(phase);
  }};
},
freefall:function(T,M){
  var g=new T.Group();base(T,M,g);
  g.add(box(T,M.dark,.16,4.6,.16,-1.5,.7,0));
  g.add(box(T,M.steel,.08,4.3,.3,-1.15,.7,0));
  for(var i=0;i<10;i++)g.add(box(T,M.dark,.22,.035,.34,-1.12,-1.25+i*.43,0));
  g.add(box(T,M.dark,1.5,.16,1.1,-1.5,-1.45,0));
  g.add(box(T,M.teal,1.1,.14,.9,0,-1.44,0));
  var ball=sph(T,M.steel,.27,0,2.6,0);g.add(ball);
  var clampArm=box(T,M.dark,1.35,.11,.11,-.7,2.85,0);g.add(clampArm);
  var ghost=sph(T,new T.MeshStandardMaterial({color:0x12b795,transparent:true,opacity:.28}),.27,0,1,0);g.add(ghost);
  return {group:g,update:function(t,frac){
    var h=1.6+frac*2.5,cyc=(t*.45)%1;
    var fall=cyc<.62?Math.pow(cyc/.62,2):1;
    ball.position.y=-1.15+h*(1-fall);
    ghost.position.y=-1.15+h*(1-Math.pow(clamp(cyc/.62-.14,0,1),2));
    ghost.visible=cyc<.75;
  }};
},
rotation:function(T,M){
  var g=new T.Group();base(T,M,g);
  g.add(cyl(T,M.dark,.55,.7,.3,0,-1.35,0));
  var rotor=new T.Group();rotor.position.y=-.55;g.add(rotor);
  rotor.add(cyl(T,M.steel,.09,.09,1.5,0,-.35,0));
  var arm=box(T,M.steel,4.6,.1,.16,0,.42,0);rotor.add(arm);
  var mass=sph(T,M.brass,.34,1.9,.42,0);rotor.add(mass);
  rotor.add(box(T,M.dark,.5,.5,.5,-1.9,.42,0));
  var sensor=box(T,M.teal,.34,.5,.24,0,.1,.75);g.add(sensor);
  return {group:g,update:function(t,frac){
    rotor.rotation.y=t*(1.2+frac*5.5);
    mass.position.x=1.15+frac*1.15;
  }};
},
spring:function(T,M){
  var g=new T.Group();base(T,M,g);
  g.add(box(T,M.dark,.16,4.3,.16,-2.5,.55,0));
  g.add(box(T,M.dark,2.6,.14,.14,-1.25,2.68,0));
  g.add(box(T,M.dark,1.1,.16,1.1,-2.5,-1.45,0));
  var pts=[],turns=14;
  for(var i=0;i<=turns*10;i++){var a=i/10*Math.PI*2;pts.push([Math.cos(a)*.3,-i/(turns*10)*2.1,Math.sin(a)*.3]);}
  var coil=wire(T,M.copper,pts,.035);coil.position.set(.1,2.6,0);g.add(coil);
  var mass=cyl(T,M.steel,.42,.42,.6,.1,-.1,0);g.add(mass);
  var ruler=box(T,M.white,.34,3.6,.05,1.35,.45,-.2);g.add(ruler);
  for(var j=0;j<12;j++)g.add(box(T,M.dark,.2,.03,.06,1.28,-1.2+j*.3,-.16));
  return {group:g,update:function(t,frac){
    var amp=.18+frac*.4,osc=Math.sin(t*(2.4+frac*2.2))*amp;
    mass.position.y=-.1+osc;
    coil.scale.y=1-osc/2.4;
  }};
},
optics:function(T,M){
  var g=new T.Group();base(T,M,g);
  g.add(box(T,M.steel,6.2,.14,.42,0,-1.3,0));
  for(var i=0;i<11;i++)g.add(box(T,M.dark,.04,.06,.46,-2.9+i*.58,-1.2,0));
  var laser=box(T,M.dark,1.05,.62,.62,-2.55,-.28,0);g.add(laser);
  g.add(box(T,M.dark,.16,.75,.16,-2.55,-.95,0));
  g.add(box(T,M.dark,.7,.12,.6,-2.55,-1.3,0));
  var nozzle=cyl(T,M.steel,.1,.14,.26,-1.92,-.28,0);nozzle.rotation.z=Math.PI/2;g.add(nozzle);
  function mount(x){
    var grp=new T.Group();grp.position.set(x,-1.23,0);
    grp.add(box(T,M.dark,.42,.14,.5,0,.07,0));
    grp.add(cyl(T,M.steel,.05,.05,.75,0,.45,0));
    g.add(grp);return grp;
  }
  var lensM=mount(-.6);
  var ring=new T.Mesh(new T.TorusGeometry(.52,.055,12,40),M.dark);
  ring.position.set(0,.95,0);ring.rotation.y=Math.PI/2;lensM.add(ring);
  var lens=cyl(T,M.glass,.5,.5,.06,0,.95,0);lens.rotation.z=Math.PI/2;lensM.add(lens);
  var gratM=mount(.85);
  var grat=box(T,new T.MeshStandardMaterial({color:0x8fd8e8,transparent:true,opacity:.55,roughness:.15}),.05,1.05,.95,0,.95,0);
  gratM.add(grat);
  var screenM=mount(2.55);
  var screen=box(T,M.white,.07,1.7,1.9,0,1.05,0);screenM.add(screen);
  var beamMat=new T.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:.85});
  var beam=cyl(T,beamMat,.028,.028,4.45,.32,-.28,0);beam.rotation.z=Math.PI/2;g.add(beam);
  var fanMat=new T.MeshBasicMaterial({color:0xff7a5c,transparent:true,opacity:.5});
  var fans=[];
  [-1,0,1].forEach(function(k){
    var f=cyl(T,fanMat,.02,.02,1.85,1.72,-.28+k*.42,k*.3);
    f.rotation.z=Math.PI/2;f.rotation.y=-k*.17;g.add(f);fans.push(f);
    var spot=sph(T,new T.MeshBasicMaterial({color:0xff5040}),.075,2.5,-.28+k*.84,k*.6);g.add(spot);fans.push(spot);
  });
  var glow=sph(T,new T.MeshBasicMaterial({color:0xff6b5e,transparent:true,opacity:.9}),.09,-1.78,-.28,0);g.add(glow);
  beam.position.y=-.28;glow.position.y=-.28;
  return {group:g,update:function(t,frac,yFrac){
    var spread=.35+frac*1.15;
    fans.forEach(function(f,i){
      var k=(i>>1)-1;
      if(f.geometry&&f.geometry.type==="SphereGeometry"){f.position.y=-.28+k*spread*.72;f.position.z=k*spread*.5;}
    });
    beamMat.opacity=.45+.5*clamp(yFrac==null?1-frac*.4:yFrac,0,1);
    lensM.position.x=-1.15+frac*1.1;
  }};
},
thermo:function(T,M){
  var g=new T.Group();base(T,M,g);
  var vessel=cyl(T,M.glass,.95,.95,2.5,-1.5,-.15,0,36);g.add(vessel);
  var liquid=cyl(T,M.liquid,.86,.86,1.5,-1.5,-.62,0,32);g.add(liquid);
  g.add(cyl(T,M.steel,1.02,1.02,.16,-1.5,1.16,0,36));
  g.add(cyl(T,M.dark,1.05,1.12,.22,-1.5,-1.42,0,36));
  var flame=new T.Mesh(new T.ConeGeometry(.42,1.05,24),
    new T.MeshBasicMaterial({color:0xff8c2e,transparent:true,opacity:.82}));
  flame.position.set(-1.5,-1.95,0);g.add(flame);
  var flame2=new T.Mesh(new T.ConeGeometry(.24,.72,20),
    new T.MeshBasicMaterial({color:0xffd23e,transparent:true,opacity:.9}));
  flame2.position.set(-1.5,-1.9,0);g.add(flame2);
  var bubbles=[];
  for(var i=0;i<16;i++){
    var b=sph(T,new T.MeshStandardMaterial({color:0xd9fbff,transparent:true,opacity:.65}),.045+((i*37)%5)*.014,
      -1.5+(((i*53)%60)-30)/55,-1.25+((i*29)%90)/70,(((i*41)%50)-25)/70);
    g.add(b);bubbles.push(b);
  }
  var pistonBody=cyl(T,M.steel,.62,.62,1.9,.85,-.35,0,32);g.add(pistonBody);
  var piston=cyl(T,M.dark,.55,.55,.2,.85,.25,0,32);g.add(piston);
  var rod=cyl(T,M.steel,.08,.08,1.15,.85,1.05,0);g.add(rod);
  g.add(box(T,M.dark,1.5,.16,.9,.85,1.68,0));
  g.add(wire(T,M.copper,[[-.7,.85,0],[0,1.25,0],[.45,.75,0]],.075));
  g.add(wire(T,M.copper,[[1.45,-1.1,0],[2.2,-1.1,0],[2.2,-.35,0]],.07));
  var gg=gauge(T,M,g,2.55,.55,.25,.52);
  var thermo=cyl(T,M.glass,.09,.13,1.7,-.35,.55,.55);g.add(thermo);
  var mercury=cyl(T,M.red,.045,.045,1,-.35,.15,.55);g.add(mercury);
  return {group:g,update:function(t,frac,yFrac){
    var heat=clamp(frac,0,1);
    flame.scale.set(.7+heat*.7,.75+heat*.75+Math.sin(t*11)*.07,.7+heat*.7);
    flame2.scale.copy(flame.scale);
    bubbles.forEach(function(b,i){
      b.position.y=-1.25+(((t*(.25+heat*.75)+i*.37)%1.35));
      b.visible=heat>.12;
    });
    var lift=Math.sin(t*1.6)*(.12+heat*.3);
    piston.position.y=.25+lift;rod.position.y=1.05+lift;
    mercury.scale.y=.45+heat*1.05;mercury.position.y=-.28+heat*.52;
    liquid.material.color.setHSL(.47-heat*.42,.75,.42);
    gg.set(yFrac==null?heat:yFrac);
  }};
},
circuit:function(T,M){
  var g=new T.Group();base(T,M,g);
  var board=box(T,M.white,4.6,.16,2.3,-.4,-1.4,0);g.add(board);
  for(var ix=0;ix<14;ix++)for(var iz=0;iz<6;iz++)
    g.add(cyl(T,M.dark,.028,.028,.03,-2.35+ix*.3,-1.3,-.8+iz*.32,8));
  var batt=cyl(T,M.dark,.34,.34,1.15,-2.85,-.82,.55);g.add(batt);
  g.add(cyl(T,M.copper,.13,.13,.14,-2.85,-.18,.55));
  var resBody=cyl(T,new T.MeshStandardMaterial({color:0xd8b98a,roughness:.5}),.17,.17,.95,-.7,-1.05,-.45);
  resBody.rotation.z=Math.PI/2;g.add(resBody);
  [M.red,M.red,M.copper].forEach(function(m,i){
    var band=cyl(T,m,.178,.178,.09,-.95+i*.24,-1.05,-.45);band.rotation.z=Math.PI/2;g.add(band);
  });
  g.add(wire(T,M.steel,[[-1.18,-1.05,-.45],[-1.7,-1.15,-.45]],.025));
  g.add(wire(T,M.steel,[[-.22,-1.05,-.45],[.35,-1.15,-.45]],.025));
  var ledMat=new T.MeshStandardMaterial({color:0xff4038,emissive:0xff2018,emissiveIntensity:.7,transparent:true,opacity:.92});
  var led=cyl(T,ledMat,.19,.23,.5,.85,-1.02,.35);g.add(led);
  g.add(sph(T,ledMat,.19,.85,-.76,.35));
  var meter=box(T,M.dark,1.25,1.5,.42,2.55,-.72,0);g.add(meter);
  var gg=gauge(T,M,g,2.55,-.42,.24,.42);
  g.add(box(T,M.teal,.8,.3,.05,2.55,-1.18,.23));
  g.add(wire(T,M.red,[[-2.85,-.12,.55],[-2.2,.35,.2],[-1.7,-1.12,-.45]],.032));
  g.add(wire(T,M.amber,[[.35,-1.15,-.45],[.7,-1.2,.1],[.8,-1.28,.35]],.032));
  g.add(wire(T,M.dark,[[.92,-1.28,.45],[1.7,-1.3,.3],[2.15,-1.25,.15]],.032));
  g.add(wire(T,M.dark,[[2.3,-1.42,0],[.2,-1.5,.75],[-2.6,-1.45,.6],[-2.85,-1.38,.55]],.032));
  return {group:g,update:function(t,frac,yFrac){
    var drive=clamp(yFrac==null?frac:yFrac,0,1);
    ledMat.emissiveIntensity=.15+drive*2.4;
    gg.set(drive);
  }};
},
arduino:function(T,M){
  var g=new T.Group();base(T,M,g);
  var board=box(T,M.board,3.3,.14,2.25,-.9,-1.38,0);g.add(board);
  g.add(box(T,M.dark,.95,.2,.95,-1.45,-1.22,-.35));
  g.add(box(T,M.steel,.62,.3,.55,-2.25,-1.16,.65));
  for(var i=0;i<12;i++){
    g.add(box(T,M.dark,.13,.16,.13,-2.3+i*.26,-1.24,-1.02));
    g.add(box(T,M.dark,.13,.16,.13,-2.3+i*.26,-1.24,1.02));
  }
  var ledMat=new T.MeshStandardMaterial({color:0xffd23e,emissive:0xffb400,emissiveIntensity:1,transparent:true,opacity:.95});
  g.add(cyl(T,ledMat,.16,.2,.46,.15,-1.05,-.55));
  g.add(sph(T,ledMat,.16,.15,-.8,-.55));
  var servo=box(T,M.dark,.85,.7,.62,1.75,-1.12,.55);g.add(servo);
  var horn=new T.Group();horn.position.set(1.75,-.68,.55);g.add(horn);
  horn.add(box(T,M.white,1.15,.08,.2,.42,0,0));
  horn.add(cyl(T,M.steel,.13,.13,.16,0,0,0));
  var wheel=new T.Group();wheel.position.set(2.35,-.85,-.75);g.add(wheel);
  var tyre=cyl(T,M.dark,.62,.62,.3,0,0,0,32);tyre.rotation.x=Math.PI/2;wheel.add(tyre);
  var hub=cyl(T,M.amber,.2,.2,.36,0,0,0,20);hub.rotation.x=Math.PI/2;wheel.add(hub);
  wheel.add(box(T,M.steel,.95,.09,.34,0,0,0));
  g.add(box(T,M.steel,.16,.8,.16,2.35,-1.25,-.45));
  g.add(wire(T,M.red,[[-.2,-1.2,-.95],[.05,-1.15,-.7],[.1,-1.28,-.55]],.03));
  g.add(wire(T,M.amber,[[.35,-1.2,1.0],[1.2,-1.25,.85],[1.55,-1.3,.6]],.03));
  g.add(wire(T,M.teal,[[.6,-1.2,-1.0],[1.6,-1.3,-.9],[2.2,-1.25,-.8]],.03));
  g.add(wire(T,M.dark,[[-2.2,-1.2,1.0],[-.4,-1.48,1.15],[1.5,-1.45,.75]],.03));
  return {group:g,update:function(t,frac,yFrac){
    var drive=clamp(yFrac==null?frac:yFrac,0,1);
    ledMat.emissiveIntensity=.2+drive*2.2;
    horn.rotation.y=-1.2+frac*2.4;
    wheel.rotation.z=-t*(.6+drive*7);
  }};
},
wave:function(T,M){
  var g=new T.Group();base(T,M,g);
  var tank=box(T,M.glass,5.6,1.15,2.5,0,-.95,0);g.add(tank);
  var water=box(T,M.liquid,5.35,.75,2.25,0,-1.08,0);g.add(water);
  g.add(box(T,M.dark,.16,2.2,.16,-2.75,.1,0));
  g.add(box(T,M.dark,1.5,.12,.12,-2.05,1.18,0));
  var dipper=cyl(T,M.steel,.05,.05,1.7,-1.45,.35,0);g.add(dipper);
  g.add(sph(T,M.teal,.17,-1.45,-.55,0));
  var rings=[];
  for(var i=0;i<5;i++){
    var r=new T.Mesh(new T.TorusGeometry(.5,.028,8,48),
      new T.MeshBasicMaterial({color:0x9ff5e2,transparent:true,opacity:.75-i*.12}));
    r.rotation.x=Math.PI/2;r.position.set(-1.45,-.68,0);g.add(r);rings.push(r);
  }
  g.add(box(T,M.white,.12,1.5,2.3,2.45,-.72,0));
  return {group:g,update:function(t,frac){
    var speed=.55+frac*1.5;
    dipper.position.y=.35+Math.sin(t*speed*6)*.14;
    rings.forEach(function(r,i){
      var p=((t*speed*.42)+i/5)%1;
      r.scale.set(.35+p*3.4,.35+p*1.55,1);
      r.material.opacity=.8*(1-p);
    });
  }};
},
modern:function(T,M){
  var g=new T.Group();base(T,M,g);
  g.add(cyl(T,M.dark,.8,1,.28,0,-1.36,0,32));
  g.add(cyl(T,M.steel,.09,.09,1.15,0,-.68,0));
  var nucleus=sph(T,new T.MeshStandardMaterial({color:0xffb03a,emissive:0xcc6a00,emissiveIntensity:.55}),.42,0,.55,0);
  g.add(nucleus);
  var orbits=[];
  [0,Math.PI/3,-Math.PI/3].forEach(function(rz,i){
    var grp=new T.Group();grp.position.y=.55;grp.rotation.z=rz;grp.rotation.x=.5;
    var ring=new T.Mesh(new T.TorusGeometry(1.55,.022,8,72),
      new T.MeshBasicMaterial({color:0x63e6c8,transparent:true,opacity:.65}));
    grp.add(ring);
    var e=sph(T,new T.MeshBasicMaterial({color:0xbdf7ff}),.13,1.55,0,0);grp.add(e);
    g.add(grp);orbits.push({grp:grp,e:e,ph:i*2.1});
  });
  var tube=cyl(T,M.glass,.34,.34,2.6,-2.55,-.2,0,28);g.add(tube);
  var beamMat=new T.MeshBasicMaterial({color:0x8fe8ff,transparent:true,opacity:.8});
  var beam=cyl(T,beamMat,.045,.045,2.3,-2.55,-.2,0);g.add(beam);
  var gg=gauge(T,M,g,2.6,-.25,.2,.5);
  return {group:g,update:function(t,frac,yFrac){
    orbits.forEach(function(o,i){
      var a=t*(1.1+frac*2.6)+o.ph;
      o.e.position.set(Math.cos(a)*1.55,Math.sin(a)*1.55,0);
    });
    nucleus.scale.setScalar(1+Math.sin(t*3)*.05);
    beamMat.opacity=.35+.6*clamp(yFrac==null?frac:yFrac,0,1);
    gg.set(yFrac==null?frac:yFrac);
  }};
}
,
liquid:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* graduated cylinder with liquid and a submerged sample */
  var cylGlass=cyl(T,M.glass,.72,.72,2.9,-1.9,-.05,0,36);g.add(cylGlass);
  var liquid=cyl(T,M.liquid,.64,.64,1.9,-1.9,-.5,0,32);g.add(liquid);
  g.add(cyl(T,M.dark,.82,.9,.18,-1.9,-1.45,0,36));
  for(var i=0;i<9;i++)g.add(box(T,M.white,.34,.035,.04,-1.32,-1.25+i*.3,.42));
  var sample=sph(T,M.brass,.34,-1.9,-1.05,0);g.add(sample);
  g.add(wire(T,M.white,[[-1.9,-.72,0],[-1.9,.75,0],[-.55,1.15,0]],.016));
  /* balance with pan and slotted masses */
  g.add(box(T,M.dark,1.7,.18,1.05,.75,-1.42,0));
  g.add(cyl(T,M.steel,.07,.07,1.5,.75,-.62,0));
  var beam=new T.Group();beam.position.set(.75,.16,0);g.add(beam);
  beam.add(box(T,M.steel,2.5,.08,.1,0,0,0));
  [-1.05,1.05].forEach(function(x){
    beam.add(wire(T,M.white,[[x,0,0],[x-.3,-.62,0]],.012));
    beam.add(wire(T,M.white,[[x,0,0],[x+.3,-.62,0]],.012));
    var pan=cyl(T,M.brass,.42,.3,.09,x,-.66,0,28);beam.add(pan);
  });
  var block=box(T,M.teal,.5,.42,.5,-.3,-.28,0);beam.add(block);
  var masses=[];
  for(var j=0;j<3;j++){
    var mm=cyl(T,M.steel,.2,.2,.16,1.8,-.42+j*.17,0,24);beam.add(mm);masses.push(mm);
  }
  /* manometer tube beside the tank */
  var tube=cyl(T,M.glass,.13,.13,2.3,2.75,-.3,-.45,20);g.add(tube);
  var column=cyl(T,M.red,.09,.09,1.1,2.75,-.85,-.45,16);g.add(column);
  g.add(box(T,M.dark,.5,.14,.5,2.75,-1.45,-.45));
  var gg=gauge(T,M,g,2.6,.85,.35,.44);
  return {group:g,update:function(t,frac){
    var bob=Math.sin(t*1.7)*.07;
    sample.position.y=-1.05+bob*(0.4+frac);
    liquid.scale.y=.82+frac*.34;
    liquid.position.y=-.5+(frac-.5)*.32;
    beam.rotation.z=Math.sin(t*.9)*.045*(1.2-frac);
    column.scale.y=.55+frac*1.05;
    column.position.y=-1.12+frac*.58;
    gg.set(frac);
  }};
},
coil:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* solenoid: copper turns on a former, iron core, bar magnet */
  var former=cyl(T,M.dark,.62,.62,2.7,-.7,-.35,0,32);former.rotation.z=Math.PI/2;g.add(former);
  var turns=[];
  for(var i=0;i<11;i++){
    var ring=new T.Mesh(new T.TorusGeometry(.68,.075,12,40),M.copper);
    ring.position.set(-1.85+i*.23,-.35,0);ring.rotation.y=Math.PI/2;ring.castShadow=true;
    g.add(ring);turns.push(ring);
  }
  g.add(box(T,M.dark,.18,.85,.9,-1.55,-1.05,0));
  g.add(box(T,M.dark,.18,.85,.9,.15,-1.05,0));
  var core=cyl(T,M.steel,.3,.3,3.3,-.7,-.35,0,24);core.rotation.z=Math.PI/2;g.add(core);
  var magnet=new T.Group();g.add(magnet);
  var mN=box(T,M.red,.75,.42,.42,.38,0,0);magnet.add(mN);
  var mS=box(T,M.white,.75,.42,.42,-.38,0,0);magnet.add(mS);
  magnet.position.set(2.15,-.35,0);
  /* field loops around the coil */
  var loops=[];
  for(var k=0;k<3;k++){
    var loop=new T.Mesh(new T.TorusGeometry(1.05+k*.34,.02,8,64),
      new T.MeshBasicMaterial({color:0x63e6c8,transparent:true,opacity:.5-k*.12}));
    loop.position.set(-.7,-.35,0);loop.scale.set(1.55,.78,1);
    g.add(loop);loops.push(loop);
  }
  /* power supply and meter */
  g.add(box(T,M.dark,1.35,.95,.8,-2.75,-1.02,.75));
  var gg=gauge(T,M,g,-2.75,-.78,1.18,.34);
  g.add(wire(T,M.red,[[-2.2,-.7,.75],[-2.05,-.5,.3],[-1.9,-.35,.55]],.03));
  g.add(wire(T,M.dark,[[-2.2,-1.25,.75],[-.4,-1.45,.6],[.35,-.6,.45]],.03));
  var needle=new T.Group();needle.position.set(1.15,-1.05,.85);g.add(needle);
  g.add(cyl(T,M.white,.42,.42,.07,1.15,-1.12,.85,28));
  var ndl=box(T,M.red,.07,.05,.72,0,0,.2);needle.add(ndl);
  return {group:g,update:function(t,frac,yFrac){
    var drive=clamp(yFrac==null?frac:yFrac,0,1);
    magnet.position.x=2.15-Math.abs(Math.sin(t*1.35))*(.55+frac*.9);
    loops.forEach(function(l,i){
      l.material.opacity=(.14+drive*.5)*(1-i*.22);
      var sc=1+Math.sin(t*2.2-i*.7)*.035;l.scale.set(1.55*sc,.78*sc,1);
    });
    needle.rotation.y=-.9+drive*1.8+Math.sin(t*3.1)*.05;
    gg.set(drive);
  }};
},
motor:function(T,M){
  var g=new T.Group();base(T,M,g);
  g.add(box(T,M.dark,2.5,.2,1.5,-.4,-1.4,0));
  g.add(box(T,M.dark,.18,1.55,.18,-1.45,-.6,.45));
  g.add(box(T,M.dark,.18,1.55,.18,.65,-.6,.45));
  /* stator magnets */
  var magTop=box(T,M.red,1.15,.34,.7,-.4,.62,0);g.add(magTop);
  var magBot=box(T,M.white,1.15,.34,.7,-.4,-1.02,0);g.add(magBot);
  /* rotor coil on a horizontal axle facing the viewer */
  var rotor=new T.Group();rotor.position.set(-.4,-.2,0);g.add(rotor);
  var axle=cyl(T,M.steel,.07,.07,1.5,0,0,0);axle.rotation.x=Math.PI/2;rotor.add(axle);
  for(var i=0;i<6;i++){
    var a=i*Math.PI/3;
    var arm=box(T,M.copper,.13,1.25,.13,0,0,.18);
    var holder=new T.Group();holder.rotation.z=a;holder.add(arm);rotor.add(holder);
    var tip=sph(T,M.brass,.11,Math.sin(a)*-.62,Math.cos(a)*.62,.18);rotor.add(tip);
  }
  var hubM=cyl(T,M.dark,.24,.24,.3,0,0,.18,24);hubM.rotation.x=Math.PI/2;rotor.add(hubM);
  var comm=cyl(T,M.brass,.2,.2,.24,0,0,-.42,20);comm.rotation.x=Math.PI/2;rotor.add(comm);
  /* battery, switch, wires, speed gauge */
  var batt=cyl(T,M.dark,.32,.32,1.1,2.35,-.9,.55);g.add(batt);
  g.add(cyl(T,M.copper,.12,.12,.14,2.35,-.28,.55));
  g.add(box(T,M.teal,.7,.16,.4,1.45,-1.38,.55));
  var gg=gauge(T,M,g,2.55,.45,.2,.46);
  g.add(wire(T,M.red,[[2.35,-.22,.55],[1.5,-.5,.5],[.65,-.35,.35]],.03));
  g.add(wire(T,M.dark,[[1.45,-1.3,.55],[.2,-1.5,.4],[-1.45,-1.05,.3]],.03));
  return {group:g,update:function(t,frac,yFrac){
    var drive=clamp(yFrac==null?frac:yFrac,0,1);
    rotor.rotation.z=-t*(1.5+drive*11);
    gg.set(drive);
  }};
},
string:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* sonometer board, bridges, pulley and hanging mass */
  g.add(box(T,M.bench,6.4,.2,1.15,0,-1.32,0));
  [-2.35,1.55].forEach(function(x){
    g.add(box(T,M.dark,.22,.5,1.0,x,-1.0,0));
  });
  for(var i=0;i<13;i++)g.add(box(T,M.white,.04,.04,.9,-2.9+i*.48,-1.19,0));
  var pulley=new T.Group();pulley.position.set(3.05,-.95,0);g.add(pulley);
  var pd=cyl(T,M.brass,.3,.3,.1,0,0,0);pd.rotation.x=Math.PI/2;pulley.add(pd);
  g.add(box(T,M.dark,.1,.65,.1,3.05,-1.35,.24));
  var mass=cyl(T,M.steel,.24,.24,.6,3.35,-1.95,0);g.add(mass);
  g.add(wire(T,M.white,[[1.55,-.78,0],[2.85,-.72,0],[3.32,-1.62,0]],.014));
  /* tuning fork and resonance box */
  g.add(box(T,M.copper,1.5,.55,1.05,-2.75,-1.05,-.85));
  var fork=new T.Group();fork.position.set(-2.75,-.55,-.85);g.add(fork);
  fork.add(cyl(T,M.steel,.05,.05,.55,0,-.2,0));
  fork.add(box(T,M.steel,.09,.85,.09,-.16,.42,0));
  fork.add(box(T,M.steel,.09,.85,.09,.16,.42,0));
  /* standing wave: rebuilt tube each frame would leak, so use
     a fixed set of beads sampled on the mode shape instead */
  var beads=[];
  for(var j=0;j<=36;j++){
    var b=sph(T,M.teal,.055,-2.35+j*(3.9/36),-.78,0);g.add(b);beads.push(b);
  }
  var nodes=[];
  for(var k=0;k<5;k++){
    var nd=sph(T,M.amber,.085,-2.35+k*(3.9/4),-.78,0);g.add(nd);nodes.push(nd);
  }
  return {group:g,update:function(t,frac){
    var mode=1+Math.round(frac*3);
    var amp=.34;
    beads.forEach(function(b,j){
      var u=j/36;
      b.position.y=-.78+Math.sin(mode*Math.PI*u)*Math.cos(t*(5+mode*2.4))*amp;
    });
    nodes.forEach(function(nd,k){
      nd.visible=k<=mode;
      nd.position.x=-2.35+(3.9*k)/mode;
    });
    fork.rotation.z=Math.sin(t*26)*.012;
    mass.position.y=-1.95+Math.sin(t*1.4)*.03;
  }};
},
projectile:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* launcher on a protractor stand */
  g.add(box(T,M.dark,1.15,.18,1.0,-2.55,-1.42,0));
  g.add(cyl(T,M.steel,.09,.09,1.0,-2.55,-.9,0));
  var prot=new T.Mesh(new T.TorusGeometry(.85,.035,10,40,Math.PI),M.steel);
  prot.position.set(-2.55,-.45,-.3);g.add(prot);
  var barrel=new T.Group();barrel.position.set(-2.55,-.45,0);g.add(barrel);
  var tube=cyl(T,M.teal,.17,.2,1.55,.55,0,0,24);tube.rotation.z=Math.PI/2;barrel.add(tube);
  barrel.add(box(T,M.dark,.55,.5,.5,-.35,0,0));
  /* landing tray with carbon paper strip */
  g.add(box(T,M.white,2.6,.1,1.1,1.95,-1.46,0));
  for(var i=0;i<6;i++)g.add(box(T,M.dark,.04,.05,1.0,.85+i*.44,-1.39,0));
  var ball=sph(T,M.red,.21,-1.8,-.2,0);g.add(ball);
  var trail=[];
  for(var j=0;j<14;j++){
    var dot=sph(T,new T.MeshBasicMaterial({color:0x9ff5e2,transparent:true,opacity:.75-j*.045}),.055,0,0,0);
    g.add(dot);trail.push(dot);
  }
  var gg=gauge(T,M,g,2.9,.75,-.55,.42);
  return {group:g,update:function(t,frac){
    var ang=.42+frac*.62;
    barrel.rotation.z=ang;
    var speed=5.4+frac*2.6;
    var vx=speed*Math.cos(ang),vy=speed*Math.sin(ang);
    var flight=2*vy/9.81;
    var cyc=(t*.5)%1.25;
    var tt=Math.min(cyc,flight);
    var x0=-2.55+Math.cos(ang)*1.25,y0=-.45+Math.sin(ang)*1.25;
    ball.position.set(x0+vx*tt*.62,y0+vy*tt*.62-4.905*tt*tt*.62,0);
    if(ball.position.y<-1.25)ball.position.y=-1.25;
    trail.forEach(function(dot,j){
      var tj=Math.max(0,tt-j*.045);
      dot.position.set(x0+vx*tj*.62,Math.max(-1.25,y0+vy*tj*.62-4.905*tj*tj*.62),0);
      dot.visible=cyc<flight+.12&&tj>0;
    });
    gg.set(frac);
  }};
}
,
field:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* bar magnet on the bench with iron filings and field loops */
  var magnet=new T.Group();magnet.position.set(-.6,-1.05,0);g.add(magnet);
  magnet.add(box(T,M.red,1.5,.45,.55,-.75,0,0));
  magnet.add(box(T,M.white,1.5,.45,.55,.75,0,0));
  g.add(box(T,M.white,5.6,.07,2.6,-.6,-1.34,0));
  var filings=[];
  for(var i=0;i<70;i++){
    var a=(i*137.5)%360*Math.PI/180,r=.75+((i*53)%100)/100*1.9;
    var x=-.6+Math.cos(a)*r*1.25,z=Math.sin(a)*r*.62;
    var f=box(T,M.dark,.17,.025,.035,x,-1.28,z);
    f.rotation.y=-a+(x<-.6?0:Math.PI);
    g.add(f);filings.push(f);
  }
  var loops=[];
  for(var k=0;k<4;k++){
    var loop=new T.Mesh(new T.TorusGeometry(.85+k*.34,.018,8,72),
      new T.MeshBasicMaterial({color:0x63e6c8,transparent:true,opacity:.55-k*.1}));
    loop.position.set(-.6,-.55,0);loop.scale.set(1.7,.72,1);
    g.add(loop);loops.push(loop);
  }
  /* compass needle on a stand */
  g.add(cyl(T,M.dark,.3,.38,.14,2.35,-1.42,.55,24));
  g.add(cyl(T,M.steel,.05,.05,.75,2.35,-1.0,.55));
  var compass=new T.Group();compass.position.set(2.35,-.58,.55);g.add(compass);
  var dial=cyl(T,M.white,.52,.52,.07,0,0,0,32);compass.add(dial);
  var needle=new T.Group();needle.position.y=.07;compass.add(needle);
  needle.add(box(T,M.red,.09,.04,.78,0,0,-.2));
  needle.add(box(T,M.dark,.09,.04,.5,0,0,.32));
  needle.add(sph(T,M.brass,.09,0,.03,0));
  /* charged spheres on insulating stands */
  [-2.7,1.15].forEach(function(x,i){
    g.add(cyl(T,M.dark,.3,.38,.14,x,-1.42,-.75,24));
    g.add(cyl(T,M.white,.06,.06,1.05,x,-.88,-.75));
    g.add(sph(T,i?M.teal:M.amber,.34,x,-.2,-.75));
  });
  return {group:g,update:function(t,frac){
    needle.rotation.y=-.8+frac*1.6+Math.sin(t*2.6)*.14*(1.1-frac);
    loops.forEach(function(l,i){
      l.material.opacity=(.18+frac*.5)*(1-i*.16);
      var sc=1+Math.sin(t*1.9-i*.6)*.03;l.scale.set(1.7*sc,.72*sc,1);
    });
    magnet.rotation.y=Math.sin(t*.7)*.05;
  }};
},
geiger:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* GM tube on a stand, source on a rail, counter box */
  g.add(box(T,M.steel,5.8,.14,.5,-.3,-1.3,0));
  for(var i=0;i<11;i++)g.add(box(T,M.dark,.04,.06,.54,-2.9+i*.55,-1.2,0));
  g.add(box(T,M.dark,.16,1.5,.16,-2.35,-.65,0));
  g.add(box(T,M.dark,.8,.14,.8,-2.35,-1.42,0));
  var tube=cyl(T,M.steel,.34,.34,1.7,-1.55,-.15,0,28);tube.rotation.z=Math.PI/2;g.add(tube);
  var window_=cyl(T,M.glass,.3,.3,.06,-.68,-.15,0,28);window_.rotation.z=Math.PI/2;g.add(window_);
  g.add(wire(T,M.dark,[[-2.3,-.15,0],[-2.35,-.65,0]],.05));
  var source=new T.Group();g.add(source);
  source.add(box(T,M.dark,.55,.75,.55,0,0,0));
  var srcCap=cyl(T,M.amber,.13,.13,.1,-.3,.05,0,20);srcCap.rotation.z=Math.PI/2;source.add(srcCap);
  var srcDot=sph(T,new T.MeshBasicMaterial({color:0xffd23e}),.1,-.32,.05,0);source.add(srcDot);
  source.position.set(1.1,-.95,0);
  /* radiation pulses from source to tube */
  var pulses=[];
  for(var j=0;j<9;j++){
    var p=sph(T,new T.MeshBasicMaterial({color:0x9ff5e2,transparent:true,opacity:.85}),.055,0,0,0);
    g.add(p);pulses.push(p);
  }
  /* counter with gauge and speaker grille */
  g.add(box(T,M.dark,1.5,1.35,.75,2.6,-.75,-.55));
  var gg=gauge(T,M,g,2.6,-.45,-.14,.42);
  for(var k=0;k<4;k++)g.add(box(T,M.teal,.85,.06,.04,2.6,-1.05-k*.13,-.15));
  g.add(wire(T,M.dark,[[-2.35,-1.3,.2],[-.5,-1.48,-.3],[1.9,-1.3,-.5]],.032));
  /* absorber sheets between source and tube */
  var sheets=[];
  for(var q=0;q<3;q++){
    var sh=box(T,q===1?M.copper:M.steel,.05,1.05,.95,.15+q*.22,-.55,0);
    g.add(sh);sheets.push(sh);
  }
  return {group:g,update:function(t,frac,yFrac){
    var drive=clamp(yFrac==null?frac:yFrac,0,1);
    source.position.x=1.75-frac*1.15;
    sheets.forEach(function(sh,i){sh.visible=frac>.25+i*.22;});
    pulses.forEach(function(p,j){
      var u=((t*(.5+drive*1.4))+j/9)%1;
      p.position.set(source.position.x-.35-u*(source.position.x+.35),
        -.55+Math.sin(j*2.4)*.22*(1-u),Math.cos(j*1.7)*.18*(1-u));
      p.material.opacity=.9*(1-u)*(.25+drive*.75);
      p.visible=drive>.05;
    });
    gg.set(drive);
  }};
},
bending:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* cantilever beam clamped at the left, hanger at the free end */
  g.add(box(T,M.dark,.7,2.5,1.0,-2.75,-.25,0));
  g.add(box(T,M.dark,1.15,.18,1.25,-2.75,-1.42,0));
  g.add(box(T,M.steel,.5,.32,.8,-2.3,.72,0));
  var beam=new T.Group();beam.position.set(-2.45,.72,0);g.add(beam);
  var bar=box(T,M.copper,4.9,.16,.55,2.45,0,0);beam.add(bar);
  for(var i=0;i<10;i++)beam.add(box(T,M.dark,.04,.05,.58,.45+i*.48,.1,0));
  var hanger=new T.Group();hanger.position.set(4.55,0,0);beam.add(hanger);
  hanger.add(wire(T,M.white,[[0,0,0],[0,-.75,0]],.018));
  hanger.add(cyl(T,M.steel,.34,.34,.1,0,-.8,0,24));
  for(var j=0;j<3;j++)hanger.add(cyl(T,M.dark,.27,.27,.17,0,-.94-j*.18,0,24));
  /* dial gauge touching the beam near the free end */
  g.add(box(T,M.dark,.16,2.1,.16,1.55,-.45,-.75));
  g.add(box(T,M.dark,.8,.14,.8,1.55,-1.45,-.75));
  g.add(wire(T,M.steel,[[1.55,.55,-.75],[1.55,.62,-.1]],.035));
  var gg=gauge(T,M,g,1.55,.95,-.75,.44);
  /* travelling microscope style scale behind */
  g.add(box(T,M.white,.36,2.6,.06,2.85,-.15,-.55));
  for(var k=0;k<12;k++)g.add(box(T,M.dark,.22,.03,.07,2.78,-1.3+k*.21,-.51));
  return {group:g,update:function(t,frac){
    var bend=.015+frac*.085+Math.sin(t*2.2)*.004*(1+frac);
    beam.rotation.z=-bend;
    gg.set(frac);
  }};
},
/* Core-specialty tour builders (2026-12-16): the representative
   bench of each specialty gets its own real apparatus, numbered
   graduation included, instead of a generic scene that showed a
   different experiment: density is not a beam balance, viscosity
   is a falling ball between two gates, cooling has no flame or
   piston, e/m is Helmholtz coils around a beam tube, the
   capstone is a lamp, sensor and amplifier, the electromagnet
   has no bar magnet sliding in and out, the sonometer sounds its
   fundamental, the double slit screen travels its rail, and the
   Geiger cart travels its numbered ruler with no absorber
   sheets. Animation mirrors only displayed setting or reading. */
density:function(T,M){
  var g=new T.Group();base(T,M,g);
  var glass=cyl(T,M.glass,.72,.72,2.9,-1.9,-.05,0,36);g.add(glass);
  var liquid=cyl(T,M.liquid,.64,.64,1.9,-1.9,-.5,0,32);g.add(liquid);
  g.add(cyl(T,M.dark,.82,.9,.18,-1.9,-1.45,0,36));
  for(var i=0;i<=8;i++){
    g.add(box(T,M.white,.34,.035,.04,-1.3,-1.25+i*.3,.45));
    var sp=labelSprite(T,String(100+i*10),.26);sp.position.set(-.92,-1.25+i*.3,.5);g.add(sp);
  }
  var block=box(T,M.teal,.52,.44,.52,-1.9,-1.02,0);g.add(block);
  g.add(box(T,M.dark,1.9,.34,1.25,.95,-1.35,0));
  g.add(cyl(T,M.steel,.78,.78,.09,.95,-1.12,0,32));
  var piece=box(T,M.brass,.55,.45,.55,.95,-.85,0);g.add(piece);
  var disp=box(T,new T.MeshStandardMaterial({color:0x0d2b22,emissive:0x1d7a5c,emissiveIntensity:.7}),1.05,.3,.05,.95,-1.32,.66);g.add(disp);
  rulerNumbers(T,g,[["g",1.72,-1.3,.3]]);
  return {group:g,update:function(t,frac){
    liquid.scale.y=.78+frac*.4;liquid.position.y=-.72+frac*.38;
    block.position.y=-1.08+frac*.22;
    disp.material.emissiveIntensity=.45+frac*.8;
  }};
},
viscometer:function(T,M){
  var g=new T.Group();base(T,M,g);
  var tube=cyl(T,M.glass,.52,.52,3.5,-.9,.25,0,32);g.add(tube);
  var oil=cyl(T,new T.MeshStandardMaterial({color:0xd9a94f,transparent:true,opacity:.55,roughness:.2}),.45,.45,3.25,-.9,.16,0,28);g.add(oil);
  g.add(cyl(T,M.dark,.62,.7,.18,-.9,-1.45,0,32));
  g.add(box(T,M.dark,.14,3.9,.14,-1.75,.35,-.4));
  var ball=sph(T,M.steel,.17,-.9,1.75,0);g.add(ball);
  [.95,-.85].forEach(function(y,i){
    var ring=new T.Mesh(new T.TorusGeometry(.58,.045,10,40),M.amber);
    ring.position.set(-.9,y,0);ring.rotation.x=Math.PI/2;g.add(ring);
    var sp=labelSprite(T,i?"B":"A",.34,"#f0c35e");sp.position.set(-.05,y,.4);g.add(sp);
  });
  rulerNumbers(T,g,[["0.40 m",-.9,-1.72,.3]]);
  g.add(box(T,M.dark,.9,.16,.5,-.9,2.12,0));
  var tray=box(T,M.dark,1.7,.14,.8,1.55,-1.42,.45);g.add(tray);
  for(var i=0;i<6;i++)g.add(sph(T,M.steel,.1+i*.022,.95+i*.24,-1.24,.45));
  g.add(box(T,M.dark,1.35,1.5,.6,2.35,-.72,-.35));
  var gg=gauge(T,M,g,2.35,-.42,-.02,.42,["0","5","10"]);
  rulerNumbers(T,g,[["s",2.35,-1.18,.3]]);
  return {group:g,update:function(t,frac,yFrac){
    var speed=.1+frac*.16,cyc=(t*speed)%1;
    ball.position.y=1.78-cyc*3.05;
    gg.set(cyc);
  }};
},
cooling:function(T,M){
  var g=new T.Group();base(T,M,g);
  var vessel=cyl(T,M.glass,1.0,1.0,2.4,-1.45,-.25,0,36);g.add(vessel);
  var liquid=cyl(T,new T.MeshStandardMaterial({color:0x2e7fb8,transparent:true,opacity:.85,roughness:.25}),.9,.9,1.75,-1.45,-.55,0,32);g.add(liquid);
  g.add(cyl(T,M.steel,1.06,1.06,.14,-1.45,.98,0,36));
  g.add(cyl(T,M.dark,1.1,1.18,.2,-1.45,-1.42,0,36));
  var thermo=cyl(T,M.glass,.1,.14,2.5,-1.45,.95,.55);g.add(thermo);
  var column=cyl(T,M.red,.05,.05,1.6,-1.45,.55,.55);g.add(column);
  g.add(sph(T,M.red,.13,-1.45,-.28,.55));
  [0,50,100].forEach(function(v,i){
    g.add(box(T,M.white,.3,.035,.04,-1.12,-.25+i*.85,.62));
    var sp=labelSprite(T,String(v),.28);sp.position.set(-.72,-.25+i*.85,.62);g.add(sp);
  });
  rulerNumbers(T,g,[["°C",-.72,1.85,.3]]);
  g.add(box(T,M.dark,1.7,1.25,.55,1.65,-.82,-.2));
  var gg=gauge(T,M,g,1.65,-.58,.12,.44,["0","30","60"]);
  rulerNumbers(T,g,[["x8",1.65,-1.24,.3]]);
  var steam=[];
  for(var i=0;i<7;i++){var st=sph(T,new T.MeshStandardMaterial({color:0xd9fbff,transparent:true,opacity:.4}),.13,-1.45+((i*37)%50-25)/60,1.25+i*.16,0);g.add(st);steam.push(st);}
  return {group:g,update:function(t,frac){
    var heat=clamp(frac,0,1);
    column.scale.y=.3+heat*.95;column.position.y=-.18+heat*.76;
    liquid.material.color.setHSL(.58-heat*.5,.7,.42);
    steam.forEach(function(st,i){st.visible=heat>.35;st.position.y=1.2+((t*.35+i*.22)%1.1);st.material.opacity=.4*(1-((t*.35+i*.22)%1.1));});
    gg.set((t%60)/60);
  }};
},
lightsensor:function(T,M){
  var g=new T.Group();base(T,M,g);
  var lampMat=new T.MeshStandardMaterial({color:0xffd23e,emissive:0xffb400,emissiveIntensity:1,transparent:true,opacity:.95});
  g.add(box(T,M.dark,.85,.85,.85,-2.6,-.55,0));
  g.add(sph(T,lampMat,.34,-2.05,-.55,0));
  g.add(box(T,M.dark,.16,1.0,.16,-2.6,-1.05,0));
  var cone=new T.Mesh(new T.ConeGeometry(.95,2.5,28,1,true),
    new T.MeshBasicMaterial({color:0xffd98a,transparent:true,opacity:.28,side:T.DoubleSide}));
  cone.position.set(-.75,-.55,0);cone.rotation.z=Math.PI/2;g.add(cone);
  g.add(box(T,M.board,2.5,.16,1.7,.75,-1.38,0));
  var sensor=cyl(T,M.dark,.3,.36,.55,.05,-1.05,0,24);sensor.rotation.z=Math.PI/2;g.add(sensor);
  g.add(box(T,M.dark,.95,.22,.7,1.05,-1.2,0));
  for(var i=0;i<4;i++)g.add(box(T,M.steel,.08,.3,.08,.75+i*.2,-1.02,.42));
  g.add(box(T,M.dark,1.3,1.5,.5,2.65,-.72,-.3));
  var gg=gauge(T,M,g,2.65,-.42,-.02,.42,["0","500","1000"]);
  rulerNumbers(T,g,[["mV",2.65,-1.2,.3],["lux",-2.6,.25,.3]]);
  g.add(wire(T,M.red,[[-2.2,-1.1,.4],[-.6,-1.45,.6],[.2,-1.3,.3]],.03));
  g.add(wire(T,M.dark,[[1.5,-1.3,.2],[2.1,-1.35,-.1],[2.4,-1.25,-.25]],.03));
  return {group:g,update:function(t,frac,yFrac){
    var drive=clamp(yFrac==null?frac:yFrac,0,1);
    lampMat.emissiveIntensity=.15+drive*2.6;
    cone.material.opacity=.05+drive*.4;
    gg.set(drive);
  }};
},
helmholtz:function(T,M){
  var g=new T.Group();base(T,M,g);
  [-.85,.85].forEach(function(z){
    var ring=new T.Mesh(new T.TorusGeometry(1.25,.13,14,56),M.copper);
    ring.position.set(-.35,.15,z);g.add(ring);
    g.add(box(T,M.dark,.16,1.5,.16,-.35,-1.05,z));
  });
  var tubeMat=M.glass.clone();tubeMat.opacity=.2;tubeMat.depthWrite=false;
  var tube=sph(T,tubeMat,.92,-.35,.15,0);tube.renderOrder=3;g.add(tube);
  var beam=new T.Mesh(new T.TorusGeometry(.62,.052,10,64),
    new T.MeshBasicMaterial({color:0x5ef2c0,transparent:true,opacity:1}));
  beam.position.set(-.35,.32,.45);beam.renderOrder=2;g.add(beam);
  var glow=new T.Mesh(new T.TorusGeometry(.62,.11,10,64),
    new T.MeshBasicMaterial({color:0x5ef2c0,transparent:true,opacity:.34}));
  glow.renderOrder=2;
  glow.position.copy(beam.position);g.add(glow);
  g.add(box(T,M.white,2.5,.3,.06,-.35,-1.28,.75));
  [0,70,140].forEach(function(v,i){
    var x=-1.45+i*1.1;
    g.add(box(T,M.dark,.04,.16,.04,x,-1.22,.8));
    var sp=labelSprite(T,String(v),.26,"#22303a");sp.position.set(x,-1.42,.85);g.add(sp);
  });
  rulerNumbers(T,g,[["mm",1.05,-1.28,.28]]);
  g.add(box(T,M.dark,1.3,1.5,.55,2.55,-.72,-.3));
  var gg=gauge(T,M,g,2.55,-.42,0,.42,["0","150","300"]);
  rulerNumbers(T,g,[["V",2.55,-1.2,.3]]);
  /* Mirror repair (2026-12-16): the accelerating voltage is the
     setting this bench is adjusted by, and the mirror never read
     it: the gauge and beam followed a generic fraction, the beam
     glowed with the gun off, and its radius grew linearly with
     voltage. Now the displayed voltmeter needle drives the gauge
     exactly, the beam exists only with the gun on, and its radius
     grows with the square root of voltage, as r = sqrt(2V/(e/m))/B
     on the bench itself. The numeric voltage stays on the
     voltmeter for the student to read; no chip prints it. */
  return {group:g,update:function(t,frac,yFrac,setting,aux){
    var drive=(setting!=null&&setting>=0&&setting<=300)
      ?clamp(setting/300,0,1)
      :clamp(yFrac==null?frac:yFrac,0,1);
    var on=!aux||aux.on!==false;
    var r=.30+.58*Math.sqrt(drive);
    beam.scale.set(r/.62,r/.62,1);glow.scale.copy(beam.scale);
    beam.position.y=.95-r;glow.position.y=beam.position.y;
    beam.visible=glow.visible=on&&drive>0.01;
    gg.set(drive);
  }};
},
electromagnet:function(T,M){
  var g=new T.Group();base(T,M,g);
  var former=cyl(T,M.dark,.62,.62,2.7,-.8,-.3,0,32);former.rotation.z=Math.PI/2;g.add(former);
  for(var i=0;i<11;i++){
    var ring=new T.Mesh(new T.TorusGeometry(.68,.075,12,40),M.copper);
    ring.position.set(-1.95+i*.23,-.3,0);ring.rotation.y=Math.PI/2;ring.castShadow=true;g.add(ring);
  }
  g.add(box(T,M.dark,.18,.85,.9,-1.65,-1.05,0));
  g.add(box(T,M.dark,.18,.85,.9,.05,-1.05,0));
  var core=cyl(T,M.steel,.3,.3,3.4,-.8,-.3,0,24);core.rotation.z=Math.PI/2;g.add(core);
  var loops=[];
  for(var k=0;k<3;k++){
    var loop=new T.Mesh(new T.TorusGeometry(1.0+k*.32,.02,8,64),
      new T.MeshBasicMaterial({color:0x63e6c8,transparent:true,opacity:.4-k*.1}));
    loop.position.set(-.8,-.3,0);loop.scale.set(1.6,.8,1);g.add(loop);loops.push(loop);
  }
  g.add(box(T,M.teal,.16,.85,.3,1.05,-.3,.35));
  g.add(box(T,M.dark,1.25,1.35,.6,2.45,-.78,-.35));
  var hall=gauge(T,M,g,2.45,-.48,-.02,.4,["0","100","200"]);
  rulerNumbers(T,g,[["mT",2.45,-1.22,.28]]);
  g.add(box(T,M.dark,1.25,.9,.75,-2.75,-1.05,.8));
  var amp=gauge(T,M,g,-2.75,-.82,1.2,.32,["0",".75","1.5"]);
  rulerNumbers(T,g,[["A",-2.75,-1.42,.28,undefined,1.25]]);
  g.add(wire(T,M.red,[[-2.2,-.8,.8],[-2.05,-.55,.35],[-1.95,-.3,.55]],.03));
  g.add(wire(T,M.dark,[[1.05,-.75,.35],[1.7,-1.2,-.1],[2.1,-1.25,-.3]],.03));
  return {group:g,update:function(t,frac,yFrac){
    var drive=clamp(yFrac==null?frac:yFrac,0,1);
    loops.forEach(function(l,i){l.material.opacity=(.1+drive*.55)*(1-i*.2);});
    hall.set(drive);amp.set(drive*.8);
  }};
},
sonometer:function(T,M){
  var g=new T.Group();base(T,M,g);
  g.add(box(T,M.bench,6.4,.2,1.15,0,-1.32,0));
  g.add(box(T,M.white,5.6,.26,.06,-.1,-1.12,.62));
  [0,30,60,90].forEach(function(v,i){
    var x=-2.7+i*1.73;
    g.add(box(T,M.dark,.04,.16,.04,x,-1.08,.66));
    var sp=labelSprite(T,String(v),.26,"#22303a");sp.position.set(x,-1.3,.7);g.add(sp);
  });
  rulerNumbers(T,g,[["cm",2.75,-1.12,.28]]);
  /* Mirror repair (2026-12-16): the movable bridge now travels
     the ruler with the bench adjustment, and everything tied to
     the vibrating length follows it: the standing wave spans
     fixed bridge to movable bridge, the paper rider and tuning
     fork sit at its midpoint, the tail wire runs from the bridge
     to the pulley, and the hanging stack shows the load discs.
     Before, both bridges, the wave, the rider and the fork were
     frozen at one length whatever the student set. The bridge
     sits on the ruler's own scale (0 cm at x=-2.7, 30 cm per
     1.73 units); its numeric position stays on the ruler for
     the student to read, never in a chip. */
  g.add(box(T,M.dark,.22,.5,1.0,-2.7,-1.0,0));
  var bridgeM=new T.Group();g.add(bridgeM);
  bridgeM.add(box(T,M.amber,.22,.5,1.0,0,-1.0,0));
  bridgeM.add(box(T,M.dark,.08,.22,.3,0,-.68,0));
  var pulley=new T.Group();pulley.position.set(3.05,-.95,0);g.add(pulley);
  var pd=cyl(T,M.brass,.3,.3,.1,0,0,0);pd.rotation.x=Math.PI/2;pulley.add(pd);
  g.add(box(T,M.dark,.1,.65,.1,3.05,-1.35,.24));
  var discs=[];
  for(var di=0;di<5;di++){
    var disc=cyl(T,M.steel,.24,.24,.16,3.35,-1.78-di*.17,0);
    g.add(disc);discs.push(disc);
  }
  var tail=cyl(T,M.white,.014,.014,1,1,-.75,0);tail.rotation.z=Math.PI/2;g.add(tail);
  g.add(wire(T,M.white,[[2.85,-.72,0],[3.32,-1.62,0]],.014));
  var fork=new T.Group();fork.position.set(-.9,-.15,-.55);g.add(fork);
  fork.add(cyl(T,M.steel,.05,.05,.6,0,-.35,0));
  fork.add(box(T,M.steel,.09,.95,.09,-.17,.45,0));
  fork.add(box(T,M.steel,.09,.95,.09,.17,.45,0));
  var beads=[];
  for(var j=0;j<=36;j++){
    var b=sph(T,M.teal,.055,-2.7+j*(2.9/36),-.78,0);g.add(b);beads.push(b);
  }
  var rider=box(T,M.white,.2,.26,.04,-.9,-.55,.1);g.add(rider);
  return {group:g,update:function(t,frac,yFrac,setting,aux){
    var Lcm=(aux&&aux.bridgeCm!=null)?aux.bridgeCm
      :(setting!=null&&setting>=12&&setting<=90)?setting
      :18+clamp(frac,0,1)*64;
    Lcm=clamp(Lcm,12,90);
    var movX=-2.7+Lcm*(1.73/30),midX=(-2.7+movX)/2;
    bridgeM.position.x=movX;
    var tailLen=Math.max(.1,2.85-movX);
    tail.scale.y=tailLen;tail.position.x=movX+tailLen/2;
    var load=(aux&&aux.load!=null)?clamp(Math.round(aux.load),1,5):3;
    discs.forEach(function(d,i){d.visible=i<load;});
    var ampFrac=clamp(yFrac==null?frac:yFrac,0,1);
    var amp=yFrac==null?.05+ampFrac*.4:ampFrac*.45;
    beads.forEach(function(b,j){
      var u=j/36;
      b.position.x=-2.7+u*(movX+2.7);
      b.position.y=-.78+Math.sin(Math.PI*u)*Math.cos(t*9)*amp;
    });
    rider.position.x=midX;
    rider.position.y=-.55+Math.abs(Math.cos(t*9))*amp*.8;
    fork.position.x=midX;
    fork.rotation.z=Math.sin(t*26)*.014*(.3+amp);
  }};
},
doubleslit:function(T,M){
  var g=new T.Group();base(T,M,g);
  g.add(box(T,M.steel,6.2,.14,.42,0,-1.3,0));
  [0,60,120].forEach(function(v,i){
    var x=-2.9+i*2.9;
    g.add(box(T,M.dark,.04,.1,.46,x,-1.18,0));
    var sp=labelSprite(T,String(v),.28);sp.position.set(x,-1.52,.45);g.add(sp);
  });
  rulerNumbers(T,g,[["cm",3.25,-1.3,.28]]);
  var laser=box(T,M.dark,1.0,.62,.62,-2.6,-.28,0);g.add(laser);
  g.add(box(T,M.dark,.16,.75,.16,-2.6,-.95,0));
  var nozzle=cyl(T,M.steel,.1,.14,.26,-1.98,-.28,0);nozzle.rotation.z=Math.PI/2;g.add(nozzle);
  function mount(x){
    var grp=new T.Group();grp.position.set(x,-1.23,0);
    grp.add(box(T,M.dark,.42,.14,.5,0,.07,0));
    grp.add(cyl(T,M.steel,.05,.05,.75,0,.45,0));
    g.add(grp);return grp;
  }
  var slitM=mount(-1.15);
  slitM.add(box(T,M.dark,.07,1.15,.95,0,.95,0));
  [-.09,.09].forEach(function(z){slitM.add(box(T,M.amber,.09,.8,.05,0,.95,z));});
  var screenM=mount(1.6);
  screenM.add(box(T,M.white,.07,1.7,1.9,0,1.05,0));
  var spots=[];
  for(var i=-3;i<=3;i++){
    var spot=sph(T,new T.MeshBasicMaterial({color:0x22c55e,transparent:true,opacity:.95-Math.abs(i)*.16}),.085,0,1.05,i*.24);
    screenM.add(spot);spots.push(spot);
  }
  var beamMat=new T.MeshBasicMaterial({color:0x22c55e,transparent:true,opacity:.85});
  var beam=cyl(T,beamMat,.028,.028,1.0,-1.6,-.28,0);beam.rotation.z=Math.PI/2;g.add(beam);
  var fan=cyl(T,new T.MeshBasicMaterial({color:0x22c55e,transparent:true,opacity:.3}),.02,.02,2.7,.25,-.28,0);
  fan.rotation.z=Math.PI/2;g.add(fan);
  return {group:g,update:function(t,frac){
    var D=clamp(frac,0,1);
    screenM.position.x=.35+D*2.45;
    fan.scale.y=.45+D*.95;fan.position.x=-1.1+fan.scale.y*1.35;
    spots.forEach(function(sp,i){sp.position.z=(i-3)*(.15+D*.16);});
  }};
},
geigerdist:function(T,M){
  var g=new T.Group();base(T,M,g);
  g.add(box(T,M.steel,5.8,.14,.5,-.3,-1.3,0));
  [10,30,50].forEach(function(v,i){
    var x=-1.9+i*1.9;
    g.add(box(T,M.dark,.04,.1,.54,x,-1.18,0));
    var sp=labelSprite(T,String(v),.28);sp.position.set(x,-1.54,.45);g.add(sp);
  });
  rulerNumbers(T,g,[["cm",2.35,-1.3,.28]]);
  g.add(box(T,M.dark,.16,1.5,.16,-2.55,-.65,0));
  g.add(box(T,M.dark,.8,.14,.8,-2.55,-1.42,0));
  var tube=cyl(T,M.steel,.34,.34,1.5,-1.85,-.15,0,28);tube.rotation.z=Math.PI/2;g.add(tube);
  var win=cyl(T,M.glass,.3,.3,.06,-1.08,-.15,0,28);win.rotation.z=Math.PI/2;g.add(win);
  var cart=new T.Group();g.add(cart);
  cart.add(box(T,M.dark,.8,.16,.7,0,-1.12,0));
  cart.add(box(T,M.dark,.55,.75,.55,0,-.62,0));
  var cap=cyl(T,M.amber,.14,.14,.1,-.32,-.55,0,20);cap.rotation.z=Math.PI/2;cart.add(cap);
  var shutter=box(T,M.steel,.06,.8,.7,-.48,-.58,0);cart.add(shutter);
  cart.position.x=.6;
  var pulses=[];
  for(var j=0;j<9;j++){
    var p=sph(T,new T.MeshBasicMaterial({color:0x9ff5e2,transparent:true,opacity:.85}),.055,0,0,0);
    g.add(p);pulses.push(p);
  }
  g.add(box(T,M.dark,1.5,1.35,.75,2.65,-.75,-.55));
  var gg=gauge(T,M,g,2.65,-.45,-.14,.42,["0","2500","5000"]);
  g.add(wire(T,M.dark,[[-2.55,-1.3,.2],[-.5,-1.48,-.3],[1.95,-1.3,-.5]],.032));
  return {group:g,update:function(t,frac,yFrac){
    var drive=clamp(yFrac==null?frac:yFrac,0,1);
    cart.position.x=-.35+frac*2.3;
    pulses.forEach(function(p,j){
      var u=((t*(.5+drive*1.4))+j/9)%1;
      p.position.set(cart.position.x-.55-u*(cart.position.x+.45),
        -.5+Math.sin(j*2.4)*.2*(1-u),Math.cos(j*1.7)*.16*(1-u));
      p.material.opacity=.9*(1-u)*(.25+drive*.75);
      p.visible=drive>.05;
    });
    gg.set(drive);
  }};
},
/* Tranche 4 bespoke builders (2026-12-16): the last eight core
   benches, each with its own real apparatus, never a dressed-up
   generic scene. Same integrity rule as every tranche: the
   animation mirrors only the setting the bench itself shows
   (frac from its own control chip), smoothly and without
   numbers, so no hidden constant, transition point or expected
   reading can be read off the 3D layer. Typed readings, table,
   graph, extraction, grading and saving are untouched. */
massspec:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* ion source and accelerating plates, left */
  g.add(box(T,M.dark,1.05,1.25,.95,-2.95,-.8,0));
  g.add(cyl(T,M.copper,.3,.3,.5,-2.95,-.05,0,24));
  var srcGlow=sph(T,new T.MeshBasicMaterial({color:0xffd23e}),.13,-2.38,-.55,0);g.add(srcGlow);
  [-2.18,-1.92].forEach(function(x,i){
    var plate=cyl(T,i?M.steel:M.brass,.42,.42,.07,x,-.55,0,28);
    plate.rotation.z=Math.PI/2;g.add(plate);
  });
  /* C-magnet: two pole blocks above and below the flight tube */
  g.add(box(T,M.dark,2.5,.55,1.5,.15,.95,-.45));
  g.add(box(T,M.dark,2.5,.55,1.5,.15,-1.05,-.45));
  g.add(box(T,M.steel,.5,2.5,1.5,-1.15,-.05,-.55));
  for(var i=0;i<5;i++){
    var coil=cyl(T,M.copper,.34,.34,.16,-1.15,-.75+i*.36,.62,24);g.add(coil);
  }
  /* curved vacuum flight tube through the field */
  var tube=new T.Mesh(new T.TorusGeometry(1.55,.17,14,56,Math.PI*.92),M.glass);
  tube.position.set(.15,-.55,.32);tube.rotation.z=Math.PI*.04;g.add(tube);
  var ions=[];
  for(var j=0;j<10;j++){
    var ion=sph(T,new T.MeshBasicMaterial({color:0x9ff5e2,transparent:true,opacity:.9}),.06,0,0,0);
    g.add(ion);ions.push(ion);
  }
  /* detector plate with slit and current gauge, right */
  g.add(box(T,M.dark,.18,1.7,1.15,2.35,-.55,0));
  g.add(box(T,M.white,.05,.9,.12,2.24,-.55,0));
  g.add(box(T,M.dark,1.15,1.05,.7,3.0,-.95,-.75));
  var gg=gauge(T,M,g,3.0,-.72,-.37,.36);
  g.add(wire(T,M.dark,[[2.4,-1.25,-.3],[2.75,-1.35,-.55]],.03));
  g.add(wire(T,M.dark,[[-2.95,-1.4,.3],[-1.6,-1.5,.55],[-1.15,-1.2,.6]],.03));
  return {group:g,update:function(t,frac){
    var r=1.15+frac*.75;
    ions.forEach(function(ion,j){
      var u=((t*.35)+j/10)%1;
      var a=Math.PI*(1.02-u*.92);
      ion.position.set(.15+Math.cos(a)*r,-.55+Math.sin(a)*r*.62,.32);
      ion.material.opacity=.25+.7*u;
    });
    srcGlow.scale.setScalar(1+Math.sin(t*7)*.18);
    gg.set(.35+frac*.55);
  }};
},
cryostat:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* glass dewar with pale coolant, sample puck inside */
  var dewar=cyl(T,M.glass,1.05,1.18,2.15,-.7,-.42,0,36);g.add(dewar);
  var coolant=cyl(T,new T.MeshStandardMaterial({color:0xbfe9f5,transparent:true,opacity:.55,roughness:.2}),
    .95,1.05,1.15,-.7,-.9,0,36);g.add(coolant);
  g.add(cyl(T,M.dark,1.22,1.3,.22,-.7,-1.42,0,36));
  g.add(cyl(T,M.steel,.62,.62,.16,-.7,-.28,0,32)); /* sample puck */
  g.add(cyl(T,M.dark,.5,.5,.07,-.7,-.17,0,32));
  /* small magnet hovering over the puck, Meissner levitation.
     Height follows the shown setting smoothly, no threshold. */
  var magnet=new T.Group();magnet.position.set(-.7,.35,0);g.add(magnet);
  magnet.add(box(T,M.red,.62,.2,.42,-.31,0,0));
  magnet.add(box(T,M.white,.62,.2,.42,.31,0,0));
  var vapour=[];
  for(var i=0;i<9;i++){
    var puff=sph(T,new T.MeshStandardMaterial({color:0xe8f6fa,transparent:true,opacity:.35,roughness:1}),
      .16+((i*37)%10)/60,-.7,0,0);
    g.add(puff);vapour.push(puff);
  }
  /* controller box with gauge, knob and leads */
  g.add(box(T,M.dark,1.7,1.5,.85,2.25,-.78,-.35));
  var gg=gauge(T,M,g,2.25,-.42,.1,.44);
  var knob=cyl(T,M.teal,.24,.24,.18,2.25,-1.18,.12,24);knob.rotation.x=Math.PI/2;g.add(knob);
  g.add(wire(T,M.copper,[[1.45,-1.25,-.2],[.4,-1.45,.25],[-.35,-1.1,.55]],.032));
  g.add(wire(T,M.dark,[[1.45,-1.0,-.45],[.2,-1.3,-.7],[-.5,-.7,-.75]],.032));
  g.add(cyl(T,M.steel,.07,.07,1.5,.55,-.75,-.75));
  return {group:g,update:function(t,frac){
    var lift=.12+(1-frac)*.85;
    magnet.position.y=-.05+lift+Math.sin(t*2.1)*.035;
    magnet.rotation.y=Math.sin(t*.8)*.35;
    magnet.rotation.z=Math.sin(t*1.7)*.05;
    vapour.forEach(function(puff,i){
      var u=((t*.16)+i/9)%1;
      puff.position.set(-.7+Math.sin(i*2.7+t*.7)*(.35+u*.55),
        -.15+u*1.7,Math.cos(i*3.1)*(.3+u*.4));
      puff.material.opacity=.38*(1-u)*(.35+.65*(1-frac));
      var s=.7+u*1.15;puff.scale.set(s,s*.72,s);
    });
    coolant.position.y=-.98+frac*.14;
    knob.rotation.z=-2.2+frac*4.4;
    gg.set(1-frac);
  }};
},
stm:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* vibration isolation table and sample stage */
  g.add(box(T,M.dark,3.4,.24,2.2,-.5,-1.38,0));
  [[-1.9,.85],[-1.9,-.85],[.9,.85],[.9,-.85]].forEach(function(p){
    g.add(cyl(T,M.steel,.17,.2,.42,p[0],-1.18,p[1],20));
  });
  g.add(cyl(T,M.steel,1.05,1.15,.3,-.5,-1.05,0,36));
  /* atomic surface: ordered bumps on the sample disc */
  var atomM=new T.MeshStandardMaterial({color:0xf0a832,metalness:.55,roughness:.35});
  for(var ix=-3;ix<=3;ix++)for(var iz=-2;iz<=2;iz++){
    var ax=-.5+ix*.27+(iz%2?.13:0),az=iz*.27;
    if(Math.hypot(ax+.5,az)>.88)continue;
    g.add(sph(T,atomM,.115,ax,-.84,az));
  }
  /* scanner head on posts, piezo tube and sharp tip */
  [-1.75,.75].forEach(function(x){g.add(box(T,M.dark,.16,2.5,.16,x,-.15,-.85));});
  g.add(box(T,M.dark,2.9,.42,1.15,-.5,1.12,-.35));
  var head=new T.Group();head.position.set(-.5,.9,0);g.add(head);
  head.add(cyl(T,M.brass,.3,.3,.55,0,0,0,28));
  head.add(cyl(T,M.copper,.17,.17,.5,0,-.5,0,24));
  var tip=new T.Mesh(new T.ConeGeometry(.13,.85,24),M.steel);
  tip.rotation.x=Math.PI;tip.position.y=-1.12;tip.castShadow=true;head.add(tip);
  var glow=sph(T,new T.MeshBasicMaterial({color:0x9ff5e2,transparent:true,opacity:.8}),.09,-.5,-.72,0);
  g.add(glow);
  var tunnel=[];
  for(var j=0;j<7;j++){
    var dot=sph(T,new T.MeshBasicMaterial({color:0x63e6c8,transparent:true,opacity:.85}),.04,0,0,0);
    g.add(dot);tunnel.push(dot);
  }
  /* controller with current gauge */
  g.add(box(T,M.dark,1.55,1.45,.8,2.55,-.8,-.4));
  var gg=gauge(T,M,g,2.55,-.45,.03,.42);
  g.add(wire(T,M.dark,[[1.8,-1.3,-.3],[.9,-1.45,-.7],[.75,-.6,-.85]],.032));
  return {group:g,update:function(t,frac){
    var gap=.14+frac*.75;
    head.position.y=.28+gap+Math.sin(t*1.4)*.012;
    head.position.x=-.5+Math.sin(t*.55)*.34;
    var tipY=head.position.y-1.55;
    glow.position.set(head.position.x,tipY-.06,0);
    glow.material.opacity=.9-frac*.68;
    glow.scale.setScalar(1.25-frac*.6+Math.sin(t*9)*.1);
    tunnel.forEach(function(dot,j){
      var u=((t*(1.5-frac))+j/7)%1;
      dot.position.set(head.position.x,tipY-u*(tipY+.78),0);
      dot.material.opacity=(1-u)*(.95-frac*.75);
    });
    gg.set(1-frac);
  }};
},
dls:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* laser box, left, beam into the cuvette */
  g.add(box(T,M.dark,1.35,.8,.8,-2.75,-.72,0));
  g.add(box(T,M.dark,.5,.55,.5,-2.75,-1.25,0));
  var nozzle=cyl(T,M.steel,.11,.15,.3,-1.95,-.72,0,20);nozzle.rotation.z=Math.PI/2;g.add(nozzle);
  var beamMat=new T.MeshBasicMaterial({color:0x63e6c8,transparent:true,opacity:.75});
  var beam=cyl(T,beamMat,.028,.028,1.65,-1.05,-.72,0,10);beam.rotation.z=Math.PI/2;g.add(beam);
  /* glass cuvette with suspension particles */
  g.add(box(T,M.dark,1.15,.18,1.15,-.1,-1.42,0));
  var cuvette=box(T,M.glass,.92,1.55,.92,-.1,-.55,0);g.add(cuvette);
  var susp=box(T,new T.MeshStandardMaterial({color:0x1f9d8a,transparent:true,opacity:.4,roughness:.2}),
    .8,1.3,.8,-.1,-.62,0);g.add(susp);
  var parts=[];
  for(var i=0;i<26;i++){
    var p=sph(T,new T.MeshBasicMaterial({color:0xd9fff4,transparent:true,opacity:.85}),.035,0,0,0);
    p.userData={x:-.1+(((i*53)%70)-35)/100,y:-.62+(((i*71)%110)-55)/100,
      z:(((i*37)%70)-35)/100,ph:i*1.37};
    g.add(p);parts.push(p);
  }
  /* detector arm sweeping around the cuvette */
  g.add(cyl(T,M.dark,.55,.65,.22,-.1,-1.42,0,32));
  var arm=new T.Group();arm.position.set(-.1,-.72,0);g.add(arm);
  arm.add(box(T,M.steel,2.15,.09,.16,1.05,-.62,0));
  var det=cyl(T,M.dark,.24,.3,.85,2.15,0,0,24);det.rotation.z=Math.PI/2;arm.add(det);
  var detEye=cyl(T,M.teal,.17,.17,.08,1.7,0,0,24);detEye.rotation.z=Math.PI/2;arm.add(detEye);
  arm.add(box(T,M.dark,.14,.62,.14,2.15,-.38,0));
  var scat=[];
  for(var j=0;j<8;j++){
    var s=sph(T,new T.MeshBasicMaterial({color:0x9ff5e2,transparent:true,opacity:.8}),.045,0,0,0);
    g.add(s);scat.push(s);
  }
  /* correlator box */
  g.add(box(T,M.dark,1.45,1.15,.75,2.75,-.95,-1.05));
  var gg=gauge(T,M,g,2.75,-.68,-.65,.38);
  return {group:g,update:function(t,frac){
    var ang=(-.95+frac*1.9);
    arm.rotation.y=-ang;
    var dx=-.1+Math.cos(ang)*1.72,dz=Math.sin(ang)*1.72;
    scat.forEach(function(s,j){
      var u=((t*.9)+j/8)%1;
      s.position.set(-.1+(dx+.1)*u,-.72+Math.sin(j*2.3)*.05,dz*u);
      s.material.opacity=.85*(1-u);
    });
    parts.forEach(function(p){
      var d=p.userData;
      p.position.set(d.x+Math.sin(t*2.6+d.ph)*.05,
        d.y+Math.cos(t*3.1+d.ph*1.7)*.05,
        d.z+Math.sin(t*2.2+d.ph*2.3)*.05);
    });
    beamMat.opacity=.55+Math.sin(t*11)*.16;
    gg.set(.3+frac*.6);
  }};
},
rigidity:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* Helmholtz pair: two copper coils facing each other */
  [-1.05,1.05].forEach(function(z){
    var coil=new T.Mesh(new T.TorusGeometry(1.42,.17,14,64),M.copper);
    coil.position.set(-.35,-.15,z);coil.castShadow=true;g.add(coil);
    var coil2=new T.Mesh(new T.TorusGeometry(1.42,.09,12,64),M.brass);
    coil2.position.set(-.35,-.15,z+(z<0?-.24:.24));g.add(coil2);
    g.add(box(T,M.dark,.18,1.15,.18,-1.55,-1.0,z));
    g.add(box(T,M.dark,.18,1.15,.18,.85,-1.0,z));
  });
  /* glass bulb with electron gun and glowing circular path */
  var bulb=sph(T,M.glass,1.18,-.35,-.15,0);g.add(bulb);
  g.add(cyl(T,M.dark,.3,.42,.55,-.35,-1.42,0,24));
  var gun=box(T,M.dark,.55,.34,.34,-1.05,-.15,0);g.add(gun);
  var filament=sph(T,new T.MeshBasicMaterial({color:0xffd23e}),.09,-.72,-.15,0);g.add(filament);
  var pathMat=new T.MeshBasicMaterial({color:0x63e6c8,transparent:true,opacity:.9});
  var path=new T.Mesh(new T.TorusGeometry(.78,.032,10,72),pathMat);
  path.position.set(-.35,-.15,0);g.add(path);
  var electrons=[];
  for(var i=0;i<9;i++){
    var e=sph(T,new T.MeshBasicMaterial({color:0xd9fff4,transparent:true,opacity:.95}),.055,0,0,0);
    g.add(e);electrons.push(e);
  }
  /* scale ruler behind the bulb */
  g.add(box(T,M.white,2.7,.3,.05,-.35,-1.28,-1.32));
  for(var k=0;k<13;k++)g.add(box(T,M.dark,.035,.2,.06,-1.55+k*.2,-1.28,-1.28));
  /* power supply with field gauge */
  g.add(box(T,M.dark,1.5,1.35,.8,2.6,-.85,-.55));
  var gg=gauge(T,M,g,2.6,-.52,-.12,.4);
  g.add(wire(T,M.copper,[[1.9,-1.35,-.4],[.9,-1.48,-.9],[.85,-1.1,-1.05]],.032));
  g.add(wire(T,M.dark,[[1.9,-1.1,-.65],[.4,-1.45,-1.2],[-.35,-1.25,-.4]],.032));
  return {group:g,update:function(t,frac){
    var r=1.02-frac*.58; /* stronger shown field, tighter circle */
    path.scale.set(r/.78,r/.78,1);
    path.position.x=-.72+r;
    electrons.forEach(function(e,i){
      var a=t*2.4+i*(Math.PI*2/9);
      e.position.set(path.position.x+Math.cos(a)*r,-.15+Math.sin(a)*r,0);
    });
    filament.scale.setScalar(1+Math.sin(t*13)*.16);
    gg.set(frac);
  }};
},
bell:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* entangled pair source at the centre */
  g.add(box(T,M.dark,.95,.8,.8,0,-.95,0));
  g.add(cyl(T,M.dark,.34,.44,.3,0,-1.38,0,24));
  var crystal=new T.Mesh(new T.OctahedronGeometry(.34),
    new T.MeshStandardMaterial({color:0x9ff5e2,metalness:.2,roughness:.15,transparent:true,opacity:.92}));
  crystal.position.set(0,-.32,0);crystal.castShadow=true;g.add(crystal);
  var pump=cyl(T,new T.MeshBasicMaterial({color:0xb78cff,transparent:true,opacity:.65}),
    .03,.03,1.0,0,.35,0,10);g.add(pump);
  g.add(box(T,M.dark,.62,.5,.55,0,1.05,0));
  /* two analyser stations: polariser disc plus detector */
  var stations=[];
  [-1,1].forEach(function(side){
    g.add(box(T,M.steel,2.6,.12,.4,side*1.85,-1.32,0));
    var pol=new T.Group();pol.position.set(side*1.55,-.32,0);g.add(pol);
    var ring=new T.Mesh(new T.TorusGeometry(.52,.07,12,48),M.brass);
    ring.rotation.y=Math.PI/2;pol.add(ring);
    var disc=cyl(T,new T.MeshStandardMaterial({color:0x7fd8e8,transparent:true,opacity:.42,roughness:.15}),
      .48,.48,.05,0,0,0,36);
    disc.rotation.z=Math.PI/2;pol.add(disc);
    var axis=box(T,M.white,.06,.92,.05,0,0,0);pol.add(axis);
    g.add(box(T,M.dark,.14,.75,.14,side*1.55,-1.05,0));
    var det=box(T,M.dark,.75,.85,.75,side*2.85,-.55,0);g.add(det);
    var eye=cyl(T,M.teal,.2,.2,.1,side*2.44,-.32,0,24);eye.rotation.z=Math.PI/2;g.add(eye);
    g.add(box(T,M.dark,.5,.5,.5,side*2.85,-1.22,0));
    stations.push(pol);
  });
  var photons=[];
  for(var i=0;i<8;i++){
    var ph=sph(T,new T.MeshBasicMaterial({color:0xffd23e,transparent:true,opacity:.95}),.06,0,0,0);
    g.add(ph);photons.push(ph);
  }
  /* coincidence counter with lamp and gauge */
  g.add(box(T,M.dark,1.6,.95,.7,0,-1.05,1.05));
  var lamp=sph(T,new T.MeshBasicMaterial({color:0x2fd4a7,transparent:true,opacity:.9}),.13,-.45,-.72,1.42);
  g.add(lamp);
  var gg=gauge(T,M,g,.42,-.98,1.42,.3);
  g.add(wire(T,M.dark,[[-2.85,-1.35,.3],[-1.2,-1.5,.85],[-.6,-1.35,1.0]],.03));
  g.add(wire(T,M.dark,[[2.85,-1.35,.3],[1.2,-1.5,.85],[.6,-1.35,1.0]],.03));
  return {group:g,update:function(t,frac){
    crystal.rotation.y=t*.9;
    stations[0].rotation.x=frac*Math.PI*.9;
    stations[1].rotation.x=Math.PI/8+frac*Math.PI*.9;
    photons.forEach(function(ph,i){
      var side=i%2?1:-1;
      var u=((t*.55)+Math.floor(i/2)/4)%1;
      ph.position.set(side*(.25+u*2.15),-.32,0);
      ph.material.opacity=.95*(1-u*.55);
    });
    var flash=Math.pow(Math.max(0,Math.sin(t*3.45)),8);
    lamp.material.opacity=.3+.7*flash;
    lamp.scale.setScalar(1+flash*.45);
    gg.set(.35+frac*.5);
  }};
},
microwave:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* transmitter with horn, left */
  g.add(box(T,M.dark,1.15,.95,.85,-2.85,-.85,0));
  g.add(box(T,M.dark,.16,.6,.16,-2.85,-1.25,0));
  var horn=new T.Mesh(new T.ConeGeometry(.55,.95,4),M.copper);
  horn.rotation.z=Math.PI/2;horn.rotation.y=Math.PI/4;
  horn.position.set(-1.85,-.45,0);horn.castShadow=true;g.add(horn);
  /* double slit barrier plate, centre: boxes leave two gaps */
  var bx=-.35;
  g.add(box(T,M.steel,.14,2.5,.62,bx,-.25,-1.24));
  g.add(box(T,M.steel,.14,2.5,.62,bx,-.25,1.24));
  g.add(box(T,M.steel,.14,2.5,.5,bx,-.25,0));
  g.add(box(T,M.steel,.14,.55,3.1,bx,1.12,0));
  g.add(box(T,M.steel,.14,.4,3.1,bx,-1.32,0));
  g.add(box(T,M.dark,.5,.18,1.4,bx,-1.42,-1.1));
  g.add(box(T,M.dark,.5,.18,1.4,bx,-1.42,1.1));
  /* expanding wave arcs from each slit */
  var arcs=[];
  [-.68,.68].forEach(function(z){
    for(var i=0;i<4;i++){
      var arc=new T.Mesh(new T.TorusGeometry(.5,.02,8,48,Math.PI*.85),
        new T.MeshBasicMaterial({color:0x63e6c8,transparent:true,opacity:.6}));
      arc.position.set(bx,-.45,z);
      arc.rotation.y=Math.PI/2;arc.rotation.z=-Math.PI*.42;
      g.add(arc);arcs.push({mesh:arc,ph:i/4,z:z});
    }
  });
  /* receiver horn sliding on its track, right */
  g.add(box(T,M.steel,.45,.14,3.3,2.35,-1.32,0));
  for(var k=0;k<13;k++)g.add(box(T,M.dark,.48,.05,.04,2.35,-1.23,-1.5+k*.25));
  var recv=new T.Group();recv.position.set(2.35,-.45,0);g.add(recv);
  var rhorn=new T.Mesh(new T.ConeGeometry(.5,.9,4),M.brass);
  rhorn.rotation.z=-Math.PI/2;rhorn.rotation.y=Math.PI/4;rhorn.castShadow=true;recv.add(rhorn);
  recv.add(box(T,M.dark,.14,.85,.14,.45,-.55,0));
  recv.add(box(T,M.dark,.75,.7,.65,.85,-.35,0));
  var gg=gauge(T,M,recv,.85,-.18,.36,.3);
  return {group:g,update:function(t,frac){
    var z=-1.35+frac*2.7;
    recv.position.z=z;
    /* needle follows the same fringe pattern the bench shows */
    var fringe=Math.pow(Math.cos(z*2.35),2);
    gg.set(.08+fringe*.85);
    arcs.forEach(function(a){
      var u=((t*.5)+a.ph)%1;
      var r=.35+u*2.3;
      a.mesh.scale.set(r/.5,r/.5,1);
      a.mesh.material.opacity=.55*(1-u);
    });
  }};
},
candle:function(T,M){
  var g=new T.Group();base(T,M,g);
  /* bench ruler */
  g.add(box(T,M.white,6.2,.07,.55,.15,-1.47,.85));
  for(var i=0;i<16;i++)g.add(box(T,M.dark,.04,.05,i%5?.3:.48,-2.75+i*.39,-1.42,.85));
  /* candle on its holder, left */
  g.add(cyl(T,M.brass,.62,.72,.14,-2.35,-1.42,0,32));
  g.add(cyl(T,M.dark,.16,.22,.35,-2.35,-1.2,0,20));
  var wax=cyl(T,new T.MeshStandardMaterial({color:0xf6ead2,roughness:.6}),.34,.38,1.55,-2.35,-.28,0,28);
  g.add(wax);
  g.add(cyl(T,M.white,.36,.34,.12,-2.35,.53,0,28));
  g.add(cyl(T,M.dark,.025,.025,.22,-2.35,.66,0,8));
  var flameMat=new T.MeshBasicMaterial({color:0xffb03a,transparent:true,opacity:.92});
  var flame=sph(T,flameMat,.21,-2.35,.98,0);flame.scale.set(.78,1.75,.78);g.add(flame);
  var core=sph(T,new T.MeshBasicMaterial({color:0xffe9a8,transparent:true,opacity:.95}),.11,-2.35,.88,0);
  core.scale.set(.75,1.6,.75);g.add(core);
  var halo=sph(T,new T.MeshBasicMaterial({color:0xffcf7a,transparent:true,opacity:.16}),.55,-2.35,.95,0);
  g.add(halo);
  /* blackened absorber disc on a stand, slides with distance */
  var abs=new T.Group();abs.position.set(.6,-.15,0);g.add(abs);
  var disc=cyl(T,new T.MeshStandardMaterial({color:0x171d20,metalness:.35,roughness:.55}),
    .72,.72,.1,0,.55,0,36);
  disc.rotation.z=Math.PI/2;abs.add(disc);
  var rim=new T.Mesh(new T.TorusGeometry(.72,.045,10,48),M.copper);
  rim.rotation.y=Math.PI/2;rim.position.y=.55;abs.add(rim);
  abs.add(box(T,M.dark,.14,1.15,.14,.25,-.55,0));
  abs.add(box(T,M.dark,.85,.15,.85,.25,-1.28,0));
  /* thermometer behind the absorber, column rises as it warms */
  var thermo=new T.Group();thermo.position.set(.55,.55,-.55);abs.add(thermo);
  thermo.add(cyl(T,M.glass,.09,.09,1.5,0,0,0,16));
  var column=cyl(T,M.red,.05,.05,1,0,-.25,0,12);thermo.add(column);
  thermo.add(sph(T,M.red,.13,0,-.8,0));
  /* radiant heat dots travelling flame to absorber */
  var rays=[];
  for(var j=0;j<9;j++){
    var ray=sph(T,new T.MeshBasicMaterial({color:0xffcf7a,transparent:true,opacity:.85}),.045,0,0,0);
    g.add(ray);rays.push(ray);
  }
  /* stopwatch on the bench */
  g.add(cyl(T,M.steel,.34,.34,.1,2.85,-1.42,.75,28));
  g.add(box(T,M.dark,.05,.3,.04,2.85,-1.35,.75));
  return {group:g,update:function(t,frac){
    var flick=1+Math.sin(t*11)*.07+Math.sin(t*23+1.3)*.05;
    flame.scale.set(.78*flick,1.75*(2-flick)*.96,.78*flick);
    flame.position.x=-2.35+Math.sin(t*7.3)*.035;
    core.position.x=flame.position.x;
    halo.material.opacity=.13+Math.sin(t*9)*.035;
    var ax=-.55+frac*3.1;
    abs.position.x=ax;
    var warm=1-frac*.72;
    column.scale.y=.35+warm*.75+Math.sin(t*.8)*.02;
    column.position.y=-.75+column.scale.y*.5;
    rays.forEach(function(ray,j){
      var u=((t*.75)+j/9)%1;
      ray.position.set(-2.1+(ax+2.1)*u,.95-u*.55+Math.sin(j*2.9)*.16*(1-u),
        Math.cos(j*2.1)*.2*(1-u));
      ray.material.opacity=.85*(1-u)*(.35+.65*warm);
    });
  }};
}

};
BUILDERS.mech2=BUILDERS.mech;

function kindForBook(scr,d){
  var kind="";
  try{if(window.__ORB_BOOK_BENCH&&window.__ORB_BOOK_BENCH.kindOf)kind=window.__ORB_BOOK_BENCH.kindOf(scr,d)||"";}catch(e){}
  if(/pendulum/.test(kind))return "pendulum";
  if(/string|standing|sound/.test(kind))return "string";
  if(/projectile/.test(kind))return "projectile";
  if(/freefall/.test(kind))return "freefall";
  if(/rotation|flywheel|angular|torque/.test(kind))return "rotation";
  if(/buoyancy|density|manometer|pressure|venturi|tank|quality|humidity|saturation/.test(kind))return "liquid";
  if(/coil|induction|transformer/.test(kind))return "coil";
  if(/servo|robot|linefollow|ultrasonic|board|blink|led|button|pwm|pot|ldr|serial|baud|i2c|eeprom|battery|interrupt|rssi|freearduino/.test(kind))return "arduino";
  if(/photoelectric|bohr|rutherford|muon|decay|emwave/.test(kind))return "modern";
  if(/snell|tir|prism|fiber|lens|rays|compound|aberration|coherence|thinfilm|michelson|rings|singleslit|doubleslit|grating|airy|malus|brewster|birefringence|polarimeter|laser|spectrometer|spectrum|poynting|radpressure|photonflux|absorption|fourier|hologram|nonlinear|spatialcoh|freeoptics/.test(kind))return "optics";
  if(/heater|conduction|convection|radiation|piston|enthalpy|phase|joule|isothermal|adiabatic|pv|expansion|engine|carnot|entropy|cycles|fridge|cop|heatpump|insulation|massbalance|nozzle|exergy|combustion|mach|boyle|gaslaw|freethermo/.test(kind))return "thermo";
  if(/ohm|powerres|seriespar|kirchhoff|divider|luxsensor|bridge|loading|rc|inductor|diode|rectifier|transswitch|amplifier|zener|loadline|fuse|mosfet|dac|opamp|filter|wien|timer555|scr|freecircuit/.test(kind))return "circuit";
  var scene=(d&&d.scene)||"mech";
  if(scene==="circuit")return "circuit";
  if(scene==="arduino")return "arduino";
  if(scene==="optics")return "optics";
  if(scene==="thermo")return "thermo";
  if(scene==="wave")return "wave";
  if(scene==="modern")return "modern";
  return "mech";
}

/* ---------- one live 3D stage, re-parented across renders ---------- */
var stage=null; /* {wrap,hud,toggle,renderer,scene,camera,built,kind,raf,theta,phi,dist,mode} */
var mode3d=true; /* session choice only, never persisted */
var failChipShown=false;

function makeStage(){
  ensureStyle();
  var wrap=document.createElement("div");wrap.className="orb3d-wrap";
  wrap.setAttribute("role","img");
  wrap.setAttribute("aria-label",L("جهاز ثلاثي الأبعاد، اسحب للتدوير","3D apparatus, drag to orbit"));
  var hud=document.createElement("div");hud.className="orb3d-hud";wrap.appendChild(hud);
  var toggle=document.createElement("button");toggle.type="button";toggle.className="orb3d-toggle";
  toggle.textContent=L("عرض ثنائي الأبعاد","2D view");
  toggle.setAttribute("aria-label",L("التبديل بين الجهاز ثلاثي الأبعاد والمشهد ثنائي الأبعاد","Switch between the 3D apparatus and the 2D scene"));
  wrap.appendChild(toggle);
  stage={wrap:wrap,hud:hud,toggle:toggle,renderer:null,scene:null,camera:null,built:null,
    kind:null,raf:0,theta:.55,phi:1.08,dist:8.4,frac:.4,yFrac:null,setting:null,
    aux:null,sig:"",host:null,lastW:0,lastH:0,glFailed:false,t0:performance.now()};
  toggle.addEventListener("click",function(ev){
    ev.stopPropagation();
    mode3d=!mode3d;
    toggle.textContent=mode3d?L("عرض ثنائي الأبعاد","2D view"):L("جهاز ثلاثي الأبعاد","3D apparatus");
    scan();
  });
  var pointers={},lastPinch=0;
  wrap.addEventListener("pointerdown",function(ev){
    if(ev.target===toggle)return;
    pointers[ev.pointerId]={x:ev.clientX,y:ev.clientY};
    wrap.setPointerCapture&&wrap.setPointerCapture(ev.pointerId);
    ev.stopPropagation();
  });
  wrap.addEventListener("pointermove",function(ev){
    var p=pointers[ev.pointerId];if(!p)return;
    var ids=Object.keys(pointers);
    if(ids.length===2){
      var a=pointers[ids[0]],b=pointers[ids[1]];
      var d=Math.hypot(a.x-b.x,a.y-b.y);
      if(lastPinch)stage.dist=clamp(stage.dist*lastPinch/Math.max(d,1),6.5,15);
      lastPinch=d;
    }else{
      stage.theta-=(ev.clientX-p.x)*.008;
      stage.phi=clamp(stage.phi-(ev.clientY-p.y)*.006,.55,1.45);
    }
    p.x=ev.clientX;p.y=ev.clientY;
    if(reduced)kick();
    ev.stopPropagation();
  });
  function up(ev){delete pointers[ev.pointerId];lastPinch=0;}
  wrap.addEventListener("pointerup",up);
  wrap.addEventListener("pointercancel",up);
  wrap.addEventListener("wheel",function(ev){
    stage.dist=clamp(stage.dist+(ev.deltaY>0?.7:-.7),6.5,15);
    if(reduced)kick();
    ev.preventDefault();ev.stopPropagation();
  },{passive:false});
  return stage;
}

function disposeScene(){
  if(!stage.scene)return;
  stage.scene.traverse(function(o){
    if(o.geometry)o.geometry.dispose();
    if(o.material){
      (Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){
        if(m.map)m.map.dispose();m.dispose();
      });
    }
  });
  stage.scene=null;stage.camera=null;stage.built=null;stage.kind=null;
}
function buildScene(kind){
  var T=window.THREE;
  disposeScene();
  if(!stage.renderer){
    stage.renderer=new T.WebGLRenderer({antialias:true,alpha:false});
    stage.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    stage.renderer.shadowMap.enabled=true;
    stage.renderer.shadowMap.type=T.PCFSoftShadowMap;
    stage.wrap.insertBefore(stage.renderer.domElement,stage.wrap.firstChild);
  }
  var scene=new T.Scene();
  scene.background=new T.Color(0x102e38);
  scene.fog=new T.Fog(0x102e38,14,26);
  var cam=new T.PerspectiveCamera(42,1.6,.1,60);
  scene.add(new T.HemisphereLight(0xdff6ff,0x1c343c,.95));
  var key=new T.DirectionalLight(0xffffff,1.65);
  key.position.set(5,8,6);key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);
  scene.add(key);
  var rim=new T.DirectionalLight(0x63e6c8,.55);rim.position.set(-6,3,-4);scene.add(rim);
  var built=(BUILDERS[kind]||BUILDERS.mech)(T,mats(T));
  scene.add(built.group);
  stage.scene=scene;stage.camera=cam;stage.built=built;stage.kind=kind;
}

function frame(){
  stage.raf=0;
  if(!stage.wrap.isConnected||!mode3d)return;
  var w=stage.wrap.clientWidth,h=stage.wrap.clientHeight;
  if(w>10&&h>10&&stage.renderer&&stage.camera){
    if(w!==stage.lastW||h!==stage.lastH){
      stage.lastW=w;stage.lastH=h;
      stage.renderer.setSize(w,h,false);
      stage.camera.aspect=w/h;stage.camera.updateProjectionMatrix();
    }
    var t=reduced?1.25:(performance.now()-stage.t0)/1000;
    if(stage.built)stage.built.update(t,stage.frac,stage.yFrac,stage.setting,stage.aux);
    var sp=Math.sin(stage.phi),cp=Math.cos(stage.phi);
    stage.camera.position.set(
      stage.dist*sp*Math.sin(stage.theta),
      stage.dist*cp+.4,
      stage.dist*sp*Math.cos(stage.theta));
    stage.camera.lookAt(0,-.25,0);
    stage.renderer.render(stage.scene,stage.camera);
  }
  if(!reduced)stage.raf=requestAnimationFrame(frame);
}
function kick(){if(stage&&!stage.raf)stage.raf=requestAnimationFrame(frame);}

function setHud(chips){
  var html=chips.filter(Boolean).map(function(c){
    return "<span>"+String(c).replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</span>";
  }).join("");
  if(stage.hud.innerHTML!==html)stage.hud.innerHTML=html;
}

function mount(host,kind,frac,yFrac,setting,chips,aux){
  if(!stage)makeStage();
  if(stage.host&&stage.host!==host)restoreHost(stage.host);
  stage.host=host;
  var tglTxt=mode3d?L("عرض ثنائي الأبعاد","2D view"):L("جهاز ثلاثي الأبعاد","3D apparatus");
  if(stage.toggle.textContent!==tglTxt)stage.toggle.textContent=tglTxt;
  host.classList.add("orb3d-host");
  var svg=host.querySelector(":scope > svg");
  if(!mode3d){
    if(svg&&svg.style.visibility)svg.style.visibility="";
    if(stage.wrap.parentNode===host)host.removeChild(stage.wrap);
    /* keep the toggle reachable in 2D too */
    if(stage.toggle.parentNode!==host)host.appendChild(stage.toggle);
    if(stage.toggle.style.position!=="absolute")stage.toggle.style.position="absolute";
    return;
  }
  if(stage.toggle.parentNode!==stage.wrap)stage.wrap.appendChild(stage.toggle);
  if(stage.wrap.parentNode!==host)host.appendChild(stage.wrap);
  stage.frac=frac;stage.yFrac=yFrac;stage.setting=setting;stage.aux=aux||null;
  setHud(chips);
  if(!window.THREE){
    /* Non-home audit repair (2026-12-16): in the 2D fallback the
       HUD chips sat over the bench scale panels and hid their
       labels. The setting is already written on the 2D scene
       itself, so the chips hide until the 3D stage is live. */
    stage.hud.style.display="none";
    stage.toggle.style.top="auto";stage.toggle.style.bottom="10px";
    if(svg&&svg.style.visibility)svg.style.visibility="";
    if(stage.wrap.style.background!=="transparent")stage.wrap.style.background="transparent";
    if(stage.wrap.style.pointerEvents!=="none")stage.wrap.style.pointerEvents="none";
    if(stage.toggle.style.pointerEvents!=="auto")stage.toggle.style.pointerEvents="auto";
    if(threeFailed&&!failChipShown){
      failChipShown=true;
      var err=document.createElement("div");err.className="orb3d-err";
      err.innerHTML=L("المحرك ثلاثي الأبعاد ما اتحملش، والبنش ثنائي الأبعاد شغال زي ما هو.",
                      "The 3D engine did not load; the 2D bench keeps working as it is.");
      var rb=document.createElement("button");rb.type="button";
      rb.textContent=L("حاول تاني","Retry");
      rb.addEventListener("click",function(){
        threeFailed=false;failChipShown=false;err.remove();loadThree().then(scan);
      });
      err.appendChild(rb);stage.wrap.appendChild(err);
    }
    if(!stage.threeWait){stage.threeWait=true;
      loadThree().then(function(ok){stage.threeWait=false;
        if(ok){if(stage.wrap.style.background)stage.wrap.style.background="";
          if(stage.wrap.style.pointerEvents)stage.wrap.style.pointerEvents="";scan();}});}
    return;
  }
  if(stage.wrap.style.background)stage.wrap.style.background="";
  if(stage.wrap.style.pointerEvents)stage.wrap.style.pointerEvents="";
  if(stage.kind!==kind||!stage.scene){
    try{buildScene(kind);stage.glFailed=false;}
    catch(e){
      stage.glFailed=true;disposeScene();
      stage.hud.style.display="none"; /* 2D fallback: chips off the scale, as above */
      stage.toggle.style.top="auto";stage.toggle.style.bottom="10px";
      if(svg&&svg.style.visibility)svg.style.visibility="";
      stage.wrap.style.background="transparent";
      stage.wrap.style.pointerEvents="none";
      stage.toggle.style.pointerEvents="auto";
      if(window.console)console.error("orb3d webgl",e);
      return;
    }
  }
  if(svg&&svg.style.visibility!=="hidden")svg.style.visibility="hidden";
  if(stage.hud.style.display)stage.hud.style.display="";
  if(stage.toggle.style.bottom){stage.toggle.style.bottom="";stage.toggle.style.top="";}
  kick();
}

function restoreHost(host){
  if(!host)return;
  var svg=host.querySelector(":scope > svg");
  if(svg&&svg.style.visibility)svg.style.visibility="";
  if(stage&&stage.wrap.parentNode===host)host.removeChild(stage.wrap);
  if(stage&&stage.toggle.parentNode===host)host.removeChild(stage.toggle);
}

/* ---------- book bench state, read from the bench itself ---------- */
function bookState(){
  var overlay=document.getElementById("bookBenchOverlay");
  if(!overlay)return null;
  /* Entry miniature too: the apparatus the student first sees is
     the same 3D bench, filling its stage, not a letterboxed 2D
     drawing in an empty box (tour 2026-12-16). */
  var host=overlay.querySelector("#bbScene")||
    overlay.querySelector("#bbEntryScene");
  if(!host)return null;
  var key=window.__orbCurLesson||"";
  var parts=key.split(":"),scr=parts[0],unit=+parts[1],lesson=+parts[2];
  var d=null;
  try{
    var books=window.__ORB_BOOK_BENCH&&window.__ORB_BOOK_BENCH.books;
    if(books&&books[scr])d=books[scr].find(function(x){return x.u===unit&&x.l===lesson;});
  }catch(e){}
  if(!d)return {host:host,kind:"mech",frac:.4,yFrac:null,chips:[]};
  var idx=0;
  /* Mirror repair (2026-12-16): read the knob's own declared
     value first, and match the nearest declared setting instead
     of demanding exact float equality with the printed value,
     so a formatted or rounded print can never leave the 3D
     apparatus stuck on the first setting. */
  var rail=overlay.querySelector(".bb-rail[aria-valuenow]");
  var valEl=overlay.querySelector(".bb-ctl-val");
  var curVal=rail?parseFloat(rail.getAttribute("aria-valuenow"))
    :valEl?parseFloat(valEl.textContent):NaN;
  if(isFinite(curVal)&&d.set.length){
    var bestD=Infinity;
    d.set.forEach(function(v,i){
      var dd=Math.abs(v-curVal);
      if(dd<bestD){bestD=dd;idx=i;}
    });
  }else{
    var detents=overlay.querySelectorAll(".bb-knob-detent");
    detents.forEach(function(el,i){if(el.classList.contains("now"))idx=i;});
  }
  var frac=d.set.length>1?idx/(d.set.length-1):.4;
  var xVal=d.set[idx];
  return {host:host,kind:kindForBook(scr,d),frac:frac,yFrac:null,setting:xVal,
    chips:[(EN()?d.xEn:d.xAr)+": "+xVal+(d.xu?" "+d.xu:""),
      L("اسحب للتدوير","Drag to orbit")]};
}

/* ---------- core bench state: setting chip the bench shows ---------- */
function coreState(){
  var n=null;
  try{if(typeof curExp!=="undefined"&&curExp)n=+curExp.n;}catch(e){}
  if(!n||!CORE_PILOT[n])return null;
  if(document.getElementById("bookBenchOverlay"))return null;
  var scenes=document.querySelectorAll(".ww-scene");
  var host=null;
  scenes.forEach(function(s){
    if(s.id==="bbScene")return;
    if(s.closest&&s.closest("#bookBenchOverlay"))return;
    if(s.offsetParent!==null||s.getClientRects().length)host=s;
  });
  if(!host)return null;
  var shell=host.closest?host.closest(".ww-shell"):null;
  var setting=null,chipTxt=null,frac=.45,yFrac=null,aux=null;
  if(shell){
    var act=shell.querySelectorAll(".ww-ctlbar .on,.ww-ctlbar [aria-pressed='true'],.ww-chips-block .on");
    act.forEach(function(el){
      var txt=(el.textContent||"").trim();
      var m=txt.match(/-?\d+(?:\.\d+)?/);
      if(m&&txt.length<40){
        setting=parseFloat(m[0]);chipTxt=txt;
        var sibs=el.parentNode?Array.prototype.filter.call(el.parentNode.children,
          function(c){return c.tagName==="BUTTON";}):[];
        var ix=sibs.indexOf(el);
        if(ix>=0&&sibs.length>1)frac=ix/(sibs.length-1);
      }
    });
    /* Live readout mirror (tour repair, 2026-12-16): the HUD
       showed only "drag to orbit" and the apparatus animated
       from a generic fraction while the bench itself displayed
       its setting and reading in the readout chip. Read that
       displayed text, and only that text, so the 3D stage
       follows the bench: lamp brightness with declared lux,
       screen travel with D, cart travel with d, needle and
       loops with supply, amplitude with the wire percent. */
    var readEl=shell.querySelector("[id$='Readout']");
    var readTxt=readEl?(readEl.textContent||"").trim().replace(/\s+/g," "):"";
    var stateEl=shell.querySelector("[id$='State']");
    var stateTxt=stateEl?(stateEl.textContent||""):"";
    var mm;
    if((mm=readTxt.match(/(\d+(?:\.\d+)?)\s*%/)))yFrac=clamp(parseFloat(mm[1])/100,0,1);
    if((mm=readTxt.match(/E\s*=\s*(\d+)\s*lux/))){setting=+mm[1];frac=yFrac=clamp(setting/800,0,1);}
    else if((mm=readTxt.match(/d\s*=\s*(\d+)\s*cm/))){setting=+mm[1];frac=clamp((setting-10)/40,0,1);}
    else if((mm=stateTxt.match(/D\s*=\s*(\d+)\s*cm/))){setting=+mm[1];frac=clamp((setting-60)/60,0,1);}
    else if((mm=readTxt.match(/Supply\s*(\d+(?:\.\d+)?)\s*V/))){setting=parseFloat(mm[1]);frac=yFrac=clamp(setting/15,0,1);}
    else if((mm=readTxt.match(/Vs\s*=\s*(\d+(?:\.\d+)?)\s*V/))){setting=parseFloat(mm[1]);frac=yFrac=clamp(setting/3,0,1);}
    else if((mm=readTxt.match(/f\s*=\s*(\d+)\s*Hz/))){setting=+mm[1];frac=clamp((setting-256)/256,0,1);}
    else if((mm=readTxt.match(/N\s*=\s*(\d+)/))){setting=+mm[1];frac=yFrac=clamp(setting/600,0,1);}
    if(/OFF|مطفأ|مغلق/.test(readTxt)&&yFrac==null)yFrac=0;
    if(readTxt)chipTxt=readTxt.length>64?readTxt.slice(0,64):readTxt;
    /* Displayed-geometry mirrors (2026-12-16): three benches are
       adjusted by hand on the apparatus itself and deliberately
       print no numeric setting, because the student reads it off
       the scale and types it. The mirror therefore reads the
       same displayed geometry the student sees, the drawn string,
       bridge and voltmeter needle in the 2D scene, and moves the
       3D apparatus to match. No numeric length, bridge position
       or voltage is ever printed in a chip. */
    if(n===21){
      var str=host.querySelector("#pdString");
      if(str){
        var dx=parseFloat(str.getAttribute("x2"))-parseFloat(str.getAttribute("x1"));
        var dy=parseFloat(str.getAttribute("y2"))-parseFloat(str.getAttribute("y1"));
        var lenM=Math.hypot(dx,dy)/118; /* scene ruler: 118 units per metre */
        if(isFinite(lenM)&&lenM>=0.15&&lenM<=2.05){
          setting=lenM;frac=clamp((lenM-0.2)/1.8,0,1);
        }
      }
      aux={held:/ممسك|clamp grips/i.test(stateTxt)};
      chipTxt=null;
    }else if(n===63){
      var lines=host.querySelectorAll("line");
      for(var li=0;li<lines.length;li++){
        var lx1=parseFloat(lines[li].getAttribute("x1")),
            lx2=parseFloat(lines[li].getAttribute("x2")),
            ly1=parseFloat(lines[li].getAttribute("y1")),
            ly2=parseFloat(lines[li].getAttribute("y2"));
        /* the vibrating string runs from the fixed bridge at
           scene x=92 along y=196 to the movable bridge;
           the ruler under it is 5.6 units per centimetre */
        if(ly1===196&&ly2===196&&lx1===92&&lx2>92){
          var bridgeCm=(lx2-92)/5.6;
          if(bridgeCm>=10&&bridgeCm<=92){
            setting=bridgeCm;frac=clamp((bridgeCm-12)/78,0,1);
            aux={bridgeCm:bridgeCm};
          }
          break;
        }
      }
      var loadM=readTxt.match(/m\s*=\s*(\d+)\s*kg/);
      if(loadM){aux=aux||{};aux.load=+loadM[1];}
    }else if(n===34){
      var needles=host.querySelectorAll("line");
      for(var ni=0;ni<needles.length;ni++){
        if(needles[ni].getAttribute("stroke")!=="#c0392b")continue;
        var nx1=parseFloat(needles[ni].getAttribute("x1")),
            ny1=parseFloat(needles[ni].getAttribute("y1")),
            nx2=parseFloat(needles[ni].getAttribute("x2")),
            ny2=parseFloat(needles[ni].getAttribute("y2"));
        /* voltmeter face: needle sweeps -160 to -20 degrees
           over its printed 0 to 300 V scale */
        var ang=Math.atan2(ny2-ny1,nx2-nx1)*180/Math.PI;
        var voltFrac=clamp((ang+160)/140,0,1);
        setting=voltFrac*300;frac=yFrac=voltFrac;
        break;
      }
      aux={on:/GUN ON/.test(readTxt)};
    }
  }
  return {host:host,kind:CORE_PILOT[n],frac:frac,yFrac:yFrac,setting:setting,aux:aux,
    chips:[chipTxt,L("للمس والقراءة اضغط زر ثنائي الأبعاد، واسحب للتدوير","Drag to orbit; touch and reading: 2D")]};
}

var scanning=false,lastScan=0,scanTimer=0;
function scan(){
  if(scanning)return;
  var now=Date.now();
  if(now-lastScan<150){
    if(!scanTimer)scanTimer=setTimeout(function(){scanTimer=0;scan();},160);
    return;
  }
  lastScan=now;scanning=true;
  try{
    var bs=bookState(),cs=bs?null:coreState(),st=bs||cs;
    if(st){
      /* Skip a remount when nothing the mirror shows has changed:
         the observer below now also watches readout text and
         button classes, and this signature keeps that from
         turning into a remount loop. A new host element, a
         removed wrap or any changed setting still mounts. */
      var sig=[mode3d?1:0,st.kind,st.frac,st.yFrac,st.setting,
        (st.chips||[]).join("|"),JSON.stringify(st.aux||null)].join("~");
      /* Never settle before the 3D scene exists: the first mount
         often happens while three.js is still loading, and the
         scan after it arrives must mount again to build the
         apparatus (a settled skip there left a blank stage). */
      var settled=stage&&stage.host===st.host&&stage.sig===sig&&
        (mode3d?(stage.wrap.isConnected&&(stage.built||stage.glFailed))
               :stage.toggle.isConnected);
      if(!settled){
        mount(st.host,st.kind,st.frac,st.yFrac,st.setting,st.chips,st.aux);
        if(stage)stage.sig=sig;
      }
      return;
    }
    if(stage&&stage.host){restoreHost(stage.host);stage.host=null;stage.sig="";}
  }catch(e){if(window.console)console.error("orb3d",e);}
  finally{scanning=false;}
}

/* Mirror repair (2026-12-16): adjustments that only change the
   readout text or a button's pressed class used to wait for the
   700 ms interval, so the 3D apparatus lagged the bench. Watch
   those too; the signature above absorbs the noise. */
var observer=new MutationObserver(function(){scan();});
function init(){
  ensureStyle();
  observer.observe(document.body,{childList:true,subtree:true,
    characterData:true,attributes:true,attributeFilter:["class"]});
  setInterval(scan,700);
  scan();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();

window.__ORB_3D_BENCH={scan:scan,version:"2026-12-16-mirror-repair",
  corePilot:Object.keys(CORE_PILOT).map(Number),builders:Object.keys(BUILDERS),
  kindForBook:kindForBook,
  setMode:function(on){mode3d=!!on;scan();}};
})();
