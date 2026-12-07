# Cerro de Alportel — site de présentation

Site de présentation des 4 villas de Cerro de Alportel (São Brás de Alportel, Algarve) :
photos de la villa D, situation, et bientôt la visite 3D des villas.

## Travailler dessus

```bash
npm install
npm run dev      # aperçu local sur http://localhost:5173
npm run build    # version finale dans dist/
```

Chaque `git push` sur `main` met le site en ligne automatiquement (GitHub Actions → GitHub Pages).

## Visite 3D

La visite (`src/visite.js` + `src/moteur.js`, three.js) lit `public/modele/villa_D.glb` (et `villa_D_leger.glb` pour téléphone si présent) et `public/modele/points_de_vue.json`. Les objets dont le nom commence par `SOL` sont les surfaces où l'on marche. Tant que ces fichiers manquent, la section affiche « En préparation » ; en local, `?demo` à la fin de l'adresse montre une maison d'essai.

Pour mettre à jour le modèle après un export Blender : `npm run modele`, puis commit et push.

## Organisation

- `index.html` : la page
- `src/style.css`, `src/main.js` : mise en forme et galerie
- `public/photos/` : photos en JPEG (2400 px et miniatures 900 px), tirées de « Villa D - photos finales »

Images générées avec assistance IA à partir du projet de l'architecte, non contractuelles.
