# AGENTS.md — Alèfia-CLIP

## Contexte
- Site statique qui aide les internes et psychiatres à orienter un patient à Lyon, notamment depuis les urgences.
- En ligne : https://alefiaa.github.io/alefia-sites/index.html (GitHub Pages, branche `main`).
- Sans framework, sans synchronisation Notion, sans tests automatisés.

## Fichiers
- `index.html` : page principale et styles. `app.js` : filtres, recherche, affichage.
- `database/` : données. `dispositifs.json`, `cmp.json`, `mda.json`, `cjc.json` : copies des bases Notion « Offre de soins en psychiatrie - Lyon », « CMP JSON », « MDA JSON » et « CJC JSON ».
- `database/communes-france.json` : communes hors du Rhône (geo.api.gouv.fr).
- `pdf/` : copies des PDF des fiches.
- `pics/` : logo et icônes (`favicon.svg`, `apple-touch-icon.png`). `logo-clip.svg` : logo de la CLIP redessiné (en-tête, et barre réduite sur ordinateur). Le « i » et le « p » forment un ψ : à garder.
- `mentions-legales.html` : mentions légales et avertissement santé.
- `googleba0436da09792f66.html` : validation Google Search Console. Ne pas supprimer ni modifier.
- `gaming/` : `espace-gaming.html`, `espace/`, `snake.html`, `onlydown.html`, `runner.html` (« Craving rex ») : jeux. L'accueil prend l'adresse du hub quand il s'ouvre : dans `entree.js`, garder les adresses complètes (`IMG`, `HUB`, icône de l'onglet).
- Garder à la racine : `index.html`, `mentions-legales.html`, le fichier Google et `.nojekyll`.

## Commandes
- Lancer : `python3 -m http.server 8000`, puis http://localhost:8000/ (ne marche pas en `file://`).
- Tester : Chrome est en Flatpak (pas de commande `google-chrome`). `flatpak run com.google.Chrome --headless=new --remote-debugging-port=9333 --user-data-dir=/tmp/clip-test-prof about:blank`, puis le piloter avec un script Node (`WebSocket` intégré, protocole DevTools), sans rien installer. Script et captures hors du dépôt.

## Données
- Sens unique : sites des dispositifs → Notion → JSON. Jamais du JSON vers Notion.
- Élément supprimé dans Notion : proposer de le supprimer aussi du JSON.
- À chaque copie, ouvrir chaque page Notion et reprendre tous ses liens.
- Nom d'un bouton : le texte écrit avant le lien dans Notion, sinon « Page du service ».
- Détails d'une fiche : 1 à 3 phrases courtes, sans numéro, mail, adresse ni âge (chacun a son champ).
- Tout PDF d'une fiche : copié dans `pdf/` et ajouté à `PDF_COPY` et `PDF_DATE` (`app.js`). Téléchargement refusé : demander à l'utilisateur de l'enregistrer.
- Champs Notion : « Âge (précision) » → `ages.precision`, « Phone » → `telephone`, « mail » → `mail`, « Adressage » → `adressage`. Plusieurs numéros ou mails : « Libellé : numéro / Libellé : numéro ».
- PDF recopié : changer sa date (`PDF_DATE` ou `PDF_SRC` dans `app.js` ; `data-d` dans `index.html` pour la carte des secteurs).

## Écarts voulus avec Notion (à garder à chaque copie)
- MDA : une seule fiche « MDA - Maison Des Adolescents », absente de la base générale ; ses 14 MDA viennent de « MDA JSON ».
- CJC : une seule fiche, qui montre la CJC la plus proche ; ses 41 CJC viennent de « CJC JSON » (`isCjc`, `nearOf`, `app.js`). Dans `cjc.json`, `note` ne sert qu'à la consigne d'Édouard Herriot (2e ligne) et au doute sur la CJC du Pélican à Belley, sous le nom. Secteur choisi sans ville : CJC proches calculées (`cjcSect`, `app.js`), rien pour « Hors secteur ». Boutons « Annuaire Drogues Info Service » et « Annuaire Addictions France » en bas de la fiche. Un seul lien par CJC, jamais une page généraliste : « Page du service » (site officiel qui cite cette CJC), sinon « Fiche Drogues Info Service », sinon « Fiche Addictions France ». Horaires de la CJC : ceux de la page officielle priment. CJC de l'hôpital Édouard Herriot : `recours` (champ du site, absent de Notion), 2e ligne, jamais proposée en premier. Adressage : « Appel du patient » et « Sur rendez-vous » réunis en « Appel du patient pour prendre rendez-vous ».
- Fiches CMP, MDA et CJC, règles communes (choix du 01/01/2027) :
  - Jamais d'adresse affichée ; la garder dans les JSON (recherche, CMP de la ville).
  - Horaires incertains : laissés vides dans les JSON même s'ils sont dans Notion, sans écrire « à confirmer ». Concerne les CJC Lyon 2e, Tarare, Herriot, Pont-de-Veyle, Oyonnax, Beaurepaire, Pont-de-Beauvoisin, Belley (Pélican) et les 4 Sitoni ; les MDA Belleville et Villefranche (vendredi seulement) ; le CMP d'Yvours.
  - Adressage commun à au moins 80 % des lieux : écrit une fois en haut, puis seulement s'il diffère (`mdaSame`, `app.js`).
  - Même carte et même ligne pour les trois (`placeCard`, `placeRows`, `app.js`) : nom, distance en gris, horaires, communes (CMP), numéro et liens. Dans la liste, l'adressage est écrit sans son libellé.
  - Pas de cadre violet Catégorie/Âges/Secteur dans ces trois fiches ; il reste dans toutes les autres.
  - Icône du téléphone à droite du numéro, comme les liens : à gauche, elle décale le texte. Ailleurs sur le site, elle reste à gauche, en colonne avec celle des mails.
  - Lieu proposé d'abord, numéro juste sous le nom sur téléphone, un jour par ligne (`hours`), puis texte ou remarques (`cmpInfo`), puis liste : entière sur ordinateur ; sur téléphone, 5 lieux et « Voir toutes les… » (`cmpMore`).
  - Un seul numéro affiché par lieu, le premier (Gleizé : celui des ados si l'âge « Ado » est choisi) ; les JSON gardent les deux (`cmpTel`).
- MDA : ni âge ni « âge à confirmer » sous chaque MDA.
- MDA : horaires raccourcis quand ils répètent l'adressage.
- MDA du Rhône : garder notre flyer, libellé « Flyer non officiel (généré par IA) ».
- MDA L'Arbresle : flyer ajouté sur le site avant Notion ; vérifier qu'il est dans Notion.
- CAdEO : lien principal = `pdf/cadeo-numeros.pdf` (Notion : livret entier).
- POP : sans « professionnels via SISRA » dans le détail.
- 3018 : `https://` ajouté au lien. « Étudiant » avec accent.
- `modalite` : champ du site, absent de Notion. Types « Intra-hospitalier » + « Hôpital de jour » (IEAJA) : rangé dans Hôpital de jour si « Ambulatoire » est coché, sinon dans Hospitalisation (`isMixed`, `app.js`).
- `ligne: 2` sur un lien (AddiPsy, Bipol-AIR) : champ du site, commence une deuxième ligne de boutons.
- PDF : le JSON garde l'adresse d'origine, `PDF_COPY` affiche la copie.
- AAME : aucun Type dans Notion, donc catégorie « Autres ».

## Points à savoir
- Sectorisation adulte seulement ; la pédopsychiatrie peut différer.
- Communes (`COM_SECT`, `app.js`) : annuaire des structures du Vinatier (listes Vinatier et Saint-Jean-de-Dieu) ; les autres communes du Rhône relèvent de Saint-Cyr, dont la liste s'arrête à « Ronno » et a été complétée par différence avec la liste officielle (geo.api.gouv.fr).
- Secteurs vérifiés le 31/12/2026 avec la carte des secteurs adultes (anciens cantons) et celle de l'ANAP, ne pas changer : Marcy-l'Étoile, La Mulatière, Brullioles, Brussieu et Brignais à Saint-Jean-de-Dieu ; La Tour-de-Salvagny et Vindry-sur-Turdine à Saint-Cyr. L'ARS met Brullioles et Brussieu à Saint-Cyr : la carte prime.
- Colombier-Saugnieu et Caluire-et-Cuire : Vinatier. Vienne (38) : hors secteur. Déjà vérifié, ne pas changer.
- « SJDD G27 » (CAPC, Centre PEP Vénissieux) : si une ville est saisie, affiché seulement pour les communes du pôle G27 (`G27`, `app.js`).
- Fiche sans âge dans Notion (Interface SDF, BREF) : affichée quel que soit l'âge choisi, « non renseigné » dans la fiche. Ne pas déduire l'âge.
- Tag « Bipolarité » : mis sur toute fiche « Thymique/Anxieux » (choix du 31/12/2026), même la fiche MDA, sauf Mon soutien psy (exclut les troubles sévères) et PSYPRO (retiré par l'utilisateur). Bipol-AIR a « Bipolarité » et « TNF », sans « Thymique/Anxieux » : en tête des hôpitaux de jour avec le filtre « Bipolarité ».
- CJC : jusqu'à 70 km de Lyon, plus Oyonnax (même zone que les MDA). Écartées exprès : prison (Corbas, Meyzieu), hôpital de L'Arbresle et ses équipes de liaison, Feurs (activité CJC non confirmée), Lyon Ouest (Lyon 9e, retirée par l'utilisateur).
- Filtre « Travail » : PSYPRO en tête des hôpitaux de jour, même si d'autres situations sont cochées, mais après Bipol-AIR si « Bipolarité » l'est aussi (`spec`, `app.js`).
- Territoire non publié pour les 24 CMP de Saint-Cyr et 14 de Saint-Jean-de-Dieu : garder « à confirmer par téléphone ».
- 3114 et VigilanS : jamais dans la liste, seulement dans « Conduite à tenir » et les repères.
- VigilanS : caché pour Enfant et Ado (patients majeurs seulement).
- Recherche : mot par mot, dans n'importe quel ordre (`qWords`, `hayFull`, `app.js`) ; sigles et synonymes dans `ETAB_ALIAS`, `AGE_ALIAS`, `SPE_SYN`.
- Choix voulus, pas des bugs : la recherche ignore les filtres ; PEP et Psychotique s'excluent ; Secteur vert ne sort pas pour TCA ; Secteur bleu ne sort que pour TCA ; 3114 et VigilanS apparaissent à deux endroits.

## Conventions
- Design : thème clair, violet `#6D28D9`, police Public Sans, pas de mascotte sur la page principale.
- Couleurs d'établissement réservées aux trois secteurs ; forme de pastille réservée aux filtres.
- Animations coupées si l'utilisateur les réduit dans son système.
- Fichier JS, CSS ou JSON appelé avec `?v=` : changer le numéro à chaque modification.
- Favicon modifié : refaire `apple-touch-icon.png` et l'icône « Carte des secteurs » (même dessin), et augmenter son `?v=`.

## Animations de l'Espace gaming : ce qui fait ramer (tous les PC)
- Grandes animations (bulle, zoom, passage d'une page à l'autre) : n'animer que `transform` et `opacity`, jamais `clip-path`, filtre, ombre ou taille.
- Pas de contour CSS en pointillés sur les gouttelettes : utiliser l'image dessinée d'avance (`--gouttes`).
- Cadre d'un jeu en attente : opacité .01, pas 0. Film irisé calculé par morceaux de 6 ms, pas d'un coup.
- Craving rex : pas d'`overflow:hidden` arrondi autour du canevas (Firefox sans carte graphique : 21 au lieu de 48 images/s) ; les coins sont découpés dans le dessin (`COINS`).
- Après un changement de taille du canevas du hub : redessiner aussitôt, sinon éclair noir.
- Garder le mode PC lent (`lent`, `juge`, `espace-gaming.html`) : image fixe et ouverture sans zoom. Un écran bridé à 30 images/s ne doit pas le déclencher.

## Limites
- **Autorisé sans demander** : lire, modifier ce qui est demandé, tester.
- **Commit** : seulement quand l'utilisateur le dit. Un accord vaut pour le travail en cours, pas pour les suivants.
- **Demander avant** :
  - mettre à jour le JSON depuis Notion, ou Notion depuis les sites des dispositifs ;
  - tout changement visuel (montrer d'abord des maquettes) et tout ajout non demandé ;
  - commiter `gaming/runner.html` ou `gaming/espace/runner.webp` : accord explicite pour ce jeu.
- **Interdit** :
  - envoyer sur GitHub (`git push`) : l'utilisateur le fait toujours lui-même ;
  - `git add -A` ou `git add .` ;
  - inventer ou déduire un dispositif, un âge, un secteur, un adressage ou un numéro ;
  - afficher les numéros des services d'urgences dans les fiches ;
  - citer Notion sur le site, ou mettre les liens Notion et maquettes dans le dépôt ;
  - écrire l'adresse e-mail de signalement en clair dans la page (elle est assemblée en JS) ;
  - retirer l'avertissement, « Urgence vitale : 15 » ou les mentions légales, ou la licence `fonts/OFL.txt` ;
  - mettre dans le dépôt une donnée de patient, un mot de passe ou une clé.

## Définition de « terminé »
- Testé dans Chrome en tailles ordinateur et téléphone, sans erreur dans la console ; fonctions touchées réellement essayées.
- « Dernière mise à jour » d'`index.html` à la date du commit ; celle de `mentions-legales.html` si cette page change.
- Ce fichier à jour si une règle, un écart ou la liste « À faire » a changé.
- Dire à l'utilisateur ce qui est modifié mais pas commité, et attendre son accord pour commiter. Après un commit : dire ce qui reste à envoyer.

## À faire
- **À rappeler à chaque séance et avant chaque commit** : `mentions-legales.html`, remplacer « XXX » (président de la CLIP, avec son accord) et ajouter le téléphone de la CLIP.
- Notion : compléter les adressages « Non renseigné », les numéros manquants et les fiches non « Vérifié » ; retirer « professionnels via SISRA » de POP.
- Âge exact à trouver : UHBA, ASAP, MAP, RéCrEA, RESILUDE. Sources anciennes à confirmer : PEP'S (2021), RéCrEA (2023), lits d'Ulysse (2019).
- SAS MOBILE ELIP'S : « Adressage médical obligatoire » alors que le livret du Vinatier dit « professionnels, proches ». CAPC : tag « Précarité » absent de sa plaquette. PEP'S ambulatoire : mails commençant par « _ », à vérifier.
- mda-villefranche.fr ne répondait pas le 31/12/2026 : à revérifier.
- CMP : communes de Saint-Cyr et de 14 CMP de Saint-Jean-de-Dieu ; public d'Anse, de Tarare (rue Etienne Dolet) et du CMP Sourds.
- MDA à confirmer : âge d'Annonay ; adressage d'Annonay et de Mâcon ; adresse de Beaurepaire ; adresse, heures et adressage de Belleville ; âge, vendredi et accès sans rendez-vous de Villefranche.
- CJC à confirmer par téléphone : adresse d'Oyonnax, de Chazelles, de La Ricamarie et du Chambon-Feugerolles ; horaires de Lyon 2e, Tarare, Montbrison et Pont-de-Beauvoisin ; créneaux CJC de l'hôpital Herriot, de Pont-de-Veyle, de Beaurepaire et des centres Sitoni ; CJC du Pélican à Belley.
- Interface SDF : numéro direct, âge et adressage (seul le standard de Saint-Jean-de-Dieu est publié). BREF : âge, adressage et secteur. IRIS : tag « Aidant » à valider. Tag « Bipolarité » à relire sur Fil Santé Jeunes.
- AddiPsy : accueil des troubles de la personnalité sans addiction.
- Faire valider les trois groupes de situations et les synonymes de recherche (`SPE_SYN`).
