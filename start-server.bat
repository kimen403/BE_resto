@echo off
setlocal

if "%1"=="dev" goto :dev
if "%1"=="development" goto :dev
if "%1"=="prod" goto :prod
if "%1"=="production" goto :prod
if "%1"=="test-dev" goto :test-dev
if "%1"=="test-prod" goto :test-prod
goto :help

:dev
echo 🔧 Starting Development Server...
echo 📍 Host: localhost:5000
set NODE_ENV=development
npm run start:dev
goto :end

:prod
echo 🚀 Starting Production Server...
echo 📍 Host: 0.0.0.0:5000
set NODE_ENV=production
npm run start:prod
goto :end

:test-dev
echo 🧪 Testing Development Environment...
echo 📍 Checking localhost:5000
set NODE_ENV=development
start /B npm run start:dev
timeout /t 5 /nobreak >nul
curl -f http://localhost:5000/v1/menu/categories || echo ❌ Development server test failed
taskkill /f /im node.exe >nul 2>&1
goto :end

:test-prod
echo 🧪 Testing Production Environment...
echo 📍 Checking 0.0.0.0:5000
set NODE_ENV=production
start /B npm run start:prod
timeout /t 5 /nobreak >nul
curl -f http://0.0.0.0:5000/v1/menu/categories || echo ❌ Production server test failed
taskkill /f /im node.exe >nul 2>&1
goto :end

:help
echo Usage: %0 [dev^|prod^|test-dev^|test-prod]
echo.
echo Commands:
echo   dev       - Start development server (localhost:5000)
echo   prod      - Start production server (0.0.0.0:5000)
echo   test-dev  - Test development environment
echo   test-prod - Test production environment
goto :end

:end
