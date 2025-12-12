# Mapping des URLs - Redirections 301

## 📋 URLs détectées sur le site Odoo

Basé sur l'analyse du site (voir `docs/ANALYSE_SITE_ODOO.md`)

### Pages principales

| URL Odoo actuelle | URL nouvelle proposée | Priorité | Notes |
|-------------------|------------------------|----------|-------|
| `/` | `/` | ⭐⭐⭐⭐⭐ | Page d'accueil - Conserver |
| `/about-us` | `/a-propos` | ⭐⭐⭐⭐ | À propos |
| `/blog` | `/blog` | ⭐⭐⭐ | Blog - Conserver si utilisé |
| `/cgv` | `/conditions-generales` | ⭐⭐⭐ | Conditions générales |
| `/privacy` | `/confidentialite` | ⭐⭐⭐ | Confidentialité |
| `/rgpd` | `/rgpd` | ⭐⭐⭐ | RGPD - Conserver |
| `/cookie-policy` | `/politique-cookies` | ⭐⭐ | Politique cookies |
| `/contact` | `/contact` | ⭐⭐⭐⭐ | Contact - À vérifier si existe |
| `/help` | `/aide` | ⭐⭐ | Aide - À vérifier |
| `/forum` | `/forum` | ⭐ | Forum - À vérifier si utilisé |

### Pages produits (Shop)

| URL Odoo actuelle | URL nouvelle proposée | Priorité | Notes |
|-------------------|------------------------|----------|-------|
| `/shop/schemas-moins-de-100-m2-6` | `/produits/schemas-moins-de-100-m2` | ⭐⭐⭐⭐ | Produit 1 |
| `/shop/schemas-100-200-m2-8` | `/produits/schemas-100-200-m2` | ⭐⭐⭐⭐ | Produit 2 |
| `/shop/schemas-200-a-350-m2-9` | `/produits/schemas-200-a-350-m2` | ⭐⭐⭐⭐ | Produit 3 |
| `/shop/cart` | `/panier` | ⭐⭐⭐ | Panier |

### URLs à exclure (assets, pas de redirection)

- `/web/assets/*` - Assets statiques
- `/web/image/*` - Images
- `/web/login` - Page admin (ne pas migrer)
- `/web/static/*` - Fichiers statiques

---

## 🔄 Stratégie de redirection

### 1. URLs à conserver identiques
- `/` - Page d'accueil
- `/rgpd` - RGPD (court et clair)

### 2. URLs à améliorer (SEO-friendly)
- `/about-us` → `/a-propos` (français)
- `/cgv` → `/conditions-generales` (plus explicite)
- `/privacy` → `/confidentialite` (français)
- `/cookie-policy` → `/politique-cookies` (français)

### 3. URLs produits
- Simplifier les slugs produits
- Retirer les IDs numériques
- Utiliser des URLs plus lisibles

---

## 📝 Format pour next.config.js

```javascript
async redirects() {
  return [
    // Pages principales
    { source: '/about-us', destination: '/a-propos', permanent: true },
    { source: '/cgv', destination: '/conditions-generales', permanent: true },
    { source: '/privacy', destination: '/confidentialite', permanent: true },
    { source: '/cookie-policy', destination: '/politique-cookies', permanent: true },
    { source: '/help', destination: '/aide', permanent: true },
    
    // Produits
    { source: '/shop/schemas-moins-de-100-m2-6', destination: '/produits/schemas-moins-de-100-m2', permanent: true },
    { source: '/shop/schemas-100-200-m2-8', destination: '/produits/schemas-100-200-m2', permanent: true },
    { source: '/shop/schemas-200-a-350-m2-9', destination: '/produits/schemas-200-a-350-m2', permanent: true },
    { source: '/shop/cart', destination: '/panier', permanent: true },
    
    // Blog (si conservé)
    { source: '/blog/:slug*', destination: '/blog/:slug*', permanent: true },
  ];
}
```

---

## ⚠️ À compléter

Cette liste est basée sur l'analyse automatique. Il faut :

1. **Vérifier dans Odoo** toutes les pages existantes
2. **Vérifier dans Google Search Console** les URLs indexées
3. **Vérifier dans Google Analytics** les pages les plus visitées
4. **Ajouter les URLs manquantes** (pages spécifiques, articles de blog, etc.)

---

## 🔍 Prochaines étapes

1. [ ] Accéder à Odoo admin pour lister toutes les pages
2. [ ] Vérifier Google Search Console (si accessible)
3. [ ] Analyser Google Analytics (une fois créé) pour voir les pages populaires
4. [ ] Compléter ce mapping avec toutes les URLs
5. [ ] Valider les nouvelles URLs proposées
6. [ ] Implémenter les redirections dans `next.config.js`

---

## 📊 Statistiques

- **URLs détectées** : 18 (dont ~10 pages réelles)
- **URLs à rediriger** : ~8-10 (selon stratégie)
- **URLs à conserver** : 2-3 (page d'accueil, RGPD)


