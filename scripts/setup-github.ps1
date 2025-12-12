# Script pour créer le repository GitHub et push le code

Write-Host "🚀 Configuration GitHub pour Schema Services" -ForegroundColor Cyan
Write-Host ""

# Vérifier Git
$env:Path += ";C:\Program Files\Git\cmd"
try {
    $version = git --version
    Write-Host "✅ Git disponible : $version" -ForegroundColor Green
} catch {
    Write-Host "❌ Git non trouvé" -ForegroundColor Red
    exit 1
}

# Vérifier le repository
if (-not (Test-Path ".git")) {
    Write-Host "❌ Repository Git non initialisé" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📋 Instructions pour créer le repository GitHub :" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Aller sur : https://github.com/new" -ForegroundColor White
Write-Host "2. Remplir :" -ForegroundColor White
Write-Host "   - Repository name : schema-services-website" -ForegroundColor Gray
Write-Host "   - Description : Site web Schema Services - Migration Odoo vers AWS" -ForegroundColor Gray
Write-Host "   - Public ou Private (votre choix)" -ForegroundColor Gray
Write-Host "   - NE PAS cocher 'Add a README file'" -ForegroundColor Gray
Write-Host "3. Cliquer 'Create repository'" -ForegroundColor White
Write-Host ""
Write-Host "4. Après création, entrez l'URL de votre repository :" -ForegroundColor Yellow
Write-Host "   Format : https://github.com/VOTRE-USERNAME/schema-services-website.git" -ForegroundColor Gray
Write-Host ""

$repoUrl = Read-Host "URL du repository GitHub"

if ($repoUrl) {
    Write-Host ""
    Write-Host "🔗 Connexion au repository..." -ForegroundColor Yellow
    
    # Vérifier si remote existe déjà
    $existingRemote = git remote get-url origin 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "⚠️  Remote 'origin' existe déjà : $existingRemote" -ForegroundColor Yellow
        $replace = Read-Host "Remplacer ? (o/n)"
        if ($replace -eq "o" -or $replace -eq "O") {
            git remote remove origin
        } else {
            Write-Host "Annulé" -ForegroundColor Yellow
            exit 0
        }
    }
    
    git remote add origin $repoUrl
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Remote ajouté" -ForegroundColor Green
    }
    
    Write-Host ""
    Write-Host "📤 Push du code..." -ForegroundColor Yellow
    git branch -M main
    git push -u origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Code pushé avec succès !" -ForegroundColor Green
        Write-Host ""
        Write-Host "🎯 Prochaine étape : Configurer AWS Amplify" -ForegroundColor Cyan
        Write-Host "   https://console.aws.amazon.com/amplify" -ForegroundColor Gray
    } else {
        Write-Host ""
        Write-Host "❌ Erreur lors du push" -ForegroundColor Red
        Write-Host "💡 Vérifiez vos credentials GitHub" -ForegroundColor Yellow
    }
} else {
    Write-Host "Annulé" -ForegroundColor Yellow
}
