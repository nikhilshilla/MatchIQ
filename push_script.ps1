$remoteUrl = "https://github.com/nikhilshilla/MatchIQ"
$remoteName = "origin"
$branch = "main"

# Check if remote exists
$remotes = git remote
if ($remotes -contains $remoteName) {
    Write-Host "Remote $remoteName exists. Updating URL..."
    git remote set-url $remoteName $remoteUrl
} else {
    Write-Host "Adding remote $remoteName..."
    git remote add $remoteName $remoteUrl
}

# Push
Write-Host "Pushing to $branch..."
git push -u $remoteName $branch
if ($LASTEXITCODE -ne 0) {
    Write-Host "Push to $branch failed. Trying master..."
    $branch = "master"
    git push -u $remoteName $branch
}
