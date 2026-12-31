# Alèfia-CLIP — orientation en psychiatrie lyonnaise

Site gratuit qui aide les internes et les psychiatres à orienter un patient, notamment depuis les urgences : https://alefiaa.github.io/alefia-sites/index.html

C’est un outil de la [CLIP](https://www.asso-clip.fr/), Corporation Lyonnaise des Internes en Psychiatrie.

> **Outil pour les professionnels.** Aide indicative : ne remplace pas le jugement clinique. Les informations peuvent être incomplètes ou dépassées : vérifiez les modalités d’accès auprès du service. **Urgence vitale : 15.**

## Ce que fait le site

- Filtre les dispositifs selon le secteur ou la ville du patient, son âge, le type de soins et sa situation.
- Couvre le Vinatier, Saint-Cyr, Saint-Jean-de-Dieu et le hors secteur : 72 dispositifs, 74 CMP et 14 Maisons des adolescents (au 31/12/2026).
- Indique le CMP qui correspond à la ville du patient quand son territoire est connu, et la Maison des adolescents la plus proche.
- Donne pour chaque dispositif, quand ils sont connus, le mode d’adressage, les contacts, les liens et les plaquettes en PDF.

Les filtres fonctionnent dans le navigateur : aucun critère saisi n’est envoyé à l’éditeur. Le site n’utilise ni cookie publicitaire ni mesure d’audience.

## Signaler une erreur

Utiliser « Signaler une erreur » en bas du site. Ne jamais envoyer de données de patient.

## Fichiers

Site statique, sans framework ni bibliothèque externe.

- `index.html` : page principale, avec les filtres et la recherche.
- `app.js` : logique du site (filtres, sectorisation, recherche, affichage).
- `database/dispositifs.json`, `database/cmp.json`, `database/mda.json` : dispositifs, CMP et Maisons des adolescents, copiés à la main depuis les bases Notion du projet (base principale : « Offre de soins en psychiatrie - Lyon »). Pas de synchronisation automatique.
- `database/communes-france.json` : communes hors du Rhône (source : geo.api.gouv.fr).
- `pdf/` : copies des plaquettes et formulaires, affichées dans la page.
- `mentions-legales.html` : mentions légales et avertissement santé.
- `gaming/` : Espace gaming (`espace-gaming.html`, `espace/`) et jeux (`snake.html`, `onlydown.html`, `runner.html`).
- `fonts/` : police Public Sans (licence OFL).
- `pics/` : logo de la CLIP et icônes du site.
- `AGENTS.md` : notes de travail détaillées.

## Jeux

Le joystick de l’en-tête ouvre l’Espace gaming, qui mène aux jeux.

## Lancer le site localement

Depuis ce dossier :

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000/ dans un navigateur.

## Publier avec GitHub Pages

1. Pousser le contenu de ce dossier sur la branche `main` du dépôt GitHub.
2. Dans GitHub, ouvrir **Settings → Pages**.
3. Choisir **Deploy from a branch**, la branche `main` et le dossier `/ (root)`.
4. Enregistrer. GitHub fournit alors une adresse de type `https://<compte>.github.io/<depot>/`.

Pour un nom de domaine personnel, ajouter le domaine dans les réglages GitHub Pages et configurer les DNS chez le registrar du domaine. Le fichier `CNAME` pourra être ajouté lorsque le nom de domaine sera choisi.

## Notes

- Le site charge ses données depuis des fichiers JSON : il faut l’ouvrir depuis un serveur (GitHub Pages ou `python3 -m http.server`), pas directement en `file://`.
- Les documents des établissements restent la propriété de leurs titulaires. Droits et demandes de retrait : voir les [mentions légales](https://alefiaa.github.io/alefia-sites/mentions-legales.html).
