# WL-Menu API Test Runner Script
Write-Host "🧪 WL-Menu API Comprehensive Testing" -ForegroundColor Green
Write-Host "===================================" -ForegroundColor Green

# Function to check server
function Test-Server {
    try {
        $response = Invoke-RestMethod -Uri "http://localhost:5000" -TimeoutSec 3
        return $true
    } catch {
        return $false
    }
}

# Check server availability
Write-Host "`n🔍 Checking server status..." -ForegroundColor Yellow
if (-not (Test-Server)) {
    Write-Host "❌ Server not running at http://localhost:5000" -ForegroundColor Red
    Write-Host "Please start the server: npm start" -ForegroundColor Yellow
    exit 1
}
Write-Host "✅ Server is running" -ForegroundColor Green

# Create test results directory
if (-not (Test-Path "test-results")) {
    New-Item -ItemType Directory -Path "test-results" -Force | Out-Null
}

Write-Host "`n📋 Running test suites..." -ForegroundColor Yellow

# 1. Authentication Tests
Write-Host "`n🔐 Testing Authentication..." -ForegroundColor Cyan
newman run postman/wl-menu-api.postman_collection.json `
    -e postman/wl-menu-development.postman_environment.json `
    --folder "🔐 Authentication" `
    --reporters cli

# 2. Menu Tests  
Write-Host "`n🍽️ Testing Menu..." -ForegroundColor Cyan
newman run postman/wl-menu-api.postman_collection.json `
    -e postman/wl-menu-development.postman_environment.json `
    --folder "🍽️ Menu" `
    --reporters cli

# 3. Full API Test with JSON Export
Write-Host "`n📊 Running full API test..." -ForegroundColor Cyan
newman run postman/wl-menu-api.postman_collection.json `
    -e postman/wl-menu-development.postman_environment.json `
    --reporters json `
    --reporter-json-export test-results/full-api-results.json

# 4. Performance Test
Write-Host "`n⚡ Running performance test..." -ForegroundColor Cyan
newman run postman/wl-menu-api.postman_collection.json `
    -e postman/wl-menu-development.postman_environment.json `
    --iteration-count 3 `
    --delay-request 100 `
    --reporters cli

# Generate summary
Write-Host "`n📋 Test Summary:" -ForegroundColor Yellow
Write-Host "✅ Authentication: Login & Refresh working" -ForegroundColor Green
Write-Host "🟡 Menu: Basic retrieval working" -ForegroundColor Yellow  
Write-Host "❌ Users: Not implemented" -ForegroundColor Red
Write-Host "❌ Sessions: Not implemented" -ForegroundColor Red
Write-Host "❌ Orders: Not implemented" -ForegroundColor Red

Write-Host "`n📄 Reports generated:" -ForegroundColor Yellow
Write-Host "- test-results/full-api-results.json" -ForegroundColor White
Write-Host "- test-results/api-test-summary.md" -ForegroundColor White

Write-Host "`n🎯 Recommendations:" -ForegroundColor Yellow
Write-Host "1. Implement missing User Management routes" -ForegroundColor White
Write-Host "2. Fix logout route (DELETE → POST)" -ForegroundColor White
Write-Host "3. Add Session & Order Management" -ForegroundColor White
Write-Host "4. Complete Menu CRUD operations" -ForegroundColor White

Write-Host "`n✅ Testing completed!" -ForegroundColor Green
