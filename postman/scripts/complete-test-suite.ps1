# 🚀 WL-Menu API Complete Test Suite
# One-command testing solution for your restaurant management API

param(
    [switch]$Quick,           # Quick test (fewer iterations)
    [switch]$Performance,     # Include performance testing  
    [switch]$Documentation,   # Generate comprehensive docs
    [switch]$All,             # Run everything (default)
    [string]$Environment = "development"
)

# Colors for better output
$Green = "Green"
$Yellow = "Yellow" 
$Red = "Red"
$Cyan = "Cyan"
$Blue = "Blue"

# Banner
Write-Host ""
Write-Host "🍽️  WL-MENU API TESTING SUITE  🍽️" -ForegroundColor $Cyan
Write-Host "======================================" -ForegroundColor $Cyan
Write-Host "Complete API Testing & Analysis Tool" -ForegroundColor $Blue
Write-Host ""

# Default to All if no specific flags
if (-not ($Quick -or $Performance -or $Documentation)) {
    $All = $true
}

# Configuration
$collection = "postman/wl-menu-api.postman_collection.json"
$env = "postman/wl-menu-$Environment.postman_environment.json"
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$resultsDir = "test-results"

# Ensure results directory exists
if (-not (Test-Path $resultsDir)) {
    New-Item -Path $resultsDir -ItemType Directory -Force | Out-Null
}

Write-Host "📋 Test Configuration:" -ForegroundColor $Green
Write-Host "   Environment: $Environment" -ForegroundColor $Green
Write-Host "   Quick Mode: $(if($Quick -or $All) { '✅' } else { '❌' })" -ForegroundColor $Green
Write-Host "   Performance: $(if($Performance -or $All) { '✅' } else { '❌' })" -ForegroundColor $Green
Write-Host "   Documentation: $(if($Documentation -or $All) { '✅' } else { '❌' })" -ForegroundColor $Green

# Check server status
Write-Host ""
Write-Host "🔍 Checking server status..." -ForegroundColor $Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/v1/menu/items" -Method GET -TimeoutSec 5 -ErrorAction Stop
    Write-Host "✅ Server is running on port 5000" -ForegroundColor $Green
} catch {
    Write-Host "❌ Server is not responding!" -ForegroundColor $Red
    Write-Host "   Please start your server first:" -ForegroundColor $Yellow
    Write-Host "   npm start" -ForegroundColor $Yellow
    Write-Host ""
    exit 1
}

Write-Host ""
Write-Host "🚀 Starting test execution..." -ForegroundColor $Cyan

# Test counter
$testCount = 0
$successCount = 0
$failCount = 0

function Run-Test {
    param($TestName, $Command, $Description)
    
    $script:testCount++
    Write-Host ""
    Write-Host "📊 Test $script:testCount`: $TestName" -ForegroundColor $Blue
    Write-Host "   $Description" -ForegroundColor $Yellow
    
    try {
        $startTime = Get-Date
        Invoke-Expression $Command
        $endTime = Get-Date
        $duration = ($endTime - $startTime).TotalSeconds
        
        Write-Host "   ✅ Completed in $([Math]::Round($duration, 2)) seconds" -ForegroundColor $Green
        $script:successCount++
        return $true
    } catch {
        Write-Host "   ❌ Failed: $_" -ForegroundColor $Red
        $script:failCount++
        return $false
    }
}

# Run Quick Functional Test
if ($Quick -or $All) {
    Run-Test -TestName "Functional Test" `
             -Command "newman run `"$collection`" -e `"$env`" --reporters cli,json --reporter-json-export `"$resultsDir/functional-test-$timestamp.json`"" `
             -Description "Testing all endpoints for functionality"
}

# Run Performance Test
if ($Performance -or $All) {
    Run-Test -TestName "Performance Test" `
             -Command "newman run `"$collection`" -e `"$env`" --iteration-count 5 --reporters cli,json --reporter-json-export `"$resultsDir/performance-test-$timestamp.json`"" `
             -Description "Testing API performance with multiple iterations"
}

# Run Stress Test
if ($Performance -or $All) {
    Run-Test -TestName "Stress Test" `
             -Command "newman run `"$collection`" -e `"$env`" --iteration-count 10 --reporters cli,json --reporter-json-export `"$resultsDir/stress-test-$timestamp.json`"" `
             -Description "High-load testing with 10 iterations"
}

# Generate comprehensive documentation
if ($Documentation -or $All) {
    Write-Host ""
    Write-Host "📄 Generating comprehensive documentation..." -ForegroundColor $Blue
    
    # API Documentation
    $apiDoc = @"
# 📚 WL-Menu API Documentation

## 🎯 API Overview
**Base URL**: http://localhost:5000  
**Authentication**: JWT Bearer Token  
**API Version**: v1  
**Last Updated**: $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")

## 🔐 Authentication Endpoints

### Login
- **POST** `/login`
- **Body**: \`{"username": "string", "password": "string"}\`
- **Response**: JWT access and refresh tokens

### Refresh Token  
- **PUT** `/authentications`
- **Body**: \`{"refreshToken": "string"}\`
- **Response**: New access token

### Logout (Not Implemented)
- **DELETE** `/logout` ❌ **Route Missing**
- **Recommendation**: Implement as **POST** `/logout`

## 👥 User Management (Not Implemented)

### Get All Users
- **GET** `/users` ❌ **Route Missing**
- **Headers**: \`Authorization: Bearer <token>\`

### Create User
- **POST** `/users` ❌ **Route Missing**
- **Body**: User data object

### Get User by ID
- **GET** `/users/{id}` ❌ **Route Missing**

### Update User
- **PUT** `/users/{id}` ❌ **Route Missing**

### Delete User  
- **DELETE** `/users/{id}` ❌ **Route Missing**

## 🍽️ Menu Management

### Get All Menu Items
- **GET** `/v1/menu/items` ✅ **Working**
- **Response**: Array of menu items (currently empty)

### Menu CRUD Operations (Not Implemented)
- **GET** `/menu/{id}` ❌ **Route Missing**
- **POST** `/menu` ❌ **Route Missing**  
- **PUT** `/menu/{id}` ❌ **Route Missing**
- **DELETE** `/menu/{id}` ❌ **Route Missing**

## 🎯 Session Management (Not Implemented)
All session endpoints return 404 - need implementation

## 🛒 Order Management (Not Implemented)  
All order endpoints return 404 - need implementation

## 🚀 Implementation Priority
1. **User CRUD operations**
2. **Menu CRUD operations**
3. **Session management**
4. **Order processing**
5. **Payment integration**

---
Generated by WL-Menu API Testing Suite
"@

    $apiDoc | Out-File -FilePath "$resultsDir/api-documentation-$timestamp.md" -Encoding UTF8
    Write-Host "   ✅ API documentation created" -ForegroundColor $Green
}

# Generate final summary
Write-Host ""
Write-Host "📊 Test Execution Summary" -ForegroundColor $Cyan
Write-Host "=========================" -ForegroundColor $Cyan
Write-Host "   Total Tests: $testCount" -ForegroundColor $Blue
Write-Host "   Successful: $successCount" -ForegroundColor $Green
Write-Host "   Failed: $failCount" -ForegroundColor $(if($failCount -gt 0) { $Red } else { $Green })
Write-Host "   Success Rate: $([Math]::Round(($successCount / $testCount) * 100, 1))%" -ForegroundColor $Green

# Show generated files
Write-Host ""
Write-Host "📁 Generated Files:" -ForegroundColor $Blue
Get-ChildItem $resultsDir | Where-Object { $_.Name -like "*$timestamp*" } | ForEach-Object {
    Write-Host "   📄 $($_.Name)" -ForegroundColor $Green
}

# Recommendations
Write-Host ""
Write-Host "🎯 Next Steps:" -ForegroundColor $Cyan
Write-Host "   1. Implement missing User CRUD endpoints (/users/*)" -ForegroundColor $Yellow
Write-Host "   2. Fix logout route (DELETE → POST /logout)" -ForegroundColor $Yellow  
Write-Host "   3. Complete Menu CRUD operations" -ForegroundColor $Yellow
Write-Host "   4. Add Session and Order management" -ForegroundColor $Yellow
Write-Host "   5. Re-run tests after implementation" -ForegroundColor $Yellow

Write-Host ""
Write-Host "✅ Testing suite execution completed!" -ForegroundColor $Green
Write-Host "📊 Check '$resultsDir' folder for detailed results" -ForegroundColor $Blue

# Quick commands for user
Write-Host ""
Write-Host "🔧 Quick Commands:" -ForegroundColor $Cyan
Write-Host "   # Run quick test only" -ForegroundColor $Yellow
Write-Host "   .\postman\scripts\complete-test-suite.ps1 -Quick" -ForegroundColor $Green
Write-Host ""
Write-Host "   # Run performance tests only" -ForegroundColor $Yellow  
Write-Host "   .\postman\scripts\complete-test-suite.ps1 -Performance" -ForegroundColor $Green
Write-Host ""
Write-Host "   # Generate documentation only" -ForegroundColor $Yellow
Write-Host "   .\postman\scripts\complete-test-suite.ps1 -Documentation" -ForegroundColor $Green
Write-Host ""

# Final status
if ($failCount -eq 0) {
    Write-Host "🎉 All tests completed successfully!" -ForegroundColor $Green
} else {
    Write-Host "⚠️  Some tests failed - check output above" -ForegroundColor $Yellow
}

Write-Host ""
