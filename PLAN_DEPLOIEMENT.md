# 🚀 Déploiement AWS - Plan d'action

## 📊 État actuel

✅ **Site créé** : Professionnel et fonctionnel
✅ **Build testé** : Compilation réussie (19 pages)
✅ **Configuration prête** : `amplify.yml` créé
⏳ **Git** : À installer
⏳ **Repository** : À créer
⏳ **AWS Amplify** : À configurer

---

## 🎯 Plan d'action

### Phase 1 : Installation Git (5 minutes)

1. **Télécharger Git** : https://git-scm.com/download/win
2. **Installer** avec options par défaut
3. **Redémarrer le terminal**
4. **Vérifier** : `git --version`

**Guide détaillé** : `INSTALLATION_GIT.md`

### Phase 2 : Préparation Git (10 minutes)

```bash
git init
git add .
git commit -m "Initial commit - Schema Services"
```

### Phase 3 : Repository GitHub (5 minutes)

1. Créer un compte GitHub (si pas déjà fait)
2. Créer un nouveau repository : `schema-services-website`
3. Connecter et push :

```bash
git remote add origin https://github.com/VOTRE-USERNAME/schema-services-website.git
git branch -M main
git push -u origin main
```

### Phase 4 : AWS Amplify (15 minutes)

1. **Créer compte AWS** (si pas déjà fait) : https://aws.amazon.com/fr/
2. **Aller sur Amplify** : https://console.aws.amazon.com/amplify
3. **Créer l'app** et connecter le repository
4. **Configurer les variables d'environnement**
5. **Déployer**

**Guide détaillé** : `DEPLOIEMENT_ETAPES.md`

### Phase 5 : Domaine (variable)

1. Configurer le domaine dans Amplify
2. Migrer le DNS
3. Attendre la propagation (jusqu'à 48h)

---

## ⏱️ Temps estimé total

- **Installation Git** : 5 min
- **Préparation Git** : 10 min
- **Repository GitHub** : 5 min
- **AWS Amplify** : 15 min
- **Domaine** : 30 min (configuration) + 24-48h (propagation)

**Total actif** : ~1 heure
**Total avec propagation DNS** : 1-2 jours

---

## 📚 Documentation disponible

- `INSTALLATION_GIT.md` - Guide installation Git
- `DEPLOIEMENT_ETAPES.md` - Guide étape par étape
- `docs/GUIDE_DEPLOIEMENT_AWS.md` - Guide complet AWS
- `DEPLOIEMENT_READY.md` - Résumé rapide

---

## 🎯 Prochaine étape

**Installez Git** en suivant `INSTALLATION_GIT.md`, puis dites-moi quand c'est fait et je vous guide pour la suite !


