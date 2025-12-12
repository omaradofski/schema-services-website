# 🚀 Guide de déploiement AWS Amplify - Étape par étape

## ✅ Prérequis complétés

- ✅ Git installé et configuré
- ✅ Repository local initialisé
- ✅ Commit créé (81 fichiers)
- ✅ Identifiants AWS fournis

---

## 📋 Étapes de déploiement

### Étape 1 : Créer le repository GitHub (5 min)

1. **Aller sur** : https://github.com/new
2. **Remplir** :
   - Repository name : `schema-services-website`
   - Description : `Site web Schema Services - Migration Odoo vers AWS`
   - Public ou Private
   - **NE PAS** cocher "Add a README file"
3. **Cliquer** "Create repository"

### Étape 2 : Push le code (2 min)

**Exécutez le script automatique :**
```powershell
.\scripts\setup-github.ps1
```

**Ou manuellement :**
```bash
git remote add origin https://github.com/VOTRE-USERNAME/schema-services-website.git
git branch -M main
git push -u origin main
```

### Étape 3 : Se connecter à AWS Console (2 min)

1. **Aller sur** : https://console.aws.amazon.com/
2. **Se connecter** :
   - Email : `omar.oza.gest@gmail.com`
   - Mot de passe : `Omazao_1985162500`
   - User type : **Root user** (compte propriétaire)

### Étape 4 : Créer l'app Amplify (10 min)

1. **Aller sur AWS Amplify**
   - Dans la console AWS, chercher "Amplify"
   - Ou aller directement : https://console.aws.amazon.com/amplify
   - Cliquer "New app" → "Host web app"

2. **Connecter GitHub**
   - Choisir "GitHub"
   - Cliquer "Authorize" pour autoriser l'accès
   - Sélectionner le repository : `schema-services-website`
   - Sélectionner la branche : `main`
   - Cliquer "Next"

3. **Configurer le build**
   - Amplify détectera automatiquement Next.js
   - Vérifier les paramètres (devraient être corrects automatiquement)
   - Cliquer "Next"

4. **Variables d'environnement**
   - Dans "Environment variables", ajouter :
     - **Key** : `NEXT_PUBLIC_GA_MEASUREMENT_ID`
     - **Value** : `G-LC9WXJ0DW3`
   - Ajouter une deuxième variable :
     - **Key** : `NEXT_PUBLIC_SITE_URL`
     - **Value** : `https://www.schemaservices.fr`
   - Cliquer "Save and deploy"

5. **Attendre le déploiement**
   - Le build prendra 5-10 minutes
   - Une URL temporaire sera générée (ex: `https://main.xxxxx.amplifyapp.com`)
   - Vous pouvez suivre la progression dans les logs

### Étape 5 : Configurer le domaine personnalisé (15 min)

1. **Dans AWS Amplify**
   - Aller dans "Domain management" (menu de gauche)
   - Cliquer "Add domain"
   - Entrer : `schemaservices.fr`
   - Cliquer "Configure domain"

2. **Suivre les instructions DNS**
   - Amplify fournira des enregistrements DNS à créer
   - Types d'enregistrements :
     - **Type A** : Pour `schemaservices.fr`
     - **Type CNAME** : Pour `www.schemaservices.fr`

3. **Ajouter les enregistrements dans votre registrar**
   - Aller dans votre registrar DNS actuel
   - Ajouter les enregistrements fournis par Amplify
   - Attendre la propagation (24-48 heures)

4. **Validation SSL**
   - AWS générera automatiquement un certificat SSL
   - La validation peut prendre quelques heures après la propagation DNS

---

## ✅ Checklist de déploiement

- [x] Git installé et configuré
- [x] Repository local initialisé
- [x] Commit créé
- [ ] Repository GitHub créé
- [ ] Code pushé sur GitHub
- [ ] Connecté à AWS Console
- [ ] App Amplify créée
- [ ] Repository connecté à Amplify
- [ ] Variables d'environnement configurées
- [ ] Build réussi
- [ ] Site accessible sur URL temporaire
- [ ] Domaine configuré dans Amplify
- [ ] Enregistrements DNS ajoutés
- [ ] SSL actif
- [ ] Site accessible sur schemaservices.fr

---

## 🆘 Dépannage

### Erreur lors du push GitHub
- Vérifier les credentials GitHub
- Utiliser un Personal Access Token si nécessaire
- Vérifier que le repository existe

### Build échoue sur Amplify
- Vérifier les logs dans Amplify (onglet "Build logs")
- Vérifier que `npm run build` fonctionne en local
- Vérifier les variables d'environnement

### DNS ne fonctionne pas
- Vérifier les enregistrements DNS (peut prendre 48h)
- Utiliser `nslookup schemaservices.fr` pour vérifier
- Vérifier que les enregistrements sont corrects dans le registrar

---

## 📞 Support

- **Documentation AWS Amplify** : https://docs.aws.amazon.com/amplify/
- **Guide complet** : `docs/GUIDE_DEPLOIEMENT_AWS.md`

---

**Commencez par créer le repository GitHub, puis suivez les étapes dans l'ordre !**

