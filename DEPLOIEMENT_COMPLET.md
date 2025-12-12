# Guide de deploiement AWS Amplify - COMPLET

## Identifiants AWS

- **Email** : omar.oza.gest@gmail.com
- **Mot de passe** : Omazao_1985162500
- **User type** : Root user

---

## Etape 1 : Creer le repository GitHub (5 min)

1. Aller sur : https://github.com/new
2. Repository name : `schema-services-website`
3. Description : `Site web Schema Services - Migration Odoo vers AWS`
4. **NE PAS** cocher "Add a README file"
5. Creer le repository
6. **Copier l'URL** (ex: `https://github.com/VOTRE-USERNAME/schema-services-website.git`)

---

## Etape 2 : Push le code (2 min)

```powershell
.\scripts\setup-github.ps1
```

Entrez l'URL du repository quand demande.

---

## Etape 3 : Se connecter a AWS Console (2 min)

1. Aller sur : https://console.aws.amazon.com/
2. Se connecter :
   - Email : `omar.oza.gest@gmail.com`
   - Mot de passe : `Omazao_1985162500`
   - User type : **Root user** (compte proprietaire)
3. Cliquer "Next" puis entrer le mot de passe

---

## Etape 4 : Creer l'app Amplify (10 min)

### 4.1 Acceder a Amplify

1. Dans la console AWS, chercher "Amplify" dans la barre de recherche
2. Ou aller directement : https://console.aws.amazon.com/amplify
3. Cliquer "New app" -> "Host web app"

### 4.2 Connecter GitHub

1. Choisir "GitHub" comme source
2. Cliquer "Authorize" pour autoriser AWS a acceder a votre compte GitHub
3. Selectionner le repository : `schema-services-website`
4. Selectionner la branche : `main`
5. Cliquer "Next"

### 4.3 Configurer le build

1. Amplify detectera automatiquement Next.js
2. Verifier les parametres :
   - **Build settings** : Devrait etre detecte automatiquement
   - **App name** : `schema-services-website` (ou autre nom)
3. Cliquer "Next"

### 4.4 Variables d'environnement

1. Dans "Environment variables", cliquer "Add environment variable"
2. Ajouter la premiere variable :
   - **Key** : `NEXT_PUBLIC_GA_MEASUREMENT_ID`
   - **Value** : `G-LC9WXJ0DW3`
3. Ajouter la deuxieme variable :
   - **Key** : `NEXT_PUBLIC_SITE_URL`
   - **Value** : `https://www.schemaservices.fr`
4. Cliquer "Save and deploy"

### 4.5 Attendre le deploiement

1. Le build commencera automatiquement
2. Vous pouvez suivre la progression dans l'onglet "Build logs"
3. Le build prendra 5-10 minutes
4. Une fois termine, une URL temporaire sera generee :
   - Format : `https://main.xxxxx.amplifyapp.com`
   - Cette URL sera visible dans l'interface Amplify

---

## Etape 5 : Tester le site (2 min)

1. Cliquer sur l'URL temporaire generee
2. Verifier que le site fonctionne correctement
3. Tester les pages principales :
   - Page d'accueil
   - Page "Offre Caneco"
   - Page contact
   - Autres pages

---

## Etape 6 : Configurer le domaine personnalise (15 min)

### 6.1 Ajouter le domaine dans Amplify

1. Dans AWS Amplify, aller dans "Domain management" (menu de gauche)
2. Cliquer "Add domain"
3. Entrer : `schemaservices.fr`
4. Cliquer "Configure domain"

### 6.2 Obtenir les enregistrements DNS

1. Amplify affichera les enregistrements DNS a creer
2. Il y aura typiquement :
   - Un enregistrement **Type A** pour `schemaservices.fr`
   - Un enregistrement **Type CNAME** pour `www.schemaservices.fr`
3. **Copier ces enregistrements** (vous en aurez besoin)

### 6.3 Ajouter les enregistrements dans votre registrar

1. Identifier votre registrar DNS actuel (ou celui qui gere `schemaservices.fr`)
2. Se connecter a votre registrar
3. Aller dans la section DNS / Zone DNS
4. Ajouter les enregistrements fournis par Amplify
5. Sauvegarder les modifications

### 6.4 Attendre la propagation DNS

1. La propagation DNS peut prendre 24-48 heures
2. Vous pouvez verifier avec :
   ```bash
   nslookup schemaservices.fr
   ```

### 6.5 Validation SSL

1. AWS generera automatiquement un certificat SSL via AWS Certificate Manager
2. La validation peut prendre quelques heures apres la propagation DNS
3. Une fois valide, le site sera accessible en HTTPS

---

## Checklist complete

- [ ] Repository GitHub cree
- [ ] Code pushe sur GitHub
- [ ] Connecte a AWS Console
- [ ] App Amplify creee
- [ ] Repository connecte a Amplify
- [ ] Variables d'environnement configurees
- [ ] Build reussi
- [ ] Site accessible sur URL temporaire
- [ ] Site teste et fonctionnel
- [ ] Domaine configure dans Amplify
- [ ] Enregistrements DNS ajoutes
- [ ] Propagation DNS terminee
- [ ] SSL actif
- [ ] Site accessible sur schemaservices.fr
- [ ] Site accessible sur www.schemaservices.fr

---

## Depannage

### Le build echoue

1. Verifier les logs dans Amplify (onglet "Build logs")
2. Verifier que `npm run build` fonctionne en local
3. Verifier les variables d'environnement
4. Verifier que tous les fichiers sont bien commits

### Le site ne se charge pas

1. Verifier l'URL temporaire
2. Verifier les logs dans Amplify
3. Verifier que le build est termine avec succes

### Le domaine ne fonctionne pas

1. Verifier les enregistrements DNS (peut prendre 48h)
2. Utiliser `nslookup schemaservices.fr` pour verifier
3. Verifier que les enregistrements sont corrects dans le registrar
4. Verifier que le certificat SSL est valide

---

## Support

- **Documentation AWS Amplify** : https://docs.aws.amazon.com/amplify/
- **Guide detaille** : `docs/GUIDE_DEPLOIEMENT_AWS.md`

---

**Commencez par creer le repository GitHub, puis suivez les etapes dans l'ordre !**

