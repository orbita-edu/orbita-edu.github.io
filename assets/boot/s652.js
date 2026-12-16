"use strict";
/* ============================================================
   THE VIRTUAL WORLD (2026-12-16, Mohamed): one complete,
   integrated world entered on its own, never opened inside a
   book page. Five domain workspaces share one grammar:
   component library by category, drag components onto the
   bench, set values by hand, connect or order them, read real
   instruments, get visible diagnostics, then run an experiment
   on your own build: typed readings, table, graph with fit,
   extracted constant. Circuits (Floyd) and Arduino keep their
   real engines in their own standalone workspace screens
   (s614 / s616); mechanics, optics and thermo benches live
   here with computed physics, not decoration.
   ============================================================ */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function num(v,d){if(!isFinite(v))return "-";var a=Math.abs(v);
  if(a!==0&&(a>=10000||a<0.001))return v.toExponential(2);
  return v.toFixed(d==null?(a>=100?1:a>=10?2:3):d);}

/* ---------- pure physics (tested headlessly) ---------- */
function fitLine(rows){
  var n=rows.length;if(n<2)return null;
  var sx=0,sy=0,sxx=0,sxy=0;
  rows.forEach(function(r){sx+=r.x;sy+=r.y;sxx+=r.x*r.x;sxy+=r.x*r.y;});
  var den=n*sxx-sx*sx;if(Math.abs(den)<1e-12)return null;
  var slope=(n*sxy-sx*sy)/den,intercept=(sy-slope*sx)/n;
  var ym=sy/n,ssT=0,ssR=0;
  rows.forEach(function(r){var p=slope*r.x+intercept;
    ssT+=(r.y-ym)*(r.y-ym);ssR+=(r.y-p)*(r.y-p);});
  return {slope:slope,intercept:intercept,r2:ssT>0?1-ssR/ssT:1,n:n};
}
function byType(comps,t){return comps.filter(function(c){return c.type===t;});}
function first(comps,t){return byType(comps,t)[0]||null;}

function mechSolve(comps){
  var g=9.81,diag=[];
  var glider=first(comps,"glider"),block=first(comps,"block"),
      hang=first(comps,"hangmass"),spring=first(comps,"spring"),
      motor=first(comps,"motor"),pulley=first(comps,"pulley"),
      gate=first(comps,"photogate"),force=first(comps,"forcesensor"),
      encoder=first(comps,"encoder"),fly=first(comps,"flywheel");
  var load=glider||block||fly;
  var loadMass=load?load.v:0;
  var drive=0,driveKind="";
  if(hang){drive=hang.v*g;driveKind="hang";}
  else if(spring){drive=spring.v*0.20;driveKind="spring";}
  else if(motor){drive=motor.v;driveKind="motor";}
  var friction=block?0.25*block.v*g:(glider?0.01*glider.v*g:0);
  var totalMass=loadMass+(hang?hang.v:0);
  var a=totalMass>0?Math.max(0,(drive-friction))/totalMass:0;
  var dist=0.80;
  var v=a>0?Math.sqrt(2*a*dist):0,t=a>0?Math.sqrt(2*dist/a):0;
  if(!load)diag.push(["err",L("لا يوجد حمل متحرك: ركّب عربة مسار هواء أو كتلة احتكاك أو عجلة طيارة.","No moving load: mount an air-track glider, a friction block or a flywheel.")]);
  if(!drive)diag.push(["err",L("لا يوجد دفع: ركّب كتلة معلقة أو زنبرك دفع أو محرك دفع.","No drive: mount a hanging mass, a drive spring or a drive motor.")]);
  if(hang&&!pulley)diag.push(["err",L("الكتلة المعلقة من غير بكرة: الخيط هيحتك بحافة المسار والدفع مش هيبقى وزنها كامل. ركّب بكرة في نهاية المسار.","Hanging mass without a pulley: the string rubs the track edge and the drive is not its full weight. Mount a pulley at the track end.")]);
  if(!gate&&!force&&!encoder)diag.push(["warn",L("لا يوجد حساس: ركّب بوابات ضوئية أو حساس قوة أو مشفر دوران عشان تقيس بجد.","No sensor: mount photogates, a force sensor or a rotary encoder so you can really measure.")]);
  if(encoder&&!fly)diag.push(["err",L("المشفر محتاج محور دوران: هو بيقيس العجلة الطيارة، مش العربة المستقيمة.","The encoder needs a rotating shaft: it measures the flywheel, not a straight glider.")]);
  if(fly&&!encoder)diag.push(["warn",L("العجلة الطيارة من غير مشفر: دورانها مش هيتقاس. ركّب مشفر دوران.","Flywheel without an encoder: its rotation cannot be measured. Mount a rotary encoder.")]);
  if(load&&drive&&drive<=friction)diag.push(["err",L("الدفع لا يتغلب على الاحتكاك الساكن: الحمل مش هيتحرك. زوّد الدفع أو قلّل الحمل.","Drive does not beat static friction: the load will not move. Raise the drive or lighten the load.")]);
  var ready=!!(load&&drive&&a>0&&(gate||force||encoder)&&!(hang&&!pulley)&&!(encoder&&!fly));
  return {a:a,drive:drive,friction:friction,totalMass:totalMass,loadMass:loadMass,
    v:v,t:t,dist:dist,diag:diag,ready:ready,driveKind:driveKind,
    reads:[[L("قوة الدفع","Drive force"),drive,"N"],
           [L("قوة الاحتكاك","Friction force"),friction,"N"],
           [L("الكتلة المتحركة الكلية","Total moving mass"),totalMass,"kg"],
           [L("العجلة","Acceleration"),a,"m/s²"],
           [L("السرعة عند البوابة الثانية","Speed at second gate"),v,"m/s"],
           [L("زمن قطع 0.80 m","Time over 0.80 m"),t,"s"]]};
}

function opticsSolve(comps){
  var diag=[];
  var sorted=comps.slice().sort(function(p,q){return p.x-q.x;});
  var laser=first(comps,"laser"),white=first(comps,"whitesource"),
      lens=first(comps,"lens"),mirror=first(comps,"mirror"),
      pol=first(comps,"polarizer"),grat=first(comps,"grating"),
      slit=first(comps,"slit"),screen=first(comps,"screen"),
      det=first(comps,"detector"),prism=first(comps,"prism");
  var src=laser||white;
  var lambda=laser?laser.v:(white?white.v:550);
  var I0=laser?2.40:1.20;
  var I=I0,orders=[],theta1=null;
  if(pol)I=I0*Math.pow(Math.cos(pol.v*Math.PI/180),2);
  if(grat){
    var dmm=1e6/grat.v; /* grating spacing in nm */
    for(var m=-3;m<=3;m++){
      var s=m*lambda/dmm;
      if(Math.abs(s)<1)orders.push({m:m,theta:Math.asin(s)*180/Math.PI});
    }
    var o1=orders.filter(function(o){return o.m===1;})[0];
    theta1=o1?o1.theta:null;
    if(theta1===null)diag.push(["err",L("لا توجد رتبة أولى: الطول الموجي أكبر من ثابت المحزوز، فالمعادلة d sinθ = λ ملهاش حل. قلّل خطوط المحزوز أو الطول الموجي.","No first order exists: wavelength exceeds the grating spacing, so d sinθ = λ has no solution. Reduce grating lines or wavelength.")]);
  }
  if(!src)diag.push(["err",L("لا يوجد مصدر ضوء: ركّب ليزر أو مصدرًا أبيض في أول السكة.","No light source: mount a laser or a white source at the start of the rail.")]);
  if(src&&sorted[0]!==src)diag.push(["warn",L("المصدر مش أول عنصر على السكة: العناصر قبله مش هتستقبل شعاع. حرّكه لأقصى الشمال.","The source is not first on the rail: elements before it receive no beam. Move it to the far left.")]);
  if(mirror&&screen&&mirror.x<screen.x)diag.push(["err",L("المرآة قبل الشاشة: الشعاع بينعكس ويرجع، ومفيش نمط هيوصل الشاشة. شيل المرآة أو حرّكها بعد الشاشة.","Mirror before the screen: the beam reflects back and no pattern reaches the screen. Remove the mirror or move it past the screen.")]);
  if(det&&grat&&det.x<grat.x)diag.push(["err",L("الكاشف قبل المحزوز بيحجب الشعاع قبل الحيود. الكاشف مكانه بعد المحزوز.","Detector before the grating blocks the beam before diffraction. It belongs after the grating.")]);
  if(grat&&!screen&&!det)diag.push(["warn",L("محزوز من غير شاشة أو كاشف: الرتب موجودة بس مفيش حاجة تلقطها.","Grating with no screen or detector: orders exist but nothing catches them.")]);
  if(!pol&&!grat&&!lens&&!slit&&!prism)diag.push(["warn",L("السكة فاضية من العناصر البصرية: ركّب مستقطب أو عدسة أو محزوز أو شق أو منشور.","The rail has no optical element: mount a polarizer, lens, grating, slit or prism.")]);
  var ready=!!(src&&pol&&det&&det.x>pol.x);
  return {lambda:lambda,I0:I0,I:I,orders:orders,theta1:theta1,diag:diag,ready:ready,
    reads:[[L("الطول الموجي","Wavelength"),lambda,"nm"],
           [L("شدة المصدر I0","Source intensity I0"),I0,"mW"],
           [L("الشدة عند الكاشف","Intensity at detector"),I,"mW"],
           [L("زاوية الرتبة الأولى","First-order angle"),theta1===null?NaN:theta1,"°"],
           [L("عدد الرتب الظاهرة","Visible orders"),orders.length,""]]};
}

function thermoSolve(comps){
  var diag=[];
  var hot=first(comps,"hotres"),cold=first(comps,"coldres"),
      boiler=first(comps,"boiler"),turb=first(comps,"turbine"),
      piston=first(comps,"piston"),nozzle=first(comps,"nozzle"),
      cond=first(comps,"condenser"),pump=first(comps,"pump"),
      comp=first(comps,"compressor"),throttle=first(comps,"throttle");
  var Th=hot?hot.v:(boiler?boiler.v:0);
  var Tc=cold?cold.v:(cond?cond.v:0);
  var expander=turb||piston||nozzle;
  var factor=turb?0.85:(piston?0.78:(nozzle?0.90:0));
  var carnot=(Th>0&&Tc>0&&Th>Tc)?1-Tc/Th:0;
  var eta=factor*carnot;
  var Qh=100,W=eta*Qh,Qc=Qh-W;
  if(!hot&&!boiler)diag.push(["err",L("لا يوجد مصدر حرارة: ركّب خزانًا ساخنًا أو غلاية.","No heat source: mount a hot reservoir or a boiler.")]);
  if(!expander)diag.push(["err",L("لا يوجد جهاز تمدد: ركّب توربين أو مكبس أو فوهة عشان الشغل يخرج.","No expansion device: mount a turbine, piston or nozzle so work comes out.")]);
  if(!cold&&!cond)diag.push(["err",L("لا يوجد رفض حرارة: ركّب مكثفًا أو خزانًا باردًا عشان الدورة تقفل.","No heat rejection: mount a condenser or a cold reservoir so the cycle closes.")]);
  if(throttle&&!expander)diag.push(["err",L("صمام الخنق بيوقع الضغط من غير شغل خارج: مش جهاز تمدد لمحطة قدرة.","A throttling valve drops pressure with no work out: it is not an expansion device for a power plant.")]);
  if(comp&&!pump)diag.push(["warn",L("الضاغط جهاز شغل داخل: مكانه في دورة تبريد أو غاز، ومحطة البخار محتاجة مضخة.","A compressor is a work-input device: it belongs in a refrigeration or gas cycle; a steam plant needs a pump.")]);
  if(Th>0&&Tc>0&&Th<=Tc)diag.push(["err",L("الخزان الساخن أبرد من البارد أو مساوٍ له: الحرارة مش هتمشي في اتجاه الدورة. ارفع حرارة الساخن.","Hot reservoir is not hotter than the cold one: heat cannot drive the cycle. Raise the hot temperature.")]);
  if(expander&&!pump&&!comp)diag.push(["warn",L("الدورة ناقصها مضخة ترجع المائع للغلاية: من غيرها التشغيل لحظي ومش مستمر.","The cycle lacks a pump to return the fluid to the boiler: without it running is momentary, not continuous.")]);
  var ready=!!(Th>Tc&&Tc>0&&expander&&(cold||cond));
  return {Th:Th,Tc:Tc,carnot:carnot,eta:eta,Qh:Qh,W:W,Qc:Qc,factor:factor,
    diag:diag,ready:ready,
    reads:[[L("حرارة الخزان الساخن","Hot reservoir temperature"),Th,"K"],
           [L("حرارة الخزان البارد","Cold reservoir temperature"),Tc,"K"],
           [L("سقف كارنو","Carnot ceiling"),carnot,""],
           [L("كفاءة المحطة في النموذج","Plant efficiency in the model"),eta,""],
           [L("الحرارة الداخلة","Heat in"),Qh,"kW"],
           [L("الشغل الخارج","Work out"),W,"kW"],
           [L("الحرارة المرفوضة","Heat rejected"),Qc,"kW"]]};
}

var PURE={mechSolve:mechSolve,opticsSolve:opticsSolve,thermoSolve:thermoSolve,fitLine:fitLine};
if(typeof module!=="undefined"&&module.exports){module.exports=PURE;}
if(typeof document==="undefined")return;

/* ---------- styles ---------- */
function ensureStyle(){
  if(document.getElementById("vwStyle"))return;
  var st=document.createElement("style");st.id="vwStyle";
  st.textContent=[
  ".vw-wrap{max-width:1180px;margin:0 auto;padding:16px 12px 110px}",
  ".vw-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:6px}",
  ".vw-head h2{margin:0;font-size:1.45rem}",
  ".vw-sub{color:var(--muted);margin:0 0 14px;line-height:1.8;max-width:820px}",
  ".vw-domains{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}",
  ".vw-domain{text-align:start;background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:16px;cursor:pointer;color:var(--ink);font:inherit;box-shadow:var(--shadow)}",
  ".vw-domain b{font-size:1.08rem;display:block;margin-bottom:6px}",
  ".vw-domain span{color:var(--muted);line-height:1.7;font-size:.92rem;display:block}",
  ".vw-domain .vw-enter{color:var(--teal);font-weight:800;margin-top:10px}",
  ".vw-layout{display:grid;grid-template-columns:250px 1fr;gap:14px;align-items:start}",
  "@media(max-width:820px){.vw-layout{grid-template-columns:1fr}}",
  ".vw-pal{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px}",
  ".vw-pal h3{margin:4px 0 8px;font-size:.98rem}",
  ".vw-cat{color:var(--muted);font-size:.82rem;font-weight:800;margin:12px 0 6px}",
  ".vw-palgrid{display:grid;grid-template-columns:1fr 1fr;gap:7px}",
  ".vw-palgrid button{min-height:52px;border:1px solid var(--line);background:var(--chip);color:var(--ink);border-radius:12px;font:inherit;font-size:.86rem;cursor:pointer;padding:6px}",
  ".vw-palgrid button:active{transform:scale(.98)}",
  ".vw-stage{background:#0b1c20;border:1px solid rgba(47,212,167,.35);border-radius:18px;overflow:hidden}",
  ".vw-stage svg{display:block;width:100%;height:auto;touch-action:none}",
  ".vw-comp{cursor:grab}.vw-comp:active{cursor:grabbing}",
  ".vw-tools{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}",
  ".vw-tools button{min-height:48px;padding:8px 16px;border-radius:13px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}",
  ".vw-tools button.primary{background:var(--teal);border-color:var(--teal);color:#fff}",
  ".vw-panel{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:14px;margin-top:12px}",
  ".vw-panel h3{margin:0 0 10px}",
  ".vw-reads{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px}",
  ".vw-read{background:var(--chip);border-radius:13px;padding:10px}",
  ".vw-read span{color:var(--muted);font-size:.82rem;display:block}",
  ".vw-read b{font-size:1.12rem}",
  ".vw-diag{margin:10px 0 0;padding:0;list-style:none;line-height:1.8}",
  ".vw-diag li{padding:8px 12px;border-radius:12px;margin-top:7px;background:var(--amber-bg)}",
  ".vw-diag li.ok{background:rgba(47,212,167,.14)}",
  ".vw-sel{display:flex;gap:10px;align-items:center;flex-wrap:wrap}",
  ".vw-stepper{display:inline-flex;align-items:center;gap:6px}",
  ".vw-stepper button{width:48px;height:48px;border-radius:12px;border:1px solid var(--line);background:var(--chip);color:var(--ink);font-size:1.25rem;cursor:pointer}",
  ".vw-stepper input{width:110px;height:48px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;text-align:center}",
  ".vw-rec{display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin-top:10px}",
  ".vw-setrow{display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin-top:10px;background:var(--chip);border-radius:13px;padding:9px 11px}",
  ".vw-setrow .vw-stepper button{width:46px;height:46px}",
  ".vw-setrow .vw-stepper input{width:96px;height:46px}",
  ".vw-diagline{line-height:1.8;margin:8px 0 0}",
  ".vw-rec input{width:150px;height:52px;border-radius:13px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;text-align:center;font-size:1.05rem}",
  ".vw-table{width:100%;border-collapse:collapse;margin-top:10px}",
  /* Workshop repair (2026-12-16): reading rows were about 80px
     tall, driven by the delete button's default height, so three
     rows filled the mission panel. Compact rows, same tap area
     width, more readings visible together. */
  ".vw-table th,.vw-table td{border-bottom:1px solid var(--line);padding:5px 8px;text-align:center;line-height:1.35}",
  ".vw-table td button{min-height:38px;min-width:44px;padding:2px 10px;border-radius:10px;border:1px solid var(--line);background:var(--chip);color:var(--ink);font:inherit;cursor:pointer}",
  ".vw-graph{width:100%;height:auto;background:#0b1c20;border-radius:14px;margin-top:10px}",
  ".vw-gate{margin:18px 0;background:var(--surface);border:1.5px solid var(--teal);border-radius:20px;padding:20px;box-shadow:var(--shadow)}",
  ".vw-gate h3{margin:0 0 8px;font-size:1.25rem}.vw-gate p{color:var(--muted);line-height:1.85;margin:0 0 14px}",
  ".vw-gate .vw-gate-btns{display:flex;gap:10px;flex-wrap:wrap}",
  ".vw-gate button{min-height:56px;padding:10px 22px;border-radius:15px;font:inherit;font-weight:800;cursor:pointer}",
  ".vw-gate .go{background:var(--teal);border:1px solid var(--teal);color:#fff}",
  ".vw-gate .alt{background:transparent;border:1.5px solid var(--line);color:var(--ink)}",
  "@media(prefers-reduced-motion:reduce){.vw-palgrid button:active{transform:none}}"
  ].join("\n");
  document.head.appendChild(st);
}

/* ---------- domain definitions ---------- */
var DOMAINS={
 mech:{scr:"scr-vworld-mech",book:"scr-serway",
  t:L("منضدة الميكانيكا","Mechanics bench"),
  d:L("مسار هواء وعربات وكتل معلقة وزنبركات وحساسات: ركّب المنظومة، شغّلها، وقِس العجلة ضد القوة المؤثرة لاستخراج كتلة الحمل.",
      "Air track, gliders, hanging masses, springs and sensors: build the system, run it, and measure acceleration against the applied force to extract the load mass."),
  cats:[[L("الحمل المتحرك","Moving load"),["glider","block","flywheel"]],
        [L("الدفع","Drive"),["hangmass","spring","motor","pulley"]],
        [L("الحساسات","Sensors"),["photogate","forcesensor","encoder"]]],
  defs:{
   glider:{ar:"عربة مسار هواء",en:"Air-track glider",sym:"▬",v:0.50,unit:"kg",min:0.1,max:2,step:0.05,vlab:L("كتلة العربة","Glider mass")},
   block:{ar:"كتلة احتكاك",en:"Friction block",sym:"▦",v:0.80,unit:"kg",min:0.1,max:3,step:0.05,vlab:L("كتلة الكتلة","Block mass")},
   flywheel:{ar:"عجلة طيارة",en:"Flywheel",sym:"◎",v:1.20,unit:"kg",min:0.2,max:4,step:0.1,vlab:L("الكتلة المكافئة","Equivalent mass")},
   hangmass:{ar:"كتلة معلقة",en:"Hanging mass",sym:"⬇",v:0.20,unit:"kg",min:0.02,max:1,step:0.02,vlab:L("الكتلة المعلقة","Hanging mass")},
   spring:{ar:"زنبرك دفع",en:"Drive spring",sym:"∿∿",v:40,unit:"N/m",min:5,max:200,step:5,vlab:L("ثابت الزنبرك، استطالة 0.20 m","Spring constant, 0.20 m stretch")},
   motor:{ar:"محرك دفع",en:"Drive motor",sym:"M",v:2.0,unit:"N",min:0.2,max:10,step:0.2,vlab:L("قوة المحرك","Motor force")},
   pulley:{ar:"بكرة",en:"Pulley",sym:"◯",v:0,unit:"",min:0,max:0,step:1,vlab:""},
   photogate:{ar:"بوابات ضوئية",en:"Photogates",sym:"⌁⌁",v:0,unit:"",min:0,max:0,step:1,vlab:""},
   forcesensor:{ar:"حساس قوة",en:"Force sensor",sym:"F",v:0,unit:"",min:0,max:0,step:1,vlab:""},
   encoder:{ar:"مشفر دوران",en:"Rotary encoder",sym:"⟳",v:0,unit:"",min:0,max:0,step:1,vlab:""}},
  starter:[["glider",330,300],["pulley",800,300],["hangmass",800,430],["photogate",560,300]],
  solve:mechSolve,
  mission:function(s,comps){var driveComp=first(comps,"hangmass")||first(comps,"spring")||first(comps,"motor");
    return {ready:s.ready,kind:s.driveKind,target:driveComp,
    readLab:L("العجلة a (m/s²)","Acceleration a (m/s²)"),readVal:s.a,
    title:L("تجربة على بنائك: استخراج كتلة الحمل","Experiment on your build: extract the load mass"),
    how:L("غيّر قيمة مكوّن الدفع من صف الضبط تحت، اقرأ العجلة من الأداة، واكتبها بنفسك. ست قراءات على الأقل. الرسم يضع القوة المؤثرة على الحمل ضد العجلة، ومع الكتلة المعلقة القوة المؤثرة هي الشد m(g-a) لا الوزن كاملًا، فميل الخط هو كتلة الحمل نفسها وتقاطعه قوة الاحتكاك.",
          "Change the drive component value in the setting row below, read acceleration from the instrument, and type it yourself. At least six readings. The graph plots the force applied to the load against acceleration, and with a hanging mass that force is the tension m(g-a), not the full weight, so the slope is the load mass itself and the intercept is friction."),
    x:s.drive,xlab:L("قوة الدفع F (N)","Drive force F (N)"),ylab:L("العجلة a (m/s²)","Acceleration a (m/s²)"),
    gxlab:L("العجلة a (m/s²)","Acceleration a (m/s²)"),
    gylab:L("القوة المؤثرة على الحمل (N)","Force applied to the load (N)"),
    plot:function(rows){return rows.map(function(r){
      return {x:r.y,y:r.k==="hang"?(r.x/9.81)*(9.81-r.y):r.x};});},
    extract:function(f){return f.slope;},
    extractLab:L("كتلة الحمل المستخرجة","Extracted load mass"),unit:"kg",
    expected:s.loadMass,tol:0.12};}},
 optics:{scr:"scr-vworld-optics",book:"scr-hecht",
  t:L("سكة البصريات","Optics rail"),
  d:L("ليزر وعدسات ومستقطبات ومحزوز ومنشور وشاشة وكاشف على سكة واحدة: ترتيب العناصر هو التجربة، والنمط على الشاشة محسوب من فيزياء الحيود والاستقطاب.",
      "Laser, lenses, polarizers, grating, prism, screen and detector on one rail: element order is the experiment, and the screen pattern is computed from diffraction and polarization physics."),
  cats:[[L("المصادر","Sources"),["laser","whitesource"]],
        [L("العناصر","Elements"),["lens","polarizer","grating","slit","prism","mirror"]],
        [L("الالتقاط","Capture"),["screen","detector"]]],
  defs:{
   laser:{ar:"ليزر",en:"Laser",sym:"➤",v:532,unit:"nm",min:380,max:780,step:5,vlab:L("الطول الموجي","Wavelength")},
   whitesource:{ar:"مصدر أبيض",en:"White source",sym:"☀",v:550,unit:"nm",min:400,max:700,step:10,vlab:L("الطول الموجي المركزي","Centre wavelength")},
   lens:{ar:"عدسة مجمعة",en:"Converging lens",sym:"()",v:10,unit:"cm",min:2,max:50,step:1,vlab:L("البعد البؤري","Focal length")},
   polarizer:{ar:"مستقطب",en:"Polarizer",sym:"◐",v:0,unit:"°",min:0,max:90,step:5,vlab:L("زاوية المستقطب","Polarizer angle")},
   grating:{ar:"محزوز حيود",en:"Diffraction grating",sym:"||||",v:600,unit:"lines/mm",min:100,max:1800,step:50,vlab:L("خطوط المحزوز","Grating lines")},
   slit:{ar:"شق مفرد",en:"Single slit",sym:"| |",v:0.10,unit:"mm",min:0.02,max:1,step:0.02,vlab:L("عرض الشق","Slit width")},
   prism:{ar:"منشور",en:"Prism",sym:"△",v:1.52,unit:"",min:1.3,max:1.9,step:0.02,vlab:L("معامل الانكسار","Refractive index")},
   mirror:{ar:"مرآة",en:"Mirror",sym:"▏",v:0,unit:"",min:0,max:0,step:1,vlab:""},
   screen:{ar:"شاشة",en:"Screen",sym:"▭",v:0,unit:"",min:0,max:0,step:1,vlab:""},
   detector:{ar:"كاشف ضوئي",en:"Photodetector",sym:"◉",v:0,unit:"",min:0,max:0,step:1,vlab:""}},
  starter:[["laser",110,260],["polarizer",330,260],["grating",540,260],["screen",820,260],["detector",700,380]],
  solve:opticsSolve,
  mission:function(s,comps){var pol=first(comps,"polarizer");
    return {ready:s.ready,target:pol,
    readLab:L("الشدة I (mW)","Intensity I (mW)"),readVal:s.I,
    title:L("تجربة على بنائك: قانون مالوس واستخراج I0","Experiment on your build: Malus law and extracting I0"),
    how:L("دوّر زاوية المستقطب من صف الضبط تحت، اقرأ الشدة عند الكاشف، واكتبها بنفسك. ارسم الشدة ضد cos²θ: الميل هو شدة المصدر I0.",
          "Rotate the polarizer angle, read intensity at the detector, and type it yourself. Plot intensity against cos²θ: the slope is source intensity I0."),
    x:pol?Math.pow(Math.cos(pol.v*Math.PI/180),2):0,
    xlab:"cos²θ",ylab:L("الشدة I (mW)","Intensity I (mW)"),
    extract:function(f){return f.slope;},
    extractLab:L("شدة المصدر المستخرجة I0","Extracted source intensity I0"),unit:"mW",
    expected:s.I0,tol:0.10};}},
 thermo:{scr:"scr-vworld-thermo",book:"scr-cengel",
  t:L("المحطة الحرارية","Thermal plant"),
  d:L("خزانات وغلاية وتوربين ومكبس وفوهة ومكثف ومضخة في دورة مقفولة: ركّب المحطة، واجه سقف كارنو، وقِس الكفاءة ضد حرارة الخزان الساخن لاستخراج حرارة البارد.",
      "Reservoirs, boiler, turbine, piston, nozzle, condenser and pump in a closed cycle: build the plant, face the Carnot ceiling, and measure efficiency against hot temperature to extract the cold temperature."),
  cats:[[L("الحرارة","Heat"),["hotres","boiler","coldres","condenser"]],
        [L("أجهزة الشغل","Work devices"),["turbine","piston","nozzle","pump","compressor","throttle"]]],
  defs:{
   hotres:{ar:"خزان ساخن",en:"Hot reservoir",sym:"♨",v:600,unit:"K",min:350,max:1200,step:10,vlab:L("حرارة الخزان الساخن","Hot reservoir temperature")},
   boiler:{ar:"غلاية",en:"Boiler",sym:"♨",v:550,unit:"K",min:350,max:1000,step:10,vlab:L("حرارة الغلاية","Boiler temperature")},
   coldres:{ar:"خزان بارد",en:"Cold reservoir",sym:"❄",v:300,unit:"K",min:200,max:400,step:5,vlab:L("حرارة الخزان البارد","Cold reservoir temperature")},
   condenser:{ar:"مكثف",en:"Condenser",sym:"❄",v:300,unit:"K",min:200,max:400,step:5,vlab:L("حرارة المكثف","Condenser temperature")},
   turbine:{ar:"توربين",en:"Turbine",sym:"✿",v:0,unit:"",min:0,max:0,step:1,vlab:""},
   piston:{ar:"مكبس وأسطوانة",en:"Piston and cylinder",sym:"▤",v:0,unit:"",min:0,max:0,step:1,vlab:""},
   nozzle:{ar:"فوهة",en:"Nozzle",sym:"▷",v:0,unit:"",min:0,max:0,step:1,vlab:""},
   pump:{ar:"مضخة",en:"Pump",sym:"◍",v:0,unit:"",min:0,max:0,step:1,vlab:""},
   compressor:{ar:"ضاغط",en:"Compressor",sym:"◍",v:0,unit:"",min:0,max:0,step:1,vlab:""},
   throttle:{ar:"صمام خنق",en:"Throttling valve",sym:"⋈",v:0,unit:"",min:0,max:0,step:1,vlab:""}},
  starter:[["hotres",200,130],["turbine",700,130],["condenser",700,400],["pump",200,400]],
  solve:thermoSolve,
  mission:function(s,comps){return {ready:s.ready,
    target:first(comps,"hotres")||first(comps,"boiler"),
    readLab:L("الكفاءة η","Efficiency η"),readVal:s.eta,
    title:L("تجربة على بنائك: استخراج حرارة الخزان البارد","Experiment on your build: extract the cold temperature"),
    how:L("غيّر حرارة الخزان الساخن من صف الضبط تحت، اقرأ كفاءة المحطة من الأداة، واكتبها بنفسك. ارسم الكفاءة ضد مقلوب الحرارة الساخنة: الميل يساوي سالب حرارة البارد مضروبة في معامل الجهاز، وقارن بسقف كارنو.",
          "Change the hot reservoir temperature, read plant efficiency from the instruments, and type it yourself. Plot efficiency against one over hot temperature and compare with the Carnot ceiling."),
    x:s.Th>0?1/s.Th:0,xlab:"1/Th (1/K)",ylab:L("الكفاءة η","Efficiency η"),
    extract:function(f){return -f.slope;},
    extractLab:L("حرارة البارد المستخرجة مضروبة في معامل الجهاز","Extracted cold temperature times device factor"),unit:"K",
    expected:s.Tc*s.factor,tol:0.12};}}
};
var DOMAIN_ORDER=["mech","optics","thermo"];
var EXTRA_DOMAINS=[
 {scr:"scr-vworld-floyd",book:"scr-floyd",t:L("منضدة الدوائر والإلكترونيات","Circuits and electronics bench"),
  d:L("مكتبة مكونات كاملة توصّلها بالأسلاك: مصادر ومقاومات ومكثفات ودايودات وترانزستور وأحمال وأدوات قياس، بمحرك MNA ونيوتن مثل SPICE وأوسيلوسكوب بقناتين ومختبرات موجهة تفحص دائرتك الحقيقية.",
      "A full component library you wire yourself: sources, resistors, capacitors, diodes, transistor, loads and instruments, with an MNA plus Newton engine like SPICE, a dual-channel scope, and guided labs that check your real circuit.")},
 {scr:"scr-vworld-arduino",book:"scr-arduino",t:L("منضدة أردوينو والروبوتات","Arduino and robotics bench"),
  d:L("لوحة أردوينو توصّل عليها المكونات بالأطراف، ومحرر كود ينفذ اسكتشاتك بمفسر حقيقي، وشاشة تسلسلية، وروبوت متتبع خط تضبط سرعته وقوة تصحيحه بيدك.",
      "An Arduino board you wire components to by pin, a code editor that runs your sketches on a real interpreter, a serial monitor, and a line-follower robot whose speed and correction gain you set by hand.")}];

/* ---------- stage scenes ---------- */
function compSVG(dom,c,sel){
  var def=DOMAINS[dom].defs[c.type];
  var label=L(def.ar,def.en);
  var val=def.unit?num(c.v,def.step<0.1?2:def.step<1?1:0)+" "+def.unit:"";
  return '<g class="vw-comp" data-comp="'+c.id+'" data-type="'+esc(c.type)+'" data-val="'+c.v+'" transform="translate('+c.x+','+c.y+')" tabindex="0" role="button" aria-label="'+esc(label)+'">'
   +'<rect x="-62" y="-44" width="124" height="88" rx="16" fill="'+(sel?"#17424a":"#12262a")+'" stroke="'+(sel?"#ffd166":"rgba(140,210,198,.55)")+'" stroke-width="'+(sel?3:1.6)+'"/>'
   +'<text y="-8" text-anchor="middle" font-size="30" fill="#2fd4a7">'+esc(def.sym)+'</text>'
   +'<text y="18" text-anchor="middle" font-size="14.5" font-weight="700" fill="#e9f3f0">'+esc(label)+'</text>'
   +(val?'<text y="37" text-anchor="middle" font-size="13" fill="#ffd166" direction="ltr">'+esc(val)+'</text>':"")
   +'</g>';
}
function sceneSVG(dom,state,sol){
  var comps=state.comps,sel=state.sel,bg="";
  if(dom==="mech"){
    bg='<rect x="60" y="332" width="840" height="16" rx="8" fill="#274b52"/>'
      +'<line x1="60" y1="340" x2="900" y2="340" stroke="#2fd4a7" stroke-width="2" stroke-dasharray="3 9"/>'
      +'<text x="480" y="86" text-anchor="middle" font-size="19" font-weight="800" fill="#a7c2bb">'
      +esc(L("مسار الهواء: اسحب المكونات وركّب المنظومة","Air track: drag components and build the system"))+'</text>'
      +(sol&&sol.a>0?'<g id="vwRunner"><circle r="17" fill="#ffd166"/><text y="6" text-anchor="middle" font-size="15" font-weight="900" fill="#12262a">v</text></g>'
        +'<text x="480" y="126" text-anchor="middle" font-size="16" fill="#ffd166" direction="ltr">a = '+num(sol.a)+' m/s²</text>':"");
  }else if(dom==="optics"){
    var sorted=comps.slice().sort(function(p,q){return p.x-q.x;});
    var src=sorted.filter(function(c){return c.type==="laser"||c.type==="whitesource";})[0];
    var beam="";
    if(src){
      var endX=920,mirror=first(comps,"mirror"),screen=first(comps,"screen");
      if(mirror&&mirror.x>src.x)endX=mirror.x;
      else if(screen&&screen.x>src.x)endX=screen.x;
      beam='<line x1="'+(src.x+62)+'" y1="260" x2="'+endX+'" y2="260" stroke="#ff7a6b" stroke-width="4" stroke-linecap="round"/>'
        +'<line x1="'+(src.x+62)+'" y1="260" x2="'+endX+'" y2="260" stroke="#ffd166" stroke-width="1.6" stroke-dasharray="10 14">'
        +'<animate attributeName="stroke-dashoffset" from="48" to="0" dur="0.9s" repeatCount="indefinite"/></line>';
      var grat=first(comps,"grating");
      if(grat&&screen&&screen.x>grat.x&&sol&&sol.orders.length){
        beam+=sol.orders.filter(function(o){return o.m!==0;}).map(function(o){
          var dy=Math.tan(o.theta*Math.PI/180)*(screen.x-grat.x)*0.55;
          return '<line x1="'+grat.x+'" y1="260" x2="'+screen.x+'" y2="'+clamp(260+dy,40,480)+'" stroke="rgba(109,179,242,.75)" stroke-width="2.4"/>';
        }).join("");
      }
    }
    bg='<rect x="40" y="318" width="880" height="14" rx="7" fill="#274b52"/>'
      +'<text x="480" y="66" text-anchor="middle" font-size="19" font-weight="800" fill="#a7c2bb">'
      +esc(L("سكة البصريات: الترتيب من الشمال لليمين هو مسار الشعاع","Optics rail: left-to-right order is the beam path"))+'</text>'+beam;
  }else if(dom==="thermo"){
    bg='<rect x="170" y="90" width="620" height="340" rx="90" fill="none" stroke="#2fd4a7" stroke-width="4" stroke-dasharray="14 12">'
      +'<animate attributeName="stroke-dashoffset" from="104" to="0" dur="2.4s" repeatCount="indefinite"/></rect>'
      +'<text x="480" y="58" text-anchor="middle" font-size="19" font-weight="800" fill="#a7c2bb">'
      +esc(L("دورة مقفولة: حرارة داخلة، شغل خارج، حرارة مرفوضة","Closed cycle: heat in, work out, heat rejected"))+'</text>'
      +(sol&&sol.eta>0?'<text x="480" y="272" text-anchor="middle" font-size="21" font-weight="900" fill="#ffd166" direction="ltr">η = '+num(sol.eta)+' · W = '+num(sol.W,1)+' kW</text>':"");
  }
  return '<svg viewBox="0 0 960 520" role="img" aria-label="'+esc(DOMAINS[dom].t)+'">'
    +'<rect width="960" height="520" fill="#0b1c20"/>'+bg
    +comps.map(function(c){return compSVG(dom,c,c.id===sel);}).join("")+'</svg>';
}
function graphSVG(rows,fit,xlab,ylab){
  if(!rows.length)return "";
  var W=720,H=360,pad=58;
  var xs=rows.map(function(r){return r.x;}),ys=rows.map(function(r){return r.y;});
  var x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs);
  var y0=Math.min(0,Math.min.apply(null,ys)),y1=Math.max.apply(null,ys);
  if(x1===x0){x1=x0+1;} if(y1===y0){y1=y0+1;}
  var X=function(v){return pad+(v-x0)/(x1-x0)*(W-pad*1.4);};
  var Y=function(v){return H-pad-(v-y0)/(y1-y0)*(H-pad*1.5);};
  var line="";
  if(fit)line='<line x1="'+X(x0)+'" y1="'+Y(fit.slope*x0+fit.intercept)+'" x2="'+X(x1)+'" y2="'+Y(fit.slope*x1+fit.intercept)+'" stroke="#ffd166" stroke-width="3"/>';
  return '<svg class="vw-graph" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(ylab)+'">'
    +'<line x1="'+pad+'" y1="'+(H-pad)+'" x2="'+(W-24)+'" y2="'+(H-pad)+'" stroke="#7d99a3" stroke-width="2"/>'
    +'<line x1="'+pad+'" y1="24" x2="'+pad+'" y2="'+(H-pad)+'" stroke="#7d99a3" stroke-width="2"/>'
    +line
    +rows.map(function(r){return '<circle cx="'+X(r.x)+'" cy="'+Y(r.y)+'" r="7" fill="#2fd4a7" stroke="#0b1c20" stroke-width="2"/>';}).join("")
    +'<text x="'+(W/2)+'" y="'+(H-14)+'" text-anchor="middle" font-size="16" fill="#e9f3f0">'+esc(xlab)+'</text>'
    +'<text x="20" y="'+(H/2)+'" text-anchor="middle" font-size="16" fill="#e9f3f0" transform="rotate(-90 20 '+(H/2)+')">'+esc(ylab)+'</text>'
    +'<text x="'+pad+'" y="'+(H-pad+22)+'" font-size="13" fill="#a7c2bb" direction="ltr">'+num(x0)+'</text>'
    +'<text x="'+(W-70)+'" y="'+(H-pad+22)+'" font-size="13" fill="#a7c2bb" direction="ltr">'+num(x1)+'</text>'
    +'</svg>';
}

/* ---------- domain workspace ---------- */
var vwState={};
function stateOf(dom){
  if(!vwState[dom]){
    var seq=1;
    vwState[dom]={seq:100,sel:null,rows:[],typed:"",result:"",
      comps:DOMAINS[dom].starter.map(function(s){
        return {id:seq++,type:s[0],x:s[1],y:s[2],v:DOMAINS[dom].defs[s[0]].v};})};
  }
  return vwState[dom];
}
function gateOK(book){
  if(window.__ORB_BOOK_GATE&&!window.__ORB_BOOK_GATE.isUnlocked(book)){
    window.__ORB_BOOK_GATE.openGate(book,"");return false;}
  return true;
}
function openDomain(dom){
  var cfg=DOMAINS[dom];if(!cfg)return;
  if(!gateOK(cfg.book))return;
  buildDomain(dom);
  if(typeof showScreen==="function")showScreen(cfg.scr);
}
function openExtra(scr,book){
  if(!gateOK(book))return;
  if(typeof showScreen==="function")showScreen(scr);
}
function buildDomain(dom){
  ensureStyle();
  var cfg=DOMAINS[dom],W2=window.__ORB_W2;
  var scr=W2.makeScreen(cfg.scr);
  var st=stateOf(dom);
  var sol=cfg.solve(st.comps);
  var mis=cfg.mission(sol,st.comps);
  var plotRows=mis.plot?mis.plot(st.rows):st.rows;
  var fit=plotRows.length>=2?fitLine(plotRows):null;
  var editComp=(selComp&&cfg.defs[selComp.type].unit)?selComp:(mis.target||null);
  var setRow=editComp?(function(){var d=cfg.defs[editComp.type];
    /* Workshop repair (2026-12-16): the setting row printed the
       component name and its value label together and clipped
       with an ellipsis in Arabic; the value label alone names
       what the stepper sets. */
    return '<div class="vw-setrow"><span><b>'+esc(d.vlab||L(d.ar,d.en))+'</b></span>'
      +'<span class="vw-stepper"><button type="button" data-vw-mstep="-1" data-comp-id="'+editComp.id+'" aria-label="-">−</button>'
      +'<input data-vw-mval data-comp-id="'+editComp.id+'" type="number" inputmode="decimal" dir="ltr" value="'+editComp.v+'" min="'+d.min+'" max="'+d.max+'" step="'+d.step+'" aria-label="'+esc(d.vlab)+'">'
      +'<button type="button" data-vw-mstep="1" data-comp-id="'+editComp.id+'" aria-label="+">+</button></span>'
      +'<span dir="ltr">'+esc(d.unit)+'</span></div>';})():"";
  var diagLine=sol.diag.length?'<p class="small vw-diagline"><b>'
    +esc(sol.diag[0][1])+'</b>'
    +(sol.diag.length>1?L(" وملاحظات تانية في لوحة التشخيص."," More notes are in the diagnostics panel."):"")
    +'</p>':"";
  var selComp=st.comps.filter(function(c){return c.id===st.sel;})[0]||null;
  var pal=cfg.cats.map(function(cat){
    return '<div class="vw-cat">'+esc(cat[0])+'</div><div class="vw-palgrid">'
      +cat[1].map(function(t){var d=cfg.defs[t];
        return '<button type="button" data-vw-add="'+t+'"><span aria-hidden="true">'+esc(d.sym)+'</span> '+esc(L(d.ar,d.en))+'</button>';}).join("")
      +'</div>';
  }).join("");
  var selHTML=selComp?(function(){
    var d=cfg.defs[selComp.type];
    return '<div class="vw-sel"><b>'+esc(L(d.ar,d.en))+'</b>'
      +(d.unit?'<span>'+esc(d.vlab)+'</span><span class="vw-stepper">'
        +'<button type="button" data-vw-step="-1" aria-label="-">−</button>'
        +'<input data-vw-val type="number" inputmode="decimal" dir="ltr" value="'+selComp.v+'" min="'+d.min+'" max="'+d.max+'" step="'+d.step+'" aria-label="'+esc(d.vlab)+'">'
        +'<button type="button" data-vw-step="1" aria-label="+">+</button></span><span dir="ltr">'+esc(d.unit)+'</span>':"")
      +'<button type="button" data-vw-del>'+L("شيل المكوّن","Remove component")+'</button></div>';
  })():'<p class="small">'+L("اضغط أي مكوّن على المنضدة لتعديل قيمته بيدك، واسحبه لتغيير مكانه وترتيبه.","Tap any component on the bench to set its value by hand, and drag it to change its place and order.")+'</p>';
  var diag=sol.diag.length
    ?sol.diag.map(function(d){return '<li>'+esc(d[1])+'</li>';}).join("")
    :'<li class="ok">✓ '+L("البناء سليم فيزيائيًا داخل نطاق المنضدة. غيّر مكوّنًا واحدًا كل مرة وقارن القراءات.","The build is physically sound inside the bench domain. Change one component at a time and compare readings.")+'</li>';
  var rowsHTML=st.rows.length?'<table class="vw-table"><thead><tr><th>'+esc(mis.xlab)+'</th><th>'+esc(mis.ylab)+'</th><th></th></tr></thead><tbody>'
    +st.rows.map(function(r,i){return '<tr><td dir="ltr">'+num(r.x,4)+'</td><td dir="ltr">'+num(r.y,4)+'</td>'
      +'<td><button type="button" data-vw-rowdel="'+i+'" aria-label="'+L("احذف القراءة","Delete reading")+'">×</button></td></tr>';}).join("")
    +'</tbody></table>':"";
  scr.innerHTML='<div class="vw-wrap">'
   +'<div class="vw-head"><button type="button" class="backbtn" data-vw-back aria-label="'+L("رجوع للعالم الافتراضي","Back to the virtual world")+'">→</button>'
   +'<h2>'+esc(cfg.t)+'</h2></div>'
   +'<p class="vw-sub">'+esc(cfg.d)+'</p>'
   +'<div class="vw-layout"><aside class="vw-pal"><h3>'+L("مكتبة المكونات","Component library")+'</h3>'
   +'<p class="small">'+L("اضغط مكوّنًا لتركيبه على المنضدة، ثم اسحبه لمكانه.","Tap a component to mount it on the bench, then drag it into place.")+'</p>'
   +pal+'</aside>'
   +'<main><div class="vw-stage" data-vw-stage>'+sceneSVG(dom,st,sol)+'</div>'
   +'<div class="vw-tools">'
   +'<button type="button" data-vw-starter>'+L("بناء بداية جاهز","Starter build")+'</button>'
   +'<button type="button" data-vw-clear>'+L("منضدة فاضية","Empty bench")+'</button>'
   +'<button type="button" data-vw-download>'+L("تنزيل البناء","Download build")+'</button>'
   +'</div>'
   +'<section class="vw-panel"><h3>'+L("المكوّن المحدد","Selected component")+'</h3>'+selHTML+'</section>'
   +'<section class="vw-panel"><h3>'+L("الأدوات والتشخيص","Instruments and diagnostics")+'</h3>'
   +'<div class="vw-reads">'+sol.reads.map(function(r){
      return '<div class="vw-read"><span>'+esc(r[0])+'</span><b dir="ltr">'+num(r[1])+(r[2]?" "+esc(r[2]):"")+'</b></div>';}).join("")+'</div>'
   +'<ul class="vw-diag">'+diag+'</ul></section>'
   +'<section class="vw-panel"><h3>'+esc(mis.title)+'</h3><p class="small" style="line-height:1.85">'+esc(mis.how)+'</p>'+setRow+diagLine
   +(mis.ready
     ?'<div class="vw-rec"><span>'+L("الإعداد الحالي","Current setting")+': <b dir="ltr">'+esc(mis.xlab)+' = '+num(mis.x,4)+'</b>'
       +(mis.readLab?' · '+L("قراءة الأداة","Instrument reading")+': <b dir="ltr">'+esc(mis.readLab)+' = '+num(mis.readVal,4)+'</b>':"")
       +'</span>'
       +'<input data-vw-typed type="number" inputmode="decimal" dir="ltr" value="'+esc(st.typed)+'" placeholder="'+esc(mis.ylab)+'" aria-label="'+esc(mis.ylab)+'">'
       +'<button type="button" class="btn primary" data-vw-record style="min-height:52px">'+L("سجّل القراءة اللي قريتها","Record the reading you read")+'</button></div>'
     :'<p class="small"><b>'+L("التجربة مقفولة لحد ما البناء يبقى سليم: صلّح التشخيص اللي فوق الأول.","The experiment stays locked until the build is sound: fix the diagnostics above first.")+'</b></p>')
   +rowsHTML+graphSVG(plotRows,fit,mis.gxlab||mis.xlab,mis.gylab||mis.ylab)
   +(fit?'<div class="vw-tools"><button type="button" class="primary" data-vw-extract>'+L("استخرج من ميل الرسم","Extract from the graph slope")+'</button>'
       +'<button type="button" data-vw-rows-clear>'+L("امسح القراءات","Clear readings")+'</button></div>':"")
   +(st.result?'<p role="status" style="line-height:1.9"><b>'+esc(st.result)+'</b></p>':"")
   +'</section></main></div></div>';
  wireDomain(dom,scr,st,sol,mis,fit);
  animateRunner(dom,scr,sol);
}
function animateRunner(dom,scr,sol){
  if(dom!=="mech"||!sol||sol.a<=0)return;
  var el=scr.querySelector("#vwRunner");if(!el)return;
  var t0=performance.now();
  function frame(now){
    if(!scr.classList.contains("on")||!document.body.contains(el))return;
    var ph=((now-t0)/1000)%2.6/2.6;
    var x=120+ph*640;
    el.setAttribute("transform","translate("+x+",300)");
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function wireDomain(dom,scr,st,sol,mis,fit){
  var cfg=DOMAINS[dom];
  function rebuild(){buildDomain(dom);}
  var back=scr.querySelector("[data-vw-back]");
  if(back)back.onclick=function(){buildHub();
    if(typeof showScreen==="function")showScreen("scr-vworld");};
  scr.querySelectorAll("[data-vw-add]").forEach(function(b){
    b.onclick=function(){
      var t=b.dataset.vwAdd;
      var n=st.comps.length;
      var x=150+(n%5)*165,y=dom==="thermo"?(n%2?400:130):260;
      if(dom==="mech")y=t==="hangmass"?430:300;
      st.comps.push({id:st.seq++,type:t,x:x,y:y,v:cfg.defs[t].v});
      st.sel=st.comps[st.comps.length-1].id;st.result="";
      rebuild();
    };});
  var stage=scr.querySelector("[data-vw-stage]");
  if(stage){
    stage.querySelectorAll("[data-comp]").forEach(function(g){
      g.addEventListener("pointerdown",function(ev){
        ev.preventDefault();
        var id=+g.dataset.comp;
        var comp=st.comps.filter(function(c){return c.id===id;})[0];
        if(!comp)return;
        st.sel=id;
        var svg=stage.querySelector("svg"),rect=svg.getBoundingClientRect();
        var sx=960/rect.width,sy=520/rect.height;
        var ox=ev.clientX,oy=ev.clientY,cx=comp.x,cy=comp.y,moved=false;
        function move(e){
          moved=true;
          comp.x=clamp(cx+(e.clientX-ox)*sx,70,890);
          comp.y=clamp(cy+(e.clientY-oy)*sy,60,460);
          g.setAttribute("transform","translate("+comp.x+","+comp.y+")");
        }
        function up(){
          document.removeEventListener("pointermove",move);
          document.removeEventListener("pointerup",up);
          rebuild();
        }
        document.addEventListener("pointermove",move);
        document.addEventListener("pointerup",up);
      });
    });
  }
  scr.querySelectorAll("[data-vw-step]").forEach(function(b){
    b.onclick=function(){
      var c=st.comps.filter(function(x){return x.id===st.sel;})[0];if(!c)return;
      var d=cfg.defs[c.type];
      c.v=clamp(+(c.v+(+b.dataset.vwStep)*d.step).toFixed(6),d.min,d.max);
      rebuild();
    };});
  var val=scr.querySelector("[data-vw-val]");
  if(val)val.onchange=function(){
    var c=st.comps.filter(function(x){return x.id===st.sel;})[0];if(!c)return;
    var d=cfg.defs[c.type],v=parseFloat(val.value);
    if(isFinite(v))c.v=clamp(v,d.min,d.max);
    rebuild();
  };
  scr.querySelectorAll("[data-vw-del]").forEach(function(del){
    del.onclick=function(){
      st.comps=st.comps.filter(function(c){return c.id!==st.sel;});
      st.sel=null;rebuild();
    };});
  scr.querySelectorAll("[data-vw-mstep]").forEach(function(b){
    b.onclick=function(){
      var c=st.comps.filter(function(x){return x.id===+b.dataset.compId;})[0];if(!c)return;
      var d=cfg.defs[c.type];
      c.v=clamp(+(c.v+(+b.dataset.vwMstep)*d.step).toFixed(6),d.min,d.max);
      st.sel=c.id;rebuild();
    };});
  var mval=scr.querySelector("[data-vw-mval]");
  if(mval)mval.onchange=function(){
    var c=st.comps.filter(function(x){return x.id===+mval.dataset.compId;})[0];if(!c)return;
    var d=cfg.defs[c.type],v=parseFloat(mval.value);
    if(isFinite(v))c.v=clamp(v,d.min,d.max);
    st.sel=c.id;rebuild();
  };
  var starter=scr.querySelector("[data-vw-starter]");
  if(starter)starter.onclick=function(){
    st.comps=cfg.starter.map(function(s){
      return {id:st.seq++,type:s[0],x:s[1],y:s[2],v:cfg.defs[s[0]].v};});
    st.sel=null;st.result="";rebuild();
  };
  var clear=scr.querySelector("[data-vw-clear]");
  if(clear)clear.onclick=function(){st.comps=[];st.sel=null;st.result="";rebuild();};
  var dl=scr.querySelector("[data-vw-download]");
  if(dl)dl.onclick=function(){
    var blob=new Blob([JSON.stringify({domain:dom,components:st.comps,readings:st.rows},null,2)],
      {type:"application/json"});
    var a=document.createElement("a");
    a.href=URL.createObjectURL(blob);a.download="orbita-vworld-"+dom+".json";
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
  };
  var typed=scr.querySelector("[data-vw-typed]");
  if(typed)typed.oninput=function(){st.typed=typed.value;};
  var rec=scr.querySelector("[data-vw-record]");
  if(rec)rec.onclick=function(){
    var y=parseFloat(st.typed);
    if(!isFinite(y)){st.result=L("اكتب القراءة اللي قريتها من الأداة الأول، برقم واضح.","Type the reading you read from the instrument first, as a clear number.");rebuild();return;}
    var dup=st.rows.some(function(r){return Math.abs(r.x-mis.x)<1e-9;});
    if(dup){st.result=L("الإعداد ده متسجل قبل كده: غيّر الإعداد عشان نقطة الرسم تبقى جديدة.","This setting is already recorded: change the setting so the graph point is new.");rebuild();return;}
    st.rows.push({x:mis.x,y:y,k:mis.kind||""});
    st.rows.sort(function(p,q){return p.x-q.x;});
    st.typed="";
    st.result=L("اتسجلت قراءة ","Recorded reading ")+st.rows.length
      +L(". غيّر الإعداد وسجّل اللي بعدها.",". Change the setting and record the next one.");
    rebuild();
  };
  scr.querySelectorAll("[data-vw-rowdel]").forEach(function(b){
    b.onclick=function(){st.rows.splice(+b.dataset.vwRowdel,1);rebuild();};});
  var rc=scr.querySelector("[data-vw-rows-clear]");
  if(rc)rc.onclick=function(){st.rows=[];st.result="";rebuild();};
  var ex=scr.querySelector("[data-vw-extract]");
  if(ex)ex.onclick=function(){
    if(st.rows.length<4){
      st.result=L("لسه بدري على الاستخراج: سجّل أربع قراءات على الأقل عند إعدادات متباعدة.","Too early to extract: record at least four readings at well-spread settings.");
      rebuild();return;
    }
    var f=fitLine(mis.plot?mis.plot(st.rows):st.rows),got=mis.extract(f);
    var err=mis.expected?Math.abs(got-mis.expected)/Math.abs(mis.expected):1;
    var grade=Math.max(0,Math.round(100*(1-Math.max(0,err-mis.tol/2)*2.2)));
    st.result=mis.extractLab+": "+num(got,4)+" "+mis.unit
      +L("، من ميل الرسم "," , from the graph slope ")+num(f.slope,5)
      +" (R² = "+num(f.r2,3)+"). "
      +(err<=mis.tol
        ?L("النتيجة داخل التسامح المعلن، وبناؤك اشتغل كتجربة قياس حقيقية. درجتك التقريبية ","Inside the stated tolerance, and your build worked as a real measurement experiment. Approximate grade ")+grade+" / 100."
        :L("النتيجة بره التسامح المعلن: راجع قراءاتك المكتوبة وقارنها بالأداة، ومتغيّرش غير إعداد واحد كل مرة. درجتك التقريبية ","Outside the stated tolerance: check your typed readings against the instrument, and change one setting at a time. Approximate grade ")+grade+" / 100.");
    rebuild();
  };
}

/* ---------- hub: the world entered on its own ---------- */
function buildHub(){
  ensureStyle();
  var W2=window.__ORB_W2;
  var scr=W2.makeScreen("scr-vworld");
  var cards=DOMAIN_ORDER.map(function(dom){
    var cfg=DOMAINS[dom];
    return '<button type="button" class="vw-domain" data-vw-open="'+dom+'"><b>'+esc(cfg.t)+'</b>'
      +'<span>'+esc(cfg.d)+'</span>'
      +'<span class="vw-enter">'+L("ادخل الورشة لوحدها ←","Enter its own workspace ←")+'</span></button>';
  }).join("")+EXTRA_DOMAINS.map(function(x){
    return '<button type="button" class="vw-domain" data-vw-extra="'+x.scr+'" data-vw-book="'+x.book+'"><b>'+esc(x.t)+'</b>'
      +'<span>'+esc(x.d)+'</span>'
      +'<span class="vw-enter">'+L("ادخل الورشة لوحدها ←","Enter its own workspace ←")+'</span></button>';
  }).join("");
  scr.innerHTML='<div class="vw-wrap">'
   +'<div class="vw-head"><button type="button" class="backbtn" data-vw-hubback aria-label="'+L("رجوع","Back")+'">→</button>'
   +'<h2>'+L("العالم الافتراضي","The Virtual World")+'</h2></div>'
   +'<p class="vw-sub">'+L("عالم كامل متكامل لوحده، مش مفتوح جوه صفحة كتاب. كل ورشة فيها مكتبة مكونات تركّبها بيدك على المنضدة، توصّلها أو ترتبها، تقرأ أدواتها، تصلّح أخطاء البناء من التشخيص، وبعدين تعمل تجربة قياس على بنائك نفسه: قراءات مكتوبة وجدول ورسم واستخراج ثابت.",
       "A complete world on its own, never opened inside a book page. Every workspace has a component library you mount by hand, wire or order, read its instruments, fix build errors from diagnostics, then run a measurement experiment on your own build: typed readings, table, graph and an extracted constant.")+'</p>'
   +'<div class="vw-domains">'+cards+'</div>'
   +'<section class="vw-panel"><h3>'+L("إزاي تشتغل في أي ورشة","How every workspace works")+'</h3>'
   +'<p class="small" style="line-height:1.9">'
   +L("١ ركّب المكونات من المكتبة واسحبها لمكانها. ٢ اضبط قيمة كل مكوّن بيدك. ٣ اقرأ التشخيص وصلّح البناء قبل التشغيل. ٤ اعمل التجربة على بنائك وسجّل قراءاتك بنفسك لحد الاستخراج.",
      "1 Mount components from the library and drag them into place. 2 Set each component value by hand. 3 Read diagnostics and fix the build before running. 4 Run the experiment on your build and record your own readings to extraction.")
   +'</p></section></div>';
  var back=scr.querySelector("[data-vw-hubback]");
  if(back)back.onclick=function(){
    if(typeof showScreen==="function")showScreen("scr-worlds");};
  scr.querySelectorAll("[data-vw-open]").forEach(function(b){
    b.onclick=function(){openDomain(b.dataset.vwOpen);};});
  scr.querySelectorAll("[data-vw-extra]").forEach(function(b){
    b.onclick=function(){openExtra(b.dataset.vwExtra,b.dataset.vwBook);};});
  return scr;
}
/* gateway card used on book pages: entry only, nothing embedded */
function gatewayHTML(dom){
  var cfg=DOMAINS[dom];
  return '<div class="vw-gate"><h3>'+L("العالم الافتراضي: ","The Virtual World: ")+esc(cfg.t)+'</h3>'
   +'<p>'+esc(cfg.d)+' '
   +L("الورشة بتفتح لوحدها في شاشتها، بمكتبة مكونات ومنضدة كاملة، مش مفتوحة جوه صفحة الكتاب.",
       "The workspace opens on its own screen, with a component library and a full bench, never embedded in the book page.")+'</p>'
   +'<div class="vw-gate-btns"><button type="button" class="go" data-vw-gate="'+dom+'">'
   +L("ادخل العالم الافتراضي","Enter the Virtual World")+'</button></div></div>';
}
function wireGateways(root){
  (root||document).querySelectorAll("[data-vw-gate]").forEach(function(b){
    if(b.dataset.vwWired)return;b.dataset.vwWired="1";
    b.onclick=function(){openDomain(b.dataset.vwGate);};
  });
  (root||document).querySelectorAll("[data-vw-gate-extra]").forEach(function(b){
    if(b.dataset.vwWired)return;b.dataset.vwWired="1";
    b.onclick=function(){openExtra(b.dataset.vwGateExtra,b.dataset.vwBook);};
  });
}
function injectEntries(){
  ensureStyle();
  /* worlds hub: the virtual world first, before the book cards */
  var grid=document.querySelector("#scr-worlds .book-entry-grid");
  if(grid&&!document.getElementById("vwHubCard")){
    var b=document.createElement("button");
    b.type="button";b.className="vw-domain";b.id="vwHubCard";
    b.style.cssText="grid-column:1/-1";
    b.innerHTML='<b>'+L("العالم الافتراضي: ورش المكونات الخمس","The Virtual World: five component workspaces")+'</b>'
      +'<span>'+L("ميكانيكا وبصريات وحرارة ودوائر وأردوينو: ركّب المكونات بيدك واعمل تجارب على بنائك، كل ورشة في شاشتها لوحدها.",
          "Mechanics, optics, thermo, circuits and Arduino: mount components by hand and run experiments on your build, each workspace on its own screen.")+'</span>'
      +'<span class="vw-enter">'+L("ادخل العالم الافتراضي ←","Enter the Virtual World ←")+'</span>';
    b.onclick=function(){buildHub();
      if(typeof showScreen==="function")showScreen("scr-vworld");};
    grid.insertBefore(b,grid.firstChild);
  }
  wireGateways(document);
}
function init(){
  buildHub();
  DOMAIN_ORDER.forEach(function(dom){buildDomain(dom);});
  injectEntries();
  var queued=false;
  new MutationObserver(function(){
    if(queued)return;queued=true;
    setTimeout(function(){queued=false;injectEntries();},0);
  }).observe(document.body,{childList:true,subtree:true});
}
var W2=window.__ORB_W2;
W2.buildVWorld=buildHub;W2.openVWorld=openDomain;W2.vwGatewayHTML=gatewayHTML;
window.__ORB_VWORLD={open:function(dom){
    if(DOMAINS[dom])openDomain(dom);
    else{buildHub();if(typeof showScreen==="function")showScreen("scr-vworld");}},
  solve:PURE,domains:DOMAIN_ORDER.slice()};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
})();
