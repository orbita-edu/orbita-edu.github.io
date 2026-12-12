
"use strict";
/* ================= ORBITA WORLDS v2 ================= */
(function(){
function L(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function fmtSI(v,u){
  if(!isFinite(v))return "—";
  var a=Math.abs(v),p=[["G",1e9],["M",1e6],["k",1e3],["",1],["m",1e-3],["µ",1e-6],["n",1e-9]];
  if(a===0)return "0 "+u;
  for(var i=0;i<p.length;i++){if(a>=p[i][1]*0.9995){var x=v/p[i][1];
    return (Math.abs(x)>=100?x.toFixed(1):Math.abs(x)>=10?x.toFixed(2):x.toFixed(3))+" "+p[i][0]+u;}}
  return v.toExponential(2)+" "+u;
}
window.__ORB_W2={fmtSI:fmtSI};

/* ---------- component definitions ---------- */
var DEFS={
 battery:{cat:"src",ar:"بطارية DC",en:"DC battery",sym:"⊣⊢",v:9,unit:"V",min:1,max:24,step:.5},
 funcgen:{cat:"src",ar:"مولد إشارة",en:"Function generator",sym:"∿",v:5,unit:"Vpk",min:.5,max:15,step:.5,v2:100,v2unit:"Hz",v2min:1,v2max:5000,v2step:1,v2ar:"التردد",v2en:"Frequency"},
 currentsrc:{cat:"src",ar:"مصدر تيار",en:"Current source",sym:"⇑",v:.02,unit:"A",min:.001,max:1,step:.001},
 ground:{cat:"src",ar:"أرضي",en:"Ground",sym:"⏚",v:0,unit:"",min:0,max:0,step:1,pins:1},
 resistor:{cat:"pas",ar:"مقاومة",en:"Resistor",sym:"Ω",v:220,unit:"Ω",min:10,max:100000,step:10},
 potentiometer:{cat:"pas",ar:"مقاومة متغيرة",en:"Potentiometer",sym:"Ω↗",v:10000,unit:"Ω",min:100,max:100000,step:100,v2:.5,v2unit:"",v2min:0,v2max:1,v2step:.01,v2ar:"موضع المنزلق",v2en:"Wiper position",pins:3},
 capacitor:{cat:"pas",ar:"مكثف",en:"Capacitor",sym:"⊣⊢",v:100,unit:"µF",min:1,max:4700,step:1},
 inductor:{cat:"pas",ar:"ملف حثي",en:"Inductor",sym:"∿∿",v:10,unit:"mH",min:1,max:1000,step:1},
 switch:{cat:"pas",ar:"مفتاح",en:"Switch",sym:"╱",v:1,unit:"",min:0,max:1,step:1},
 fuse:{cat:"pas",ar:"فيوز حماية",en:"Fuse",sym:"—□—",v:1,unit:"A",min:.1,max:5,step:.1},
 diode:{cat:"semi",ar:"دايود سيليكون",en:"Silicon diode",sym:"▶|",v:.7,unit:"V",min:.3,max:1.2,step:.05},
 zener:{cat:"semi",ar:"دايود زينر",en:"Zener diode",sym:"▶⌐",v:5.1,unit:"V",min:2.4,max:15,step:.1},
 led:{cat:"semi",ar:"ليد LED",en:"LED",sym:"▶|✦",v:2,unit:"V",min:1.6,max:3.4,step:.1},
 transistor:{cat:"semi",ar:"ترانزستور NPN",en:"NPN transistor",sym:"Q",v:0,unit:"",min:0,max:0,step:1,v2:150,v2unit:"β",v2min:30,v2max:400,v2step:5,v2ar:"كسب التيار",v2en:"Current gain",pins:3},
 lamp:{cat:"load",ar:"مصباح",en:"Lamp",sym:"⊗",v:60,unit:"Ω",min:10,max:500,step:5},
 motor:{cat:"load",ar:"محرك DC",en:"DC motor",sym:"M",v:20,unit:"Ω",min:5,max:200,step:1},
 buzzer:{cat:"load",ar:"جرس",en:"Buzzer",sym:"♪",v:50,unit:"Ω",min:10,max:200,step:5},
 ammeter:{cat:"meas",ar:"أميتر",en:"Ammeter",sym:"A",v:0,unit:"A",min:0,max:0,step:1},
 voltmeter:{cat:"meas",ar:"فولتميتر",en:"Voltmeter",sym:"V",v:0,unit:"V",min:0,max:0,step:1}
};
var CATS={src:["مصادر","Sources"],pas:["مكونات سلبية","Passive"],semi:["أشباه موصلات","Semiconductors"],
  load:["أحمال","Loads"],meas:["أدوات قياس","Instruments"]};
var VT=0.02585;
function pinLocal(c){
  if(c.type==="ground")return[{x:0,y:-34}];
  if(c.type==="transistor")return[{x:-48,y:0},{x:36,y:-42},{x:36,y:42}]; /* B C E */
  if(c.type==="potentiometer")return[{x:-44,y:0},{x:0,y:-42},{x:44,y:0}]; /* A W B */
  return[{x:-44,y:0},{x:44,y:0}];
}
function pinsOf(c){
  var r=c.rot*Math.PI/180,cs=Math.cos(r),sn=Math.sin(r);
  return pinLocal(c).map(function(p){return{x:c.x+p.x*cs-p.y*sn,y:c.y+p.x*sn+p.y*cs};});
}
function waveVal(c,t){
  var ph=2*Math.PI*(c.v2||100)*t;
  if(c.wave==="square")return c.v*(Math.sin(ph)>=0?1:-1);
  if(c.wave==="triangle")return c.v*(2/Math.PI)*Math.asin(Math.sin(ph));
  return c.v*Math.sin(ph);
}
/* ---------- SPICE-style solver: MNA + Newton + transient companions ---------- */
function solveCircuit(comps,wires,t,dt,prevX){
  var parent={};
  function find(k){parent[k]=parent[k]||k;return parent[k]===k?k:(parent[k]=find(parent[k]));}
  function uni(a,b){parent[find(a)]=find(b);}
  comps.forEach(function(c){pinLocal(c).forEach(function(p,i){find(c.id+":"+i);});});
  wires.forEach(function(w){uni(w.a+":"+w.pa,w.b+":"+w.pb);});
  var gnd=null;
  comps.forEach(function(c){if(c.type==="ground")gnd=find(c.id+":0");});
  if(!gnd)comps.forEach(function(c){if(!gnd&&(c.type==="battery"||c.type==="funcgen"))gnd=find(c.id+":1");});
  var nodes={},list=[];
  comps.forEach(function(c){pinLocal(c).forEach(function(p,i){
    var r=find(c.id+":"+i);
    if(r!==gnd&&!(r in nodes)){nodes[r]=list.length;list.push(r);}
  });});
  function node(c,i){var r=find(c.id+":"+i);return r===gnd?-1:nodes[r];}
  var vsrc=comps.filter(function(c){return c.type==="battery"||c.type==="funcgen"||c.type==="ammeter";});
  var N=list.length,M=vsrc.length,S=N+M;
  var sol={V:{},I:{},nodeV:{},warn:"",ok:S>0,t:t};
  if(!S)return sol;
  var x=prevX&&prevX.length===S?prevX.slice():new Array(S).fill(0);
  function volt(c,i){var nd=node(c,i);return nd>=0?x[nd]:0;}
  for(var iter=0;iter<60;iter++){
    var A=[],z=[],i,j;
    for(i=0;i<S;i++){A.push(new Array(S).fill(0));z.push(0);}
    function stampG(a,b,g){if(a>=0)A[a][a]+=g;if(b>=0)A[b][b]+=g;
      if(a>=0&&b>=0){A[a][b]-=g;A[b][a]-=g;}}
    function stampI(a,b,I){/* current I flowing a->b */ if(a>=0)z[a]-=I;if(b>=0)z[b]+=I;}
    comps.forEach(function(c){
      var a=node(c,0),b=pinLocal(c).length>1?node(c,1):-1;
      switch(c.type){
        case "resistor":case "lamp":case "motor":case "buzzer":stampG(a,b,1/Math.max(c.v,.01));break;
        case "switch":stampG(a,b,c.on?100:1e-9);break;
        case "fuse":stampG(a,b,c.blown?1e-9:100);break;
        case "voltmeter":stampG(a,b,1e-7);break;
        case "currentsrc":stampI(a,b,-c.v);break; /* pushes v amps from b to a (upward) */
        case "capacitor":{
          var C=c.v*1e-6,g=dt>0?C/dt:1e-9;
          stampG(a,b,g);if(dt>0)stampI(a,b,-g*(c.vc||0));break;}
        case "inductor":{
          var Lh=c.v*1e-3,g2=dt>0?dt/Lh:1e6;
          stampG(a,b,g2);if(dt>0)stampI(a,b,c.il||0);break;}
        case "potentiometer":{
          var w=node(c,1),bb=node(c,2),f=Math.max(.001,Math.min(.999,c.v2));
          stampG(a,w,1/Math.max(c.v*f,.01));stampG(w,bb,1/Math.max(c.v*(1-f),.01));break;}
        case "diode":case "led":case "zener":{
          var vd=volt(c,0)-volt(c,1),Is,nn;
          if(c.type==="led"){nn=2;Is=.02*Math.exp(-c.v/(nn*VT));}
          else{nn=1;Is=1e-14;}
          var ev=Math.exp(Math.max(-60,Math.min(60,vd/(nn*VT))));
          var Id=Is*(ev-1),gd=Is*ev/(nn*VT)+1e-12;
          if(c.type==="zener"&&vd<-c.v){ /* reverse breakdown */
            var rz=8;gd=1/rz;Id=(vd+c.v)/rz; }
          stampG(a,b,gd);stampI(a,b,Id-gd*vd);break;}
        case "transistor":{
          var vb=volt(c,0),vc2=volt(c,1),ve=volt(c,2);
          var vbe=vb-ve,vbc=vb-vc2,Is2=1e-15,bf=c.v2||150,br=5;
          var ef=Math.exp(Math.max(-60,Math.min(60,vbe/VT)));
          var er=Math.exp(Math.max(-60,Math.min(60,vbc/VT)));
          var If=Is2*ef,Ir=Is2*er;
          var Ic=If-Ir-Ir/br, Ib=If/bf+Ir/br, Ie=-Ic-Ib;
          var gf=If/VT,gr=Ir/VT;
          /* Jacobian rows [B,C,E] x cols [Vb,Vc,Ve] for currents INTO terminals */
          var J=[
            [gf/bf+gr/br, -gr/br, -gf/bf],
            [gf-gr*(1+1/br), gr*(1+1/br), -gf],
            [0,0,0]];
          J[2]=[-(J[0][0]+J[1][0]),-(J[0][1]+J[1][1]),-(J[0][2]+J[1][2])];
          var Iterm=[Ib,Ic,Ie],Vg=[vb,vc2,ve],nds=[node(c,0),node(c,1),node(c,2)];
          for(var r2=0;r2<3;r2++){
            var rhs=-Iterm[r2];
            for(var c2=0;c2<3;c2++)rhs+=J[r2][c2]*Vg[c2];
            if(nds[r2]>=0)z[nds[r2]]+=rhs;
            for(var c3=0;c3<3;c3++)
              if(nds[r2]>=0&&nds[c3]>=0)A[nds[r2]][nds[c3]]+=J[r2][c3];
          }
          break;}
      }
    });
    vsrc.forEach(function(c,k){
      var a=node(c,0),b=node(c,1),row=N+k;
      if(a>=0){A[a][row]+=1;A[row][a]+=1;}
      if(b>=0){A[b][row]-=1;A[row][b]-=1;}
      z[row]=c.type==="battery"?c.v:c.type==="funcgen"?waveVal(c,t):0;
    });
    for(i=0;i<N;i++)A[i][i]+=1e-10; /* gmin: floating nodes stay solvable */
    /* Gaussian elimination with partial pivoting */
    var xn=x.slice();
    var AA=A.map(function(r){return r.slice();}),zz=z.slice();
    for(i=0;i<S;i++){
      var piv=i;for(var k2=i+1;k2<S;k2++)if(Math.abs(AA[k2][i])>Math.abs(AA[piv][i]))piv=k2;
      if(Math.abs(AA[piv][i])<1e-14)continue;
      var tr=AA[i];AA[i]=AA[piv];AA[piv]=tr;var tz=zz[i];zz[i]=zz[piv];zz[piv]=tz;
      for(k2=i+1;k2<S;k2++){var f2=AA[k2][i]/AA[i][i];
        for(j=i;j<S;j++)AA[k2][j]-=f2*AA[i][j];zz[k2]-=f2*zz[i];}
    }
    for(i=S-1;i>=0;i--){
      if(Math.abs(AA[i][i])<1e-14){xn[i]=0;continue;}
      var ssum=zz[i];for(j=i+1;j<S;j++)ssum-=AA[i][j]*xn[j];xn[i]=ssum/AA[i][i];
    }
    /* junction voltage limiting (SPICE pnjlim spirit): damp big steps */
    var maxd=0;
    for(i=0;i<N;i++)maxd=Math.max(maxd,Math.abs(xn[i]-x[i]));
    var lam=maxd>1.2?1.2/maxd:1;
    var delta=0;
    for(i=0;i<S;i++){var nv=x[i]+lam*(xn[i]-x[i]);delta=Math.max(delta,Math.abs(nv-x[i]));x[i]=nv;}
    if(delta<1e-9)break;
  }
  sol.x=x;
  comps.forEach(function(c){
    pinLocal(c).forEach(function(p,i){sol.nodeV[c.id+":"+i]=volt(c,i);});
    if(c.type==="ground"){sol.V[c.id]=0;sol.I[c.id]=0;return;}
    var va=volt(c,0),vb=pinLocal(c).length>1?volt(c,1):0,dv=va-vb,I=0;
    sol.V[c.id]=dv;
    switch(c.type){
      case "resistor":case "lamp":case "motor":case "buzzer":I=dv/Math.max(c.v,.01);break;
      case "switch":I=c.on?dv*100:0;break;
      case "fuse":I=c.blown?0:dv*100;
        if(!c.blown&&Math.abs(I)>c.v){c.blown=true;sol.warn=L("احترق الفيوز! التيار تجاوز قيمته المقننة — افحص الدائرة ثم استبدله من لوحة المكون.","Fuse blown! Current exceeded its rating — check the circuit, then replace it from its panel.");}
        break;
      case "voltmeter":I=dv*1e-7;break;
      case "currentsrc":I=-c.v;break;
      case "capacitor":I=dt>0?(c.v*1e-6/dt)*(dv-(c.vc||0)):0;break;
      case "inductor":I=c.il||0;break;
      case "diode":case "zener":I=1e-14*(Math.exp(Math.max(-60,Math.min(60,dv/VT)))-1);
        if(c.type==="zener"&&dv<-c.v)I=(dv+c.v)/8;break;
      case "led":{var Is3=.02*Math.exp(-c.v/(2*VT));
        I=Is3*(Math.exp(Math.max(-60,Math.min(60,dv/(2*VT))))-1);
        if(I>.06&&!sol.warn)sol.warn=L("تنبيه: تيار الليد أعلى من ٦٠ مللي أمبير — سيحترق في الحقيقة. ضع مقاومة حماية على التوالي.","Warning: LED current above 60 mA — it would burn in reality. Add a series protection resistor.");
        break;}
      case "transistor":{
        var vbe=volt(c,0)-volt(c,2),vbc=volt(c,0)-volt(c,1);
        var If2=1e-15*Math.exp(Math.max(-60,Math.min(60,vbe/VT)));
        var Ir2=1e-15*Math.exp(Math.max(-60,Math.min(60,vbc/VT)));
        I=If2-Ir2-Ir2/5; /* Ic */
        sol.Ib=If2/(c.v2||150)+Ir2/5;sol.Vce=volt(c,1)-volt(c,2);sol.Vbe=vbe;
        break;}
      case "battery":case "funcgen":case "ammeter":{
        var k3=vsrc.indexOf(c);I=k3>=0?-x[N+k3]:0;
        if(c.type!=="ammeter"&&Math.abs(I)>10&&!sol.warn)
          sol.warn=L("تنبيه: تيار المصدر عالٍ جدًا — غالبًا قصر (سلك مباشر على المصدر).","Warning: source current very high — probably a short circuit across the source.");
        break;}
      case "potentiometer":I=(va-volt(c,2))/Math.max(c.v,.01);sol.V[c.id]=va-volt(c,2);break;
    }
    sol.I[c.id]=I;
  });
  /* advance reactive state */
  if(dt>0)comps.forEach(function(c){
    if(c.type==="capacitor")c.vc=volt(c,0)-volt(c,1);
    if(c.type==="inductor")c.il=(c.il||0)+dt/(c.v*1e-3)*(volt(c,0)-volt(c,1));
  });
  return sol;
}
window.__ORB_W2.solve=solveCircuit;window.__ORB_W2.DEFS=DEFS;window.__ORB_W2.CATS=CATS;
})();
