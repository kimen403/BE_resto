# 🍽️ WL-Menu Restaurant Management API

## 📋 Overview
WL-Menu adalah sistem manajemen restoran modern yang menyediakan API RESTful untuk:

### 🎯 Core Features
- 🔐 **Authentication & Authorization** - JWT-based waiter authentication
- 🪑 **Table Session Management** - Digital table session tracking
- 📋 **Order Management** - Complete order lifecycle with real-time status
- 🍜 **Menu Management** - Category and item management
- 👨‍🍳 **Kitchen Integration** - Food preparation status tracking
- 📊 **Real-time Updates** - Live order and kitchen status

### 🏗️ Architecture
- **Framework**: Hapi.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT (Access + Refresh tokens)
- **Validation**: Domain-Driven Validation
- **Error Handling**: Standardized error responses

## 🔒 Validation Strategy
API ini menggunakan **Domain-Driven Validation** dimana semua validasi input dilakukan di level domain entities, bukan di level HTTP routes. Ini memastikan:
- ✅ Konsistensi validasi di seluruh aplikasi
- 🎯 Business rules terpusat di domain layer
- 🇮🇩 Error messages yang informatif dalam bahasa Indonesia
- 🛡️ Data integrity di semua layer

## 🌐 Base URL
- **Development**: `http://localhost:5000`
- **Production**: `https://api.wlmenu.com` (coming soon)

## 🔐 Authentication

### 🎫 Token Requirements
All endpoints except login require JWT token in Authorization header:
```http
Authorization: Bearer <jwt_token>
```

### 🔄 Token Lifecycle
- **Access Token**: 1 hour expiration (for API requests)
- **Refresh Token**: 30 days expiration (for token renewal)
- **Auto-refresh**: Recommended to refresh when access token expires

### 👤 User Roles
- 👑 **admin**: Full system administrator access
- 👨‍🍳 **chef**: Kitchen operations and order status updates
- 👨‍💼 **waiter**: Table service and order management

---

## 📚 API Endpoints

### 🔐 Authentication Endpoints

#### 1. 🚪 Login Waiter
**POST** `/v1/auth/login`

**Description**: Authenticate waiter and get access tokens

**Request Body:**
```json
{
  "email": "waiter@wlmenu.com",
  "password": "admin123"
}
```

**Success Response (201):**
```json
{
  "status": "success",
  "message": "Authentication berhasil ditambahkan",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (400):**
```json
{
  "status": "fail",
  "message": "Email atau password salah"
}
```

#### 2. 🔄 Refresh Token
**PUT** `/v1/authentications`

**Description**: Refresh access token using refresh token

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response (200):**
```json
{
  "status": "success",
  "message": "Access Token berhasil diperbarui",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 3. 🚪 Logout
**POST** `/v1/auth/logout`

**Description**: Logout user and invalidate refresh token

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response (200):**
```json
{
  "status": "success",
  "message": "Refresh token berhasil dihapus"
}
```

---

### 🪑 Table Session Management

#### 1. 🚀 Buka Sesi Meja
**POST** `/v1/sessions`

**Description**: Start a new dining session for a table

**Request Body:**
```json
{
  "table_code": "T01"
}
```

**Success Response (201):**
**Success Response (201):**
```json
{
  "status": "success",
  "message": "Session created successfully",
  "data": {
    "session": {
      "id": 1,
      "table_code": "T01",
      "table_id": 1,
      "started_at": "2025-08-01T10:00:00.000Z",
      "state": "active"
    }
  }
}
```

**Error Response (400):**
```json
{
  "status": "fail",
  "message": "Meja T01 sedang digunakan"
}
```

#### 2. 📋 Lihat Semua Sesi Aktif
**GET** `/v1/sessions`

**Description**: Get all active table sessions

**Query Parameters:**
- `status` (optional): Filter by session status (active, closed)

**Success Response (200):**
```json
{
  "status": "success",
  "data": {
    "sessions": [
      {
        "id": 1,
        "table_code": "T01",
        "table_id": 1,
        "started_at": "2025-08-01T10:00:00.000Z",
        "state": "active",
        "orders_count": 2
      }
    ]
  }
}
```

#### 3. 🔍 Detail Sesi
**GET** `/v1/sessions/{session_id}`

**Description**: Get detailed information about a specific session

**Success Response (200):**
```json
{
  "status": "success",
  "data": {
    "session": {
      "id": 1,
      "table_code": "T01",
      "table_id": 1,
      "started_at": "2025-08-01T10:00:00.000Z",
      "state": "active",
      "orders": [
        {
          "id": 1,
          "created_at": "2025-08-01T10:15:00.000Z",
          "state": "submitted",
          "total_items": 3
        }
      ]
    }
  }
}
```

#### 4. 🔒 Tutup Sesi
**PATCH** `/v1/sessions/{session_id}/close`

**Description**: Close an active table session

**Request Body:**
```json
{}
```

**Success Response (200):**
```json
{
  "status": "success",
  "message": "Session closed successfully",
  "data": {
    "session": {
      "id": 1,
      "table_code": "T01",
      "ended_at": "2025-08-01T11:00:00.000Z",
      "state": "closed"
    }
  }
}
```

---

### 🍜 Menu Management

#### 1. 📂 Ambil Semua Kategori Menu
**GET** `/v1/menu/categories`

**Description**: Get all menu categories with sorting

**Success Response (200):**
**Success Response (200):**
```json
{
  "status": "success",
  "data": {
    "categories": [
      {
        "id": 1,
        "name": "Appetizers",
        "sort_order": 1,
        "items_count": 5
      },
      {
        "id": 2,
        "name": "Main Course",
        "sort_order": 2,
        "items_count": 12
      },
      {
        "id": 3,
        "name": "Beverages",
        "sort_order": 3,
        "items_count": 8
      }
    ]
  }
}
```

#### 2. 🍽️ Ambil Item dalam Kategori
**GET** `/v1/menu/items`

**Description**: Get menu items with optional category filtering

**Query Parameters:**
- `category_id` (optional): Filter by category ID
- `active_only` (optional): Show only active items (default: true)

**Success Response (200):**
**Success Response (200):**
```json
{
  "status": "success",
  "data": {
    "items": [
      {
        "id": 1,
        "name": "Spring Rolls",
        "description": "Fresh spring rolls with vegetables",
        "price": 25000,
        "categoryId": 1,
        "isActive": true,
        "image_url": "/images/spring-rolls.jpg",
        "preparation_time": 15,
        "category": {
          "id": 1,
          "name": "Appetizers",
          "sortOrder": 1
        }
      },
      {
        "id": 2,
        "name": "Chicken Satay",
        "description": "Grilled chicken skewers with peanut sauce",
        "price": 35000,
        "categoryId": 1,
        "isActive": true,
        "image_url": "/images/chicken-satay.jpg",
        "preparation_time": 20,
        "category": {
          "id": 1,
          "name": "Appetizers",
          "sortOrder": 1
        }
      }
    ]
  }
}
```

#### 3. 🍽️ Detail Item Menu
**GET** `/v1/menu/items/{item_id}`

**Description**: Get detailed information about a specific menu item

**Success Response (200):**
```json
{
  "status": "success",
  "data": {
    "item": {
      "id": 1,
      "name": "Spring Rolls",
      "description": "Fresh spring rolls with vegetables",
      "price": 25000,
      "categoryId": 1,
      "isActive": true,
      "image_url": "/images/spring-rolls.jpg",
      "preparation_time": 15,
      "ingredients": ["Vegetables", "Rice paper", "Herbs"],
      "allergens": ["None"],
      "category": {
        "id": 1,
        "name": "Appetizers",
        "sortOrder": 1
      }
    }
  }
}
```

---

### 📋 Order Management

#### 1. 🛒 Kirim Pesanan (Order)
**POST** `/v1/orders`

**Description**: Create a new order for a table session

**Request Body:**
```json
{
  "session_id": 1,
  "note": "No spicy please, extra sauce",
  "items": [
    {
      "menu_item_id": 1,
      "qty": 2,
      "special_requests": "Extra crispy"
    },
    {
      "menu_item_id": 3,
      "qty": 1,
      "special_requests": ""
    }
  ]
}
```

**Success Response (201):**
**Success Response (201):**
```json
{
  "status": "success",
  "message": "Order created successfully",
  "data": {
    "order": {
      "order_id": 1,
      "session_id": 1,
      "created_at": "2025-08-01T10:15:00.000Z",
      "state": "submitted",
      "note": "No spicy please, extra sauce",
      "total_amount": 85000,
      "items": [
        {
          "id": 1,
          "menu_item_id": 1,
          "menu_item_name": "Spring Rolls",
          "quantity": 2,
          "unit_price": 25000,
          "total_price": 50000,
          "price_snapshot": 25000,
          "current_state": "queued",
          "special_requests": "Extra crispy"
        },
        {
          "id": 2,
          "menu_item_id": 3,
          "menu_item_name": "Chicken Satay",
          "quantity": 1,
          "unit_price": 35000,
          "total_price": 35000,
          "price_snapshot": 35000,
          "current_state": "queued",
          "special_requests": ""
        }
      ]
    }
  }
}
```

**Error Response (400):**
```json
{
  "status": "fail",
  "message": "Session tidak ditemukan atau sudah ditutup"
}
```

#### 2. 📋 Lihat Semua Pesanan
**GET** `/v1/orders`

**Description**: Get all orders with optional filtering

**Query Parameters:**
- `session_id` (optional): Filter by session ID
- `state` (optional): Filter by order state
- `date` (optional): Filter by date (YYYY-MM-DD)

**Success Response (200):**
```json
{
  "status": "success",
  "data": {
    "orders": [
      {
        "order_id": 1,
        "session_id": 1,
        "table_code": "T01",
        "created_at": "2025-08-01T10:15:00.000Z",
        "state": "in_progress",
        "total_amount": 85000,
        "items_count": 2
      },
      {
        "order_id": 2,
        "session_id": 1,
        "table_code": "T01",
        "created_at": "2025-08-01T10:30:00.000Z",
        "state": "submitted",
        "total_amount": 45000,
        "items_count": 1
      }
    ]
  }
}
```

#### 3. 🔍 Detail Pesanan
**GET** `/v1/orders/{order_id}`

**Description**: Get detailed information about a specific order

**Success Response (200):**
```json
{
  "status": "success",
  "data": {
    "order": {
      "order_id": 1,
      "session_id": 1,
      "table_code": "T01",
      "created_at": "2025-08-01T10:15:00.000Z",
      "state": "in_progress",
      "note": "No spicy please, extra sauce",
      "total_amount": 85000,
      "items": [
        {
          "id": 1,
          "menu_item_id": 1,
          "menu_item_name": "Spring Rolls",
          "quantity": 2,
          "unit_price": 25000,
          "total_price": 50000,
          "current_state": "cooking",
          "special_requests": "Extra crispy",
          "estimated_ready_time": "2025-08-01T10:30:00.000Z"
        }
      ]
    }
  }
}
```

#### 4. 🔄 Update Status Pesanan
**PATCH** `/v1/orders/{order_id}/status`

**Description**: Update order status (chef/kitchen use)

**Request Body:**
```json
{
  "new_state": "ready"
}
```

**Success Response (200):**
```json
{
  "status": "success",
  "message": "Order status updated successfully",
  "data": {
    "order": {
      "order_id": 1,
      "state": "ready",
      "updated_at": "2025-08-01T10:25:00.000Z"
    }
  }
}
```

---

### 🍽️ Kitchen & Service Management

#### 1. 👀 Lihat Hidangan Siap Antar
**GET** `/v1/serve/ready-items`

**Description**: Get all food items ready to be served

**Success Response (200):**
**Success Response (200):**
```json
{
  "status": "success",
  "data": {
    "items": [
      {
        "order_item_id": 1,
        "menu_item_name": "Spring Rolls",
        "quantity": 2,
        "table_code": "T01",
        "order_id": 1,
        "session_id": 1,
        "special_requests": "Extra crispy",
        "ready_since": "2025-08-01T10:25:00.000Z",
        "priority": "normal"
      },
      {
        "order_item_id": 3,
        "menu_item_name": "Chicken Satay",
        "quantity": 1,
        "table_code": "T03",
        "order_id": 2,
        "session_id": 3,
        "special_requests": "",
        "ready_since": "2025-08-01T10:20:00.000Z",
        "priority": "high"
      }
    ]
  }
}
```

#### 2. ✅ Tandai Sudah Diantar
**PATCH** `/v1/order-items/{order_item_id}`

**Description**: Mark an order item as served

**Request Body:**
```json
{
  "new_state": "served"
}
```

**Success Response (200):**
```json
{
  "status": "success",
  "message": "Order item state updated successfully",
  "data": {
    "order_item": {
      "order_item_id": 1,
      "menu_item_name": "Spring Rolls",
      "quantity": 2,
      "current_state": "served",
      "table_code": "T01",
      "served_at": "2025-08-01T10:30:00.000Z"
    }
  }
}
```

#### 3. 👨‍🍳 Kitchen Queue
**GET** `/v1/kitchen/queue`

**Description**: Get kitchen preparation queue (chef view)

**Query Parameters:**
- `state` (optional): Filter by item state (queued, cooking, ready)

**Success Response (200):**
```json
{
  "status": "success",
  "data": {
    "queue": [
      {
        "order_item_id": 5,
        "menu_item_name": "Beef Rendang",
        "quantity": 1,
        "table_code": "T02",
        "order_id": 3,
        "current_state": "queued",
        "special_requests": "Medium spicy",
        "ordered_at": "2025-08-01T10:35:00.000Z",
        "estimated_prep_time": 30,
        "priority": "normal"
      }
    ]
  }
}
```

#### 4. 🔄 Update Item Status (Kitchen)
**PATCH** `/v1/kitchen/items/{order_item_id}`

**Description**: Update individual item cooking status

**Request Body:**
```json
{
  "new_state": "cooking",
  "estimated_ready_time": "2025-08-01T11:00:00.000Z"
}
```

**Success Response (200):**
```json
{
  "status": "success",
  "message": "Item status updated successfully",
  "data": {
    "item": {
      "order_item_id": 5,
      "current_state": "cooking",
      "estimated_ready_time": "2025-08-01T11:00:00.000Z",
      "updated_at": "2025-08-01T10:40:00.000Z"
    }
  }
}
```

---

## 📊 Status & State Management

### 🍽️ Item States
| State | Description | Next Actions |
|-------|-------------|--------------|
| `queued` | 📋 Item baru saja dipesan | Chef dapat mulai memasak |
| `cooking` | 👨‍🍳 Item sedang dimasak | Chef menandai selesai ketika siap |
| `ready` | ✅ Item siap diantar | Waiter mengambil dan mengantar |
| `served` | 🍽️ Item sudah diantar ke meja | Selesai |
| `void` | ❌ Item dibatalkan | Tidak dapat diubah |

### 📋 Order States
| State | Description | Triggers |
|-------|-------------|----------|
| `submitted` | 📝 Order baru dibuat | Waiter membuat pesanan |
| `in_progress` | ⚙️ Order sedang diproses | Minimal 1 item mulai cooking |
| `ready` | ✅ Order siap | Semua item ready |
| `served` | 🎉 Order sudah selesai | Semua item served |
| `partially_served` | 🔄 Order sebagian sudah diantar | Sebagian item served |
| `cancelled` | ❌ Order dibatalkan | Manual cancellation |

### 🪑 Session States
| State | Description | Duration |
|-------|-------------|----------|
| `active` | 🟢 Sesi meja aktif | Sampai ditutup manual |
| `closed` | 🔴 Sesi sudah ditutup | Permanent |

---

## 🔧 Error Handling

### Standard Error Response Format
```json
{
  "status": "fail|error",
  "message": "Deskripsi error dalam bahasa Indonesia",
  "code": "ERROR_CODE",
  "details": {
    "field": "Informasi tambahan"
  }
}
```

### Common HTTP Status Codes
- **200 OK** - Request berhasil
- **201 Created** - Resource berhasil dibuat
- **400 Bad Request** - Input tidak valid
- **401 Unauthorized** - Token tidak valid atau expired
- **403 Forbidden** - Tidak memiliki permission
- **404 Not Found** - Resource tidak ditemukan
- **409 Conflict** - Resource conflict (e.g., meja sudah digunakan)
- **500 Internal Server Error** - Server error

### Error Examples

#### Validation Error (400)
```json
{
  "status": "fail",
  "message": "Data input tidak valid",
  "code": "VALIDATION_ERROR",
  "details": {
    "email": "Format email tidak valid",
    "password": "Password minimal 6 karakter"
  }
}
```

#### Authentication Error (401)
```json
{
  "status": "fail",
  "message": "Token tidak valid atau sudah expired",
  "code": "INVALID_TOKEN"
}
```

#### Resource Not Found (404)
```json
{
  "status": "fail",
  "message": "Menu item tidak ditemukan",
  "code": "RESOURCE_NOT_FOUND"
}
```

#### Business Logic Error (409)
```json
{
  "status": "fail",
  "message": "Meja T01 sedang digunakan",
  "code": "TABLE_OCCUPIED"
}
```

---

## 🚀 Usage Examples

### Complete Workflow Example

#### 1. Login
```bash
curl -X POST http://localhost:5000/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"waiter@wlmenu.com","password":"admin123"}'
```

#### 2. Start Table Session
```bash
curl -X POST http://localhost:5000/v1/sessions \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"table_code":"T01"}'
```

#### 3. Get Menu Categories
```bash
curl -X GET http://localhost:5000/v1/menu/categories \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### 4. Get Menu Items
```bash
curl -X GET "http://localhost:5000/v1/menu/items?category_id=1" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### 5. Create Order
```bash
curl -X POST http://localhost:5000/v1/orders \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": 1,
    "note": "No spicy please",
    "items": [
      {"menu_item_id": 1, "qty": 2},
      {"menu_item_id": 3, "qty": 1}
    ]
  }'
```

#### 6. Check Ready Items
```bash
curl -X GET http://localhost:5000/v1/serve/ready-items \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### 7. Mark as Served
```bash
curl -X PATCH http://localhost:5000/v1/order-items/1 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"new_state":"served"}'
```

#### 8. Close Session
```bash
curl -X PATCH http://localhost:5000/v1/sessions/1/close \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

---

## 🔗 API Testing

### Postman Collection
Import the complete Postman collection untuk testing:
- **Collection**: `postman/wl-menu-api.postman_collection.json`
- **Environment**: `postman/wl-menu-development.postman_environment.json`

### Quick Test Commands
```bash
# Test all endpoints
newman run postman/wl-menu-api.postman_collection.json \
  -e postman/wl-menu-development.postman_environment.json

# Performance test
newman run postman/wl-menu-api.postman_collection.json \
  -e postman/wl-menu-development.postman_environment.json \
  --iteration-count 5
```

---

## 📈 Performance & Scalability

### Response Time Targets
- **Authentication**: < 200ms
- **Menu Operations**: < 50ms
- **Order Operations**: < 100ms
- **Session Management**: < 75ms

### Rate Limiting
- **Per User**: 100 requests/minute
- **Per IP**: 1000 requests/minute
- **Login Attempts**: 5 attempts/hour per email

### Caching Strategy
- **Menu Items**: 5 minutes cache
- **Categories**: 15 minutes cache
- **User Sessions**: Redis-based
- **Static Assets**: CDN cached

---

## 🛡️ Security Features

### Authentication & Authorization
- ✅ JWT-based authentication
- ✅ Role-based access control
- ✅ Token refresh mechanism
- ✅ Secure password hashing

### Data Protection
- ✅ Input validation & sanitization
- ✅ SQL injection prevention (Prisma ORM)
- ✅ XSS protection
- ✅ CORS configuration

### Monitoring & Logging
- ✅ Request/response logging
- ✅ Error tracking
- ✅ Performance monitoring
- ✅ Security event logging

---

## 📝 Changelog

### Version 1.0.0 (Current)
- ✅ Complete authentication system
- ✅ Table session management
- ✅ Order lifecycle management
- ✅ Menu management
- ✅ Kitchen integration
- ✅ Real-time status updates

### Planned Features (v1.1.0)
- 🔄 Real-time notifications (WebSocket)
- 📊 Analytics dashboard
- 💳 Payment integration
- 📱 Mobile app support
- 🏪 Multi-restaurant support

---

## 📞 Support

- **API Documentation**: This document
- **Postman Collection**: `/postman/` directory
- **Test Results**: `/test-results/` directory
- **Quick Start**: `QUICK-START.md`

---

**🚀 WL-Menu API v1.0.0**  
**Last Updated**: August 1, 2025  
**Maintained by**: WL-Menu Development Team
