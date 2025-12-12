# Script PowerShell pour installer Git et preparer le deploiement

Write-Host "Installation et configuration Git pour deploiement AWS" -ForegroundColor Cyan
Write-Host ""

# Verifier si Git est installe
Write-Host "Verification de Git..." -ForegroundColor Yellow
$gitInstalled = $false

try {
    $null = git --version 2>&1
    if ($LASTEXITCODE -eq 0) {
        $gitVersion = git --version
        Write-Host "OK - Git est deja installe : $gitVersion" -ForegroundColor Green
        $gitInstalled = $true
    }
} catch {
    $gitInstalled = $false
}

if (-not $gitInstalled) {
    Write-Host "ERREUR - Git n'est pas installe" -ForegroundColor Red
    Write-Host ""
    Write-Host "Pour installer Git :" -ForegroundColor Yellow
    Write-Host "   1. Telechargez depuis : https://git-scm.com/download/win" -ForegroundColor White
    Write-Host "   2. Installez avec les options par defaut" -ForegroundColor White
    Write-Host "   3. Redemarrez le terminal" -ForegroundColor White
    Write-Host "   4. Relancez ce script" -ForegroundColor White
    Write-Host ""
    Write-Host "Ou executez manuellement apres installation :" -ForegroundColor Cyan
    Write-Host "   git init" -ForegroundColor White
    Write-Host "   git add ." -ForegroundColor White
    Write-Host "   git commit -m 'Initial commit'" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "Preparation du repository Git..." -ForegroundColor Yellow
    
    # Verifier si Git est deja initialise
    if (Test-Path ".git") {
        Write-Host "OK - Git est deja initialise" -ForegroundColor Green
    } else {
        Write-Host "Initialisation de Git..." -ForegroundColor Yellow
        git init
        if ($LASTEXITCODE -eq 0) {
            Write-Host "OK - Git initialise" -ForegroundColor Green
        }
    }
    
    # Verifier les fichiers non commits
    Write-Host ""
    Write-Host "Verification des fichiers..." -ForegroundColor Yellow
    $status = git status --porcelain 2>&1
    
    if ($status -and $status.Count -gt 0) {
        Write-Host "Ajout des fichiers..." -ForegroundColor Yellow
        git add .
        if ($LASTEXITCODE -eq 0) {
            Write-Host "OK - Fichiers ajoutes" -ForegroundColor Green
        }
        
        Write-Host ""
        Write-Host "Creation du commit..." -ForegroundColor Yellow
        git commit -m "Initial commit - Schema Services website"
        if ($LASTEXITCODE -eq 0) {
            Write-Host "OK - Commit cree" -ForegroundColor Green
        }
    } else {
        Write-Host "OK - Tous les fichiers sont deja commits" -ForegroundColor Green
    }
    
    Write-Host ""
    Write-Host "Prochaines etapes :" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. Creez un repository sur GitHub :" -ForegroundColor White
    Write-Host "   https://github.com/new" -ForegroundColor Gray
    Write-Host "   Nom : schema-services-website" -ForegroundColor Gray
    Write-Host "   Ne PAS cocher 'Initialize with README'" -ForegroundColor Gray
    Write-Host ""
    Write-Host "2. Connectez le repository :" -ForegroundColor White
    Write-Host "   git remote add origin https://github.com/VOTRE-USERNAME/schema-services-website.git" -ForegroundColor Gray
    Write-Host "   git branch -M main" -ForegroundColor Gray
    Write-Host "   git push -u origin main" -ForegroundColor Gray
    Write-Host ""
    Write-Host "3. Configurez AWS Amplify :" -ForegroundColor White
    Write-Host "   https://console.aws.amazon.com/amplify" -ForegroundColor Gray
    Write-Host ""
}

Write-Host ""
Write-Host "Script termine" -ForegroundColor Green
