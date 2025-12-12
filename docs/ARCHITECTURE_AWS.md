# Architecture AWS - Schema Services

## 🏗️ Architecture recommandée : Serverless (MVP)

### Diagramme d'architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Route 53 (DNS)                            │
│              schemaservices.fr → CloudFront                  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              CloudFront (CDN + SSL)                          │
│  - Cache des assets statiques                                │
│  - SSL/TLS (Certificate Manager)                             │
│  - Compression Gzip/Brotli                                   │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┴───────────────────┐
        │                                       │
        ▼                                       ▼
┌───────────────────────┐         ┌──────────────────────────┐
│   S3 Bucket           │         │   AWS Amplify            │
│   (Assets statiques)   │         │   (Next.js App)          │
│   - Images             │         │   - Pages SSG           │
│   - PDFs               │         │   - API Routes           │
│   - Fonts              │         │   - Serverless Functions │
└───────────────────────┘         └──────────────────────────┘
                                            │
                            ┌───────────────┼───────────────┐
                            │               │               │
                            ▼               ▼               ▼
                    ┌──────────┐   ┌──────────┐   ┌──────────┐
                    │   SES    │   │  S3      │   │ CloudWatch│
                    │  (Email) │   │ (Uploads)│   │ (Logs)    │
                    └──────────┘   └──────────┘   └──────────┘
```

---

## 📦 Services AWS utilisés

### 1. Route 53 (DNS)
- **Rôle :** Gestion des enregistrements DNS
- **Coût :** ~0.50€/mois par hosted zone
- **Configuration :**
  - A record → CloudFront distribution
  - CNAME pour www → CloudFront

### 2. Certificate Manager (SSL)
- **Rôle :** Certificat SSL gratuit
- **Coût :** Gratuit
- **Configuration :**
  - Certificat pour schemaservices.fr et www.schemaservices.fr
  - Validation automatique

### 3. CloudFront (CDN)
- **Rôle :** Distribution de contenu, cache, SSL
- **Coût :** ~5-10€/mois (selon trafic)
- **Configuration :**
  - Origin : S3 + Amplify
  - Cache policies optimisées
  - Compression activée

### 4. S3 (Stockage)
- **Rôle :** Assets statiques (images, PDFs)
- **Coût :** ~1-3€/mois
- **Buckets :**
  - `schemaservices-assets` (public)
  - `schemaservices-uploads` (privé, pour formulaires)

### 5. AWS Amplify (Hébergement)
- **Rôle :** Déploiement Next.js
- **Coût :** ~15€/mois (ou gratuit avec limitations)
- **Alternative :** Vercel (gratuit, puis migration vers AWS)

### 6. SES (Email)
- **Rôle :** Envoi d'emails (formulaires)
- **Coût :** ~0.10€ pour 1000 emails
- **Configuration :**
  - Domain verification
  - Sandbox → Production

### 7. CloudWatch (Monitoring)
- **Rôle :** Logs et métriques
- **Coût :** ~2-5€/mois
- **Configuration :**
  - Logs Amplify
  - Alarms (si nécessaire)

---

## 💰 Estimation des coûts

### Coûts mensuels estimés

| Service | Coût mensuel | Notes |
|---------|--------------|-------|
| Route 53 | 0.50€ | 1 hosted zone |
| Certificate Manager | 0€ | Gratuit |
| CloudFront | 5-10€ | Selon trafic (50-100 visites/jour) |
| S3 | 1-3€ | Stockage + requêtes |
| Amplify | 15€ | Ou gratuit (Vercel) |
| SES | 0-2€ | Selon volume emails |
| CloudWatch | 2-5€ | Logs de base |
| **TOTAL** | **~25-35€/mois** | Avec Amplify payant |
| **TOTAL (MVP)** | **~10-20€/mois** | Avec Vercel gratuit |

### Coûts initiaux
- **Setup :** 0€ (pas de frais d'installation)
- **Migration DNS :** 0€

---

## 🚀 Alternative : Vercel (MVP rapide)

Pour un lancement ultra-rapide, utiliser **Vercel** (gratuit) puis migrer vers AWS :

### Avantages Vercel
- ✅ Déploiement en 1 clic depuis GitHub
- ✅ SSL automatique
- ✅ CDN global inclus
- ✅ Gratuit pour usage modéré
- ✅ Optimisations Next.js automatiques

### Migration future vers AWS
- Migration progressive possible
- Pas de changement de code nécessaire
- Basculer DNS quand prêt

---

## 📋 Checklist de configuration AWS

### Phase 1 : Setup initial
- [ ] Créer compte AWS (si nécessaire)
- [ ] Configurer IAM (utilisateur dédié)
- [ ] Activer MFA
- [ ] Configurer billing alerts

### Phase 2 : DNS et SSL
- [ ] Créer hosted zone Route 53
- [ ] Demander certificat Certificate Manager
- [ ] Valider le domaine
- [ ] Configurer les enregistrements DNS

### Phase 3 : Infrastructure
- [ ] Créer bucket S3 (assets)
- [ ] Configurer CloudFront distribution
- [ ] Configurer Amplify (ou préparer Vercel)
- [ ] Configurer SES (domaine vérifié)

### Phase 4 : Monitoring
- [ ] Configurer CloudWatch
- [ ] Activer les logs
- [ ] Configurer les alarms (optionnel)

---

## 🔒 Sécurité

### Bonnes pratiques
- ✅ SSL/TLS partout (HTTPS uniquement)
- ✅ Buckets S3 privés (sauf assets publics)
- ✅ IAM avec permissions minimales
- ✅ WAF sur CloudFront (optionnel, ~5€/mois)
- ✅ Rate limiting sur API routes

---

## 📈 Scalabilité

### Évolution prévue
- **Phase 1 (MVP) :** 50-100 visites/jour → Architecture actuelle suffit
- **Phase 2 (Croissance) :** 500-1000 visites/jour → Aucun changement
- **Phase 3 (Fort trafic) :** 5000+ visites/jour → Ajouter cache Redis (ElastiCache)

L'architecture serverless scale automatiquement.

---

## 🔄 Migration DNS

### Étapes de migration
1. **Préparation :** Configurer tous les services AWS
2. **Test :** Utiliser un sous-domaine (test.schemaservices.fr)
3. **Basculer :** Modifier les enregistrements DNS
4. **Monitoring :** Surveiller les 48h suivantes
5. **Rollback :** Plan de retour si problème

### TTL recommandé
- **Avant migration :** TTL = 300s (5 min)
- **Pendant migration :** TTL = 60s (1 min)
- **Après migration :** TTL = 3600s (1h)

---

## 📝 Notes

- Architecture optimisée pour coûts faibles
- Scalable sans modification
- Migration DNS progressive possible
- Option Vercel pour MVP ultra-rapide


