# Guide : Créer un compte Google Analytics 4

## 🎯 Objectif

Créer un nouveau compte Google Analytics 4 pour le site schemaservices.fr, puisque aucun GA n'a été détecté sur le site actuel.

---

## 📋 Étapes de création

### 1. Accéder à Google Analytics

1. Aller sur : https://analytics.google.com/
2. Se connecter avec votre compte Google professionnel
   - Utiliser le compte : `omar_zaoui@graphene-eng.com` (ou créer un compte dédié)

### 2. Créer un compte

1. Cliquer sur **"Créer"** ou **"Commencer la mesure"**
2. Remplir les informations :
   - **Nom du compte** : `Schema Services` (ou `Graphene Engineering`)
   - **Nom de la propriété** : `schemaservices.fr`
   - **Fuseau horaire** : `(GMT+01:00) Paris`
   - **Devise** : `Euro (€)`

### 3. Configurer la propriété

1. **Informations sur votre entreprise** :
   - Secteur : `Services professionnels` ou `Construction`
   - Taille : Selon votre entreprise

2. **Objectifs** :
   - Mesurer les interactions avec le site
   - Mesurer les conversions (formulaires, devis)
   - Analyser le trafic

### 4. Créer un flux de données Web

1. **Plateforme** : Sélectionner `Web`
2. **URL du site web** : `https://www.schemaservices.fr`
3. **Nom du flux** : `schemaservices.fr - Web`

### 5. Récupérer l'ID de mesure

Après la création, vous obtiendrez un **ID de mesure** au format : `G-XXXXXXXXXX`

**⚠️ IMPORTANT :** Notez cet ID, il sera nécessaire pour la configuration du nouveau site.

---

## 📝 Informations à noter

Une fois créé, notez :

- [ ] **ID de mesure GA4** : `G-XXXXXXXXXX`
- [ ] **Compte Google utilisé** : `_________________`
- [ ] **Date de création** : `_________________`

Ces informations seront à ajouter dans :
- `.env.local` : `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`
- `lib/config.ts` : Mise à jour automatique

---

## 🔧 Configuration supplémentaire

### Événements personnalisés à configurer (après création)

Dans GA4, configurer les événements suivants pour suivre les conversions :

1. **Formulaire soumis**
   - Nom : `form_submit`
   - Catégorie : `engagement`

2. **Clic sur bouton WhatsApp**
   - Nom : `whatsapp_click`
   - Catégorie : `contact`

3. **Clic sur Calendly**
   - Nom : `calendly_click`
   - Catégorie : `conversion`

4. **Clic sur CTA "Demander un devis"**
   - Nom : `cta_devis_click`
   - Catégorie : `conversion`

Ces événements seront automatiquement trackés par le code du nouveau site.

---

## 🔗 Google Search Console

**Recommandation :** Créer également un compte Google Search Console pour :
- Suivre l'indexation du site
- Voir les requêtes de recherche
- Identifier les erreurs d'indexation

**URL :** https://search.google.com/search-console

1. Ajouter la propriété : `https://www.schemaservices.fr`
2. Vérifier la propriété (via DNS ou fichier HTML)
3. Soumettre le sitemap après migration

---

## ✅ Checklist

- [ ] Compte GA4 créé
- [ ] ID de mesure noté
- [ ] Flux de données Web configuré
- [ ] Compte Search Console créé (recommandé)
- [ ] ID ajouté dans `.env.local`
- [ ] Test de tracking effectué (après déploiement)

---

## 📞 Support

Si vous avez besoin d'aide pour la création :
- Documentation Google : https://support.google.com/analytics/answer/9304153
- Je peux vous guider étape par étape si nécessaire

