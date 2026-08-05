@echo off
cd /d "C:\Users\herme\ClipFranceIA"
git init
git add .
git commit -m "feat: ClipFranceIA SaaS avec abonnement 199.99, Studio IA, contact et authentification"
git branch -M main
git remote add origin https://github.com/LE7-crypto/saas-premier-.git
git push -u origin main
