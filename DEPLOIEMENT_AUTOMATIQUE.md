# Script de déploiement complet - Schema Services

Ce script automatise tout le processus de déploiement.

## 🚀 Utilisation

### Windows PowerShell
```powershell
.\install-git.ps1
```

### Windows CMD
```cmd
install-git.bat
```

---

## 📋 Ce que fait le script

1. **Vérifie si Git est installé**
   - Si oui : continue
   - Si non : télécharge et installe Git

2. **Initialise Git** (si pas déjà fait)
   - `git init`
   - `git add .`
   - `git commit -m "Initial commit"`

3. **Affiche les prochaines étapes**
   - Créer repository GitHub
   - Connecter le repository
   - Configurer AWS Amplify

---

## 🎯 Après exécution du script

### Étape 1 : Créer le repository GitHub

1. Aller sur : https://github.com/new
2. Nom du repository : `schema-services-website`
3. Description : `Site web Schema Services - Migration Odoo vers AWS`
4. **Ne PAS** cocher "Initialize with README"
5. Cliquer "Create repository"

### Étape 2 : Connecter le repository

Remplacez `VOTRE-USERNAME` par votre nom d'utilisateur GitHub :

```bash
git remote add origin https://github.com/VOTRE-USERNAME/schema-services-website.git
git branch -M main
git push -u origin main
```

### Étape 3 : Configurer AWS Amplify

1. **Aller sur AWS Console** : https://console.aws.amazon.com/amplify
2. **Créer une nouvelle app** :
   - "New app" → "Host web app"
   - Choisir "GitHub"
   - Autoriser l'accès
   - Sélectionner `schema-services-website`
   - Branche `main`
3. **Configurer** :
   - Amplify détectera Next.js automatiquement
   - Ajouter variables d'environnement :
     - `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-LC9WXJ0DW3`
     - `NEXT_PUBLIC_SITE_URL` = `https://www.schemaservices.fr`
4. **Déployer** :
   - "Save and deploy"
   - Attendre 5-10 minutes

### Étape 4 : Configurer le domaine

1. Dans Amplify → "Domain management"
2. "Add domain" → `schemaservices.fr`
3. Suivre les instructions DNS
4. Attendre la propagation (24-48h)

---

## ✅ Checklist

- [ ] Git installé
- [ ] Script exécuté
- [ ] Repository GitHub créé
- [ ] Code pushé
- [ ] AWS Amplify configuré
- [ ] Build réussi
- [ ] Domaine configuré
- [ ] DNS migré

---

**Exécutez le script maintenant pour commencer !**


