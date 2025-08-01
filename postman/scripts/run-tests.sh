#!/bin/bash

# =============================================================================
# NEWMAN CLI Testing Scripts untuk WL-Menu API (Linux/Mac)
# =============================================================================

# Install Newman terlebih dahulu jika belum ada
# npm install -g newman

echo "🧪 Running WL-Menu API Tests..."

# Create test results directory
mkdir -p test-results

# Function to check if API server is running
check_api_server() {
    echo "🔍 Checking API server availability..."
    if curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/health | grep -q "200"; then
        echo "✅ API server is running at http://localhost:3000"
        return 0
    else
        echo "❌ API server is not running. Please start the server first:"
        echo "   npm start"
        exit 1
    fi
}

# Pre-test validation
check_api_server

# 1. BASIC TESTING
echo "🔐 Running authentication flow tests..."
newman run postman/wl-menu-api.postman_collection.json \
    -e postman/wl-menu-development.postman_environment.json \
    --folder "🔐 Authentication" \
    --reporters cli,html \
    --reporter-html-export test-results/auth-test-report.html

# 2. USER MANAGEMENT TESTING
echo "👥 Running user management tests..."
newman run postman/wl-menu-api.postman_collection.json \
    -e postman/wl-menu-development.postman_environment.json \
    --folder "👥 Users" \
    --reporters cli,json \
    --reporter-json-export test-results/users-test-results.json

# 3. MENU TESTING
echo "🍽️ Running menu tests..."
newman run postman/wl-menu-api.postman_collection.json \
    -e postman/wl-menu-development.postman_environment.json \
    --folder "🍽️ Menu" \
    --reporters cli

# 4. SESSION TESTING
echo "🎯 Running session tests..."
newman run postman/wl-menu-api.postman_collection.json \
    -e postman/wl-menu-development.postman_environment.json \
    --folder "🎯 Sessions" \
    --reporters cli

# 5. ORDER TESTING
echo "🛒 Running order tests..."
newman run postman/wl-menu-api.postman_collection.json \
    -e postman/wl-menu-development.postman_environment.json \
    --folder "🛒 Orders" \
    --reporters cli

# 6. PERFORMANCE TESTING
echo "⚡ Running performance tests..."
newman run postman/wl-menu-api.postman_collection.json \
    -e postman/wl-menu-development.postman_environment.json \
    --iteration-count 5 \
    --delay-request 100 \
    --reporters cli,html \
    --reporter-html-export test-results/performance-test-report.html

# 7. FULL REGRESSION TESTING
echo "🔄 Running full regression tests..."
newman run postman/wl-menu-api.postman_collection.json \
    -e postman/wl-menu-development.postman_environment.json \
    --iteration-count 2 \
    --reporters cli,html,junit \
    --reporter-html-export test-results/regression-test-report.html \
    --reporter-junit-export test-results/regression-test-results.xml

echo "✅ All tests completed! Check test-results folder for reports."

# Generate summary report
echo "📊 Test Summary:"
echo "- Authentication tests: test-results/auth-test-report.html"
echo "- User management tests: test-results/users-test-results.json"  
echo "- Performance tests: test-results/performance-test-report.html"
echo "- Regression tests: test-results/regression-test-report.html"
