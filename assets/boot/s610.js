
"use strict";
(function(){
function L(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
var W2=window.__ORB_W2;
function makeScreen(id){var s=document.getElementById(id);if(s)return s;
  s=document.createElement("section");s.className="screen";s.id=id;
  document.body.appendChild(s);return s;}
function head(title,sub,back){
  return '<div class="w2-head"><button class="backbtn" type="button" data-back="'+(back||"scr-worlds")+
    '" aria-label="'+L("رجوع","Back")+'">→</button><h2>'+title+'</h2></div>'+
    (sub?'<p class="w2-sub">'+sub+'</p>':'');
}
function wireBack(root){root.querySelectorAll("[data-back]").forEach(function(b){
  b.onclick=function(){if(typeof showScreen==="function")showScreen(b.dataset.back);};});}
function bookCover(cls,kicker,title,sub,author){
  return '<div class="bookcover '+cls+'" aria-hidden="true"><div class="bk-k">'+kicker+'</div>'+
   '<svg class="bk-motif" viewBox="0 0 100 100" fill="none" stroke="#fff" stroke-width="2">'+
   '<circle cx="50" cy="50" r="34"/><ellipse cx="50" cy="50" rx="46" ry="17"/>'+
   '<ellipse cx="50" cy="50" rx="46" ry="17" transform="rotate(60 50 50)"/>'+
   '<ellipse cx="50" cy="50" rx="46" ry="17" transform="rotate(120 50 50)"/><circle cx="50" cy="50" r="5" fill="#fff"/></svg>'+
   '<div class="bk-t">'+title+'</div><div class="bk-s">'+sub+'</div><div class="bk-a">'+author+'</div></div>';
}
W2.makeScreen=makeScreen;W2.head=head;W2.wireBack=wireBack;W2.bookCover=bookCover;W2.L=L;
})();
