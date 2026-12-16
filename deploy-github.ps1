# GitHub Pages Deployment Script
# Run this script to deploy to GitHub Pages

Write-Host "🚀 Deploying Pranav Portfolio to GitHub Pages..." -ForegroundColor Green

# Check if git repo exists
if (-not (Test-Path ".git")) {
    Write-Host "📦 Initializing Git repository..." -ForegroundColor Yellow
    git init
    git add .
    git commit -m "Initial commit: Pranav Cricket Portfolio"
}

Write-Host ""
Write-Host "⚠️  NEXT STEPS:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Go to: https://github.com/new" -ForegroundColor White
Write-Host "2. Create a repository named: pranav-portfolio" -ForegroundColor White
Write-Host "3. Copy your repository URL" -ForegroundColor White
Write-Host ""
Write-Host "4. Run these commands:" -ForegroundColor Yellow
Write-Host "   git remote add origin https://github.com/YOUR-USERNAME/pranav-portfolio.git" -ForegroundColor Gray
Write-Host "   git branch -M main" -ForegroundColor Gray
Write-Host "   git push -u origin main" -ForegroundColor Gray
Write-Host ""
Write-Host "5. Enable GitHub Pages:" -ForegroundColor Yellow
Write-Host "   - Go to repo Settings → Pages" -ForegroundColor Gray
Write-Host "   - Branch: main → / (root) → Save" -ForegroundColor Gray
Write-Host ""
Write-Host "✅ Your site will be live at: https://YOUR-USERNAME.github.io/pranav-portfolio/" -ForegroundColor Green
