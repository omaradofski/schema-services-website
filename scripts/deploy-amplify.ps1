# Script de deploiement AWS Amplify automatique

Write-Host "Deploiement AWS Amplify - Schema Services" -ForegroundColor Cyan
Write-Host ""

# Verifier Git
$env:Path += ";C:\Program Files\Git\cmd"
try {
    $gitVersion = git --version
    Write-Host "Git : $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "Git non trouve" -ForegroundColor Red
    exit 1
}

# Verifier le repository
$remoteUrl = git remote get-url origin 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "Repository GitHub non configure" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "ETAPE 1 : Creer le repository GitHub" -ForegroundColor Cyan
    Write-Host "1. Aller sur : https://github.com/new" -ForegroundColor White
    Write-Host "2. Nom : schema-services-website" -ForegroundColor Gray
    Write-Host "3. NE PAS cocher 'Add a README file'" -ForegroundColor Gray
    Write-Host "4. Creer le repository" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Ensuite, executez :" -ForegroundColor Yellow
    Write-Host "  .\scripts\setup-github.ps1" -ForegroundColor White
    Write-Host ""
    exit 0
} else {
    Write-Host "Repository GitHub : $remoteUrl" -ForegroundColor Green
}

# Verifier que le code est pushe
$branchStatus = git status -sb 2>&1
if ($branchStatus -match "ahead") {
    Write-Host ""
    Write-Host "Code non pushe sur GitHub" -ForegroundColor Yellow
    Write-Host "Push en cours..." -ForegroundColor Yellow
    git push -u origin master 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Code pushe avec succes" -ForegroundColor Green
    } else {
        Write-Host "Erreur lors du push" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "Code a jour sur GitHub" -ForegroundColor Green
}

Write-Host ""
Write-Host "ETAPE 2 : Configuration AWS Amplify" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Ouvrir AWS Console : https://console.aws.amazon.com/" -ForegroundColor White
Write-Host "   Email : omar.oza.gest@gmail.com" -ForegroundColor Gray
Write-Host "   Mot de passe : Omazao_1985162500" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Aller sur Amplify : https://console.aws.amazon.com/amplify" -ForegroundColor White
Write-Host ""
Write-Host "3. Cliquer 'New app' -> 'Host web app'" -ForegroundColor White
Write-Host ""
Write-Host "4. Connecter GitHub :" -ForegroundColor White
Write-Host "   - Choisir 'GitHub'" -ForegroundColor Gray
Write-Host "   - Autoriser l'acces" -ForegroundColor Gray
Write-Host "   - Selectionner : schema-services-website" -ForegroundColor Gray
Write-Host "   - Branche : master (ou main)" -ForegroundColor Gray
Write-Host ""
Write-Host "5. Configurer les variables d'environnement :" -ForegroundColor White
Write-Host "   - NEXT_PUBLIC_GA_MEASUREMENT_ID = G-LC9WXJ0DW3" -ForegroundColor Gray
Write-Host "   - NEXT_PUBLIC_SITE_URL = https://www.schemaservices.fr" -ForegroundColor Gray
Write-Host ""
Write-Host "6. Cliquer 'Save and deploy'" -ForegroundColor White
Write-Host ""
Write-Host "Le build prendra 5-10 minutes" -ForegroundColor Yellow
Write-Host ""

