
/* Equation fallback: if the KaTeX CDN is slow or unreachable the
   student must still read a clean equation, never raw TeX.
   Converts the common TeX subset used across prep, instructions
   and theory into readable Unicode, only where KaTeX has not
   already typeset the node. */
(function(){
  var GREEK={lambda:"λ",theta:"θ",alpha:"α",beta:"β",gamma:"γ",delta:"Δ",
    phi:"φ",omega:"ω",mu:"μ",pi:"π",rho:"ρ",sigma:"σ",tau:"τ",epsilon:"ε",
    eta:"η",kappa:"κ",nu:"ν",xi:"ξ",psi:"ψ",zeta:"ζ",infty:"∞"};
  /* Brace-matching TeX-to-Unicode, last resort only: KaTeX is
     self-hosted now, so this runs only if both the local copy
     and the CDN fail. It must still read clean: nested
     \frac{\text{slope}}{...} becomes (slope)/(...), never
     "fracslope"; \left[ stays a bracket, never "≤ft[";
     T^4 and T_0 become T⁴ and T₀, never raw carets. */
  var SUP={"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","-":"⁻","+":"⁺","/":"ᐟ","(":"⁽",")":"⁾"};
  var SUB={"0":"₀","1":"₁","2":"₂","3":"₃","4":"₄","5":"₅","6":"₆","7":"₇","8":"₈","9":"₉","-":"₋","+":"₊","(":"₍",")":"₎","a":"ₐ","e":"ₑ","o":"ₒ","x":"ₓ","h":"ₕ","k":"ₖ","l":"ₗ","m":"ₘ","n":"ₙ","p":"ₚ","s":"ₛ","t":"ₜ","/":"⁄"};
  function scriptOf(txt,map){
    var out="",ok=true;
    txt.split("").forEach(function(c){if(map[c])out+=map[c];else ok=false;});
    return ok?out:null;
  }
  function pretty(tex){
    var s=String(tex||"");
    function group(str,i){
      /* str[i] is { ; returns [inner, indexAfterClose] */
      var depth=0;
      for(var j=i;j<str.length;j++){
        if(str[j]==="{")depth++;
        else if(str[j]==="}"){depth--;if(depth===0)return [str.slice(i+1,j),j+1];}
      }
      return [str.slice(i+1),str.length];
    }
    function render(str){
      var out="",i=0;
      while(i<str.length){
        var c=str[i];
        if(c==="\\"){
          var m=str.slice(i).match(/^\\([a-zA-Z]+)/);
          if(m){
            var cmd=m[1];i+=m[0].length;
            if(cmd==="frac"||cmd==="dfrac"||cmd==="tfrac"){
              var a=["",i],b=["",i];
              if(str[i]==="{"){a=group(str,i);i=a[1];}
              if(str[i]==="{"){b=group(str,i);i=b[1];}
              out+="("+render(a[0])+")/("+render(b[0])+")";
            }else if(cmd==="sqrt"){
              var g=["",i];
              if(str[i]==="{"){g=group(str,i);i=g[1];}
              out+="√("+render(g[0])+")";
            }else if(cmd==="text"||cmd==="mathrm"||cmd==="mathbf"||cmd==="mathit"||cmd==="operatorname"){
              var t=["",i];
              if(str[i]==="{"){t=group(str,i);i=t[1];}
              out+=t[0];
            }else if(cmd==="left"||cmd==="right"){
              /* bracket itself is the next char, kept as-is */
            }else if(cmd==="quad"||cmd==="qquad"){
              out+="  ";
            }else if(GREEK[cmd]){
              out+=GREEK[cmd];
            }else if(cmd==="cdot"){out+="·";}
            else if(cmd==="times"){out+="×";}
            else if(cmd==="pm"){out+="±";}
            else if(cmd==="mp"){out+="∓";}
            else if(cmd==="approx"){out+="≈";}
            else if(cmd==="propto"){out+="∝";}
            else if(cmd==="le"||cmd==="leq"){out+="≤";}
            else if(cmd==="ge"||cmd==="geq"){out+="≥";}
            else if(cmd==="ne"||cmd==="neq"){out+="≠";}
            else if(cmd==="to"||cmd==="rightarrow"){out+="→";}
            else if(cmd==="Rightarrow"){out+="⇒";}
            else if(cmd==="degree"||cmd==="circ"){out+="°";}
            else if(cmd==="ln"||cmd==="log"||cmd==="sin"||cmd==="cos"||cmd==="tan"||cmd==="exp"||cmd==="lim"||cmd==="max"||cmd==="min"){
              out+=cmd;
            }else if(cmd==="Delta"){out+="Δ";}
            else if(cmd==="infty"){out+="∞";}
            else{out+=cmd;}
            continue;
          }
          var esc2=str[i+1]||"";
          if(esc2==="("||esc2===")"||esc2==="["||esc2==="]"){i+=2;continue;}
          if(esc2===","||esc2===";"||esc2===":"||esc2==="!"||esc2===" "){out+=" ";i+=2;continue;}
          out+=esc2;i+=2;continue;
        }
        if(c==="^"||c==="_"){
          var map=(c==="^")?SUP:SUB,inner="",adv=1;
          if(str[i+1]==="{"){var gg=group(str,i+1);inner=gg[0];adv=gg[1]-i;}
          else if(str[i+1]){inner=str[i+1];adv=2;}
          var rendered=render(inner);
          var sc=scriptOf(rendered,map);
          out+=(sc!==null)?sc:((c==="^"?"^":"_")+rendered);
          i+=adv;continue;
        }
        if(c==="{"||c==="}"){i++;continue;}
        out+=c;i++;
      }
      return out;
    }
    return render(s).replace(/\s+/g," ").trim();
  }
  function fixNode(el){
    if(el.dataset.orbTexFixed)return;
    if(el.querySelector(".katex"))return;
    var tex=el.getAttribute("data-tex");
    var t=tex||el.textContent||"";
    if(!tex&&!/\\\(|\\lambda|\\frac|\\theta|\\sqrt|\\cdot|\\text|\\left/.test(t))return;
    if(!tex)t=t.replace(/^\\\(([\s\S]*)\\\)$/,"$1").replace(/^\\\[([\s\S]*)\\\]$/,"$1");
    var num=el.querySelector(".th-eqn");
    var numHTML=num?num.outerHTML:"";
    el.dataset.orbTexFixed="1";el.classList.remove("mj-pending");
    el.innerHTML='<span class="orb-tex-fallback" dir="ltr"></span>'+numHTML;
    el.firstChild.textContent=pretty(t);
  }
  function sweep(root){
    if(window.katex)return; /* KaTeX present: it owns equations */
    (root||document).querySelectorAll(".th-eq,.fxl").forEach(fixNode);
  }
  var timer=null;
  function queue(){if(timer)return;timer=setTimeout(function(){timer=null;try{sweep(document);}catch(e){}},120);}
  try{
    new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
  queue();
  window.__orbPrettyTex=pretty;
})();
