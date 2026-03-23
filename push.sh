# Push to GitHub

echo "Enter your GitHub Personal Access Token:"
read -r token

git remote set-url origin https://$token@github.com/MuhamedSaber1990/HASAR_ACADEMY.git
git push -u origin main

echo ""
echo "Push complete!"
