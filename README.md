# Schema Services - Site Web

Site web migré depuis Odoo vers AWS avec Next.js.

## ✅ État actuel

- ✅ **Structure complète** : Toutes les pages créées
- ✅ **Redirections 301** : 7 redirections configurées pour conservation SEO
- ✅ **Google Analytics** : GA4 configuré (G-LC9WXJ0DW3)
- ✅ **SEO** : Meta tags, sitemap, robots.txt configurés
- ✅ **Pages créées** : 12 pages principales

## 🚀 Déploiement rapide

### Option 1 : AWS Amplify (Recommandé - Simple)

1. **Préparer le projet**
   ```bash
   npm install
   cp .env.example .env.local
   # Configurer NEXT_PUBLIC_GA_MEASUREMENT_ID=G-LC9WXJ0DW3
   ```

2. **Tester en local**
   ```bash
   npm run dev
   # Ouvrir http://localhost:3000
   ```

3. **Créer un repository Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   # Créer un repo sur GitHub/GitLab et push
   ```

4. **Déployer sur AWS Amplify**
   - Aller sur https://console.aws.amazon.com/amplify
   - "New app" → "Host web app"
   - Connecter votre repository Git
   - Amplify détectera Next.js automatiquement
   - Déployer !

**Guide complet :** Voir `docs/GUIDE_DEPLOIEMENT_AWS.md`

### Option 2 : Vercel (Alternative rapide)

1. Installer Vercel CLI : `npm i -g vercel`
2. Lancer : `vercel`
3. Suivre les instructions

## 📁 Structure du projet

```
├── app/                    # Pages Next.js
│   ├── page.tsx           # Page d'accueil
│   ├── a-propos/          # À propos
│   ├── produits/          # Pages produits
│   ├── conditions-generales/  # CGV
│   ├── confidentialite/    # Confidentialité
│   ├── politique-cookies/ # Cookies
│   ├── rgpd/              # RGPD
│   ├── blog/              # Blog
│   ├── contact/           # Contact
│   └── offre-caneco/      # Offre spéciale
├── components/            # Composants React
├── lib/                   # Configuration
├── data/                  # Données extraites d'Odoo
└── docs/                  # Documentation
```

## 🔄 Redirections 301

Toutes les redirections sont configurées dans `next.config.js` :

- `/about-us` → `/a-propos`
- `/cgv` → `/conditions-generales`
- `/privacy` → `/confidentialite`
- `/cookie-policy` → `/politique-cookies`
- `/shop/cart` → `/panier`
- `/shop/schemas-moins-de-100-m2-6` → `/produits/schemas-moins-de-100-m2`
- `/shop/schemas-100-200-m2-8` → `/produits/schemas-100-200-m2`
- `/shop/schemas-200-a-350-m2-9` → `/produits/schemas-200-a-350-m2`

## 📊 Pages créées

1. **Page d'accueil** (`/`)
   - Hero avec H1 principal
   - Garanties (Consuel accepté, Révisions, 48h)
   - Processus 1-2-3
   - FAQ

2. **À propos** (`/a-propos`)
3. **Produits** (`/produits`)
   - Liste des 3 produits
   - Pages individuelles pour chaque produit

4. **Pages légales**
   - Conditions générales
   - Confidentialité
   - RGPD
   - Politique cookies

5. **Blog** (`/blog`)
6. **Contact** (`/contact`)
7. **Offre Caneco** (`/offre-caneco`)

## 🔧 Configuration

### Variables d'environnement

Créer `.env.local` :

```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-LC9WXJ0DW3
NEXT_PUBLIC_SITE_URL=https://www.schemaservices.fr
CONTACT_EMAIL=contact@schemaservices.fr
WHATSAPP_NUMBER=+33123456789
CALENDLY_URL=https://calendly.com/...
```

### Google Analytics

Déjà configuré avec l'ID `G-LC9WXJ0DW3`. Le tracking est actif sur toutes les pages.

## 📝 Commandes

```bash
# Développement
npm run dev

# Build production
npm run build

# Lancer en production
npm start

# Linter
npm run lint
```

## 📚 Documentation

- `docs/GUIDE_DEPLOIEMENT_AWS.md` - Guide de déploiement complet
- `docs/ARCHITECTURE_AWS.md` - Architecture et coûts
- `docs/RAPPORT_ANALYSE_ODOO.md` - Analyse du site Odoo
- `docs/ETAT_AVANCEMENT.md` - État d'avancement du projet

## ⚠️ Notes importantes

1. **Images** : Les images doivent être téléchargées depuis Odoo et placées dans `/public/images/`
2. **Formulaires** : L'envoi d'emails doit être configuré (AWS SES ou service tiers)
3. **DNS** : La migration DNS doit être planifiée pour éviter toute interruption
4. **Tests** : Tester toutes les redirections avant la migration DNS

## 🎯 Prochaines étapes

1. ✅ Pages créées
2. ⏳ Télécharger et optimiser les images
3. ⏳ Configurer l'envoi d'emails (formulaires)
4. ⏳ Déployer sur AWS Amplify
5. ⏳ Migrer le DNS
6. ⏳ Tests finaux

## 💰 Coûts estimés AWS

- **AWS Amplify** : Gratuit jusqu'à 15 GB/mois, puis ~1-5€/mois
- **Route 53** : ~0.50€/mois
- **Total** : ~1-5€/mois pour 50-100 visites/jour

## 📞 Support

Pour toute question, consulter la documentation dans `docs/` ou suivre le guide de déploiement.

---

**Le site est prêt à être déployé !** 🚀
