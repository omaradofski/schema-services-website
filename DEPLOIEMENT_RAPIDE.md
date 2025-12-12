# 🚀 Déploiement AWS - Instructions rapides

## ⚡ Démarrage rapide

### 1. Installer Git (5 min)
- Télécharger : https://git-scm.com/download/win
- Installer avec options par défaut
- Redémarrer le terminal

### 2. Exécuter le script (1 min)
```powershell
.\install-git.ps1
```

### 3. Créer repository GitHub (5 min)
- https://github.com/new
- Nom : `schema-services-website`
- Ne PAS cocher "Initialize with README"

### 4. Push le code (2 min)
```bash
git remote add origin https://github.com/VOTRE-USERNAME/schema-services-website.git
git branch -M main
git push -u origin main
```

### 5. Configurer AWS Amplify (15 min)
- https://console.aws.amazon.com/amplify
- Créer app → Connecter GitHub
- Ajouter variables :
  - `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-LC9WXJ0DW3`
  - `NEXT_PUBLIC_SITE_URL` = `https://www.schemaservices.fr`
- Déployer

### 6. Configurer le domaine
- Amplify → Domain management
- Ajouter `schemaservices.fr`
- Suivre instructions DNS

---

## 📚 Guides détaillés

- **Guide complet** : `GUIDE_INSTALLATION_COMPLET.md`
- **Déploiement AWS** : `docs/GUIDE_DEPLOIEMENT_AWS.md`
- **Plan d'action** : `PLAN_DEPLOIEMENT.md`

---

**Temps total estimé : ~1 heure (sans propagation DNS)**


