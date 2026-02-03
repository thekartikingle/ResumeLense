# Quick Deployment Script for ResumeLense
# Run this after creating your GitHub repository

# Replace YOUR_GITHUB_USERNAME with your actual username
# Replace YOUR_REPO_NAME with your repository name (e.g., resumelense)

# Example:
# git remote add origin https://github.com/yourusername/resumelense.git

echo "🚀 Deploying ResumeLense to GitHub..."

# Add the deployment guide to git
git add DEPLOYMENT.md
git commit -m "Add deployment guide"

# Instructions
echo ""
echo "✅ Git repository initialized and committed!"
echo ""
echo "📝 Next Steps:"
echo "1. Create a new repository on GitHub: https://github.com/new"
echo "   - Name: resumelense (or your choice)"
echo "   - Description: AI-Powered Resume Analyzer"
echo "   - Visibility: Public"
echo "   - DO NOT initialize with README"
echo ""
echo "2. Run these commands (replace YOUR_USERNAME):"
echo "   git remote add origin https://github.com/YOUR_USERNAME/resumelense.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Your repository will be live at:"
echo "   https://github.com/YOUR_USERNAME/resumelense"
echo ""
echo "📖 See DEPLOYMENT.md for more deployment options (Heroku, Vercel, etc.)"
