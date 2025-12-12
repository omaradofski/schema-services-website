# Checklist de migration - Schema Services

## Pré-migration

### Audit
- [ ] Audit complet du site Odoo
- [ ] Extraction de toutes les URLs
- [ ] Export des contenus (textes, images)
- [ ] Analyse Google Analytics
- [ ] Analyse Search Console
- [ ] Mapping des redirections 301

### Infrastructure AWS
- [ ] Compte AWS créé/configuré
- [ ] Route 53 : Hosted zone créée
- [ ] Certificate Manager : Certificat SSL demandé
- [ ] S3 : Buckets créés
- [ ] CloudFront : Distribution configurée
- [ ] SES : Domaine vérifié
- [ ] IAM : Utilisateur avec permissions minimales

### Développement
- [ ] Projet Next.js initialisé
- [ ] Structure des pages créée
- [ ] Composants réutilisables
- [ ] Migration des contenus
- [ ] Redirections 301 implémentées
- [ ] SEO configuré (meta, sitemap, robots.txt)
- [ ] Tracking GA4 configuré
- [ ] Formulaires fonctionnels
- [ ] Page Caneco complète
- [ ] Tests complets effectués

## Migration DNS

### Préparation
- [ ] TTL réduit à 300s (48h avant)
- [ ] Enregistrements DNS préparés
- [ ] Plan de rollback documenté
- [ ] Site testé sur sous-domaine

### Basculer
- [ ] Modifier enregistrements DNS
- [ ] Vérifier propagation (whatsmydns.net)
- [ ] Tester site en production
- [ ] Vérifier SSL actif
- [ ] Vérifier toutes les redirections
- [ ] Tester formulaires
- [ ] Vérifier tracking

## Post-migration (48h)

### Monitoring
- [ ] Search Console : Vérifier indexation
- [ ] Analytics : Vérifier tracking
- [ ] Performance : Lighthouse test
- [ ] Formulaires : Tester envoi réel
- [ ] Redirections : Vérifier toutes fonctionnent
- [ ] SSL : Vérifier validité

### Corrections
- [ ] Corriger bugs éventuels
- [ ] Ajuster redirections si nécessaire
- [ ] Optimiser performance si besoin

## Post-migration (1 semaine)

### SEO
- [ ] Search Console : Soumettre sitemap
- [ ] Vérifier aucune page désindexée
- [ ] Monitoring des erreurs
- [ ] Vérifier backlinks

### Performance
- [ ] Core Web Vitals optimisés
- [ ] Images optimisées
- [ ] Cache configuré

### Conversion
- [ ] Analyser parcours utilisateurs
- [ ] Optimiser CTA
- [ ] A/B testing si nécessaire


