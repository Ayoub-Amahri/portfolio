# Ayoub Amahri — Portfolio

## Démarrage

1. Extraire le ZIP et ouvrir le dossier `portfolio` (celui contenant `package.json`) dans VS Code.
2. Exécuter `npm install` puis `npm run dev`.
3. Ouvrir le lien local affiché. Utiliser une version de Node.js compatible avec Vite.

## Personnalisation

- `src/portfolioData.js` : compétences, liens et projets.
- `src/assets/cv.pdf` : CV téléchargeable.
- `src/assets/projects/` : captures des projets.
- Le CV contient des coordonnées personnelles : vérifier qu’elles peuvent être publiées.

## Déploiement

Exécuter `npm run build` pour générer `dist/`. Pour Netlify, connecter un dépôt GitHub contenant ce dossier et sélectionner la branche à publier. `netlify.toml` configure la commande de build et le dossier de publication. Les modifications poussées vers la branche connectée pourront déclencher un nouveau déploiement automatique.

## Version cinématique

La photo originale détourée est conservée. Un filtre SVG simule un aspect métallique et GSAP anime le fondu vers le portrait naturel sur ordinateur. Sur mobile et en mode mouvement réduit, le portrait naturel reste visible. Ce filtre n’est pas un modèle 3D.

`node_modules`, `.git` et `dist` ne sont pas inclus.
