# WL-Menu API Postman Scripts

Script-script ini dirancang untuk memudahkan testing API WL-Menu menggunakan Postman.

## 📁 File Scripts

- **pre-request-scripts.js** - Script yang dijalankan sebelum request
- **post-response-scripts.js** - Script yang dijalankan setelah response

## 🚀 Cara Penggunaan

### 1. Setup di Postman Collection

1. Buka Collection WL-Menu API di Postman
2. Klik pada Collection name → Tab **"Pre-request Script"**
3. Copy-paste isi dari `pre-request-scripts.js`
4. Klik pada Collection name → Tab **"Tests"**
5. Copy-paste isi dari `post-response-scripts.js`

### 2. Setup Environment Variables

Buat environment baru di Postman dengan variabel:

```
base_url = http://localhost:3000
access_token = (akan di-set otomatis)
refresh_token = (akan di-set otomatis)
user_id = (akan di-set otomatis)
user_role = (akan di-set otomatis)
```

### 3. Request Body Templates

#### Login Request
```json
{
  "email": "admin@wlmenu.com",
  "password": "admin123"
}
```

#### Create User Request
```json
{
  "fullName": "{{random_fullname}}",
  "email": "{{random_email}}",
  "password": "password123",
  "role": "waiter"
}
```

#### Create Session Request
```json
{
  "tableCode": "T01"
}
```

#### Create Order Request
```json
{
  "sessionId": "{{active_session_id}}",
  "items": [
    {
      "menuItemId": "{{sample_menu_item_id}}",
      "quantity": 2,
      "notes": "No spicy"
    }
  ]
}
```

## ✨ Fitur Scripts

### Pre-Request Scripts
- ✅ Auto-generate timestamp
- ✅ Auto-set Authorization header dengan Bearer token
- ✅ Generate random data untuk testing (email, username, fullname)
- ✅ Clear tokens sebelum login
- ✅ Validasi token sebelum request yang memerlukan auth
- ✅ Auto-set Content-Type untuk JSON requests

### Post-Response Scripts
- ✅ Tracking response time
- ✅ Validasi status code
- ✅ Validasi struktur response
- ✅ Auto-save tokens dari login/refresh response
- ✅ Auto-clear tokens saat logout
- ✅ Save ID dari created resources (user, session, order)
- ✅ Ekstrak dan save sample data (menu items)
- ✅ Performance testing (response time < 5s)
- ✅ Security headers validation
- ✅ Comprehensive logging

## 🔄 Environment Variables yang Dikelola Otomatis

| Variable | Kapan Di-set | Digunakan Untuk |
|----------|--------------|-----------------|
| `access_token` | Setelah login/refresh | Authorization header |
| `refresh_token` | Setelah login | Refresh token request |
| `user_id` | Setelah login | Identifikasi user |
| `user_role` | Setelah login | Authorization testing |
| `created_user_id` | Setelah create user | Reference ke user baru |
| `active_session_id` | Setelah create session | Create order request |
| `active_order_id` | Setelah create order | Update order request |
| `sample_menu_item_id` | Dari get menu items | Create order request |

## 📝 Testing Workflow

1. **Authentication Flow**
   - Run "Login" → tokens tersimpan otomatis
   - Run protected endpoints → menggunakan token otomatis
   - Run "Refresh Token" → access token diperbarui
   - Run "Logout" → tokens dihapus otomatis

2. **Resource Creation Flow**
   - Run "Get Menu Items" → `sample_menu_item_id` tersimpan
   - Run "Create Session" → `active_session_id` tersimpan
   - Run "Create Order" → gunakan session dan menu item yang tersimpan

3. **Error Testing**
   - Scripts akan mendeteksi dan log error responses
   - Struktur response error akan divalidasi

## 🔧 Customization

Anda bisa menambahkan logic khusus di scripts dengan:

```javascript
// Di pre-request script
if (pm.info.requestName === "Your Specific Request Name") {
    // Custom logic here
}

// Di post-response script
if (url.includes("/your-endpoint")) {
    // Custom logic here
}
```

## 🐛 Troubleshooting

- **Token tidak tersimpan**: Pastikan login response structure sesuai
- **Random data tidak generate**: Pastikan request name mengandung keyword yang tepat
- **Authorization header tidak ter-set**: Pastikan environment variable `access_token` ada

## 📊 Console Output

Scripts akan memberikan log yang informatif di Postman Console:

```
📤 POST http://localhost:3000/auth/login
⏱️  Response time: 245ms
📊 Status: 200 OK
✅ Login successful - User: user123 (admin)
✅ Request completed successfully
=====================================
```
