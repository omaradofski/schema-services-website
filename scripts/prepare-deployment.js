const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Préparation du déploiement AWS Amplify...\n');

// Vérifier que le build fonctionne
console.log('📦 Vérification du build...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Build réussi\n');
} catch (error) {
  console.error('❌ Erreur lors du build');
  process.exit(1);
}

// Vérifier Git
console.log('🔍 Vérification Git...');
try {
  execSync('git --version', { stdio: 'pipe' });
  const gitStatus = execSync('git status --porcelain', { encoding: 'utf-8' });
  
  if (gitStatus.trim()) {
    console.log('⚠️  Des fichiers non commités détectés');
    console.log('💡 Conseil : Committez vos changements avant de déployer\n');
  } else {
    console.log('✅ Repository Git propre\n');
  }
} catch (error) {
  console.log('⚠️  Git non initialisé ou non disponible');
  console.log('💡 Initialisez Git avec : git init\n');
}

// Créer le fichier amplify.yml si nécessaire
const amplifyYmlPath = path.join(__dirname, '..', 'amplify.yml');
if (!fs.existsSync(amplifyYmlPath)) {
  console.log('📝 Création du fichier amplify.yml...');
  const amplifyConfig = `version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
`;
  fs.writeFileSync(amplifyYmlPath, amplifyConfig);
  console.log('✅ Fichier amplify.yml créé\n');
}

// Instructions
console.log('📋 Instructions pour déployer sur AWS Amplify :\n');
console.log('1. Créez un repository Git (GitHub, GitLab, Bitbucket)');
console.log('2. Push votre code :');
console.log('   git remote add origin <URL_DU_REPO>');
console.log('   git push -u origin main\n');
console.log('3. Dans AWS Console :');
console.log('   - Allez sur https://console.aws.amazon.com/amplify');
console.log('   - Cliquez sur "New app" → "Host web app"');
console.log('   - Connectez votre repository Git');
console.log('   - Amplify détectera automatiquement Next.js');
console.log('   - Ajoutez les variables d\'environnement :');
console.log('     NEXT_PUBLIC_GA_MEASUREMENT_ID=G-LC9WXJ0DW3');
console.log('     NEXT_PUBLIC_SITE_URL=https://www.schemaservices.fr');
console.log('   - Cliquez sur "Save and deploy"\n');
console.log('4. Configurez le domaine personnalisé :');
console.log('   - Dans Amplify → Domain management');
console.log('   - Ajoutez schemaservices.fr');
console.log('   - Suivez les instructions DNS\n');
console.log('✅ Le site sera déployé automatiquement !\n');

console.log('📚 Guide complet : docs/GUIDE_DEPLOIEMENT_AWS.md\n');


