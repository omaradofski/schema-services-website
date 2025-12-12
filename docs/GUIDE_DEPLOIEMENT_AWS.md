# Guide de déploiement AWS - Schema Services

## 🚀 Vue d'ensemble

Ce guide vous permet de déployer le site Schema Services sur AWS en utilisant une architecture serverless moderne et économique.

---

## 📋 Prérequis

- [ ] Compte AWS créé
- [ ] AWS CLI installé et configuré
- [ ] Node.js 18+ installé
- [ ] Git installé
- [ ] Accès au registrar DNS (pour migrer le domaine)

---

## 🏗️ Architecture de déploiement

### Option recommandée : AWS Amplify (Simple et rapide)

```
┌─────────────────┐
│   Route 53       │  DNS
└────────┬─────────┘
         │
┌────────▼─────────┐
│  CloudFront      │  CDN + SSL
└────────┬─────────┘
         │
┌────────▼─────────┐
│  AWS Amplify     │  Hosting Next.js
└──────────────────┘
```

**Avantages :**
- ✅ Déploiement automatique depuis Git
- ✅ SSL automatique
- ✅ CDN inclus
- ✅ Build automatique
- ✅ Environnements (dev, staging, prod)

---

## 📝 Étapes de déploiement

### 1. Préparer le projet

```bash
# Installer les dépendances
npm install

# Créer le fichier .env.local
cp .env.example .env.local

# Configurer les variables d'environnement
# NEXT_PUBLIC_GA_MEASUREMENT_ID=G-LC9WXJ0DW3
```

### 2. Tester en local

```bash
# Lancer le serveur de développement
npm run dev

# Tester le build de production
npm run build
npm start
```

### 3. Créer un repository Git

```bash
# Initialiser Git (si pas déjà fait)
git init

# Ajouter tous les fichiers
git add .

# Premier commit
git commit -m "Initial commit - Schema Services"

# Créer un repository sur GitHub/GitLab/Bitbucket
# Puis ajouter le remote et push
git remote add origin <URL_DU_REPO>
git push -u origin main
```

### 4. Configurer AWS Amplify

#### Via la console AWS :

1. **Aller dans AWS Amplify**
   - Console AWS → Services → AWS Amplify
   - Cliquer sur "New app" → "Host web app"

2. **Connecter le repository**
   - Choisir votre provider (GitHub, GitLab, Bitbucket)
   - Autoriser l'accès
   - Sélectionner le repository et la branche (main)

3. **Configuration du build**
   - Amplify détecte automatiquement Next.js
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
   - Ajouter dans Amplify → App settings → Environment variables :
     - `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-LC9WXJ0DW3`
     - `NEXT_PUBLIC_SITE_URL=https://www.schemaservices.fr`
     - Autres variables si nécessaire

5. **Déployer**
   - Cliquer sur "Save and deploy"
   - Amplify va build et déployer automatiquement
   - Une URL temporaire sera générée (ex: `https://main.xxxxx.amplifyapp.com`)

### 5. Configurer le domaine personnalisé

1. **Dans AWS Amplify**
   - Aller dans "Domain management"
   - Cliquer sur "Add domain"
   - Entrer `schemaservices.fr`
   - Suivre les instructions

2. **Configurer Route 53** (si vous utilisez Route 53)
   - Créer une hosted zone pour `schemaservices.fr`
   - Amplify fournira les enregistrements DNS à créer
   - Créer les enregistrements A et CNAME indiqués

3. **Si le domaine est ailleurs**
   - Amplify fournira les enregistrements DNS
   - Les ajouter dans votre registrar actuel
   - Attendre la propagation DNS (peut prendre jusqu'à 48h)

### 6. SSL/TLS

- ✅ **Automatique avec Amplify**
- Le certificat SSL est généré automatiquement via AWS Certificate Manager
- HTTPS est activé par défaut

---

## 🔄 Déploiement continu

Une fois configuré, chaque push sur la branche `main` déclenchera automatiquement :
1. Build du projet
2. Tests (si configurés)
3. Déploiement en production

---

## 📊 Monitoring et logs

### Logs Amplify
- Console AWS → Amplify → App → Monitoring
- Voir les logs de build et runtime

### CloudWatch
- Logs automatiques des erreurs
- Métriques de performance

---

## 💰 Coûts estimés

### AWS Amplify
- **Gratuit** : 1000 minutes de build/mois
- **Payant** : ~0.01$ par minute supplémentaire
- **Hébergement** : Gratuit jusqu'à 15 GB de transfert/mois
- **Puis** : ~0.15$ par GB

### Route 53
- **Hosted zone** : ~0.50€/mois
- **Requêtes DNS** : ~0.40€ par million

### CloudFront (inclus avec Amplify)
- Gratuit jusqu'à 1 TB de transfert/mois

**Total estimé : ~1-5€/mois** pour un trafic de 50-100 visites/jour

---

## 🔧 Configuration avancée

### Custom domain avec sous-domaines
- `www.schemaservices.fr` → Amplify
- `schemaservices.fr` → Redirection vers www

### Environnements multiples
- **Production** : Branche `main`
- **Staging** : Branche `staging` (optionnel)
- **Development** : Branche `dev` (optionnel)

### Optimisations
- Activer la compression
- Activer le cache
- Optimiser les images (Next.js Image component)

---

## ✅ Checklist de déploiement

- [ ] Projet testé en local (`npm run build` fonctionne)
- [ ] Repository Git créé et code pushé
- [ ] AWS Amplify app créé
- [ ] Repository connecté à Amplify
- [ ] Variables d'environnement configurées
- [ ] Premier déploiement réussi
- [ ] Domaine personnalisé configuré
- [ ] DNS migré (si nécessaire)
- [ ] SSL actif (vérifier le cadenas)
- [ ] Redirections 301 testées
- [ ] Tracking GA4 fonctionnel
- [ ] Tests de performance (Lighthouse)

---

## 🆘 Dépannage

### Build échoue
- Vérifier les logs dans Amplify
- Tester en local : `npm run build`
- Vérifier les variables d'environnement

### DNS ne fonctionne pas
- Vérifier les enregistrements DNS (peut prendre 48h)
- Utiliser `dig` ou `nslookup` pour vérifier
- Vérifier que les enregistrements sont corrects

### SSL ne fonctionne pas
- Attendre la validation du certificat (peut prendre quelques heures)
- Vérifier que le domaine est bien configuré dans Amplify

---

## 📚 Ressources

- [Documentation AWS Amplify](https://docs.aws.amazon.com/amplify/)
- [Documentation Next.js Deployment](https://nextjs.org/docs/deployment)
- [Guide Route 53](https://docs.aws.amazon.com/route53/)

---

## 🎯 Prochaines étapes après déploiement

1. **Monitoring**
   - Configurer CloudWatch alarms
   - Surveiller les logs

2. **Performance**
   - Optimiser les images
   - Activer le cache
   - Analyser avec Lighthouse

3. **SEO**
   - Soumettre le sitemap à Search Console
   - Vérifier l'indexation
   - Monitorer les redirections 301

4. **Sécurité**
   - Activer WAF (optionnel)
   - Configurer les headers de sécurité (déjà fait)

---

**Le site sera accessible sur :** `https://www.schemaservices.fr` une fois le DNS configuré.

