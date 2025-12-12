# Script PowerShell pour installer AWS CLI et configurer le deploiement

Write-Host "Installation AWS CLI et configuration deploiement" -ForegroundColor Cyan
Write-Host ""

# Verifier si AWS CLI est installe
$awsInstalled = $false
try {
    $version = aws --version 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "AWS CLI deja installe : $version" -ForegroundColor Green
        $awsInstalled = $true
    }
} catch {
    $awsInstalled = $false
}

if (-not $awsInstalled) {
    Write-Host "Installation de AWS CLI..." -ForegroundColor Yellow
    
    # Telecharger AWS CLI
    $awsCliUrl = "https://awscli.amazonaws.com/AWSCLIV2.msi"
    $downloadPath = "$env:TEMP\AWSCLIV2.msi"
    
    Write-Host "Telechargement depuis AWS..." -ForegroundColor Gray
    try {
        Invoke-WebRequest -Uri $awsCliUrl -OutFile $downloadPath -UseBasicParsing
        Write-Host "Telechargement reussi" -ForegroundColor Green
        
        Write-Host "Installation en cours..." -ForegroundColor Yellow
        Start-Process msiexec.exe -ArgumentList "/i", "`"$downloadPath`"", "/quiet", "/norestart" -Wait
        
        Write-Host "Installation terminee" -ForegroundColor Green
        Write-Host "Redemarrez le terminal et relancez ce script" -ForegroundColor Yellow
        
        # Ajouter au PATH de la session
        $env:Path += ";C:\Program Files\Amazon\AWSCLIV2"
        
    } catch {
        Write-Host "Erreur lors de l'installation" -ForegroundColor Red
        Write-Host "Telechargez manuellement : https://aws.amazon.com/cli/" -ForegroundColor Yellow
        exit 1
    }
}

# Verifier la configuration AWS
Write-Host ""
Write-Host "Verification de la configuration AWS..." -ForegroundColor Yellow

try {
    $identity = aws sts get-caller-identity 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "AWS CLI configure" -ForegroundColor Green
        Write-Host "$identity" -ForegroundColor Gray
    } else {
        Write-Host "AWS CLI non configure" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Configuration necessaire :" -ForegroundColor Cyan
        Write-Host "1. Obtenir les credentials AWS :" -ForegroundColor White
        Write-Host "   - Aller sur : https://console.aws.amazon.com/iam/" -ForegroundColor Gray
        Write-Host "   - Users -> Votre utilisateur -> Security credentials" -ForegroundColor Gray
        Write-Host "   - Create access key" -ForegroundColor Gray
        Write-Host ""
        Write-Host "2. Configurer AWS CLI :" -ForegroundColor White
        Write-Host "   aws configure" -ForegroundColor Gray
        Write-Host "   - AWS Access Key ID : [votre cle]" -ForegroundColor Gray
        Write-Host "   - AWS Secret Access Key : [votre secret]" -ForegroundColor Gray
        Write-Host "   - Default region : eu-west-3" -ForegroundColor Gray
        Write-Host "   - Default output format : json" -ForegroundColor Gray
    }
} catch {
    Write-Host "AWS CLI non configure" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Script termine" -ForegroundColor Green
