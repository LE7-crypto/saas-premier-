@echo off
cd /d "C:\Users\herme\ClipFranceIA"
git init
git add .
git commit -m "fix: Selection dynamique des forfaits et refonte responsive mobile"
git branch -M main
git remote add origin https://github.com/LE7-crypto/saas-premier-.git
git push -u origin main
