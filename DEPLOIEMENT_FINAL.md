# Guide de deploiement AWS - Etape par etape avec vos identifiants

## Identifiants AWS

- **Email** : omar.oza.gest@gmail.com
- **Mot de passe** : Omazao_1985162500
- **User type** : Root user

---

## Etape 1 : Creer le repository GitHub (5 min)

1. Aller sur : https://github.com/new
2. Repository name : `schema-services-website`
3. **NE PAS** cocher "Add a README file"
4. Creer le repository
5. Copier l'URL (ex: `https://github.com/VOTRE-USERNAME/schema-services-website.git`)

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
   - User type : **Root user**

---

## Etape 4 : Creer l'app Amplify (10 min)

1. **Aller sur AWS Amplify**
   - Dans la console AWS, chercher "Amplify"
   - Ou directement : https://console.aws.amazon.com/amplify
   - Cliquer "New app" -> "Host web app"

2. **Connecter GitHub**
   - Choisir "GitHub"
   - Cliquer "Authorize" pour autoriser l'acces
   - Selectionner le repository : `schema-services-website`
   - Selectionner la branche : `main`
   - Cliquer "Next"

3. **Configurer le build**
   - Amplify detectera automatiquement Next.js
   - Verifier les parametres (devraient etre corrects automatiquement)
   - Cliquer "Next"

4. **Variables d'environnement**
   - Dans "Environment variables", ajouter :
     - **Key** : `NEXT_PUBLIC_GA_MEASUREMENT_ID`
     - **Value** : `G-LC9WXJ0DW3`
   - Ajouter une deuxieme variable :
     - **Key** : `NEXT_PUBLIC_SITE_URL`
     - **Value** : `https://www.schemaservices.fr`
   - Cliquer "Save and deploy"

5. **Attendre le deploiement**
   - Le build prendra 5-10 minutes
   - Une URL temporaire sera generee (ex: `https://main.xxxxx.amplifyapp.com`)
   - Vous pouvez suivre la progression dans les logs

---

## Etape 5 : Configurer le domaine personnalise (15 min)

1. **Dans AWS Amplify**
   - Aller dans "Domain management" (menu de gauche)
   - Cliquer "Add domain"
   - Entrer : `schemaservices.fr`
   - Cliquer "Configure domain"

2. **Suivre les instructions DNS**
   - Amplify fournira des enregistrements DNS a creer
   - Types d'enregistrements :
     - **Type A** : Pour `schemaservices.fr`
     - **Type CNAME** : Pour `www.schemaservices.fr`

3. **Ajouter les enregistrements dans votre registrar**
   - Aller dans votre registrar DNS actuel
   - Ajouter les enregistrements fournis par Amplify
   - Attendre la propagation (24-48 heures)

4. **Validation SSL**
   - AWS generera automatiquement un certificat SSL
   - La validation peut prendre quelques heures apres la propagation DNS

---

## Checklist

- [ ] Repository GitHub cree
- [ ] Code pushe sur GitHub
- [ ] Connecte a AWS Console
- [ ] App Amplify creee
- [ ] Repository connecte a Amplify
- [ ] Variables d'environnement configurees
- [ ] Build reussi
- [ ] Site accessible sur URL temporaire
- [ ] Domaine configure dans Amplify
- [ ] Enregistrements DNS ajoutes
- [ ] SSL actif
- [ ] Site accessible sur schemaservices.fr

---

**Commencez par creer le repository GitHub, puis suivez les etapes dans l'ordre !**

