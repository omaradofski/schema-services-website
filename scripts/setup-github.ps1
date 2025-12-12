# Script pour push vers GitHub et configurer AWS

Write-Host "Configuration Git et preparation deploiement" -ForegroundColor Cyan
Write-Host ""

$gitPath = "C:\Program Files\Git\cmd\git.exe"

# Verifier le statut
Write-Host "Verification du repository Git..." -ForegroundColor Yellow
& $gitPath status --short

Write-Host ""
Write-Host "Repository Git pret!" -ForegroundColor Green
Write-Host ""

Write-Host "Prochaines etapes:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Creez un repository sur GitHub:" -ForegroundColor White
Write-Host "   https://github.com/new" -ForegroundColor Gray
Write-Host "   Nom: schema-services-website" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Apres creation, executez:" -ForegroundColor White
Write-Host "   git remote add origin https://github.com/VOTRE-USERNAME/schema-services-website.git" -ForegroundColor Gray
Write-Host "   git branch -M main" -ForegroundColor Gray
Write-Host "   git push -u origin main" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Configurez AWS Amplify:" -ForegroundColor White
Write-Host "   https://console.aws.amazon.com/amplify" -ForegroundColor Gray
Write-Host ""

