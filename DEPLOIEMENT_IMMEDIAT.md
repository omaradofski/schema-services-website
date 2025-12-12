# Guide de deploiement AWS Amplify - ACTION IMMEDIATE

## Identifiants AWS

- **Email** : omar.oza.gest@gmail.com
- **Mot de passe** : Omazao_1985162500
- **User type** : Root user

---

## ACTION 1 : Verifier GitHub (2 min)

Executez :
```powershell
.\scripts\deploy-amplify.ps1
```

Si le repository GitHub n'est pas configure, le script vous guidera.

---

## ACTION 2 : Se connecter a AWS (2 min)

1. **Ouvrir** : https://console.aws.amazon.com/
2. **Se connecter** :
   - Email : `omar.oza.gest@gmail.com`
   - Mot de passe : `Omazao_1985162500`
   - User type : **Root user**
3. Cliquer "Next" puis entrer le mot de passe

---

## ACTION 3 : Creer l'app Amplify (10 min)

### Etape 3.1 : Acceder a Amplify

1. Dans la barre de recherche AWS (en haut), taper : **Amplify**
2. Cliquer sur **"AWS Amplify"** dans les resultats
3. Ou aller directement : https://console.aws.amazon.com/amplify

### Etape 3.2 : Creer une nouvelle app

1. Cliquer le bouton orange **"New app"** (en haut a droite)
2. Selectionner **"Host web app"**

### Etape 3.3 : Connecter GitHub

1. Dans "Get started", choisir **"GitHub"**
2. Cliquer **"Authorize"** pour autoriser AWS a acceder a GitHub
3. Si demande, se connecter a GitHub et autoriser AWS Amplify
4. Une fois autorise, selectionner :
   - **Repository** : `schema-services-website` (ou votre nom de repository)
   - **Branch** : `master` (ou `main` selon votre branche)
5. Cliquer **"Next"**

### Etape 3.4 : Configurer le build

1. Amplify detectera automatiquement Next.js
2. Verifier les parametres :
   - **App name** : `schema-services-website` (ou autre)
   - **Environment name** : `main` (ou `master`)
3. Cliquer **"Next"**

### Etape 3.5 : Variables d'environnement

1. Dans "Environment variables", cliquer **"Add environment variable"**
2. Ajouter la premiere variable :
   - **Key** : `NEXT_PUBLIC_GA_MEASUREMENT_ID`
   - **Value** : `G-LC9WXJ0DW3`
3. Cliquer **"Add environment variable"** encore une fois
4. Ajouter la deuxieme variable :
   - **Key** : `NEXT_PUBLIC_SITE_URL`
   - **Value** : `https://www.schemaservices.fr`
5. Cliquer **"Save and deploy"**

### Etape 3.6 : Attendre le deploiement

1. Le build commencera automatiquement
2. Vous verrez la progression dans l'interface
3. Le build prendra **5-10 minutes**
4. Une fois termine, une URL temporaire sera visible :
   - Format : `https://main.xxxxx.amplifyapp.com`
   - Cliquez dessus pour tester le site

---

## ACTION 4 : Tester le site (2 min)

1. Cliquer sur l'URL temporaire generee
2. Verifier que le site fonctionne
3. Tester les pages :
   - Page d'accueil
   - Page "Offre Caneco" : `/offre-caneco`
   - Page contact : `/contact`

---

## ACTION 5 : Configurer le domaine (15 min)

### Etape 5.1 : Ajouter le domaine

1. Dans AWS Amplify, menu de gauche, cliquer **"Domain management"**
2. Cliquer **"Add domain"**
3. Entrer : `schemaservices.fr`
4. Cliquer **"Configure domain"**

### Etape 5.2 : Obtenir les enregistrements DNS

1. AWS affichera les enregistrements DNS a creer
2. Il y aura typiquement :
   - Un **Type A** pour `schemaservices.fr`
   - Un **Type CNAME** pour `www.schemaservices.fr`
3. **COPIER ces enregistrements** (vous en aurez besoin)

### Etape 5.3 : Ajouter dans votre registrar

1. Identifier votre registrar DNS (qui gere `schemaservices.fr`)
2. Se connecter a votre registrar
3. Aller dans la section DNS / Zone DNS
4. Ajouter les enregistrements fournis par AWS
5. Sauvegarder

### Etape 5.4 : Attendre la propagation

- Propagation DNS : **24-48 heures**
- Validation SSL : **Quelques heures apres propagation**
- Une fois termine, le site sera accessible sur `schemaservices.fr`

---

## Checklist

- [ ] Repository GitHub cree et code pushe
- [ ] Connecte a AWS Console
- [ ] App Amplify creee
- [ ] GitHub connecte
- [ ] Variables d'environnement configurees
- [ ] Build reussi
- [ ] Site accessible sur URL temporaire
- [ ] Site teste et fonctionnel
- [ ] Domaine ajoute dans Amplify
- [ ] Enregistrements DNS ajoutes
- [ ] Propagation DNS terminee
- [ ] Site accessible sur schemaservices.fr

---

## Depannage rapide

**Build echoue ?**
- Verifier les logs dans Amplify
- Verifier que `npm run build` fonctionne en local
- Verifier les variables d'environnement

**Site ne se charge pas ?**
- Verifier que le build est termine
- Verifier l'URL temporaire
- Verifier les logs

**Domaine ne fonctionne pas ?**
- Verifier les enregistrements DNS (peut prendre 48h)
- Utiliser `nslookup schemaservices.fr` pour verifier
- Verifier que le certificat SSL est valide

---

**Commencez maintenant par executer : `.\scripts\deploy-amplify.ps1`**

