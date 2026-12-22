# AGENTS.md — Alèfia-CLIP

## Projet et publication

Aide à l’orientation en psychiatrie lyonnaise : Vinatier, Saint-Jean-de-Dieu, Saint-Cyr et hors secteur. Site statique publié sur GitHub Pages : https://alefiaa.github.io/alefia-sites/index.html

## Structure des fichiers

- `index.html` : page principale, styles, avertissement, filtres et recherche.
- `app.js` : données des dispositifs et logique des filtres, cartes et liens.
- `snake.html` : jeu Snake indépendant.
- `mentions-legales.html` : mentions légales et avertissement santé.
- `favicon.svg`, `.nojekyll`, `README.md` : icône, configuration GitHub Pages et documentation générale.
- Le flyer MDA est intégré dans `app.js` sous forme de PDF en base64 ; il n’y a pas de PDF séparé dans le dépôt.

## Source Notion et transfert des données

- Base : **« Offre de soins en psychiatrie - Lyon »**, item 62 des dispositifs psy de Lyon ; ce nom figure dans `README.md`.
- URL de la base : https://app.notion.com/p/43bd637cb8ab8194877cfc614adebab8?pvs=204
- Le code ne contient aucun appel à l’API Notion ni script d’export. Les données sont une **copie statique dans `app.js`**, tableau `D`. Le dépôt ne précise pas si cette copie a été faite manuellement ou à partir d’un export adapté ; ne pas supposer de synchronisation automatique.
- `D` contient 45 dispositifs. Indices : 0 nom, 1 établissement, 2 âges, 3 modalité, 4 objectif inutilisé, 5 caractéristiques, 6 territoire, 7 détails, 8 téléphone, 9 lien, 10 vérifié ignoré, 11 types, 12 secteur, 13 liens multiples, 14 prise en charge rapide.

| Colonne Notion | Utilisation sur le site |
| --- | --- |
| `Dispositif` | Titre de la carte et recherche par nom. |
| `Établissement` | Sectorisation et badge d’établissement ; « Hors secteur » n’a pas de badge. |
| `Âge` | Filtre et badge d’âge ; codes locaux E/A/J/D/S. |
| `Caractéristiques` | Filtre des caractéristiques ; TCA/TOC exclus, PEP/Psychotique exclusifs. |
| `Type` | Catégories de résultats et tag « Clinique privée ». La modalité `a/h` est un champ local, pas une colonne Notion directe. |
| `Secteur` | Restriction géographique, avec le territoire local du PDF ou de proximité MDA. |
| `Urgence/ Prise en charge rapide` | Bouton **Oui** : affiche les lignes marquées `1` dans `D[14]`. |
| `Lien`, `Détails`, `Vérifié` | Liens et détails des cartes ; `Vérifié` est ignoré et non affiché. |

## Filtres et recherche

- Sectorisation : commune/arrondissement ou établissement ; âge et modalité de soins sont à choix unique.
- Caractéristiques : plusieurs choix possibles, sauf PEP et Psychotique qui se désélectionnent mutuellement.
- **Prise en charge rapide : Oui** filtre les dispositifs Notion cochés ; un second clic annule le filtre.
- La recherche par nom ignore les filtres et cherche dans le nom, l’établissement, les détails et les types. Les résultats sont regroupés par catégorie.
- Les cartes conservent l’établissement et l’âge, le tag « Clinique privée » et les liens ; les tags de modalité et de caractéristiques ne sont pas affichés.

## Lancer et tester

Depuis la racine du dépôt :

```bash
python3 -m http.server 8000
```

Ouvrir http://localhost:8000/. Il n’y a pas de framework ni de suite de tests automatisée. Vérifications manuelles : filtres, recherche, exclusivité PEP/Psychotique, bouton Oui et réinitialisation, liens CAdEO/MDA, avertissement et mentions légales.

## État actuel, limites et prochaines étapes

- Version publiée sur `main` ; 45 dispositifs et 31 lignes « Prise en charge rapide » à oui lors de la dernière synchronisation.
- Limites connues : absence de synchronisation Notion automatique, recherche qui ignore les filtres, absence de tests automatisés et flyer base64 qui alourdit `app.js`.
- Prochaines étapes : vérifier les évolutions du schéma Notion avant toute resynchronisation de `D`, tester les filtres et mettre à jour cet état en fin de séance.

## Règles de travail

- Notion est la source de référence. Toute correction d’un dispositif se fait d’abord dans Notion, puis sur le site. Signaler les écarts à la personne responsable au lieu de les corriger soi-même.
- Ne jamais inventer ni déduire un dispositif, un critère d’âge, un secteur ou une modalité d’accès : demander la source.
- Ne modifier que ce qui est demandé ; proposer le reste avant d’agir.
- Conserver l’avertissement, la mention « Urgence vitale : 15 » et les mentions légales.
- Aucune donnée de patient, mot de passe, clé API ou jeton Notion dans le dépôt.
- En fin de séance, mettre à jour l’état actuel et les prochaines étapes dans ce fichier.
