/* Zoom continu et fondu enchaîné entre espace-gaming.html et un jeu, dans tous les navigateurs.
   L'espace gaming laisse dans sessionStorage une image du décor zoomé et l'heure de départ du zoom ;
   le jeu l'affiche par-dessus sa page, poursuit le même zoom à la même vitesse et l'efface.
   Sans image en attente (ouverture directe du jeu), rien ne se passe. */
(()=>{
 const FONDU=850, // durée du fondu, ms
 // vitesse du zoom (logarithme de l'échelle, par seconde) : élan, plein régime, puis ralentissement sans arrêt
 HI=2.3,LO=.4,ELAN=.45,PLEIN=.75,TAU=.45,
 clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),
 now=()=>performance.timeOrigin+performance.now(),
 // vue au temps t (s) d'un zoom vers la bulle x, y dans une page W × H : échelle s et décalage X, Y
 vue=(z,t)=>{t=Math.max(0,t);
  const u=t<ELAN?HI*t*t/(2*ELAN):t<PLEIN?HI*(t-ELAN/2):HI*(PLEIN-ELAN/2)+LO*(t-PLEIN)+(HI-LO)*TAU*(1-Math.exp(-(t-PLEIN)/TAU)),
   s=Math.exp(u),p=clamp(t/1.1,0,1),m=p*p*(3-2*p),
   // la bulle glisse vers le centre, sans jamais découvrir le bord du décor
   dx=clamp((z.W/2-z.x)*m,-(z.W-z.x)*(s-1),z.x*(s-1)),dy=clamp((z.H/2-z.y)*m,-(z.H-z.y)*(s-1),z.y*(s-1));
  return{s,X:z.x*(1-s)+dx,Y:z.y*(1-s)+dy}};
 // Le zoom est confié d'avance au navigateur (étapes calculées toutes les 1/50 s) : il reste fluide
 // même quand le script de la page est occupé, par exemple pendant le démarrage du jeu.
 const jouer=(el,z,de,a,forme)=>{const N=Math.ceil((a-de)*50),k=[];for(let n=0;n<=N;n++)k.push({transform:forme(vue(z,de+(a-de)*n/N))});
  const an=el.animate(k,{duration:(a-de)*1000,fill:'both',easing:'linear'}),ici=document.timeline.currentTime;
  an.startTime=(ici??performance.now())-(now()-z.t0-de*1000);return an};
 const css=(x,y,s)=>`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${s.toFixed(4)})`;
 window.alefiaZoom={vue,now,jouer:(el,z)=>jouer(el,z,0,6,V=>css(V.X,V.Y,V.s))};

 let d=null;try{d=JSON.parse(sessionStorage.getItem('alefia-fondu'));
  if(d&&!location.pathname.endsWith(d.page))return;sessionStorage.removeItem('alefia-fondu')}catch(e){}
 if(!d||now()-d.t0>10000)return;
 const v=document.createElement('div'),i=new Image();v.setAttribute('aria-hidden','true');
 v.style.cssText='position:fixed;inset:0;z-index:2147483647;overflow:hidden;pointer-events:none;background:#9486de;will-change:opacity';
 i.alt='';i.decoding='sync';i.style.cssText=`position:absolute;left:0;top:0;width:${d.W}px;height:${d.H}px;max-width:none;transform-origin:0 0;will-change:transform`;
 window.alefiaFondu=true;i.src=d.img;v.appendChild(i);document.documentElement.appendChild(v);
 const A=vue(d,d.ta);
 jouer(i,d,d.ta,6,V=>{const r=V.s/A.s;return css(V.X-r*A.X,V.Y-r*A.Y,r)});
 const fin=()=>v.remove(),calme=()=>new Promise(r=>window.requestIdleCallback?requestIdleCallback(r,{timeout:350}):setTimeout(r,120));
 const pret=new Promise(r=>document.readyState==='complete'?r():addEventListener('load',r,{once:true}));
 // le fondu attend que le jeu ait fini de démarrer ; le zoom, lui, continue pendant ce temps
 Promise.all([i.decode().catch(()=>{}),Promise.race([pret.then(()=>window.alefiaFilm),new Promise(r=>setTimeout(r,1200))])]).then(calme).then(()=>{
  v.animate([{opacity:1},{opacity:0}],{duration:FONDU,easing:'cubic-bezier(.35,0,.5,1)',fill:'forwards'}).onfinish=fin});
 setTimeout(fin,5000);
})();
