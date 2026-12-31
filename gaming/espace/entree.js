/* Entrée dans l'Espace gaming depuis le joystick de l'accueil, en deux clics (version A « Bulle », 29/12/2026).
   1er clic : une bulle sort du joystick, avec le fond du hub et le petit titre. 2e clic : elle éclate et le décor
   remplit l'écran. Pas de changement de page pendant le zoom (le navigateur figerait l'image 0,2 à 0,7 s) :
   espace-gaming.html est préparé dans un cadre invisible pendant que la bulle flotte (prepare), poursuit le même zoom
   (zoom) et apparaît en fondu ; l'adresse devient alors celle du hub (history.pushState). « Retour » fait le
   chemin inverse : le décor se referme en bulle, qui rentre dans le joystick (sort).
   Cadre pas prêt à temps : ouverture ordinaire de la page. */
(()=>{
const joy=document.getElementById('joy');if(!joy)return;
const OUVRE=460,FERME=220,ENTRE=1050,FONDU=600, // durées, ms
 FREIN=900,      // après ENTRE, la vue avance encore, de plus en plus lentement (ms)
 DOUX=240,         // appareil lent : simple fondu, sans zoom, à l'entrée et à la sortie, ms
 SORT=950,VOILE=190, // retour du hub dans le joystick ; début de ce retour, où le décor recouvre le hub, ms
 TRAINE=3000,    // durée de cette avance, ms ; au-delà, si le hub n'est toujours pas prêt, ouverture ordinaire
 D=[184,164],    // diamètre de la bulle, px : ordinateur, téléphone
 TITRE=.77,      // largeur du petit titre, en part du diamètre
 L1=637,L2=652,  // largeur des mots « espace » et « gaming » à l'échelle 1
 // adresses complètes, fixées au chargement : l'adresse de la page change quand le hub s'ouvre (pushState)
 IMG=new URL('./gaming/espace/',document.baseURI).href,
 HUB=new URL('./gaming/espace-gaming.html',document.baseURI).href,
 RM=matchMedia('(prefers-reduced-motion:reduce)'),TEL=matchMedia('(max-aspect-ratio:3/4)');
// même raison : l'icône de l'onglet garde son adresse complète
document.querySelectorAll('link[rel="icon"]').forEach(l=>{l.href=l.href});
const lerp=(a,b,p)=>a+(b-a)*p,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,p)=>{const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((x,i)=>lerp(x,b[k][i],p)):lerp(a[k],b[k],p);return o};

const st=document.createElement('style');st.textContent=`
#entree{position:fixed;inset:0;z-index:40;pointer-events:none}
#entree[hidden]{display:none}
#entree.entre{z-index:3000;overflow:hidden}
#entree .ca{position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;will-change:transform,opacity}
#entree .om{border-radius:50%;box-shadow:0 14px 34px rgba(46,26,92,.42)}
#entree .ce{border-radius:50%;overflow:hidden}
#entree .fo{background:#9486de url(${IMG}ordi-fond.webp) center/cover}
#entree .nu{width:100%;height:100%;background:radial-gradient(closest-side,rgba(52,24,122,.86) 0,rgba(52,24,122,.74) 58%,rgba(52,24,122,.12) 100%)}
#entree .hi{position:absolute;border-radius:50%;pointer-events:auto;cursor:pointer;-webkit-tap-highlight-color:transparent}
#entree .hi:focus-visible{outline:3px solid #fff;outline-offset:-8px;box-shadow:none}
#entree .hi[hidden]{display:none}
@media (max-aspect-ratio:3/4){#entree .fo{background-image:url(${IMG}tel-fond.webp)}}`;
document.head.appendChild(st);
const el=document.createElement('div');el.id='entree';el.hidden=true;
el.innerHTML=`<div class="ca om"></div><div class="ca ce"><div class="ca fo"></div><div class="ca nu"></div>
<img class="ca nua" alt=""><img class="ca nua" alt=""></div>
<img class="ca ple" alt=""><img class="ca ple" alt=""><img class="ca fi" alt=""><a class="hi" href="${HUB}" aria-label="Entrer dans l’Espace gaming" draggable="false"></a>`;
const $=q=>el.querySelector(q),om=$('.om'),ce=$('.ce'),fo=$('.fo'),nu=$('.nu'),fi=$('.fi'),hi=$('.hi'),nua=[...el.querySelectorAll('.nua')],ple=[...el.querySelectorAll('.ple')];
let W=1,H=1,d=D[0],G=1,kf=1,kp=1,cur=null,pret=null,
 SF=1; // échelle finale du fond : celle du décor animé du hub (1/.905), ou 1 s'il montre l'image fixe
// échelle du fond t ms après le clic ; le titre est à cette échelle divisée par SF, donc exactement en place à la fin
const zoom=t=>SF-(SF-1)*Math.exp(-Math.max(0,t-ENTRE)/FREIN);
function charge(){if(pret)return pret;const f=(i,n)=>{i.src=IMG+n;return i.decode().catch(()=>{})},g=new Image();
 return pret=Promise.all([f(nua[0],'mot-espace.webp'),f(nua[1],'mot-gaming.webp'),f(ple[0],'plein-espace.svg'),f(ple[1],'plein-gaming.svg'),f(fi,'bulle.webp'),f(new Image(),TEL.matches?'tel-texte.webp':'ordi-texte.webp'),f(g,TEL.matches?'tel-fond.webp':'ordi-fond.webp')])}

/* Fluidité : pendant l'animation, seuls `transform` et `opacity` changent, sur des calques dessinés une fois pour toutes
   à leur taille finale. Les étapes sont calculées d'avance et confiées au navigateur (`animate`) : la carte graphique
   suffit, sans rien redessiner. Ne pas y remettre de clip-path, de filtre, d'ombre ou de taille animés. */
// Un état : cercle (centre x, y, rayon r), mots a et b [x, y, échelle], z échelle minimale du fond,
// t petit titre (1 : lettres pleines, 0 : nuage), o ombre et f film (opacités), g taille du film
// décor plein écran, fond à l'échelle s
function plein(s=SF){let a,b;
 if(TEL.matches){const f=Math.min(W/390,H/844*1.15),k=345*f/L1,y=H*.03;a=[W/2-171*f,y+44*f,k];b=[W/2-171*f,y+166*f,k]}
 else{const w=1440*Math.min(W/1440,H/900*1.15),h=w*.2847,X=W/2-w/2,Y=H*.5055-h/2;a=[X+w*.068,Y+h*.2988,w*.415/L1];b=[X+w*.513,Y+h*.2866,w*.4245/L2]}
 const q=s/SF,v=m=>[W/2+(m[0]-W/2)*q,H/2+(m[1]-H/2)*q,m[2]*q];
 return{x:W/2,y:H/2,r:G/2,a:v(a),b:v(b),z:s,t:0,o:0,f:0,g:1.4}}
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

// ---------- Le hub, préparé dans un cadre invisible ----------
let cadre=null,rate=false;const titre=document.title;
const hub=()=>{try{return cadre&&cadre.contentWindow.alefiaHub||null}catch(e){return null}};
function prepare(){if(cadre||RM.matches||etat!=='ouvert')return;rate=false;cadre=document.createElement('iframe');
 cadre.title='Espace gaming';cadre.tabIndex=-1;cadre.setAttribute('aria-hidden','true');
 // taille de la fenêtre entière, barre de défilement comprise : rien à recalculer quand elle disparaît
 cadre.style.cssText=`position:fixed;left:0;top:0;width:${innerWidth}px;height:${innerHeight}px;border:0;z-index:-1;opacity:0;pointer-events:none`;
 cadre.onload=()=>{if(!hub())rate=true};cadre.src=HUB;document.body.appendChild(cadre)}
const autres=()=>[...document.body.children].filter(e=>e!==cadre&&e!==el);
// le hub prend la place de l'accueil ; le décor du zoom s'efface par-dessus
function montre(doux){etat='hub';autres().forEach(e=>e.inert=true);
 cadre.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;border:0;z-index:2999';cadre.removeAttribute('aria-hidden');cadre.tabIndex=0;
 history.pushState({hub:1},'',HUB);document.title='Espace gaming · Alèfia';
 if(doux){cadre.animate([{opacity:0},{opacity:1}],{duration:DOUX,easing:'ease-in-out'}).onfinish=()=>{if(etat!=='hub')return;if(flot){flot.cancel();flot=null}stop();el.hidden=true;cadre.contentWindow.focus()};return}
 el.animate([{opacity:1},{opacity:0}],{duration:FONDU,easing:'ease-in-out',fill:'forwards'}).onfinish=e=>{if(etat==='hub'){el.hidden=true;stop()}e.target.cancel();if(etat==='hub')cadre.contentWindow.focus()}}
function quitte(){if(cadre){cadre.remove();cadre=null}autres().forEach(e=>e.inert=false);document.title=titre;el.getAnimations().forEach(a=>a.cancel());cache()}
// Retour et Avancer : un jeu s'ouvre ou se ferme dans le hub, ou le hub se referme
addEventListener('popstate',e=>{if(etat==='hub'&&e.state&&e.state.hub)hub().jeu(e.state.jeu||null);else if(etat==='hub')sort();else if(e.state&&e.state.hub)location.reload()});

// ---------- Sur l'accueil : la bulle ----------
document.getElementById('games').after(el); // hors de .games, dont le z-index limiterait celui de la bulle
let etat='ferme',jeu=[],flot=null;
const centre=()=>{const r=joy.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function petit([x,y]=centre()){const X=clamp(x-d*.95,8,W-d-8),Y=y+14,k=d*TITRE/L2,
 // les deux mots l'un sous l'autre, centrés en hauteur d'après leurs lettres (de 54 à 325 à l'échelle 1)
 mx=X+d*(1-TITRE)/2,my=Y+d/2-189*k;
 return{x:X+d/2,y:Y+d/2,r:d/2,a:[mx+(L2-L1)/2*k,my,k],b:[mx,my+139*k,k],z:.35,t:1,o:1,f:1,g:1.04}}
function depart([x,y]=centre()){const p=petit([x,y]),q=19/p.r,t=m=>[x+(m[0]-p.x)*q,y+(m[1]-p.y)*q,m[2]*q];
 return{...p,x,y,r:19,a:t(p.a),b:t(p.b),z:.12}}
const inout=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,rebond=p=>1+2.3*Math.pow(p-1,3)+1.3*Math.pow(p-1,2);
const stop=()=>{jeu.forEach(a=>a.cancel());jeu=[]};
// f(p) : état à l'instant p (0 à 1) ; `pas` étapes par ms (une toutes les 1/120 s)
function anime(ms,f,fin,pas=.12){stop();const der=f(1);if(RM.matches){pose(der);fin&&fin();return}
 const N=Math.ceil(ms*pas),K=[];for(let n=0;n<=N;n++)calques(f(n/N)).forEach(([e,x,y,k,o],i)=>{(K[i]||(K[i]=[e,[]]))[1].push({transform:css(x,y,k),opacity:o})});
 jeu=K.map(([e,k])=>e.animate(k,{duration:ms,easing:'linear',fill:'both'}));
 const moi=jeu;jeu[0].onfinish=()=>{if(moi!==jeu)return;pose(der);stop();fin&&fin()}}
function flotte(){if(!RM.matches)flot=el.animate([{transform:'translateY(0)'},{transform:'translateY(5px)'},{transform:'translateY(0)'},{transform:'translateY(-5px)'},{transform:'translateY(0)'}],{duration:3900,iterations:Infinity,easing:'ease-in-out'})}
// arrête le flottement et rend l'état affiché à cet instant
function fige(){const y=flot?new DOMMatrixReadOnly(getComputedStyle(el).transform).m42:0;if(flot){flot.cancel();flot=null}
 const c=cur;return{...c,y:c.y+y,a:[c.a[0],c.a[1]+y,c.a[2]],b:[c.b[0],c.b[1]+y,c.b[2]]}}
function cache(){document.documentElement.style.overflow='';stop();if(flot){flot.cancel();flot=null}etat='ferme';el.hidden=true;if(rate&&cadre){cadre.remove();cadre=null}el.className='';hi.hidden=false;joy.setAttribute('aria-expanded','false')}
async function ouvre(clavier){etat='attend';joy.setAttribute('aria-expanded','true');
 await Promise.race([charge(),new Promise(r=>setTimeout(r,900))]);if(etat!=='attend')return;
 etat='ouvert';el.hidden=false;mesure();const a=depart(),p=petit();pose(p);
 anime(OUVRE,x=>mix(a,p,rebond(x)),()=>{prepare();
  // la préparation du hub fige l'image un instant : la bulle attend qu'elle soit finie pour flotter, on ne voit donc rien
  const t0=performance.now(),a=()=>{if(etat!=='ouvert'||flot)return;if(!cadre||rate||performance.now()-t0>1500||hub()&&hub().pret())requestAnimationFrame(()=>requestAnimationFrame(()=>{if(etat==='ouvert'&&!flot)flotte()}));else setTimeout(a,50)};a()});if(clavier)hi.focus({preventScroll:true})}
function ferme(retour){if(etat==='attend')return cache();if(etat!=='ouvert')return;etat='bouge';if(retour)joy.focus({preventScroll:true});
 const c=fige(),a=depart();anime(FERME,x=>mix(c,a,x*x),cache)}
// état à la part e du trajet entre une bulle c et le décor plein écran f
function trajet(c,f,e){const m=mix(c,f,e),de=(o,i)=>(o.b[i]-o.a[i])/o.a[2];
 // « gaming » s'écarte d'abord sur le côté, puis monte : les deux mots ne se croisent pas
 m.b[0]=m.a[0]+m.a[2]*lerp(de(c,0),de(f,0),clamp(e/.68,0,1));m.b[1]=m.a[1]+m.a[2]*lerp(de(c,1),de(f,1),clamp((e-.5)/.5,0,1));
 m.t=1-clamp((e-.03)/.4,0,1);return m}
// retour à l'accueil : le décor recouvre le hub en fondu, se referme en bulle et rentre dans le joystick
function sort(){if(RM.matches){quitte();joy.focus({preventScroll:true});return}
 etat='sort';document.title=titre;stop();
 // Retour pendant que le hub apparaît encore : ce fondu-là s'arrête où il en est
 const o0=el.hidden?0:+getComputedStyle(el).opacity;el.getAnimations().forEach(a=>a.cancel());
 const fin=()=>{quitte();joy.focus({preventScroll:true})};
 // appareil lent : simple fondu
 if(hub()&&hub().lent()){el.hidden=true;document.documentElement.style.overflow='';cadre.style.pointerEvents='none';cadre.animate([{opacity:1},{opacity:0}],{duration:DOUX,easing:'ease-in-out',fill:'forwards'}).onfinish=fin;return}
 SF=hub()&&hub().fixe()?1:1/.905;
 // place du joystick une fois la barre de défilement revenue
 const h=document.documentElement.style;h.overflow='';const j=centre();h.overflow='hidden';
 el.hidden=false;el.className='entre';hi.hidden=true;mesure(true);
 const f=plein(),c=depart(j);f.r*=1.12; // un peu de marge : l'écran reste couvert pendant le fondu
 el.animate([{opacity:o0},{opacity:1}],{duration:VOILE,easing:'ease-out'});
 setTimeout(()=>{if(etat==='sort'){h.overflow='';if(cadre)cadre.style.visibility='hidden'}},VOILE+20);
 anime(SORT,x=>{const e=1-inout(x),m=trajet(c,f,e);m.o=m.f=1-clamp((e-.12)/.4,0,1);m.g=1.04;return m},fin,.06)}
function entre(){if(etat!=='ouvert')return;prepare();etat='bouge';
 if(RM.matches){location.href=HUB;return}
 // appareil lent, hub prêt : simple fondu
 if(hub()&&hub().lent()&&hub().pret()){hub().entre(()=>1);document.documentElement.style.overflow='hidden';montre(true);return}
 const c=fige();mesure(true);SF=hub()&&hub().fixe()?1:1/.905;const f=plein(1),debut=performance.now(),temps=()=>performance.now()-debut;el.className='entre';hi.hidden=true;
 // la barre de défilement disparaît dès que le décor couvre la page
 setTimeout(()=>{if(etat==='bouge')document.documentElement.style.overflow='hidden'},ENTRE*.8);
 // dès que tout est couvert et que le hub est prêt, il se met en marche sous le décor, puis apparaît
 let parti=false;const voir=()=>{if(etat!=='bouge')return;const h=hub();
  if(h&&h.pret()){if(!parti){parti=true;cadre.style.zIndex=2999;cadre.style.opacity=1;h.entre(()=>zoom(temps()))}else if(temps()>=ENTRE)return montre()}
  else if(rate||temps()>ENTRE+TRAINE-400){location.href=HUB;return}
  requestAnimationFrame(voir)};
 setTimeout(voir,ENTRE-80);
 anime(ENTRE+TRAINE,y=>{const ms=y*(ENTRE+TRAINE),x=ms/ENTRE;if(x>=1)return{...plein(zoom(ms)),g:1.39,fx:c.x-d*.695,fy:c.y-d*.695};
  // la bulle éclate d'abord, puis la nébuleuse se répand ; à la fin, la vitesse est déjà celle de `zoom` : pas de coup de frein
  const u=clamp((x-.08)/.92,0,1),q=clamp(2*u-1,0,1),e=inout(u)+(SF>1?.08:0)*(q*q*q-q*q),m=trajet(c,f,e),pop=clamp(x/.22,0,1);
  m.o=1-pop;m.f=1-pop;m.g=1.04+.35*pop;m.fx=c.x-d*m.g/2;m.fy=c.y-d*m.g/2;return m},null,.06)}
joy.addEventListener('click',e=>etat==='ferme'?ouvre(e.detail===0):ferme());
for(const n of['pointerenter','pointerdown','focus'])joy.addEventListener(n,charge,{once:true});
hi.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();entre()});
document.addEventListener('pointerdown',e=>{if(!hi.contains(e.target)&&!joy.contains(e.target))ferme()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(etat==='ouvert'||etat==='attend')){e.preventDefault();ferme(true)}});
hi.addEventListener('blur',e=>{if(e.relatedTarget&&e.relatedTarget!==joy)ferme()});
const suit=()=>{if(etat!=='ouvert')return;if(!joy.getClientRects().length)return cache();stop();mesure();pose(petit());if(!flot)flotte()};
addEventListener('resize',()=>{if(cadre&&etat!=='hub'){cadre.style.width=innerWidth+'px';cadre.style.height=innerHeight+'px'}suit()});addEventListener('scroll',suit,{passive:true});
// retour sur l'accueil gardé en mémoire par le navigateur (si le hub y est ouvert, il reste ouvert)
addEventListener('pageshow',e=>{if(e.persisted&&etat!=='hub')cache()});
})();
