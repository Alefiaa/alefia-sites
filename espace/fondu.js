/* Zoom entre espace-gaming.html et un jeu, sans changement de page : le jeu s'ouvre dans un cadre par-dessus l'espace gaming
   (ouvre et ferme, dans espace-gaming.html). Ce fichier est chargé des deux côtés : calcul du zoom pour l'espace gaming,
   signal « prêt » et bouton de retour pour le jeu. Jeu ouvert seul (lien direct, page rechargée) : page ordinaire. */
(()=>{
 const HI=2.3,LO=.4,ELAN=.45,PLEIN=.75,TAU=.45, // vitesse du zoom (logarithme de l'échelle, par seconde) : élan, plein régime, puis ralentissement sans arrêt
 clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),
 // vue au temps t (s) d'un zoom vers la bulle x, y dans une page W × H : échelle s et décalage X, Y
 vue=(z,t)=>{t=Math.max(0,t);
  const u=t<ELAN?HI*t*t/(2*ELAN):t<PLEIN?HI*(t-ELAN/2):HI*(PLEIN-ELAN/2)+LO*(t-PLEIN)+(HI-LO)*TAU*(1-Math.exp(-(t-PLEIN)/TAU)),
   s=Math.exp(u),p=clamp(t/1.1,0,1),m=p*p*(3-2*p),
   // la bulle glisse vers le centre, sans jamais découvrir le bord du décor
   dx=clamp((z.W/2-z.x)*m,-(z.W-z.x)*(s-1),z.x*(s-1)),dy=clamp((z.H/2-z.y)*m,-(z.H-z.y)*(s-1),z.y*(s-1));
  return{s,X:z.x*(1-s)+dx,Y:z.y*(1-s)+dy}},
 // place d'un calque collé à cette vue, qui remplit l'écran quand la vue vaut A (sans A : le décor lui-même)
 css=(V,A={s:1,X:0,Y:0})=>{const r=V.s/A.s;return`translate(${(V.X-r*A.X).toFixed(2)}px,${(V.Y-r*A.Y).toFixed(2)}px) scale(${r.toFixed(5)})`},
 // Le zoom est calculé d'avance (une étape tous les 1/50 s) et confié à la carte graphique : il reste fluide même quand
 // le script de la page est occupé, par exemple pendant le démarrage du jeu. temps(p) : instant de la vue, p de 0 à 1.
 jouer=(el,z,ms,temps,A,opts)=>{const N=Math.ceil(ms/20),k=[];for(let n=0;n<=N;n++)k.push({transform:css(vue(z,temps(n/N)),A)});
  return el.animate(k,{duration:ms,fill:'both',easing:'linear',...opts})};
 window.alefiaZoom={vue,jouer};

 // ---------- Dans un jeu ----------
 if(!/(snake|onlydown|runner)\.html$/.test(location.pathname))return;
 let hub=null;try{hub=parent!==window&&parent.alefiaHub||null}catch(e){}
 // page rechargée après une ouverture depuis l'espace gaming : Retour ne change que l'adresse, il faut charger la bonne page
 if(!hub){addEventListener('popstate',()=>location.reload());return}
 document.documentElement.classList.add('attend'); // compteurs immobiles tant que le jeu n'est pas affiché (retiré par l'espace gaming)
 window.alefiaFondu=true; // film irisé calculé par petits morceaux (espace/bulle.js)
 const charge=new Promise(r=>document.readyState==='complete'?r():addEventListener('load',r,{once:true})),
  calme=()=>new Promise(r=>window.requestIdleCallback?requestIdleCallback(r,{timeout:250}):setTimeout(r,60));
 window.alefiaPret=Promise.race([charge.then(()=>window.alefiaFilm),new Promise(r=>setTimeout(r,1500))]).then(calme);
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  if(/espace-gaming\.html$/.test(a.pathname)){e.preventDefault();hub.retour()}else a.target='_top'});
})();
