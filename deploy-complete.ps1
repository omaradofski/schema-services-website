# Script de deploiement complet
$ErrorActionPreference = "Continue"

Write-Host "Deploiement Schema Services - Configuration complete" -ForegroundColor Cyan
Write-Host ""

# Ajouter Git au PATH
$env:Path += ";C:\Program Files\Git\cmd"

# Verifier Git
Write-Host "Verification de Git..." -ForegroundColor Yellow
try {
    $gitVersion = & "C:\Program Files\Git\cmd\git.exe" --version
    Write-Host "OK - Git disponible: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "ERREUR - Git non trouve" -ForegroundColor Red
    exit 1
}

# Verifier si Git est initialise
Write-Host ""
Write-Host "Verification du repository Git..." -ForegroundColor Yellow
if (Test-Path ".git") {
    Write-Host "OK - Git deja initialise" -ForegroundColor Green
} else {
    Write-Host "Initialisation de Git..." -ForegroundColor Yellow
    & "C:\Program Files\Git\cmd\git.exe" init
    & "C:\Program Files\Git\cmd\git.exe" config user.name "Schema Services"
    & "C:\Program Files\Git\cmd\git.exe" config user.email "contact@schemaservices.fr"
    Write-Host "OK - Git initialise" -ForegroundColor Green
}

# Ajouter les fichiers
Write-Host ""
Write-Host "Ajout des fichiers..." -ForegroundColor Yellow
& "C:\Program Files\Git\cmd\git.exe" add .
Write-Host "OK - Fichiers ajoutes" -ForegroundColor Green

# Verifier s'il y a des changements a commiter
$status = & "C:\Program Files\Git\cmd\git.exe" status --porcelain
if ($status) {
    Write-Host ""
    Write-Host "Creation du commit..." -ForegroundColor Yellow
    & "C:\Program Files\Git\cmd\git.exe" commit -m "Initial commit - Schema Services website - Migration Odoo vers AWS"
    Write-Host "OK - Commit cree" -ForegroundColor Green
} else {
    Write-Host "OK - Tous les fichiers sont deja commits" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Repository Git pret!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Afficher le statut
Write-Host "Statut du repository:" -ForegroundColor Yellow
& "C:\Program Files\Git\cmd\git.exe" status

Write-Host ""
Write-Host "Prochaines etapes:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Creez un repository sur GitHub:" -ForegroundColor White
Write-Host "   https://github.com/new" -ForegroundColor Gray
Write-Host "   Nom: schema-services-website" -ForegroundColor Gray
Write-Host "   Ne PAS cocher 'Initialize with README'" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Connectez le repository:" -ForegroundColor White
Write-Host "   git remote add origin https://github.com/VOTRE-USERNAME/schema-services-website.git" -ForegroundColor Gray
Write-Host "   git branch -M main" -ForegroundColor Gray
Write-Host "   git push -u origin main" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Configurez AWS Amplify:" -ForegroundColor White
Write-Host "   https://console.aws.amazon.com/amplify" -ForegroundColor Gray
Write-Host "   Email: omar.oza.gest@gmail.com" -ForegroundColor Gray
Write-Host "   Creer app -> Connecter GitHub -> Deployer" -ForegroundColor Gray
Write-Host ""

Write-Host "Script termine!" -ForegroundColor Green
