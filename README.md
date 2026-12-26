# Alèfia — sites web

Projet statique, sans framework :

- `index.html` : orientation en psychiatrie lyonnaise, avec les filtres et la recherche.
- `app.js` : logique du site (filtres, recherche, affichage).
- `dispositifs.json` : données importées de la base Notion « Offre de soins en psychiatrie - Lyon ».
- `mentions-legales.html` : mentions légales et avertissement santé.
- `favicon.svg`, `fonts/` : favicon et police Public Sans (licence OFL).
- `snake.html` : jeu Snake avec des externes variés et une plante verte tous les 10 externes.
- `onlydown.html` : jeu Only Down. Le Pr Alèfia prend en soin un patient très décompensé et descend de plateforme en plateforme en pratiquant la désescalade pour éviter la contention.

Le bouton « Jeux » de l’en-tête de `index.html` ouvre Snake et Only Down. Snake possède un lien retour vers le site principal.

### Only Down

- Commandes : ← → ou Q / D au clavier, Espace pour la pause ; sur téléphone, garder le doigt sur la moitié gauche ou droite de l’écran.
- Chaque obstacle touché fait monter la tension ; au troisième, c’est la contention et la partie s’arrête. Les bulles d’écoute font baisser la tension.
- La difficulté monte progressivement : les obstacles arrivent un par un, annoncés à l’approche (Angoisse vers 100 m, Hallucinations 300 m, Loxapac 550 m, Bris de verre 800 m, « Les blanches » 1 100 m). Les réglages sont regroupés en haut du script (`UNLOCK`, `DENSITY`, `FRAGILE`, `NARROW`, `CALM`).
- Le record est gardé dans le navigateur (`localStorage`).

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

- Aucun framework ou bibliothèque externe n’est nécessaire ; `app.js` est inclus dans le projet.
- Le site charge `dispositifs.json` : il faut l’ouvrir depuis un serveur (GitHub Pages ou `python3 -m http.server`), pas directement en `file://`.
- Le PDF fourni avec la maquette n’est pas inclus dans ce projet.
- Les informations de santé restent à vérifier avant diffusion publique, comme l’indique l’avertissement du site.
