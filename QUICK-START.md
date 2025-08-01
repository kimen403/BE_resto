# 🚀 WL-Menu API Testing - Quick Commands

## 🎯 Essential Commands

### Basic API Testing
```powershell
# Single test run
newman run postman/wl-menu-api.postman_collection.json -e postman/wl-menu-development.postman_environment.json

# Performance test (5 iterations)
newman run postman/wl-menu-api.postman_collection.json -e postman/wl-menu-development.postman_environment.json --iteration-count 5

# Save results to JSON
newman run postman/wl-menu-api.postman_collection.json -e postman/wl-menu-development.postman_environment.json --reporters json --reporter-json-export test-results/latest-results.json
```

### Automated Scripts
```powershell
# Run all tests (comprehensive)
powershell -ExecutionPolicy Bypass -File "postman/scripts/run-all-tests.ps1"

# Quick setup check
powershell -ExecutionPolicy Bypass -File "postman/scripts/setup.ps1"
```

## 📊 Working Endpoints

✅ **POST** `http://localhost:5000/login`
```json
{
  "username": "admin", 
  "password": "password123"
}
```

✅ **PUT** `http://localhost:5000/authentications`
```json
{
  "refreshToken": "your_refresh_token_here"
}
```

✅ **GET** `http://localhost:5000/v1/menu/items`

## ❌ Endpoints to Implement

### Users Module
- `GET /users` - Get all users
- `POST /users` - Create user  
- `GET /users/{id}` - Get user by ID
- `PUT /users/{id}` - Update user
- `DELETE /users/{id}` - Delete user

### Menu Module
- `GET /menu/{id}` - Get menu item by ID
- `POST /menu` - Create menu item
- `PUT /menu/{id}` - Update menu item
- `DELETE /menu/{id}` - Delete menu item

### Sessions & Orders
- All `/sessions/*` endpoints
- All `/orders/*` endpoints

## 🔧 Quick Fixes Needed

1. **Change logout method**: `DELETE /logout` → `POST /logout`
2. **Fix create user**: Returns 400, needs proper validation
3. **Add missing routes**: Most CRUD operations return 404

## 📁 Files Created

```
postman/
├── wl-menu-api.postman_collection.json
├── wl-menu-development.postman_environment.json
└── scripts/
    ├── pre-request-scripts.js
    ├── post-response-scripts.js  
    ├── run-all-tests.ps1
    └── setup.ps1

test-results/
├── EXECUTIVE-SUMMARY.md (This overview)
├── complete-testing-summary.md (Detailed analysis)
├── performance-analysis.md (Performance insights)
└── final-test-results.json (Complete test data)
```

## 🚀 Next Steps

1. **Implement missing endpoints** following the priority in EXECUTIVE-SUMMARY.md
2. **Re-run tests** after each implementation
3. **Update Postman collection** if routes change
4. **Monitor performance** as you add features

## 📞 Need Help?

- Check `EXECUTIVE-SUMMARY.md` for complete overview
- Review `complete-testing-summary.md` for detailed analysis  
- Use `final-test-results.json` for raw test data
- All commands are in PowerShell-friendly format

---

**Status**: ✅ Testing infrastructure complete, ready for API development!
