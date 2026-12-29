/* Entrée dans l'Espace gaming depuis le joystick de l'accueil, en deux clics (version A « Bulle », 29/12/2026).
   1er clic : une bulle sort du joystick, avec le fond du hub et le petit titre. 2e clic : elle éclate, le décor
   remplit l'écran, le petit titre devient le grand, puis espace-gaming.html s'ouvre.
   Chargé dans index.html (la bulle) et dans espace-gaming.html, où il garde la dernière image affichée
   jusqu'à ce que le vrai décor soit prêt, puis l'efface en fondu. */
(()=>{
const OUVRE=460,FERME=220,ENTRE=1050,FONDU=500, // durées, ms
 D=[184,164],    // diamètre de la bulle, px : ordinateur, téléphone
 TITRE=.77,      // largeur du petit titre, en part du diamètre
 L1=637,L2=652,  // largeur des mots « espace » et « gaming » à l'échelle 1
 HUB='./espace-gaming.html',CLE='alefia-entree',
 RM=matchMedia('(prefers-reduced-motion:reduce)'),TEL=matchMedia('(max-aspect-ratio:3/4)');
const lerp=(a,b,p)=>a+(b-a)*p,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,p)=>{const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((x,i)=>lerp(x,b[k][i],p)):lerp(a[k],b[k],p);return o};

const st=document.createElement('style');st.textContent=`
#entree{position:fixed;inset:0;z-index:40;pointer-events:none}
#entree[hidden]{display:none}
#entree.entre{z-index:3000;overflow:hidden}
#entree .ca{position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;will-change:transform,opacity}
#entree .om{border-radius:50%;box-shadow:0 14px 34px rgba(46,26,92,.42)}
#entree .ce{border-radius:50%;overflow:hidden}
#entree .fo{background:#9486de url(./espace/ordi-fond.webp) center/cover}
#entree .nu{width:100%;height:100%;background:radial-gradient(closest-side,rgba(52,24,122,.86) 0,rgba(52,24,122,.74) 58%,rgba(52,24,122,.12) 100%)}
#entree .hi{position:absolute;border-radius:50%;pointer-events:auto;cursor:pointer;-webkit-tap-highlight-color:transparent}
#entree .hi:focus-visible{outline:3px solid #fff;outline-offset:-8px;box-shadow:none}
#entree .hi[hidden]{display:none}
@media (max-aspect-ratio:3/4){#entree .fo{background-image:url(./espace/tel-fond.webp)}}`;
document.head.appendChild(st);
const el=document.createElement('div');el.id='entree';el.hidden=true;
el.innerHTML=`<div class="ca om"></div><div class="ca ce"><div class="ca fo"></div><div class="ca nu"></div>
<img class="ca nua" alt=""><img class="ca nua" alt=""></div>
<img class="ca ple" alt=""><img class="ca ple" alt=""><img class="ca fi" alt=""><a class="hi" href="${HUB}" aria-label="Entrer dans l’Espace gaming" draggable="false"></a>`;
const $=q=>el.querySelector(q),om=$('.om'),ce=$('.ce'),fo=$('.fo'),nu=$('.nu'),fi=$('.fi'),hi=$('.hi'),nua=[...el.querySelectorAll('.nua')],ple=[...el.querySelectorAll('.ple')];
let W=1,H=1,d=D[0],G=1,kf=1,kp=1,cur=null,pret=null;
function charge(){if(pret)return pret;const f=(i,n)=>{i.src='./espace/'+n;return i.decode().catch(()=>{})},g=new Image();
 return pret=Promise.all([f(nua[0],'mot-espace.webp'),f(nua[1],'mot-gaming.webp'),f(ple[0],'plein-espace.svg'),f(ple[1],'plein-gaming.svg'),f(fi,'bulle.webp'),f(g,TEL.matches?'tel-fond.webp':'ordi-fond.webp')])}

/* Fluidité : pendant l'animation, seuls `transform` et `opacity` changent, sur des calques dessinés une fois pour toutes
   à leur taille finale. Les étapes sont calculées d'avance et confiées au navigateur (`animate`) : la carte graphique
   suffit, sans rien redessiner. Ne pas y remettre de clip-path, de filtre, d'ombre ou de taille animés. */
// Un état : cercle (centre x, y, rayon r), mots a et b [x, y, échelle], z échelle minimale du fond,
// t petit titre (1 : lettres pleines, 0 : nuage), o ombre et f film (opacités), g taille du film
function plein(){let a,b;
 if(TEL.matches){const f=Math.min(W/390,H/844*1.15),k=345*f/L1,y=H*.03;a=[W/2-171*f,y+44*f,k];b=[W/2-171*f,y+166*f,k]}
 else{const w=1440*Math.min(W/1440,H/900*1.15),h=w*.2847,X=W/2-w/2,Y=H*.5055-h/2;a=[X+w*.068,Y+h*.2988,w*.415/L1];b=[X+w*.513,Y+h*.2866,w*.4245/L2]}
 return{x:W/2,y:H/2,r:G/2,a,b,z:1,t:0,o:0,f:0,g:1.4}}
function mesure(tout){W=tout?innerWidth:el.clientWidth||document.documentElement.clientWidth;H=el.clientHeight||innerHeight;d=D[innerWidth<=760?1:0];
 G=Math.ceil(Math.hypot(W,H))+8;kf=plein().a[2];kp=d*TITRE/L2;
 const t=(e,w,h)=>{e.style.width=w+'px';e.style.height=h+'px'};
 t(om,d,d);t(ce,G,G);t(fo,W,H);t(fi,d,d);
 t(nua[0],(L1+60)*kf,242*kf);t(nua[1],(L2+60)*kf,246*kf);t(ple[0],L1*kp,L1*kp*771/3591);t(ple[1],L2*kp,L2*kp*999/3761)}
// place de chaque calque pour un état : [élément, x, y, échelle, opacité]
function calques(c){const s=2*c.r/G,X=c.x-c.r,Y=c.y-c.r,dans=(e,x,y,k,o)=>[e,(x-X)/s,(y-Y)/s,k/s,o],
 // le fond couvre toujours la partie visible du cercle
 l=clamp(X,0,W),r=clamp(c.x+c.r,0,W),h=clamp(Y,0,H),b=clamp(c.y+c.r,0,H),z=Math.max(c.z,Math.min(1,(r-l+4)/W),Math.min(1,(b-h+4)/H)),
 fx=clamp(c.x-W*z/2,r-W*z,l),fy=clamp(c.y-H*z/2,b-H*z,h),q=c.r/(d/2),g=d*c.g/2;
 return[[om,X,Y,q,c.o],[ce,X,Y,s,1],dans(fo,fx,fy,z,1),[nu,0,0,1,c.t],
  // .01 au repos : le nuage est déjà dessiné quand la bulle éclate
  ...[c.a,c.b].map((m,i)=>dans(nua[i],m[0]-30*m[2],m[1]-30*m[2],m[2]/kf,Math.max(.01,1-c.t*c.t))),
  // hors du cercle : au repos, lettres à l'échelle 1, donc nettes
  ...[c.a,c.b].map((m,i)=>[ple[i],m[0],m[1]+m[2]*(i?186-L2*999/3761:182-L1*771/3591),m[2]/kp,c.t]),
  [fi,c.fx??c.x-g*q,c.fy??c.y-g*q,c.fx===undefined?c.g*q:c.g,c.f]]}
const css=(x,y,k)=>`translate(${x.toFixed(3)}px,${y.toFixed(3)}px) scale(${k.toFixed(5)})`;
function pose(c){cur=c;for(const[e,x,y,k,o]of calques(c)){e.style.transform=css(x,y,k);e.style.opacity=o}
 hi.style.cssText=`left:${c.x-c.r}px;top:${c.y-c.r}px;width:${2*c.r}px;height:${2*c.r}px`}

// ---------- Dans le hub : la dernière image de l'accueil reste affichée, puis s'efface ----------
const joy=document.getElementById('joy');
if(!joy){let t=0;try{t=+sessionStorage.getItem(CLE);sessionStorage.removeItem(CLE)}catch(e){}
 if(!t||Date.now()-t>10000||RM.matches)return;
 el.hidden=false;el.className='entre';el.setAttribute('aria-hidden','true');hi.hidden=true;
 st.textContent+='#ciel{transition:none!important}'; // le décor du hub est prêt d'un coup, sous cette image
 document.body.appendChild(el);mesure();pose(plein());
 const t0=performance.now(),voir=()=>{const c=document.getElementById('ciel'),s=document.getElementById('scene');
  if((c&&c.classList.contains('ok'))||(s&&s.classList.contains('fixe'))||performance.now()-t0>2500)
   requestAnimationFrame(()=>requestAnimationFrame(()=>{el.animate([{opacity:1},{opacity:0}],{duration:FONDU,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{el.remove();st.remove()}}));
  else setTimeout(voir,30)};
 charge().then(voir);return}

// ---------- Sur l'accueil : la bulle ----------
document.getElementById('games').after(el); // hors de .games, dont le z-index limiterait celui de la bulle
let etat='ferme',jeu=[],flot=null;
const centre=()=>{const r=joy.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function petit(){const[x,y]=centre(),X=clamp(x-d*.95,8,W-d-8),Y=y+14,k=d*TITRE/L2,
 // les deux mots l'un sous l'autre, centrés en hauteur d'après leurs lettres (de 54 à 325 à l'échelle 1)
 mx=X+d*(1-TITRE)/2,my=Y+d/2-189*k;
 return{x:X+d/2,y:Y+d/2,r:d/2,a:[mx+(L2-L1)/2*k,my,k],b:[mx,my+139*k,k],z:.35,t:1,o:1,f:1,g:1.04}}
function depart(){const[x,y]=centre(),p=petit(),q=19/p.r,t=m=>[x+(m[0]-p.x)*q,y+(m[1]-p.y)*q,m[2]*q];
 return{...p,x,y,r:19,a:t(p.a),b:t(p.b),z:.12}}
const inout=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,rebond=p=>1+2.3*Math.pow(p-1,3)+1.3*Math.pow(p-1,2);
const stop=()=>{jeu.forEach(a=>a.cancel());jeu=[]};
// f(p) : état à l'instant p (0 à 1) ; une étape toutes les 1/120 s
function anime(ms,f,fin){stop();const der=f(1);if(RM.matches){pose(der);fin&&fin();return}
 const N=Math.ceil(ms*.12),K=[];for(let n=0;n<=N;n++)calques(f(n/N)).forEach(([e,x,y,k,o],i)=>{(K[i]||(K[i]=[e,[]]))[1].push({transform:css(x,y,k),opacity:o})});
 jeu=K.map(([e,k])=>e.animate(k,{duration:ms,easing:'linear',fill:'both'}));
 const moi=jeu;jeu[0].onfinish=()=>{if(moi!==jeu)return;pose(der);stop();fin&&fin()}}
function flotte(){if(!RM.matches)flot=el.animate([{transform:'translateY(0)'},{transform:'translateY(5px)'},{transform:'translateY(0)'},{transform:'translateY(-5px)'},{transform:'translateY(0)'}],{duration:3900,iterations:Infinity,easing:'ease-in-out'})}
// arrête le flottement et rend l'état affiché à cet instant
function fige(){const y=flot?new DOMMatrixReadOnly(getComputedStyle(el).transform).m42:0;if(flot){flot.cancel();flot=null}
 const c=cur;return{...c,y:c.y+y,a:[c.a[0],c.a[1]+y,c.a[2]],b:[c.b[0],c.b[1]+y,c.b[2]]}}
function cache(){document.documentElement.style.overflow='';stop();if(flot){flot.cancel();flot=null}etat='ferme';el.hidden=true;el.className='';hi.hidden=false;joy.setAttribute('aria-expanded','false')}
async function ouvre(clavier){etat='attend';joy.setAttribute('aria-expanded','true');
 await Promise.race([charge(),new Promise(r=>setTimeout(r,900))]);if(etat!=='attend')return;
 if(!document.querySelector('link[rel=prefetch]')){const l=document.createElement('link');l.rel='prefetch';l.href=HUB;document.head.appendChild(l)}
 etat='ouvert';el.hidden=false;mesure();const a=depart(),p=petit();pose(p);
 anime(OUVRE,x=>mix(a,p,rebond(x)),flotte);if(clavier)hi.focus({preventScroll:true})}
function ferme(retour){if(etat==='attend')return cache();if(etat!=='ouvert')return;etat='bouge';if(retour)joy.focus({preventScroll:true});
 const c=fige(),a=depart();anime(FERME,x=>mix(c,a,x*x),cache)}
function entre(){if(etat!=='ouvert')return;etat='bouge';
 if(RM.matches){location.href=HUB;return}
 try{sessionStorage.setItem(CLE,Date.now()+ENTRE)}catch(e){}
 const c=fige();mesure(true);const f=plein();el.className='entre';hi.hidden=true;
 // la barre de défilement disparaît dès que le décor couvre la page ; le hub est demandé pendant les dernières images, presque immobiles
 setTimeout(()=>{if(etat==='bouge')document.documentElement.style.overflow='hidden'},ENTRE*.8);
 setTimeout(()=>{if(etat==='bouge')location.href=HUB},ENTRE-90);
 const de=(o,i)=>(o.b[i]-o.a[i])/o.a[2];
 anime(ENTRE,x=>{// la bulle éclate d'abord, puis la nébuleuse se répand
  const e=inout(clamp((x-.08)/.92,0,1)),m=mix(c,f,e),pop=clamp(x/.22,0,1);
  // « gaming » s'écarte d'abord sur le côté, puis monte : les deux mots ne se croisent pas
  m.b[0]=m.a[0]+m.a[2]*lerp(de(c,0),de(f,0),clamp(e/.68,0,1));m.b[1]=m.a[1]+m.a[2]*lerp(de(c,1),de(f,1),clamp((e-.5)/.5,0,1));
  m.t=1-clamp((e-.03)/.4,0,1);m.o=1-pop;m.f=1-pop;m.g=1.04+.35*pop;m.fx=c.x-d*m.g/2;m.fy=c.y-d*m.g/2;return m})}
joy.addEventListener('click',e=>etat==='ferme'?ouvre(e.detail===0):ferme());
for(const n of['pointerenter','pointerdown','focus'])joy.addEventListener(n,charge,{once:true});
hi.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();entre()});
document.addEventListener('pointerdown',e=>{if(!hi.contains(e.target)&&!joy.contains(e.target))ferme()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(etat==='ouvert'||etat==='attend')){e.preventDefault();ferme(true)}});
hi.addEventListener('blur',e=>{if(e.relatedTarget&&e.relatedTarget!==joy)ferme()});
const suit=()=>{if(etat!=='ouvert')return;if(!joy.getClientRects().length)return cache();stop();mesure();pose(petit());if(!flot)flotte()};
addEventListener('resize',suit);addEventListener('scroll',suit,{passive:true});
// retour depuis le hub (page gardée en mémoire par le navigateur)
addEventListener('pageshow',e=>{if(e.persisted)cache()});
})();
