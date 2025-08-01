# Backend API Integration

Panduan sederhana untuk integrasi dengan real backend API.

## 🎯 Overview

**Base URL**: `https://your-api.com/v1`  
**Format**: JSON dengan snake_case  
**Auth**: Bearer Token (JWT)

## 📱 Services Ready

| Service | Endpoints | Status |
|---------|-----------|--------|
| Authentication | 4 | ✅ Ready |
| Menu Management | 4 | ✅ Ready |
| Dining Session | 6 | ✅ Ready |
| Order Management | 6 | ✅ Ready |

**Total**: 20 API endpoints

## 🔄 Switch Mock/Real API

Di setiap `*_api_service.dart` file:

```dart
static const bool USE_MOCK_API = true; // Ganti ke false untuk real API
```

## 📋 API Endpoints

### Authentication

#### `POST /v1/auth/login`
**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "role": "customer"
  }
}
```

#### `POST /v1/auth/logout`
**Headers:** `Authorization: Bearer {token}`
**Response:**
```json
{
  "message": "Successfully logged out"
}
```

#### `GET /v1/auth/me`
**Headers:** `Authorization: Bearer {token}`
**Response:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "name": "John Doe",
  "role": "customer"
}
```

#### `POST /v1/auth/refresh`
**Headers:** `Authorization: Bearer {token}`
**Response:**
```json
{
  "access_token": "new_token_here",
  "token_type": "Bearer",
  "expires_in": 3600
}
```

### Menu

#### `GET /v1/menu/categories`
**Response:**
```json
[
  {"id": 1, "name": "Appetizer", "is_active": true},
  {"id": 2, "name": "Main Course", "is_active": true}
]
```

#### `GET /v1/menu/categories/{id}`
**Response:**
```json
{
  "id": 1,
  "name": "Appetizer",
  "is_active": true
}
```

#### `GET /v1/menu/items?category_id={id}`
**Response:**
```json
[
  {
    "id": 1,
    "category_id": 1,
    "name": "Chicken Wings",
    "price": 25000,
    "is_active": true
  }
]
```

#### `GET /v1/menu/items/{id}`
**Response:**
```json
{
  "id": 1,
  "category_id": 1,
  "name": "Chicken Wings",
  "price": 25000,
  "is_active": true
}
```

### Dining Session

#### `POST /v1/dining/sessions`
**Request:**
```json
{
  "table_code": "T01",
  "started_by_id": 1
}
```
**Response:**
```json
{
  "id": 1001,
  "table_id": 1,
  "table_code": "T01",
  "started_by_id": 1,
  "started_at": "2025-08-01T10:00:00Z",
  "ended_at": null,
  "state": "inProgress"
}
```

#### `GET /v1/dining/sessions/{id}`
**Response:**
```json
{
  "id": 1001,
  "table_id": 1,
  "table_code": "T01",
  "started_by_id": 1,
  "started_at": "2025-08-01T10:00:00Z",
  "state": "inProgress"
}
```

#### `GET /v1/dining/sessions/active`
**Response:**
```json
[
  {
    "id": 1001,
    "table_code": "T01",
    "started_at": "2025-08-01T10:00:00Z",
    "state": "inProgress"
  }
]
```

#### `PUT /v1/dining/sessions/{id}/state`
**Request:**
```json
{
  "state": "completed"
}
```
**Response:**
```json
{
  "id": 1001,
  "state": "completed",
  "ended_at": "2025-08-01T12:00:00Z"
}
```

#### `GET /v1/restaurant/tables`
**Response:**
```json
[
  {"id": 1, "code": "T01", "capacity": 2, "is_active": true},
  {"id": 2, "code": "T02", "capacity": 4, "is_active": true}
]
```

#### `GET /v1/restaurant/tables/{code}`
**Response:**
```json
{
  "id": 1,
  "code": "T01",
  "capacity": 2,
  "is_active": true
}
```

### Orders

#### `POST /v1/orders`
**Request:**
```json
{
  "session_id": 1001,
  "items": [
    {
      "menu_item_id": 1,
      "quantity": 2,
      "note": "Pedas level 3"
    }
  ],
  "note": "Mohon diantar cepat"
}
```
**Response:**
```json
{
  "id": 2001,
  "session_id": 1001,
  "state": "pending",
  "note": "Mohon diantar cepat",
  "items": [
    {
      "id": 3001,
      "order_id": 2001,
      "menu_item_id": 1,
      "quantity": 2,
      "price_snapshot": 25000.0,
      "current_state": "pending",
      "note": "Pedas level 3"
    }
  ],
  "created_at": "2025-08-01T11:00:00Z"
}
```

#### `GET /v1/orders/{id}`
**Response:**
```json
{
  "id": 2001,
  "session_id": 1001,
  "state": "in_preparation",
  "note": "Mohon diantar cepat",
  "items": [
    {
      "id": 3001,
      "menu_item_id": 1,
      "quantity": 2,
      "current_state": "in_preparation",
      "note": "Pedas level 3",
      "menu_item": {
        "id": 1,
        "name": "Chicken Wings",
        "price": 25000
      }
    }
  ]
}
```

#### `GET /v1/orders/session/{sessionId}`
**Response:**
```json
[
  {
    "id": 2001,
    "session_id": 1001,
    "state": "completed",
    "items": [...]
  }
]
```

#### `PUT /v1/orders/{id}/state`
**Request:**
```json
{
  "new_state": "in_preparation"
}
```
**Response:**
```json
{
  "id": 2001,
  "state": "in_preparation",
  "updated_at": "2025-08-01T11:30:00Z"
}
```

#### `PUT /v1/order-items/{id}/state`
**Request:**
```json
{
  "new_state": "ready"
}
```
**Response:**
```json
{
  "id": 3001,
  "order_id": 2001,
  "current_state": "ready",
  "updated_at": "2025-08-01T11:45:00Z"
}
```

#### `GET /v1/orders/active`
**Response:**
```json
[
  {
    "id": 2001,
    "session_id": 1001,
    "state": "in_preparation",
    "items": [...]
  }
]
```

## 🔧 Implementation

1. **Set real API**: Change `USE_MOCK_API = false`
2. **Update URL**: Change `API_BASE_URL` di setiap service
3. **Add HTTP calls**: Replace `throw UnimplementedError()` dengan real HTTP calls
4. **Add auth header**: Include Bearer token dalam requests

## 📝 Example Real API Call

```dart
// Di order_api_service.dart
static Future<Map<String, dynamic>> createOrder({
  required int sessionId,
  required List<Map<String, dynamic>> items,
  String? note,
}) async {
  if (USE_MOCK_API) {
    // ... mock code
  }
  
  // Real API call
  final response = await http.post(
    Uri.parse('$API_BASE_URL/orders'),
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $token',
    },
    body: jsonEncode({
      'session_id': sessionId,
      'items': items,
      'note': note,
    }),
  );
  
  if (response.statusCode == 201) {
    return jsonDecode(response.body);
  }
  
  throw Exception('Failed to create order');
}
```

---

**Updated**: August 1, 2025  
**Status**: All services ready for integration
