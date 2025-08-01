# WL-Menu API Stress Testing Suite
param(
    [int]$Iterations = 10,
    [int]$Parallel = 3,
    [int]$DelayMs = 50,
    [string]$Environment = "development",
    [switch]$QuickTest
)

$Green = "Green"
$Yellow = "Yellow"
$Red = "Red"
$Cyan = "Cyan"

Write-Host "🚀 WL-Menu API Stress Testing" -ForegroundColor $Cyan
Write-Host "================================" -ForegroundColor $Cyan

# Test configuration
$collection = "postman/wl-menu-api.postman_collection.json"
$env = "postman/wl-menu-$Environment.postman_environment.json"
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$resultsDir = "test-results/stress-tests"

# Create results directory
if (-not (Test-Path $resultsDir)) {
    New-Item -Path $resultsDir -ItemType Directory -Force | Out-Null
}

Write-Host "📊 Test Configuration:" -ForegroundColor $Green
Write-Host "   Iterations: $Iterations" -ForegroundColor $Green
Write-Host "   Parallel Users: $Parallel" -ForegroundColor $Green
Write-Host "   Delay: $DelayMs ms" -ForegroundColor $Green

# Check server status
Write-Host "🔍 Checking server status..." -ForegroundColor $Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/v1/menu/items" -Method GET -TimeoutSec 5 -ErrorAction Stop
    Write-Host "✅ Server is running" -ForegroundColor $Green
} catch {
    Write-Host "❌ Server is not responding!" -ForegroundColor $Red
    exit 1
}

# Run light load test
Write-Host "🔥 Running Light Load Test..." -ForegroundColor $Cyan
$lightOutput = "$resultsDir/light-load-$timestamp.json"
$lightCommand = "newman run `"$collection`" -e `"$env`" --iteration-count 5 --delay-request 100 --reporters cli,json --reporter-json-export `"$lightOutput`""

try {
    Invoke-Expression $lightCommand
    Write-Host "✅ Light load test completed" -ForegroundColor $Green
} catch {
    Write-Host "❌ Light load test failed" -ForegroundColor $Red
}

# Run medium load test
Write-Host "🔥 Running Medium Load Test..." -ForegroundColor $Cyan
$mediumOutput = "$resultsDir/medium-load-$timestamp.json"
$mediumCommand = "newman run `"$collection`" -e `"$env`" --iteration-count $Iterations --parallel $Parallel --delay-request $DelayMs --reporters cli,json --reporter-json-export `"$mediumOutput`""

try {
    Invoke-Expression $mediumCommand
    Write-Host "✅ Medium load test completed" -ForegroundColor $Green
} catch {
    Write-Host "❌ Medium load test failed" -ForegroundColor $Red
}

Write-Host "✅ All stress tests completed!" -ForegroundColor $Green
Write-Host "📁 Results saved in: $resultsDir" -ForegroundColor $Cyan

# List generated files
Get-ChildItem $resultsDir | Where-Object { $_.Name -like "*$timestamp*" } | ForEach-Object {
    Write-Host "   - $($_.Name)" -ForegroundColor $Green
}
