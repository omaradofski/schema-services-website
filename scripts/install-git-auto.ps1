# Script d'installation Git automatique
$ErrorActionPreference = "Stop"

Write-Host "Telechargement de Git..." -ForegroundColor Yellow

$gitUrl = "https://github.com/git-for-windows/git/releases/download/v2.43.0.windows.1/Git-2.43.0-64-bit.exe"
$downloadPath = "$env:TEMP\GitInstaller.exe"

try {
    Write-Host "Telechargement depuis GitHub..." -ForegroundColor Cyan
    Invoke-WebRequest -Uri $gitUrl -OutFile $downloadPath -UseBasicParsing
    Write-Host "Telechargement termine: $downloadPath" -ForegroundColor Green
    
    Write-Host ""
    Write-Host "Lancement de l'installateur en mode silencieux..." -ForegroundColor Yellow
    Write-Host "Cela peut prendre quelques minutes..." -ForegroundColor Gray
    
    $process = Start-Process -FilePath $downloadPath -ArgumentList "/VERYSILENT", "/NORESTART", "/NOCANCEL", "/SP-", "/CLOSEAPPLICATIONS", "/RESTARTAPPLICATIONS", "/COMPONENTS=icons,ext\shellhere,assoc,assoc_sh" -Wait -PassThru
    
    if ($process.ExitCode -eq 0) {
        Write-Host "Installation terminee avec succes!" -ForegroundColor Green
        Write-Host ""
        Write-Host "Mise a jour du PATH..." -ForegroundColor Yellow
        
        # Ajouter Git au PATH de la session actuelle
        $gitPath = "C:\Program Files\Git\cmd"
        if (Test-Path $gitPath) {
            $env:Path += ";$gitPath"
            Write-Host "Git ajoute au PATH de la session" -ForegroundColor Green
        }
        
        Write-Host ""
        Write-Host "Verification de l'installation..." -ForegroundColor Yellow
        Start-Sleep -Seconds 2
        
        try {
            $version = & "$gitPath\git.exe" --version
            Write-Host "OK - Git installe: $version" -ForegroundColor Green
            return $true
        } catch {
            Write-Host "Git installe mais necessite un redemarrage du terminal" -ForegroundColor Yellow
            Write-Host "Redemarrez le terminal et executez: git --version" -ForegroundColor Cyan
            return $false
        }
    } else {
        Write-Host "Erreur lors de l'installation. Code: $($process.ExitCode)" -ForegroundColor Red
        return $false
    }
} catch {
    Write-Host "Erreur: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Installation manuelle necessaire:" -ForegroundColor Yellow
    Write-Host "1. Telechargez depuis: https://git-scm.com/download/win" -ForegroundColor White
    Write-Host "2. Installez avec les options par defaut" -ForegroundColor White
    Write-Host "3. Redemarrez le terminal" -ForegroundColor White
    return $false
}


