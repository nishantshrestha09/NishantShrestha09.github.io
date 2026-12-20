# Nishant Shrestha portfolio -> GitHub Pages deploy script
# Run only AFTER: gh auth login   (once, in PowerShell)
$ErrorActionPreference = "Continue"
Set-Location -LiteralPath $PSScriptRoot
$env:Path = "$env:Path;C:\Program Files\GitHub CLI"

Write-Host "Checking GitHub login..." -ForegroundColor Cyan
gh auth status
if ($LASTEXITCODE -ne 0) {
    Write-Host "Not logged in. Opening GitHub login - follow browser steps, then run this script again." -ForegroundColor Yellow
    gh auth login -h github.com -p https --web
    if ($LASTEXITCODE -ne 0) { return }
}

Write-Host "Creating repo (if needed) + pushing..." -ForegroundColor Cyan
gh repo view NishantShrestha09/NishantShrestha09.github.io *> $null
if ($LASTEXITCODE -ne 0) {
    gh repo create NishantShrestha09.github.io --public --source . --remote origin --push
} else {
    if (-not (git remote)) { git remote add origin https://github.com/NishantShrestha09/NishantShrestha09.github.io.git }
    git push -u origin main
}

Write-Host "Enabling GitHub Pages (main branch, root)..." -ForegroundColor Cyan
$body = '{"source":{"branch":"main","path":"/"}}'
$body | gh api -X POST repos/NishantShrestha09/NishantShrestha09.github.io/pages --input - 2>$null

Write-Host "Waiting for site to come live..." -ForegroundColor Cyan
for ($i = 1; $i -le 24; $i++) {
    Start-Sleep -Seconds 5
    try {
        $r = Invoke-WebRequest -UseBasicParsing -Uri "https://nishantshrestha09.github.io/" -TimeoutSec 10
        if ($r.StatusCode -eq 200) {
            Write-Host "LIVE: https://nishantshrestha09.github.io" -ForegroundColor Green
            break
        }
    } catch { Write-Host "  attempt $i : not live yet..." }
}
Write-Host "Done. Open https://nishantshrestha09.github.io in browser."
