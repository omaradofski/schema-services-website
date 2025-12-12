@echo off
echo 🚀 Installation et configuration Git pour déploiement AWS
echo.

REM Vérifier si Git est installé
where git >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo ✅ Git est déjà installé
    git --version
    echo.
    echo 📋 Préparation du repository Git...
    echo.
    
    REM Vérifier si Git est initialisé
    if exist ".git" (
        echo ✅ Git est déjà initialisé
    ) else (
        echo 🔧 Initialisation de Git...
        git init
        echo ✅ Git initialisé
    )
    
    echo.
    echo 📦 Ajout des fichiers...
    git add .
    echo ✅ Fichiers ajoutés
    
    echo.
    echo 💾 Création du commit...
    git commit -m "Initial commit - Schema Services website"
    echo ✅ Commit créé
    
    echo.
    echo 🎯 Prochaines étapes :
    echo.
    echo 1. Créez un repository sur GitHub :
    echo    https://github.com/new
    echo    Nom : schema-services-website
    echo    Ne PAS cocher 'Initialize with README'
    echo.
    echo 2. Connectez le repository :
    echo    git remote add origin https://github.com/VOTRE-USERNAME/schema-services-website.git
    echo    git branch -M main
    echo    git push -u origin main
    echo.
    echo 3. Configurez AWS Amplify :
    echo    https://console.aws.amazon.com/amplify
    echo.
    
) else (
    echo ❌ Git n'est pas installé
    echo.
    echo 📥 Téléchargement de Git...
    echo.
    echo 💡 Téléchargez Git depuis : https://git-scm.com/download/win
    echo.
    echo Après installation, redémarrez le terminal et relancez ce script.
    echo.
    pause
)

echo.
echo ✅ Script terminé
pause


