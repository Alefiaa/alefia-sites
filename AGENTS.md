# AGENTS.md — Alèfia-CLIP

## Projet et publication

Aide à l’orientation en psychiatrie lyonnaise : Vinatier, Saint-Jean-de-Dieu, Saint-Cyr et hors secteur. Site statique publié sur GitHub Pages : https://alefiaa.github.io/alefia-sites/index.html

## Structure des fichiers

- `index.html` : page principale, styles, avertissement, filtres et recherche. Design « S4 » (24/12/2026) : thème clair, violet `#6D28D9` en couleur principale, police Public Sans.
- `fonts/public-sans.css` et `fonts/OFL.txt` : police Public Sans hébergée localement (licence OFL à conserver avec le fichier).
- `app.js` : logique des filtres, de la sectorisation, de la recherche et de l’affichage ; listes de référence (âges, modalités, caractéristiques, établissements, communes). Charge les dispositifs depuis `dispositifs.json` au démarrage.
- `dispositifs.json` : les 55 dispositifs (copie statique de Notion), avec des champs nommés et les libellés des codes. Le site ne marche donc qu’ouvert depuis un serveur (GitHub Pages ou `python3 -m http.server`), pas en `file://`.
- `snake.html` : jeu Snake indépendant.
- `mentions-legales.html` : mentions légales et avertissement santé.
- `favicon.svg`, `.nojekyll`, `README.md` : icône, configuration GitHub Pages et documentation générale.
- Le flyer MDA est intégré dans `dispositifs.json` (liens de « Maison des Ados du Rhône ») sous forme de PDF en base64 ; il n’y a pas de PDF séparé dans le dépôt.

## Source Notion et transfert des données

- Base : **« Offre de soins en psychiatrie - Lyon »**, item 62 des dispositifs psy de Lyon ; ce nom figure dans `README.md`.
- URL de la base : https://app.notion.com/p/43bd637cb8ab8194877cfc614adebab8?pvs=204
- Le code ne contient aucun appel à l’API Notion ni script d’export. Les données sont une **copie statique dans `dispositifs.json`** (jusqu’au 24/12/2026 : tableau `D` en dur dans `app.js`). `app.js` convertit chaque entrée en tableau interne `D` (fonction `fromJson`). Le dépôt ne précise pas si cette copie a été faite manuellement ou à partir d’un export adapté ; ne pas supposer de synchronisation automatique.
- `dispositifs.json` contient 55 dispositifs. Champs : `dispositif`, `etablissement` (code, libellé), `ages`, `modalite`, `caracteristiques` (codes, libellés), `objectif`, `territoire`, `details`, `telephone`, `lien`, `verifie`, `types`, `secteur`, `liens`, `prise_en_charge_rapide`. Les codes font foi ; les libellés sont recalculés à l’export. Indices internes de `D` : 0 nom, 1 établissement, 2 âges, 3 modalité, 4 objectif inutilisé, 5 caractéristiques, 6 territoire, 7 détails, 8 téléphone, 9 lien, 10 vérifié ignoré, 11 types, 12 secteur, 13 liens multiples, 14 prise en charge rapide.

| Colonne Notion | Utilisation sur le site |
| --- | --- |
| `Dispositif` | Titre de la carte et recherche par nom. |
| `Établissement` | Sectorisation et badge d’établissement ; « Hors secteur » n’a pas de badge. |
| `Âge` | Filtre et badge d’âge ; codes locaux E/A/J/D/S. |
| `Caractéristiques` | Filtre des caractéristiques ; TCA/TOC inclus, PEP/Psychotique exclusifs. |
| `Type` | Catégories de résultats et tag « Clinique privée ». La modalité `a/h` est un champ local, pas une colonne Notion directe. |
| `Secteur` | Restriction géographique, avec le territoire local du PDF ou de proximité MDA. |
| `Urgence/ Prise en charge rapide` | Interrupteur « Prise en charge rapide » : affiche les dispositifs avec `prise_en_charge_rapide: true` (`D[14]`). |
| `Lien`, `Détails`, `Vérifié` | Liens et détails des cartes ; `Vérifié` est ignoré et non affiché. |

## Filtres et recherche

- Sectorisation : commune/arrondissement ou établissement ; âge et modalité de soins sont à choix unique.
- Sectorisation : libellé « Secteur : », puis les boutons Vinatier, Saint-Cyr, Saint-Jean-de-Dieu (couleurs d’origine ; texte SJD foncé à `#a35f00` pour le contraste), puis le champ commune, sans libellé, avec le texte d’exemple « Ou ville du patient (Lyon 3e, Bron…) » (il accepte une commune, un arrondissement de Lyon ou un code postal 69001-69009, pas une adresse complète).
- Caractéristiques (« Situation ») : plusieurs choix possibles, sauf PEP et Psychotique qui se désélectionnent mutuellement. Affichées en trois groupes d’interface, définis dans `SPE_GROUP` (`app.js`) : Risque et crise (TS/IS, Agitation), Tableau clinique (PEP, Psychotique, Thymique/Anxieux, Addicto, Trauma, TND, TCA, TOC), Contexte de vie (Précarité, ASE, Etudiant, Refus scolaire anxieux, Harcèlement). Ces groupes ne sont pas une donnée Notion. Un champ « Filtrer » réduit la liste des pastilles (pas de texte d’aide par défaut ; le nombre de situations trouvées s’affiche quand on tape) ; cliquer sur une situation vide ce champ et réaffiche toutes les pastilles. Titres des groupes en foncé. Seules TS/IS, PEP, ASE et TND ont une infobulle ; TND affiche « Trouble du neurodéveloppement ».
- Liens : les URL viennent de Notion ; **tous les liens multiples sont affichés**, et le lien principal n’est ajouté que s’il n’est pas déjà présent. Un lien PDF simple est libellé « Flyer » (POP, LIVE, etc.). Les liens multiples MDA, CAdEO, CRP et ADDICTO sont conservés.
- **Prise en charge rapide** (interrupteur `#rapid-oui`) filtre les dispositifs Notion cochés ; un second clic annule le filtre. Aucune infobulle.
- La recherche par nom (juste sous le panneau des filtres, au-dessus du titre « N dispositifs », des onglets et de la liste) ignore les filtres et cherche dans le nom, l’établissement, les détails et les types. Les résultats sont regroupés par catégorie. Plus de grand titre « N dispositifs » (titre conservé pour les lecteurs d’écran, classe `sr`) : une barre sobre liste les types (Tout, Orientation, HDJ, Mobile, Crise, Hospit., Suivi, Autres) avec leur nombre, posée sur un filet ; un surligneur lilas en demi-pilule glisse derrière le type choisi (texte violet foncé, gras). Choix « V3 » du 24/12/2026. Elle défile horizontalement sur téléphone. Cliquer sur un onglet ne change pas la position de défilement : si la liste devient plus courte, de la place est gardée sous la liste (fonction `room`). Bouton « Rechercher » en bas du panneau des filtres (les filtres s’appliquent déjà en direct) : il passe en mode réduit (voir En-tête) et place les résultats sous la barre ; le focus va au titre des résultats.
- DA révisée (choix du 24/12/2026, page « DA révisée » du canevas « Alèfia-CLIP — propositions de topbar ») : la forme de pastille est réservée aux filtres qu’on peut choisir ; la couleur d’établissement est réservée aux trois secteurs (point de couleur) ; « Votre patient : » est un titre violet foncé (1,55 rem, graisse 800) ; dans la liste complète (« Tout »), chaque catégorie est un titre violet foncé (1,3 rem, graisse 800) posé sur le fond de la page, avec son nombre dans une pastille lavande (`#F3EEFD`) (choix « F5b » du 25/12/2026 ; remplace la bande lavande) ; Repères (POP, 3114, LIVE, Vigilans) en liens séparés par « · » ; flèches de dépliage sans rond ; sous la recherche, la phrase « La recherche porte sur tous les dispositifs, sans tenir compte des filtres. ». Onglets : HDJ (infobulle « Hôpital De Jour ») et EM (infobulle « Équipe mobile ») ; les infobulles d’onglets sont un élément `.tabtip` placé en JS (la barre défile et couperait une infobulle CSS) ; l’infobulle CSS générique `[data-tip]` est coupée dans `#tabs`, car elle faisait déborder la barre et la rendait défilable en hauteur ; libellés complets dans `CATS` (`app.js`). Sur téléphone (≤ 760 px) : Âge et Soins défilent sur une ligne ; le bouton « Rechercher » passe en mode réduit comme sur ordinateur.
- Chaque dispositif est une carte blanche arrondie, séparée des autres (choix « F5b » du 25/12/2026, page « Fiche dispositif » du canevas « Alèfia-CLIP — propositions de topbar »). Fermée : nom, **établissement seul** à droite (Vinatier, Saint-Cyr, Saint-Jean-de-Dieu : point de couleur + nom ; autres établissements et « Hors secteur » en texte gris), et sous le nom une ligne de repères : catégorie (en premier, en gras), âges, secteur, puis « Prise en charge rapide » avec une icône éclair s’il y a lieu ; aucun détail. Ouverte (un clic) : contour violet et ombre, nom plus grand en violet foncé, la ligne de repères disparaît ; à gauche le détail en entier puis le téléphone et tous les liens (premier lien plein, les autres en contour) ; à droite un encadré lavande avec Catégorie, Âges, Secteur et Prise en charge rapide. Le type Notion n’est plus affiché (il sert encore à calculer la catégorie et à la recherche). Sur téléphone, l’établissement passe sous le nom et l’encadré sous le détail. Les tags de modalité et de caractéristiques ne sont pas affichés.
- En-tête (choix « A3 » du 24/12/2026, page « Header v2 » du canevas « Alèfia-CLIP — propositions de topbar » ; remplace le choix « X ») : carte violette arrondie et compacte — titre dessiné en SVG à gauche (skill design-taste-frontend, `type.mjs wordmark`, Bricolage Grotesque 800, choix « H » : « Orienter » en grand, « en psychiatrie lyonnaise » dessous ; contours sans police à charger ; texte accessible via `aria-label`), à droite le bouton blanc « Carte des secteurs » précédé des trois points de couleur des secteurs et d’une icône de carte, puis « Dernière mise à jour ». Snake est une pastille-icône serpent (sans texte, contour violet, `aria-label` « Snake (jeu) ») qui déborde du coin bas droit de la carte. L’avertissement est sous la carte, sur le fond clair (icône « i », « Urgence vitale : 15 » entouré de rouge). Barre de contexte (`#ctx`, piste « H1 ») et mode réduit (choix du 25/12/2026) : « Rechercher », ou un défilement qui fait sortir la carte violette de l’écran, passe la page en mode réduit (classe `compact` sur `body`), seulement si au moins un critère est choisi dans « Votre patient » (sans critère, « Rechercher » descend seulement aux résultats et l’en-tête défile normalement) : la carte violette et le panneau « Votre patient » sont cachés, une barre violette collée en haut rappelle le petit titre, les filtres choisis (ou la recherche) et le nombre de dispositifs, avec une icône de carte ; l’avertissement et « Urgence vitale : 15 » restent affichés sous la barre. Seul le bouton « Modifier les filtres » de la barre rouvre l’en-tête et le panneau (retour en haut, focus sur Vinatier). Fonctions `flabels`, `ctxFill`, `compact` dans `app.js` ; l’ancien repli du panneau sur téléphone (`fold`) n’est plus déclenché. Sur téléphone (≤ 760 px) : titre, bouton carte et date dans la carte, la barre se réduit au résumé et à un bouton « Filtres ». Pas de bouton « Urgence vitale : 15 » séparé : la mention reste dans l’avertissement.
- Avertissement court sous l’en-tête (choix du 24/12/2026) : « Aide indicative : ne remplace pas l’avis d’un professionnel. Urgence vitale : 15. » ; le texte complet reste dans `mentions-legales.html` (section 3). Filtres titrés « Secteur : », « Âge : », « Soins : ». Pour Âge et Soins, un fond violet glisse sous le bouton choisi (fonction `segs()` dans `app.js`, appelée à chaque `render` ; sans animation si l’utilisateur réduit les animations). Autres animations des changements (24/12/2026) : rebond des pastilles choisies, nombres de la barre des types qui rebondissent quand ils changent, surlignage des onglets qui glisse, nouvelles lignes qui apparaissent en cascade (seules celles qui n’étaient pas affichées), fiche qui se déplie en fondu, résumé et message vide en fondu ; fonctions `tabPlace`, `animateRows` dans `app.js`. Tout est coupé si l’utilisateur réduit les animations. Onglets de catégorie raccourcis (champ `tab` de `CATS`, libellé complet en infobulle et dans la fiche).

## Lancer et tester

Depuis la racine du dépôt :

```bash
python3 -m http.server 8000
```

Ouvrir http://localhost:8000/. Il n’y a pas de framework ni de suite de tests automatisée. Vérifications manuelles : filtres, barre de contexte au défilement (« Modifier les filtres »), recherche, exclusivité PEP/Psychotique, filtre des situations, bouton « Rechercher » et défilement (mode réduit : panneau caché, barre réduite ; réouverture seulement par « Modifier les filtres »), onglets sans saut de défilement, infobulles des onglets HDJ et EM, interrupteur « Prise en charge rapide » et réinitialisation, onglets, fiches dépliables, liens CAdEO/MDA, avertissement et mentions légales. Contrôle visuel possible avec la skill design-taste-frontend (`look.mjs`, Chrome Flatpak via `CHROME_PATH=/var/lib/flatpak/exports/bin/com.google.Chrome`) ; supprimer le dossier `.taste-skill/` généré.

## État actuel, limites et prochaines étapes

- Version des données : 55 dispositifs et 36 lignes « Prise en charge rapide » à oui ; la version GitHub avant cette mise à jour en comptait 35. La précédente version publiée comptait 45 dispositifs.
- Limites connues : absence de synchronisation Notion automatique, recherche qui ignore les filtres, absence de tests automatisés et flyer base64 qui alourdit `dispositifs.json` (≈ 100 Ko). Deux lignes Notion ont un âge vide (ADDICTO et POP), ADDICTO n’a pas établissement/âge/type/secteur, le téléphone de SMC - PJA est incomplet dans Notion (`04 72 65 75`), et KDO/368 est absent de la base relue.
- Refonte S4 (maquettes : canevas « Alèfia-CLIP — propositions de refonte UI »), passage des données dans `dispositifs.json` nouvel en-tête « X », DA révisée puis en-tête « A3 » avec barre de contexte (canevas « Alèfia-CLIP — propositions de topbar ») commités le 24/12/2026 ; pas encore envoyés sur GitHub au moment du commit.
- Prochaines étapes : faire compléter ces champs et corriger le téléphone PJA dans Notion, vérifier KDO/368 ; faire valider les trois groupes de situations.

## Règles de travail

- Notion est la source de référence. Toute correction d’un dispositif se fait d’abord dans Notion, puis sur le site. Signaler les écarts à la personne responsable au lieu de les corriger soi-même.
- Ne jamais inventer ni déduire un dispositif, un critère d’âge, un secteur ou une modalité d’accès : demander la source.
- Ne modifier que ce qui est demandé ; proposer le reste avant d’agir.
- Conserver l’avertissement, la mention « Urgence vitale : 15 » et les mentions légales.
- Aucune donnée de patient, mot de passe, clé API ou jeton Notion dans le dépôt.
- À chaque commit GitHub, mettre à jour dans `index.html` le bloc « Dernière mise à jour » (`.last-update`) avec la date du commit GitHub associé, au format `JJ/MM/AAAA`, et vérifier sa présence à droite de la carte violette de l’en-tête, sous le bouton « Carte des secteurs ».
- En fin de séance, mettre à jour l’état actuel et les prochaines étapes dans ce fichier.
