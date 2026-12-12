
"use strict";
(function(){
function L(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
var W2=window.__ORB_W2,DEFS=W2.DEFS,CATS=W2.CATS,fmtSI=W2.fmtSI,solveCircuit=W2.solve;
function pinLocal(c){
  if(c.type==="ground")return[{x:0,y:-34}];
  if(c.type==="transistor")return[{x:-48,y:0},{x:36,y:-42},{x:36,y:42}];
  if(c.type==="potentiometer")return[{x:-44,y:0},{x:0,y:-42},{x:44,y:0}];
  return[{x:-44,y:0},{x:44,y:0}];
}
function pinsOf(c){var r=c.rot*Math.PI/180,cs=Math.cos(r),sn=Math.sin(r);
  return pinLocal(c).map(function(p){return{x:c.x+p.x*cs-p.y*sn,y:c.y+p.x*sn+p.y*cs};});}
function symSVG(c,sol){
  var I=sol?Math.abs(sol.I[c.id]||0):0,col="#d7e6e1",acc="#2fd4a7",s="";
  var glow=c.type==="led"?Math.min(1,I/.03):c.type==="lamp"?Math.min(1,Math.abs((sol?sol.V[c.id]||0:0)*I)/1.2):0;
  if(glow>.03)s+='<circle r="'+(30+22*glow)+'" fill="#f5c542" opacity="'+(.3*glow)+'"/>';
  var lead='<path d="M-44 0 L-19 0 M19 0 L44 0" stroke="'+col+'" stroke-width="2.5"/>';
  switch(c.type){
   case "battery":case "funcgen":case "currentsrc":
    s+='<rect x="-30" y="-25" width="60" height="50" rx="10" fill="#12262a" stroke="'+acc+'" stroke-width="2"/>'+
      '<text y="8" text-anchor="middle" font-size="20" font-weight="800" fill="'+acc+'">'+
      (c.type==="battery"?"⊣⊢":c.type==="funcgen"?"∿":"⇑")+'</text>'+
      '<text x="-38" y="-14" font-size="15" font-weight="800" fill="#f0ad4e">+</text>';break;
   case "resistor":
    s+='<path d="M-44 0 L-30 0 L-24 -11 L-12 11 L0 -11 L12 11 L24 -11 L30 0 L44 0" fill="none" stroke="#f0ad4e" stroke-width="3" stroke-linejoin="round"/>';break;
   case "potentiometer":
    s+='<path d="M-44 0 L-30 0 L-24 -11 L-12 11 L0 -11 L12 11 L24 -11 L30 0 L44 0" fill="none" stroke="#f0ad4e" stroke-width="3" stroke-linejoin="round"/>'+
      '<path d="M0 -42 L0 -14" stroke="'+acc+'" stroke-width="2.5"/><path d="M-6 -16 L0 -8 L6 -16" fill="none" stroke="'+acc+'" stroke-width="2.5"/>';break;
   case "capacitor":
    s+='<path d="M-44 0 L-7 0 M7 0 L44 0" stroke="'+col+'" stroke-width="2.5"/>'+
      '<path d="M-7 -18 L-7 18 M7 -18 L7 18" stroke="#6db3f2" stroke-width="3.6"/>';break;
   case "inductor":
    s+='<path d="M-44 0 L-32 0 a8 8 0 0 1 16 0 a8 8 0 0 1 16 0 a8 8 0 0 1 16 0 a8 8 0 0 1 16 0 L44 0" fill="none" stroke="#c792ea" stroke-width="3"/>';break;
   case "diode":case "led":case "zener":
    s+='<path d="M-44 0 L-12 0 M12 0 L44 0" stroke="'+col+'" stroke-width="2.5"/>'+
      '<path d="M-12 -13 L-12 13 L12 0 Z" fill="'+(glow>.03?"#ffd75e":"#163036")+'" stroke="'+(c.type==="led"?"#ffd75e":col)+'" stroke-width="2"/>'+
      (c.type==="zener"?'<path d="M12 -13 L12 13 M12 -13 L5 -18 M12 13 L19 18" stroke="'+col+'" stroke-width="2.6"/>'
                       :'<path d="M12 -13 L12 13" stroke="'+col+'" stroke-width="3"/>');
    if(c.type==="led"&&glow>.03)s+='<path d="M6 -20 l7 -8 M14 -14 l9 -5" stroke="#ffd75e" stroke-width="2.4" stroke-linecap="round"/>';
    break;
   case "lamp":
    s+=lead+'<circle r="17" fill="'+(glow>.03?"#ffe9a8":"#163036")+'" stroke="#f5c542" stroke-width="2.4"/>'+
      '<path d="M-11 -11 L11 11 M11 -11 L-11 11" stroke="#8a6a3a" stroke-width="2"/>';break;
   case "switch":
    s+='<path d="M-44 0 L-18 0 M18 0 L44 0" stroke="'+col+'" stroke-width="2.5"/>'+
      '<circle cx="-18" cy="0" r="4" fill="'+acc+'"/><circle cx="18" cy="0" r="4" fill="'+acc+'"/>'+
      '<path d="M-18 0 L'+(c.on?"18 0":"13 -20")+'" stroke="#f0ad4e" stroke-width="3.4" stroke-linecap="round"/>';break;
   case "fuse":
    s+='<path d="M-44 0 L-20 0 M20 0 L44 0" stroke="'+col+'" stroke-width="2.5"/>'+
      '<rect x="-20" y="-9" width="40" height="18" rx="4" fill="#12262a" stroke="'+(c.blown?"#e0655a":"#f0ad4e")+'" stroke-width="2.2"/>'+
      (c.blown?'<path d="M-14 0 L-4 -5 M4 5 L14 0" stroke="#e0655a" stroke-width="2.4"/>'
              :'<path d="M-16 0 L16 0" stroke="#f0ad4e" stroke-width="2.2"/>');break;
   case "transistor":
    s+='<circle r="27" fill="#12262a" stroke="'+acc+'" stroke-width="2"/>'+
      '<path d="M-48 0 L-16 0 M-16 -18 L-16 18" stroke="'+col+'" stroke-width="2.6"/>'+
      '<path d="M-16 -10 L36 -42 M-16 10 L36 42" stroke="'+col+'" stroke-width="2.6"/>'+
      '<path d="M22 30 l12 10 l-14 1 Z" fill="'+acc+'"/>'+
      '<text x="-58" y="-8" font-size="13" font-weight="800" fill="#9fc4ba">B</text>'+
      '<text x="40" y="-44" font-size="13" font-weight="800" fill="#9fc4ba">C</text>'+
      '<text x="40" y="56" font-size="13" font-weight="800" fill="#9fc4ba">E</text>';break;
   case "ground":
    s+='<path d="M0 -34 L0 -6 M-20 -6 L20 -6 M-13 3 L13 3 M-6 12 L6 12" stroke="'+acc+'" stroke-width="3" stroke-linecap="round"/>';break;
   default:{ /* ammeter voltmeter motor buzzer */
    var letter=c.type==="ammeter"?"A":c.type==="voltmeter"?"V":c.type==="motor"?"M":"♪";
    s+=lead+'<circle r="19" fill="#e9f3f0" stroke="'+acc+'" stroke-width="2.4"/>'+
      '<text y="7" text-anchor="middle" font-size="17" font-weight="800" fill="#0b1d20">'+letter+'</text>';
    if(c.type==="motor"&&I>.01)s+='<circle r="26" fill="none" stroke="'+acc+'" stroke-width="2" stroke-dasharray="7 9" opacity=".85"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="'+Math.max(.25,1.4-I)+'" repeatCount="indefinite"/></circle>';
   }
  }
  return s;
}
function labelOf(c){
  var d=DEFS[c.type],t=L(d.ar,d.en);
  if(c.type==="switch")t+=" · "+(c.on?L("مغلق","closed"):L("مفتوح","open"));
  else if(c.type==="fuse"&&c.blown)t+=" · "+L("محترق","blown");
  else if(d.unit&&c.type!=="ammeter"&&c.type!=="voltmeter")t+=" · "+fmtSI(c.v,d.unit);
  if(c.type==="funcgen")t+=" · "+fmtSI(c.v2,"Hz");
  return t;
}
/* ---------- bench factory (reused by Circuit World + Power/Digital World) ---------- */
function createBench(rootEl,opts){
  var comps=[],wires=[],seq=1,sel=null,tool="select",wireFrom=null,running=true;
  var sol=null,simT=0,prevX=null,undoStack=[];
  var probeA=null,probeB=null,hist=[];
  var scope={vdiv:2,tdiv:0.005};
  rootEl.innerHTML=
   '<div class="b-tools">'+
   '<button type="button" class="run" data-a="run">'+L("التشغيل يعمل","Power on")+'</button>'+
   '<button type="button" data-tool="select" class="on">'+L("تحريك وتعديل","Move & edit")+'</button>'+
   '<button type="button" data-tool="wire">'+L("توصيل أسلاك","Wiring")+'</button>'+
   '<button type="button" data-tool="probeA">'+L("مجس CH1","Probe CH1")+'</button>'+
   '<button type="button" data-tool="probeB">'+L("مجس CH2","Probe CH2")+'</button>'+
   '<button type="button" data-tool="delete">'+L("حذف سلك","Delete wire")+'</button>'+
   '<button type="button" data-a="undo">'+L("تراجع","Undo")+'</button>'+
   '<button type="button" data-a="clear">'+L("لوحة جديدة","Clear board")+'</button>'+
   '<button type="button" data-a="save">'+L("تنزيل الدائرة","Download")+'</button></div>'+
   '<div class="b-msg" data-r="msg"></div>'+
   '<div class="b-layout"><div class="b-pal" data-r="pal"></div>'+
   '<div class="b-stagewrap"><div class="b-stage"><svg data-r="svg" viewBox="0 0 960 600" role="img" aria-label="'+
     L("لوحة بناء الدوائر","Circuit building board")+'"></svg></div>'+
   '<div class="b-reads" data-r="reads"></div>'+
   '<div class="b-scope"><h3>'+L("الأوسيلوسكوب — قناتان","Oscilloscope — dual channel")+'</h3>'+
   '<canvas data-r="scope" width="920" height="260"></canvas>'+
   '<div class="ctl"><label>CH1 V/div <select data-r="vdiv">'+
     [0.1,0.2,0.5,1,2,5].map(function(v){return '<option value="'+v+'"'+(v===2?" selected":"")+'>'+v+' V</option>';}).join("")+
   '</select></label><label>'+L("الزمن","Time")+'/div <select data-r="tdiv">'+
     [[0.0001,"0.1 ms"],[0.0005,"0.5 ms"],[0.001,"1 ms"],[0.005,"5 ms"],[0.01,"10 ms"],[0.05,"50 ms"],[0.1,"0.1 s"],[0.5,"0.5 s"]]
       .map(function(v){return '<option value="'+v[0]+'"'+(v[0]===0.005?" selected":"")+'>'+v[1]+'</option>';}).join("")+
   '</select></label><span class="small" data-r="scopemeas"></span></div></div>'+
   '</div></div><div class="b-panel" data-r="panel"></div>';
  var svg=rootEl.querySelector('[data-r="svg"]');
  var pal=rootEl.querySelector('[data-r="pal"]');
  var cats=opts.cats||Object.keys(CATS);
  pal.innerHTML=cats.map(function(cat){
    var items=Object.keys(DEFS).filter(function(k){return DEFS[k].cat===cat;});
    return '<div><div class="b-cat">'+L(CATS[cat][0],CATS[cat][1])+'</div><div class="b-palgrid">'+
      items.map(function(k){return '<button type="button" data-add="'+k+'"><span class="sym">'+DEFS[k].sym+
        '</span>'+L(DEFS[k].ar,DEFS[k].en)+'</button>';}).join("")+'</div></div>';
  }).join("");
  function snapshot(){undoStack.push(JSON.stringify({comps:comps,wires:wires,seq:seq}));
    if(undoStack.length>40)undoStack.shift();}
  function add(type,x,y,v,rot,v2){
    var d=DEFS[type];
    var c={id:seq++,type:type,x:x,y:y,rot:rot||0,v:(v!=null?v:d.v),
      v2:(v2!=null?v2:(d.v2!=null?d.v2:0)),on:true,wave:"sine",vc:0,il:0,blown:false};
    comps.push(c);return c;
  }
  function wire(a,pa,b,pb){wires.push({id:seq++,a:a,pa:pa,b:b,pb:pb});}
  function byId(id){return comps.find(function(c){return c.id===id;});}
  function resetSim(){simT=0;prevX=null;hist=[];
    comps.forEach(function(c){c.vc=0;c.il=0;});}
  function stepSim(steps){
    if(!running||!comps.length){sol=solveCircuit(comps,wires,simT,0.001,prevX);return;}
    var fg=comps.find(function(c){return c.type==="funcgen";});
    var dt=fg?1/((fg.v2||100)*240):0.00025;
    for(var i=0;i<steps;i++){
      simT+=dt;
      sol=solveCircuit(comps,wires,simT,dt,prevX);prevX=sol.x;
      var va=probeA&&sol.nodeV[probeA.id+":"+probeA.pin]!=null?sol.nodeV[probeA.id+":"+probeA.pin]:0;
      var vb=probeB&&sol.nodeV[probeB.id+":"+probeB.pin]!=null?sol.nodeV[probeB.id+":"+probeB.pin]:null;
      hist.push({t:simT,a:va,b:vb});
      if(hist.length>6000)hist.splice(0,hist.length-6000);
    }
  }
  function render(){
    var h='<defs><pattern id="g'+opts.id+'" width="30" height="30" patternUnits="userSpaceOnUse">'+
      '<path d="M30 0 L0 0 0 30" fill="none" stroke="rgba(140,210,198,.13)"/></pattern></defs>'+
      '<rect width="960" height="600" fill="url(#g'+opts.id+')"/>';
    wires.forEach(function(w){
      var a=byId(w.a),b=byId(w.b);if(!a||!b)return;
      var p=pinsOf(a)[w.pa],q=pinsOf(b)[w.pb],mx=(p.x+q.x)/2;
      var I=running&&sol?Math.abs(sol.I[w.a]||0):0,live=I>0.0005;
      var dur=Math.max(.25,Math.min(2.2,.09/Math.max(I,.004)));
      h+='<path d="M'+p.x+' '+p.y+' L'+mx+' '+p.y+' L'+mx+' '+q.y+' L'+q.x+' '+q.y+
        '" fill="none" stroke="'+(live?"#2fd4a7":"#7d99a3")+'" stroke-width="3"'+
        (live?' stroke-dasharray="8 7"><animate attributeName="stroke-dashoffset" from="30" to="0" dur="'+dur+'s" repeatCount="indefinite"/></path>':'/>');
      h+='<circle cx="'+mx+'" cy="'+p.y+'" r="3.4" fill="#2fd4a7"/><circle cx="'+mx+'" cy="'+q.y+'" r="3.4" fill="#2fd4a7"/>';
    });
    comps.forEach(function(c){
      h+='<g data-comp="'+c.id+'" transform="translate('+c.x+' '+c.y+')" style="cursor:grab">';
      if(sel===c.id)h+='<rect x="-56" y="-48" width="112" height="96" rx="14" fill="rgba(47,212,167,.10)" stroke="#2fd4a7" stroke-dasharray="6 5"/>';
      h+='<g transform="rotate('+c.rot+')">'+symSVG(c,running?sol:null)+'</g>';
      h+='<text y="62" text-anchor="middle" font-size="14.5" font-weight="700" fill="#a7c2bb">'+labelOf(c)+'</text>';
      if(running&&sol&&(c.type==="ammeter"||c.type==="voltmeter")){
        var val=c.type==="ammeter"?fmtSI(Math.abs(sol.I[c.id]||0),"A"):fmtSI(Math.abs(sol.V[c.id]||0),"V");
        h+='<rect x="-46" y="-80" width="92" height="27" rx="8" fill="#0f1b24" stroke="#2fd4a7"/>'+
           '<text y="-61" text-anchor="middle" font-size="15" font-weight="800" fill="#7dd3fc" direction="ltr">'+val+'</text>';
      }
      h+='</g>';
      pinsOf(c).forEach(function(p,i){
        var hot=wireFrom&&wireFrom.id===c.id&&wireFrom.pin===i;
        var pa=probeA&&probeA.id===c.id&&probeA.pin===i,pb=probeB&&probeB.id===c.id&&probeB.pin===i;
        h+='<circle data-pin="'+c.id+':'+i+'" cx="'+p.x+'" cy="'+p.y+'" r="'+(hot?11:8)+
          '" fill="'+(pa?"#f5c542":pb?"#6db3f2":hot?"#f0ad4e":"#0b1d20")+
          '" stroke="#2fd4a7" stroke-width="2.6" style="cursor:pointer"/>';
        if(pa||pb)h+='<text x="'+(p.x+12)+'" y="'+(p.y-12)+'" font-size="14" font-weight="800" fill="'+
          (pa?"#f5c542":"#6db3f2")+'">'+(pa?"CH1":"CH2")+'</text>';
      });
    });
    svg.innerHTML=h;
    renderPanel();renderReads();drawScope();
    var msg=rootEl.querySelector('[data-r="msg"]');
    if(sol&&sol.warn&&running){msg.textContent=sol.warn;msg.className="b-msg show warn";}
    else if(wireFrom){msg.textContent=L("دلوقتي اضغط على طرف المكوّن التاني عشان توصل السلك.","Now tap the other component's pin to connect the wire.");msg.className="b-msg show";}
    else if(tool==="probeA"||tool==="probeB"){msg.textContent=L("اضغط على أي طرف في الدائرة عشان تحط مجس الأوسيلوسكوب عليه.","Tap any pin to place the oscilloscope probe on it.");msg.className="b-msg show";}
    else msg.className="b-msg";
  }
  function renderReads(){
    var box=rootEl.querySelector('[data-r="reads"]'),items=[];
    comps.forEach(function(c){
      if(!sol)return;
      if(c.type==="ammeter")items.push([fmtSI(Math.abs(sol.I[c.id]||0),"A"),L("قراءة الأميتر","Ammeter")]);
      if(c.type==="voltmeter")items.push([fmtSI(Math.abs(sol.V[c.id]||0),"V"),L("قراءة الفولتميتر","Voltmeter")]);
      if(c.type==="led")items.push([fmtSI(Math.abs(sol.I[c.id]||0),"A"),L("تيار الليد","LED current")]);
      if(c.type==="lamp")items.push([fmtSI(Math.abs((sol.V[c.id]||0)*(sol.I[c.id]||0)),"W"),L("قدرة المصباح","Lamp power")]);
      if(c.type==="capacitor")items.push([fmtSI(sol.V[c.id]||0,"V"),L("جهد المكثف","Capacitor voltage")]);
      if(c.type==="transistor")items.push([fmtSI(sol.I[c.id]||0,"A"),L("تيار المجمع Ic","Collector current Ic")]);
      if(c.type==="battery"||c.type==="funcgen")items.push([fmtSI(Math.abs(sol.I[c.id]||0),"A"),L("تيار المصدر","Source current")]);
    });
    box.innerHTML=items.length?items.slice(0,8).map(function(it){
      return '<div class="b-read"><b dir="ltr">'+it[0]+'</b><span>'+it[1]+'</span></div>';}).join("")
      :'<div class="b-read"><span>'+L("ضيف أميتر أو فولتميتر عشان تشوف القراءات هنا.","Add an ammeter or voltmeter to see readings here.")+'</span></div>';
  }
  function renderPanel(){
    var p=rootEl.querySelector('[data-r="panel"]');
    var c=sel!=null?byId(sel):null;
    if(!c){
      p.innerHTML='<h3>'+L("ازاي تبني دايرتك؟","How to build your circuit")+'</h3><p class="small" style="line-height:1.9">'+
        L("١) اضغط مكوّن من المكتبة عشان ينزل على اللوحة. ٢) اسحبه لمكانه. ٣) اضغط على طرفه ثم طرف مكوّن آخر لتوصيل سلك. ٤) اضغط المكوّن لتعديل قيمته أو تدويره أو نسخه أو حذفه. ٥) حط مجس CH1 على أي عقدة وشوف الموجة على الأوسيلوسكوب. الحل لحظي بمحرك MNA ونيوتن مثل SPICE: الدايود والترانزستور والمكثف والملف يتصرفون بفيزيائهم الحقيقية.",
          "1) Tap a component in the library to drop it on the board. 2) Drag it into place. 3) Tap its pin, then another pin, to wire. 4) Tap a component to edit, rotate, duplicate or delete it. 5) Put the CH1 probe on any node and watch the oscilloscope. Solving is instant with an MNA + Newton engine like SPICE: diode, transistor, capacitor and inductor follow their real physics.")+'</p>';
      return;
    }
    var d=DEFS[c.type],html='<h3>'+L(d.ar,d.en)+'</h3><div class="row">';
    if(c.type==="switch")html+='<button type="button" data-act="toggle">'+(c.on?L("افتح المفتاح","Open switch"):L("اقفل المفتاح","Close switch"))+'</button>';
    if(c.type==="fuse"&&c.blown)html+='<button type="button" data-act="replace">'+L("استبدل الفيوز","Replace fuse")+'</button>';
    if(d.max>d.min)html+='<input type="range" data-r="val" min="'+d.min+'" max="'+d.max+'" step="'+d.step+'" value="'+c.v+'">'+
      '<input type="number" data-r="valn" dir="ltr" min="'+d.min+'" max="'+d.max+'" step="'+d.step+'" value="'+c.v+'"><b dir="ltr">'+d.unit+'</b>';
    if(d.v2max!=null)html+='<label class="small">'+L(d.v2ar,d.v2en)+'</label>'+
      '<input type="range" data-r="val2" min="'+d.v2min+'" max="'+d.v2max+'" step="'+d.v2step+'" value="'+c.v2+'">'+
      '<b dir="ltr">'+fmtSI(c.v2,d.v2unit)+'</b>';
    if(c.type==="funcgen")html+='<select data-r="wave">'+
      [["sine",L("جيبية","Sine")],["square",L("مربعة","Square")],["triangle",L("مثلثة","Triangle")]]
      .map(function(w){return '<option value="'+w[0]+'"'+(c.wave===w[0]?" selected":"")+'>'+w[1]+'</option>';}).join("")+'</select>';
    html+='<button type="button" data-act="rotate">'+L("دوّر ٩٠°","Rotate 90°")+'</button>'+
      '<button type="button" data-act="dup">'+L("انسخ","Duplicate")+'</button>'+
      '<button type="button" data-act="del">'+L("احذف","Delete")+'</button></div>';
    if(running&&sol&&c.type!=="ground"){
      html+='<p class="small" style="margin-top:10px" dir="ltr">V = '+fmtSI(Math.abs(sol.V[c.id]||0),"V")+
        ' · I = '+fmtSI(Math.abs(sol.I[c.id]||0),"A")+
        ' · P = '+fmtSI(Math.abs((sol.V[c.id]||0)*(sol.I[c.id]||0)),"W")+
        (c.type==="transistor"?' · Ib = '+fmtSI(sol.Ib||0,"A")+' · Vce = '+fmtSI(sol.Vce||0,"V"):'')+'</p>';
    }
    p.innerHTML=html;
    function bind(sel2,fn){var el=p.querySelector(sel2);if(el)el.addEventListener("input",function(){fn(el);});}
    bind('[data-r="val"]',function(el){c.v=parseFloat(el.value);stepSim(2);render();});
    bind('[data-r="val2"]',function(el){c.v2=parseFloat(el.value);stepSim(2);render();});
    var num=p.querySelector('[data-r="valn"]');
    if(num)num.addEventListener("change",function(){
      c.v=Math.max(d.min,Math.min(d.max,parseFloat(num.value)||d.v));stepSim(2);render();});
    var wv=p.querySelector('[data-r="wave"]');
    if(wv)wv.addEventListener("change",function(){c.wave=wv.value;resetSim();stepSim(30);render();});
    p.querySelectorAll("button[data-act]").forEach(function(b){
      b.onclick=function(){snapshot();
        if(b.dataset.act==="toggle")c.on=!c.on;
        else if(b.dataset.act==="replace")c.blown=false;
        else if(b.dataset.act==="rotate")c.rot=(c.rot+90)%360;
        else if(b.dataset.act==="dup"){var n=add(c.type,Math.min(860,c.x+90),Math.min(500,c.y+70),c.v,c.rot,c.v2);n.on=c.on;n.wave=c.wave;sel=n.id;}
        else if(b.dataset.act==="del"){comps=comps.filter(function(x){return x.id!==c.id;});
          wires=wires.filter(function(w){return w.a!==c.id&&w.b!==c.id;});sel=null;}
        stepSim(30);render();
      };});
  }
  function drawScope(){
    var cv=rootEl.querySelector('[data-r="scope"]');if(!cv)return;
    var ctx=cv.getContext("2d"),W=cv.width,H=cv.height;
    ctx.fillStyle="#050d0f";ctx.fillRect(0,0,W,H);
    ctx.strokeStyle="rgba(140,210,198,.16)";ctx.lineWidth=1;
    for(var i=0;i<=10;i++){ctx.beginPath();ctx.moveTo(W*i/10,0);ctx.lineTo(W*i/10,H);ctx.stroke();}
    for(var j=0;j<=8;j++){ctx.beginPath();ctx.moveTo(0,H*j/8);ctx.lineTo(W,H*j/8);ctx.stroke();}
    var win=scope.tdiv*10,t1=simT,t0=t1-win;
    /* trigger: last rising zero crossing of CH1 inside window */
    var startIdx=0;
    for(var k=hist.length-2;k>0;k--){
      if(hist[k].t<t0)break;
      if(hist[k].a<=0&&hist[k+1].a>0){startIdx=k;t0=hist[k].t;t1=t0+win;break;}
    }
    function plot(key,color){
      ctx.strokeStyle=color;ctx.lineWidth=3;ctx.beginPath();var started=false;
      for(var k2=0;k2<hist.length;k2++){
        var s=hist[k2];if(s.t<t0||s.t>t1||s[key]==null)continue;
        var x=(s.t-t0)/win*W,y=H/2-(s[key]/scope.vdiv)*(H/8);
        y=Math.max(2,Math.min(H-2,y));
        if(!started){ctx.moveTo(x,y);started=true;}else ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    if(probeA)plot("a","#f5c542");
    if(probeB)plot("b","#6db3f2");
    if(!probeA&&!probeB){
      ctx.fillStyle="#9fc4ba";ctx.font="700 17px sans-serif";ctx.textAlign="center";
      ctx.fillText(L("حط مجس CH1 على أي عقدة في الدائرة","Place the CH1 probe on any circuit node"),W/2,H/2);
    }
    /* measurements from history */
    var meas=rootEl.querySelector('[data-r="scopemeas"]');
    if(probeA&&hist.length>20){
      var vals=hist.filter(function(s){return s.t>=simT-win;}).map(function(s){return s.a;});
      if(vals.length>10){
        var mx=Math.max.apply(null,vals),mn=Math.min.apply(null,vals);
        var rms=Math.sqrt(vals.reduce(function(a,v){return a+v*v;},0)/vals.length);
        var cross=0;for(var k3=1;k3<vals.length;k3++)if(vals[k3-1]<=0&&vals[k3]>0)cross++;
        var freq=cross>0?cross/win:0;
        meas.textContent="CH1  Vpp="+fmtSI(mx-mn,"V")+" · Vrms="+fmtSI(rms,"V")+
          (freq?" · f≈"+fmtSI(freq,"Hz"):"");
        meas.setAttribute("dir","ltr");
      }
    }else meas.textContent="";
  }
  /* events */
  pal.addEventListener("click",function(e){
    var b=e.target.closest("button[data-add]");if(!b)return;snapshot();
    var n=comps.length;
    var c=add(b.dataset.add,320+(n%5)*95,200+Math.floor(n/5)%3*115);
    sel=c.id;stepSim(30);render();
  });
  rootEl.querySelectorAll("button[data-tool]").forEach(function(b){
    b.onclick=function(){tool=b.dataset.tool;wireFrom=null;
      rootEl.querySelectorAll("button[data-tool]").forEach(function(x){x.classList.toggle("on",x===b);});
      render();};
  });
  rootEl.querySelector('[data-a="run"]').onclick=function(){
    running=!running;
    this.textContent=running?L("التشغيل يعمل","Power on"):L("التشغيل متوقف","Power off");
    this.classList.toggle("off",!running);
    if(running)resetSim();
    stepSim(60);render();
  };
  rootEl.querySelector('[data-a="clear"]').onclick=function(){snapshot();
    comps=[];wires=[];sel=null;wireFrom=null;probeA=probeB=null;resetSim();stepSim(2);render();};
  rootEl.querySelector('[data-a="undo"]').onclick=function(){
    var s=undoStack.pop();if(!s)return;var d=JSON.parse(s);
    comps=d.comps;wires=d.wires;seq=d.seq;sel=null;resetSim();stepSim(30);render();};
  rootEl.querySelector('[data-a="save"]').onclick=function(){
    var data=JSON.stringify({app:"orbita-worlds",comps:comps,wires:wires},null,2);
    var a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([data],{type:"application/json"}));
    a.download="orbita-circuit.json";a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);},4000);};
  rootEl.querySelector('[data-r="vdiv"]').onchange=function(){scope.vdiv=parseFloat(this.value);drawScope();};
  rootEl.querySelector('[data-r="tdiv"]').onchange=function(){scope.tdiv=parseFloat(this.value);drawScope();};
  var drag=null;
  function pt(e){var r=svg.getBoundingClientRect();
    return{x:(e.clientX-r.left)/r.width*960,y:(e.clientY-r.top)/r.height*600};}
  svg.addEventListener("pointerdown",function(e){
    var pin=e.target.closest("[data-pin]");
    if(pin){
      var parts=pin.dataset.pin.split(":"),id=+parts[0],pi=+parts[1];
      if(tool==="probeA"){probeA={id:id,pin:pi};hist=[];stepSim(120);render();return;}
      if(tool==="probeB"){probeB={id:id,pin:pi};hist=[];stepSim(120);render();return;}
      if(tool==="delete"){snapshot();
        wires=wires.filter(function(w){return !((w.a===id&&w.pa===pi)||(w.b===id&&w.pb===pi));});
        stepSim(30);render();return;}
      if(!wireFrom){wireFrom={id:id,pin:pi};render();}
      else{
        if(wireFrom.id!==id){snapshot();
          var dup=wires.some(function(w){
            return (w.a===wireFrom.id&&w.pa===wireFrom.pin&&w.b===id&&w.pb===pi)||
                   (w.b===wireFrom.id&&w.pb===wireFrom.pin&&w.a===id&&w.pa===pi);});
          if(!dup)wire(wireFrom.id,wireFrom.pin,id,pi);
        }
        wireFrom=null;stepSim(30);render();
      }
      return;
    }
    var g=e.target.closest("[data-comp]");
    if(g){
      var c=byId(+g.dataset.comp);if(!c)return;sel=c.id;
      if(c.type==="switch"&&e.detail===2){c.on=!c.on;stepSim(30);render();return;}
      var p=pt(e);drag={id:c.id,dx:c.x-p.x,dy:c.y-p.y};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      render();return;
    }
    sel=null;wireFrom=null;render();
  });
  svg.addEventListener("pointermove",function(e){
    if(!drag)return;var c=byId(drag.id);if(!c)return;var p=pt(e);
    c.x=Math.max(60,Math.min(900,Math.round((p.x+drag.dx)/10)*10));
    c.y=Math.max(60,Math.min(540,Math.round((p.y+drag.dy)/10)*10));
    render();
  });
  svg.addEventListener("pointerup",function(){drag=null;});
  var frame=0;
  (function loop(){
    requestAnimationFrame(loop);
    var scr=rootEl.closest(".screen");
    if(!scr||!scr.classList.contains("on")||!running)return;
    stepSim(90);
    frame++;
    if(frame%3===0)render();else drawScope();
  })();
  return{
    load:function(buildFn){comps=[];wires=[];seq=1;sel=null;wireFrom=null;probeA=probeB=null;
      var api={add:add,wire:wire,probe:function(id,pin,ch){if(ch===2)probeB={id:id,pin:pin};else probeA={id:id,pin:pin};},
        scope:function(vd,td){scope.vdiv=vd;scope.tdiv=td;
          rootEl.querySelector('[data-r="vdiv"]').value=String(vd);
          rootEl.querySelector('[data-r="tdiv"]').value=String(td);}};
      buildFn(api);resetSim();stepSim(241);render();},
    state:function(){return{comps:comps,wires:wires,sol:sol,byType:function(t){
      return comps.filter(function(c){return c.type===t;});}};},
    refresh:function(){stepSim(127);render();}
  };
}
W2.createBench=createBench;
})();
