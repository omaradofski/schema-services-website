# Script pour push vers GitHub et configurer AWS

Write-Host "Preparation du deploiement..." -ForegroundColor Cyan
Write-Host ""

# Verifier Git
$gitPath = "C:\Program Files\Git\cmd\git.exe"
if (-not (Test-Path $gitPath)) {
    Write-Host "ERREUR - Git non trouve" -ForegroundColor Red
    exit 1
}

# Verifier le statut
Write-Host "Verification du repository Git..." -ForegroundColor Yellow
$status = & $gitPath status --porcelain

if ($status) {
    Write-Host "Ajout des fichiers..." -ForegroundColor Yellow
    & $gitPath add .
    & $gitPath commit -m "Initial commit - Schema Services website"
    Write-Host "OK - Commit cree" -ForegroundColor Green
} else {
    Write-Host "OK - Repository a jour" -ForegroundColor Green
}

Write-Host ""
Write-Host "Prochaines etapes :" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Creez un repository sur GitHub :" -ForegroundColor White
Write-Host "   https://github.com/new" -ForegroundColor Gray
Write-Host "   Nom : schema-services-website" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Apres creation, executez :" -ForegroundColor White
Write-Host "   git remote add origin https://github.com/VOTRE-USERNAME/schema-services-website.git" -ForegroundColor Gray
Write-Host "   git branch -M main" -ForegroundColor Gray
Write-Host "   git push -u origin main" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Configurez AWS Amplify :" -ForegroundColor White
Write-Host "   https://console.aws.amazon.com/amplify" -ForegroundColor Gray
Write-Host ""
