/* Pages de jeu « dans la bulle » : ciel, grande bulle autour de l'écran et petit rebond des compteurs.
   À charger au début de <main class="scene">. Le film irisé est calculé à la taille exacte de l'écran (jamais étiré). */
(()=>{
 const main=document.querySelector('main.scene'),ciel=document.createElement('div'),vue=document.createElement('div'),c=document.createElement('canvas');
 ciel.className='ciel';vue.className='bulle-vue';ciel.setAttribute('aria-hidden','true');vue.setAttribute('aria-hidden','true');
 vue.appendChild(c);main.prepend(vue);document.body.prepend(ciel);
 const {abs,max,min,hypot,atan2,sin,cos,exp,sqrt,pow,round,PI}=Math;
 let fait='';
 // d'une traite, ou par morceaux de 6 ms (doux) quand la page s'ouvre sous le zoom de l'espace gaming : il ne s'arrête pas
 async function film(doux){
  const w=vue.clientWidth,h=vue.clientHeight;if(!w||!h||fait===w+'x'+h)return;fait=w+'x'+h;
  const rad=min(parseFloat(getComputedStyle(vue).borderTopLeftRadius)||60,w/2,h/2),tel=w<760;
  const L=tel?62:min(230,h*.27),sc=tel?1:.6,W=round(w*sc),H=round(h*sc);
  c.width=W;c.height=H;const x=c.getContext('2d'),im=x.createImageData(W,H),D=im.data;
  // reflet blanc en arc de cercle : distance au bord, épaisseur, direction, étendue
  const arc=(r,a,rr,wd,an,sp)=>{const e=(r-rr)/wd;if(e*e>9)return 0;const t=abs(((a-an+PI)%(2*PI)+2*PI)%(2*PI)-PI);return t<sp?exp(-e*e)*pow(1-t/sp,.8):0};
  const ici=fait;let t0=performance.now();
  for(let j=0;j<H;j++){
   if(doux&&performance.now()-t0>6){await new Promise(r=>setTimeout(r));if(ici!==fait)return;t0=performance.now()}
   const Y=(j+.5)/sc-h/2,qy=abs(Y)-(h/2-rad);
   for(let i=0;i<W;i++){const X=(i+.5)/sc-w/2,qx=abs(X)-(w/2-rad);
    const d=hypot(max(qx,0),max(qy,0))+min(max(qx,qy),0)-rad,r=min(1,1+d/L);if(r<.42)continue;
    const U=X/(w/2),V=Y/(h/2),a=atan2(V,U),al=min(.92,pow(1-sqrt(1-r*r),2.6));
    const ph=(2.2+3.2*r**5+.55*sin(a*2+.6)+.35*sin(3*a+U*3)+.9*V)*2.1;
    const li=min(1,arc(r,a,.86,.035,-2.35,.55)*.6+arc(r,a,.88,.016,.72,.6)*.45+arc(r,a,.967,.014,-2.2,1.5)*.85+arc(r,a,.967,.014,.9,1.2)*.7);
    const A=al+li*(1-al),n=(j*W+i)*4;if(A<.004)continue;
    for(let q=0;q<3;q++)D[n+q]=255*((.75+.25*cos(ph-(q?q*2.05:0)))*al+li*(1-al))/A;
    D[n+3]=255*A}}
  x.putImageData(im,0,0);
 }
 if(window.alefiaFondu)window.alefiaFilm=new Promise(r=>requestAnimationFrame(()=>setTimeout(r))).then(()=>film(true));else film();
 let t=0;new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(film,fait?120:200)}).observe(vue);
 // une petite bulle rebondit quand son nombre change (sauf data-calme : la profondeur change sans arrêt)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.sat:not([data-calme]) strong').forEach(s=>{let v=s.textContent;
   new MutationObserver(()=>{if(s.textContent===v)return;v=s.textContent;
    s.closest('.sat').animate([{scale:1},{scale:1.12,offset:.35},{scale:.97,offset:.7},{scale:1}],{duration:420,easing:'ease-out'})}).observe(s,{childList:true,characterData:true,subtree:true})})});
})();
