# WL-Menu Backend Server Configuration

## 🌍 Environment Configuration

Aplikasi ini mendukung dua mode environment:

### Development Mode
- **Host**: `localhost` 
- **Port**: `5000`
- **Environment**: `development`

### Production Mode  
- **Host**: `0.0.0.0` (accepts connections from any IP)
- **Port**: `5000`
- **Environment**: `production`

## 🚀 Running the Server

### Development (localhost)
```bash
npm run start:dev
# atau
npm run start-dev
```

### Production (0.0.0.0)
```bash
npm run start:prod
# atau 
npm start
```

## 📁 Configuration Files

- `.env` - Development environment variables (localhost)
- `.env.production` - Production environment variables (0.0.0.0)

## 🔧 Helper Scripts

### Windows
```bash
.\start-server.bat dev      # Start development server
.\start-server.bat prod     # Start production server
.\start-server.bat test-dev # Test development environment
.\start-server.bat test-prod # Test production environment
```

### Linux/Mac
```bash
./start-server.sh dev       # Start development server
./start-server.sh prod      # Start production server
./start-server.sh test-dev  # Test development environment
./start-server.sh test-prod # Test production environment
```

## 📋 Features

### Authentication
- ✅ Login endpoint returns both `access_token` and `refresh_token`
- ✅ Refresh tokens are automatically stored in database
- ✅ Refresh token endpoint for getting new access tokens
- ✅ Logout endpoint removes refresh token from database

### API Endpoints
- 🔐 Authentication (`/v1/auth/*`)
- 📋 Menu Management (`/v1/menu/*`)
- 🪑 Restaurant Tables (`/v1/restaurant/tables/*`)
- 🍽️ Dining Sessions (`/v1/dining/sessions/*`)
- 🛒 Order Management (`/v1/orders/*`)

## 🧪 Testing

### API Testing with Postman
```bash
# Development environment
newman run postman/wl-menu-api-final.postman_collection.json -e postman/wl-menu-development.postman_environment.json

# Production environment
newman run postman/wl-menu-api-final.postman_collection.json -e postman/wl-menu-production.postman_environment.json
```

### Quick Login Test
```bash
node test-login-refresh-token.js
```

### Database Storage Test
```bash
node test-refresh-token-storage.js
```

## 🔑 Authentication Flow

1. **Login** → Returns `access_token` + `refresh_token`
2. **Refresh Token Storage** → `refresh_token` saved to database
3. **API Requests** → Use `access_token` in Authorization header
4. **Token Refresh** → Use `refresh_token` to get new `access_token`
5. **Logout** → `refresh_token` removed from database

## 🌐 Network Access

### Development
- Server accessible only from `localhost`
- Ideal for local development and testing

### Production  
- Server accessible from any IP address (`0.0.0.0`)
- Suitable for deployment and external access

## 📦 Environment Variables

| Variable | Development | Production | Description |
|----------|-------------|------------|-------------|
| `HOST` | `localhost` | `0.0.0.0` | Server bind address |
| `PORT` | `5000` | `5000` | Server port |
| `NODE_ENV` | `development` | `production` | Environment mode |

## 🔧 Dependencies

- **cross-env**: Cross-platform environment variable setting
- **nodemon**: Development file watching and auto-restart
- **hapi**: Web framework
- **prisma**: Database ORM
- **jwt**: Authentication tokens
