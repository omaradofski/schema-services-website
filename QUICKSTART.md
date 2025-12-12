# Guide de démarrage rapide

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur `http://localhost:3000`

## 📋 Configuration initiale

### 1. Variables d'environnement

Copier `.env.example` vers `.env.local` et compléter :

```bash
cp .env.example .env.local
```

Variables à configurer :
- ✅ `NEXT_PUBLIC_GA_MEASUREMENT_ID` : **Déjà configuré** - `G-LC9WXJ0DW3`
- `CONTACT_EMAIL` : Email de contact
- `WHATSAPP_NUMBER` : Numéro WhatsApp (format: +33123456789)
- `CALENDLY_URL` : URL Calendly

### 2. Configuration du site

Modifier `lib/config.ts` avec :
- Titre et description du site
- Mots-clés SEO
- Configuration de l'offre Caneco

### 3. Redirections 301

1. Compléter `redirects-mapping.txt` avec toutes les URLs Odoo
2. Les redirections seront automatiquement appliquées via `next.config.js`

## 🏗️ Structure du projet

```
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Page d'accueil (à créer)
│   ├── offre-caneco/       # Page offre spéciale
│   └── api/                # API routes
├── components/             # Composants React
│   ├── GoogleAnalytics.tsx
│   ├── WhatsAppButton.tsx
│   └── CalendlyButton.tsx
├── lib/                    # Utilitaires
│   ├── config.ts           # Configuration globale
│   └── redirects.ts        # Gestion redirections
├── public/                 # Assets statiques
└── docs/                   # Documentation
```

## 📝 Prochaines étapes

1. **Audit du site Odoo**
   - Extraire toutes les URLs
   - Récupérer les contenus
   - Analyser Analytics

2. **Migration des contenus**
   - Créer les pages principales
   - Migrer les images vers `/public`
   - Adapter les textes

3. **Configuration AWS**
   - Suivre le guide dans `docs/ARCHITECTURE_AWS.md`
   - Configurer Route 53, CloudFront, S3

4. **Tests**
   - Tester toutes les redirections
   - Valider les formulaires
   - Vérifier le tracking

## 🔧 Commandes utiles

```bash
# Développement
npm run dev

# Build production
npm run build

# Lancer en production
npm start

# Linter
npm run lint

# Générer sitemap
npm run export-sitemap
```

## 📚 Documentation

- [Planning détaillé](docs/PLANNING.md)
- [Architecture AWS](docs/ARCHITECTURE_AWS.md)
- [Checklist migration](docs/CHECKLIST_MIGRATION.md)
- [Audit](docs/AUDIT.md)

## ⚠️ Notes importantes

- **SEO** : Toutes les redirections 301 doivent être en place avant la migration DNS
- ✅ **Tracking** : GA4 déjà configuré (`G-LC9WXJ0DW3`) - Voir `docs/CONFIGURATION_GA4.md`
- **Formulaires** : Implémenter l'envoi d'emails via AWS SES (voir `app/api/contact/route.ts`)
- **Performance** : Optimiser les images avant le déploiement

