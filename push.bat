@echo off
echo ===================================================
echo 🚀 Envoi automatique de ClipFranceIA vers GitHub...
echo ===================================================
cd /d "C:\Users\herme\ClipFranceIA"

git init
git add .
git commit -m "feat: Version finale ClipFranceIA avec paiement, OTP, securite 5 tentatives IP, responsive mobile et package audit"
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/LE7-crypto/saas-premier-.git
git push -u origin main

echo.
echo ===================================================
echo 🎉 Succes ! Votre code est a jour sur GitHub :
echo https://github.com/LE7-crypto/saas-premier-
echo ===================================================
pause
