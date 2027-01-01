var ZV="L1 L2 L3 L4 L5 L6 L8 VI BR DM VX RC",ZVE=ZV+" EL",ZC="L3 L6 L8",ZS="L9 MA NO",ZJ="L7 OU SE",ZEO="L1 L2 L4 L5 VI BR DM VX RC";
var EN={V:["Vinatier","04 37 91 55 55"],S:["Saint-Cyr","04 72 42 19 19"],J:["Saint-Jean-de-Dieu","04 37 90 10 10"]};
var ETAB_LABEL={V:"Vinatier",S:"Saint-Cyr",J:"Saint-Jean-de-Dieu",H:"Hors secteur",M:"Santé Mentale et Communauté",R:"Hôpital Édouard Herriot",A:"Association d'utilité publique",L:"Association loi 1901",T:"40 avenue Victor Hugo 69160 Tassin La Demi-Lune",U:"102 Rue de Marseille 69007 Lyon",F:"Hôpital Femme Mère Enfant",Q:"Assurance Maladie",B:"Groupe Santé Basque Développement",K:"Groupe Ykoé",W:"Hôpital Pierre Wertheimer"};
var ZE={L1:"V",L2:"V",L3:"V",L4:"V",L5:"V",L6:"V",L8:"V",VI:"V",BR:"V",DM:"V",VX:"V",RC:"V",EL:"V",L9:"S",MA:"S",NO:"S",VF:"S",ARBRESLE:"S",CALUIRE:"S",ECULLY:"S",LIMONEST:"S",L7:"J",OU:"J",SE:"J",VIENNE:"H",ROANNE:"H",FR:"H",V:"V",S:"S",J:"J"};
var ZL={};ZL[ZV]=ZL[ZVE]="Territoire du Vinatier";ZL[ZC]="Lyon 3e, 6e, 8e";ZL[ZS]="Territoire de Saint-Cyr";ZL[ZJ]="Territoire de Saint-Jean-de-Dieu";ZL[ZEO]="Pôles Est et Ouest du Vinatier";ZL.MA="Monts d’Or / L’Arbresle";
var ZONE_NAMES={L1:"Lyon 1er",L2:"Lyon 2e",L3:"Lyon 3e",L4:"Lyon 4e",L5:"Lyon 5e",L6:"Lyon 6e",L7:"Lyon 7e",L8:"Lyon 8e",L9:"Lyon 9e",VI:"Villeurbanne",BR:"Bron",DM:"Décines / Meyzieu",VX:"Vaulx-en-Velin",RC:"Rillieux / Caluire / Neuville",EL:"Est lyonnais",MA:"Monts d’Or / L’Arbresle",NO:"Rhône Nord-Ouest",OU:"Ouest lyonnais",SE:"Sud-Est lyonnais",RHONE:"Territoire du Rhône",VF:"Villefranche",VIENNE:"Vienne",ROANNE:"Roanne",ARBRESLE:"L’Arbresle",CALUIRE:"Caluire-et-Cuire",ECULLY:"Écully",LIMONEST:"Limonest",V:"Territoire du Vinatier",S:"Territoire de Saint-Cyr",J:"Territoire de Saint-Jean-de-Dieu"};
var LY=["1er","2e","3e","4e","5e","6e","7e","8e","9e"],COM=[];
LY.forEach(function(l,i){COM.push(["Lyon "+l,"L"+(i+1)])});
[["Villeurbanne","VI"],["Bron","BR"],["Décines-Charpieu","DM"],["Meyzieu","DM"],["Vaulx-en-Velin","VX"],["Rillieux-la-Pape","RC"],["Caluire-et-Cuire","RC"],["Neuville-sur-Saône","RC"],["Chassieu","EL"],["Genas","EL"],["Saint-Cyr-au-Mont-d’Or","MA"],["L’Arbresle","MA"],["Villefranche-sur-Saône","NO"],["Tarare","NO"],["Belleville-en-Beaujolais","NO"],["Anse","NO"],["Beaujeu","NO"],["Thizy-les-Bourgs","NO"],["Amplepuis","NO"],["Gleizé","NO"],["Lamure-sur-Azergues","NO"],["Le Bois-d’Oingt","NO"],["Monsols","NO"],["Tassin-la-Demi-Lune","OU"],["Brindas","OU"],["Sainte-Foy-lès-Lyon","OU"],["Oullins","OU"],["Saint-Genis-Laval","OU"],["Irigny","OU"],["Mornant","OU"],["Yzeron","OU"],["Saint-Symphorien-sur-Coise","OU"],["Saint-Laurent-de-Chamousset","OU"],["Grigny","OU"],["Givors","SE"],["Condrieu","SE"],["Feyzin","SE"],["Saint-Priest","SE"],["Saint-Symphorien-d’Ozon","SE"],["Saint-Fons","SE"],["Vénissieux","SE"],["Écully","ECULLY"],["Limonest","LIMONEST"],["Roanne","ROANNE"],["Vienne","VIENNE"]].forEach(function(c){COM.push(c)});
function comKey(t){return nz(t).replace(/œ/g,"oe").replace(/æ/g,"ae").replace(/[-']/g," ").replace(/\bste\b/g,"sainte").replace(/\bst\b/g,"saint").replace(/\s+/g," ").trim()}
/* Autres communes du Rhône et de la Métropole (25/12/2026), d’après l’annuaire des structures du Vinatier : communes du Vinatier, communes rattachées à Saint-Jean-de-Dieu ; les autres communes relèvent de Saint-Cyr. Sept communes corrigées le 31/12/2026 d’après la carte des secteurs adultes (anciens cantons) et celle de l’ANAP. « ? » (aucune aujourd’hui) : rattachement incertain, pas de secteur proposé. */
var COM_SECT={"V": "Cailloux-sur-Fontaines|Colombier-Saugnieu|Fleurieu-sur-Saône|Fontaines-Saint-Martin|Fontaines-sur-Saône|Genay|Jonage|Jons|Montanay|Pusignan|Rochetaillée-sur-Saône|Saint-Bonnet-de-Mure|Saint-Laurent-de-Mure|Sathonay-Camp|Sathonay-Village", "S": "Affoux|Aigueperse|Albigny-sur-Saône|Alix|Ambérieux|Ancy|Arnas|Avenas|Azolette|Bagnols|Belleville|Belmont-d'Azergues|Bessenay|Bibost|Blacé|Bourg-de-Thizy|Bully|Cenves|Cercié|Chambost-Allières|Chamelet|Champagne-au-Mont-d'Or|Charentay|Charnay|Chasselay|Châtillon|Chazay-d'Azergues|Chénas|Chénelette|Chessy|Chevinay|Chiroubles|Civrieux-d'Azergues|Claveisolles|Cogny|Collonges-au-Mont-d'Or|Corcelles-en-Beaujolais|Cours|Cours-la-Ville|Couzon-au-Mont-d'Or|Cublize|Curis-au-Mont-d'Or|Dardilly|Denicé|Deux-Grosnes|Dième|Dommartin|Dracé|Émeringes|Éveux|Fleurie|Fleurieux-sur-l'Arbresle|Frontenas|Grandris|Jarnioux|Joux|Juliénas|Jullié|La Chapelle-de-Mardore|La Tour-de-Salvagny|Lacenas|Lachassagne|Lancié|Lantignié|Le Breuil|Le Perréon|Légny|Lentilly|Les Ardillats|Les Chères|Les Olmes|Les Sauvages|Létra|Liergues|Limas|Lissieu|Lozanne|Lucenay|Marchampt|Marcilly-d'Azergues|Marcy|Mardore|Marnand|Meaux-la-Montagne|Moiré|Montmelas-Saint-Sorlin|Morancé|Nuelles|Odenas|Oingt|Ouroux|Poleymieux-au-Mont-d'Or|Pommiers|Pont-Trambouze|Pontcharra-sur-Turdine|Porte des Pierres Dorées|Pouilly-le-Monial|Poule-les-Écharmeaux|Propières|Quincié-en-Beaujolais|Quincieux|Ranchal|Régnié-Durette|Rivolet|Ronno|Sain-Bel|Saint-Appolinaire|Saint-Bonnet-des-Bruyères|Saint-Bonnet-le-Troncy|Saint-Christophe|Saint-Clément-de-Vers|Saint-Clément-sur-Valsonne|Saint-Cyr-le-Chatoux|Saint-Didier-au-Mont-d'Or|Saint-Didier-sur-Beaujeu|Saint-Étienne-des-Oullières|Saint-Étienne-la-Varenne|Saint-Forgeux|Saint-Georges-de-Reneins|Saint-Germain-au-Mont-d'Or|Saint-Germain-Nuelles|Saint-Germain-sur-l'Arbresle|Saint-Igny-de-Vers|Saint-Jacques-des-Arrêts|Saint-Jean-d'Ardières|Saint-Jean-des-Vignes|Saint-Jean-la-Bussière|Saint-Julien|Saint-Julien-sur-Bibost|Saint-Just-d'Avray|Saint-Lager|Saint-Laurent-d'Oingt|Saint-Loup|Saint-Mamert|Saint-Marcel-l'Éclairé|Saint-Nizier-d'Azergues|Saint-Pierre-la-Palud|Saint-Romain-au-Mont-d'Or|Saint-Romain-de-Popey|Saint-Vérand|Saint-Vincent-de-Reins|Sainte-Paule|Salles-Arbuissonnas-en-Beaujolais|Sarcey|Savigny|Sourcieux-les-Mines|Taponas|Ternand|Theizé|Thel|Thizy|Trades|Val d'Oingt|Valsonne|Vaux-en-Beaujolais|Vauxrenard|Vernay|Ville-sur-Jarnioux|Villié-Morgon|Vindry-sur-Turdine", "J": "Ampuis|Aveize|Beauvallon|Brignais|Brullioles|Brussieu|Chabanière|Chambost-Longessaigne|Chaponnay|Chaponost|Charbonnières-les-Bains|Charly|Chassagny|Chaussan|Coise|Communay|Corbas|Courzieu|Craponne|Dareizé|Duerne|Échalas|Francheville|Grézieu-la-Varenne|Grézieu-le-Marché|Grigny-sur-Rhône|Haute-Rivoire|La Chapelle-sur-Coise|La Mulatière|Larajasse|Les Haies|Les Halles|Loire-sur-Rhône|Longes|Longessaigne|Marcy-l'Étoile|Marennes|Messimy|Meys|Millery|Mions|Montagny|Montromant|Montrottier|Orliénas|Oullins-Pierre-Bénite|Pierre-Bénite|Pollionnay|Pomeys|Riverie|Rontalon|Saint-Andéol-le-Château|Saint-André-la-Côte|Saint-Clément-les-Places|Saint-Cyr-sur-le-Rhône|Saint-Didier-sous-Riverie|Saint-Genis-l'Argentière|Saint-Genis-les-Ollières|Saint-Jean-de-Touslas|Saint-Laurent-d'Agny|Saint-Laurent-de-Vaux|Saint-Martin-en-Haut|Saint-Maurice-sur-Dargoire|Saint-Pierre-de-Chandieu|Saint-Romain-en-Gal|Saint-Romain-en-Gier|Saint-Sorlin|Sainte-Catherine|Sainte-Colombe|Sainte-Consorce|Sainte-Foy-l'Argentière|Sérézin-du-Rhône|Simandres|Solaize|Soucieu-en-Jarrest|Souzy|Taluyers|Ternay|Thurins|Toussieu|Trèves|Tupin-et-Semons|Vaugneray|Vernaison|Villechenève|Vourles"};
Object.keys(COM_SECT).forEach(function(z){COM_SECT[z].split("|").forEach(function(c){if(!COM.some(function(x){return comKey(x[0])===comKey(c)}))COM.push([c,z])})});
var AGES=[["E","Enfant","0-11 ans"],["A","Ado","12-17 ans"],["J","Jeune adulte","18-25 ans"],["D","Adulte","26-64 ans"],["S","Personne âgée","65 ans et plus"]];
var MODES=[["a","Ambulatoire","Ambulatoire, hôpital de jour, équipes mobiles"],["h","Hospitalisation","Hospitalisation temps plein"]];
var SPE=[["t","TS/IS","Tentative de suicide / idées suicidaires"],["p","PEP","Premier épisode psychotique"],["y","Psychotique",null],["x","Thymique/Anxieux",null],["i","Bipolarité",null],["b","Border","Trouble de la personnalité borderline"],["w","Travail",null],["r","Précarité",null],["a","Addicto",null],["e","ASE","Aide sociale à l’enfance / foyer"],["u","Trauma",null,true],["d","Étudiant",null,true],["n","TND","Trouble du neurodéveloppement",true],["f","TNF","Trouble Neurologique Fonctionnel"],["s","Refus scolaire anxieux",null,true],["h","Harcèlement",null,true],["c","TCA",null,true],["o","TOC",null,true],["l","LGBT+",null,true],["v","VIF","Violences intrafamiliales",true],["g","Aidant",null]];
/* Données Notion : [nom, établissement, âges, modalité, objectif inutilisé, caractéristiques, territoire PDF ou proximité MDA, détail, téléphone, lien, vérifié ignoré, type, secteur Notion, liens multiples facultatifs, urgence]. */
/* Données : chargées depuis dispositifs.json (copie statique de la base Notion). Indices internes : 0 nom, 1 établissement, 2 âges, 3 modalité, 4 objectif inutilisé, 5 caractéristiques, 6 territoire, 7 détails, 8 téléphone, 9 lien, 10 vérifié ignoré, 11 types, 12 secteur, 13 liens multiples, 14 adressage, 15 précision de l’âge (« 13-18 ans »), 16 mail. */
var D=[];
function fromJson(d){return[d.dispositif,(d.etablissement&&d.etablissement.code)||"",(d.ages&&d.ages.codes)||"",(d.modalite&&d.modalite.codes)||"",d.objectif||"",(d.caracteristiques&&d.caracteristiques.codes)||"",d.territoire||"",d.details||"",d.telephone||"",d.lien||"",d.verifie||0,d.types||[],d.secteur||"",d.liens&&d.liens.length?d.liens.map(function(l){return[l.libelle,l.url,l.ligne]}):null,d.adressage||"",(d.ages&&d.ages.precision)||"",d.mail||""]}
var S={age:null,etab:null,zone:null,mode:[],spe:[]};
/* Regroupement d’affichage des caractéristiques (interface seulement, pas une donnée Notion). */
var SPE_GROUP={t:"r",p:"c",y:"c",x:"c",b:"c",w:"x",a:"c",u:"c",n:"c",c:"c",o:"c",r:"x",e:"x",d:"x",s:"x",h:"x",l:"x",v:"x",i:"c",f:"c",g:"x"};
/* Recherche par nom : mots qui mènent aussi aux fiches d’une situation (31/12/2026). Libellé et infobulle de la situation sont ajoutés d’office. Interface seulement, pas une donnée Notion. */
var SPE_SYN={t:"suicide suicidaire suicidaires ts",p:"psychose",y:"psychose schizophrénie délire hallucinations",x:"dépression dépressif anxiété angoisse bipolaire bipolarité",b:"limite",w:"burnout burn-out épuisement professionnel",r:"précaire sdf sans-abri",a:"addiction addictions addictologie alcool cannabis tabac cocaïne héroïne opiacés drogue drogues toxicomanie",e:"",u:"traumatisme psychotraumatisme tspt ptsd",d:"étudiante université",n:"tdah autisme tsa",s:"phobie scolaire",h:"cyberharcèlement",c:"troubles des conduites alimentaires anorexie boulimie hyperphagie",o:"trouble obsessionnel compulsif obsessions",l:"lgbt homophobie transphobie",v:"violences conjugales",i:"bipolaire maniaque",f:"conversion dissociative",g:"aidants proches famille entourage"};
function words(s){return nz(s).split(/[^a-z0-9]+/).filter(Boolean)}
/* Situations désignées par la recherche : chaque mot tapé est le début d’un mot de la situation (3 lettres au moins, sauf « TS » ; les petits mots comme « de » sont ignorés). */
function speFind(q){var w=words(q).filter(function(t){return["de","du","des","la","le","les","l","d","et"].indexOf(t)<0});if(!w.length||!w.some(function(t){return t.length>2||t==="ts"}))return[];
 return SPE.filter(function(s){var v=words(s[1]+" "+(s[2]||"")+" "+SPE_SYN[s[0]]);return w.every(function(t){return v.some(function(m){return t.length>2?m.indexOf(t)===0:m===t})})}).map(function(s){return s[0]})}
/* Recherche mot par mot (31/12/2026) : chaque mot tapé doit être le début d’un mot de la fiche (nom, établissement, détails, type, âge, boutons, situations), dans n’importe quel ordre. 1 ou 2 caractères : mot exact, sauf le dernier mot, en cours de frappe. Le « s » du pluriel est facultatif. Apostrophes ignorées (« peps » = « PEP'S »). */
var STOP=["de","du","des","la","le","les","l","d","et","a","au","aux","en","un","une","pour"];
var WORD_ALIAS={st:"saint",sjd:"sjdd",em:"mobile",ados:"ado",urgences:"urgence"};
var ETAB_ALIAS={J:"sjdd arhm",F:"hfme hcl",R:"heh hcl",M:"smc",B:"sbd",W:"hcl neurologique"};
var AGE_ALIAS={E:"pédopsychiatrie pédopsy mineur",A:"adolescent pédopsychiatrie pédopsy mineur",J:"",D:"",S:"gériatrie géronto sujet âgé"};
function qWords(q){var w=nz(q).replace(/\b(l|d|s|qu)'/g," ").replace(/'/g,"").split(/[^a-z0-9]+/).filter(Boolean),k=w.filter(function(t){return STOP.indexOf(t)<0});return(k.length?k:w).map(function(t){return WORD_ALIAS[t]||t})}
function hayWords(s){return words(s).concat(words(nz(s).replace(/'/g,"")))}
function allIn(w,h){return w.length>0&&w.every(function(t,i){var s=t.length>4&&/s$/.test(t)?t.slice(0,-1):t;return h.some(function(m){return t.length>2||i===w.length-1?m.indexOf(s)===0:m===t})})}
function hayText(x){return hayWords([x[0],ETAB_LABEL[x[1]],ETAB_ALIAS[x[1]]||"",x[7],typesOf(x).join(" "),/jour/i.test(typesOf(x).join(" "))?"hdj":"",(x[13]||[]).map(function(l){return l[0]}).join(" "),isNear(x)?nearOf(x).l.map(function(m){return m.nom+" "+m.adresse}).join(" "):""].join(" "))}
function hayFull(x){return hayText(x).concat(hayWords(AGES.filter(function(a){return x[2].indexOf(a[0])>=0}).map(function(a){return a[1]+" "+AGE_ALIAS[a[0]]}).join(" ")+" "+SPE.filter(function(s){return x[5].indexOf(s[0])>=0}).map(function(s){return s[1]+" "+(s[2]||"")+" "+SPE_SYN[s[0]]}).join(" ")))}
function speHas(x,l){return l.some(function(k){return x[5].indexOf(k)>=0})}
var OPEN=null,TAB="all";
function nz(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']/g,"'").trim()}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function chips(id,items,key,multi,after){
 var el=document.getElementById(id);
 function sync(){
  Array.prototype.forEach.call(el.querySelectorAll(".ch[data-chip]"),function(c){
   var code=c.getAttribute("data-chip"),selected=multi===true||multi==="single"?S[key].indexOf(code)>=0:S[key]===code;
   c.setAttribute("aria-pressed",String(selected));
  });
 }
 items.forEach(function(it){
  var b=document.createElement("button");
  b.type="button";
  b.className="ch"+(key==="etab"?" etab-filter-"+it[0]:"");
  b.setAttribute("data-chip",it[0]);
  b.textContent=it[1];
  if(it[2])b.setAttribute("data-tip",it[2]);
  b.setAttribute("aria-pressed","false");
  b.onclick=function(){
   if(!SPE_HOLD)b.classList.remove("picked");
   var on=b.getAttribute("aria-pressed")==="true";
   if(multi==="single")S[key]=on?[]:[it[0]];
   else if(multi){
    var i=S[key].indexOf(it[0]);
    if(i<0){
     if(key==="spe"&&(it[0]==="p"||it[0]==="y")){
      var other=it[0]==="p"?"y":"p",j=S[key].indexOf(other);
      if(j>=0)S[key].splice(j,1);
     }
     S[key].push(it[0]);
    }else S[key].splice(i,1);
   }else S[key]=on?null:it[0];
   sync();
   if(after)after();
   clearQ();
   if(key==="spe"&&!SPE_HOLD){var sq=document.getElementById("speq");if(sq.value){sq.value="";filterSpe()}}
   render();
  };
  if(key==="spe"){b.setAttribute("data-label",it[1]);document.getElementById("spe-"+(SPE_GROUP[it[0]]||"c")).appendChild(b)}
  else if(key==="etab"){if(it[0]==="H")el.insertBefore(b,el.querySelector(".com-field"));else el.querySelector(".trio").appendChild(b)}
  else el.appendChild(b);
 });
 sync();
}
chips("etab",[["V","Vinatier"],["S","Saint-Cyr"],["J","Saint-Jean-de-Dieu"],["H","Hors secteur"]],"etab",false,function(){S.zone=null;S.cl=null;S.bad=null;document.getElementById("com").value=""});
chips("age",AGES,"age",false);chips("mode",MODES,"mode","single");chips("spe",SPE,"spe",true);
/* Âge et Soins : un fond violet glisse sous le bouton choisi. */
function segs(){["age","mode"].forEach(function(id){segSlide(document.getElementById(id))})}
function segSlide(g){var ind=g.querySelector(".seg-ind");if(!ind){ind=document.createElement("span");ind.className="seg-ind";ind.setAttribute("aria-hidden","true");g.insertBefore(ind,g.firstChild)}var on=g.querySelector('.ch[aria-pressed="true"]'),last=g._last;g._last=on?{x:on.offsetLeft,y:on.offsetTop,w:on.offsetWidth,h:on.offsetHeight}:null;if(!on||!last||CALM)return;var n=g._last;if(last.x===n.x&&last.y===n.y&&last.w===n.w)return;var put=function(p){ind.style.width=p.w+"px";ind.style.height=p.h+"px";ind.style.transform="translate("+p.x+"px,"+p.y+"px)"};ind.style.transition="none";put(last);ind.offsetWidth;ind.style.transition="";put(n);g.classList.add("moving");clearTimeout(g._tm);g._tm=setTimeout(function(){g.classList.remove("moving")},360)}
segs();window.addEventListener("resize",function(){[document.getElementById("age"),document.getElementById("mode"),document.querySelector("#res .cmp .seg")].forEach(function(g){if(!g)return;var on=g.querySelector('.ch[aria-pressed="true"]');g._last=on?{x:on.offsetLeft,y:on.offsetTop,w:on.offsetWidth,h:on.offsetHeight}:null})});
function filterSpe(){
 var inp=document.getElementById("speq"),q=nz(inp.value),n=0;
 document.getElementById("speqbox").classList.toggle("on",!!q);
 ["r","c","x"].forEach(function(g){
  var row=document.getElementById("spe-"+g),shown=0,none=row.querySelector(".none");
  Array.prototype.forEach.call(row.querySelectorAll(".ch"),function(b){var ok=!q||nz(b.getAttribute("data-label")+" "+(b.getAttribute("data-tip")||"")).indexOf(q)>=0;b.hidden=!ok;if(ok)shown++});
  if(!shown&&!none){none=document.createElement("span");none.className="none";none.textContent="aucune correspondance";row.appendChild(none)}
  if(none)none.hidden=!!shown;
  n+=shown;
 });
 var hh=document.getElementById("speq-hint");if(q)hh.classList.remove("ok");if(q||!hh.classList.contains("ok"))hh.textContent=q?(n?n+" trouvée"+(n>1?"s":""):"Aucune trouvée"):"";
}
document.getElementById("speq").addEventListener("input",function(){clearTimeout(this._back);filterSpe()});
var SPE_HOLD=false,HOLD_MS=440;
/* Entrée dans « Filtrer » : si une seule situation reste affichée, elle est choisie (jamais décochée).
   1) seule à l'écran, la pastille rebondit avec un halo (« picked ») et le message « ✓ Ajouté : … » s'affiche ;
   2) le champ se vide, les autres pastilles reviennent et celle-ci glisse de sa place filtrée à sa vraie place.
   Animations réduites : sélection et retour immédiats, message seul. */
document.getElementById("speq").addEventListener("keydown",function(e){
 if(e.key!=="Enter"||e.isComposing)return;var inp=this;if(!nz(inp.value))return;
 var v=Array.prototype.filter.call(document.querySelectorAll("#spe .ch"),function(b){return !b.hidden});if(v.length!==1)return;
 e.preventDefault();var b=v[0],was=b.getAttribute("aria-pressed")==="true";
 if(!was){SPE_HOLD=true;b.click();SPE_HOLD=false}inp.focus();
 var h=document.getElementById("speq-hint");h.classList.remove("ok");h.textContent=(was?"✓ Déjà choisi : ":"✓ Ajouté : ")+b.getAttribute("data-label");h.offsetWidth;h.classList.add("ok");
 clearTimeout(h._tm);h._tm=setTimeout(function(){h.classList.remove("ok");if(!inp.value)h.textContent=""},1800);
 if(!CALM){b.classList.remove("picked");b.offsetWidth;b.classList.add("picked")}
 clearTimeout(inp._back);inp._back=setTimeout(function(){
  var r0=b.getBoundingClientRect();inp.value="";filterSpe();if(CALM)return;
  var r1=b.getBoundingClientRect(),dx=r0.left-r1.left,dy=r0.top-r1.top;if(!dx&&!dy)return;
  b.style.transition="none";b.style.transform="translate("+dx+"px,"+dy+"px)";b.offsetWidth;
  b.style.transition="transform .34s cubic-bezier(.2,.8,.2,1)";b.style.transform="";
  setTimeout(function(){b.style.transition=""},360);
 },CALM?0:HOLD_MS);
});
/* Communes hors du Rhône (29/12/2026) : communes-france.json, chargé quand on entre dans un champ ville. Reconnues seulement par leur nom exact (« Paris », « Paris 11e »), jamais proposées dans la liste ; zone « FR », donc « Hors secteur ».
   Un nom qui commence aussi un mot d’une commune du Rhône (« Fons » et Saint-Fons, « Saint-Laurent ») n’est pas reconnu d’office : mieux vaut choisir dans la liste, ou cliquer « Hors secteur ». Exception : Saint-Étienne. */
var FR=null,FR_LOAD=null,FR_KO=false;
function frLoad(){
 if(FR_LOAD)return;
 FR_LOAD=fetch("./database/communes-france.json?v=20261229-2").then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){
  var m=Object.create(null);j.communes.split("|").forEach(function(n){m[comKey(n)]=n});FR=m;FR_KO=false;frGeo(j);
  var c=document.getElementById("com"),i=document.getElementById("cmp-com");
  if(c.value&&!S.cl)setCom();
  if(i&&i.value&&W&&!W.city)cmpType(i);
  var mf=document.querySelector("#res .item.open .cmp");if(mf&&W&&isNear(D[W.id]))mdaFill(mf);
  if(document.activeElement===c||document.activeElement===i)document.activeElement.dispatchEvent(new CustomEvent("com-fr",{bubbles:true}));
 }).catch(function(){FR_LOAD=null;FR_KO=true;var el=document.querySelector("#res .item.open .cmp");if(el&&W)cmpFill(el)});
}
function frFind(k){
 var m=k.match(/^(paris|marseille) (\d{1,2}) ?(?:er|e|eme)?(?: arrondissement)?$/);
 if(m&&+m[2]>=1&&+m[2]<=(m[1]==="paris"?20:16))return(m[1]==="paris"?"Paris ":"Marseille ")+(+m[2])+(+m[2]===1?"er":"e");
 var n=FR&&FR[k];if(!n)return null;
 return k==="saint etienne"||!COM.some(function(c){return(" "+comKey(c[0])).indexOf(" "+k)>=0})?n:null;
}
/* Nom exact, ou début de nom (3 lettres au moins) s’il ne désigne qu’une commune : « Saint » ou « Lyon » ne choisissent aucun secteur. « many » : plusieurs communes possibles. */
function lookup(t){var n=nz(t),m;if(!n)return null;if(m=n.match(/^690(0[1-9])$/))return{z:"L"+(+m[1]),l:"Lyon "+LY[+m[1]-1]};if(m=n.match(/^lyon\s*0?([1-9])\s*(?:er|e|eme)?$/))return{z:"L"+m[1],l:"Lyon "+LY[+m[1]-1]};var k=comKey(t),f=COM.filter(function(c){return comKey(c[0])===k})[0];if(!f){var o=frFind(k);if(o)return{z:"FR",l:o};var p=COM.filter(function(c){return comKey(c[0]).indexOf(k)===0});if(p.length===1&&k.length>=3)f=p[0];else return{z:null,many:p.length>1}}return{z:f[1],l:f[0]}}
function setCom(){
 var v=document.getElementById("com").value,r=lookup(v);
 S.zone=null;
 Array.prototype.forEach.call(document.querySelectorAll("#etab .ch"),function(c){c.setAttribute("aria-pressed","false")});
 if(r&&r.z&&r.z!=="?"){
  S.zone=r.z;S.etab=ZE[r.z]||null;S.cl=r.l;
  var i=["V","S","J","H"].indexOf(S.etab);
  if(i>=0)document.querySelectorAll("#etab .ch")[i].setAttribute("aria-pressed","true");
 }else{S.etab=null;S.cl=null;S.bad=v.trim().length>=3?(r&&r.z==="?"?"q":r&&r.many?"m":comFind(v).l.length?"p":"u"):null}
 if(S.zone)S.bad=null;
 render();
}
/* Choisir un critère dans « Votre patient » efface la recherche par nom (qui ignore les filtres). Pas depuis une fiche CMP ouverte, qui appelle setCom elle-même : la fiche trouvée doit rester affichée. */
function clearQ(){document.getElementById("q").value="";document.getElementById("qx").hidden=true}
document.getElementById("com").addEventListener("input",function(){clearQ();setCom()});
/* Suggestions de villes (29/12/2026), pour le champ du haut et celui des fiches CMP. Sans tenir compte des accents, tirets ni majuscules : début du nom, puis début d’un mot, puis morceau du nom.
   Si rien ne correspond, recherche floue : même son (« dessine » → Décines) ou une à deux fautes de frappe. Une ville floue n’est jamais appliquée seule en cours de frappe : il faut la choisir (clic, flèches, ou Entrée s’il n’en reste qu’une). « sur » faux : la ressemblance ne porte pas sur le début du nom (« marseille » → Saint-Marcel) ; Entrée surligne d’abord, une seconde Entrée valide. */
function comSon(k){return k.replace(/y/g,"i").replace(/ph/g,"f").replace(/e?au/g,"o").replace(/[ae]i/g,"e").replace(/en/g,"an").replace(/c(?=[ei])/g,"s").replace(/qu|c/g,"k").replace(/z/g,"s").replace(/[h ]/g,"").replace(/(.)\1+/g,"$1")}
/* Nombre de fautes entre a et le début de b le plus proche. */
function comDist(a,b){var p=[],i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){var c=[i];for(j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return Math.min.apply(null,p)}
/* Liste proposée : seulement les communes rattachées à un secteur (Roanne et Vienne, hors secteur, sont reconnues mais pas proposées). */
var COMK=COM.filter(function(c){return ZE[c[1]]!=="H"}).map(function(c){var k=comKey(c[0]),w=k.split(" ");return{n:c[0],z:c[1],k:k,j:k.replace(/ /g,""),s:w.map(function(x,i){return comSon(w.slice(i).join(" "))})}});
function comFind(t){
 var k=comKey(t),j=k.replace(/ /g,""),m,out=[];if(!k)return{l:[]};
 if(m=j.match(/^([1-9])(?:er?|eme)?$/))return{l:COMK.filter(function(c){return c.z==="L"+m[1]})};
 if(/^690?0?[1-9]?$/.test(j))return{l:COMK.filter(function(c){return/^L\d$/.test(c.z)&&("6900"+c.z[1]).indexOf(j)===0})};
 var r=lookup(t);if(r&&r.l&&/^L\d$/.test(r.z))return{l:COMK.filter(function(c){return c.z===r.z})};
 COMK.forEach(function(c,i){var g=c.k===k?0:c.k.indexOf(k)===0||c.j.indexOf(j)===0?1:(" "+c.k).indexOf(" "+k)>=0?2:j.length>=3&&c.j.indexOf(j)>=0?3:-1;if(g>=0)out.push([g,i,c])});
 var fl=false;
 if(!out.length&&j.length>=4){
  var q=comSon(k),max=q.length<4?0:q.length<8?1:2,best=max;fl=true;
  COMK.forEach(function(c,i){var d=Math.min.apply(null,c.s.map(function(x){return comDist(q,x)}));if(d<=best){best=d;out.push([d,i,c,comDist(q,c.s[0])===d])}});
  out=out.filter(function(o){return o[0]===best});
 }
 return{l:out.sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).map(function(o){return o[2]}),flou:fl,sur:!fl||(out.length===1&&out[0][3])};
}
(function(){
 var box=document.getElementById("coml"),inp=null,list=[],cur=-1;
 function isCom(el){return el.id==="com"||el.id==="cmp-com"}
 function close(){box.hidden=true;list=[];cur=-1;if(inp){inp.setAttribute("aria-expanded","false");inp.removeAttribute("aria-activedescendant")}}
 function place(){if(box.hidden||!inp)return;var r=inp.closest(".com-field").getBoundingClientRect();box.style.left=r.left+window.scrollX+"px";box.style.top=r.bottom+window.scrollY+6+"px";box.style.width=r.width+"px"}
 function mark(i){cur=i;Array.prototype.forEach.call(box.querySelectorAll("[role=option]"),function(o,k){o.setAttribute("aria-selected",String(k===i));if(k===i){inp.setAttribute("aria-activedescendant",o.id);if(o.offsetTop<box.scrollTop)box.scrollTop=o.offsetTop;else if(o.offsetTop+o.offsetHeight>box.scrollTop+box.clientHeight)box.scrollTop=o.offsetTop+o.offsetHeight-box.clientHeight}})}
 /* Liste complète : les arrondissements de Lyon, puis les communes par ordre alphabétique. */
 var ALL=COMK.slice().sort(function(a,b){var x=/^L\d$/.test(a.z),y=/^L\d$/.test(b.z);return x!==y?(x?-1:1):a.k.localeCompare(b.k,"fr")});
 function show(el,all){
  inp=el;var now=lookup(el.value);all=!el.value.trim()||(all&&now&&now.l===el.value);
  var f=all?{l:ALL}:comFind(el.value);list=f.l;cur=-1;
  /* Ville hors secteur reconnue : pas de « Vouliez-vous dire » ni de ressemblance au milieu d’un mot. */
  if(!all&&now&&now.z&&ZE[now.z]==="H"){var hk=comKey(el.value);list=list.filter(function(c){return c.k.indexOf(hk)===0})}
  if(!list.length||(!all&&list.length===1&&list[0].n===el.value)){close();return}
  box.innerHTML=(f.flou?'<p aria-hidden="true">Vouliez-vous dire :</p>':'')+list.map(function(c,i){var e=c.z==="?"?"Secteur incertain":ETAB_LABEL[ZE[c.z]]||"";return'<div role="option" id="coml-'+i+'" data-i="'+i+'" aria-selected="false"><b>'+esc(c.n)+'</b><span>'+esc(e)+'</span></div>'}).join("");
  box.hidden=false;box.scrollTop=0;el.removeAttribute("aria-activedescendant");el.setAttribute("aria-expanded","true");place();
  if(all&&now)list.forEach(function(c,i){if(c.n===now.l){mark(i);box.scrollTop=box.children[i].offsetTop-6}});
 }
 function take(c){var el=inp;close();el.value=c;if(el.id==="com"){clearQ();setCom()}else cmpType(el)}
 document.addEventListener("focusin",function(e){if(isCom(e.target)){frLoad();var a={role:"combobox","aria-autocomplete":"list","aria-controls":"coml","aria-expanded":"false"};for(var k in a)e.target.setAttribute(k,a[k])}});
 document.addEventListener("input",function(e){if(isCom(e.target))show(e.target)});
 document.addEventListener("com-fr",function(e){if(!box.hidden)show(e.target)});
 /* Clic dans le champ : toutes les communes s’il est vide ou déjà rempli par une ville (liste placée sur elle), sinon les villes qui correspondent. */
 document.addEventListener("click",function(e){if(isCom(e.target)&&box.hidden)show(e.target,true)});
 document.addEventListener("focusout",function(e){if(!isCom(e.target))return;close();if(e.target.id==="com"&&S.cl)e.target.value=S.cl});
 document.addEventListener("keydown",function(e){
  if(!isCom(e.target)||e.isComposing)return;
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(box.hidden)show(e.target,true);if(!list.length)return;e.preventDefault();var n=list.length;mark(e.key==="ArrowDown"?(cur+1)%n:cur<=0?n-1:cur-1)}
  else if(e.key==="Escape"&&!box.hidden){e.preventDefault();close()}
  else if(e.key==="Enter"){inp=e.target;var r=lookup(inp.value),l=cur>=0?list[cur].n:r&&r.l;if(!l){var f=comFind(inp.value);if(f.l.length===1){if(f.sur)l=f.l[0].n;else{if(box.hidden)show(inp);mark(0);return}}}if(l){if(l!==inp.value)take(l);else close()}}
 });
 box.addEventListener("mousedown",function(e){e.preventDefault()});
 box.addEventListener("click",function(e){var o=e.target.closest("[data-i]");if(!o)return;var el=inp;take(list[+o.getAttribute("data-i")].n);if(window.matchMedia("(pointer:coarse)").matches)el.blur()});
 window.addEventListener("resize",place);
})();
function ageLab(a){if(!a)return"";if(a.length>=5)return"Tout âge";return a.split("").map(function(c){var x=AGES.filter(function(y){return y[0]===c})[0];return x?x[1]:c}).join(" · ")}
function zoneLabel(z){if(!z)return"";if(z.indexOf("RHONE")>=0)return"Territoire du Rhône";return z.split(" ").map(function(k){return ZONE_NAMES[k]||k}).join(" · ")}
function isHouse(x){return typesOf(x).indexOf("Maison des adolescents")>=0}
function isCjc(x){return/^CJC/.test(x[0])}
/* Fiches qui montrent le lieu le plus proche de la ville du patient : MDA et CJC. */
function isNear(x){return isHouse(x)||isCjc(x)}
function isHorsSector(x){return x[12]==="Hors secteur"}
var G27=["Vénissieux","Saint-Fons","Saint-Priest","Chaponnay","Communay","Corbas","Feyzin","Marennes","Mions","Ternay","Saint-Pierre-de-Chandieu","Saint-Symphorien-d’Ozon","Sérézin-du-Rhône","Solaize","Simandres","Toussieu"].map(function(c){return nz(c).replace(/-/g," ")});
function isG27(x){return x[12]==="SJDD G27"}
function selectedTerritory(){
 if(S.zone){
  if(S.zone==="V"||S.zone==="S"||S.zone==="J")return S.zone;
  return ZE[S.zone]||null;
 }
 return S.etab||null;
}
function matchesGeography(x){
 if(!S.zone&&!S.etab)return true;
 /* Hors secteur (29/12/2026) : seulement les dispositifs « Hors secteur » dans Notion. */
 if(S.etab==="H")return isHorsSector(x);
 // Secteur Notion « SJDD G27 » : communes du pôle G27 de Saint-Jean-de-Dieu (liste de la fiche Notion).
 if(isG27(x)&&S.cl&&G27.indexOf(nz(S.cl).replace(/-/g," "))<0)return false;
 // Hors secteur, ou territoire non identifiable dans le PDF : affichage pour tous.
 if(isHorsSector(x)||!x[6])return true;
 var selected=selectedTerritory();
 if(!selected)return true;
 return x[6]===selected;
}
var CATS={orientation:{key:"orientation",label:"Orientation"},hdj:{key:"hdj",label:"Hôpital De Jour",tab:"HDJ"},mobile:{key:"mobile",label:"Équipe mobile",tab:"EM"},crise:{key:"crise",label:"Crise"},hospit:{key:"hospit",label:"Hospitalisation",tab:"Hospit."},suivi:{key:"suivi",label:"Suivi / ambulatoire",tab:"Suivi"},autre:{key:"autre",label:"Autres dispositifs",tab:"Autres"}};
var CAT_ORDER=["orientation","hdj","mobile","crise","hospit","suivi","autre"];
function typesOf(x){return Array.isArray(x[11])?x[11]:(x[11]?[x[11]]:[])}
function isOrientationName(x){return nz(x[0]).indexOf("pop")===0}
/* 3114 et VigilanS : réflexes en cas de TS/IS, affichés seulement dans l’encadré « Conduite à tenir », jamais dans la liste. */
function is3114(x){return nz(x[0]).indexOf("3114")===0}
function isVigilans(x){return nz(x[0]).indexOf("vigilans")>=0}
function isReflex(x){return is3114(x)||isVigilans(x)}
/* Hospitalisation ET hôpital de jour (IEAJA) : rangé dans Hôpital de jour si « Ambulatoire » est seul coché ou si la recherche parle d’hôpital de jour, sinon dans Hospitalisation (choix du 31/12/2026). */
function isMixed(x){var t=typesOf(x);return t.indexOf("Hôpital de jour")>=0&&t.indexOf("Intra-hospitalier")>=0}
function mixedCat(){var w=words(document.getElementById("q").value);return(w.length?w.indexOf("hdj")>=0||w.indexOf("jour")>=0:S.mode.length===1&&S.mode[0]==="a")?"hdj":"hospit"}
function primaryCategory(x){if(isOrientationName(x))return"orientation";if(isMixed(x))return mixedCat();var t=typesOf(x);if(t.indexOf("Intra-hospitalier de Crise / urgence")>=0||t.indexOf("Ambulatoire de crise")>=0)return"crise";if(t.indexOf("Hôpital de jour")>=0)return"hdj";if(t.indexOf("Extra-hospitalier équipe mobile")>=0)return"mobile";if(t.indexOf("Plateforme / ligne d'écoute")>=0||t.indexOf("Évaluation / orientation")>=0||isHouse(x))return"orientation";if(t.indexOf("Intra-hospitalier")>=0)return"hospit";if(t.indexOf("Extra-hospitalier ambulatoire")>=0)return"suivi";return"autre"}
/* Copies locales des PDF externes (dossier pdf/, téléchargées le 27/12/2026) pour les ouvrir dans la visionneuse de la page.
   dispositifs.json garde les URL d’origine (copie de Notion) ; la copie remplace l’URL seulement à l’affichage. À refaire si un PDF change.
   Enregistrés à la main : plaquette POP et livret « Offre de soins » (le site du Vinatier refuse le téléchargement automatique), formulaire PSYPRO. */
var PDF_COPY={
 "https://www.chu-lyon.fr/sites/default/files/plaquette-crp.pdf":"pdf/crp-plaquette.pdf",
 "https://www.chu-lyon.fr/sites/default/files/plaquette-accompagnement-elsa-croix-rousse.pdf":"pdf/addicto-elsa-croix-rousse.pdf",
 "https://www.cptsestlyonnais.fr/sites/default/files/2023-12/AFFICHE%20LIVE%20V7.pdf":"pdf/live-affiche.pdf",
 "https://centre-ressource-rehabilitation.org/IMG/pdf/pcrg_cadeo.pdf":"pdf/cadeo-flyer-lyon-3-6-8.pdf",
 "https://moodle.univ-lyon1.fr/pluginfile.php/2692801/mod_folder/content/0/Plaquette%20LA%20VAGUE.pdf?forcedownload=1":"pdf/la-vague-plaquette.pdf",
 "https://sjd.fondationarhm.fr/wp-content/uploads/sites/2/2025/10/CEMADO-Plaquette-familles-V2024.pdf":"pdf/cemado-plaquette.pdf",
 "https://sjd.fondationarhm.fr/wp-content/uploads/sites/2/2025/11/Plaquette-CAPC-octobre-2020.pdf":"pdf/capc-plaquette.pdf",
 "https://sjd.fondationarhm.fr/wp-content/uploads/sites/2/2026/11/Depliant-3-volets-Centre-PEP-Venissieux_11_2026.pdf":"pdf/pep-venissieux-depliant.pdf",
 "https://www.ch-le-vinatier.fr/documents/Actualites/Plaquete_POP_-_Nlle_charte_-_juin_2024.pdf":"pdf/pop-plaquette.pdf",
 "https://www.smc.asso.fr/Telechargements/Plaquette-PJA.pdf":"pdf/smc-pja-plaquette.pdf",
 "https://www.chu-lyon.fr/sites/default/files/guide-personnes-vecu-evenement-traumatique-hcl.pdf":"pdf/crp-guide.pdf",
 "https://addipsy.com/wp-content/uploads/2026/02/ADDIPSY_Leaflet_15-26_260210.pdf":"pdf/addipsy-depliant.pdf",
 "https://addipsy.com/wp-content/uploads/2026/12/Addipsy-Leaflet-TAHDA-30112026.pdf":"pdf/addipsy-tdah.pdf",
 "https://addipsy.com/wp-content/uploads/2026/07/Leaflet-EPSYLIA-4INE.pdf":"pdf/addipsy-epsylia.pdf",
 "https://centre-ressource-rehabilitation.org/IMG/pdf/pcrg_cedre.pdf":"pdf/cedre-plaquette.pdf",
 "https://www.chu-lyon.fr/sites/default/files/plaquette_care_heh_11-25_web.pdf":"pdf/care-plaquette.pdf",
 "https://sbd-clea.fr/wp-content/uploads/2025/09/Clea_FV1_formulairemedecinsadresseurs_250905.pdf":"pdf/clea-formulaire-medecin.pdf",
 "https://sbd-clea.fr/wp-content/uploads/2025/11/Clea_FV2_formulaireparents_251112.pdf":"pdf/clea-formulaire-parents.pdf",
 "https://sbd-clea.fr/wp-content/uploads/2025/04/Leaflet_Clea_3_volets_Clea_18_02_2025_BD5.pdf":"pdf/clea-depliant.pdf",
 "https://addipsy.com/wp-content/uploads/2025/04/Formulaire-Preadmission-Addispy_03-2025.pdf":"pdf/addipsy-formulaire.pdf",
 "https://addipsy.com/wp-content/uploads/2026/04/Addipsy_Formulaire_TDAH_251208.pdf":"pdf/addipsy-formulaire-tdah.pdf",
 "https://bipol-air.fr/wp-content/uploads/2026/04/BIPOLAIR-FORMULAIRE-PREADMISSIONS_enseignement-administratrif-V.26.04.17.pdf":"pdf/bipol-air-formulaire.pdf",
 "https://bipol-air.fr/wp-content/uploads/2024/04/Leaflet-bipol-AIR-TB_22-04-2_MD.pdf":"pdf/bipol-air-depliant-bipolaire.pdf",
 "https://bipol-air.fr/wp-content/uploads/2024/04/Leaflet-bipol-AIR-TNF-04-2024_MD.pdf":"pdf/bipol-air-depliant-tnf.pdf",
 "https://bipol-air.fr/wp-content/uploads/2026/06/Calyopsy_Formulaire_260615.pdf":"pdf/calyopsy-formulaire.pdf",
 "https://bipol-air.fr/wp-content/uploads/2026/07/Leaflet-CALYOPSY-4INE.pdf":"pdf/calyopsy-depliant.pdf",
 "https://sjd.fondationarhm.fr/wp-content/uploads/sites/2/2025/10/Plaquette_IRIS-partenaires_juin-2024-3.pdf":"pdf/iris-plaquette.pdf",
 "https://ykoe.fr/app/uploads/sites/28/2026/07/fiche-demande-dadmission-psy-pro-lyon.pdf":"pdf/psypro-formulaire.pdf",
 "https://www.ch-le-vinatier.fr/documents/Documents/Livret_Offre_de_soins.pdf":"pdf/vinatier-livret-offre-de-soins.pdf",
 "https://ykoe.fr/app/uploads/sites/3/2026/08/b19-pec-enr-002-i-formulaire-admission-ieaja-1-1-1.pdf":"pdf/ieaja-formulaire.pdf",
 "https://www.maison-halppy-care.fr/wp-content/uploads/2019/12/Flyer-RSA-Maison-HALPPY-care.pdf":"pdf/halppy-refus-scolaire.pdf",
 "https://www.maison-halppy-care.fr/wp-content/uploads/2020/01/Flyer-Accueil-sp%C3%A9cifique-D%C3%A9ficit-de-l%E2%80%99Attention-avec-ou-sans-Hyperactivit%C3%A9-TDAH.pdf":"pdf/halppy-tdah.pdf"
};
/* Date de la copie, si ce n’est pas le 27/12/2026 */
var PDF_DATE={"pdf/calyopsy-formulaire.pdf":"31/12/2026","pdf/calyopsy-depliant.pdf":"31/12/2026","pdf/iris-plaquette.pdf":"31/12/2026","pdf/bipol-air-formulaire.pdf":"31/12/2026","pdf/bipol-air-depliant-bipolaire.pdf":"31/12/2026","pdf/bipol-air-depliant-tnf.pdf":"31/12/2026","pdf/ieaja-formulaire.pdf":"31/12/2026","pdf/halppy-refus-scolaire.pdf":"31/12/2026","pdf/halppy-tdah.pdf":"31/12/2026","pdf/crp-guide.pdf":"29/12/2026","pdf/addipsy-depliant.pdf":"29/12/2026","pdf/addipsy-tdah.pdf":"29/12/2026","pdf/addipsy-epsylia.pdf":"29/12/2026","pdf/cedre-plaquette.pdf":"29/12/2026","pdf/care-plaquette.pdf":"29/12/2026","pdf/clea-formulaire-medecin.pdf":"31/12/2026","pdf/clea-formulaire-parents.pdf":"31/12/2026","pdf/clea-depliant.pdf":"31/12/2026","pdf/addipsy-formulaire.pdf":"31/12/2026","pdf/addipsy-formulaire-tdah.pdf":"31/12/2026","pdf/psypro-formulaire.pdf":"31/12/2026","pdf/vinatier-livret-offre-de-soins.pdf":"31/12/2026"};
function pdfUrl(u){return PDF_COPY[u]||u}
/* Source affichée dans la visionneuse (sous le titre) : [original, date de la copie, note]. Copies de PDF_COPY : téléchargées le 27/12/2026, sauf dates de PDF_DATE.
   Les PDF faits pour le site ne sont pas des copies : la note le dit (page extraite, flyer généré par IA). */
var PDF_SRC={
 "pdf/cadeo-numeros.pdf":["https://www.ch-le-vinatier.fr/documents/Documents/Livret_Offre_de_soins.pdf","26/12/2026","Page 10 du livret « Offre de soins » du Vinatier, extraite le"],
 "pdf/flyer-mda-rhone.pdf":["https://mda69.fr/","26/12/2026","Flyer non officiel, généré par IA à partir du site de la MDA, le"],
 "pdf/flyer-mda-arbresle.pdf":["https://www.instagram.com/p/DeRhrQcCPnC/","28/12/2026","Flyer non officiel, généré par IA à partir de la publication Instagram d’Info Jeunes Pays de L’Arbresle, le"]
};
Object.keys(PDF_COPY).forEach(function(o){PDF_SRC[PDF_COPY[o]]=[o,PDF_DATE[PDF_COPY[o]]||"27/12/2026",""]});
/* Attributs du lien vers un PDF du site : classe « pdf » (visionneuse), titre, original, date, note. */
function pdfAttrs(u,t){var s=PDF_SRC[u]||[];return' data-t="'+esc(t)+'"'+(s[0]?' data-o="'+esc(s[0])+'" data-d="'+esc(s[1])+'"'+(s[2]?' data-n="'+esc(s[2])+'"':''):'')}
function linkLabel(url){return /^data:application\/pdf/i.test(url)||/\.pdf(?:$|[?#])/i.test(url)?"Flyer":"Page du service"}
function deviceLinks(x){
 var links=Array.isArray(x[13])?x[13].map(function(l){return{label:l[0],url:l[1],br:l[2]===2}}):[];
 if(x[9]&&!links.some(function(l){return l.url===x[9]}))links.push({label:linkLabel(x[9]),url:x[9]});
 /* Règle d’affichage : « Page du service » toujours en premier, donc avant tout flyer (ex. CAPC) ; ordre des autres liens inchangé. */
 var pg=function(l){return /^page du service$/i.test(l.label)?0:1};
 return links.map(function(l,i){return[l,i]}).sort(function(a,b){return pg(a[0])-pg(b[0])||a[1]-b[1]}).map(function(p){return{label:p[0].label,url:pdfUrl(p[0].url),br:p[0].br}});
}
/* PDF hébergés sur le site (ex. flyer MDA du Rhône, numéros CAdEO) : ouverts dans la page (visionneuse #pdfv, index.html), avec Télécharger et Imprimer. Les PDF d’autres sites restent dans un nouvel onglet (souvent interdits en iframe). */
function isLocalPdf(u){return !/^[a-z][a-z0-9+.-]*:/i.test(u)&&!/^\/\//.test(u)&&/\.pdf(?:$|[?#])/i.test(u)}
var SV=' aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
var ICO_OUT='<svg width="14" height="14" viewBox="0 0 24 24"'+SV+'><path d="M7 17L17 7M7 7h10v10"/></svg>';
/* Icône des PDF du site (visionneuse), à la place de la flèche ↗ réservée aux autres sites, du même côté (choix « PL1 » du 27/12/2026). */
var ICO_DOC='<svg width="16" height="16" viewBox="0 0 24 24"'+SV+'><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>';
var ICO_TEL='<svg width="16" height="16" viewBox="0 0 24 24"'+SV+'><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
var ICO_ADR='<svg width="20" height="20" viewBox="0 0 24 24"'+SV+'><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/></svg>';
/* Nom en deux temps (maquette K8e) : sigle ou nom court en gras, puis le nom développé en gris, coupés au premier « - » ou « – » suivi d’une espace, seulement si la première partie est un sigle ou un nom court (chaque mot commence par une majuscule, un chiffre ou une parenthèse) et ne coupe pas une parenthèse ; sinon tout le nom en gras. */
function nameHtml(n){var m=/^(.+?)\s*[-–]\s+(.+)$/.exec(n),a=m&&m[1];if(!m||(a.split("(").length!==a.split(")").length)||!a.split(/\s+/).every(function(w){return/^[(\dA-ZÀ-ÖØ-Þ]/.test(w)}))return'<strong>'+esc(n)+'</strong>';return'<strong>'+esc(a)+'</strong> <span class="full">'+esc(m[2])+'</span>'}
/* Téléphones et mails à droite du pied de fiche, un par ligne, en colonnes : icône, valeur, libellé. Lignes séparées par « / » dans les données, avec un libellé facultatif (« Pôle Est : 04 … ») ; deux numéros d’une même ligne séparés par « ou ». */
var ICO_MAIL='<svg width="16" height="16" viewBox="0 0 24 24"'+SV+'><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/></svg>';
function contacts(t,k){return t?t.split(" / ").map(function(p){return contact(p,k)}).join(""):""}
function contact(p,k){var i=p.lastIndexOf(" : "),l=i<0?"":p.slice(0,i),v=i<0?p:p.slice(i+3);return'<div class="ct">'+(k==="mail"?ICO_MAIL:ICO_TEL)+'<span class="tl">'+(l?esc(l)+'<span class="sr"> : </span>':'')+'</span><span class="cv">'+v.split(" ou ").map(function(n){return'<a class="'+(k==="mail"?"ml":"nu")+'" href="'+(k==="mail"?'mailto:'+esc(n):'tel:'+esc(n.replace(/[^\d+]/g,"")))+'">'+esc(n)+'</a>'}).join(' <span class="or">ou</span> ')+'</span></div>'}
/* Numéros puis mails ; numéro et mail de même libellé (« Lyon 1 ») : libellé écrit une seule fois, relié aux deux par une accolade. */
function ctcList(t,m){var lab=function(p){var i=p.lastIndexOf(" : ");return i<0?"":p.slice(0,i)},val=function(p){var l=lab(p);return l?p.slice(l.length+3):p},sp=function(s){return s?s.split(" / "):[]},T=sp(t),M=sp(m),h="";
 T.forEach(function(p){var l=lab(p),g=l?M.filter(function(e){return lab(e)===l}):[];if(!g.length){h+=contact(p,"tel");return}
  M=M.filter(function(e){return g.indexOf(e)<0});
  h+='<div class="ctg"><span class="gl">'+esc(l)+'<span class="sr"> : </span></span><span class="gb" aria-hidden="true"></span><div class="gv">'+contact(val(p),"tel")+g.map(function(e){return contact(val(e),"mail")}).join("")+'</div></div>'});
 return h+M.map(function(e){return contact(e,"mail")}).join("")}
/* Cadre « Catégorie, Âges, Secteur » d’une fiche ouverte. */
function cadre(x){
 var sec=isG27(x)?"Secteur Saint-Jean-de-Dieu (G27)":x[12]==="Secteur"?(x[1]==="V"||x[1]==="S"||x[1]==="J"?"Secteur "+ETAB_LABEL[x[1]]:"Sectorisé"):"";
 var ages=x[2]?ageLab(x[2]).replace(/ · /g,", "):"";
 return'<dl><div><dt>Catégorie</dt><dd>'+esc(isMixed(x)?CATS.hospit.label+", "+CATS.hdj.label:CATS[primaryCategory(x)].label)+'</dd></div><div><dt>Âges</dt><dd>'+esc(ages||"non renseigné")+(x[15]?' <span class="nb">('+esc(x[15])+')</span>':'')+'</dd></div>'+(x[12]==="Hors secteur"?'':'<div><dt>Secteur</dt><dd>'+esc(sec?sec.replace(/^Secteur /,""):"non renseigné")+'</dd></div>')+'</dl>';
}
function item(x){
 var id=D.indexOf(x),open=OPEN===id;
 /* Colonne : établissement seul. Couleur (point) réservée aux trois secteurs ; les autres en texte gris. */
 var b=x[1]==="V"||x[1]==="S"||x[1]==="J"?'<span class="et"><i class="dot dot-'+x[1]+'" aria-hidden="true"></i>'+esc(ETAB_LABEL[x[1]])+'</span>':'<span class="plain">'+esc(x[1]?(ETAB_LABEL[x[1]]||x[1]):"—")+'</span>';
 /* Fiche fermée : nom et établissement seuls (K8e, 26/12/2026). Encadré (fiche ouverte) : catégorie, âges, secteur ; le type Notion n’est plus affiché.
    Secteur Notion : « Secteur Vinatier / Saint-Cyr / Saint-Jean-de-Dieu » (d’après l’établissement) si « Secteur », « Sectorisé » si l’établissement n’est pas l’un des trois, rien si « Hors secteur » (évite la confusion avec l’établissement « Hors secteur »). */
 var actions="";
 deviceLinks(x).forEach(function(l){var pdf=isLocalPdf(l.url);/* « ligne : 2 » dans le JSON : ce lien commence une deuxième ligne (Bipol-AIR : dépliants ; AddiPsy : liens généraux, puis filières). */if(l.br)actions+='<span class="lkb" aria-hidden="true"></span>';actions+='<a class="lk'+(pdf?' pdf"'+pdfAttrs(l.url,x[0]+" · "+l.label):'"')+' href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(l.label)+(pdf?'<span class="sr"> (PDF)</span>'+ICO_DOC:ICO_OUT)+'</a>'});
 /* Fiche « K8e » : téléphone en bas à droite, après les liens ; adressage en tête de la fiche ouverte. Affichés seulement si Notion les renseigne (champs telephone, adressage). */
 if(actions)actions='<div class="lks">'+actions+'</div>';
 if(x[8]||x[16])actions+='<div class="ctc">'+ctcList(x[8],x[16])+'</div>';
 /* CJC et MDA : adressage affiché par mdaFill. */
 var cmp=cmpList(x).length||(isNear(x)&&nearOf(x).l.length);
 var adr=x[14]&&!(cmp&&isNear(x))?'<p class="adr">'+ICO_ADR+'<span><span class="l">Adressage : </span><span class="v'+(x[14]==="Non renseigné"?' unk':'')+'">'+esc(x[14])+'</span></span></p>':'';
 var det='<div class="det" id="det-'+id+'"'+(open?'':' hidden')+'>'+adr+(cmp?'<div class="cmp" data-id="'+id+'"></div>':'<div class="dtx">'+(x[7]?'<p>'+esc(x[7])+'</p>':'')+'</div>'+cadre(x))+(actions?'<div class="act">'+actions+'</div>':'')+'</div>';
 return'<div class="item'+(open?' open':'')+'"><button type="button" class="row" data-id="'+id+'" aria-expanded="'+open+'" aria-controls="det-'+id+'"><span class="nm"><span class="nt">'+nameHtml(x[0])+'</span></span><span class="meta">'+b+'</span><span class="chev" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"></path></svg></span></button>'+det+'</div>';
}

/* Fiches CMP (28/12/2026, version A du canevas « Alèfia-CLIP — propositions fiche CMP ») : une seule fiche par établissement et public ; ouverte, elle montre le CMP de la ville du patient.
   Données : cmp.json (copie de la base Notion « CMP JSON »). La fiche ne demande que ce qui manque dans les filtres du haut (ville, âge) ; ce qu’on y choisit remplit aussi ces filtres.
   Saint-Cyr : aucune commune publiée, donc seulement les CMP situés dans la ville, « à confirmer ». public_inconnu : public absent de l’annuaire (affiché tel quel) ; specialise : jamais proposé d’office, seulement dans la liste. */
var CMPS=[],CMP_NOTES=[],W=null,W_BUSY=false;
var CMP_ALIAS={"belleville en beaujolais":["belleville en beaujolais","belleville"],"thizy":["thizy","thizy les bourgs"],"val d oingt":["val d oingt","le bois d oingt"],"le bois d oingt":["val d oingt","le bois d oingt"],"oingt":["val d oingt","le bois d oingt"],"saint laurent d oingt":["val d oingt","le bois d oingt"],"oullins pierre benite":["oullins","pierre benite"],"grigny sur rhone":["grigny"],"beauvallon":["chassagny","saint andeol le chateau","saint jean de touslas"]};
/* Commun aux fiches CMP, MDA et CJC (01/01/2027) : lieu proposé d’abord, puis présentation, puis liste. Jamais d’adresse ; horaires incertains retirés des JSON.
   Présentation : texte de la fiche pour la CJC seulement (MDA : liste de villes ; CMP : déjà dans cmp.json). */
/* Sous le lieu proposé : le texte de la fiche ou les remarques qui terminent html (elles y sont déplacées), puis le bouton de la liste (more.b) et la liste (more.l). Pas de cadre Catégorie/Âges/Secteur dans ces trois fiches (choix du 01/01/2027). */
function cmpInfo(html,x,more){
 var t=isCjc(x)&&x[7]?'<p>'+esc(x[7])+'</p>':"",m=!t&&/(?:<p class="cmp-m(?:(?!<\/p>).)*<\/p>)+(?:<button type="button" class="lk cmp-go">[^<]*<\/button>)?$/.exec(html);
 if(m){t=m[0];html=html.slice(0,m.index)}
 return html+(t||more.b?'<div class="cmp-i">'+t+more.b+'</div>':'')+more.l;
}
/* Une plage horaire (« 14h-18h ») ne se coupe pas en fin de ligne. */
function escH(t){return esc(t).replace(/\d+h\d*-\d+h\d*/g,'<span class="nb">$&</span>')}
/* Carte (lieu proposé) et ligne (liste), les mêmes pour CMP, MDA et CJC. p : nom, who (âge), note, km, adr, hor, com (communes), tel, liens. */
function placeHead(p,tag){return'<div class="pl-n"><'+tag+'>'+esc(p.nom)+'</'+tag+'>'+(p.who?'<p class="pl-w">'+esc(p.who)+'</p>':'')+(p.note?'<p class="cmp-n">'+esc(p.note)+'</p>':'')+'</div>'+(p.km?'<span class="km">'+p.km+'</span>':'')}
function placeCall(p){return'<div class="pl-c">'+cmpTel(p.tel)+(p.liens||"")+'</div>'}
function placeCard(p){var i=(p.adr?mdaAdr({adressage:p.adr}):'')+hours(p.hor);return'<div class="cmp-v">'+placeHead(p,"h4")+placeCall(p)+(i?'<div class="pl-i">'+i+'</div>':'')+'</div>'}
function placeRows(l){return'<ul class="cmp-r'+(l[0].km?' dist':'')+'">'+l.map(function(p){return'<li>'+placeHead(p,"b")+'<div class="pl-i">'+(p.adr?'<p class="pl-a'+(p.adr==="Non renseigné"?' unk':'')+'"><span class="'+(p.adr==="Non renseigné"?'':'sr')+'">Adressage : </span>'+esc(p.adr.charAt(0).toUpperCase()+p.adr.slice(1))+'</p>':'')+(p.hor?'<p class="pl-h">'+escH(p.hor).replace(/\. | ; (?=accueil|vacances)/g,"<br>").replace(/<br>[a-z]/g,function(v){return v.toUpperCase().replace("BR","br")})+'</p>':'')+(p.com?'<p class="pl-o">'+esc(p.com)+'</p>':'')+'</div>'+placeCall(p)+'</li>'}).join("")+'</ul>'}
/* Horaires du lieu proposé : un jour (ou groupe de jours) par ligne. */
function hours(t){
 if(!t)return"";var J="(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)",up=function(v){return v.charAt(0).toUpperCase()+v.slice(1)},L=[];
 var days=function(v){var o=[],cur="";v.split(new RegExp(", (?="+J+"\\b|autres )","i")).forEach(function(p){if(cur&&!/\d/.test(cur))cur+=", "+p;else{if(cur)o.push(cur);cur=p}});o.push(cur);return o};
 t.split(/\. | ; /).forEach(function(v){var m=/^(.*?) : (.*)$/.exec(v),d=days(m?m[2]:v);if(m&&d.length>1)L.push([m[1]+" :"]);else if(m||new RegExp("^accueil .*"+J,"i").test(v))d=[v];d.forEach(function(e){var k=new RegExp("^("+J+"(?:(?:, | et | au | à )"+J+")*),? (\\d.*)$","i").exec(e);L.push(k?[k[1],k[2]]:[e])})});
 return'<ul class="hrs">'+L.map(function(l){return'<li>'+(l[1]?'<b>'+esc(up(l[0]))+'</b> <span>'+escH(l[1])+'</span>':'<span class="ht">'+escH(up(l[0]))+'</span>')+'</li>'}).join("")+'</ul>';
}
/* Autres lieux : sur téléphone, les CMP_FEW premiers puis « Voir toutes… » ; sur ordinateur, tous d’un coup ; « Masquer » en haut et en bas. auto : liste ouverte d’office ; near : une ville ou un secteur est choisi (sinon la liste est entière). */
var CMP_FEW=5;
function cmpMore(n,noun,top,near,auto,rows){
 var ck=(W.city?W.city.l:"")+"|"+(S.etab||"");if(W.fk!==ck){W.fk=ck;W.full=false}
 var on=W.all||auto,cut=on&&near&&!W.full&&n>CMP_FEW+1&&matchMedia("(max-width:760px)").matches,h="",l="";
 if(!auto)h+='<button type="button" class="cmp-all" aria-expanded="'+!!on+'">'+(on?"Masquer":"Voir")+(top?(n>1?" les "+n+" autres ":" l’autre "):" les "+n+" ")+noun+'</button>';
 if(on){l=rows(cut?CMP_FEW:n);
  if(cut||!auto)l+='<div class="cmp-end">'+(cut?'<button type="button" class="cmp-full">Voir '+(noun==="CMP"?"tous":"toutes")+' les '+noun+'</button>':'')+(auto?'':'<button type="button" class="cmp-all end">Masquer la liste</button>')+'</div>'}
 return{b:h,l:l};
}
function cmpList(x){return/^CMP/.test(x[0])?CMPS.filter(function(c){return c.etablissement===x[1]&&cmpAge(c,x[2])}):[]}
function cmpAge(c,ages){return ages.split("").some(function(a){return c.ages.indexOf(a)>=0})}
/* Lien entre un CMP et une ville : « sur » (commune listée), « quartier » (une partie seulement), « lieu » (le CMP y est situé, mais son territoire n’est pas publié). */
function cmpAt(c,city){
 if(c.specialise)return null;var k=comKey(city),ks=CMP_ALIAS[k]||[k],out=null;
 c.communes.forEach(function(t){var m=/^(.*?)\s*\((.*)\)$/.exec(t);if(ks.indexOf(comKey(m?m[1]:t))>=0&&(!out||out.t!=="sur"))out=m?{t:"quartier",q:m[2]}:{t:"sur"}});
 if(!out&&!c.communes.length){var cp=/\b690(0[1-9]) Lyon/.exec(c.adresse),lieu=cp?"lyon "+comKey(LY[+cp[1]-1]):comKey(c.adresse.replace(/^.*\b\d{5}\s+/,"")),nom=" "+comKey(c.nom)+" ";
  if(ks.some(function(z){return lieu===z||nom.indexOf(" "+z+" ")>=0}))out={t:"lieu"}}
 return out;
}
function cmpPos(c){var cp=/\b690(0[1-9]) Lyon/.exec(c.adresse);return mdaPos(cp?"Lyon "+LY[+cp[1]-1]:c.adresse.replace(/^.*\b\d{5}\s+/,""))}
function cmpCity(t){var r=lookup(t);return r&&r.z?{l:r.l,e:r.z==="?"?"?":ZE[r.z]}:null}
/* Un seul numéro par lieu : le premier, ou celui des ados (« CMP Ados 04… ») si l’âge choisi est Ado. */
function cmpTel(t){var l=t.split(" / "),n=(S.age==="A"&&l.filter(function(v){return/^\D*ados/i.test(v)})[0]||l[0]).replace(/^\D+/,"");return'<a class="tel" href="tel:'+esc(n.replace(/\D/g,""))+'">'+'<span>'+esc(n)+'</span>'+ICO_TEL+'</a>'}
function cmpMount(old,act){
 var el=document.querySelector("#res .item.open .cmp");if(!el){W=null;return}
 var id=+el.getAttribute("data-id");
 if(W&&W.id===id&&old&&old!==el){el.parentNode.replaceChild(old,el);el=old;el.closest(".item").classList.add("still");if(act){act.focus({preventScroll:true})}}
 else W={id:id,askA:false,askC:false,txt:"",city:null,all:false,built:""};
 cmpFill(el);
}
var CMP_ASK='<div class="cmp-f"><label class="cmp-l" for="cmp-com">Où habite le patient ?</label><div class="com-field"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6D28D9" stroke-width="2.6" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg><input type="text" id="cmp-com" placeholder="Lyon 3e, Bron…" autocomplete="off"><button type="button" class="cmp-x" aria-label="Effacer la ville">✕</button></div></div>';
function cmpFill(el){
 if(isNear(D[W.id])){mdaFill(el);return}
 var x=D[W.id],list=cmpList(x),et=ETAB_LABEL[x[1]],age=S.age&&x[2].indexOf(S.age)>=0?S.age:null;
 var differ=list.some(function(c){return x[2].split("").some(function(a){return c.ages.indexOf(a)<0})});
 if(!age&&differ)W.askA=true;
 if(!S.cl&&!W.city)W.askC=true;
 if(S.cl&&(!W.city||W.city.l!==S.cl)){W.city={l:S.cl,e:ZE[S.zone]};W.txt=S.cl}
 var key=(W.askC?"c":"")+(W.askA?"a":"");
 if(W.built!==key||!el.firstChild){W.built=key;
  el.innerHTML=(key?'<div class="cmp-ask">'+(W.askC?CMP_ASK:'')
   +(W.askA?'<div class="cmp-f"><span class="cmp-l" id="cmp-al">Quel âge a le patient ?</span><div class="seg" role="group" aria-labelledby="cmp-al">'+AGES.filter(function(a){return x[2].indexOf(a[0])>=0}).map(function(a){return'<button type="button" class="ch" data-age="'+a[0]+'" data-tip="'+a[2]+'" aria-pressed="false">'+a[1]+'</button>'}).join("")+'</div></div>':'')+'</div>':'')+'<div class="cmp-out"></div>'}
 var inp=el.querySelector("#cmp-com"),seg=el.querySelector(".seg");
 if(inp){if(document.activeElement!==inp&&inp.value!==W.txt)inp.value=W.txt;el.querySelector(".cmp-x").hidden=!inp.value}
 if(seg){Array.prototype.forEach.call(seg.querySelectorAll(".ch"),function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-age")===age))});segSlide(seg)}
 var city=W.city,pool=list.filter(function(c){return!age||c.ages.indexOf(age)>=0}),hit=[],rest=[],noage=false,rank={sur:0,quartier:1,lieu:2};
 if(age&&!pool.some(function(c){return!c.public_inconnu})){noage=true;pool=list}
 pool.forEach(function(c){var a=city&&city.e!=="H"&&cmpAt(c,city.l);if(a)hit.push([a,c]);else rest.push(c)});
 hit=hit.map(function(h,i){return[h,i]}).sort(function(a,b){return rank[a[0][0].t]-rank[b[0][0].t]||a[1]-b[1]}).map(function(h){return h[0]});
 var who=function(c){return c.age_precise||((W.askA&&!age)||noage?ageLab(c.ages):"")},html="";
 if(noage)html+='<p class="cmp-m">L’annuaire ('+esc(et)+') n’indique aucun CMP pour cet âge : à confirmer par téléphone.</p>';
 if(hit.length){
  var one=hit.length===1,sure=hit.every(function(h){return h[0].t==="sur"}),diff=!age&&hit.some(function(h){return h[1].ages!==hit[0][1].ages}),same=hit.some(function(h,i){return hit.some(function(g,k){return k>i&&h[0].t==="sur"&&g[0].t==="sur"&&cmpAge(h[1],g[1].ages)})});
  html+='<p class="cmp-t" role="status">'+(one&&sure?"CMP du patient":one?"CMP possible":diff&&!same&&sure?"CMP selon l’âge":hit.length+" CMP possibles")+' · '+esc(city.l)+'</p><div class="cmp-g'+(one?' one':'')+'">'+hit.map(function(h){var a=h[0],c=h[1];
   return placeCard({nom:c.nom,who:who(c),note:a.t==="quartier"?"Pour "+city.l+", seulement : "+a.q:a.t==="lieu"?"Territoire non publié : à confirmer par téléphone":"",hor:c.horaires,tel:c.telephone})}).join("")+'</div>';
  if(same)html+='<p class="cmp-m">L’annuaire ne dit pas comment ces CMP se partagent '+esc(city.l)+' : appeler pour confirmer.</p>';
 }else if(city&&city.e==="H"){
  html+='<p class="cmp-m" role="status"><b>'+esc(city.l)+'</b> est hors secteur : ce patient ne dépend pas '+(x[1]==="V"?'du ':'de ')+esc(et)+'.</p>';
 }else if(city&&city.e!==x[1]&&city.e!=="?"){
  html+='<p class="cmp-m" role="status"><b>'+esc(city.l)+'</b> dépend '+(city.e==="V"?'du ':'de ')+esc(ETAB_LABEL[city.e])+', pas '+(x[1]==="V"?'du ':'de ')+esc(et)+'.</p><button type="button" class="lk cmp-go">Ouvrir la fiche CMP '+esc(ETAB_LABEL[city.e])+'</button>';
 }else if(city){
  html+='<p class="cmp-m" role="status">CMP non précisé pour <b>'+esc(city.l)+'</b>'+(age&&!noage?' à cet âge':'')+' dans l’annuaire ('+esc(et)+'). À confirmer par téléphone.</p>';
 }else if(W.txt.trim().length>=3){var r=lookup(W.txt);html+='<p class="cmp-m" role="status">'+(r&&r.many?"Plusieurs villes correspondent : précisez le nom.":comFind(W.txt).l.length?"Choisissez la ville dans la liste proposée.":FR_KO&&!FR?"Communes hors du Rhône indisponibles : rechargez la page.":"Ville non reconnue.")+'</p>'}
 var shown=hit.length?hit.map(function(h){return h[1]}):pool;
 if(hit.length||(W.all&&!city)||(city&&(city.e===x[1]||city.e==="?")))CMP_NOTES.forEach(function(n){if(n.etablissement===x[1]&&(!age||n.ages.indexOf(age)>=0)&&shown.some(function(c){return cmpAge(c,n.ages)}))html+='<p class="cmp-m">'+esc(n.texte)+'</p>'});
 var more={b:"",l:""};
 if(rest.length){
  /* Ville connue : les autres CMP du plus proche au plus éloigné (centre des communes), sans afficher de distance : le secteur prime. */
  var from=city&&mdaPos(city.l);if(from)rest=rest.map(function(c,i){var p=cmpPos(c);return{c:c,i:i,d:p?mdaKm(from,p):1e4}}).sort(function(a,b){return a.d-b.d||a.i-b.i}).map(function(o){return o.c});
  more=cmpMore(rest.length,"CMP",hit.length,!!city,city&&!hit.length&&(city.e===x[1]||city.e==="?"),function(k){return placeRows(rest.slice(0,k).map(function(c){return{nom:c.nom,who:who(c),hor:c.horaires,com:c.communes.join(", ")||"Communes non publiées",tel:c.telephone}}))});
 }
 html=cmpInfo(html,x,more);
 el.querySelector(".cmp-out").innerHTML=html;
}
/* Fiche « Maison des adolescents » (29/12/2026) : une seule fiche pour toutes les MDA, même affichage que les fiches CMP. Données : mda.json (copie de la base Notion « MDA JSON » ; positions des MDA et des communes du Rhône).
   Pas de communes desservies : la MDA la plus proche de la ville, puis les autres par distance croissante. Distance à vol d’oiseau depuis le centre de la commune. Secteur seul : les MDA du secteur, sans distance. Aucun choix : seulement le bouton « Voir les N MDA ». */
/* Fiche « CJC » (31/12/2026) : même fonctionnement, avec cjc.json (copie de la base Notion « CJC JSON »). Secteur seul : cjcSect. */
/* « recours » (cjc.json) : CJC de 2e ligne (hôpital Édouard Herriot), jamais proposée en premier : passe juste après la suivante. */
var CJCS=[],CJC_SECT={};
/* CJC proches d’un secteur, calculées : la plus proche de chaque commune du secteur, plus celles situées dedans (commune la plus proche dans le secteur) ; d’abord celles qui servent le plus de communes. Hors secteur : rien, la ville est nécessaire. */
function cjcSect(z){
 if("VSJ".indexOf(z)<0||!CJCS.length)return null;if(CJC_SECT[z])return CJC_SECT[z];
 var n={},pos=COM.map(function(c){return{z:ZE[c[1]],p:MDA_POS[comKey(c[0])]}}).filter(function(c){return c.p}),min=function(l,f){return l.reduce(function(a,b){return f(b)<f(a)?b:a})};
 if(!pos.length)return null;
 pos.forEach(function(c){if(c.z===z){var m=min(CJCS.filter(function(m){return!m.recours}),function(m){return mdaKm(c.p,m.position)});n[m.nom]=(n[m.nom]||0)+1}});
 CJCS.forEach(function(m){var c=min(pos,function(c){return mdaKm(c.p,m.position)});if(c.z===z&&mdaKm(c.p,m.position)<MDA_NEAR&&!n[m.nom])n[m.nom]=.5});
 return CJC_SECT[z]=Object.keys(n).sort(function(a,b){return n[b]-n[a]});
}
function nearOf(x){return isCjc(x)?{l:CJCS,n:"CJC",s:S.etab&&cjcSect(S.etab)?CJC_SECT:{},a:"https://www.drogues-info-service.fr/Adresses-utiles"}:{l:MDAS,n:"MDA",s:MDA_SECT,a:""}}
var MDAS=[],MDA_POS={},MDA_SECT={},FR_GEO=null,FR_DUP={};
/* communes-france.json : « geo » donne 4 caractères par commune, dans l’ordre des noms (2 pour la latitude, 2 pour la longitude, base 64 ; espaces : hors métropole ou inconnue). « homonymes » : département de la commune retenue, la plus proche de Lyon, quand plusieurs portent ce nom. */
function frGeo(j){var g=j.geo||"",A="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_",n=function(i){return A.indexOf(g[i])*64+A.indexOf(g[i+1])};FR_GEO=Object.create(null);j.communes.split("|").forEach(function(c,i){i*=4;if(g[i]&&g[i]!==" ")FR_GEO[comKey(c)]=[n(i)/400+41,n(i+2)/250-5.5]});FR_DUP=j.homonymes||{}}
function mdaPos(city){var k=comKey(city);return MDA_POS[k]||(FR_GEO&&FR_GEO[k.replace(/^(paris|marseille) \d.*$/,"$1")])||null}
function mdaKm(a,b){var r=Math.PI/180,u=Math.sin((b[0]-a[0])*r/2),v=Math.sin((b[1]-a[1])*r/2);return 12742*Math.asin(Math.sqrt(u*u+Math.cos(a[0]*r)*Math.cos(b[0]*r)*v*v))}
function mdaKmTxt(d){return d<1?"moins de 1 km":Math.round(d)+" km"}
function mdaLinks(m){return m.liens.map(function(l){var pdf=isLocalPdf(l.url);return'<a class="lk'+(pdf?' pdf"'+pdfAttrs(l.url,m.nom+" · "+l.libelle):'"')+' href="'+esc(l.url)+'" target="_blank" rel="noopener" aria-label="'+esc(l.libelle+", "+m.nom+(pdf?" (PDF)":""))+'"><span>'+esc(l.libelle).replace(/ (\([^)]*\))$/,' <span class="nb">$1</span>')+'</span>'+(pdf?ICO_DOC:ICO_OUT)+'</a>'}).join("")}
function mdaAdr(c){return c.adressage?'<p class="adr">'+ICO_ADR+'<span><span class="l">Adressage : </span><span class="v'+(c.adressage==="Non renseigné"?' unk':'')+'">'+esc(c.adressage)+'</span></span></p>':''}
/* same : adressage déjà écrit en tête de fiche, à ne pas répéter. Âge et note : CJC seulement (MDA : aucun âge affiché, choix du 01/01/2027). */
function mdaPlace(o,same){var c=o.m,j=CJCS.indexOf(c)>=0;return{nom:c.nom,who:j&&c.age_precise,note:j&&c.note,km:o.d===null?"":mdaKmTxt(o.d),adr:c.adressage===same?"":c.adressage,hor:c.horaires,tel:c.telephone,liens:mdaLinks(c)}}
function mdaRows(l,same){return placeRows(l.map(function(o){return mdaPlace(o,same)}))}
/* Adressage partagé par au moins 80 % des lieux (CJC : oui, MDA : non). */
function mdaSame(l){var n={},k;l.forEach(function(m){n[m.adressage]=(n[m.adressage]||0)+1});k=Object.keys(n).sort(function(a,b){return n[b]-n[a]})[0];return n[k]>=l.length*.8?k:null}
var MDA_FAR=60,MDA_NEAR=10;
function mdaDir(far){var K=nearOf(D[W.id]),l=(D[W.id][13]||[])[0],u=K.a||l&&(l.url||l[1]);return'<p class="cmp-m">'+(far?"Ville éloignée : chercher d’abord dans l’":"Une autre "+K.n+" peut être plus proche : voir l’")+(u?'<a href="'+esc(u)+'" target="_blank" rel="noopener">annuaire national des '+K.n+'</a>':"annuaire national des "+K.n)+'.</p>'}
function mdaFill(el){
 var K=nearOf(D[W.id]),same=mdaSame(K.l);
 /* Ville du haut, y compris celle dont le secteur est incertain : la distance, elle, est connue. */
 var up=cmpCity(document.getElementById("com").value);
 if(up&&(S.cl||up.e==="?")){if(!W.city||W.city.l!==up.l){W.city=up;W.txt=up.l}W.top=true}
 else if(W.top){W.top=false;if(W.city){W.city=null;W.txt=""}}
 if(!W.city)W.askC=true;
 var key=W.askC?"c":"-";
 if(W.built!==key||!el.firstChild){W.built=key;el.innerHTML=(same?mdaAdr({adressage:same}):'')+(W.askC?'<div class="cmp-ask">'+CMP_ASK+'</div>':'')+'<div class="cmp-out"></div>'}
 var inp=el.querySelector("#cmp-com");if(inp){if(document.activeElement!==inp&&inp.value!==W.txt)inp.value=W.txt;el.querySelector(".cmp-x").hidden=!inp.value}
 var city=W.city,pos=city&&mdaPos(city.l),html="",list=K.l.map(function(m){return{m:m,d:pos?mdaKm(pos,m.position):null}}),top=[],title="",note="",dir="";
 if(pos){
  list.sort(function(a,b){return a.d-b.d});if(list[0].m.recours&&list[1])list.splice(1,0,list.shift());top=list.splice(0,1);var dep=!MDA_POS[comKey(city.l)]&&FR_DUP[comKey(city.l)];
  var out=city.e==="H"&&top[0].d>MDA_NEAR;title=(out?"La plus proche parmi nos "+K.l.length+" "+K.n+" · ":K.n+(list[0]&&list[0].m.recours&&list[0].d<top[0].d?" à contacter en premier · ":" la plus proche · "))+city.l+(dep?" ("+dep+")":"");
  /* Hors du Rhône et à plus de MDA_NEAR km, une autre MDA peut être plus proche : annuaire national, en premier au-delà de MDA_FAR km. */
  if(out){dir=mdaDir(top[0].d>MDA_FAR);if(top[0].d>MDA_FAR){html+=dir;dir=""}}
  note=(dep?"Plusieurs communes portent ce nom : celle du "+dep+", la plus proche de Lyon, est utilisée.":"");
 }else if(city){
  if(!FR_GEO&&!FR_KO)frLoad();
  html+='<p class="cmp-m" role="status">'+(FR_GEO?'Distance inconnue pour <b>'+esc(city.l)+'</b>.':FR_KO?'Distances indisponibles : rechargez la page.':'Calcul des distances…')+'</p>';
 }else if(W.txt.trim().length>=3){var r=lookup(W.txt);html+='<p class="cmp-m" role="status">'+(r&&r.many?"Plusieurs villes correspondent : précisez le nom.":comFind(W.txt).l.length?"Choisissez la ville dans la liste proposée.":FR_KO&&!FR?"Communes hors du Rhône indisponibles : rechargez la page.":"Ville non reconnue.")+'</p>'}
 else if(S.etab&&K.s[S.etab]){
  /* Secteur seul : ses MDA (« secteurs » de mda.json), dans l’ordre du fichier, sans distance. */
  var sect=K.s[S.etab];top=sect.map(function(n){return list.filter(function(o){return o.m.nom===n})[0]}).filter(Boolean);list=list.filter(function(o){return top.indexOf(o)<0});
  title=S.etab==="H"?"MDA hors du Rhône":K.n+(K.n==="CJC"?" proches":"")+" du secteur "+ETAB_LABEL[S.etab];
 }
 if(top.length){
  html+='<p class="cmp-t" role="status">'+esc(title)+(pos?' <span class="nb">(à vol d’oiseau)</span>':'')+'</p>'+(top.length>1?mdaRows(top,same):'<div class="cmp-g one">'+placeCard(mdaPlace(top[0],same))+'</div>')+dir+(note?'<p class="cmp-m mda-d">'+esc(note)+'</p>':'');
 }
 html=cmpInfo(html,D[W.id],!list.length?{b:"",l:""}:cmpMore(list.length,K.n,top.length,!!pos,false,function(k){return mdaRows(list.slice(0,k),same)}));
 el.querySelector(".cmp-out").innerHTML=html;
}
/* Met à jour toute la page sans que la fiche bouge sous le doigt. */
function cmpKeep(fn){var el=document.querySelector("#res .item.open .cmp"),y=el&&el.getBoundingClientRect().top;fn();el=document.querySelector("#res .item.open .cmp");if(!el)return;var d=el.getBoundingClientRect().top-y;if(Math.abs(d)>1){room(window.scrollY+d);window.scrollBy(0,d)}if(W&&W.city)reveal(el.closest(".item"))}
function cmpType(inp){
 W.txt=inp.value;var c=cmpCity(W.txt),x=D[W.id],el=inp.closest(".cmp"),com=document.getElementById("com");
 if(c&&W.city&&W.city.l===c.l){cmpFill(el);return}
 W.city=c;
 if(c&&(isNear(x)||c.e===x[1]))cmpKeep(function(){com.value=c.l;setCom()});
 else if(S.cl)cmpKeep(function(){var k=S.etab==="H"?null:S.etab;com.value="";S.zone=S.cl=S.bad=null;S.etab=k;render()});
 else cmpFill(el);
}
(function(){var res=document.getElementById("res");
 res.addEventListener("input",function(e){if(e.target.id==="cmp-com")cmpType(e.target)});
 res.addEventListener("focusout",function(e){if(W_BUSY||e.target.id!=="cmp-com"||!W||!W.city)return;W.txt=e.target.value=W.city.l});
 res.addEventListener("click",function(e){var b=e.target.closest(".cmp button");if(!b||!W)return;var el=b.closest(".cmp");
  if(b.classList.contains("cmp-x")){var i=el.querySelector("#cmp-com");i.value="";i.focus({preventScroll:true});cmpType(i)}
  else if(b.hasAttribute("data-age")){var a=b.getAttribute("data-age");cmpKeep(function(){S.age=S.age===a?null:a;Array.prototype.forEach.call(document.querySelectorAll("#age .ch"),function(c){c.setAttribute("aria-pressed",String(c.getAttribute("data-chip")===S.age))});render()})}
  else if(b.classList.contains("cmp-all")){var end=b.classList.contains("end");W.all=!W.all;W.full=false;cmpFill(el);var t=el.querySelector(".cmp-all");t.focus({preventScroll:true});if(end)t.scrollIntoView({block:"center"})}
  else if(b.classList.contains("cmp-full")){W.full=true;cmpFill(el);var nx=el.querySelectorAll(".cmp-out > .cmp-r:last-of-type > li")[CMP_FEW];nx=nx&&nx.querySelector("a");if(nx)nx.focus({preventScroll:true})}
  else if(b.classList.contains("cmp-go")){var x=D[W.id],c=W.city,to=D.filter(function(y){return/^CMP/.test(y[0])&&y[1]===c.e&&y[2].split("").some(function(g){return x[2].indexOf(g)>=0})})[0];if(!to)return;
   var q=document.getElementById("q");q.value="";document.getElementById("qx").hidden=true;OPEN=D.indexOf(to);TAB="all";document.getElementById("com").value=c.l;setCom();
   var it=document.querySelector("#res .item.open");if(!it){q.value=to[0];document.getElementById("qx").hidden=false;render();it=document.querySelector("#res .item.open")}
   if(it){it.querySelector("button.row").focus({preventScroll:true});reveal(it)}}
 })})();

/* Repères en deux groupes (piste 3 du 25/12/2026) : prévention du suicide, puis outils d’orientation. */
function renderQuick(){var groups=[{label:"Prévention du suicide",specs:[{label:"3114",test:is3114},{label:"VigilanS",test:isVigilans}]},{label:"Orientation",specs:[{label:"POP",test:function(x){return nz(x[0]).indexOf("pop")===0}},{label:"LIVE",test:function(x){return nz(x[0]).indexOf("live")===0}}]}];var html='';groups.forEach(function(g){var h='',k=0;g.specs.forEach(function(spec){var x=D.filter(spec.test)[0];if(!x)return;if(k++)h+='<span class="sep" aria-hidden="true">·</span>';var u=x[9]&&pdfUrl(x[9]);h+=u?'<a'+(isLocalPdf(u)?' class="pdf"'+pdfAttrs(u,x[0]):'')+' href="'+esc(u)+'" target="_blank" rel="noopener" title="'+esc(x[0])+'">'+esc(spec.label)+'</a>':'<span>'+esc(spec.label)+'</span>'});if(k)html+='<span class="quick-g"><span class="quick-label">'+esc(g.label)+' :</span>'+h+'</span>'});document.getElementById('quick').innerHTML=html}
/* Encadré « Conduite à tenir » (piste 1 du 25/12/2026) : dès que TS/IS est choisi, ou si la recherche trouve 3114 ou VigilanS.
   VigilanS ne concerne pas les mineurs : ligne cachée si l’âge choisi est Enfant ou Ado. */
function reflexFill(q){var el=document.getElementById("reflex"),hay=function(x){return nz(x[0]+" "+x[7])},v=D.filter(isVigilans)[0],t=D.filter(is3114)[0],rows=[];
 var showV,showT;if(q){var ts=speFind(q).indexOf("t")>=0;showV=v&&(ts||hay(v).indexOf(q)>=0);showT=t&&(ts||hay(t).indexOf(q)>=0)}else{var on=S.spe.indexOf("t")>=0;showV=on&&v&&S.age!=="E"&&S.age!=="A";showT=on&&t}
 /* Choix « R3a » du 25/12/2026 (canevas « Alèfia-CLIP — propositions de topbar », page « Conduite à tenir ») : situation à gauche, action et précisions à droite. */
 var lk=function(x,t){return x[9]?'<a href="'+esc(x[9])+'" target="_blank" rel="noopener">'+t+'</a>':t},go=function(t){return'<span class="rx-go"><span class="rx-ar" aria-hidden="true">→</span> '+t+'</span>'},mi=function(t){return'<span class="i"><span class="d" aria-hidden="true">·</span>'+t+'</span>'};
 var CLOCK='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>';
 if(showV)rows.push('<li><p class="rx-k"><b>TS ≤ 1 mois</b><span>dont abandonnée ou interrompue</span></p><div class="rx-a"><p>'+go(lk(v,"fiche VigilanS"))+'</p><p class="rx-d"><span>Patient majeur</span>'+mi("Nouvelle fiche à chaque nouvelle TS")+'</p></div></li>');
 if(showT)rows.push('<li><p class="rx-k"><b>IS</b></p><div class="rx-a"><p><span class="rx-ar" aria-hidden="true">→</span> parler du '+lk(t,"3114")+' + donner une carte 3114</p><p class="rx-d"><span>24h/24, 7j/7</span><span class="i rx-att"><span class="d" aria-hidden="true">·</span>'+CLOCK+'Att. : délai d’attente parfois ≥ 20 min</span></p></div></li>');
 var html=rows.length?'<h3 class="sr">Conduite à tenir</h3><ul>'+rows.join("")+'</ul>':'';if(el.innerHTML!==html){el.innerHTML=html;el.hidden=!rows.length}}
/* Animations des changements de valeurs (désactivées si l’utilisateur réduit les animations). */
var CALM=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,SEEN=null;
var PREV_N=null;
function tabPlace(prev){var t=document.getElementById("tabs"),on=t.querySelector('[aria-selected="true"]'),ind=t.querySelector(".tab-ind");if(!on)return;if(!ind){ind=document.createElement("span");ind.className="tab-ind";ind.setAttribute("aria-hidden","true");t.insertBefore(ind,t.firstChild)}var put=function(x,y,w,h){ind.style.width=w+"px";ind.style.height=h+"px";ind.style.transform="translate("+x+"px,"+y+"px)"};if(prev&&!CALM&&(prev.x!==on.offsetLeft||prev.y!==on.offsetTop||prev.w!==on.offsetWidth)){ind.style.transition="none";put(prev.x,prev.y,prev.w,prev.h);ind.offsetWidth;ind.style.transition="";t.classList.add("moving");clearTimeout(tabPlace.tm);tabPlace.tm=setTimeout(function(){t.classList.remove("moving")},360)}put(on.offsetLeft,on.offsetTop,on.offsetWidth,on.offsetHeight)}
function animateRows(){var o=document.getElementById("res"),now={},k=0;Array.prototype.forEach.call(o.querySelectorAll(".item,.cat-head"),function(el){var key=el.classList.contains("item")?"i"+el.querySelector("button.row").getAttribute("data-id"):"h"+el.getAttribute("data-cat");now[key]=1;if(!CALM&&SEEN&&!SEEN[key]){el.classList.add("in");el.style.setProperty("--i",Math.min(k++,12))}});SEEN=now}
window.addEventListener("resize",function(){tabPlace(null)});
document.getElementById("tabs").addEventListener("scroll",function(){this.classList.toggle("end",this.scrollLeft+this.clientWidth>=this.scrollWidth-4)});
/* Une fiche correspond-elle aux filtres ? « skip » : critère à ignorer (sect, age, mode, spe), pour proposer lequel retirer quand rien ne correspond. */
function passes(x,skip){
 if(isReflex(x))return false;
 /* Âge non renseigné (Interface SDF, BREF) : fiche affichée pour tous les âges. */if(skip!=="age"&&S.age&&x[2]&&x[2].indexOf(S.age)<0)return false;
 if(skip!=="sect"&&!matchesGeography(x))return false;
 if(skip!=="mode"&&S.mode.length&&!S.mode.some(function(m){return x[3].indexOf(m)>=0}))return false;
 return skip==="spe"||!S.spe.length||speHas(x,S.spe);
}
/* Aucun résultat : un bouton par critère dont le retrait donne au moins un dispositif. */
/* Ville tapée dans la recherche par nom : proposer d’en faire la ville du patient (31/12/2026). Toutes les villes du champ « Ville du patient » ; « Lyon » : choix de l’arrondissement ; si rien n’est trouvé, aussi un début de nom ou une faute de frappe. */
function cityOf(q,none,mda){var k=comKey(q);if(k==="lyon")return LY.map(function(e){return"Lyon "+e});var r=lookup(q);
 /* Ville hors du Rhône dont le nom est aussi un mot des fiches (« vert », « Flavigny ») : pas proposée. */if(r&&r.z==="FR"&&!mda)return[];
 if(r&&r.l&&r.z&&(/^L\d$/.test(r.z)||comKey(r.l)===k))return[r.l];
 if(!none||k.length<4)return[];var f=comFind(q);return f.l.length<=4?f.l.map(function(c){return c.n}):[]}
function cityHtml(c){var ly=c.length===9;return'<div class="city"><p>'+(ly?"Quel arrondissement de Lyon ?":c.length>1?"Est-ce la ville du patient ?":esc(c[0])+" : est-ce la ville du patient ?")+'</p><div class="city-b">'+c.map(function(l){return'<button type="button" class="ch" data-city="'+esc(l)+'">'+(ly?esc(l.slice(5))+'<span class="sr"> arrondissement</span>':'Voir les dispositifs pour '+esc(l))+'</button>'}).join("")+'</div></div>'}
document.getElementById("q").addEventListener("focus",frLoad);
document.addEventListener("com-fr",function(){if(document.getElementById("q").value.trim())render()});
document.getElementById("res").addEventListener("click",function(e){var b=e.target.closest("button[data-city]");if(!b)return;clearQ();OPEN=null;TAB="all";document.getElementById("com").value=b.getAttribute("data-city");setCom();document.getElementById("res-title").focus({preventScroll:true})});
function emptyHtml(){
 var lab=function(items,codes){return items.filter(function(i){return codes.indexOf(i[0])>=0}).map(function(i){return i[1]}).join(", ")};
 var b=[["sect",S.cl||ETAB_LABEL[S.etab]||""],["age",lab(AGES,S.age?[S.age]:[])],["mode",lab(MODES,S.mode)],["spe",lab(SPE,S.spe)]].map(function(c){if(!c[1])return"";var n=D.filter(function(x){return passes(x,c[0])}).length;return n?'<button type="button" class="ch" data-drop="'+c[0]+'">Retirer « '+esc(c[1])+' » <span class="n">'+n+'<span class="sr"> dispositif'+(n>1?"s":"")+'</span></span></button>':""}).join("");
 var live=D.filter(function(x){return nz(x[0]).indexOf("live")===0})[0],t=live&&live[8];
 return'<div class="empty"><p>Aucun dispositif ne réunit tous ces critères.</p>'+(b?'<div class="drops">'+b+'</div>':'')+(t?'<p>'+(b?"Ou appelez":"Appelez")+' la plateforme LIVE : <a class="tel" href="tel:'+esc(t.replace(/[^\d+]/g,""))+'">'+esc(t)+'</a></p>':'')+'</div>'}
document.getElementById("res").addEventListener("click",function(e){var b=e.target.closest("button[data-drop]");if(!b)return;var id={sect:"etab",age:"age",mode:"mode",spe:"spe"}[b.getAttribute("data-drop")];Array.prototype.forEach.call(document.querySelectorAll("#"+id+' .ch[aria-pressed="true"]'),function(c){c.click()});document.getElementById("res-title").focus({preventScroll:true})});
function render(){document.querySelector(".work").style.minHeight="";segs();fsum();var q=nz(document.getElementById("q").value),sp=q?[]:S.spe,qs=q?speFind(q):[],qw=q?qWords(q):[],byText=function(x){return q!=="ts"&&allIn(qw,hayText(x))},r=D.filter(q?function(x){return!isReflex(x)&&(byText(x)||speHas(x,qs)||q!=="ts"&&allIn(qw,hayFull(x)))}:function(x){return passes(x)});
var sm=function(x){
 if(q)return 0;
 if(S.zone){
  if(isHouse(x))return matchesGeography(x)?1:0;
  if(isHorsSector(x))return 0;
  return selectedTerritory()&&x[6]===selectedTerritory()?1:0;
 }
 if(S.etab){
  if(isHouse(x))return matchesGeography(x)?1:0;
  if(isHorsSector(x))return 0;
  return x[1]===S.etab?1:0;
 }
 return 0;
};/* Spécifique : une seule caractéristique Notion, et c’est une des situations cochées : en tête de sa catégorie (choix du 25/12/2026). */var spec=function(x){/* Recherche : les fiches trouvées par leur texte avant celles trouvées par leur situation. */if(q)return byText(x)?1:0;/* « Bipolarité » accompagne presque toujours « Thymique/Anxieux » : la paire compte pour une seule. */var c=x[5].replace("xi","x");/* Filtre « Travail » : PSYPRO, spécifique de la souffrance au travail, en tête de sa catégorie même si d’autres situations sont cochées, mais après Bipol-AIR si « Bipolarité » l’est aussi (choix du 31/12/2026). */if(sp.indexOf("w")>=0&&c.indexOf("w")>=0)return 2;/* Filtre « Bipolarité » : la fiche spécialisée (Bipol-AIR, sans « Thymique/Anxieux ») en tête de sa catégorie (choix du 31/12/2026). */if(sp.indexOf("i")>=0&&c.indexOf("i")>=0)return 3;return sp.length&&c.length===1&&sp.indexOf(c)>=0?1:0};/* Ordre des établissements dans chaque catégorie : Vinatier, Saint-Jean-de-Dieu, Saint-Cyr, puis les autres (choix du 28/12/2026). */var er=function(x){var i="VJS".indexOf(x[1]);return x[1]&&i>=0?i:3};/* Puis l’âge : du plus jeune public au plus âgé (âge le plus jeune, puis le plus vieux ; sans âge : à la fin) (choix du 28/12/2026). */var ag=function(x){var p=x[2].split("").map(function(c){return"EAJDS".indexOf(c)});return p.length?Math.min.apply(null,p)*10+Math.max.apply(null,p):99};var sc=function(x){return sm(x)*10+sp.filter(function(s){return x[5].indexOf(s)>=0}).length};r=r.map(function(x,i){return[sc(x),i,x]}).sort(function(a,b){var ca=primaryCategory(a[2]),cb=primaryCategory(b[2]);if(ca!==cb)return CAT_ORDER.indexOf(ca)-CAT_ORDER.indexOf(cb);var fa=spec(a[2]),fb=spec(b[2]);if(fa!==fb)return fb-fa;/* Suivi : les CMP juste après les spécifiques, donc en premier s’il n’y en a pas (choix du 31/12/2026). « CMPP » n’est pas un CMP. */if(ca==="suivi"){var ma=/^CMP\b/.test(a[2][0])?0:1,mb=/^CMP\b/.test(b[2][0])?0:1;if(ma!==mb)return ma-mb}/* Crise : les unités d’hospitalisation (UCO, UPC) avant le suivi de crise (CAPC) (choix du 31/12/2026). */if(ca==="crise"){var ha=a[2][3].indexOf("h")>=0?0:1,hb=b[2][3].indexOf("h")>=0?0:1;if(ha!==hb)return ha-hb}if(ca==="orientation"){var pa=isOrientationName(a[2])?0:1,pb=isOrientationName(b[2])?0:1;if(pa!==pb)return pa-pb}return er(a[2])-er(b[2])||ag(a[2])-ag(b[2])||b[0]-a[0]||a[1]-b[1]});
var s=document.getElementById("sum"),o=document.getElementById("res");var notes=[];if(q)notes.push("Recherche « "+document.getElementById("q").value.trim()+" » (filtres ignorés)"+(qs.length?" · avec les fiches "+qs.map(function(k){return SPE.filter(function(s){return s[0]===k})[0][1]}).join(", "):""));if(!q&&S.bad)notes.push(S.bad==="q"?"secteur incertain pour cette commune : aucun secteur appliqué":S.bad==="p"?"ville à choisir dans la liste proposée : aucun secteur appliqué":S.bad==="m"?"plusieurs communes correspondent : précisez le nom":"commune non reconnue : aucun secteur appliqué");if(!q&&S.etab&&r.length)notes.push(S.etab==="H"?"hors secteur : seuls les dispositifs non sectorisés sont affichés":"les dispositifs sans restriction géographique restent affichés");if(sp.length>1&&r.length)notes.push("au moins une des "+sp.length+" situations cochées");var nt=notes.length?notes.join(" · ").replace(/^./,function(c){return c.toUpperCase()}):"";if(s.textContent!==nt){s.textContent=nt;s.classList.remove("fresh");s.offsetWidth;if(nt)s.classList.add("fresh")}var counts={};r.forEach(function(t){var c=primaryCategory(t[2]);counts[c]=(counts[c]||0)+1});
if(TAB!=="all"&&!counts[TAB])TAB="all";
document.getElementById("res-title").textContent=r.length+" dispositif"+(r.length>1?"s":"");goFill(r.length);reflexFill(q);/* Recherche « 3114 » ou « VigilanS » : la réponse est dans l’encadré, pas dans la liste. */if(!r.length&&!document.getElementById("reflex").hidden)document.getElementById("go-l").textContent="Voir la conduite à tenir";ctxFill(q?document.getElementById("q").value.trim():"",r.length);var po=document.querySelector('#tabs [aria-selected="true"]'),prev=po?{x:po.offsetLeft,y:po.offsetTop,w:po.offsetWidth,h:po.offsetHeight}:null;
var th='<button type="button" role="tab" data-tab="all" aria-selected="'+(TAB==="all")+'">Tout<span class="n">'+r.length+'</span></button>';
CAT_ORDER.forEach(function(c){if(counts[c])th+='<button type="button" role="tab" data-tab="'+c+'" aria-selected="'+(TAB===c)+'"'+(CATS[c].tab?' data-tip="'+esc(CATS[c].label)+'"':'')+'>'+esc(CATS[c].tab||CATS[c].label)+(CATS[c].tab?'<span class="sr"> ('+esc(CATS[c].label)+')</span>':'')+'<span class="n">'+counts[c]+'</span></button>'});
document.getElementById("tabs").innerHTML=r.length?th:"";tabPlace(prev);var nowN={};Array.prototype.forEach.call(document.querySelectorAll("#tabs button[data-tab]"),function(b){var k=b.getAttribute("data-tab"),n=b.querySelector(".n");nowN[k]=n.textContent;if(!CALM&&PREV_N&&PREV_N[k]!==n.textContent)n.classList.add("bump")});PREV_N=nowN;
var city=q?cityOf(document.getElementById("q").value,!r.length,r.every(function(t){return isNear(t[2])})):[];
if(!r.length){/* Recherche : 3114 ou VigilanS trouvés sont dans l’encadré, pas de message contraire ; les filtres n’y sont pour rien. */o.innerHTML=q&&!document.getElementById("reflex").hidden?'':!q?emptyHtml():(city.length?cityHtml(city):'<div class="empty">Aucun dispositif ne correspond à cette recherche.</div>');SEEN={};W=null;return}
var html=city.length?cityHtml(city):'',current=null;
r.forEach(function(t){var x=t[2],cat=primaryCategory(x);if(TAB!=="all"&&cat!==TAB)return;if(TAB==="all"&&cat!==current){html+='<h3 class="cat-head" data-cat="'+cat+'">'+esc(CATS[cat].label)+' <span class="n">'+counts[cat]+'</span></h3>';current=cat}html+=item(x)});
var old=o.querySelector(".item.open .cmp"),act=old&&old.contains(document.activeElement)?document.activeElement:null;W_BUSY=true;o.innerHTML=html;animateRows();cmpMount(old,act);W_BUSY=false}
document.getElementById("tabs").addEventListener("click",function(e){var b=e.target.closest("button[data-tab]");if(!b)return;var y=window.scrollY;TAB=b.getAttribute("data-tab");render();room(y);window.scrollTo(0,y);var nb=document.querySelector('#tabs button[data-tab="'+TAB+'"]');if(nb){nb.focus({preventScroll:true});var tb=document.getElementById("tabs");tb.scrollTo({left:Math.max(0,nb.offsetLeft-tb.clientWidth/2+nb.offsetWidth/2),behavior:CALM?"auto":"smooth"})}});
document.getElementById("res").addEventListener("click",function(e){var b=e.target.closest("button.row[data-id]");if(!b)return;var id=+b.getAttribute("data-id"),it=b.parentNode,d=document.getElementById("det-"+id),open=!it.classList.contains("open"),y0=b.getBoundingClientRect().top;
 Array.prototype.forEach.call(document.querySelectorAll("#res .item.open"),function(o2){if(o2!==it){o2.classList.remove("open");o2.querySelector("button.row").setAttribute("aria-expanded","false");o2.querySelector(".det").hidden=true}});
 it.classList.toggle("open",open);b.setAttribute("aria-expanded",String(open));d.hidden=!open;OPEN=open?id:null;W=null;if(open)cmpMount(null,null);
 /* La fiche refermée au-dessus raccourcit la page : on garde la ligne cliquée sous le doigt. */
 var sh=b.getBoundingClientRect().top-y0;if(Math.abs(sh)>1)window.scrollBy(0,sh);
 if(open)reveal(it)});
/* Fiche ouverte coupée en bas de l’écran (ou en haut) : on fait défiler pour la montrer en entier,
   sans que son haut passe sous la barre collée (#ctx en mode réduit). Plus haute que l’écran : on aligne son haut. */
function reveal(it){requestAnimationFrame(function(){var r=it.getBoundingClientRect(),vh=window.innerHeight,c=document.querySelector(".ctx"),top=c?Math.max(0,c.getBoundingClientRect().bottom):0,dy=0;
 if(r.top<top+12)dy=r.top-top-12;else if(r.bottom>vh-8)dy=Math.min(r.bottom-vh+16,r.top-top-12);
 if(Math.abs(dy)>2)window.scrollBy({top:dy,behavior:CALM?"auto":"smooth"})})}
(function(){var q=document.getElementById("q"),x=document.getElementById("qx");var sync=function(){x.hidden=!q.value};q.addEventListener("input",function(){sync();render()});x.addEventListener("click",function(){q.value="";sync();render();q.focus()});q.addEventListener("keydown",function(e){if(e.key==="Escape"&&q.value){q.value="";sync();render()}else if(e.key==="Enter"&&!e.isComposing&&nz(q.value)){e.preventDefault();toSearch()}});sync()})();
/* Petit écran : texte d’exemple raccourci, sans les exemples de noms. */
["q","com"].forEach(function(id){var q=document.getElementById(id),long=q.placeholder,mq=window.matchMedia&&window.matchMedia("(max-width: 560px)");if(!mq)return;var set=function(){q.placeholder=mq.matches?q.getAttribute("data-short"):long};set();if(mq.addEventListener)mq.addEventListener("change",set)});
/* Infobulle des onglets (HDJ, EM…) : placée hors de la barre, qui défile et couperait une infobulle CSS. */
(function(){var tip=document.createElement("div");tip.className="tabtip";tip.setAttribute("aria-hidden","true");tip.hidden=true;document.body.appendChild(tip);var tabs=document.getElementById("tabs");function show(b){tip.textContent=b.getAttribute("data-tip");tip.hidden=false;var r=b.getBoundingClientRect();tip.style.left=Math.max(8,Math.min(r.left+r.width/2-tip.offsetWidth/2,window.innerWidth-tip.offsetWidth-8))+"px";tip.style.top=(r.bottom+6)+"px"}function hide(){tip.hidden=true}tabs.addEventListener("mouseover",function(e){var b=e.target.closest("button[data-tip]");if(b)show(b)});tabs.addEventListener("mouseout",function(e){var b=e.target.closest("button[data-tip]");if(b&&!b.contains(e.relatedTarget))hide()});tabs.addEventListener("focusin",function(e){var b=e.target.closest("button[data-tip]");if(b&&b.matches(":focus-visible"))show(b);else hide()});tabs.addEventListener("focusout",hide);tabs.addEventListener("scroll",hide);window.addEventListener("scroll",hide,{passive:true})})();
/* Téléphone : « Voir les dispositifs » replie le panneau en un résumé, « Modifier » le rouvre. */
/* Mode réduit seulement quand le profil est complet : secteur (bouton ou commune reconnue), âge, soins et au moins une situation. */
function ready(){return!!((S.etab||S.cl)&&S.age&&S.mode.length&&S.spe.length)}
/* Pied du panneau : critères cochés et nombre de dispositifs sur le bouton. */
function goFill(n){var ok={sect:!!(S.etab||S.cl),age:!!S.age,mode:S.mode.length>0,spe:S.spe.length>0};Array.prototype.forEach.call(document.querySelectorAll("#panel [data-k]"),function(r){var k=r.getAttribute("data-k"),on=ok[k];r.classList.toggle("ok",on);r.querySelector(".st").textContent=on?" : choisi":" : à choisir"});
 document.getElementById("go-n").textContent=n;document.getElementById("go-w").textContent=n>1?"dispositifs":"dispositif";document.getElementById("go-l").textContent=n===0?"Aucun dispositif":n===1?"Voir le dispositif":"Voir les dispositifs";var gc=document.getElementById("go-c");gc.textContent=n;gc.hidden=n===0;document.getElementById("fold").classList.toggle("zero",n===0);rsShow()}
/* « Réinitialiser » : visible seulement s’il y a quelque chose à effacer (filtre, ville ou recherche) */
function rsShow(){document.getElementById("rs").hidden=!(S.etab||S.cl||S.age||S.mode.length||S.spe.length||["com","speq","q"].some(function(i){return document.getElementById(i).value.trim()}))}
document.addEventListener("input",rsShow);
function flabels(){var p=[];if(S.etab==="H")p.push(S.cl?S.cl+" (hors secteur)":"Hors secteur");else if(S.cl)p.push(S.cl);else if(S.etab&&EN[S.etab])p.push(EN[S.etab][0]);if(S.age)p.push(AGES.filter(function(a){return a[0]===S.age})[0][1]);S.mode.forEach(function(m){p.push(MODES.filter(function(x){return x[0]===m})[0][1])});S.spe.forEach(function(k){var x=SPE.filter(function(y){return y[0]===k})[0];if(x)p.push(x[1])});return p}
function fsum(){var p=flabels(),e=document.getElementById("fsum");e.innerHTML=p.length?p.map(function(t){return'<span>'+esc(t)+'</span>'}).join(""):'<span class="none">Aucun filtre</span>'}
/* Garde assez de hauteur sous la liste pour que la page puisse rester (ou aller) à la position y. */
function room(y){var w=document.querySelector(".work"),need=y+window.innerHeight-document.documentElement.scrollHeight;if(need>0)w.style.minHeight=(w.offsetHeight+need)+"px"}
/* Entrée dans la recherche par nom : le champ de recherche arrive en haut de l’écran (sous la barre réduite si elle est là), types et résultats dessous. Le curseur reste dans le champ, sauf sur écran tactile (ferme le clavier). */
function toSearch(){var q=document.getElementById("q"),c=document.querySelector(".ctx"),y=Math.max(0,q.closest(".search").getBoundingClientRect().top+window.scrollY-Math.max(0,CMP&&c?c.getBoundingClientRect().bottom:0)-10);
 if(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)q.blur();room(y);window.scrollTo({top:y,behavior:CALM?"auto":"smooth"})}
/* Place à laisser en haut pour la barre réduite : 80 px, ou plus si elle passe sur deux lignes. */
function barH(){return Math.max(80,document.getElementById("ctx").offsetHeight+16)}
/* Cette place seulement si la barre réduite est affichée ; sinon 10 px, pour ne pas laisser dépasser le bas du panneau « Votre patient ». */
function toResults(){var t=document.querySelector(".ts-inline"),y=Math.max(0,t.getBoundingClientRect().top+window.scrollY-(CMP?barH():10));room(y);window.scrollTo({top:y,behavior:CALM?"auto":"smooth"})}
function fold(on){var pn=document.getElementById("panel");pn.classList.toggle("folded",on);document.getElementById("fold").setAttribute("aria-expanded",String(!on));document.getElementById("unfold").setAttribute("aria-expanded",String(!on));if(on){toResults();document.getElementById("unfold").focus({preventScroll:true})}else{pn.scrollIntoView({behavior:CALM?"auto":"smooth",block:"start"});document.getElementById("fold").focus({preventScroll:true})}}
document.getElementById("fold").onclick=function(){if(!ready()){toResults();document.getElementById("res-title").focus({preventScroll:true});return}compact(true,"go")};document.getElementById("unfold").onclick=function(){compact(false)};
if(window.matchMedia){var mqWide=window.matchMedia("(min-width: 761px)");var unfoldWide=function(){if(mqWide.matches)document.getElementById("panel").classList.remove("folded")};if(mqWide.addEventListener)mqWide.addEventListener("change",unfoldWide)}
document.getElementById("rs").onclick=function(){S={age:null,etab:null,zone:null,mode:[],spe:[]};OPEN=null;TAB="all";document.getElementById("q").value="";document.getElementById("qx").hidden=true;document.getElementById("com").value="";document.getElementById("speq").value="";filterSpe();Array.prototype.forEach.call(document.querySelectorAll(".ch"),function(c){c.setAttribute("aria-pressed","false")});render();var v=document.querySelector("#etab .ch");if(v)v.focus({preventScroll:true})};
document.getElementById("res").innerHTML='<div class="empty">Chargement des dispositifs…</div>';
/* cmp.json : sans lui, les fiches CMP gardent leur affichage simple. */
var CMP_LOAD=fetch("./database/cmp.json?v=20270101-1").then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){CMPS=j.cmp||[];CMP_NOTES=j.notes||[]}).catch(function(){});
/* mda.json : sans lui, la fiche « Maison des adolescents » garde l’affichage simple. */
var MDA_LOAD=fetch("./database/mda.json?v=20270101-1").then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){MDAS=j.mda||[];MDA_POS=j.villes||{};MDA_SECT=j.secteurs||{}}).catch(function(){});
/* cjc.json : sans lui, la fiche « CJC » garde l’affichage simple. */
var CJC_LOAD=fetch("./database/cjc.json?v=20270101-5").then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){CJCS=j.cjc||[]}).catch(function(){});
fetch("./database/dispositifs.json?v=20270101-1").then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){return Promise.all([CMP_LOAD,MDA_LOAD,CJC_LOAD]).then(function(){return j})}).then(function(j){D=(j.dispositifs||[]).map(fromJson);renderQuick();render()}).catch(function(){document.getElementById("res").innerHTML='<div class="empty">Impossible de charger la liste des dispositifs. Ouvrez le site depuis un serveur (par exemple python3 -m http.server) ou rechargez la page.</div>'});

/* Barre de contexte : quand l’en-tête sort de l’écran, une barre collée en haut rappelle les filtres et le nombre de dispositifs. */
/* Barre réduite : filtres choisis ou recherche, sans le nombre de dispositifs (choix du 25/12/2026). */
function ctxFill(q,n){var w=document.getElementById("ctx-who");if(!w)return;var p=flabels();if(q)w.innerHTML='<span>Recherche :</span><span class="cs"><span class="c">« '+esc(q)+' »</span></span>';else w.innerHTML='<span>Votre patient :</span><span class="cs">'+(p.length?p.map(function(t){return'<span class="c">'+esc(t)+'</span>'}).join(""):'<span class="none">aucun filtre</span>')+'</span>'}
/* Mode réduit : « Rechercher », ou un défilement qui fait sortir l’en-tête de l’écran, cache la carte violette et le panneau « Votre patient » ;
   seule la barre de contexte reste (l’avertissement aussi). Seul « Modifier les filtres » rouvre le panneau. */
var CMP=false,ctxT;
function compact(on,how){var bar=document.getElementById("ctx"),ts=document.querySelector(".ts-inline");if(on===CMP&&how!=="go")return;document.getElementById("ctx-mod").setAttribute("aria-expanded",String(!on));
 if(on){var before=ts.getBoundingClientRect().top;CMP=true;document.body.classList.add("compact");document.getElementById("panel").classList.remove("folded");clearTimeout(ctxT);bar.hidden=false;bar.offsetWidth;bar.classList.add("on");
  var y=how==="go"?ts.getBoundingClientRect().top+window.scrollY-barH():Math.max(0,window.scrollY+ts.getBoundingClientRect().top-before);room(y);window.scrollTo(0,y);
  if(how==="go")document.getElementById("res-title").focus({preventScroll:true})}
 else{CMP=false;document.body.classList.remove("compact");bar.classList.remove("on");ctxT=setTimeout(function(){if(!CMP)bar.hidden=true},CALM?0:260);document.querySelector(".work").style.minHeight="";window.scrollTo(0,0);var f=document.querySelector("#etab .ch");if(f)f.focus({preventScroll:true})}}
(function(){var bar=document.getElementById("ctx"),hd=document.querySelector("header");if(!bar||!hd)return;var svg=hd.querySelector(".wm svg");if(svg){var c=svg.cloneNode(true);c.removeAttribute("role");c.removeAttribute("aria-label");bar.querySelector(".mini").appendChild(c)}
 /* Le mode réduit ne se déclenche plus au défilement : seulement par le bouton « Voir les N dispositifs » (choix du 25/12/2026). */
 document.getElementById("ctx-mod").onclick=function(){compact(false)};})();

/* Pied de page : l’adresse de signalement n’est écrite qu’au clic (pas en clair dans la page, contre les robots), choix du 25/12/2026. */
(function(){var b=document.getElementById("report"),m=document.getElementById("report-m");if(!b||!m)return;b.onclick=function(){var a=["adresseeeeeemail","gmail.com"].join("@"),l=document.createElement("a");l.href="mailto:"+a+"?subject="+encodeURIComponent("Alèfia-CLIP : signaler une erreur");l.textContent=a;m.textContent="";m.appendChild(l);b.remove();l.focus()}})();
