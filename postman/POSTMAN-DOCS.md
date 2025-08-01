# 📮 WL-Menu API Postman Testing Suite

Complete testing suite untuk WL-Menu Restaurant Management API menggunakan Postman dan Newman CLI.

## 🎯 Tujuan

Menyediakan testing automation yang lengkap untuk:
- ✅ Authentication & Authorization
- ✅ User Management (CRUD)
- ✅ Menu Management  
- ✅ Session Management
- ✅ Order Management
- ✅ Performance Testing
- ✅ Error Handling
- ✅ Security Testing

## 📂 Struktur File

```
postman/
├── wl-menu-api.postman_collection.json       # Main collection
├── wl-menu-development.postman_environment.json  # Environment variables
├── optika-api.postman_collection.json        # Legacy (bisa dihapus)
├── optika-api.postman_environment.json       # Legacy (bisa dihapus)
└── scripts/
    ├── README.md                              # Dokumentasi scripts
    ├── pre-request-scripts.js                 # Pre-request automation
    ├── post-response-scripts.js               # Post-response automation
    ├── test-workflows.js                      # Test workflow definitions
    ├── setup.ps1                             # Setup automation tools
    ├── run-tests.ps1                         # Windows test runner
    ├── run-tests.sh                          # Linux/Mac test runner
    └── demo.ps1                              # Interactive demo

test-results/
├── README.md                                  # Test results documentation
├── demo-report.html                          # Demo test results
├── api-test-report.html                      # Full API test results
├── auth-test-report.html                     # Authentication test results
├── performance-test-report.html              # Performance test results
└── regression-test-report.html               # Regression test results
```

## 🚀 Quick Start

### 1. Setup (One Time)

```powershell
# Install Newman dan setup environment
npm run test:setup

# Atau manual:
npm install -g newman newman-reporter-html
```

### 2. Start API Server

```bash
npm start
# Server running at http://localhost:3000
```

### 3. Import ke Postman (Manual Testing)

1. Buka Postman
2. Import `postman/wl-menu-api.postman_collection.json`
3. Import `postman/wl-menu-development.postman_environment.json`
4. Set environment ke "WL-Menu Development"
5. Run collection atau individual requests

### 4. Automated Testing

```bash
# Test semua endpoint
npm run test:api

# Test specific module
npm run test:api:auth
npm run test:api:users
npm run test:api:menu
npm run test:api:sessions
npm run test:api:orders

# Performance testing
npm run test:api:performance

# Generate HTML report
npm run test:api:report
```

### 5. Demo

```powershell
# Interactive demo
.\postman\scripts\demo.ps1
```

## 🔧 Features

### ⚡ Automated Scripts

#### Pre-Request Scripts
- 🔄 Auto-generate timestamps dan random data
- 🔑 Auto-set Authorization headers dengan Bearer token
- 🧹 Clear tokens sebelum login
- 📝 Generate random test data (email, username, names)
- 🛡️ Validate token availability untuk protected endpoints

#### Post-Response Scripts  
- 💾 Auto-save tokens dari login/refresh responses
- 🗑️ Auto-clear tokens saat logout
- 💡 Extract dan save resource IDs (user, session, order)
- 📊 Response time dan performance monitoring
- ✅ Comprehensive response validation
- 🔍 Security headers validation
- 📋 Detailed logging dengan emoji indicators

### 🎯 Smart Environment Management

Environment variables yang di-manage otomatis:

| Variable | Description | Auto-Set When |
|----------|-------------|---------------|
| `access_token` | JWT access token | Login, Refresh |
| `refresh_token` | JWT refresh token | Login |
| `user_id` | Current user ID | Login (from JWT) |
| `user_role` | Current user role | Login (from JWT) |
| `created_user_id` | ID user yang baru dibuat | Create User |
| `active_session_id` | ID session yang aktif | Create Session |
| `active_order_id` | ID order yang aktif | Create Order |
| `sample_menu_item_id` | Sample menu item untuk testing | Get Menu |
| `random_email` | Email random untuk testing | Create User requests |
| `random_username` | Username random untuk testing | Create User requests |
| `random_fullname` | Full name random untuk testing | Create User requests |

### 📊 Comprehensive Testing

#### Authentication Flow
```
1. Clear Environment → 2. Login → 3. Access Protected → 4. Refresh Token → 5. Logout
```

#### CRUD Operations
```
1. Login → 2. Create Resource → 3. Read Resource → 4. Update Resource → 5. Delete Resource
```

#### Restaurant Workflow
```
1. Get Menu → 2. Create Session → 3. Create Order → 4. Update Order Status → 5. End Session
```

#### Error Handling
```
1. Invalid Login → 2. Unauthorized Access → 3. Invalid Data → 4. Not Found → 5. Server Errors
```

## 📝 Request Templates

### Authentication
```json
// Login
{
  "email": "admin@wlmenu.com",
  "password": "admin123"
}

// Refresh Token
{
  "refreshToken": "{{refresh_token}}"
}
```

### User Management
```json
// Create User
{
  "fullName": "{{random_fullname}}",
  "email": "{{random_email}}",
  "password": "password123",
  "role": "waiter"
}

// Update User
{
  "fullName": "Updated Name",
  "email": "updated@wlmenu.com",
  "role": "chef"
}
```

### Restaurant Operations
```json
// Create Session
{
  "tableCode": "T01"
}

// Create Order
{
  "sessionId": "{{active_session_id}}",
  "items": [
    {
      "menuItemId": "{{sample_menu_item_id}}",
      "quantity": 2,
      "notes": "No spicy please"
    }
  ]
}

// Update Order Status
{
  "status": "confirmed"
}
```

## 🎮 CLI Commands

### Basic Commands
```bash
# Run all tests
newman run postman/wl-menu-api.postman_collection.json -e postman/wl-menu-development.postman_environment.json

# Run specific folder
newman run collection.json -e environment.json --folder "🔐 Authentication"

# Generate HTML report
newman run collection.json -e environment.json --reporters cli,html --reporter-html-export report.html

# Performance testing
newman run collection.json -e environment.json --iteration-count 10 --delay-request 100
```

### Package.json Scripts
```bash
npm run test:api                 # Run all API tests
npm run test:api:auth           # Test authentication only
npm run test:api:users          # Test user management
npm run test:api:menu           # Test menu operations
npm run test:api:sessions       # Test session management
npm run test:api:orders         # Test order management
npm run test:api:performance    # Run performance tests
npm run test:api:report         # Generate HTML report
npm run test:setup              # Setup testing tools
```

## 🔍 Monitoring & Debugging

### Console Output
Scripts memberikan logging yang informatif:

```
📤 POST http://localhost:3000/auth/login
🔐 Using token: eyJhbGciOiJIUzI1NiIsInR5cCI6...
⏱️  Response time: 245ms
📊 Status: 200 OK
✅ Login successful - User: user123 (admin)
✅ Request completed successfully
=====================================
```

### Test Validation
- ✅ Status code validation
- ✅ Response structure validation
- ✅ Token presence validation
- ✅ Performance threshold validation
- ✅ Security headers validation
- ✅ Business logic validation

### Error Handling
- 🔍 Comprehensive error detection
- 📝 Detailed error logging
- 🛡️ Graceful failure handling
- 📊 Error reporting dan analytics

## 🚀 CI/CD Integration

### GitHub Actions Example
```yaml
name: API Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm install -g newman
      - run: npm start &
      - run: npm run test:api:report
      - uses: actions/upload-artifact@v2
        with:
          name: test-results
          path: test-results/
```

### Jenkins Pipeline Example
```groovy
pipeline {
    agent any
    stages {
        stage('Setup') {
            steps {
                sh 'npm install'
                sh 'npm install -g newman'
            }
        }
        stage('Start Server') {
            steps {
                sh 'npm start &'
                sh 'sleep 10'
            }
        }
        stage('API Tests') {
            steps {
                sh 'npm run test:api:report'
            }
            post {
                always {
                    publishHTML([
                        allowMissing: false,
                        alwaysLinkToLastBuild: true,
                        keepAll: true,
                        reportDir: 'test-results',
                        reportFiles: 'api-test-report.html',
                        reportName: 'API Test Report'
                    ])
                }
            }
        }
    }
}
```

## 🛠️ Troubleshooting

### Common Issues

1. **Newman not found**
   ```bash
   npm install -g newman
   ```

2. **Server not running**
   ```bash
   npm start
   # Check http://localhost:3000
   ```

3. **Token tidak tersimpan**
   - Periksa login response structure
   - Pastikan environment variable di-set correct

4. **Tests gagal**
   - Check server status
   - Verify database connection
   - Check environment variables

### Debug Mode
```bash
# Verbose output
newman run collection.json -e environment.json --verbose

# Only show failures
newman run collection.json -e environment.json --reporter-cli-no-failures

# Export results for analysis
newman run collection.json -e environment.json --reporters json --reporter-json-export results.json
```

## 📚 Resources

- [Newman Documentation](https://learning.postman.com/docs/running-collections/using-newman-cli/)
- [Postman Scripting Reference](https://learning.postman.com/docs/writing-scripts/script-references/)
- [WL-Menu API Documentation](../README.md)

## 🤝 Contributing

1. Update collection dan environment files
2. Update pre/post-request scripts jika diperlukan
3. Add new test workflows ke `test-workflows.js`
4. Update documentation
5. Test thoroughly before commit

---

Made with ❤️ for WL-Menu Restaurant Management System
