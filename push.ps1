Write-Host "===================================================" -ForegroundColor Cyan
Write-Host "🚀 Envoi automatique de ClipFranceIA vers GitHub..." -ForegroundColor Cyan
Write-Host "===================================================" -ForegroundColor Cyan

Set-Location "C:\Users\herme\ClipFranceIA"
git init
git add .
git commit -m "feat: ClipFranceIA SaaS complet avec paiement, verification OTP et securite maximale"
git branch -M main
git remote remove origin 2>$null
git remote add origin https://github.com/LE7-crypto/saas-premier-.git
git push -u origin main

Write-Host ""
Write-Host "===================================================" -ForegroundColor Green
Write-Host "🎉 Succes ! Votre code est a jour sur GitHub :" -ForegroundColor Green
Write-Host "https://github.com/LE7-crypto/saas-premier-" -ForegroundColor Yellow
Write-Host "===================================================" -ForegroundColor Green
