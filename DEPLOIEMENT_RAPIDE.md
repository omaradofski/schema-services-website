# Deploiement AWS Amplify - RESUME EXECUTIF

## Identifiants

- **AWS Email** : omar.oza.gest@gmail.com
- **AWS Password** : Omazao_1985162500
- **User type** : Root user

---

## 3 ETAPES SIMPLES

### 1. Creer GitHub Repository (5 min)

```bash
# Ouvrir : https://github.com/new
# Nom : schema-services-website
# NE PAS cocher "Add a README file"
```

### 2. Push le code (2 min)

```powershell
.\scripts\setup-github.ps1
```

### 3. Deployer sur AWS (10 min)

1. **Ouvrir** : https://console.aws.amazon.com/amplify
2. **Se connecter** avec vos identifiants
3. **"New app"** -> **"Host web app"**
4. **Connecter GitHub** -> Selectionner `schema-services-website`
5. **Variables d'environnement** :
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-LC9WXJ0DW3`
   - `NEXT_PUBLIC_SITE_URL` = `https://www.schemaservices.fr`
6. **"Save and deploy"**
7. **Attendre 5-10 minutes**

---

## URLs IMPORTANTES

- **GitHub** : https://github.com/new
- **AWS Console** : https://console.aws.amazon.com/
- **AWS Amplify** : https://console.aws.amazon.com/amplify

---

## Documentation

- **Guide detaille** : `DEPLOIEMENT_IMMEDIAT.md`
- **Guide complet** : `DEPLOIEMENT_COMPLET.md`

---

**Commencez maintenant !**
