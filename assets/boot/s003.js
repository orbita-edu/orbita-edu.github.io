
/* Orbita brand logos: each transparent logo image lives EXACTLY ONCE as an
   asset file, named by these two shared constants. Every placement (boot
   splash, sign-in, home hero, About preview, both certificate cards) draws
   from them, so no placement carries its own copy, and the HTML document
   itself stays light (formatting/performance round, 2026-12-03). */
var ORB_LOGO_L="assets/orb-logo-l.webp";
var ORB_LOGO_D="assets/orb-logo-d.webp";
function orbLogoHydrate(){var q=document.querySelectorAll("img[data-logo]");for(var i=0;i<q.length;i++){q[i].src=q[i].getAttribute("data-logo")==="d"?ORB_LOGO_D:ORB_LOGO_L;}}
document.addEventListener("DOMContentLoaded",orbLogoHydrate);
