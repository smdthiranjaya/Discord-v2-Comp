# Discord Components V2 Boilerplate - GitHub Publishing Script
# Run this script to publish your repository to GitHub

Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  Discord Components V2 - GitHub Setup" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Get GitHub username
Write-Host "Step 1: GitHub Username" -ForegroundColor Yellow
$username = Read-Host "Enter your GitHub username"

# Step 2: Repository name
$repoName = "discord-components-v2-boilerplate"
Write-Host ""
Write-Host "Repository name: $repoName" -ForegroundColor Green

# Step 3: Instructions
Write-Host ""
Write-Host "Step 2: Create GitHub Repository" -ForegroundColor Yellow
Write-Host "1. Go to: https://github.com/new" -ForegroundColor White
Write-Host "2. Repository name: $repoName" -ForegroundColor White
Write-Host "3. Description: Complete Discord Components V2 boilerplate with all interactive elements" -ForegroundColor White
Write-Host "4. Set to PUBLIC" -ForegroundColor Green
Write-Host "5. DO NOT initialize with README" -ForegroundColor Red
Write-Host "6. Click 'Create repository'" -ForegroundColor White
Write-Host ""

$continue = Read-Host "Have you created the repository? (yes/no)"

if ($continue -eq "yes") {
    Write-Host ""
    Write-Host "Step 3: Pushing to GitHub..." -ForegroundColor Yellow
    
    # Add remote
    $remoteUrl = "https://github.com/$username/$repoName.git"
    Write-Host "Adding remote: $remoteUrl" -ForegroundColor Cyan
    git remote add origin $remoteUrl
    
    # Push to GitHub
    Write-Host "Pushing to main branch..." -ForegroundColor Cyan
    git push -u origin main
    
    Write-Host ""
    Write-Host "================================================" -ForegroundColor Green
    Write-Host "  SUCCESS! Repository Published!" -ForegroundColor Green
    Write-Host "================================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your repository: https://github.com/$username/$repoName" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Next Steps:" -ForegroundColor Yellow
    Write-Host "1. Go to your repository settings" -ForegroundColor White
    Write-Host "2. Add these topics/tags:" -ForegroundColor White
    Write-Host "   discord, discord-bot, discordjs, components-v2, boilerplate," -ForegroundColor Gray
    Write-Host "   template, javascript, nodejs, slash-commands, beginner-friendly" -ForegroundColor Gray
    Write-Host "3. Enable Issues and Discussions in Settings > General" -ForegroundColor White
    Write-Host "4. Update README badges with your username" -ForegroundColor White
    Write-Host ""
    Write-Host "Share your repo and get stars! ⭐" -ForegroundColor Green
    
} else {
    Write-Host ""
    Write-Host "Please create the repository first, then run this script again." -ForegroundColor Yellow
}
