
"use strict";
/* Draggable typing keypad (Mohamed, 2026-12-12): the student
   drags the pad anywhere on the page by its grip handle,
   right or left, so it never permanently covers the scale.
   Position is kept for the session only, clamped inside the
   viewport on drag and on resize/rotation. */
(function(){
  var pos=null;
  function clamp(card){
    var r=card.getBoundingClientRect();
    var x=Math.min(Math.max(4,r.left),Math.max(4,innerWidth-r.width-4));
    var y=Math.min(Math.max(4,r.top),Math.max(4,innerHeight-r.height-4));
    card.style.left=x+"px";card.style.top=y+"px";
    pos={x:x,y:y};
  }
  function arm(card){
    if(card.dataset.kpDrag)return;
    card.dataset.kpDrag="1";
    var grip=document.createElement("div");
    grip.className="ww-kp-grip";
    grip.setAttribute("role","button");
    grip.setAttribute("aria-label","Drag keypad");
    grip.innerHTML="<i></i><i></i><i></i><i></i><i></i><i></i>";
    card.insertBefore(grip,card.firstChild);
    var drag=null;
    grip.addEventListener("pointerdown",function(ev){
      var r=card.getBoundingClientRect();
      card.classList.add("ww-kp-dragged");
      card.style.width=r.width+"px";
      card.style.left=r.left+"px";card.style.top=r.top+"px";
      drag={dx:ev.clientX-r.left,dy:ev.clientY-r.top,id:ev.pointerId};
      try{grip.setPointerCapture(ev.pointerId);}catch(e){}
      ev.preventDefault();ev.stopPropagation();
    });
    grip.addEventListener("pointermove",function(ev){
      if(!drag||ev.pointerId!==drag.id)return;
      card.style.left=(ev.clientX-drag.dx)+"px";
      card.style.top=(ev.clientY-drag.dy)+"px";
      clamp(card);
      ev.preventDefault();
    });
    function end(ev){
      if(!drag||ev.pointerId!==drag.id)return;
      drag=null;clamp(card);
    }
    grip.addEventListener("pointerup",end);
    grip.addEventListener("pointercancel",end);
    grip.addEventListener("dblclick",function(){
      card.classList.remove("ww-kp-dragged");
      card.style.left="";card.style.top="";card.style.width="";
      pos=null;
    });
  }
  function sweep(){
    document.querySelectorAll(".ww-kp-card").forEach(function(card){
      arm(card);
      var pad=card.closest(".ww-keypad");
      if(pos&&pad&&pad.classList.contains("open")&&!card.classList.contains("ww-kp-dragged")){
        var r=card.getBoundingClientRect();
        card.classList.add("ww-kp-dragged");
        card.style.width=r.width+"px";
        card.style.left=pos.x+"px";card.style.top=pos.y+"px";
        clamp(card);
      }
    });
  }
  try{
    new MutationObserver(function(){sweep();})
      .observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
  }catch(e){/* interval below still arms the pad */}
  setInterval(sweep,700);
  addEventListener("resize",function(){
    document.querySelectorAll(".ww-kp-card.ww-kp-dragged").forEach(clamp);
  });
  sweep();
})();
