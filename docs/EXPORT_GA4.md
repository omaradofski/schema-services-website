# Export des données Google Analytics - À faire

## 📊 Données à exporter depuis GA4

### Accès
- **ID de mesure :** `G-LC9WXJ0DW3`
- **Propriété :** `schemaservices.fr - Web`
- **URL :** https://analytics.google.com/

---

## 📋 Données à récupérer

### 1. Top pages (Pages les plus visitées)

**Comment exporter :**
1. Aller dans GA4 → Rapports → Engagement → Pages et écrans
2. Période : **Derniers 12 mois** (ou maximum disponible)
3. Exporter les données :
   - Nombre de vues
   - Temps moyen sur la page
   - Taux de rebond
   - Top 20-30 pages

**Format souhaité :**
```
URL | Vues | Temps moyen | Taux de rebond
/ | 5000 | 2:30 | 45%
/about-us | 1200 | 1:45 | 55%
/shop/schemas-100-200-m2-8 | 800 | 3:20 | 30%
...
```

### 2. Sources de trafic

**Comment exporter :**
1. Aller dans GA4 → Acquisition → Vue d'ensemble du trafic
2. Période : **Derniers 12 mois**
3. Exporter :
   - Sources principales (Google, direct, référents, etc.)
   - Canaux (organique, direct, social, etc.)
   - Pourcentages de trafic

**Format souhaité :**
```
Source | Sessions | % du trafic
Google (organique) | 3000 | 60%
Direct | 1500 | 30%
Référents | 500 | 10%
...
```

### 3. Requêtes de recherche (si Search Console connecté)

**Comment exporter :**
1. Aller dans GA4 → Acquisition → Google (si connecté)
2. Ou utiliser Google Search Console directement
3. Exporter les requêtes principales

### 4. Pages d'atterrissage

**Comment exporter :**
1. GA4 → Engagement → Pages et écrans
2. Filtrer par "Page d'atterrissage"
3. Exporter les pages principales

### 5. Conversions/Objectifs (si configurés)

**Comment exporter :**
1. GA4 → Engagement → Conversions
2. Voir les événements de conversion
3. Exporter les données

---

## 📥 Méthodes d'export

### Option 1 : Export CSV depuis GA4
1. Dans chaque rapport, cliquer sur l'icône d'export (en haut à droite)
2. Choisir "Télécharger le fichier CSV"
3. Enregistrer les fichiers

### Option 2 : Screenshot/PDF
- Prendre des captures d'écran des rapports principaux
- Ou exporter en PDF

### Option 3 : Partage de rapport
- Créer un lien de partage (si possible)
- Ou donner accès temporaire au compte GA4

---

## 🎯 Priorité des données

### Priorité 1 (Essentiel)
- ✅ Top 20 pages les plus visitées
- ✅ Sources de trafic principales
- ✅ Pages d'atterrissage principales

### Priorité 2 (Important)
- Requêtes de recherche (Search Console)
- Taux de rebond par page
- Temps moyen sur page

### Priorité 3 (Utile)
- Conversions/événements
- Démographie (si disponible)
- Appareils utilisés

---

## 📝 Notes

- Ces données permettront de :
  - Prioriser les pages à migrer
  - Comprendre le trafic actuel
  - Optimiser les redirections 301
  - Identifier les pages critiques pour le SEO

- **Période recommandée :** Derniers 12 mois (ou maximum disponible)

---

## ✅ Checklist

- [ ] Top pages exporté
- [ ] Sources de trafic exportées
- [ ] Pages d'atterrissage exportées
- [ ] Requêtes de recherche (si disponible)
- [ ] Données partagées/ajoutées dans le projet


