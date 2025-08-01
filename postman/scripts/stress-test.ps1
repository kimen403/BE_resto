# 💪 WL-Menu API Stress Testing Suite
# Run high-load performance tests on your API

param(
    [int]$Iterations = 50,
    [int]$Parallel = 5,
    [int]$DelayMs = 0,
    [string]$Environment = "development",
    [switch]$MemoryProfile,
    [switch]$QuickTest
)

# Colors for output
$Green = "Green"
$Yellow = "Yellow" 
$Red = "Red"
$Cyan = "Cyan"

Write-Host "🚀 WL-Menu API Stress Testing" -ForegroundColor $Cyan
Write-Host "================================" -ForegroundColor $Cyan

# Quick test parameters
if ($QuickTest) {
    $Iterations = 10
    $Parallel = 3
    $DelayMs = 50
    Write-Host "⚡ Quick test mode enabled" -ForegroundColor $Yellow
}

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
Write-Host "   Environment: $Environment" -ForegroundColor $Green

# Check if server is running
Write-Host "🔍 Checking server status..." -ForegroundColor $Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/health" -Method GET -TimeoutSec 5 -ErrorAction Stop
    Write-Host "✅ Server is running" -ForegroundColor $Green
} catch {
    try {
        # Try menu endpoint as fallback
        $response = Invoke-WebRequest -Uri "http://localhost:5000/v1/menu/items" -Method GET -TimeoutSec 5 -ErrorAction Stop
        Write-Host "✅ Server is running (via menu endpoint)" -ForegroundColor $Green
    } catch {
        Write-Host "❌ Server is not responding! Please start the server first." -ForegroundColor $Red
        Write-Host "   Run: npm start" -ForegroundColor $Yellow
        exit 1
    }
}

# Memory profiling function
function Start-MemoryProfiling {
    if ($MemoryProfile) {
        Write-Host "📈 Starting memory profiling..." -ForegroundColor $Yellow
        $memoryFile = "$resultsDir/memory-profile-$timestamp.csv"
        "Timestamp,MemoryMB,CpuPercent" | Out-File -FilePath $memoryFile
        
        $job = Start-Job -ScriptBlock {
            param($memoryFile)
            while ($true) {
                $memory = (Get-Process -Name "node" -ErrorAction SilentlyContinue | Measure-Object WorkingSet64 -Sum).Sum / 1MB
                $cpu = (Get-Process -Name "node" -ErrorAction SilentlyContinue | Measure-Object CPU -Average).Average
                $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
                "$timestamp,$memory,$cpu" | Out-File -FilePath $memoryFile -Append
                Start-Sleep 1
            }
        } -ArgumentList $memoryFile
        
        return $job
    }
    return $null
}

# Run stress test
function Invoke-StressTest {
    param($TestName, $Iterations, $Parallel, $DelayMs)
    
    Write-Host "🔥 Running $TestName..." -ForegroundColor $Cyan
    $outputFile = "$resultsDir/$TestName-$timestamp.json"
    $htmlFile = "$resultsDir/$TestName-$timestamp.html"
    
    $startTime = Get-Date
    
    if ($Parallel -gt 1) {
        # Parallel execution
        $command = "newman run `"$collection`" -e `"$env`" --iteration-count $Iterations --parallel $Parallel --delay-request $DelayMs --reporters cli,json --reporter-json-export `"$outputFile`""
    } else {
        # Sequential execution
        $command = "newman run `"$collection`" -e `"$env`" --iteration-count $Iterations --delay-request $DelayMs --reporters cli,json --reporter-json-export `"$outputFile`""
    }
    
    Write-Host "Command: $command" -ForegroundColor $Yellow
    
    try {
        Invoke-Expression $command
        $endTime = Get-Date
        $duration = ($endTime - $startTime).TotalSeconds
        
        Write-Host "✅ $TestName completed in $([Math]::Round($duration, 2)) seconds" -ForegroundColor $Green
        
        # Analyze results
        if (Test-Path $outputFile) {
            Analyze-TestResults -ResultFile $outputFile -TestName $TestName
        }
        
    } catch {
        Write-Host "❌ $TestName failed: $_" -ForegroundColor $Red
    }
}
}

# Analyze test results
function Analyze-TestResults {
    param($ResultFile, $TestName)
    
    try {
        $results = Get-Content $ResultFile | ConvertFrom-Json
        $run = $results.run
        
        Write-Host "📊 $TestName Results:" -ForegroundColor $Cyan
        Write-Host "   Total Requests: $($run.stats.requests.total)" -ForegroundColor $Green
        Write-Host "   Failed Requests: $($run.stats.requests.failed)" -ForegroundColor $(if($run.stats.requests.failed -gt 0) { $Red } else { $Green })
        Write-Host "   Average Response Time: $([Math]::Round($run.timings.responseAverage, 2))ms" -ForegroundColor $Green
        Write-Host "   Min Response Time: $([Math]::Round($run.timings.responseMin, 2))ms" -ForegroundColor $Green
        Write-Host "   Max Response Time: $([Math]::Round($run.timings.responseMax, 2))ms" -ForegroundColor $Green
        
        # Calculate requests per second
        $duration = $run.timings.completed / 1000  # Convert to seconds
        $rps = $run.stats.requests.total / $duration
        Write-Host "   Requests/Second: $([Math]::Round($rps, 2))" -ForegroundColor $Green
        
        # Performance rating
        $avgResponseTime = $run.timings.responseAverage
        if ($avgResponseTime -lt 50) {
            Write-Host "   Performance: 🟢 Excellent" -ForegroundColor $Green
        } elseif ($avgResponseTime -lt 200) {
            Write-Host "   Performance: 🟡 Good" -ForegroundColor $Yellow
        } else {
            Write-Host "   Performance: 🔴 Needs Improvement" -ForegroundColor $Red
        }
        
    } catch {
        Write-Host "⚠️ Could not analyze results: $_" -ForegroundColor $Yellow
    }
}

# Start memory profiling if enabled
$memoryJob = Start-MemoryProfiling

Write-Host "🚀 Starting stress tests..." -ForegroundColor $Cyan

try {
    # Test 1: Light Load
    Invoke-StressTest -TestName "light-load" -Iterations 10 -Parallel 1 -DelayMs 100
    
    # Test 2: Medium Load
    Invoke-StressTest -TestName "medium-load" -Iterations $Iterations -Parallel $Parallel -DelayMs $DelayMs
    
    # Test 3: Heavy Load (if not quick test)
    if (-not $QuickTest) {
        Invoke-StressTest -TestName "heavy-load" -Iterations ($Iterations * 2) -Parallel ($Parallel * 2) -DelayMs 0
    }
    
    Write-Host "✅ All stress tests completed!" -ForegroundColor $Green
    
} finally {
    # Stop memory profiling
    if ($memoryJob) {
        Stop-Job $memoryJob
        Remove-Job $memoryJob
        Write-Host "📈 Memory profiling stopped" -ForegroundColor $Yellow
    }
}

# Generate summary report
Write-Host "📄 Generating stress test summary..." -ForegroundColor $Yellow

$summaryFile = "$resultsDir/stress-test-summary-$timestamp.md"
$summary = @"
# 💪 WL-Menu API Stress Test Summary

**Test Date**: $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")  
**Environment**: $Environment  
**Configuration**: $Iterations iterations, $Parallel parallel users, $DelayMs ms delay

## Test Results

### Test Files Generated
$(Get-ChildItem "$resultsDir/*$timestamp*" | ForEach-Object { "- $($_.Name)" } | Out-String)

### Performance Summary
Tests completed successfully. Results saved in JSON format for detailed analysis. Memory profiling: $(if($MemoryProfile) { "Enabled" } else { "Disabled" })

### Recommendations
1. Review JSON results for detailed metrics
2. Compare with previous test runs  
3. Monitor server logs for any errors
4. Consider implementing caching for better performance

### Next Steps
1. Implement missing API endpoints
2. Add database indexing
3. Set up monitoring alerts
4. Run production-like load tests

---
Generated by WL-Menu API Stress Testing Suite
"@

$summary | Out-File -FilePath $summaryFile -Encoding UTF8

Write-Host "📊 Summary saved to: $summaryFile" -ForegroundColor $Green
Write-Host "🎯 Stress testing complete!" -ForegroundColor $Cyan

# Show results directory
Write-Host "📁 Results location: $resultsDir" -ForegroundColor $Cyan
Get-ChildItem $resultsDir | Where-Object { $_.Name -like "*$timestamp*" } | ForEach-Object {
    Write-Host "   - $($_.Name)" -ForegroundColor $Green
}
