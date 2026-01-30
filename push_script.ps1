try {
    Write-Host "Removing existing origin..."
    git remote remove origin
} catch {
    Write-Host "No existing origin to remove."
}

Write-Host "Adding new origin..."
git remote add origin https://github.com/nikhilshilla/MatchIQ

Write-Host "Adding files..."
git add .

Write-Host "Committing..."
git commit -m "Project update"

Write-Host "Renaming branch to main..."
git branch -M main

Write-Host "Pushing..."
git push -u origin main
