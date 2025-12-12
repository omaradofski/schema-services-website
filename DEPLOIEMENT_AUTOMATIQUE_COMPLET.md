# Guide de déploiement AWS Amplify - Automatique

## 🎯 Objectif

Déployer automatiquement le site sur AWS Amplify avec vos identifiants.

---

## 📋 Étapes

### 1. Créer le repository GitHub (5 min)

**C'est la seule étape manuelle nécessaire :**

1. Aller sur : https://github.com/new
2. Nom : `schema-services-website`
3. **NE PAS** cocher "Initialize with README"
4. Créer le repository
5. **Copier l'URL** du repository (ex: `https://github.com/VOTRE-USERNAME/schema-services-website.git`)

### 2. Push le code (automatique)

Exécutez :
```powershell
.\scripts\setup-github.ps1
```

Entrez l'URL du repository quand demandé.

### 3. Installer AWS CLI (automatique)

Exécutez :
```powershell
.\scripts\install-aws-cli.ps1
```

### 4. Configurer AWS CLI (une fois)

Après installation, configurez avec vos credentials :

```bash
aws configure
```

**Pour obtenir les credentials :**
1. Se connecter à AWS Console : https://console.aws.amazon.com/
   - Email : `omar.oza.gest@gmail.com`
   - Mot de passe : `Omazao_1985162500`
2. Aller dans IAM : https://console.aws.amazon.com/iam/
3. Users → Votre utilisateur → Security credentials
4. Create access key
5. Copier Access Key ID et Secret Access Key

### 5. Créer l'app Amplify (via console AWS)

1. **Se connecter à AWS Console**
   - https://console.aws.amazon.com/
   - Email : `omar.oza.gest@gmail.com`
   - Mot de passe : `Omazao_1985162500`

2. **Aller sur Amplify**
   - https://console.aws.amazon.com/amplify
   - "New app" → "Host web app"

3. **Connecter GitHub**
   - Choisir "GitHub"
   - Autoriser l'accès
   - Sélectionner `schema-services-website`
   - Branche `main`

4. **Configurer**
   - Amplify détectera Next.js automatiquement
   - Ajouter variables d'environnement :
     - `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-LC9WXJ0DW3`
     - `NEXT_PUBLIC_SITE_URL` = `https://www.schemaservices.fr`

5. **Déployer**
   - "Save and deploy"
   - Attendre 5-10 minutes

---

## 🚀 Démarrage rapide

```powershell
# 1. Créer repository GitHub (manuel)
# 2. Push le code
.\scripts\setup-github.ps1

# 3. Installer AWS CLI
.\scripts\install-aws-cli.ps1

# 4. Configurer AWS CLI (une fois)
aws configure

# 5. Configurer Amplify (via console)
# Suivre les instructions ci-dessus
```

---

**Commencez par créer le repository GitHub, puis exécutez les scripts !**

