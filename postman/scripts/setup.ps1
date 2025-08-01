# =============================================================================
# SETUP SCRIPT untuk WL-Menu API Testing Tools
# =============================================================================

Write-Host "🛠️  Setting up WL-Menu API Testing Environment..." -ForegroundColor Green

# 1. Check if Node.js is installed
Write-Host "`n📦 Checking Node.js installation..." -ForegroundColor Yellow

try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js is installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed. Please install Node.js first:" -ForegroundColor Red
    Write-Host "   https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# 2. Check if npm is available
try {
    $npmVersion = npm --version
    Write-Host "✅ npm is available: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm is not available" -ForegroundColor Red
    exit 1
}

# 3. Install Newman globally
Write-Host "`n🧪 Installing Newman CLI tool..." -ForegroundColor Yellow

try {
    # Check if Newman is already installed
    $newmanVersion = newman --version 2>$null
    if ($newmanVersion) {
        Write-Host "✅ Newman is already installed: $newmanVersion" -ForegroundColor Green
    } else {
        Write-Host "📥 Installing Newman globally..." -ForegroundColor Yellow
        npm install -g newman
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Newman installed successfully" -ForegroundColor Green
        } else {
            Write-Host "❌ Failed to install Newman" -ForegroundColor Red
            exit 1
        }
    }
} catch {
    Write-Host "📥 Installing Newman globally..." -ForegroundColor Yellow
    npm install -g newman
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Newman installed successfully" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to install Newman" -ForegroundColor Red
        exit 1
    }
}

# 4. Install Newman HTML reporter
Write-Host "`n📄 Installing Newman HTML reporter..." -ForegroundColor Yellow

try {
    npm install -g newman-reporter-html
    Write-Host "✅ Newman HTML reporter installed" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Could not install HTML reporter, using default" -ForegroundColor Yellow
}

# 5. Create necessary directories
Write-Host "`n📁 Creating test directories..." -ForegroundColor Yellow

$directories = @(
    "test-results",
    "postman/scripts",
    "logs"
)

foreach ($dir in $directories) {
    if (!(Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force
        Write-Host "✅ Created directory: $dir" -ForegroundColor Green
    } else {
        Write-Host "✅ Directory exists: $dir" -ForegroundColor Green
    }
}

# 6. Make scripts executable (Windows)
Write-Host "`n🔧 Setting up script permissions..." -ForegroundColor Yellow

$scriptFiles = @(
    "postman/scripts/run-tests.ps1"
)

foreach ($script in $scriptFiles) {
    if (Test-Path $script) {
        # Set execution policy for the script
        Unblock-File -Path $script
        Write-Host "✅ Script executable: $script" -ForegroundColor Green
    }
}

# 7. Test Newman installation
Write-Host "`n🔍 Testing Newman installation..." -ForegroundColor Yellow

try {
    $newmanHelp = newman --help
    Write-Host "✅ Newman is working correctly" -ForegroundColor Green
} catch {
    Write-Host "❌ Newman installation test failed" -ForegroundColor Red
    exit 1
}

# 8. Check if API server dependencies are installed
Write-Host "`n📦 Checking API server dependencies..." -ForegroundColor Yellow

if (Test-Path "package.json") {
    if (Test-Path "node_modules") {
        Write-Host "✅ Dependencies are installed" -ForegroundColor Green
    } else {
        Write-Host "📥 Installing API server dependencies..." -ForegroundColor Yellow
        npm install
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Dependencies installed successfully" -ForegroundColor Green
        } else {
            Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
        }
    }
} else {
    Write-Host "⚠️  package.json not found in current directory" -ForegroundColor Yellow
}

# 9. Setup complete message
Write-Host "`n🎉 Setup completed successfully!" -ForegroundColor Green
Write-Host "`n📋 Next steps:" -ForegroundColor Yellow
Write-Host "1. Start your API server: npm start" -ForegroundColor White
Write-Host "2. Import Postman collection: postman/wl-menu-api.postman_collection.json" -ForegroundColor White
Write-Host "3. Import Postman environment: postman/wl-menu-development.postman_environment.json" -ForegroundColor White
Write-Host "4. Run tests manually in Postman or use Newman CLI" -ForegroundColor White
Write-Host "5. Run automated tests: .\postman\scripts\run-tests.ps1" -ForegroundColor White

Write-Host "`n🛠️  Available commands:" -ForegroundColor Yellow
Write-Host "- newman run <collection> -e <environment>" -ForegroundColor White
Write-Host "- .\postman\scripts\run-tests.ps1" -ForegroundColor White
Write-Host "- npm run test:api (if added to package.json)" -ForegroundColor White

Write-Host "`n📚 Documentation:" -ForegroundColor Yellow
Write-Host "- Postman scripts: .\postman\scripts\README.md" -ForegroundColor White
Write-Host "- Test results: .\test-results\README.md" -ForegroundColor White
