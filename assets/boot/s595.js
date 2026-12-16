
"use strict";
/* =====================================================================
   WORKSPACE WORLD: one shared shell system for the converted
   benches. It dismantles the old three-zone shell at runtime (rails,
   permanent cards and lists are removed from the room) and rebuilds
   the room as: one-line HUD with the fixed six-step flow dots and
   the current-step pill, the apparatus dominating at full height,
   a side dock rail with the record action attached on top
   (sample, table, graph, free play, sound, Orbi below it; a
   bottom cluster on mobile), a hamburger button sliding in a
   semi-transparent glass side menu with labelled items and
   the bench's contextual controls (Mohamed's menu direction,
   2026-12-11: everything that is not the apparatus itself
   belongs in the side menu; benches expose those controls
   through session._orbMenuControls, a function returning
   [{title, options:[{label,sub,on,disabled}], pick(i)}] or
   {title, lines:[...]} info blocks, and their handlers are
   the bench's own, identical to the retired in-scene panels),
   glass slide-in table/graph drawers (the dock rail stays above
   the drawer scrim, so one tap opens the table, a second tap on
   the same tool closes it, and table/graph switch in one tap),
   an info sheet
   behind the step-line tap, Orbi as the in-room instructions, and
   transient toasts for rejections. Instructions are shown once
   before entry on the prep screen; there is no instructions button
   in the room. Sample switching has exactly one shell place: the
   dock sample popover; no sample, target, stage or mode panel is
   drawn inside the scene.
   Exam lock: window.ORB_SET_EXAM_LOCK(true) arms the locked state;
   exit then asks for confirmation that leaving ends the attempt,
   free play is hidden, Orbi gives no procedure help (its panel
   closes on arming), and sample switching is locked to the
   sample the examiner chose: the menu sample item is disabled
   with a locked note and the dock sample popover refuses to
   open or switch. Default off, so normal practice is unchanged.
   No bench engine, physics, gate, tolerance, scoring, extraction,
   prep, prediction or module-loading code is touched.
   ===================================================================== */
(function(){
var CONVERTED={1:1,29:1,30:1,38:1,39:1,6:1,7:1,8:1,9:1,24:1,67:1,68:1,69:1,25:1,63:1,64:1,89:1,90:1,36:1,41:1,42:1,43:1,44:1,52:1,59:1,2:1,3:1,4:1,5:1,10:1,11:1,12:1,13:1,14:1,15:1,16:1,17:1,18:1,19:1,20:1,21:1,22:1,23:1,26:1,27:1,28:1,31:1,32:1,33:1,34:1,35:1,37:1,40:1,45:1,46:1,47:1,48:1,49:1,50:1,51:1,53:1,54:1,55:1,56:1,57:1,58:1,60:1,61:1,62:1,65:1,66:1,70:1,71:1,72:1,73:1,74:1,75:1,76:1,77:1,78:1,79:1,80:1,81:1,82:1,83:1,84:1,85:1,86:1,87:1,88:1,91:1,92:1,93:1,94:1,95:1,96:1,97:1,98:1,99:1,100:1,101:1,102:1,103:1,104:1,105:1,106:1,107:1,108:1,109:1,110:1,111:1,112:1,113:1,114:1,115:1,116:1,117:1,118:1,119:1,120:1,121:1,122:1,123:1,124:1,125:1,126:1,127:1,128:1,129:1,130:1};
var examLock=false;
window.ORB_SET_EXAM_LOCK=function(on){
  examLock=!!on;
  document.body.classList.toggle("ww-exam",examLock);
  if(examLock&&cur){
    /* arming the lock closes help and switching surfaces at once */
    cur.samplePop.classList.remove("open");
    cur.sampleBtn.classList.remove("on");
    cur.sampleBtn.setAttribute("aria-expanded","false");
    var strip=cur.shell.querySelector(".ww-orbi-panel");
    if(strip)strip.classList.remove("open");
    var gscrim=cur.shell.querySelector(".ww-guide-scrim");
    if(gscrim)gscrim.classList.remove("open");
    if(cur.menu.classList.contains("open")){cur.menuSig="";renderMenu(cur);}
  }
  return examLock;
};
window.ORB_EXAM_LOCKED=function(){return examLock;};
function EN(){return (typeof LANG!=="undefined"&&LANG==="en");}
function L(ar,en){return EN()?en:ar;}
var ICONS={
  exit:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>',
  info:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="0.5" fill="currentColor"/></svg>',
  sample:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
  table:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/></svg>',
  graph:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3v17h17"/><path d="M7 15l4-5 3 3 5-7"/></svg>',
  burger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  free:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',
  sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.4 5.6a9 9 0 0 1 0 12.8"/></svg>'
};
var FLOW=[["إعداد","Set up"],["قياس وتسجيل","Measure"],["جدول","Table"],
          ["رسم","Graph"],["استخراج","Extract"],["إنهاء","Finish"]];
var cur=null; /* current room state */
function suffixEl(root,n,suf){
  var els=root.querySelectorAll('[class*="-'+suf+'"]');
  for(var i=0;i<els.length;i++){
    var cls=els[i].className;
    if(typeof cls==="string"&&cls.split(/\s+/).indexOf("fs"+n+"-"+suf)>=0)return els[i];
  }
  return null;
}
function findShell(){
  var stage=document.getElementById("expStage");if(!stage)return null;
  var els=stage.querySelectorAll('[class*="-shell"]');
  for(var i=0;i<els.length;i++){
    var m=(els[i].className||"").match(/(?:^|\s)fs(\d+)-shell(?:\s|$)/);
    if(m&&CONVERTED[+m[1]]&&document.body.classList.contains("fs"+m[1]))
      return {shell:els[i],n:+m[1],stage:stage};
  }
  return null;
}
function digits(s){
  return String(s||"").replace(/[٠-٩]/g,function(c){return "٠١٢٣٤٥٦٧٨٩".indexOf(c);});
}
function toast(text,kind,ms){
  if(!cur||!cur.toastEl)return;
  var t=String(text||"").replace(/\s+/g," ").trim();
  if(!t)return;
  var words=t.split(" ");
  if(words.length>26)t=words.slice(0,26).join(" ")+"…";
  cur.toastEl.textContent=t;
  cur.toastEl.className="ww-toast show"+(kind?" "+kind:"");
  if(cur.toastTimer)clearTimeout(cur.toastTimer);
  cur.toastTimer=setTimeout(function(){
    if(cur&&cur.toastEl)cur.toastEl.className="ww-toast";
  },ms||4600);
}
function setLabel(btn,text){
  if(!btn)return;
  var lab=btn.querySelector(".ww-lab");
  if(!lab){
    lab=document.createElement("span");lab.className="ww-lab";
    btn.appendChild(lab);
  }
  if(lab.textContent!==text)lab.textContent=text;
}
function decorateTool(btn,kind,iconHtml){
  if(!btn||btn.dataset.ww)return btn;
  btn.dataset.ww=kind;
  btn.classList.add("ww-tool");
  btn.classList.remove("btn");
  /* keep bench-owned icon spans (free play, sound) and badges;
     drop plain text nodes so the label span owns the words */
  var nodes=[].slice.call(btn.childNodes);
  nodes.forEach(function(nd){
    if(nd.nodeType===3&&nd.textContent.trim())btn.removeChild(nd);
    /* table/graph carry a plain label span; our label span replaces
       it. Free play/sound labels are bench-owned and stay. */
    if(iconHtml&&nd.nodeType===1&&nd.tagName==="SPAN"&&
       !nd.querySelector("svg")&&nd.className.indexOf("badge")<0)
      btn.removeChild(nd);
  });
  if(iconHtml){
    var ic=document.createElement("span");ic.innerHTML=iconHtml;
    ic.setAttribute("aria-hidden","true");
    btn.insertBefore(ic,btn.firstChild);
  }
  return btn;
}
/* record buttons that a bench left inside its control panel join
   the dock cluster, so the primary action has one home */
function ensureRecrow(room){
  if(room.recrow&&room.recrow.tagName==="BUTTON"){
    var wrap=document.createElement("div");wrap.className="ww-recrow";
    room.recrow.classList.remove("ww-recrow");
    room.dockbar.insertBefore(wrap,room.recrow);
    wrap.appendChild(room.recrow);room.recrow=wrap;
  }
  if(room.recrow)return room.recrow;
  var r=document.createElement("div");r.className="ww-recrow";
  room.dockbar.insertBefore(r,room.toolsWrap);
  room.recrow=r;return r;
}
function harvestRecord(room){
  if(!room.ctlbar)return;
  room.ctlbar.querySelectorAll("button").forEach(function(b){
    if(b.dataset.wwRec)return;
    var t=(b.textContent||"").trim();
    if(!/تسجيل|Record|ختم/.test(t)||/جدول|Table/.test(t))return;
    b.dataset.wwRec="1";
    var parent=b.parentElement;
    ensureRecrow(room).appendChild(b);
    if(parent&&parent!==room.ctlbar&&
       !parent.querySelector("button,input,select")&&
       (parent.textContent||"").trim().length<3)
      parent.style.display="none";
  });
}
/* long non-interactive status lines leave the room for the info
   sheet behind the step tap; they keep updating there */
function deferStatus(room){
  if(!room.ctlbar)return;
  var move=function(el){
    var t=(el.textContent||"").trim();
    var parent=el.parentElement;
    el.classList.add("ww-card");
    room.infoBody.appendChild(el);
    room.hintEls.push(el);room.quietHints.add(el);
    room.lastHint[room.hintEls.length-1]=t;
    if(parent&&parent!==room.ctlbar&&
       !parent.querySelector("button,input,select")&&
       (parent.textContent||"").trim().length<3)
      parent.style.display="none";
  };
  [].slice.call(room.ctlbar.children).forEach(function(el){
    if(el.querySelector&&el.querySelector("button,input,select,[role='button']"))return;
    var t=(el.textContent||"").trim();
    if(t.split(/\s+/).filter(Boolean).length<=6)return;
    move(el);
  });
  room.ctlbar.querySelectorAll("span,div,p").forEach(function(el){
    if(!/stat|chip|note|status/i.test((el.id||"")+" "+(el.className||"")))return;
    if(el.querySelector("button,input,select"))return;
    var t=(el.textContent||"").trim();
    if(t.split(/\s+/).filter(Boolean).length<=6)return;
    move(el);
  });
}
/* parenthetical detail on control labels is deferred to the
   button title; the visible label stays short. Bench repaints
   are re-stripped on the tick. */
function stripParens(room){
  [room.recrow,room.ctlbar].forEach(function(box){
    if(!box)return;
    var els=[].slice.call(box.querySelectorAll("button,label"));
    if(box.tagName==="BUTTON"||box.tagName==="LABEL")els.unshift(box);
    els.forEach(function(el){
      var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
      var nd,nodes=[];
      while(nd=walker.nextNode())nodes.push(nd);
      nodes.forEach(function(n){
        if(n.textContent.indexOf("(")<0&&n.textContent.indexOf("（")<0)return;
        var stripped=n.textContent.replace(/\s*[（(][^）)]*[）)]\s*/g," ")
          .replace(/\s+/g," ").trim();
        if(stripped.length<2)return;
        var full=el.textContent.trim();
        if(el.dataset.wwFull!==full){
          el.dataset.wwFull=full;el.setAttribute("title",full);
        }
        n.textContent=(nodes.length===1?stripped:" "+stripped+" ");
      });
    });
  });
}
/* step pill: HUD line on desktop, above the dock cluster on mobile */
function syncStepLayout(room){
  var mobile=window.matchMedia&&
    window.matchMedia("(max-width:1023px)").matches;
  if(mobile){
    if(room.step.parentNode!==room.shell)room.shell.appendChild(room.step);
  }else if(room.step.parentNode!==room.top){
    room.top.insertBefore(room.step,room.flow);
  }
}
function buildRoom(found){
  var shell=found.shell,n=found.n;
  var top=suffixEl(shell,n,"top"),main=suffixEl(shell,n,"main"),
      centre=suffixEl(shell,n,"centre"),railS=suffixEl(shell,n,"rail-stage"),
      railT=suffixEl(shell,n,"rail-tools"),drawer=suffixEl(shell,n,"dock"),
      scrim=suffixEl(shell,n,"scrim");
  if(!top||!main||!centre)return null;
  shell.classList.add("ww-shell");
  top.classList.add("ww-hud");
  main.classList.add("ww-main");
  centre.classList.add("ww-centre");
  var exit=suffixEl(top,n,"exit"),title=suffixEl(top,n,"title"),prog=suffixEl(top,n,"prog");
  if(exit){exit.classList.add("ww-exit");exit.classList.remove("btn","ghost","sm");
    exit.dataset.wwFull=exit.textContent.trim();
    exit.innerHTML=ICONS.exit+"<span></span>";}
  if(title)title.classList.add("ww-title");
  if(prog){prog.classList.add("ww-prog");prog.classList.remove("chip");
    prog.setAttribute("role","button");prog.setAttribute("tabindex","0");}
  /* fixed flow dots in the HUD */
  var flow=document.createElement("div");flow.className="ww-flow";
  flow.setAttribute("aria-label","Experiment stages");
  var flowSteps=FLOW.map(function(f){
    var d=document.createElement("div");d.className="ww-flow-step";
    d.innerHTML='<span class="ww-flow-dot"></span><span class="ww-flow-lab"></span>';
    flow.appendChild(d);return d;
  });
  if(prog)top.insertBefore(flow,prog);else top.appendChild(flow);
  var examBadge=document.createElement("span");examBadge.className="ww-exam-badge";
  examBadge.style.display="none";top.appendChild(examBadge);
  /* step line */
  var step=document.createElement("button");step.type="button";step.className="ww-step";
  step.innerHTML=ICONS.info+"<span></span>";
  top.insertBefore(step,flow);
  /* hamburger + glass side menu (collapsed state is the slim
     dock rail; the menu carries labelled items and the bench's
     contextual controls) */
  var burger=document.createElement("button");burger.type="button";
  burger.className="ww-burger";burger.innerHTML=ICONS.burger;
  burger.setAttribute("aria-haspopup","true");
  burger.setAttribute("aria-expanded","false");
  top.insertBefore(burger,top.firstChild);
  var menu=document.createElement("nav");menu.className="ww-menu";
  menu.innerHTML="<h3></h3><div class=\"ww-menu-items\"></div>"+
    "<div class=\"ww-menu-ctx\"></div>";
  /* info sheet */
  var info=document.createElement("div");info.className="ww-info";
  info.innerHTML='<div class="ww-info-scrim"></div><div class="ww-info-sheet" role="dialog" aria-modal="false">'+
    '<div class="ww-info-head"><b></b><button type="button" class="ww-drawer-close" aria-label="">✕</button></div>'+
    '<div class="ww-info-body"></div></div>';
  var infoBody=info.querySelector(".ww-info-body");
  /* sample popover */
  var samplePop=document.createElement("div");samplePop.className="ww-sample-pop";
  samplePop.innerHTML="<h3></h3><div class=\"ww-sample-grid\"></div>";
  var sampleGrid=samplePop.querySelector(".ww-sample-grid");
  var sampleBtn=document.createElement("button");sampleBtn.type="button";
  sampleBtn.className="ww-tool";sampleBtn.dataset.ww="sample";
  sampleBtn.innerHTML="<span aria-hidden=\"true\">"+ICONS.sample+"</span>";
  sampleBtn.setAttribute("aria-haspopup","true");sampleBtn.setAttribute("aria-expanded","false");
  /* dock bar */
  var dockbar=document.createElement("nav");dockbar.className="ww-dockbar";
  dockbar.setAttribute("aria-label","Record");
  var toolsWrap=document.createElement("div");toolsWrap.className="ww-tools";
  dockbar.appendChild(toolsWrap);
  /* hidden holder for retired shell nodes (instructions button) */
  var holder=document.createElement("div");holder.className="ww-hidden-holder";
  /* toast + exam confirmation */
  var toastEl=document.createElement("div");toastEl.className="ww-toast";
  toastEl.setAttribute("role","status");toastEl.setAttribute("aria-live","polite");
  var examConfirm=document.createElement("div");examConfirm.className="ww-exam-confirm";
  examConfirm.innerHTML='<div class="ww-exam-card" role="alertdialog" aria-modal="true">'+
    "<h3></h3><p></p><div class=\"ww-exam-btns\">"+
    '<button type="button" class="ww-exam-stay"></button>'+
    '<button type="button" class="ww-exam-leave"></button></div></div>';
  /* dismantle rails: cards go to the info sheet, tools to the dock,
     the instructions button is retired (prep shows instructions once,
     Orbi is the in-room help), rail containers are removed */
  var hintEls=[];
  if(railS){
    [].slice.call(railS.children).forEach(function(card){
      card.classList.add("ww-card");infoBody.appendChild(card);
    });
    holder.appendChild(railS);
  }
  var tools={};
  if(railT){
    [].slice.call(railT.children).forEach(function(el){
      if(el.id==="labInstrBtn"){holder.appendChild(el);return;}
      if(el.id==="fs"+n+"BtnTable")tools.table=el;
      else if(el.id==="fs"+n+"BtnGraph"||el.id==="fs"+n+"BtnExtract"||
              el.id==="fs"+n+"BtnVerdict")tools.graph=el;
      else if(el.id==="fs"+n+"FpBtn")tools.fp=el;
      else if(el.id==="fs"+n+"SndBtn")tools.snd=el;
      else if(el.id==="fs"+n+"OrbiBtn")tools.orbi=el;
      else if(el.tagName==="BUTTON"&&!tools.extra)tools.extra=el;
      else holder.appendChild(el);
    });
    holder.appendChild(railT);
  }
  if(tools.table){
    var badge=tools.table.querySelector('[class*="-badge"]');
    if(badge)badge.classList.add("ww-badge");
    decorateTool(tools.table,"table",ICONS.table);
  }
  if(tools.graph)decorateTool(tools.graph,"graph",ICONS.graph);
  if(tools.extra){
    tools.extra.dataset.wwText=tools.extra.textContent.trim();
    decorateTool(tools.extra,"extra",ICONS.graph);
  }
  ["fp","snd"].forEach(function(k){
    if(!tools[k])return;
    decorateTool(tools[k],k,null);
    var lab=tools[k].querySelector("span:last-child");
    if(lab&&!lab.classList.contains("ww-lab"))lab.classList.add("ww-lab");
  });
  if(tools.orbi){
    tools.orbi.classList.add("ww-tool","ww-orbi");tools.orbi.dataset.ww="orbi";
    var oimg=tools.orbi.querySelector("img");
    if(!oimg){oimg=document.createElement("img");tools.orbi.appendChild(oimg);}
    oimg.src="assets/orbi-fab.webp";oimg.alt="Orbi";
    oimg.width=32;oimg.height=32;
    oimg.classList.add("ww-orbi-img");
    [].slice.call(tools.orbi.childNodes).forEach(function(nd){
      if(nd!==oimg)tools.orbi.removeChild(nd);
    });
  }
  toolsWrap.appendChild(sampleBtn);
  if(tools.table)toolsWrap.appendChild(tools.table);
  if(tools.graph)toolsWrap.appendChild(tools.graph);
  if(tools.fp)toolsWrap.appendChild(tools.fp);
  if(tools.snd)toolsWrap.appendChild(tools.snd);
  if(tools.extra)toolsWrap.appendChild(tools.extra);
  if(tools.orbi)toolsWrap.appendChild(tools.orbi);
  /* centre children: scene dominates, apparatus controls stay with
     the bench, hint/feedback/notes move behind the info tap */
  var ctlbar=document.createElement("div");ctlbar.className="ww-ctlbar";
  var recrow=null,sceneEl=null,roomHasChips=false;
  [].slice.call(centre.children).forEach(function(el){
    var id=el.id||"";
    if(/Scene$/.test(id)||el.classList.contains("lab-scene")||
       el.querySelector&&el.querySelector('[id$="Scene"]')&&
       !el.querySelector("button,input,select")){
      el.classList.add("ww-scene");sceneEl=el;return;
    }
    if(/Hint$/.test(id)||id==="expFeedback"){
      el.classList.add("ww-hintbox");infoBody.appendChild(el);hintEls.push(el);return;
    }
    if(el.className&&typeof el.className==="string"&&
       el.className.indexOf("fs"+n+"g-strip")>=0){
      el.classList.add("ww-orbi-panel");shell.appendChild(el);return;
    }
    if(/chips|lab-matrow/i.test(el.className||"")||/Chips$/.test(id)){
      el.classList.add("ww-chips-block");sampleGrid.appendChild(el);
      roomHasChips=true;return;
    }
    if(/-tblrow$/.test((el.className||"").trim())){holder.appendChild(el);return;}
    if(typeof el.className==="string"&&
       el.className.split(/\s+/).indexOf("fs"+n+"-ctl")>=0&&el.children.length>1){
      /* apparatus control panel: selector rows go to the one dock
         sample place, long notes behind the info tap, action and
         stopwatch rows stay with the bench, record stays primary */
      [].slice.call(el.children).forEach(function(ch){
        var btns=ch.tagName==="BUTTON"?[ch]:[].slice.call(ch.querySelectorAll("button"));
        var isRecBtn=ch.tagName==="BUTTON"&&
          (/تسجيل|Record|ختم/.test(ch.textContent)||/Rec$|Record$/.test(ch.id||""));
        if(isRecBtn){
          if(!recrow){recrow=document.createElement("div");recrow.className="ww-recrow";}
          recrow.appendChild(ch);return;
        }
        var selector=typeof ch.className==="string"&&
          ch.className.indexOf("lab-matrow")>=0&&btns.length>=2&&
          !btns.some(function(b){
            return /تسجيل|Record|ختم|إيقاف|ابدأ|Start|Stop|LAP|جدول|Table|اسحب|Drag|اضغط|Press|إفلات|Release/i.test(b.textContent);
          });
        if(selector){
          ch.classList.add("ww-chips-block");sampleGrid.appendChild(ch);
          roomHasChips=true;return;
        }
        var inter=ch.querySelector&&ch.querySelector("button,input,select,[role='button']");
        if(!inter&&(ch.textContent||"").trim().length>60){
          ch.classList.add("ww-card");infoBody.appendChild(ch);hintEls.push(ch);return;
        }
        ctlbar.appendChild(ch);
      });
      holder.appendChild(el);
      return;
    }
    var interactive=el.querySelector&&el.querySelector("button,input,select,[role='button']");
    var recBtns=el.tagName==="BUTTON"?[el]:[].slice.call(el.querySelectorAll("button"));
    var isRec=recBtns.some(function(b){
      return /تسجيل|Record/i.test(b.textContent)||/Rec$|Record$/.test(b.id||"");
    });
    if(isRec&&!recrow){el.classList.add("ww-recrow");recrow=el;return;}
    if(!interactive&&(el.textContent||"").trim().length>60){
      el.classList.add("ww-card");infoBody.appendChild(el);hintEls.push(el);return;
    }
    ctlbar.appendChild(el);
  });
  centre.appendChild(ctlbar);
  if(recrow)dockbar.insertBefore(recrow,toolsWrap);
  if(drawer){
    drawer.classList.add("ww-drawer");
    var dh=suffixEl(drawer,n,"dock-head"),db=suffixEl(drawer,n,"dock-body"),
        dc=suffixEl(drawer,n,"dock-close");
    if(dh)dh.classList.add("ww-drawer-head");
    if(db)db.classList.add("ww-drawer-body");
    if(dc)dc.classList.add("ww-drawer-close");
    shell.appendChild(drawer);
  }
  if(scrim){scrim.classList.add("ww-scrim");shell.appendChild(scrim);}
  var rotate=document.createElement("div");rotate.className="ww-rotate";
  rotate.setAttribute("role","dialog");rotate.setAttribute("aria-label","Landscape workspace");
  rotate.innerHTML="<h3>Landscape workspace</h3><p></p>"+
    '<div class="ww-rotate-btns"><button type="button" class="ww-rotate-go">Rotate</button>'+
    '<button type="button" class="ww-rotate-stay">Continue</button></div>';
  shell.appendChild(samplePop);
  shell.appendChild(menu);
  shell.appendChild(rotate);
  shell.appendChild(dockbar);
  shell.appendChild(info);
  shell.appendChild(toastEl);
  shell.appendChild(examConfirm);
  shell.appendChild(holder);
  var room={shell:shell,n:n,top:top,main:main,centre:centre,exit:exit,title:title,
    prog:prog,flow:flow,flowSteps:flowSteps,examBadge:examBadge,step:step,
    info:info,infoBody:infoBody,samplePop:samplePop,sampleGrid:sampleGrid,
    sampleBtn:sampleBtn,dockbar:dockbar,tools:tools,drawer:drawer,scrim:scrim,
    burger:burger,menu:menu,menuSig:"",
    toastEl:toastEl,examConfirm:examConfirm,holder:holder,hintEls:hintEls,rotate:rotate,
    ctlbar:ctlbar,recrow:recrow,toolsWrap:toolsWrap,sceneEl:sceneEl,hasChips:roomHasChips,
    quietHints:new Set(),dockH:0,
    lastHint:{},lastStep:"",
    lastPhase:-1,lastLang:"",toastTimer:null,progRaw:"",sampleSig:""};
  ensureRecrow(room);
  harvestRecord(room);deferStatus(room);stripParens(room);
  /* benches repaint progress and record labels on their own
     timers; compress again the moment they do, so the short
     forms never flicker back to the long ones */
  if(window.MutationObserver){
    var moBusy=false;
    var mo=new MutationObserver(function(){
      if(moBusy||cur!==room)return;
      moBusy=true;
      try{compressProg(room);stripParens(room);}catch(e){}
      moBusy=false;
    });
    if(prog)mo.observe(prog,{childList:true,characterData:true,subtree:true});
    mo.observe(dockbar,{characterData:true,subtree:true});
    mo.observe(ctlbar,{characterData:true,subtree:true});
  }
  /* interactions */
  step.addEventListener("click",function(){toggleInfo(room,true);});
  if(prog){
    prog.addEventListener("click",function(){toggleInfo(room,true);});
    prog.addEventListener("keydown",function(e){
      if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleInfo(room,true);}
    });
  }
  info.querySelector(".ww-info-scrim").addEventListener("click",function(){toggleInfo(room,false);});
  info.querySelector(".ww-drawer-close").addEventListener("click",function(){toggleInfo(room,false);});
  sampleBtn.addEventListener("click",function(e){
    e.stopPropagation();
    var open=samplePop.classList.toggle("open");
    sampleBtn.classList.toggle("on",open);
    sampleBtn.setAttribute("aria-expanded",open?"true":"false");
  });
  burger.addEventListener("click",function(e){
    e.stopPropagation();
    toggleMenu(room,!menu.classList.contains("open"));
  });
  menu.addEventListener("click",function(e){
    var opt=e.target.closest("[data-menu-ctx]");
    if(opt){
      var ci=+opt.getAttribute("data-menu-ctx"),
          oi=+opt.getAttribute("data-menu-opt");
      var ctrls=menuControls(room);
      if(document.body.classList.contains("ww-fp")){
        toast(L("التبديل مقفول في اللعب الحر حتى يبقى عملك المسجل آمنًا. اخرج من اللعب الحر للتبديل.",
                "Switching is locked in free play so your recorded work stays safe. Leave free play to switch."),"warn",4200);
        return;
      }
      if(ctrls[ci]&&typeof ctrls[ci].pick==="function"&&!opt.disabled){
        ctrls[ci].pick(oi);
        room.menuSig="";renderMenu(room);
      }
      return;
    }
    var item=e.target.closest("[data-menu]");
    if(!item)return;
    var k=item.getAttribute("data-menu");
    toggleMenu(room,false);
    if(k==="sample")sampleBtn.click();
    else if(k==="info")toggleInfo(room,true);
    else if(tools[k])tools[k].click();
  });
  document.addEventListener("click",function(e){
    if(cur!==room)return;
    if(menu.classList.contains("open")&&
       !menu.contains(e.target)&&!burger.contains(e.target))
      toggleMenu(room,false);
  },true);
  sampleGrid.addEventListener("click",function(e){
    if(e.target.closest("button")){
      samplePop.classList.remove("open");sampleBtn.classList.remove("on");
      sampleBtn.setAttribute("aria-expanded","false");
    }
  });
  document.addEventListener("click",function(e){
    if(cur!==room)return;
    if(samplePop.classList.contains("open")&&
       !samplePop.contains(e.target)&&!sampleBtn.contains(e.target)){
      samplePop.classList.remove("open");sampleBtn.classList.remove("on");
      sampleBtn.setAttribute("aria-expanded","false");
    }
  },true);
  /* exam lock intercepts: capture on the shell runs before the
     bench and guide handlers on the buttons themselves */
  shell.addEventListener("click",function(e){
    if(!examLock)return;
    if(exit&&exit.contains(e.target)){
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      examConfirm.classList.add("open");
      var stay=examConfirm.querySelector(".ww-exam-stay");
      if(stay)stay.focus();
      return;
    }
    if(tools.orbi&&tools.orbi.contains(e.target)){
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      toast(L("الامتحان مقفل: أوربي لا يساعد أثناء المحاولة.",
              "Exam locked: Orbi cannot help during the attempt."),"warn",4200);
      return;
    }
    if(sampleBtn.contains(e.target)||samplePop.contains(e.target)){
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      samplePop.classList.remove("open");sampleBtn.classList.remove("on");
      sampleBtn.setAttribute("aria-expanded","false");
      toast(L("الامتحان مقفل: العينة ثابتة كما اختارها الممتحِن.",
              "Exam locked: the sample stays as the examiner chose it."),"warn",4200);
      return;
    }
    if(tools.fp&&tools.fp.contains(e.target)){
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      toast(L("الامتحان مقفل: لا لعب حر أثناء المحاولة.",
              "Exam locked: no free play during the attempt."),"warn",4200);
    }
  },true);
  examConfirm.querySelector(".ww-exam-stay").addEventListener("click",function(){
    examConfirm.classList.remove("open");
  });
  examConfirm.querySelector(".ww-exam-leave").addEventListener("click",function(){
    examConfirm.classList.remove("open");
    examLock=false;document.body.classList.remove("ww-exam");
    var b=document.getElementById("backToTheoryBtn");if(b)b.click();
  });
  rotate.querySelector(".ww-rotate-go").addEventListener("click",function(){
    rotateLandscape(room);
  });
  rotate.querySelector(".ww-rotate-stay").addEventListener("click",function(){
    wwOrient.dismissed=room.n;room.rotate.classList.remove("open");
  });
  document.addEventListener("keydown",function(e){
    if(cur!==room||e.key!=="Escape")return;
    toggleInfo(room,false);
    toggleMenu(room,false);
    samplePop.classList.remove("open");sampleBtn.classList.remove("on");
    examConfirm.classList.remove("open");
  });
  /* baseline hint texts: entry text is not a rejection */
  hintEls.forEach(function(el,i){room.lastHint[i]=(el.textContent||"").trim();});
  return room;
}
function toggleInfo(room,open){
  room.info.classList.toggle("open",!!open);
}
function toggleMenu(room,open){
  room.menu.classList.toggle("open",!!open);
  room.burger.classList.toggle("on",!!open);
  room.burger.setAttribute("aria-expanded",open?"true":"false");
  if(open){room.menuSig="";renderMenu(room);}
}
/* the bench's contextual controls, exposed through the session
   (target, stage, hunt starts, mode switches, mounted-element
   info): presentation only, the handlers are the bench's own */
function menuControls(room){
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(!s||!s.exp||s.exp.n!==room.n)return [];
    var c=s._orbMenuControls;
    var list=(typeof c==="function")?c():c;
    return Array.isArray(list)?list:[];
  }catch(e){return [];}
}
function menuSigOf(ctrls){
  return JSON.stringify(ctrls.map(function(c){
    return [c.title,c.lines||[],
      (c.options||[]).map(function(o){
        return [o.label,o.sub||"",o.on?1:0,o.disabled?1:0];
      })];
  }));
}
function renderMenu(room){
  var items=room.menu.querySelector(".ww-menu-items");
  var ctx=room.menu.querySelector(".ww-menu-ctx");
  /* workspace labels are English in both modes (Mohamed,
     2026-12-12); guidance sentences stay Arabic in Arabic mode */
  var defs=[
    ["sample",ICONS.sample,"Sample"],
    ["table",ICONS.table,"Table"],
    ["graph",ICONS.graph,"Graph and extraction"],
    ["info",ICONS.info,"Experiment state"],
    ["fp",ICONS.free,"Free play"],
    ["snd",ICONS.sound,"Sound"],
    ["orbi",ICONS.info,"Orbi"]
  ];
  items.innerHTML="";
  defs.forEach(function(d){
    if(d[0]!=="sample"&&d[0]!=="info"&&!room.tools[d[0]])return;
    if(d[0]==="sample"&&room.sampleBtn.style.display==="none")return;
    var b=document.createElement("button");b.type="button";
    b.className="ww-menu-item";b.setAttribute("data-menu",d[0]);
    b.innerHTML=d[1]+"<span></span>";
    b.querySelector("span").textContent=d[2];
    if(examLock&&(d[0]==="sample"||d[0]==="orbi")){
      b.disabled=true;
      var note=document.createElement("span");
      note.className="ww-menu-sub";
      note.textContent="Locked in the exam";
      b.appendChild(note);
    }
    items.appendChild(b);
  });
  var ctrls=menuControls(room);
  ctx.innerHTML="";
  ctx.style.display=ctrls.length?"":"none";
  ctrls.forEach(function(c,ci){
    var h=document.createElement("h4");h.textContent=c.title||"";
    ctx.appendChild(h);
    (c.lines||[]).forEach(function(line){
      var d=document.createElement("div");d.className="ww-menu-info";
      d.textContent=line;ctx.appendChild(d);
    });
    (c.options||[]).forEach(function(o,oi){
      var b=document.createElement("button");b.type="button";
      b.className="ww-menu-opt"+(o.on?" on":"");
      /* sample-identity controls stay locked in an exam */
      b.disabled=!!o.disabled||(examLock&&
        /^(Surface|Spring pair|Sample)$/.test(c.title||""));
      b.setAttribute("data-menu-ctx",ci);
      b.setAttribute("data-menu-opt",oi);
      b.setAttribute("aria-pressed",o.on?"true":"false");
      b.innerHTML='<span class="ww-menu-dot"></span><span></span>'+
        (o.sub?'<span class="ww-menu-sub"></span>':"");
      b.children[1].textContent=o.label||"";
      if(o.sub)b.children[2].textContent=o.sub;
      ctx.appendChild(b);
    });
  });
  room.menuSig=menuSigOf(ctrls);
}
function relabel(room){
  var en=EN();
  if(room.exit){
    room.exit.querySelector("span").textContent="Exit";
    room.exit.setAttribute("aria-label","Exit the lab");
  }
  room.flowSteps.forEach(function(d,i){
    d.querySelector(".ww-flow-lab").textContent="";
    d.setAttribute("aria-label",FLOW[i][1]);
    d.setAttribute("title",FLOW[i][1]);
  });
  room.examBadge.textContent="Exam locked";
  setLabel(room.sampleBtn,"Sample");
  if(room.tools.table)setLabel(room.tools.table,"Table");
  if(room.tools.graph){
    var gid=room.tools.graph.id||"";
    setLabel(room.tools.graph,
      /BtnExtract$/.test(gid)?"Extract":
      /BtnVerdict$/.test(gid)?"Verdict":"Graph");
  }
  if(room.tools.extra)setLabel(room.tools.extra,room.tools.extra.dataset.wwText||"");
  if(room.tools.orbi)setLabel(room.tools.orbi,"Orbi");
  room.samplePop.querySelector("h3").textContent="Choose the sample";
  room.burger.setAttribute("aria-label","Workspace menu");
  room.burger.setAttribute("title","Menu");
  room.menu.querySelector("h3").textContent="Menu";
  room.menu.setAttribute("aria-label","Workspace menu");
  if(room.menu.classList.contains("open")){room.menuSig="";renderMenu(room);}
  room.info.querySelector(".ww-info-head b").textContent=
    "Experiment state";
  room.info.querySelector(".ww-drawer-close")
    .setAttribute("aria-label","Close");
  room.step.setAttribute("aria-label",
    "Current step, tap for experiment state");
  var ec=room.examConfirm;
  ec.querySelector("h3").textContent=L("مغادرة الامتحان؟","Leave the exam?");
  ec.querySelector("p").textContent=L(
    "المغادرة تنهي محاولتك الآن، ولا يمكن الرجوع إليها بعد ذلك.",
    "Leaving ends your attempt now, and it cannot be resumed afterwards.");
  ec.querySelector(".ww-exam-stay").textContent=L("البقاء في الامتحان","Stay in the exam");
  ec.querySelector(".ww-exam-leave").textContent=
    L("إنهاء المحاولة والمغادرة","End the attempt and leave");
  /* free play and sound labels are bench-owned; keep them in step
     with the room language */
  var fp=room.dockbar.querySelector('[data-ww="fp"]');
  if(fp){
    var lab=fp.querySelector(".ww-lab")||fp.querySelector("span:last-child");
    var on=document.body.classList.contains("fs"+room.n+"-fp");
    if(lab)lab.textContent=on?"End free play":"Free play";
  }
  var snd=room.dockbar.querySelector('[data-ww="snd"]');
  if(snd){
    var slab=snd.querySelector(".ww-lab")||snd.querySelector("span:last-child");
    if(slab)slab.textContent="";
    var off=snd.getAttribute("data-snd")==="off";
    var st=off?"Sound muted":"Sound on";
    snd.setAttribute("aria-label",st);snd.setAttribute("title",st);
  }
}
function syncLateNodes(room){
  var n=room.n,shell=room.shell;
  [room.ctlbar,room.recrow].forEach(function(box){
    if(!box)return;
    box.querySelectorAll("button").forEach(function(b){
      if(/^(جدول القراءات|Readings table)/.test(b.textContent.trim()))
        b.style.display="none";
    });
  });
  /* free play banner becomes one slim pill; its long description
     leaves the room */
  var banner=shell.querySelector("#fs"+n+"FpBanner");
  if(banner&&!banner.classList.contains("ww-fp-banner")){
    banner.classList.add("ww-fp-banner");
    var desc=banner.querySelector('[class*="-fp-bd"]');
    if(desc)desc.remove();
    var ic=banner.querySelector('[class*="-fp-ic"]');
    if(ic)ic.remove();
    shell.appendChild(banner);
  }
  document.body.classList.toggle("ww-fp",
    document.body.classList.contains("fs"+n+"-fp"));
  /* free play and sound buttons join the dock, before Orbi */
  [["fs"+n+"FpBtn","fp"],["fs"+n+"SndBtn","snd"]].forEach(function(pair){
    var btn=shell.querySelector("#"+pair[0]);
    if(!btn||btn.dataset.ww)return;
    decorateTool(btn,pair[1],null);
    var lab=btn.querySelector("span:last-child");
    if(lab&&!lab.classList.contains("ww-lab"))lab.classList.add("ww-lab");
    if(room.tools.orbi)room.toolsWrap.insertBefore(btn,room.tools.orbi);
    else room.toolsWrap.appendChild(btn);
  });
  /* Orbi guidance strip and its scrim */
  var strip=shell.querySelector("#fs"+n+"Guide")||shell.querySelector(".fs"+n+"g-strip");
  if(strip&&!strip.classList.contains("ww-orbi-panel")){
    strip.classList.add("ww-orbi-panel");shell.appendChild(strip);
  }
  if(strip){
    var gimg=strip.querySelector("img");
    if(gimg&&gimg.getAttribute("src")!=="assets/orbi-fab.webp")
      gimg.src="assets/orbi-fab.webp";
  }
  var sndBtn=shell.querySelector('[data-ww="snd"]');
  if(sndBtn){
    var slab2=sndBtn.querySelector(".ww-lab");
    if(slab2&&slab2.textContent)slab2.textContent="";
    var st2=sndBtn.getAttribute("data-snd")==="off"?
      L("الصوت مكتوم","Sound muted"):L("الصوت يعمل","Sound on");
    if(sndBtn.getAttribute("aria-label")!==st2){
      sndBtn.setAttribute("aria-label",st2);sndBtn.setAttribute("title",st2);
    }
  }
  harvestRecord(room);deferStatus(room);stripParens(room);
  var gscrim=shell.querySelector(".fs"+n+"g-scrim");
  if(gscrim&&!gscrim.classList.contains("ww-guide-scrim")){
    gscrim.classList.add("ww-guide-scrim");shell.appendChild(gscrim);
  }
  /* sample rows: the dock popover is their one shell home. The rail
     list rebuilds them on record events; move fresh rows over. */
  var fresh=[];
  room.infoBody.querySelectorAll(".fs"+n+"-srow").forEach(function(r){fresh.push(r);});
  if(fresh.length){
    /* group context (lens/mirror and the like) from the list the
       rows were rebuilt in, kept as a short prefix on each chip */
    var groupOf=new Map();
    room.infoBody.querySelectorAll("div").forEach(function(list){
      var grp="";
      [].slice.call(list.children).forEach(function(ch){
        if(typeof ch.className!=="string")return;
        if(ch.className.indexOf("fs"+n+"-sgrp")>=0)grp=ch.textContent.trim();
        if(ch.className.indexOf("fs"+n+"-srow")>=0)groupOf.set(ch,grp);
      });
    });
    var chipsBlock=room.sampleGrid.querySelector(".ww-chips-block");
    room.sampleGrid.innerHTML="";
    if(chipsBlock)room.sampleGrid.appendChild(chipsBlock);
    fresh.forEach(function(r){
      var stat=r.querySelector('[class*="-sstat"]');
      var statText=stat?stat.textContent.trim():"";
      if(stat)stat.remove();
      var grp=groupOf.get(r);
      if(grp){
        var g=document.createElement("span");g.className="ww-sgrp-tag";
        g.textContent=grp.split(/\s+/).slice(0,2).join(" ");
        g.style.cssText="color:var(--muted);font-size:.78rem";
        r.insertBefore(g,r.firstChild);
      }
      r.setAttribute("title",(r.textContent.replace(/\s+/g," ").trim()+
        (statText?" · "+statText:"")));
      room.sampleGrid.appendChild(r);
    });
  }
  var total=room.sampleGrid.querySelectorAll("button").length;
  room.sampleBtn.style.display=(total||room.hasChips)?"":"none";
}
function compressProg(room){
  if(!room.prog)return;
  var mobile=!!(window.matchMedia&&
    window.matchMedia("(max-width:1023px)").matches);
  if(mobile!==room.progMobile){room.progMobile=mobile;room.progForce=true;}
  var raw=room.prog.textContent.trim();
  if(raw===room.progShown&&!room.progForce)return;
  var full=(raw===room.progShown&&room.progFull)?room.progFull:raw;
  room.progFull=full;
  room.prog.setAttribute("title",full);
  room.prog.setAttribute("aria-label",full);
  var words=full.split(/\s+/).filter(Boolean);
  var fracs=full.match(/[0-9٠-٩]+\s*\/\s*[0-9٠-٩]+/g);
  var shown=full;
  if(fracs&&fracs.length&&(words.length>3||mobile)){
    var fr=fracs.map(function(f){return f.replace(/\s+/g,"");}).join(" · ");
    shown=mobile?fr:((words[0]==="صفوف"||words[0]==="قراءات"||words[0]==="Rows")?"Rows":words[0])+" "+fr;
  }
  room.prog.textContent=shown;
  room.progShown=shown;room.progForce=false;
}
function phaseOf(room){
  var finished=false;
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    finished=!!(s&&s.exp&&s.exp.n===room.n&&s.finished);
  }catch(e){}
  if(finished)return 5;
  var drawerOpen=room.drawer&&room.drawer.classList.contains("open");
  if(drawerOpen){
    var t=room.drawer.textContent||"";
    var head=room.drawer.querySelector(".ww-drawer-head");
    var ht=head?head.textContent:"";
    if(/رسم|Graph/i.test(ht))return 3;
    if(/جدول|Table/i.test(ht))return 2;
    return 2;
  }
  var gates=room.infoBody.querySelectorAll('[class*="-gate"]');
  var total=0,ok=0;
  gates.forEach(function(g){
    if(/إنهاء|Finishing|Finish/i.test(g.textContent))return;
    total++;if(g.classList.contains("ok"))ok++;
  });
  var badge=room.dockbar.querySelector(".ww-badge");
  var rows=badge?parseInt(digits(badge.textContent),10)||0:0;
  if(total>0&&ok>=total&&rows>0)return 4;
  if(rows>0||ok>0)return 1;
  return 0;
}
var STEP_TEXT=[
  ["جهّز ثم قِس","Set up, then measure"],
  ["حرّك وسجّل قياسك","Move and record"],
  ["راجع الجدول","Review the table"],
  ["اقرأ الرسم","Read the graph"],
  ["استخرج النتيجة","Extract the result"],
  ["راجع نتيجتك","Review your result"]
];
function syncStep(room){
  var phase=phaseOf(room);
  var fp=document.body.classList.contains("fs"+room.n+"-fp");
  var text;
  if(examLock)text="Exam locked";
  else if(fp)text="Free play";
  else text=STEP_TEXT[phase][EN()?1:0];
  if(text!==room.lastStep){
    room.lastStep=text;
    room.step.querySelector("span").textContent=text;
  }
  if(phase!==room.lastPhase){
    room.lastPhase=phase;
    room.flowSteps.forEach(function(d,i){
      d.classList.toggle("done",i<phase);
      d.classList.toggle("now",i===phase);
    });
  }
  room.examBadge.style.display=examLock?"":"none";
}
function syncHints(room){
  room.hintEls.forEach(function(el,i){
    var t=(el.textContent||"").trim();
    if(t===room.lastHint[i])return;
    var first=room.lastHint[i]===undefined;
    room.lastHint[i]=t;
    if(first||!t)return;
    if(room.quietHints&&room.quietHints.has(el))return;
    if(el.id==="expFeedback"){
      toast(t,"good",8000);
      toggleInfo(room,true);
      return;
    }
    var warn=/مستبعد|مرفوض|لا يُحتسب|لا يحتسب|excluded|rejected|not counted/i.test(t);
    var good=/محسوب|سُجّل|اتسجل|counted|recorded/i.test(t);
    toast(t,warn?"warn":good?"good":"",warn?5600:4200);
  });
}
/* Mobile landscape (Mohamed, 2026-12-12): entering the workspace
   on a portrait phone offers rotation to landscape so the whole
   apparatus fits. Browsers only lock orientation inside fullscreen
   and only from a user gesture, so the Rotate button requests
   fullscreen then locks; where that is blocked the prompt itself
   is the fallback and Continue keeps portrait. Leaving the room
   unlocks orientation and exits the fullscreen we entered. */
var wwOrient={locked:false,fs:false,dismissed:null};
function portraitPhone(){
  return !!(window.matchMedia&&
    window.matchMedia("(max-width:767px) and (orientation:portrait)").matches);
}
function syncRotate(room){
  if(!room.rotate)return;
  var show=portraitPhone()&&wwOrient.dismissed!==room.n;
  if(show){
    room.rotate.querySelector("p").textContent=L(
      "أدر هاتفك أفقيًا لتظهر التجربة كاملة، أو اضغط Rotate.",
      "Turn your phone sideways so the whole experiment fits, or press Rotate.");
  }
  room.rotate.classList.toggle("open",!!show);
}
function rotateLandscape(room){
  var done=function(ok){
    if(ok){wwOrient.dismissed=room.n;room.rotate.classList.remove("open");}
    else room.rotate.querySelector("p").textContent=L(
      "المتصفح منع القفل التلقائي. أدر هاتفك أفقيًا بنفسك لتظهر التجربة كاملة.",
      "The browser blocked auto-rotation. Turn your phone sideways to see the whole experiment.");
  };
  var lock=function(){
    try{
      var pr=screen.orientation&&screen.orientation.lock&&
        screen.orientation.lock("landscape");
      if(pr&&pr.then)pr.then(function(){wwOrient.locked=true;done(true);},
                             function(){done(false);});
      else done(false);
    }catch(e){done(false);}
  };
  try{
    var el=room.shell;
    if(el.requestFullscreen&&!document.fullscreenElement){
      var fp=el.requestFullscreen();
      wwOrient.fs=true;
      if(fp&&fp.then)fp.then(lock,function(){done(false);});
      else lock();
    }else lock();
  }catch(e){done(false);}
}
function restoreOrientation(){
  try{
    if(wwOrient.locked&&screen.orientation&&screen.orientation.unlock)
      screen.orientation.unlock();
  }catch(e){}
  wwOrient.locked=false;
  try{
    if(wwOrient.fs&&document.fullscreenElement&&document.exitFullscreen)
      document.exitFullscreen();
  }catch(e){}
  wwOrient.fs=false;wwOrient.dismissed=null;
}
/* drawer titles are workspace labels: English in both modes */
var DRAWER_TITLES={"جدول القراءات":"Readings table","الرسم والاستخراج":"Graph and extraction",
  "الرسم":"Graph","الاستخراج":"Extraction","الحكم":"Verdict","جدول":"Table"};
function syncDrawerTitle(room){
  if(!room.drawer)return;
  var head=room.drawer.querySelector(".ww-drawer-head");
  if(!head)return;
  var walker=document.createTreeWalker(head,NodeFilter.SHOW_TEXT);
  var nd;
  while(nd=walker.nextNode()){
    var t=(nd.textContent||"").trim();
    if(DRAWER_TITLES[t])nd.textContent=DRAWER_TITLES[t];
  }
}
/* Typed reading entry (Mohamed, 2026-12-12): where a reading
   is read from a scale, marker, meter or display, Record
   opens this custom keypad and the student types the value
   they read. A wrong-but-plausible entry is recorded exactly
   as typed and flows into the table, graph, extraction and
   score out of 100; only an impossible entry outside the
   instrument range is rejected, by name, and the pad stays
   for another try. Readout text never discloses the value
   before entry. Timer/counter benches keep instrument
   capture, named, and do not call this. */
window.orbKeypad=function(opts){
  var shell=document.querySelector(".ww-shell")||document.body;
  var old=shell.querySelector(".ww-keypad");if(old)old.remove();
  var fields=opts.fields||[],ix=0,vals=[];
  var wrap=document.createElement("div");wrap.className="ww-keypad open";
  wrap.innerHTML='<div class="ww-kp-card" role="dialog" aria-modal="true">'+
    '<h3></h3><p class="ww-kp-hint"></p>'+
    '<div class="ww-kp-disp"><span class="ww-kp-val">-</span><span class="ww-kp-unit"></span></div>'+
    '<p class="ww-kp-err" role="alert"></p>'+
    '<div class="ww-kp-grid"></div>'+
    '<div class="ww-kp-actions"><button type="button" class="ww-kp-cancel">Cancel</button>'+
    '<button type="button" class="ww-kp-enter">Enter</button></div></div>';
  shell.appendChild(wrap);
  /* Graduation at typing time (core-specialty tour, 2026-12-16):
     the pad covered the whole bench, so the scale the student
     must read vanished exactly when the reading is typed, and
     in 3D mode the graduated 2D instrument is hidden under the
     apparatus layer. A live clone of the bench scene rides in
     the pad: same instrument, same needle, same numbers, read
     by eye and typed by hand. It discloses nothing the bench
     itself does not already show. */
  try{
    var sceneSvg=shell.querySelector(".ww-scene > svg");
    if(sceneSvg){
      var fig=document.createElement("figure");fig.className="ww-kp-scale";
      var cap=document.createElement("figcaption");
      cap.textContent=L("التدريج كما هو على البنش، اقرأه بعينك واكتبه",
        "The scale as it stands on the bench: read it and type it");
      var clone=sceneSvg.cloneNode(true);
      clone.removeAttribute("id");
      clone.removeAttribute("style");
      clone.setAttribute("aria-hidden","true");
      fig.appendChild(cap);fig.appendChild(clone);
      var card=wrap.querySelector(".ww-kp-card");
      card.insertBefore(fig,card.querySelector(".ww-kp-disp"));
    }
  }catch(e){}
  var title=wrap.querySelector("h3"),hint=wrap.querySelector(".ww-kp-hint"),
      valEl=wrap.querySelector(".ww-kp-val"),unitEl=wrap.querySelector(".ww-kp-unit"),
      errEl=wrap.querySelector(".ww-kp-err"),grid=wrap.querySelector(".ww-kp-grid");
  var cur="";
  function show(){
    var f=fields[ix];
    title.textContent=f.title+(fields.length>1?"  ("+(ix+1)+"/"+fields.length+")":"");
    hint.textContent=f.hint||"";
    unitEl.textContent=f.unit||"";
    cur="";valEl.textContent="-";errEl.className="ww-kp-err";errEl.textContent="";
    /* Signed scales (prism face readings, marker positions
       left of zero) get a sign key; unsigned fields keep the
       plain twelve-key pad. */
    grid.innerHTML="";
    var keys=["1","2","3","4","5","6","7","8","9",".","0","back"];
    if(f.min!=null&&f.min<0)keys.push("sign");
    keys.forEach(function(k){
      var b=document.createElement("button");b.type="button";
      b.textContent=k==="back"?"⌫":k==="sign"?"±":k;
      if(k==="sign")b.className="ww-kp-sign";
      b.setAttribute("aria-label",k==="back"?"Backspace":k==="sign"?"Change sign":k);
      b.addEventListener("click",function(){press(k);});
      grid.appendChild(b);
    });
  }
  function press(k){
    if(k==="back")cur=cur.slice(0,-1);
    else if(k==="clear")cur="";
    else if(k==="sign")cur=cur.charAt(0)==="-"?cur.slice(1):"-"+cur;
    else if(k==="."&&cur.indexOf(".")>=0)return;
    else if(cur.replace(".","").replace("-","").length<7)cur+=k;
    valEl.textContent=cur||"-";
  }
  function close(){wrap.remove();document.removeEventListener("keydown",onKey,true);}
  function enter(){
    var f=fields[ix],v=parseFloat(cur);
    if(cur===""||isNaN(v)){
      errEl.textContent=L("اكتب القراءة اللي شايفها على التدريج الأول.",
        "Type the reading you see on the scale first.");
      errEl.className="ww-kp-err show";return;
    }
    /* A merely wrong-but-plausible reading is recorded as
       typed and flows into table, graph, extraction and
       score (Mohamed, 2026-12-12): only impossible entries
       outside the instrument range are rejected, by name. */
    if((f.min!=null&&v<f.min)||(f.max!=null&&v>f.max)){
      errEl.textContent=L(
        "قراءة مستحيلة على هذا الجهاز: المدى من "+f.min+" إلى "+f.max+" "+(f.unit||"")+". اقرأ التدريج واكتب قيمة داخل مداه.",
        "Impossible reading on this instrument: its range is "+f.min+" to "+f.max+" "+(f.unit||"")+". Read the scale and type a value inside its range.");
      errEl.className="ww-kp-err show";
      if(opts.onReject)opts.onReject(f,v);
      return;
    }
    vals.push(v);ix++;
    if(ix<fields.length){show();return;}
    close();
    if(opts.onDone)opts.onDone(vals);
  }
  wrap.querySelector(".ww-kp-enter").addEventListener("click",enter);
  wrap.querySelector(".ww-kp-cancel").addEventListener("click",function(){
    close();if(opts.onCancel)opts.onCancel();
  });
  function onKey(e){
    if(!document.body.contains(wrap))return;
    if(/^[0-9.]$/.test(e.key)){press(e.key);e.preventDefault();}
    else if(e.key==="Backspace"){press("back");e.preventDefault();}
    else if(e.key==="Enter"){enter();e.preventDefault();}
    else if(e.key==="Escape"){close();e.preventDefault();}
  }
  document.addEventListener("keydown",onKey,true);
  show();
};
function tick(){
  var found=findShell();
  if(!found){
    if(cur){cur=null;document.body.classList.remove("ww-on","ww-fp");
      restoreOrientation();}
    return;
  }
  if(!cur||cur.shell!==found.shell){
    cur=buildRoom(found);
    if(!cur)return;
    document.body.classList.add("ww-on");
    cur.lastLang="";
  }
  syncLateNodes(cur);
  syncStepLayout(cur);
  syncRotate(cur);
  syncDrawerTitle(cur);
  var dh=cur.dockbar.offsetHeight;
  if(dh&&dh!==cur.dockH){
    cur.dockH=dh;cur.shell.style.setProperty("--ww-dock-h",dh+"px");
  }
  var lang=EN()?"en":"ar";
  if(lang!==cur.lastLang){cur.lastLang=lang;relabel(cur);cur.lastStep="";cur.lastPhase=-1;}
  compressProg(cur);
  syncStep(cur);
  syncHints(cur);
  if(cur.menu.classList.contains("open")&&
     menuSigOf(menuControls(cur))!==cur.menuSig)renderMenu(cur);
}
setInterval(tick,300);
tick();
})();
