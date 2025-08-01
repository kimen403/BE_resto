# =============================================================================
# NEWMAN CLI Testing Scripts untuk WL-Menu API
# =============================================================================

# Install Newman terlebih dahulu jika belum ada
# npm install -g newman

# 1. BASIC TESTING
Write-Host "🧪 Running basic API tests..." -ForegroundColor Green

# Test dengan collection dan environment
newman run "postman/wl-menu-api.postman_collection.json" `
    -e "postman/wl-menu-development.postman_environment.json" `
    --reporters cli,html `
    --reporter-html-export "test-results/basic-test-report.html"

# 2. AUTHENTICATION FLOW TESTING
Write-Host "🔐 Running authentication flow tests..." -ForegroundColor Green

newman run "postman/wl-menu-api.postman_collection.json" `
    -e "postman/wl-menu-development.postman_environment.json" `
    --folder "🔐 Authentication" `
    --reporters cli,json `
    --reporter-json-export "test-results/auth-test-results.json"

# 3. CRUD OPERATIONS TESTING
Write-Host "👥 Running CRUD operations tests..." -ForegroundColor Green

newman run "postman/wl-menu-api.postman_collection.json" `
    -e "postman/wl-menu-development.postman_environment.json" `
    --folder "👥 Users" `
    --reporters cli,json `
    --reporter-json-export "test-results/crud-test-results.json"

# 4. RESTAURANT WORKFLOW TESTING
Write-Host "🍽️ Running restaurant workflow tests..." -ForegroundColor Green

# Test Menu operations
newman run "postman/wl-menu-api.postman_collection.json" `
    -e "postman/wl-menu-development.postman_environment.json" `
    --folder "🍽️ Menu" `
    --reporters cli

# Test Session operations
newman run "postman/wl-menu-api.postman_collection.json" `
    -e "postman/wl-menu-development.postman_environment.json" `
    --folder "🎯 Sessions" `
    --reporters cli

# Test Order operations
newman run "postman/wl-menu-api.postman_collection.json" `
    -e "postman/wl-menu-development.postman_environment.json" `
    --folder "🛒 Orders" `
    --reporters cli

# 5. PERFORMANCE TESTING
Write-Host "⚡ Running performance tests..." -ForegroundColor Green

newman run "postman/wl-menu-api.postman_collection.json" `
    -e "postman/wl-menu-development.postman_environment.json" `
    --iteration-count 10 `
    --delay-request 100 `
    --reporters cli,html `
    --reporter-html-export "test-results/performance-test-report.html"

# 6. FULL REGRESSION TESTING
Write-Host "🔄 Running full regression tests..." -ForegroundColor Green

newman run "postman/wl-menu-api.postman_collection.json" `
    -e "postman/wl-menu-development.postman_environment.json" `
    --iteration-count 2 `
    --reporters cli,html,junit `
    --reporter-html-export "test-results/regression-test-report.html" `
    --reporter-junit-export "test-results/regression-test-results.xml"

Write-Host "✅ All tests completed! Check test-results folder for reports." -ForegroundColor Green

# 7. CONTINUOUS INTEGRATION TESTING (untuk CI/CD)
Write-Host "🤖 Running CI/CD compatible tests..." -ForegroundColor Green

newman run "postman/wl-menu-api.postman_collection.json" `
    -e "postman/wl-menu-development.postman_environment.json" `
    --reporters cli,junit `
    --reporter-junit-export "test-results/ci-test-results.xml" `
    --suppress-exit-code

# Check if API server is running before tests
function Test-APIServer {
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:3000/health" -Method GET -TimeoutSec 5
        return $true
    }
    catch {
        return $false
    }
}

# Pre-test validation
Write-Host "🔍 Checking API server availability..." -ForegroundColor Yellow

if (Test-APIServer) {
    Write-Host "✅ API server is running at http://localhost:3000" -ForegroundColor Green
} else {
    Write-Host "❌ API server is not running. Please start the server first:" -ForegroundColor Red
    Write-Host "   npm start" -ForegroundColor Yellow
    exit 1
}
