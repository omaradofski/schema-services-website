# Guide - Sélection du repository dans AWS Amplify

## ✅ État actuel

- ✅ GitHub connecté à AWS Amplify
- ✅ Application AWS Amplify installée sur votre compte GitHub (`omaradofski`)
- ✅ Permissions accordées

---

## 🎯 Actions à faire maintenant dans AWS Amplify

### Étape 1 : Vérifier que le repository existe

**Si le repository `schema-services-website` n'existe pas encore sur GitHub :**

1. Aller sur : https://github.com/new
2. Repository name : `schema-services-website`
3. Description : `Site web Schema Services - Migration Odoo vers AWS`
4. **NE PAS** cocher "Add a README file"
5. Cliquer "Create repository"

### Étape 2 : Push le code sur GitHub (si pas encore fait)

Dans votre terminal, exécutez :

```powershell
cd "C:\CANECO-SITE WEB"
$env:Path += ";C:\Program Files\Git\cmd"

# Vérifier si le remote existe
git remote -v

# Si le remote n'existe pas, l'ajouter
git remote add origin https://github.com/omaradofski/schema-services-website.git

# Push le code
git branch -M main
git push -u origin main
```

**Ou utilisez le script automatique :**
```powershell
.\scripts\setup-github.ps1
```

### Étape 3 : Dans AWS Amplify - Sélectionner le repository

1. **Dans la page AWS Amplify "Add repository and branch"** :
   - Vous devriez voir une liste de vos repositories GitHub
   - **Sélectionner** : `omaradofski/schema-services-website`
   - **Sélectionner la branche** : `main` (ou `master` si vous avez utilisé cette branche)
   - **Cliquer "Next"**

### Étape 4 : Configurer le build

1. Amplify détectera automatiquement Next.js
2. **Vérifier les paramètres** :
   - App name : `schema-services-website`
   - Environment name : `main`
3. **Cliquer "Next"**

### Étape 5 : Variables d'environnement

1. Dans "Environment variables", **cliquer "Add environment variable"**
2. **Première variable** :
   - **Key** : `NEXT_PUBLIC_GA_MEASUREMENT_ID`
   - **Value** : `G-LC9WXJ0DW3`
3. **Cliquer "Add environment variable"** encore une fois
4. **Deuxième variable** :
   - **Key** : `NEXT_PUBLIC_SITE_URL`
   - **Value** : `https://www.schemaservices.fr`
5. **Cliquer "Save and deploy"**

### Étape 6 : Attendre le déploiement

- Le build commencera automatiquement
- Durée : **5-10 minutes**
- Suivre la progression dans les logs
- Une URL temporaire sera générée (ex: `https://main.xxxxx.amplifyapp.com`)

---

## 📋 Checklist

- [x] GitHub connecté à AWS Amplify
- [ ] Repository GitHub créé (`schema-services-website`)
- [ ] Code pushé sur GitHub
- [ ] Repository sélectionné dans AWS Amplify
- [ ] Branche sélectionnée
- [ ] Variables d'environnement configurées
- [ ] Déploiement lancé
- [ ] Build réussi
- [ ] Site accessible

---

## 🔗 URLs utiles

- **Créer repository GitHub** : https://github.com/new
- **AWS Amplify** : https://console.aws.amazon.com/amplify
- **Vos repositories GitHub** : https://github.com/omaradofski?tab=repositories

---

**Continuez dans AWS Amplify pour sélectionner le repository et configurer le déploiement !**

