# Déployer RecyClean Maroc avec GitHub Pages

1. Créer un dépôt public nommé `recyclean-maroc`.
2. Envoyer tous les fichiers du projet sur la branche `main`.
3. Ouvrir le dépôt sur GitHub.
4. Aller dans **Settings → Pages**.
5. Dans **Build and deployment**, choisir **Deploy from a branch**.
6. Sélectionner la branche `main` et le dossier `/ (root)`.
7. Cliquer sur **Save**.
8. Attendre quelques minutes : GitHub affiche ensuite l'adresse publique du site.

## Commandes Git

```bash
git init
git branch -M main
git add .
git commit -m "feat: create professional RecyClean Maroc website"
git remote add origin https://github.com/TON-USERNAME/recyclean-maroc.git
git push -u origin main
```
