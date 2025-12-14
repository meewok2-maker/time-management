# Time Management App Setup Script
# This script helps set up the development environment

Write-Host "Setting up Time Management App..." -ForegroundColor Green

# Add Node.js to PATH for this session
$nodePath = "C:\Program Files\nodejs"
if (Test-Path $nodePath) {
    $env:PATH += ";$nodePath"
    Write-Host "✓ Node.js path added to session" -ForegroundColor Green
} else {
    Write-Host "✗ Node.js not found at $nodePath" -ForegroundColor Red
    exit 1
}

# Check Node.js
Write-Host "`nChecking Node.js installation..." -ForegroundColor Yellow
$nodeVersion = & "$nodePath\node.exe" --version
Write-Host "Node.js version: $nodeVersion" -ForegroundColor Cyan

# Check npm
Write-Host "`nChecking npm..." -ForegroundColor Yellow
$npmVersion = & "$nodePath\npm.cmd" --version
Write-Host "npm version: $npmVersion" -ForegroundColor Cyan

# Install dependencies
Write-Host "`nInstalling dependencies..." -ForegroundColor Yellow
& "$nodePath\npm.cmd" install

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n✓ Setup complete!" -ForegroundColor Green
    Write-Host "`nTo start the development server, run:" -ForegroundColor Yellow
    Write-Host "  npm.cmd run dev" -ForegroundColor Cyan
} else {
    Write-Host "`n✗ Installation failed. Please check the errors above." -ForegroundColor Red
}

