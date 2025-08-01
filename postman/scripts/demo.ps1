# =============================================================================
# DEMO SCRIPT untuk WL-Menu API Testing
# =============================================================================

Write-Host "🎬 WL-Menu API Testing Demo" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green

# Function to check if server is running
function Test-ServerRunning {
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:3000" -Method GET -TimeoutSec 2 -ErrorAction Stop
        return $true
    }
    catch {
        return $false
    }
}

# Function to start server if not running
function Start-ServerIfNeeded {
    if (-not (Test-ServerRunning)) {
        Write-Host "⚠️  Server not running. Starting server..." -ForegroundColor Yellow
        Write-Host "📝 Please run in another terminal: npm start" -ForegroundColor Yellow
        Write-Host "⏸️  Press any key when server is running..." -ForegroundColor Yellow
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
        
        # Check again
        if (-not (Test-ServerRunning)) {
            Write-Host "❌ Server still not running. Please start the server first." -ForegroundColor Red
            exit 1
        }
    }
    Write-Host "✅ Server is running at http://localhost:3000" -ForegroundColor Green
}

# Check prerequisites
Write-Host "`n🔍 Checking prerequisites..." -ForegroundColor Yellow
Start-ServerIfNeeded

# 1. DEMO: Basic Authentication Test
Write-Host "`n🔐 DEMO 1: Authentication Flow" -ForegroundColor Cyan
Write-Host "Testing login → access protected route → logout" -ForegroundColor White

newman run postman/wl-menu-api.postman_collection.json `
    -e postman/wl-menu-development.postman_environment.json `
    --folder "🔐 Authentication" `
    --reporters cli

Write-Host "`n✅ Authentication demo completed!" -ForegroundColor Green
Write-Host "📝 Press any key to continue to next demo..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# 2. DEMO: Menu Operations
Write-Host "`n🍽️ DEMO 2: Menu Operations" -ForegroundColor Cyan
Write-Host "Testing menu retrieval and operations" -ForegroundColor White

newman run postman/wl-menu-api.postman_collection.json `
    -e postman/wl-menu-development.postman_environment.json `
    --folder "🍽️ Menu" `
    --reporters cli

Write-Host "`n✅ Menu demo completed!" -ForegroundColor Green
Write-Host "📝 Press any key to continue to next demo..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# 3. DEMO: Restaurant Workflow
Write-Host "`n🎯 DEMO 3: Restaurant Workflow" -ForegroundColor Cyan
Write-Host "Testing session creation → order placement → order management" -ForegroundColor White

# First login to get auth token
Write-Host "🔑 Getting authentication token..." -ForegroundColor Yellow
newman run postman/wl-menu-api.postman_collection.json `
    -e postman/wl-menu-development.postman_environment.json `
    -r "Login" `
    --reporters cli

# Test sessions
Write-Host "`n🎯 Testing session management..." -ForegroundColor Yellow
newman run postman/wl-menu-api.postman_collection.json `
    -e postman/wl-menu-development.postman_environment.json `
    --folder "🎯 Sessions" `
    --reporters cli

# Test orders
Write-Host "`n🛒 Testing order management..." -ForegroundColor Yellow
newman run postman/wl-menu-api.postman_collection.json `
    -e postman/wl-menu-development.postman_environment.json `
    --folder "🛒 Orders" `
    --reporters cli

Write-Host "`n✅ Restaurant workflow demo completed!" -ForegroundColor Green
Write-Host "📝 Press any key to continue to final demo..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# 4. DEMO: Full API Test with Reports
Write-Host "`n📊 DEMO 4: Full API Test with HTML Report" -ForegroundColor Cyan
Write-Host "Running complete test suite and generating HTML report" -ForegroundColor White

newman run postman/wl-menu-api.postman_collection.json `
    -e postman/wl-menu-development.postman_environment.json `
    --reporters cli,html `
    --reporter-html-export "test-results/demo-report.html"

Write-Host "`n✅ Full API test completed!" -ForegroundColor Green

# 5. Show Results
Write-Host "`n📋 Demo Summary:" -ForegroundColor Yellow
Write-Host "✅ Authentication flow tested" -ForegroundColor Green
Write-Host "✅ Menu operations tested" -ForegroundColor Green  
Write-Host "✅ Restaurant workflow tested" -ForegroundColor Green
Write-Host "✅ Full API test with report generated" -ForegroundColor Green

Write-Host "`n📄 Generated Reports:" -ForegroundColor Yellow
if (Test-Path "test-results/demo-report.html") {
    Write-Host "✅ HTML Report: test-results/demo-report.html" -ForegroundColor Green
    Write-Host "   Open this file in your browser to see detailed results" -ForegroundColor White
}

Write-Host "`n🎉 Demo completed successfully!" -ForegroundColor Green
Write-Host "`n🚀 Next Steps:" -ForegroundColor Yellow
Write-Host "1. Open test-results/demo-report.html in browser" -ForegroundColor White
Write-Host "2. Import collection into Postman for manual testing" -ForegroundColor White  
Write-Host "3. Use npm run test:api commands for automated testing" -ForegroundColor White
Write-Host "4. Set up CI/CD with newman for continuous testing" -ForegroundColor White

Write-Host "`n📚 Available Commands:" -ForegroundColor Yellow
Write-Host "npm run test:api                 - Run all API tests" -ForegroundColor White
Write-Host "npm run test:api:auth            - Test authentication only" -ForegroundColor White
Write-Host "npm run test:api:report          - Generate HTML report" -ForegroundColor White
Write-Host "npm run test:api:performance     - Run performance tests" -ForegroundColor White
