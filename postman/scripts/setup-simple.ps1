# WL-Menu API Testing Setup
Write-Host "🛠️  Setting up WL-Menu API Testing Environment..." -ForegroundColor Green

# Check Node.js
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found. Please install Node.js first." -ForegroundColor Red
    exit 1
}

# Check npm
try {
    $npmVersion = npm --version
    Write-Host "✅ npm: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm not found." -ForegroundColor Red
    exit 1
}

# Install Newman
Write-Host "`n🧪 Installing Newman..." -ForegroundColor Yellow
try {
    $newmanCheck = newman --version 2>$null
    if ($newmanCheck) {
        Write-Host "✅ Newman already installed: $newmanCheck" -ForegroundColor Green
    } else {
        npm install -g newman
        Write-Host "✅ Newman installed" -ForegroundColor Green
    }
} catch {
    npm install -g newman
    Write-Host "✅ Newman installed" -ForegroundColor Green
}

# Install HTML reporter
Write-Host "`n📄 Installing HTML reporter..." -ForegroundColor Yellow
try {
    npm install -g newman-reporter-html
    Write-Host "✅ HTML reporter installed" -ForegroundColor Green
} catch {
    Write-Host "⚠️  HTML reporter installation failed" -ForegroundColor Yellow
}

# Create directories
Write-Host "`n📁 Creating directories..." -ForegroundColor Yellow
$dirs = @("test-results", "logs")
foreach ($dir in $dirs) {
    if (!(Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
        Write-Host "✅ Created: $dir" -ForegroundColor Green
    } else {
        Write-Host "✅ Exists: $dir" -ForegroundColor Green
    }
}

# Test Newman
Write-Host "`n🔍 Testing Newman..." -ForegroundColor Yellow
try {
    newman --version | Out-Null
    Write-Host "✅ Newman working correctly" -ForegroundColor Green
} catch {
    Write-Host "❌ Newman test failed" -ForegroundColor Red
    exit 1
}

# Success message
Write-Host "`n🎉 Setup completed!" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Yellow
Write-Host "1. Start server: npm start" -ForegroundColor White
Write-Host "2. Run tests: npm run test:api" -ForegroundColor White
Write-Host "3. View reports in test-results/" -ForegroundColor White
