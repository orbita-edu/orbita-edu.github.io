
/* Orbita brand logos: each transparent logo image lives EXACTLY ONCE as an
   asset file, named by these two shared constants. Every placement (boot
   splash, sign-in, home hero, About preview, both certificate cards) draws
   from them, so no placement carries its own copy, and the HTML document
   itself stays light (formatting/performance round, 2026-12-03).
   LAZY (2026-12-12): only the variant matching the current theme is
   fetched (the other was 67-114 KB downloaded and never shown); a theme
   switch hydrates the newly visible variant on the spot. */
var ORB_LOGO_L="assets/orb-logo-l.webp";
var ORB_LOGO_D="assets/orb-logo-d.webp";
function orbLogoVariant(){
  var th=document.documentElement.getAttribute("data-theme");
  if(th==="dark")return "d";
  if(th==="light")return "l";
  return (window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)?"d":"l";
}
function orbLogoHydrate(){
  var v=orbLogoVariant(),q=document.querySelectorAll("img[data-logo]");
  for(var i=0;i<q.length;i++){
    if(q[i].getAttribute("data-logo")!==v)continue;
    var src=v==="d"?ORB_LOGO_D:ORB_LOGO_L;
    if(q[i].getAttribute("src")!==src)q[i].src=src;
  }
}
orbLogoHydrate();
document.addEventListener("DOMContentLoaded",orbLogoHydrate);
try{
  new MutationObserver(orbLogoHydrate).observe(document.documentElement,
    {attributes:true,attributeFilter:["data-theme"]});
  if(window.matchMedia)matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change",orbLogoHydrate);
}catch(e){}
