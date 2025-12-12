# Script de déploiement AWS - Schema Services

Ce script automatise le déploiement sur AWS Amplify.

## Prérequis

- AWS CLI installé et configuré
- Compte AWS avec accès Amplify
- Repository Git créé et code pushé

## Utilisation

```bash
node scripts/deploy-aws.js
```

## Ce que le script fait

1. Vérifie que le build fonctionne
2. Crée/configure l'app Amplify
3. Configure le domaine
4. Déploie le site


