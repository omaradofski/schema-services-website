# Configuration Google Analytics - ✅ COMPLÉTÉE

## 📊 Informations GA4

- **ID de mesure :** `G-LC9WXJ0DW3`
- **Propriété :** `schemaservices.fr - Web`
- **ID de flux :** `13127031405`
- **URL de flux :** `https://www.schemaservices.fr`

---

## ✅ Configuration effectuée

### 1. Fichiers mis à jour

- ✅ `.env.example` - ID GA4 ajouté
- ✅ `lib/config.ts` - Configuration prête (utilise la variable d'env)
- ✅ `components/GoogleAnalytics.tsx` - Composant prêt à utiliser
- ✅ `app/layout.tsx` - GoogleAnalytics intégré

### 2. Utilisation

Le tracking GA4 est automatiquement actif sur toutes les pages du site.

**Pour activer en local :**
1. Copier `.env.example` vers `.env.local`
2. L'ID est déjà configuré : `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-LC9WXJ0DW3`

### 3. Événements personnalisés

Le code inclut déjà le tracking des événements suivants :
- `form_submit` - Soumission de formulaire
- `whatsapp_click` - Clic sur bouton WhatsApp
- `calendly_click` - Clic sur Calendly
- `cta_devis_click` - Clic sur CTA devis

---

## 📋 Prochaines étapes

### À faire :
1. ⏳ **Exporter les données GA4** (voir `docs/EXPORT_GA4.md`)
   - Top pages visitées
   - Sources de trafic
   - Pages d'atterrissage
   - Requêtes de recherche (si Search Console connecté)

2. **Analyser les données** pour :
   - Prioriser les pages à migrer
   - Comprendre le trafic actuel
   - Optimiser les redirections 301

---

## 🔗 Liens utiles

- **GA4 Dashboard :** https://analytics.google.com/
- **Propriété :** schemaservices.fr - Web
- **ID :** G-LC9WXJ0DW3

---

## ✅ Checklist

- [x] ID GA4 identifié
- [x] Configuration ajoutée dans `.env.example`
- [x] Composant GoogleAnalytics prêt
- [x] Intégration dans le layout
- [ ] Export des données de trafic (à faire)
- [ ] Analyse des données exportées (à faire)


