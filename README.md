# Alèfia — sites web

Projet statique composé de deux pages :

- `index.html` : orientation en psychiatrie lyonnaise, avec les filtres et la recherche d’origine.
- `snake.html` : jeu Snake avec des externes variés et une plante verte tous les 10 externes.

Le bouton **Snake** en haut à droite de `index.html` ouvre le jeu. Le jeu possède un lien retour vers le site principal.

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

- Les pages sont autonomes : aucun framework, aucune bibliothèque externe et aucune image à installer.
- Le PDF fourni avec la maquette n’est pas inclus dans ce projet.
- Les informations de santé restent à vérifier avant diffusion publique, comme l’indique l’avertissement du site.
