# Planning détaillé - Migration Schema Services

## 📅 Vue d'ensemble (4-6 semaines)

### Semaine 1 : Audit et préparation
### Semaine 2 : Infrastructure et développement MVP
### Semaine 3 : Développement et tests
### Semaine 4 : Migration et lancement
### Semaine 5-6 : Optimisations post-lancement

---

## 📆 Semaine 1 : Audit et préparation

### Jour 1-2 : Audit du site existant
- [ ] **Accès Odoo**
  - [ ] Obtenir accès admin Odoo
  - [ ] Exporter la structure des pages
  - [ ] Exporter les contenus (textes, images)
  - [ ] Lister toutes les URLs

- [ ] **Analytics**
  - [ ] Accès Google Analytics
  - [ ] Export des données (top pages, trafic, sources)
  - [ ] Accès Search Console
  - [ ] Export des requêtes et pages indexées

- [ ] **Performance**
  - [ ] Test PageSpeed Insights
  - [ ] Analyse Lighthouse
  - [ ] Identification des problèmes

### Jour 3-4 : Mapping et structure
- [ ] **Mapping des URLs**
  - [ ] Créer fichier de mapping (old → new)
  - [ ] Identifier les redirections nécessaires
  - [ ] Valider la nouvelle structure

- [ ] **Architecture technique**
  - [ ] Valider stack technique (Next.js)
  - [ ] Définir structure des dossiers
  - [ ] Préparer environnement de dev

### Jour 5 : Kickoff et validation
- [ ] **Réunion de validation**
  - [ ] Présenter l'audit
  - [ ] Valider l'architecture AWS
  - [ ] Valider le planning
  - [ ] Collecter informations manquantes

**Livrables Semaine 1 :**
- ✅ Rapport d'audit complet
- ✅ Mapping des URLs
- ✅ Architecture validée
- ✅ Environnement de dev prêt

---

## 📆 Semaine 2 : Infrastructure et développement MVP

### Jour 1-2 : Setup AWS
- [ ] **Configuration AWS**
  - [ ] Créer/accéder compte AWS
  - [ ] Configurer Route 53 (hosted zone)
  - [ ] Demander certificat SSL
  - [ ] Créer bucket S3
  - [ ] Configurer CloudFront

- [ ] **Environnement de développement**
  - [ ] Initialiser projet Next.js
  - [ ] Configurer TypeScript
  - [ ] Setup Tailwind CSS
  - [ ] Configurer ESLint/Prettier

### Jour 3-4 : Migration des contenus
- [ ] **Structure de base**
  - [ ] Créer layout principal
  - [ ] Créer composants réutilisables (Header, Footer)
  - [ ] Configurer navigation

- [ ] **Migration des pages**
  - [ ] Page d'accueil
  - [ ] Pages principales (À propos, Services, Contact)
  - [ ] Pages légales
  - [ ] Migration des images

### Jour 5 : SEO et redirections
- [ ] **Configuration SEO**
  - [ ] Meta tags dynamiques
  - [ ] Sitemap.xml
  - [ ] Robots.txt
  - [ ] Schema.org markup

- [ ] **Redirections 301**
  - [ ] Implémenter toutes les redirections
  - [ ] Tester chaque redirection
  - [ ] Documenter le mapping

**Livrables Semaine 2 :**
- ✅ Infrastructure AWS configurée
- ✅ Site de base avec pages principales
- ✅ Redirections 301 en place
- ✅ SEO de base configuré

---

## 📆 Semaine 3 : Développement et tests

### Jour 1-2 : Page offre Caneco
- [ ] **Design et contenu**
  - [ ] Créer design moderne et attractif
  - [ ] Intégrer contenu de l'offre
  - [ ] Optimiser pour conversion

- [ ] **Tunnel de conversion**
  - [ ] Formulaire de devis
  - [ ] Intégration Calendly
  - [ ] Bouton WhatsApp
  - [ ] CTA optimisés

### Jour 3 : Tracking et analytics
- [ ] **Google Analytics 4**
  - [ ] Configuration complète
  - [ ] Événements personnalisés
  - [ ] E-commerce tracking (si applicable)

- [ ] **Autres trackings**
  - [ ] Facebook Pixel (si nécessaire)
  - [ ] Search Console
  - [ ] Hotjar/Microsoft Clarity (optionnel)

### Jour 4 : Formulaires et intégrations
- [ ] **Formulaires**
  - [ ] Formulaire de contact
  - [ ] Formulaire de devis
  - [ ] Newsletter (optionnel)
  - [ ] Intégration AWS SES

- [ ] **Intégrations**
  - [ ] Calendly (lien/composant)
  - [ ] WhatsApp (bouton/lien)
  - [ ] Réseaux sociaux

### Jour 5 : Tests complets
- [ ] **Tests fonctionnels**
  - [ ] Tous les formulaires
  - [ ] Toutes les redirections
  - [ ] Tous les liens
  - [ ] Intégrations externes

- [ ] **Tests techniques**
  - [ ] Performance (Lighthouse)
  - [ ] SEO (audit complet)
  - [ ] Mobile responsive
  - [ ] Cross-browser

**Livrables Semaine 3 :**
- ✅ Page offre Caneco complète
- ✅ Tracking configuré
- ✅ Formulaires fonctionnels
- ✅ Tests validés

---

## 📆 Semaine 4 : Migration et lancement

### Jour 1 : Préparation migration
- [ ] **Derniers ajustements**
  - [ ] Corrections issues tests
  - [ ] Optimisations finales
  - [ ] Documentation complète

- [ ] **Préparation DNS**
  - [ ] Réduire TTL à 300s
  - [ ] Préparer enregistrements DNS
  - [ ] Plan de rollback

### Jour 2 : Déploiement
- [ ] **Déploiement sur AWS**
  - [ ] Build production
  - [ ] Déployer sur Amplify/Vercel
  - [ ] Configurer variables d'environnement
  - [ ] Tester sur sous-domaine

### Jour 3 : Migration DNS
- [ ] **Basculer DNS**
  - [ ] Modifier enregistrements DNS
  - [ ] Vérifier propagation
  - [ ] Tester site en production

- [ ] **Validation**
  - [ ] Tester toutes les pages
  - [ ] Vérifier SSL
  - [ ] Vérifier redirections
  - [ ] Vérifier tracking

### Jour 4-5 : Monitoring post-lancement
- [ ] **Surveillance**
  - [ ] Monitoring Search Console
  - [ ] Vérifier Analytics
  - [ ] Tester formulaires en production
  - [ ] Vérifier performance

- [ ] **Corrections**
  - [ ] Corriger bugs éventuels
  - [ ] Ajustements mineurs
  - [ ] Optimisations

**Livrables Semaine 4 :**
- ✅ Site en production
- ✅ DNS migré
- ✅ Monitoring actif
- ✅ Documentation finale

---

## 📆 Semaine 5-6 : Optimisations post-lancement

### Optimisations continues
- [ ] **SEO**
  - [ ] Monitoring Search Console
  - [ ] Ajustements selon données
  - [ ] Amélioration contenu

- [ ] **Performance**
  - [ ] Optimisations images
  - [ ] Cache optimisé
  - [ ] Core Web Vitals

- [ ] **Conversion**
  - [ ] A/B testing CTA
  - [ ] Optimisation formulaires
  - [ ] Analyse parcours utilisateur

- [ ] **Itérations**
  - [ ] Améliorations design
  - [ ] Nouveaux contenus
  - [ ] Nouvelles fonctionnalités

---

## 🎯 Jalons critiques

| Jalon | Date cible | Critères de succès |
|-------|------------|-------------------|
| **J1 : Audit complet** | Fin S1 | Toutes les données collectées |
| **J2 : Infrastructure prête** | Fin S2 | AWS configuré, site de base en ligne |
| **J3 : MVP complet** | Fin S3 | Page Caneco + tracking fonctionnels |
| **J4 : Site en production** | Fin S4 | DNS migré, site accessible |
| **J5 : Stabilité** | Fin S5 | Aucun bug critique, tracking validé |

---

## ⚠️ Risques et mitigation

### Risque 1 : Perte de trafic SEO
- **Mitigation :** Redirections 301 complètes, monitoring Search Console
- **Plan B :** Rollback DNS si nécessaire

### Risque 2 : Problèmes de performance
- **Mitigation :** Tests complets avant migration, optimisation continue
- **Plan B :** Ajustements infrastructure

### Risque 3 : Bugs en production
- **Mitigation :** Tests approfondis, déploiement progressif
- **Plan B :** Hotfix rapide, rollback si critique

---

## 📊 Métriques de succès

### Objectifs à suivre
- ✅ **Trafic :** Maintenir 50-100 visites/jour (pas de baisse > 10%)
- ✅ **Performance :** Lighthouse > 90
- ✅ **SEO :** Aucune page désindexée
- ✅ **Conversion :** X leads/jour depuis page Caneco (à définir)

---

## 📝 Notes

- Planning flexible selon disponibilités
- Priorité sur MVP fonctionnel
- Itérations après lancement
- Communication régulière sur l'avancement


