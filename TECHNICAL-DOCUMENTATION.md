# 🔧 WL-Menu API Technical Documentation

## 🏗️ Architecture Overview

### System Architecture
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Client Apps   │    │   API Gateway   │    │   Backend API   │
│  (Postman/Web)  │◄──►│   (Hapi.js)     │◄──►│   (Business)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                         │
                                ▼                         ▼
                    ┌─────────────────┐    ┌─────────────────┐
                    │  Authentication │    │   Database      │
                    │     (JWT)       │    │  (PostgreSQL)   │
                    └─────────────────┘    └─────────────────┘
```

### Technology Stack
- **Runtime**: Node.js 18+
- **Framework**: Hapi.js v21
- **Database**: PostgreSQL 14+
- **ORM**: Prisma v5
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: Joi + Domain Validation
- **Password**: bcrypt
- **Testing**: Jest + Newman

### Directory Structure
```
src/
├── Applications/           # Application Services
│   ├── security/          # Auth & Security services
│   └── use_case/          # Business use cases
├── Commons/               # Shared utilities
│   └── exceptions/        # Custom exceptions
├── Domains/               # Domain entities & repositories
│   ├── authentications/   # Auth domain
│   ├── menuItem/         # Menu domain
│   ├── products/         # Product domain
│   └── users/            # User domain
├── Infrastructures/       # Infrastructure layer
│   ├── container.js      # DI container
│   ├── database/         # Database configs
│   ├── http/             # HTTP server
│   ├── repository/       # Data repositories
│   └── security/         # Security implementations
└── Interfaces/           # Interface adapters
    └── http/             # HTTP handlers & routes
```

## 🔐 Security Implementation

### JWT Token Structure
```javascript
// Access Token Payload
{
  "id": "user-123",
  "email": "waiter@wlmenu.com", 
  "role": "waiter",
  "iat": 1690884000,
  "exp": 1690887600  // 1 hour
}

// Refresh Token Payload  
{
  "id": "user-123",
  "iat": 1690884000,
  "exp": 1693476000  // 30 days
}
```

### Password Security
- **Algorithm**: bcrypt with salt rounds 10
- **Minimum Length**: 6 characters
- **Pattern**: Letters + numbers recommended
- **Storage**: Hashed in database, never plain text

### Authentication Flow
```mermaid
sequenceDiagram
    Client->>API: POST /v1/auth/login
    API->>DB: Verify credentials
    DB-->>API: User data
    API->>API: Generate JWT tokens
    API-->>Client: Access + Refresh tokens
    
    Note over Client,API: Subsequent requests
    Client->>API: Request with Bearer token
    API->>API: Verify token
    API-->>Client: Protected resource
    
    Note over Client,API: Token refresh
    Client->>API: PUT /v1/authentications
    API->>API: Verify refresh token
    API-->>Client: New access token
```

## 📊 Database Schema

### Core Tables
```sql
-- Users (Waiters, Chefs, Admins)
Table users {
  id varchar(50) [pk]
  email varchar(255) [unique, not null]
  password varchar(255) [not null]
  fullname varchar(255) [not null]
  role user_role [not null]
  created_at timestamp [default: now()]
  updated_at timestamp [default: now()]
}

-- Refresh Tokens
Table authentications {
  token text [pk]
  created_at timestamp [default: now()]
}

-- Tables in Restaurant
Table tables {
  id serial [pk]
  code varchar(10) [unique, not null]
  capacity int [not null]
  location varchar(100)
  is_active boolean [default: true]
}

-- Dining Sessions
Table sessions {
  id serial [pk]
  table_id int [ref: > tables.id]
  waiter_id varchar(50) [ref: > users.id]
  started_at timestamp [default: now()]
  ended_at timestamp [null]
  state session_state [default: 'active']
}

-- Menu Categories
Table menu_categories {
  id serial [pk]
  name varchar(100) [not null]
  sort_order int [default: 0]
  is_active boolean [default: true]
}

-- Menu Items
Table menu_items {
  id serial [pk]
  name varchar(100) [not null]
  description text
  price decimal(10,2) [not null]
  category_id int [ref: > menu_categories.id]
  image_url varchar(255)
  preparation_time int [default: 15]
  is_active boolean [default: true]
  created_at timestamp [default: now()]
  updated_at timestamp [default: now()]
}

-- Orders
Table orders {
  id serial [pk]
  session_id int [ref: > sessions.id]
  waiter_id varchar(50) [ref: > users.id]
  state order_state [default: 'submitted']
  note text
  total_amount decimal(10,2) [default: 0]
  created_at timestamp [default: now()]
  updated_at timestamp [default: now()]
}

-- Order Items
Table order_items {
  id serial [pk]
  order_id int [ref: > orders.id]
  menu_item_id int [ref: > menu_items.id]
  quantity int [not null]
  unit_price decimal(10,2) [not null]
  total_price decimal(10,2) [not null]
  special_requests text
  state item_state [default: 'queued']
  created_at timestamp [default: now()]
  updated_at timestamp [default: now()]
}
```

### Enums
```sql
enum user_role {
  admin
  chef  
  waiter
}

enum session_state {
  active
  closed
}

enum order_state {
  submitted
  in_progress
  ready
  served
  partially_served
  cancelled
}

enum item_state {
  queued
  cooking
  ready
  served
  void
}
```

## 🔄 Business Logic

### Domain-Driven Design Principles

#### 1. User Domain
```javascript
// Domain Entity
class User {
  constructor(id, email, password, fullname, role) {
    this.id = id;
    this.email = email;
    this.password = password;
    this.fullname = fullname;
    this.role = role;
    
    this._validateEmail();
    this._validatePassword();
    this._validateRole();
  }
  
  _validateEmail() {
    if (!this.email || !this.email.includes('@')) {
      throw new InvariantError('Format email tidak valid');
    }
  }
  
  _validatePassword() {
    if (!this.password || this.password.length < 6) {
      throw new InvariantError('Password minimal 6 karakter');
    }
  }
  
  _validateRole() {
    const validRoles = ['admin', 'chef', 'waiter'];
    if (!validRoles.includes(this.role)) {
      throw new InvariantError('Role tidak valid');
    }
  }
}
```

#### 2. Order Domain
```javascript
class Order {
  constructor(sessionId, waiterId, note = '') {
    this.sessionId = sessionId;
    this.waiterId = waiterId;
    this.note = note;
    this.state = 'submitted';
    this.items = [];
    this.totalAmount = 0;
    
    this._validateSession();
  }
  
  addItem(menuItemId, quantity, unitPrice, specialRequests = '') {
    if (quantity <= 0) {
      throw new InvariantError('Quantity harus lebih dari 0');
    }
    
    const totalPrice = quantity * unitPrice;
    const item = new OrderItem(menuItemId, quantity, unitPrice, totalPrice, specialRequests);
    
    this.items.push(item);
    this.totalAmount += totalPrice;
  }
  
  updateState(newState) {
    const validTransitions = {
      'submitted': ['in_progress', 'cancelled'],
      'in_progress': ['ready', 'cancelled'],
      'ready': ['served', 'partially_served'],
      'served': [],
      'cancelled': []
    };
    
    if (!validTransitions[this.state].includes(newState)) {
      throw new InvariantError(`Tidak dapat mengubah status dari ${this.state} ke ${newState}`);
    }
    
    this.state = newState;
  }
}
```

### Use Case Implementation
```javascript
class AddOrderUseCase {
  constructor(orderRepository, sessionRepository, menuItemRepository) {
    this._orderRepository = orderRepository;
    this._sessionRepository = sessionRepository;
    this._menuItemRepository = menuItemRepository;
  }
  
  async execute(useCasePayload) {
    const { sessionId, waiterId, note, items } = useCasePayload;
    
    // Validate session exists and active
    const session = await this._sessionRepository.getSessionById(sessionId);
    if (!session || session.state !== 'active') {
      throw new NotFoundError('Session tidak ditemukan atau sudah ditutup');
    }
    
    // Create order
    const order = new Order(sessionId, waiterId, note);
    
    // Add items with price validation
    for (const item of items) {
      const menuItem = await this._menuItemRepository.getMenuItemById(item.menuItemId);
      if (!menuItem || !menuItem.isActive) {
        throw new NotFoundError(`Menu item ${item.menuItemId} tidak ditemukan`);
      }
      
      order.addItem(
        item.menuItemId, 
        item.quantity, 
        menuItem.price, 
        item.specialRequests
      );
    }
    
    // Save to database
    const savedOrder = await this._orderRepository.addOrder(order);
    return savedOrder;
  }
}
```

## 🔧 Configuration

### Environment Variables
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/wlmenu"

# JWT Secrets
ACCESS_TOKEN_KEY="your-super-secret-access-token-key"
REFRESH_TOKEN_KEY="your-super-secret-refresh-token-key"
ACCESS_TOKEN_AGE=3600          # 1 hour in seconds
REFRESH_TOKEN_AGE=2592000      # 30 days in seconds

# Server
HOST=localhost
PORT=5000
NODE_ENV=development

# Security
BCRYPT_SALT_ROUNDS=10
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_PER_USER=100        # requests per minute
RATE_LIMIT_PER_IP=1000         # requests per minute
```

### Prisma Configuration
```javascript
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
  output   = "../generated/prisma"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id       String   @id @default(cuid())
  email    String   @unique
  password String
  fullname String
  role     UserRole
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")
  
  // Relations
  sessions Session[]
  orders   Order[]
  
  @@map("users")
}

enum UserRole {
  admin
  chef
  waiter
  
  @@map("user_role")
}
```

## 📊 Monitoring & Logging

### Request Logging
```javascript
// Request/Response logging middleware
const requestLogging = {
  name: 'request-logging',
  register: async (server) => {
    server.ext('onRequest', (request, h) => {
      console.log(`${new Date().toISOString()} - ${request.method.toUpperCase()} ${request.path}`);
      return h.continue;
    });
    
    server.ext('onPreResponse', (request, h) => {
      const response = request.response;
      const statusCode = response.isBoom ? response.output.statusCode : response.statusCode;
      
      console.log(`${new Date().toISOString()} - Response: ${statusCode} for ${request.path}`);
      return h.continue;
    });
  }
};
```

### Error Tracking
```javascript
class ErrorLogger {
  static logError(error, context = {}) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      error: {
        name: error.name,
        message: error.message,
        stack: error.stack
      },
      context,
      level: 'error'
    };
    
    console.error(JSON.stringify(logEntry, null, 2));
    
    // In production, send to monitoring service
    // await monitoringService.sendError(logEntry);
  }
}
```

### Performance Monitoring
```javascript
// Response time tracking
server.ext('onRequest', (request, h) => {
  request.info.startTime = Date.now();
  return h.continue;
});

server.ext('onPreResponse', (request, h) => {
  const duration = Date.now() - request.info.startTime;
  
  if (duration > 1000) { // Log slow requests
    console.warn(`Slow request: ${request.path} took ${duration}ms`);
  }
  
  return h.continue;
});
```

## 🧪 Testing Strategy

### Test Structure
```
tests/
├── unit/                   # Unit tests
│   ├── domains/           # Domain entity tests
│   ├── applications/      # Use case tests
│   └── infrastructures/   # Repository tests
├── integration/           # Integration tests
│   ├── database/         # Database integration
│   └── http/             # API endpoint tests
└── e2e/                  # End-to-end tests
    └── workflows/        # Complete user workflows
```

### Unit Test Example
```javascript
// tests/unit/domains/orders/OrderEntity.test.js
describe('Order Entity', () => {
  describe('constructor', () => {
    it('should create order correctly', () => {
      const order = new Order(1, 'user-123', 'No spicy');
      
      expect(order.sessionId).toEqual(1);
      expect(order.waiterId).toEqual('user-123');
      expect(order.note).toEqual('No spicy');
      expect(order.state).toEqual('submitted');
      expect(order.items).toEqual([]);
      expect(order.totalAmount).toEqual(0);
    });
    
    it('should throw error when sessionId is invalid', () => {
      expect(() => new Order(null, 'user-123'))
        .toThrowError('Session ID harus diisi');
    });
  });
  
  describe('addItem', () => {
    it('should add item correctly', () => {
      const order = new Order(1, 'user-123');
      
      order.addItem(1, 2, 25000, 'Extra crispy');
      
      expect(order.items).toHaveLength(1);
      expect(order.items[0].quantity).toEqual(2);
      expect(order.totalAmount).toEqual(50000);
    });
  });
});
```

### Integration Test Example
```javascript
// tests/integration/http/orders.test.js
describe('/v1/orders', () => {
  let server;
  let accessToken;
  
  beforeAll(async () => {
    server = await createServer();
    await server.start();
    
    // Login to get token
    const loginResponse = await server.inject({
      method: 'POST',
      url: '/v1/auth/login',
      payload: {
        email: 'waiter@test.com',
        password: 'password123'
      }
    });
    
    accessToken = JSON.parse(loginResponse.payload).data.accessToken;
  });
  
  afterAll(async () => {
    await server.stop();
  });
  
  describe('POST /v1/orders', () => {
    it('should create order successfully', async () => {
      const response = await server.inject({
        method: 'POST',
        url: '/v1/orders',
        headers: {
          authorization: `Bearer ${accessToken}`
        },
        payload: {
          sessionId: 1,
          note: 'Test order',
          items: [
            { menuItemId: 1, quantity: 2 }
          ]
        }
      });
      
      expect(response.statusCode).toEqual(201);
      const { data } = JSON.parse(response.payload);
      expect(data.order).toBeDefined();
      expect(data.order.items).toHaveLength(1);
    });
  });
});
```

## 🚀 Deployment

### Docker Configuration
```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci --only=production

# Copy source code
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Expose port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:5000/health || exit 1

# Start application
CMD ["npm", "start"]
```

### Docker Compose
```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://wlmenu:password@db:5432/wlmenu
    depends_on:
      - db
    restart: unless-stopped
    
  db:
    image: postgres:14-alpine
    environment:
      - POSTGRES_DB=wlmenu
      - POSTGRES_USER=wlmenu
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    restart: unless-stopped

volumes:
  postgres_data:
```

### CI/CD Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy API

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Run API tests
        run: |
          npm start &
          sleep 10
          newman run postman/wl-menu-api.postman_collection.json \
            -e postman/wl-menu-test.postman_environment.json
  
  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to production
        run: echo "Deploy to production server"
```

## 📚 Additional Resources

### API Client Examples

#### JavaScript/Node.js
```javascript
const axios = require('axios');

class WLMenuAPI {
  constructor(baseURL = 'http://localhost:5000') {
    this.client = axios.create({ baseURL });
    this.accessToken = null;
  }
  
  async login(email, password) {
    const response = await this.client.post('/v1/auth/login', {
      email, password
    });
    
    this.accessToken = response.data.data.accessToken;
    this.client.defaults.headers.Authorization = `Bearer ${this.accessToken}`;
    
    return response.data;
  }
  
  async createOrder(sessionId, items, note = '') {
    const response = await this.client.post('/v1/orders', {
      session_id: sessionId,
      items,
      note
    });
    
    return response.data;
  }
  
  async getReadyItems() {
    const response = await this.client.get('/v1/serve/ready-items');
    return response.data;
  }
}

// Usage
const api = new WLMenuAPI();
await api.login('waiter@wlmenu.com', 'password123');
const order = await api.createOrder(1, [
  { menu_item_id: 1, qty: 2 }
]);
```

#### Python
```python
import requests

class WLMenuAPI:
    def __init__(self, base_url='http://localhost:5000'):
        self.base_url = base_url
        self.session = requests.Session()
        self.access_token = None
    
    def login(self, email, password):
        response = self.session.post(f'{self.base_url}/v1/auth/login', json={
            'email': email,
            'password': password
        })
        
        data = response.json()
        self.access_token = data['data']['accessToken']
        self.session.headers.update({
            'Authorization': f'Bearer {self.access_token}'
        })
        
        return data
    
    def create_order(self, session_id, items, note=''):
        response = self.session.post(f'{self.base_url}/v1/orders', json={
            'session_id': session_id,
            'items': items,
            'note': note
        })
        
        return response.json()

# Usage
api = WLMenuAPI()
api.login('waiter@wlmenu.com', 'password123')
order = api.create_order(1, [{'menu_item_id': 1, 'qty': 2}])
```

---

**📚 WL-Menu API Technical Documentation v1.0.0**  
**Last Updated**: August 1, 2025  
**Target Audience**: Developers, System Integrators, DevOps Engineers
