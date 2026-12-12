
"use strict";
/* Progress: when the accuracy card holds only its honest empty
   state (no attempts yet), open its collapsible body so the state
   is actually seen instead of a blank-looking folded card. */
(function(){
  var _ssFP=showScreen;
  showScreen=function(id){
    _ssFP(id);
    if(id!=="scr-progress")return;
    setTimeout(function(){
      var chart=document.getElementById("progChart");
      if(!chart||!chart.querySelector(".prog-empty"))return;
      var card=chart.closest?chart.closest(".card"):null;if(!card)return;
      var body=card.querySelector(":scope > .dc-cardbody");
      var head=card.querySelector(":scope > .dc-cardhead");
      if(body&&head&&body.style.display==="none")head.click();
    },350);
  };
})();
