# Guide de déploiement AWS - Étapes

## 📋 Prérequis

### 1. Installer Git (si pas déjà installé)

**Windows :**
1. Télécharger Git : https://git-scm.com/download/win
2. Installer avec les options par défaut
3. Redémarrer le terminal

**Vérifier l'installation :**
```bash
git --version
```

### 2. Créer un compte GitHub/GitLab/Bitbucket

- **GitHub** : https://github.com/signup (gratuit)
- **GitLab** : https://gitlab.com/users/sign_in (gratuit)
- **Bitbucket** : https://bitbucket.org/account/signup/ (gratuit)

### 3. Avoir un compte AWS

- Créer un compte : https://aws.amazon.com/fr/
- Accès à AWS Amplify nécessaire

---

## 🚀 Étapes de déploiement

### Étape 1 : Initialiser Git

```bash
# Initialiser Git
git init

# Ajouter tous les fichiers
git add .

# Premier commit
git commit -m "Initial commit - Schema Services site"
```

### Étape 2 : Créer le repository distant

1. Aller sur GitHub/GitLab/Bitbucket
2. Créer un nouveau repository (ex: `schema-services-website`)
3. **Ne pas** initialiser avec README
4. Copier l'URL du repository

### Étape 3 : Connecter le repository local

```bash
# Ajouter le remote (remplacer URL par votre repository)
git remote add origin https://github.com/VOTRE-USERNAME/schema-services-website.git

# Push le code
git branch -M main
git push -u origin main
```

### Étape 4 : Configurer AWS Amplify

1. **Aller sur AWS Console**
   - https://console.aws.amazon.com/amplify
   - Se connecter avec votre compte AWS

2. **Créer une nouvelle app**
   - Cliquer sur "New app" → "Host web app"
   - Choisir votre provider (GitHub, GitLab, Bitbucket)
   - Autoriser l'accès à votre compte
   - Sélectionner le repository créé
   - Sélectionner la branche `main`

3. **Configuration du build**
   - Amplify détectera automatiquement Next.js
   - Vérifier les paramètres :
     ```
     Build settings:
     version: 1
     frontend:
       phases:
         preBuild:
           commands:
             - npm ci
         build:
           commands:
             - npm run build
       artifacts:
         baseDirectory: .next
         files:
           - '**/*'
       cache:
         paths:
           - node_modules/**/*
     ```

4. **Variables d'environnement**
   - Dans "Environment variables", ajouter :
     - `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-LC9WXJ0DW3`
     - `NEXT_PUBLIC_SITE_URL` = `https://www.schemaservices.fr`

5. **Déployer**
   - Cliquer sur "Save and deploy"
   - Attendre la fin du build (5-10 minutes)
   - Une URL temporaire sera générée (ex: `https://main.xxxxx.amplifyapp.com`)

### Étape 5 : Configurer le domaine personnalisé

1. **Dans AWS Amplify**
   - Aller dans "Domain management"
   - Cliquer sur "Add domain"
   - Entrer `schemaservices.fr`
   - Suivre les instructions

2. **Configurer DNS**
   - Amplify fournira les enregistrements DNS à créer
   - Les ajouter dans votre registrar DNS actuel
   - Attendre la propagation (peut prendre jusqu'à 48h)

---

## ✅ Checklist de déploiement

- [ ] Git installé et configuré
- [ ] Repository Git créé (GitHub/GitLab/Bitbucket)
- [ ] Code pushé dans le repository
- [ ] Compte AWS créé
- [ ] App Amplify créée
- [ ] Repository connecté à Amplify
- [ ] Variables d'environnement configurées
- [ ] Build réussi
- [ ] Domaine personnalisé configuré
- [ ] DNS migré
- [ ] Site accessible sur schemaservices.fr

---

## 🆘 Dépannage

### Build échoue
- Vérifier les logs dans Amplify
- Vérifier que `npm run build` fonctionne en local
- Vérifier les variables d'environnement

### DNS ne fonctionne pas
- Vérifier les enregistrements DNS (peut prendre 48h)
- Utiliser `nslookup schemaservices.fr` pour vérifier
- Vérifier que les enregistrements sont corrects

---

## 📞 Support

Si vous avez besoin d'aide, consultez :
- Documentation AWS Amplify : https://docs.aws.amazon.com/amplify/
- Guide complet : `docs/GUIDE_DEPLOIEMENT_AWS.md`


