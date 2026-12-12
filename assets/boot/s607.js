
"use strict";
/* ===== Circuit World v1: build, wire, solve, measure ===== */
(function(){
  function L(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
  var DEFS={
    battery:{ar:"بطارية",en:"Battery",sym:"⊣⊢",v:9,unit:"V",min:1,max:24,step:.5},
    ac:{ar:"مصدر متردد",en:"AC source",sym:"~",v:12,unit:"V",min:1,max:24,step:.5},
    resistor:{ar:"مقاومة",en:"Resistor",sym:"Ω",v:220,unit:"Ω",min:10,max:10000,step:10},
    led:{ar:"ليد LED",en:"LED",sym:"▶|",v:2,unit:"V",min:1.6,max:3.4,step:.1},
    lamp:{ar:"مصباح",en:"Lamp",sym:"⊗",v:60,unit:"Ω",min:10,max:500,step:5},
    switch:{ar:"مفتاح",en:"Switch",sym:"╱",v:1,unit:"",min:0,max:1,step:1},
    capacitor:{ar:"مكثف",en:"Capacitor",sym:"⊣⊢",v:100,unit:"µF",min:1,max:1000,step:1},
    diode:{ar:"دايود",en:"Diode",sym:"▶|",v:.7,unit:"V",min:.3,max:1.2,step:.05},
    ammeter:{ar:"أميتر",en:"Ammeter",sym:"A",v:0,unit:"A",min:0,max:0,step:1},
    voltmeter:{ar:"فولتميتر",en:"Voltmeter",sym:"V",v:0,unit:"V",min:0,max:0,step:1},
    motor:{ar:"محرك",en:"Motor",sym:"M",v:20,unit:"Ω",min:5,max:200,step:1},
    buzzer:{ar:"جرس",en:"Buzzer",sym:"♪",v:50,unit:"Ω",min:10,max:200,step:5},
    ground:{ar:"أرضي",en:"Ground",sym:"⏚",v:0,unit:"",min:0,max:0,step:1}
  };
  var comps=[],wires=[],seq=1,sel=null,tool="select",wireFrom=null,running=true,sol=null,msgTimer=null;
  function add(type,x,y,v,rot){
    var c={id:seq++,type:type,x:x,y:y,rot:rot||0,v:(v!=null?v:DEFS[type].v),on:true};
    comps.push(c);return c;
  }
  function wire(a,pa,b,pb){wires.push({id:seq++,a:a,pa:pa,b:b,pb:pb});}
  function example(kind){
    comps=[];wires=[];sel=null;wireFrom=null;seq=1;
    if(kind==="parallel"){
      var b=add("battery",180,300,9,90),s=add("switch",180,120);
      var r1=add("resistor",480,140,220),l1=add("led",760,140);
      var r2=add("resistor",480,300,470),l2=add("led",760,300);
      var a=add("ammeter",480,470),g=add("ground",180,470);
      wire(b.id,0,s.id,0);wire(s.id,1,r1.id,0);wire(r1.id,1,l1.id,0);
      wire(s.id,1,r2.id,0);wire(r2.id,1,l2.id,0);
      wire(l1.id,1,a.id,1);wire(l2.id,1,a.id,1);wire(a.id,0,b.id,1);wire(b.id,1,g.id,0);
    }else if(kind==="divider"){
      var b2=add("battery",180,300,12,90),r3=add("resistor",470,150,1000),r4=add("resistor",470,330,2000,90);
      var vm=add("voltmeter",720,330,0,90),g2=add("ground",180,480);
      wire(b2.id,0,r3.id,0);wire(r3.id,1,r4.id,0);wire(r4.id,1,b2.id,1);
      wire(r3.id,1,vm.id,0);wire(vm.id,1,b2.id,1);wire(b2.id,1,g2.id,0);
    }else if(kind==="ac"){
      var ac=add("ac",180,300,12,90),r5=add("resistor",470,150,330),lm=add("lamp",740,150);
      var vm2=add("voltmeter",740,380,0,90),g3=add("ground",180,480);
      wire(ac.id,0,r5.id,0);wire(r5.id,1,lm.id,0);wire(lm.id,1,ac.id,1);
      wire(lm.id,0,vm2.id,0);wire(vm2.id,1,ac.id,1);wire(ac.id,1,g3.id,0);
    }else{
      var bb=add("battery",180,320,9,90),sw=add("switch",180,130);
      var rr=add("resistor",470,130,220),led=add("led",740,130);
      var am=add("ammeter",740,360,0,90),gg=add("ground",180,490);
      wire(bb.id,0,sw.id,0);wire(sw.id,1,rr.id,0);wire(rr.id,1,led.id,0);
      wire(led.id,1,am.id,0);wire(am.id,1,bb.id,1);wire(bb.id,1,gg.id,0);
    }
    solve();render();
  }
  function pins(c){
    if(c.type==="ground")return[{x:c.x,y:c.y-34}];
    var dx=44,dy=0;
    if(c.rot===90){dx=0;dy=44;}else if(c.rot===180){dx=-44;}else if(c.rot===270){dx=0;dy=-44;}
    return[{x:c.x-dx,y:c.y-dy},{x:c.x+dx,y:c.y+dy}];
  }
  function byId(id){return comps.find(function(c){return c.id===id;});}
  /* ---- DC nodal solver (MNA) ---- */
  function solve(){
    sol={V:{},I:{},warn:""};
    if(!running||!comps.length)return sol;
    var parent={};
    function find(k){parent[k]=parent[k]||k;return parent[k]===k?k:(parent[k]=find(parent[k]));}
    function uni(a,b){parent[find(a)]=find(b);}
    comps.forEach(function(c){pins(c).forEach(function(p,i){find(c.id+":"+i);});});
    wires.forEach(function(w){uni(w.a+":"+w.pa,w.b+":"+w.pb);});
    var gnd=null;
    comps.forEach(function(c){if(c.type==="ground")gnd=find(c.id+":0");});
    if(!gnd)comps.forEach(function(c){if(!gnd&&(c.type==="battery"||c.type==="ac"))gnd=find(c.id+":1");});
    var nodes={},list=[];
    comps.forEach(function(c){pins(c).forEach(function(p,i){
      var r=find(c.id+":"+i);
      if(r!==gnd&&!(r in nodes)){nodes[r]=list.length;list.push(r);}
    });});
    function node(c,i){var r=find(c.id+":"+i);return r===gnd?-1:nodes[r];}
    var vsrc=comps.filter(function(c){return c.type==="battery"||c.type==="ac";});
    var N=list.length,M=vsrc.length,S=N+M;
    if(!S)return sol;
    function build(ledOn){
      var A=[],z=[],i,j;
      for(i=0;i<S;i++){A.push(new Array(S).fill(0));z.push(0);}
      function stampR(a,b,R){
        var g=1/Math.max(R,1e-6);
        if(a>=0)A[a][a]+=g;if(b>=0)A[b][b]+=g;
        if(a>=0&&b>=0){A[a][b]-=g;A[b][a]-=g;}
      }
      comps.forEach(function(c){
        var a=node(c,0),b=c.type==="ground"?-1:node(c,1);
        if(c.type==="resistor"||c.type==="lamp"||c.type==="motor"||c.type==="buzzer")stampR(a,b,c.v);
        else if(c.type==="switch")stampR(a,b,c.on?0.01:1e9);
        else if(c.type==="ammeter")stampR(a,b,0.01);
        else if(c.type==="voltmeter")stampR(a,b,1e6);
        else if(c.type==="capacitor")stampR(a,b,1e9);
        else if(c.type==="led"||c.type==="diode"){
          if(ledOn[c.id]){stampR(a,b,c.type==="led"?12:5);
            var g=1/(c.type==="led"?12:5);
            if(a>=0)z[a]+=g*c.v;if(b>=0)z[b]-=g*c.v;
          }else stampR(a,b,1e8);
        }
      });
      vsrc.forEach(function(c,k){
        var a=node(c,0),b=node(c,1),row=N+k;
        if(a>=0){A[a][row]+=1;A[row][a]+=1;}
        if(b>=0){A[b][row]-=1;A[row][b]-=1;}
        z[row]=c.v;
      });
      /* tiny leakage so floating nodes stay solvable */
      for(i=0;i<N;i++)A[i][i]+=1e-9;
      return{A:A,z:z};
    }
    function gauss(A,z){
      var n=z.length,x=new Array(n).fill(0),i,j,k;
      for(i=0;i<n;i++){
        var piv=i;for(k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[piv][i]))piv=k;
        if(Math.abs(A[piv][i])<1e-12)continue;
        var t=A[i];A[i]=A[piv];A[piv]=t;var tz=z[i];z[i]=z[piv];z[piv]=tz;
        for(k=i+1;k<n;k++){var f=A[k][i]/A[i][i];for(j=i;j<n;j++)A[k][j]-=f*A[i][j];z[k]-=f*z[i];}
      }
      for(i=n-1;i>=0;i--){
        if(Math.abs(A[i][i])<1e-12){x[i]=0;continue;}
        var s=z[i];for(j=i+1;j<n;j++)s-=A[i][j]*x[j];x[i]=s/A[i][i];
      }
      return x;
    }
    var ledOn={};comps.forEach(function(c){if(c.type==="led"||c.type==="diode")ledOn[c.id]=true;});
    var x=null;
    for(var iter=0;iter<6;iter++){
      var sys=build(ledOn);x=gauss(sys.A,sys.z);
      var changed=false;
      comps.forEach(function(c){
        if(c.type!=="led"&&c.type!=="diode")return;
        var a=node(c,0),b=node(c,1);
        var va=a>=0?x[a]:0,vb=b>=0?x[b]:0;
        var should=(va-vb)>c.v*0.85;
        if(should!==ledOn[c.id]){ledOn[c.id]=should;changed=true;}
      });
      if(!changed)break;
    }
    function volt(c,i){var nd=node(c,i);return nd>=0?x[nd]:0;}
    comps.forEach(function(c){
      if(c.type==="ground"){sol.V[c.id]=0;sol.I[c.id]=0;return;}
      var va=volt(c,0),vb=volt(c,1),dv=va-vb,I=0;
      sol.V[c.id]=dv;
      if(c.type==="resistor"||c.type==="lamp"||c.type==="motor"||c.type==="buzzer")I=dv/c.v;
      else if(c.type==="switch")I=c.on?dv/0.01:0;
      else if(c.type==="ammeter")I=dv/0.01;
      else if(c.type==="voltmeter")I=dv/1e6;
      else if(c.type==="led"||c.type==="diode")I=ledOn[c.id]?Math.max(0,(dv-c.v)/(c.type==="led"?12:5)):0;
      else if(c.type==="battery"||c.type==="ac"){
        var k=vsrc.indexOf(c);I=k>=0?-x[N+k]:0;
      }
      sol.I[c.id]=I;
      if(Math.abs(I)>5&&c.type!=="battery"&&c.type!=="ac")
        sol.warn=L("تنبيه: تيار عالٍ جدًا — غالبًا قصر في الدائرة (سلك مباشر على المصدر).",
                   "Warning: very high current — probably a short circuit across the source.");
    });
    return sol;
  }
  function fmt(v,u){
    if(!isFinite(v))return"—";
    var a=Math.abs(v),s;
    if(a!==0&&a<0.001)s=(v*1000).toFixed(2)+" m"+u;
    else if(a<1)s=v.toFixed(3)+" "+u;
    else if(a<100)s=v.toFixed(2)+" "+u;
    else s=v.toFixed(0)+" "+u;
    return s;
  }
  /* ---- drawing ---- */
  function sym(c){
    var I=sol?Math.abs(sol.I[c.id]||0):0;
    var glow=0;
    if(c.type==="led")glow=Math.min(1,I/0.03);
    if(c.type==="lamp")glow=Math.min(1,(sol?Math.abs((sol.V[c.id]||0)*I):0)/1.2);
    var col="#d7e6e1",acc="#2fd4a7";
    var s="";
    if(glow>0.03)s+='<circle r="'+(30+22*glow)+'" fill="#f5c542" opacity="'+(0.28*glow)+'"/>';
    if(c.type==="battery"||c.type==="ac"){
      s+='<rect x="-30" y="-24" width="60" height="48" rx="9" fill="#12262a" stroke="'+acc+'" stroke-width="2"/>'+
         '<text y="7" text-anchor="middle" font-size="19" font-weight="800" fill="'+acc+'">'+(c.type==="ac"?"~":"⊣⊢")+'</text>';
    }else if(c.type==="resistor"){
      s+='<path d="M-44 0 L-30 0 L-24 -11 L-12 11 L0 -11 L12 11 L24 -11 L30 0 L44 0" fill="none" stroke="#f0ad4e" stroke-width="3" stroke-linejoin="round"/>';
    }else if(c.type==="led"||c.type==="diode"){
      s+='<path d="M-44 0 L-12 0 M12 0 L44 0" stroke="'+col+'" stroke-width="2.5"/>'+
         '<path d="M-12 -13 L-12 13 L12 0 Z" fill="'+(glow>0.03?"#ffd75e":"#163036")+'" stroke="'+(c.type==="led"?"#ffd75e":col)+'" stroke-width="2"/>'+
         '<path d="M12 -13 L12 13" stroke="'+col+'" stroke-width="3"/>';
      if(c.type==="led"&&glow>0.03)s+='<path d="M6 -20 l7 -8 M14 -14 l9 -5" stroke="#ffd75e" stroke-width="2.4" stroke-linecap="round"/>';
    }else if(c.type==="lamp"){
      s+='<path d="M-44 0 L-17 0 M17 0 L44 0" stroke="'+col+'" stroke-width="2.5"/>'+
         '<circle r="17" fill="'+(glow>0.03?"#ffe9a8":"#163036")+'" stroke="#f5c542" stroke-width="2.4"/>'+
         '<path d="M-11 -11 L11 11 M11 -11 L-11 11" stroke="#8a6a3a" stroke-width="2"/>';
    }else if(c.type==="switch"){
      s+='<path d="M-44 0 L-18 0 M18 0 L44 0" stroke="'+col+'" stroke-width="2.5"/>'+
         '<circle cx="-18" cy="0" r="4" fill="'+acc+'"/><circle cx="18" cy="0" r="4" fill="'+acc+'"/>'+
         '<path d="M-18 0 L'+(c.on?"18 0":"13 -20")+'" stroke="#f0ad4e" stroke-width="3.4" stroke-linecap="round"/>';
    }else if(c.type==="capacitor"){
      s+='<path d="M-44 0 L-7 0 M7 0 L44 0" stroke="'+col+'" stroke-width="2.5"/>'+
         '<path d="M-7 -17 L-7 17 M7 -17 L7 17" stroke="#6db3f2" stroke-width="3.4"/>';
    }else if(c.type==="ammeter"||c.type==="voltmeter"||c.type==="motor"||c.type==="buzzer"){
      var letter=c.type==="ammeter"?"A":c.type==="voltmeter"?"V":c.type==="motor"?"M":"♪";
      var spin=c.type==="motor"&&I>0.01;
      s+='<path d="M-44 0 L-19 0 M19 0 L44 0" stroke="'+col+'" stroke-width="2.5"/>'+
         '<circle r="19" fill="#e9f3f0" stroke="'+acc+'" stroke-width="2.4"/>'+
         '<text y="7" text-anchor="middle" font-size="17" font-weight="800" fill="#0b1d20">'+letter+'</text>';
      if(spin)s+='<circle r="26" fill="none" stroke="'+acc+'" stroke-width="2" stroke-dasharray="7 9" opacity=".8"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1.1s" repeatCount="indefinite"/></circle>';
    }else if(c.type==="ground"){
      s+='<path d="M0 -34 L0 -6 M-20 -6 L20 -6 M-13 3 L13 3 M-6 12 L6 12" stroke="'+acc+'" stroke-width="3" stroke-linecap="round"/>';
    }
    return s;
  }
  function label(c){
    var d=DEFS[c.type],t=L(d.ar,d.en);
    if(c.type==="switch")t+=" · "+(c.on?L("مغلق","closed"):L("مفتوح","open"));
    else if(d.unit)t+=" · "+fmt(c.v,d.unit);
    return t;
  }
  var root=null;
  function render(){
    if(!root)return;
    var svg=root.querySelector("#cwSvg");if(!svg)return;
    var h='<defs><pattern id="cwGrid" width="30" height="30" patternUnits="userSpaceOnUse">'+
      '<path d="M30 0 L0 0 0 30" fill="none" stroke="rgba(140,210,198,.13)" stroke-width="1"/></pattern></defs>'+
      '<rect width="960" height="600" fill="url(#cwGrid)"/>';
    wires.forEach(function(w){
      var a=byId(w.a),b=byId(w.b);if(!a||!b)return;
      var p=pins(a)[w.pa],q=pins(b)[w.pb];
      var mx=(p.x+q.x)/2;
      var live=running&&sol&&Math.abs(sol.I[w.a]||0)>0.0005;
      h+='<path d="M'+p.x+' '+p.y+' L'+mx+' '+p.y+' L'+mx+' '+q.y+' L'+q.x+' '+q.y+
        '" fill="none" stroke="'+(live?"#2fd4a7":"#7d99a3")+'" stroke-width="3" '+
        (live?'stroke-dasharray="8 7"><animate attributeName="stroke-dashoffset" from="30" to="0" dur="0.7s" repeatCount="indefinite"/></path>':'/>');
      h+='<circle cx="'+mx+'" cy="'+p.y+'" r="3.4" fill="#2fd4a7"/><circle cx="'+mx+'" cy="'+q.y+'" r="3.4" fill="#2fd4a7"/>';
    });
    comps.forEach(function(c){
      var isSel=sel===c.id;
      h+='<g data-comp="'+c.id+'" transform="translate('+c.x+' '+c.y+')" style="cursor:grab">';
      if(isSel)h+='<rect x="-52" y="-42" width="104" height="84" rx="14" fill="rgba(47,212,167,.10)" stroke="#2fd4a7" stroke-width="1.6" stroke-dasharray="6 5"/>';
      h+='<g transform="rotate('+c.rot+')">'+sym(c)+'</g>';
      h+='<text y="56" text-anchor="middle" font-size="14.5" font-weight="700" fill="#a7c2bb">'+label(c)+'</text>';
      if(running&&sol&&(c.type==="ammeter"||c.type==="voltmeter")){
        var val=c.type==="ammeter"?fmt(sol.I[c.id]||0,"A"):fmt(Math.abs(sol.V[c.id]||0),"V");
        h+='<rect x="-42" y="-72" width="84" height="26" rx="8" fill="#0f1b24" stroke="#2fd4a7"/>'+
           '<text y="-54" text-anchor="middle" font-size="15" font-weight="800" fill="#7dd3fc" direction="ltr">'+val+'</text>';
      }
      h+='</g>';
      pins(c).forEach(function(p,i){
        var hot=wireFrom&&wireFrom.id===c.id&&wireFrom.pin===i;
        h+='<circle data-pin="'+c.id+':'+i+'" cx="'+p.x+'" cy="'+p.y+'" r="'+(hot?10:7.5)+
          '" fill="'+(hot?"#f0ad4e":"#0b1d20")+'" stroke="#2fd4a7" stroke-width="2.6" style="cursor:pointer"/>';
      });
    });
    if(wireFrom){
      var fc=byId(wireFrom.id);
      if(fc){var fp=pins(fc)[wireFrom.pin];
        h+='<circle cx="'+fp.x+'" cy="'+fp.y+'" r="16" fill="none" stroke="#f0ad4e" stroke-width="2"><animate attributeName="r" values="11;19;11" dur="1s" repeatCount="indefinite"/></circle>';}
    }
    svg.innerHTML=h;
    renderPanel();renderReads();drawScope();
    var msg=root.querySelector("#cwMsg");
    if(sol&&sol.warn){msg.textContent=sol.warn;msg.className="cw-msg show warn";}
    else if(wireFrom){msg.textContent=L("دلوقتي اضغط على طرف المكوّن التاني عشان توصل السلك.","Now tap the other component's pin to connect the wire.");msg.className="cw-msg show";}
    else msg.className="cw-msg";
  }
  function renderPanel(){
    var p=root.querySelector("#cwPanel");if(!p)return;
    var c=sel!=null?byId(sel):null;
    if(!c){
      p.innerHTML='<h3>'+L("ازاي تبني دايرتك؟","How to build your circuit")+'</h3><p class="small" style="line-height:1.85">'+
        L("١) اضغط مكوّن من اللوحة عشان ينزل على الشبكة. ٢) اسحبه لمكانه. ٣) اضغط على طرفه (الدايرة الخضرا) وبعدين طرف مكوّن تاني عشان توصل سلك. ٤) اضغط المكوّن نفسه عشان تعدّل قيمته أو تدوّره أو تحذفه. الدائرة بتتحل لحظيًا والأميتر والفولتميتر بيقرأوا على طول.",
          "1) Tap a component to drop it on the grid. 2) Drag it into place. 3) Tap its pin (the green circle), then another pin, to wire them. 4) Tap a component to edit its value, rotate or delete it. The circuit solves instantly and the meters read live.")+'</p>';
      return;
    }
    var d=DEFS[c.type];
    var html='<h3>'+L(d.ar,d.en)+'</h3><div class="row">';
    if(c.type==="switch"){
      html+='<button type="button" data-act="toggle">'+(c.on?L("افتح المفتاح","Open switch"):L("اقفل المفتاح","Close switch"))+'</button>';
    }else if(d.max>d.min){
      html+='<input type="range" id="cwVal" min="'+d.min+'" max="'+d.max+'" step="'+d.step+'" value="'+c.v+'">'+
        '<input type="number" id="cwValN" dir="ltr" min="'+d.min+'" max="'+d.max+'" step="'+d.step+'" value="'+c.v+'">'+
        '<b dir="ltr">'+d.unit+'</b>';
    }
    html+='<button type="button" data-act="rotate">'+L("دوّر ٩٠°","Rotate 90°")+'</button>'+
      '<button type="button" data-act="dup">'+L("انسخ","Duplicate")+'</button>'+
      '<button type="button" data-act="del">'+L("احذف","Delete")+'</button></div>';
    if(running&&sol&&c.type!=="ground"){
      html+='<p class="small" style="margin-top:8px" dir="ltr">V = '+fmt(Math.abs(sol.V[c.id]||0),"V")+
        ' &nbsp;·&nbsp; I = '+fmt(Math.abs(sol.I[c.id]||0),"A")+
        ' &nbsp;·&nbsp; P = '+fmt(Math.abs((sol.V[c.id]||0)*(sol.I[c.id]||0)),"W")+'</p>';
    }
    p.innerHTML=html;
    var rng=p.querySelector("#cwVal"),num=p.querySelector("#cwValN");
    function setV(v){c.v=Math.max(d.min,Math.min(d.max,parseFloat(v)||d.v));solve();render();}
    if(rng)rng.addEventListener("input",function(){setV(rng.value);});
    if(num)num.addEventListener("change",function(){setV(num.value);});
    p.querySelectorAll("button[data-act]").forEach(function(b){
      b.onclick=function(){
        if(b.dataset.act==="toggle")c.on=!c.on;
        else if(b.dataset.act==="rotate")c.rot=(c.rot+90)%360;
        else if(b.dataset.act==="dup"){var n=add(c.type,Math.min(880,c.x+90),Math.min(520,c.y+70),c.v,c.rot);n.on=c.on;sel=n.id;}
        else if(b.dataset.act==="del"){
          comps=comps.filter(function(x){return x.id!==c.id;});
          wires=wires.filter(function(w){return w.a!==c.id&&w.b!==c.id;});sel=null;
        }
        solve();render();
      };
    });
  }
  function renderReads(){
    var box=root.querySelector("#cwReads");if(!box)return;
    var items=[];
    comps.forEach(function(c){
      if(c.type==="ammeter")items.push([fmt(sol?sol.I[c.id]||0:0,"A"),L("قراءة الأميتر","Ammeter reading")]);
      if(c.type==="voltmeter")items.push([fmt(sol?Math.abs(sol.V[c.id]||0):0,"V"),L("قراءة الفولتميتر","Voltmeter reading")]);
      if(c.type==="led")items.push([fmt(sol?Math.abs(sol.I[c.id]||0):0,"A"),L("تيار الليد","LED current")]);
      if(c.type==="lamp")items.push([fmt(sol?Math.abs((sol.V[c.id]||0)*(sol.I[c.id]||0)):0,"W"),L("قدرة المصباح","Lamp power")]);
      if(c.type==="capacitor")items.push([fmt(sol?Math.abs(sol.V[c.id]||0):0,"V"),L("جهد المكثف المشحون","Capacitor voltage")]);
    });
    box.innerHTML=items.length?items.map(function(it){
      return '<div class="cw-read"><b dir="ltr">'+it[0]+'</b><span>'+it[1]+'</span></div>';
    }).join(""):'<div class="cw-read"><span>'+L("ضيف أميتر أو فولتميتر عشان تشوف القراءات هنا.","Add an ammeter or voltmeter to see readings here.")+'</span></div>';
  }
  function drawScope(){
    var cv=root.querySelector("#cwScope");if(!cv)return;
    var ctx=cv.getContext("2d"),W=cv.width,H=cv.height;
    ctx.fillStyle="#071114";ctx.fillRect(0,0,W,H);
    ctx.strokeStyle="rgba(140,210,198,.18)";ctx.lineWidth=1;
    for(var i=1;i<10;i++){ctx.beginPath();ctx.moveTo(W*i/10,0);ctx.lineTo(W*i/10,H);ctx.stroke();}
    for(var j=1;j<6;j++){ctx.beginPath();ctx.moveTo(0,H*j/6);ctx.lineTo(W,H*j/6);ctx.stroke();}
    var ac=comps.find(function(c){return c.type==="ac";});
    var amp=0,label=L("إشارة مستمرة DC","DC signal");
    if(ac&&running){amp=ac.v;label=L("موجة المصدر المتردد — القمة ","AC source wave — peak ")+fmt(amp,"V");}
    else{
      var vm=comps.find(function(c){return c.type==="voltmeter";});
      var dc=vm&&sol?Math.abs(sol.V[vm.id]||0):(comps.find(function(c){return c.type==="battery";})||{}).v||0;
      amp=running?dc:0;label=L("جهد مستمر ","DC level ")+fmt(amp,"V");
    }
    var scale=Math.min(1,amp/24),mid=H/2,ph=Date.now()/280;
    ctx.strokeStyle="#2fd4a7";ctx.lineWidth=3;ctx.beginPath();
    for(var x=0;x<=W;x+=3){
      var y=ac&&running?mid-Math.sin(x/W*Math.PI*4+ph)*mid*0.82*scale:mid-mid*0.82*scale;
      if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.stroke();
    ctx.fillStyle="#a7c2bb";ctx.font="700 15px sans-serif";ctx.textAlign="right";
    ctx.fillText(label,W-12,24);
  }
  setInterval(function(){if(root&&root.classList.contains("on")&&comps.some(function(c){return c.type==="ac";}))drawScope();},90);
  /* ---- build the screen ---- */
  function build(){
    if(document.getElementById("scr-circuit"))return;
    var sec=document.createElement("section");
    sec.className="screen";sec.id="scr-circuit";
    sec.innerHTML='<div class="wrap">'+
      '<div class="cw-head"><button class="backbtn" type="button" id="cwBack" aria-label="رجوع">→</button>'+
      '<h2>'+L("عالم الدوائر الكهربائية","Circuit World")+'</h2>'+
      '<span class="cw-badge">'+L("معاينة — قريبًا ضمن الباقة المدفوعة","Preview — soon in the paid bundle")+'</span></div>'+
      '<p class="cw-sub">'+L("ابنِ دايرتك بنفسك: مكونات حقيقية، أسلاك، أميتر وفولتميتر وأوسيلوسكوب، وحلّ لحظي لجهود وتيارات كل مكوّن.",
        "Build your own circuit: real components, wires, ammeter, voltmeter and oscilloscope, with instant solving of every voltage and current.")+'</p>'+
      '<div class="cw-tools">'+
      '<button type="button" id="cwRun" class="cw-run">'+L("التشغيل يعمل","Power on")+'</button>'+
      '<button type="button" data-tool="select" class="on">'+L("تحريك وتعديل","Move & edit")+'</button>'+
      '<button type="button" data-tool="wire">'+L("توصيل أسلاك","Wiring")+'</button>'+
      '<button type="button" data-tool="delete">'+L("حذف سلك","Delete wire")+'</button>'+
      '<button type="button" id="cwClear">'+L("لوحة جديدة","Clear board")+'</button>'+
      '<button type="button" id="cwSave">'+L("تنزيل الدائرة","Download circuit")+'</button>'+
      '</div>'+
      '<div class="cw-layout"><div class="cw-pal" id="cwPal"></div>'+
      '<div><div class="cw-stage"><div class="cw-msg" id="cwMsg"></div>'+
      '<svg id="cwSvg" viewBox="0 0 960 600" role="img" aria-label="'+L("لوحة بناء الدوائر","Circuit building board")+'"></svg></div>'+
      '<div class="cw-reads" id="cwReads"></div>'+
      '<div class="cw-scope"><h3>'+L("الأوسيلوسكوب","Oscilloscope")+'</h3><canvas id="cwScope" width="900" height="240"></canvas></div>'+
      '</div></div>'+
      '<div class="cw-panel" id="cwPanel"></div>'+
      '<div class="cw-examples"><b style="align-self:center">'+L("أمثلة جاهزة:","Ready examples:")+'</b>'+
      '<button type="button" data-ex="led">'+L("ليد بمقاومة حماية","LED with protection resistor")+'</button>'+
      '<button type="button" data-ex="parallel">'+L("فرعان على التوازي","Two parallel branches")+'</button>'+
      '<button type="button" data-ex="divider">'+L("مقسم جهد","Voltage divider")+'</button>'+
      '<button type="button" data-ex="ac">'+L("مصدر متردد ومصباح","AC source and lamp")+'</button></div>'+
      '</div>';
    document.body.appendChild(sec);
    root=sec;
    var pal=sec.querySelector("#cwPal");
    pal.innerHTML=Object.keys(DEFS).map(function(k){
      var d=DEFS[k];
      return '<button type="button" data-add="'+k+'"><span class="cw-sym">'+d.sym+'</span>'+L(d.ar,d.en)+'</button>';
    }).join("");
    pal.addEventListener("click",function(e){
      var b=e.target.closest("button[data-add]");if(!b)return;
      var n=comps.length;
      var c=add(b.dataset.add,300+(n%5)*90,190+Math.floor(n/5)%3*110);
      sel=c.id;solve();render();
    });
    sec.querySelector("#cwBack").onclick=function(){if(typeof showScreen==="function")showScreen("scr-home");};
    sec.querySelectorAll("button[data-tool]").forEach(function(b){
      b.onclick=function(){
        tool=b.dataset.tool;wireFrom=null;
        sec.querySelectorAll("button[data-tool]").forEach(function(x){x.classList.toggle("on",x===b);});
        render();
      };
    });
    sec.querySelector("#cwRun").onclick=function(){
      running=!running;
      this.textContent=running?L("التشغيل يعمل","Power on"):L("التشغيل متوقف","Power off");
      this.classList.toggle("off",!running);
      solve();render();
    };
    sec.querySelector("#cwClear").onclick=function(){comps=[];wires=[];sel=null;wireFrom=null;solve();render();};
    sec.querySelector("#cwSave").onclick=function(){
      var data=JSON.stringify({app:"orbita-circuit-world",comps:comps,wires:wires},null,2);
      var a=document.createElement("a");
      a.href=URL.createObjectURL(new Blob([data],{type:"application/json"}));
      a.download="orbita-circuit.json";a.click();
      setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
    };
    sec.querySelectorAll("button[data-ex]").forEach(function(b){
      b.onclick=function(){example(b.dataset.ex);};
    });
    var svg=sec.querySelector("#cwSvg"),drag=null;
    function pt(e){
      var r=svg.getBoundingClientRect();
      return{x:(e.clientX-r.left)/r.width*960,y:(e.clientY-r.top)/r.height*600};
    }
    svg.addEventListener("pointerdown",function(e){
      var pin=e.target.closest("[data-pin]");
      if(pin){
        var parts=pin.dataset.pin.split(":"),id=+parts[0],pi=+parts[1];
        if(tool==="delete"){
          wires=wires.filter(function(w){return !((w.a===id&&w.pa===pi)||(w.b===id&&w.pb===pi));});
          solve();render();return;
        }
        if(!wireFrom){wireFrom={id:id,pin:pi};render();}
        else{
          if(wireFrom.id!==id){
            var dup=wires.some(function(w){
              return (w.a===wireFrom.id&&w.pa===wireFrom.pin&&w.b===id&&w.pb===pi)||
                     (w.b===wireFrom.id&&w.pb===wireFrom.pin&&w.a===id&&w.pa===pi);});
            if(!dup)wire(wireFrom.id,wireFrom.pin,id,pi);
          }
          wireFrom=null;solve();render();
        }
        return;
      }
      var g=e.target.closest("[data-comp]");
      if(g){
        var c=byId(+g.dataset.comp);if(!c)return;
        sel=c.id;
        if(c.type==="switch"&&e.detail===2){c.on=!c.on;solve();render();return;}
        var p=pt(e);drag={id:c.id,dx:c.x-p.x,dy:c.y-p.y,moved:false};
        svg.setPointerCapture(e.pointerId);
        render();return;
      }
      sel=null;wireFrom=null;render();
    });
    svg.addEventListener("pointermove",function(e){
      if(!drag)return;
      var c=byId(drag.id);if(!c)return;
      var p=pt(e);
      c.x=Math.max(60,Math.min(900,Math.round((p.x+drag.dx)/10)*10));
      c.y=Math.max(60,Math.min(540,Math.round((p.y+drag.dy)/10)*10));
      drag.moved=true;render();
    });
    svg.addEventListener("pointerup",function(){drag=null;});
    example("led");
  }
  function homeCard(){
    var qa=document.querySelector(".home-quick-access");
    if(qa&&!document.getElementById("qaCircuitCard")){
      var b=document.createElement("button");
      b.className="qa-card";b.type="button";b.id="qaCircuitCard";
      b.innerHTML='<span class="qa-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="12" r="2.4"/><circle cx="19" cy="12" r="2.4"/><path d="M7.4 12h2.1l1.5-4 2.5 8 1.5-4h1.6"/></svg></span>'+
        '<span><b>'+L("عالم الدوائر","Circuit World")+'</b><span class="small" style="display:block">'+
        L("ابنِ ووصّل وقِس بنفسك — معاينة","Build, wire and measure — preview")+'</span></span>';
      b.onclick=function(){build();if(typeof showScreen==="function")showScreen("scr-circuit");render();};
      qa.appendChild(b);
    }
  }
  build();homeCard();
  new MutationObserver(function(){homeCard();}).observe(document.body,{childList:true,subtree:true});
  window.__ORB_CIRCUIT={open:function(){build();showScreen("scr-circuit");render();},
    state:function(){return{comps:comps.length,wires:wires.length,sol:sol};}};
})();
