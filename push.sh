#!/bin/bash
echo "==================================================="
echo "🚀 Envoi automatique de ClipFranceIA vers GitHub..."
echo "==================================================="
cd "C:/Users/herme/ClipFranceIA"

git init
git add .
git commit -m "feat: ClipFranceIA SaaS complet avec paiement, verification OTP et securite maximale"
git branch -M main
git remote remove origin 2>/dev/null
git remote add origin https://github.com/LE7-crypto/saas-premier-.git
git push -u origin main

echo ""
echo "==================================================="
echo "🎉 Succès ! Votre code est à jour sur GitHub :"
echo "https://github.com/LE7-crypto/saas-premier-"
echo "==================================================="
