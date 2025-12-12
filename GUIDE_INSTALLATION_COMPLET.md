# Guide d'installation Git et déploiement - Schema Services

## Étape 1 : Installer Git (5 minutes)

### Option A : Installation manuelle (Recommandé)

1. **Télécharger Git** : https://git-scm.com/download/win
2. **Lancer l'installateur** téléchargé
3. **Options d'installation** :
   - Cliquer "Next" sur toutes les étapes
   - **Important** : Cocher "Add Git to PATH" si proposé
   - Garder les options par défaut
4. **Redémarrer le terminal** (fermer et rouvrir PowerShell/CMD)
5. **Vérifier** : `git --version` (doit afficher une version)

### Option B : Via winget (si disponible)

```powershell
winget install Git.Git
```

Puis redémarrer le terminal.

---

## Étape 2 : Initialiser Git (automatique)

**Après installation de Git**, exécutez :

```powershell
.\install-git.ps1
```

Ou manuellement :

```bash
git init
git add .
git commit -m "Initial commit - Schema Services website"
```

---

## Étape 3 : Créer le repository GitHub (5 minutes)

1. **Aller sur** : https://github.com/new
2. **Remplir** :
   - Repository name : `schema-services-website`
   - Description : `Site web Schema Services - Migration Odoo vers AWS`
   - Public ou Private (votre choix)
   - **NE PAS** cocher "Add a README file"
   - **NE PAS** cocher "Add .gitignore"
   - **NE PAS** cocher "Choose a license"
3. **Cliquer** "Create repository"

---

## Étape 4 : Connecter et push le code (2 minutes)

**Remplacez `VOTRE-USERNAME` par votre nom d'utilisateur GitHub** :

```bash
git remote add origin https://github.com/VOTRE-USERNAME/schema-services-website.git
git branch -M main
git push -u origin main
```

Vous devrez vous authentifier (token GitHub ou credentials).

---

## Étape 5 : Configurer AWS Amplify (15 minutes)

### 5.1 Créer l'app Amplify

1. **Aller sur** : https://console.aws.amazon.com/amplify
2. **Se connecter** avec votre compte AWS
3. **Cliquer** "New app" → "Host web app"
4. **Choisir** "GitHub" (ou GitLab/Bitbucket)
5. **Autoriser** l'accès à votre compte GitHub
6. **Sélectionner** :
   - Repository : `schema-services-website`
   - Branch : `main`
7. **Cliquer** "Next"

### 5.2 Configurer le build

Amplify détectera automatiquement Next.js. Vérifier que les paramètres sont :

```yaml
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

### 5.3 Variables d'environnement

Dans "Environment variables", ajouter :

| Key | Value |
|-----|-------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | `G-LC9WXJ0DW3` |
| `NEXT_PUBLIC_SITE_URL` | `https://www.schemaservices.fr` |

### 5.4 Déployer

1. **Cliquer** "Save and deploy"
2. **Attendre** 5-10 minutes (le build se fait automatiquement)
3. **Une URL temporaire** sera générée (ex: `https://main.xxxxx.amplifyapp.com`)

---

## Étape 6 : Configurer le domaine personnalisé (variable)

### 6.1 Dans AWS Amplify

1. **Aller dans** "Domain management"
2. **Cliquer** "Add domain"
3. **Entrer** : `schemaservices.fr`
4. **Suivre** les instructions

### 6.2 Configurer DNS

Amplify fournira des enregistrements DNS à créer dans votre registrar :

- **Type A** : Pointant vers l'IP Amplify
- **Type CNAME** : Pour www.schemaservices.fr

**Ajouter ces enregistrements** dans votre registrar DNS actuel.

### 6.3 Attendre la propagation

- **Propagation DNS** : 24-48 heures
- **Validation SSL** : Quelques heures après propagation

---

## ✅ Checklist complète

- [ ] Git installé et vérifié
- [ ] Git initialisé dans le projet
- [ ] Repository GitHub créé
- [ ] Code pushé sur GitHub
- [ ] Compte AWS créé
- [ ] App Amplify créée
- [ ] Repository connecté à Amplify
- [ ] Variables d'environnement configurées
- [ ] Build réussi
- [ ] Site accessible sur URL temporaire
- [ ] Domaine configuré dans Amplify
- [ ] DNS migré
- [ ] SSL actif
- [ ] Site accessible sur schemaservices.fr

---

## 🆘 Dépannage

### Git non trouvé après installation
- Redémarrer le terminal
- Vérifier que Git est dans le PATH
- Réinstaller Git avec "Add to PATH" coché

### Erreur lors du push GitHub
- Vérifier les credentials GitHub
- Utiliser un Personal Access Token si nécessaire
- Vérifier que le repository existe

### Build échoue sur Amplify
- Vérifier les logs dans Amplify
- Vérifier que `npm run build` fonctionne en local
- Vérifier les variables d'environnement

### DNS ne fonctionne pas
- Vérifier les enregistrements DNS (peut prendre 48h)
- Utiliser `nslookup schemaservices.fr` pour vérifier
- Vérifier que les enregistrements sont corrects

---

## 📞 Support

- **Documentation AWS Amplify** : https://docs.aws.amazon.com/amplify/
- **Guide complet** : `docs/GUIDE_DEPLOIEMENT_AWS.md`
- **Scripts automatiques** : `install-git.ps1` ou `install-git.bat`

---

**Commencez par installer Git, puis suivez les étapes dans l'ordre !**


