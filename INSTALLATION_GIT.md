# Script d'installation et déploiement automatique

Ce script guide l'installation de Git et prépare le déploiement.

## Installation de Git

### Windows

1. **Télécharger Git** : https://git-scm.com/download/win
2. **Installer** avec les options par défaut
3. **Redémarrer le terminal** (PowerShell ou CMD)

### Vérifier l'installation

```bash
git --version
```

Si ça affiche une version (ex: `git version 2.42.0`), Git est installé ✅

---

## Après installation de Git

Exécutez ces commandes dans l'ordre :

```bash
# 1. Initialiser Git
git init

# 2. Ajouter tous les fichiers
git add .

# 3. Premier commit
git commit -m "Initial commit - Schema Services website"

# 4. Créer un repository sur GitHub
#    - Aller sur https://github.com/new
#    - Nom : schema-services-website
#    - Ne PAS cocher "Initialize with README"
#    - Cliquer "Create repository"

# 5. Connecter le repository (remplacer USERNAME par votre nom GitHub)
git remote add origin https://github.com/USERNAME/schema-services-website.git

# 6. Renommer la branche en main
git branch -M main

# 7. Push le code
git push -u origin main
```

---

## Configuration AWS Amplify

Une fois le code pushé sur GitHub :

1. **Aller sur AWS Console** : https://console.aws.amazon.com/amplify
2. **Se connecter** avec votre compte AWS
3. **Créer une nouvelle app** :
   - Cliquer "New app" → "Host web app"
   - Choisir "GitHub"
   - Autoriser l'accès
   - Sélectionner le repository `schema-services-website`
   - Sélectionner la branche `main`
4. **Configurer le build** :
   - Amplify détectera Next.js automatiquement
   - Vérifier que les paramètres sont corrects
5. **Ajouter les variables d'environnement** :
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-LC9WXJ0DW3`
   - `NEXT_PUBLIC_SITE_URL` = `https://www.schemaservices.fr`
6. **Déployer** :
   - Cliquer "Save and deploy"
   - Attendre 5-10 minutes
   - Le site sera accessible sur une URL temporaire

---

## Configuration du domaine

1. **Dans Amplify** → "Domain management"
2. **Ajouter le domaine** : `schemaservices.fr`
3. **Suivre les instructions DNS**
4. **Attendre la propagation** (jusqu'à 48h)

---

## ✅ Checklist

- [ ] Git installé
- [ ] Repository GitHub créé
- [ ] Code pushé sur GitHub
- [ ] Compte AWS créé
- [ ] App Amplify créée
- [ ] Repository connecté
- [ ] Variables d'environnement configurées
- [ ] Build réussi
- [ ] Domaine configuré
- [ ] DNS migré

---

**Besoin d'aide ?** Consultez `DEPLOIEMENT_ETAPES.md` pour le guide détaillé.


