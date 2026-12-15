
"use strict";
/* ============================================================
   EXPERIMENTS 101-110 (roadmap batch 1, built 2026-12-12):
   ten real benches on the shared workspace room engine
   (ORB_WAVE_ENGINE: room, dock menu, keypad typed readings,
   readings table, graph + extraction, grading out of 100).
   Each bench: three samples with hidden true values, a stated
   setting the learner steps by hand (scene pads / drag / keys /
   dock menu), an instrument display in the scene that is the
   only reading source, typed readings recorded exactly as
   typed, named exclusion causes, a straight-line graph whose
   slope/intercept extracts the physical quantity, and the
   standing deviation-band grading. Reading scatter is the
   shared per-session seeded scatter at instrument resolution,
   so no two students stamp identical readings while every
   careful extraction lands inside the full-marks band.
   Tied to book worlds: 101 Serway Ch.1, 102-105 Floyd,
   106-110 Arduino/Robotics (106-107 also Floyd digital).
   ============================================================ */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
var WK=window.ORB_WAVE_KIT;
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function n1(v){return Math.round(v*10)/10;}
function fitLine(pts){
  var n=pts.length,sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(function(p){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  var den=n*sxx-sx*sx;if(!den)return null;
  var slope=(n*sxy-sx*sy)/den;
  return{slope:slope,inter:(sy-slope*sx)/n};
}
/* ---------- shared scene drawing helpers (720x500 room) ---------- */
var H={
  wire:function(x1,y1,x2,y2,col){return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" fill="none" stroke="'+(col||"#3d4650")+'" stroke-width="3" stroke-linecap="round"/>';},
  box:function(p,x,y,w,h,label,sub){
    function scr(cx,cy){return '<circle cx="'+cx+'" cy="'+cy+'" r="3.2" fill="#59636e" stroke="#0b0e11" stroke-width="0.8"/>'
      +'<line x1="'+(cx-2)+'" y1="'+cy+'" x2="'+(cx+2)+'" y2="'+cy+'" stroke="#14191e" stroke-width="1.1"/>';}
    return '<g><rect x="'+(x+3)+'" y="'+(y+5)+'" width="'+w+'" height="'+h+'" rx="10" fill="#000" opacity="0.35"/>'
    +'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<rect x="'+(x+2)+'" y="'+(y+2)+'" width="'+(w-4)+'" height="3" rx="1.5" fill="#ffffff" opacity="0.11"/>'
    +'<rect x="'+(x+6)+'" y="'+(y+6)+'" width="'+(w-12)+'" height="'+(h-12)+'" rx="7" fill="none" stroke="#ffffff" stroke-opacity="0.07"/>'
    +scr(x+10,y+10)+scr(x+w-10,y+10)+scr(x+10,y+h-10)+scr(x+w-10,y+h-10)
    +'<text x="'+(x+w/2)+'" y="'+(y+24)+'" text-anchor="middle" font-size="13" font-weight="800" fill="#e8eef4" letter-spacing="1">'+esc(label)+'</text>'
    +'<line x1="'+(x+w/2-26)+'" y1="'+(y+31)+'" x2="'+(x+w/2+26)+'" y2="'+(y+31)+'" stroke="#2dd4a7" stroke-width="1.6" opacity="0.55"/>'
    +(sub?'<text x="'+(x+w/2)+'" y="'+(y+h-14)+'" text-anchor="middle" font-size="11" fill="#9fb0bd">'+esc(sub)+'</text>':"")+'</g>';},
  scope:function(p,x,y,w,h,label,fn,col,fn2,col2){
    var gx=x+14,gy=y+34,gw=w-28,gh=h-58,s="";
    for(var i=1;i<4;i++){s+='<line x1="'+n1(gx+gw*i/4)+'" y1="'+gy+'" x2="'+n1(gx+gw*i/4)+'" y2="'+(gy+gh)+'" stroke="#173a3a" stroke-width="1"/>'
      +'<line x1="'+gx+'" y1="'+n1(gy+gh*i/4)+'" x2="'+(gx+gw)+'" y2="'+n1(gy+gh*i/4)+'" stroke="#173a3a" stroke-width="1"/>';}
    function trace(f,c){var d="";for(var k=0;k<=60;k++){var t=k/60;
      d+=(k?"L":"M")+n1(gx+t*gw)+" "+n1(gy+gh/2-f(t)*gh*0.42)+" ";}
      return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-linecap="round"/>';}
    return '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<text x="'+(x+w/2)+'" y="'+(y+22)+'" text-anchor="middle" font-size="11.5" font-weight="800" fill="#e8eef4" letter-spacing="1">'+esc(label)+'</text>'
    +'<rect x="'+gx+'" y="'+gy+'" width="'+gw+'" height="'+gh+'" rx="6" fill="#050d0f" stroke="#173a3a"/>'+s
    +'<path d="M'+(gx+8)+' '+(gy+gh)+' L'+(gx+gw*0.40)+' '+gy+' L'+(gx+gw*0.58)+' '+gy+' L'+(gx+30)+' '+(gy+gh)+' Z" fill="#ffffff" opacity="0.05"/>'
    +(fn?trace(fn,col||"#5ef2c0"):"")+(fn2?trace(fn2,col2||"#f0b93e"):"")+'</g>';},
  led:function(cx,cy,on,col){
    return (on?'<circle cx="'+cx+'" cy="'+cy+'" r="26" fill="'+(col||"#ffcf5e")+'" opacity="0.25"/>':"")
    +'<circle cx="'+cx+'" cy="'+cy+'" r="16.5" fill="#59636e" stroke="#0b0e11" stroke-width="1.4"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="13" fill="'+(on?(col||"#ffcf5e"):"#39414a")+'" stroke="#0b0e11" stroke-width="1.6"/>'
    +'<circle cx="'+(cx-4)+'" cy="'+(cy-4)+'" r="4" fill="#ffffff" opacity="'+(on?"0.85":"0.25")+'"/>';},
  chip:function(p,x,y,w,h,label){
    var pins="";for(var i=0;i<4;i++){var py=y+18+i*(h-36)/3;
      pins+='<line x1="'+(x-16)+'" y1="'+n1(py)+'" x2="'+x+'" y2="'+n1(py)+'" stroke="#9fb0bd" stroke-width="4"/>'
           +'<line x1="'+(x+w)+'" y1="'+n1(py)+'" x2="'+(x+w+16)+'" y2="'+n1(py)+'" stroke="#9fb0bd" stroke-width="4"/>';}
    return '<g>'+pins+'<rect x="'+(x+3)+'" y="'+(y+4)+'" width="'+w+'" height="'+h+'" rx="8" fill="#000" opacity="0.35"/>'
    +'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="#14191e" stroke="#3a434d" stroke-width="1.6"/>'
    +'<rect x="'+(x+2)+'" y="'+(y+2)+'" width="'+(w-4)+'" height="3" rx="1.5" fill="#ffffff" opacity="0.10"/>'
    +'<path d="M'+(x+w/2-13)+' '+y+' A13 13 0 0 0 '+(x+w/2+13)+' '+y+'" fill="none" stroke="#59636e" stroke-width="1.8"/>'
    +'<circle cx="'+(x+16)+'" cy="'+(y+16)+'" r="5" fill="none" stroke="#9fb0bd" stroke-width="1.6"/>'
    +'<text x="'+(x+w/2)+'" y="'+(y+h/2+6)+'" text-anchor="middle" font-size="17" font-weight="800" fill="#e8eef4" letter-spacing="1">'+esc(label)+'</text></g>';}
};

/* ---------- generic bench factory ---------- */
function makeSpec(cfg){
  var NEED=cfg.need||6;
  /* counted-settings display never exceeds the need: 6/6 with a tick when
     complete, and the true recorded count named beside the need */
  function capN(v){return Math.min(v,NEED)+(v>=NEED?" ✓":"");}
  function countedPhrase(v){
    return v>NEED
      ? L("إعدادات محسوبة "+v+" (المطلوب "+NEED+") ✓","Counted settings "+v+" ("+NEED+" needed) ✓")
      : L("إعدادات محسوبة ","Counted settings ")+capN(v)+"/"+NEED;
  }
  function reading(sm,x){
    var v=cfg.trueRead(sm,x);
    /* scatter:0 is a stated exact digital reading (Exp 106 lamp,
       Exp 107 flip-flop division), not a missing value: only an
       absent scatter falls back to the analogue default. */
    var amp=cfg.scatterAbs!=null?cfg.scatterAbs
      :(cfg.scatter!=null?cfg.scatter:0.004);
    var sc=(typeof orbScatter==="function")?orbScatter(cfg.n+"|"+sm.key+"|"+x,amp):0;
    v=cfg.scatterAbs!=null?v+sc:v*(1+sc);
    var r=cfg.res||0.01;
    return Math.round(v/r)*r;
  }
  function state(b,sm){
    var x=b.x==null?cfg.settings[0]:b.x;
    return{x:x,on:!!b.on,read:b.on?reading(sm,x):null,
      extra:cfg.stateExtra?cfg.stateExtra(b,sm,x):{}};
  }
  function extract(rows,sm){
    var counted=[],excluded=[];
    (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
    var pts=counted.map(function(r){return cfg.pt(r,sm);}).sort(function(a,b){return a.x-b.x;});
    var distinct=new Set(counted.map(function(r){return r.x;})).size;
    var gates={counted:counted.length,distinct:distinct,need:NEED};
    if(cfg.extractCustom)return cfg.extractCustom(rows,sm,counted,excluded,pts,gates);
    if(counted.length<NEED||distinct<NEED)
      return{ok:false,pts:pts,excluded:excluded,gates:gates};
    var fit=fitLine(pts);
    if(!fit||!isFinite(fit.slope))
      return{ok:false,pts:pts,excluded:excluded,gates:gates};
    var out=cfg.fromFit(fit,sm,pts);
    var err=Math.abs(out.value-out.accepted)/Math.abs(out.accepted)*100;
    var xrows=cfg.xrows?cfg.xrows(fit,out,sm):[];
    xrows.push([L("القيمة المقبولة ونسبة خطأ مستخرجك","The accepted value and your percentage error"),
      "The accepted value and your percentage error",
      out.sym+" true = "+out.accepted+" "+out.unit+" (error "+err.toFixed(2)+"%)"]);
    return{ok:true,pts:pts,excluded:excluded,gates:gates,fit:fit,
      result:{sym:out.sym,value:out.value,unit:out.unit,accepted:out.accepted,errPct:err},
      xrows:xrows,
      explainAr:cfg.explainAr(out,err,sm),explainEn:cfg.explainEn(out,err,sm)};
  }
  var spec={
    n:cfg.n,samples:cfg.samples,
    initBench:function(b){b.x=cfg.settings[0];b.on=false;},
    sceneAria:function(){return L(cfg.ariaAr,cfg.ariaEn);},
    state:state,extract:extract,
    /* animation tick passthrough: benches that declare cfg.tick
       (101 rotating arm, 118 vibrating mass, 119 air particles)
       repaint their scene
       on the engine tick loop; without this the tick was dropped
       here and those scenes stood frozen while powered. */
    tick:cfg.tick,
    scene:function(b,sm,st){
      var p="x"+cfg.n,s=WK.room(p);
      s+=cfg.scene(p,b,sm,st,H);
      s+=WK.pads({p:p,minus:{x:452,y:428,w:52,h:44},plus:{x:584,y:428,w:52,h:44}});
      s+=WK.plate({p:p,x:504,y:440,w:80,text:cfg.setShort});
      s+=WK.plate({p:p,x:36,y:440,w:250,text:L(sm.nameAr,sm.nameEn)+" · "+cfg.bookTag});
      return s;
    },
    colsAr:cfg.colsAr,colsEn:cfg.colsEn,
    tableIntro:function(sm){return L(cfg.tableAr,cfg.tableEn);},
    graphIntro:function(){return L(cfg.graphIntroAr,cfg.graphIntroEn);},
    graph:Object.assign({prefix:"x"+cfg.n+"G"},cfg.graph),
    rowCells:function(r,i){return cfg.rowCells(r,i);},
    causeText:function(c){
      if(c==="repeat")return L("إعداد مكرر محسوب من قبل","repeated setting, already counted");
      if(cfg.causeText&&cfg.causeText[c])return L(cfg.causeText[c][0],cfg.causeText[c][1]);
      return L("مستبعد","excluded");},
    gateText:function(sm,ex){var g=ex.gates;
      return L("الاستخراج يفتح بعد "+NEED+" قراءات محسوبة عند "+NEED+" إعدادات مختلفة: قراءاتك المحسوبة الآن "+g.counted+" عند "+g.distinct+" إعدادات. "+cfg.gateHintAr,
               "The extraction opens after "+NEED+" counted readings at "+NEED+" different settings: your counted readings now are "+g.counted+" at "+g.distinct+" settings. "+cfg.gateHintEn);},
    gatesList:function(ex){var g=ex.gates;return[
      [L("قراءات محسوبة ","Counted readings ")+capN(g.counted)+"/"+NEED,g.counted>=NEED],
      [L("إعدادات مختلفة ","Different settings ")+capN(g.distinct)+"/"+NEED,g.distinct>=NEED],
      [L("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
    progress:function(ex){return L("إعدادات محسوبة ","counted settings ")+capN(ex.gates.distinct)+"/"+NEED;},
    recLabel:function(b,sm,st){return L("تسجيل قراءة "+cfg.setShort+" = "+cfg.fmtX(st.x),"Record the "+cfg.setShort+" = "+cfg.fmtX(st.x)+" reading");},
    readout:function(b,sm,st){return cfg.setShort+" = "+cfg.fmtX(st.x)+(st.on?"":" · OFF");},
    stateText:function(b,sm,st,ex){
      var id=L(sm.nameAr,sm.nameEn);
      var rec=L("اتسجل: ","Recorded: ")+sm.rows.length+L(" صفوف · "," rows · ")+countedPhrase(ex.gates.distinct)+".";
      var step,next;
      if(!st.on){
        step=L("الخطوة: ","Step: ")+id+L(": المنصة مطفأة فلا قراءة على الجهاز، والتسجيل مرفوض الآن.",
          ": the bench is off, so the instrument shows nothing and recording is refused now.");
        next=L("شغّل المنصة بلمس مفتاح الطاقة في المشهد أو من القائمة الجانبية، ثم اضبط الإعداد واقرأ الجهاز.",
          "Switch the bench on by tapping the power switch in the scene or from the side menu, then set the setting and read the instrument.");
      }else if(ex.ok){
        step=L("الخطوة: ","Step: ")+id+L(": اكتملت الإعدادات المحسوبة والاستخراج مفتوح.",
          ": the counted settings are complete and the extraction is open.");
        next=L("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو سجّل إعدادًا آخر لتقوية الخط.",
          "Open the graph and extraction panel and press the finish button, or record another setting to strengthen the line.");
      }else{
        step=L("الخطوة: ","Step: ")+id+L(": الإعداد الحالي "+cfg.setShort+" = "+cfg.fmtX(st.x)+" والجهاز يعرض قراءته الآن.",
          ": the current setting is "+cfg.setShort+" = "+cfg.fmtX(st.x)+" and the instrument is showing its reading now.");
        next=L("اقرأ الجهاز بعينك وسجّل القراءة بالكيباد كما قرأتها، ثم غيّر الإعداد من الوسادات أو القائمة وكرر عند إعدادات متباعدة.",
          "Read the instrument by eye and record the reading on the keypad exactly as read, then change the setting from the pads or the menu and repeat at well-spread settings.");
      }
      return step+"\n"+rec+"\n"+L("اللي جاي: ","Next: ")+next;
    },
    hint0:function(){return L(cfg.hintAr,cfg.hintEn);},
    keypad:function(b,sm,st){
      if(!st.on)return null;
      return[{title:cfg.readTitle,unit:cfg.readUnit,min:cfg.readMin,max:cfg.readMax,
        hint:L(cfg.keypadAr,cfg.keypadEn)}];
    },
    record:function(b,sm,st,api,vals){
      if(!st.on)return{refuse:L("التسجيل مرفوض الآن: المنصة مطفأة فلا قراءة على الجهاز أصلًا. شغّل الطاقة بلمس مفتاحها في المشهد ثم اقرأ وسجّل.",
        "Recording refused now: the bench is off, so the instrument shows no reading at all. Switch the power on by tapping its switch in the scene, then read and record.")};
      var cause=null;
      if(cfg.cause)cause=cfg.cause(b,sm,st,vals?vals[0]:st.read);
      if(!cause&&sm.rows.some(function(r){return r.counted&&r.x===st.x;}))cause="repeat";
      return{row:{x:st.x,read:vals?vals[0]:st.read,counted:!cause,cause:cause}};
    },
    countedText:function(row,ex){
      return L("سجّلت قراءة "+cfg.setShort+" = "+cfg.fmtX(row.x)+": "+row.read+" "+cfg.readUnit+" كما كتبتها، وهي محسوبة في الاستخراج. ",
        "You recorded the "+cfg.setShort+" = "+cfg.fmtX(row.x)+" reading: "+row.read+" "+cfg.readUnit+" exactly as typed, counted in the extraction. ")
        +countedPhrase(ex.gates.distinct)+".";},
    excludedText:function(row){
      if(row.cause==="repeat")
        return L("سجّلت القراءة لكنها مستبعدة من الاستخراج: إعداد "+cfg.setShort+" = "+cfg.fmtX(row.x)+" محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: إعداد آخر متباعد.",
          "You recorded the reading but it is excluded from the extraction: the setting "+cfg.setShort+" = "+cfg.fmtX(row.x)+" is already counted in your table and repeating it adds no new point to the line. Required: another well-spread setting.");
      var c=cfg.excludedText&&cfg.excludedText[row.cause];
      return c?L(c[0],c[1]):L("سجّلت القراءة لكنها مستبعدة من الاستخراج، وسببها مكتوب في الجدول.",
        "You recorded the reading but it is excluded from the extraction, with its cause named in the table.");},
    menu:function(b,sm,st,api){
      var ex=extract(sm.rows,sm);
      var groups=[
        {title:L(cfg.setTitleAr,cfg.setTitleEn),
         options:cfg.settings.map(function(x){return{label:cfg.fmtX(x),
           sub:x===st.x?L("الإعداد الحالي","Current setting")
             :(sm.rows.some(function(r){return r.counted&&r.x===x;})
               ?L("محسوب في جدولك","Counted in your table")
               :L("لم يُقاس بعد","Not measured yet")),
           on:x===st.x};}),
         pick:function(i){b.x=cfg.settings[i];api.paintAll();api.snd("tap");
           api.hint(L("ضبطت "+cfg.setShort+" = "+cfg.fmtX(b.x)+". اقرأ الجهاز الآن وسجّل قراءتك كما تراها.",
             "You set "+cfg.setShort+" = "+cfg.fmtX(b.x)+". Read the instrument now and record your reading as you see it."));}},
        {title:L("مفاتيح المنصة","Bench switches"),
         options:[{label:L("طاقة المنصة","Bench power"),
           sub:st.on?L("تعمل","ON"):L("مطفأة","OFF"),on:st.on}],
         pick:function(){b.on=!b.on;api.paintAll();api.snd("tap");
           api.hint(b.on?L("شغّلت المنصة: الجهاز يعرض قراءته الحية الآن. اقرأها وسجّلها بالكيباد.",
               "You switched the bench on: the instrument now shows its live reading. Read it and record it on the keypad.")
             :L("أطفأت المنصة: لا قراءة ولا تسجيل والطاقة مطفأة.",
               "You switched the bench off: no reading and no recording with the power off."));}}
      ];
      if(cfg.menuExtra)groups=groups.concat(cfg.menuExtra(b,sm,st,api));
      groups.push({title:L("العينة قيد القياس","Sample in use"),
        lines:[L(sm.nameAr,sm.nameEn),
          countedPhrase(ex.gates.distinct),
          cfg.bookTag]});
      return groups;
    },
    tap:function(b,sm,st,p,api){
      if(p.x>=452&&p.x<=504&&p.y>=428&&p.y<=472){stepSetting(b,-1,api);return;}
      if(p.x>=584&&p.x<=636&&p.y>=428&&p.y<=472){stepSetting(b,1,api);return;}
      if(cfg.tap&&cfg.tap(b,sm,st,p,api))return;
      if(p.x>=596&&p.x<=700&&p.y>=36&&p.y<=150){
        b.on=!b.on;api.paintAll();api.snd("tap");
        api.hint(b.on?L("شغّلت المنصة بلمس مفتاح الطاقة: الجهاز يعرض قراءته الآن.",
            "You switched the bench on by tapping the power switch: the instrument now shows its reading.")
          :L("أطفأت المنصة بلمس مفتاح الطاقة: لا قراءة ولا تسجيل وهي مطفأة.",
            "You switched the bench off by tapping the power switch: no reading and no recording while it is off."));
      }
    },
    dragStart:function(b,sm,st,p){
      /* pads and power switch are taps: refuse the drag there so
         the engine routes the pointer to tap() instead */
      if(p.y>=428&&p.y<=472&&((p.x>=452&&p.x<=504)||(p.x>=584&&p.x<=636)))return false;
      if(p.x>=596&&p.x<=700&&p.y>=36&&p.y<=150)return false;
      /* a bench may claim the drag for its own apparatus (Exp 119
         piston): returning false keeps the generic drag below */
      if(cfg.dragStart&&cfg.dragStart(b,sm,st,p))return true;
      b._dragX=p.x;b._dragIx=cfg.settings.indexOf(st.x);return true;},
    dragMove:function(b,sm,st,p,api){
      if(cfg.dragMove&&cfg.dragMove(b,sm,st,p,api))return;
      var di=Math.round((p.x-b._dragX)/70);
      var ix=Math.max(0,Math.min(cfg.settings.length-1,b._dragIx+di));
      if(cfg.settings[ix]!==b.x){b.x=cfg.settings[ix];api.paintAll();}
    },
    keys:function(b,sm,st,e,api){
      if(e.key==="ArrowRight"||e.key==="ArrowUp"){stepSetting(b,1,api);return true;}
      if(e.key==="ArrowLeft"||e.key==="ArrowDown"){stepSetting(b,-1,api);return true;}
      return false;
    },
    sortRows:function(rows){rows.sort(function(a,b){return a.x-b.x;});},
    reportRows:function(rows){return rows.map(function(r){return[r.x,r.read];});},
    reportCols:cfg.reportCols,
    meta:function(sm,ex){return{sample:sm.key,settings:ex.gates.distinct,
      value:ex.result?+ex.result.value.toFixed(4):null};}
  };
  function stepSetting(b,d,api){
    var ix=cfg.settings.indexOf(b.x==null?cfg.settings[0]:b.x);
    ix=Math.max(0,Math.min(cfg.settings.length-1,ix+d));
    if(cfg.settings[ix]===b.x)return;
    b.x=cfg.settings[ix];api.paintAll();api.snd("tap");
    api.hint(L("ضبطت "+cfg.setShort+" = "+cfg.fmtX(b.x)+" من وسادات المشهد. اقرأ الجهاز وسجّل.",
      "You set "+cfg.setShort+" = "+cfg.fmtX(b.x)+" from the scene pads. Read the instrument and record."));
  }
  return spec;
}
function disp(p,x,y,w,h,label,value,sub){
  return WK.counter({p:p,x:x,y:y,w:w,h:h,label:label,value:value,sub:sub});
}
function psuBox(p,on,label){
  return WK.psu({p:p,x:596,y:36,w:104,h:114,on:on,label:label||"POWER"});
}
window.__ORB101={makeSpec:makeSpec,H:H,disp:disp,psuBox:psuBox,L:L,fitLine:fitLine};
})();
