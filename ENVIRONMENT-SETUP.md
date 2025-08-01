# Environment Setup Guide

## 🔧 Quick Setup

1. **Copy environment templates:**
   ```bash
   cp .env.example .env
   cp .env.production.example .env.production
   ```

2. **Fill in your database credentials in `.env`:**
   ```properties
   DATABASE_URL="postgresql://username:password@host:port/database?schema=public"
   ACCESS_TOKEN_KEY=your_secret_key_here
   REFRESH_TOKEN_KEY=your_secret_key_here
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Setup database:**
   ```bash
   npx prisma migrate dev
   npm run seed
   ```

5. **Start development server:**
   ```bash
   npm run start:dev
   ```

## 🔑 Generating Secret Keys

For secure token keys, you can generate them using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 🌍 Environment Modes

- **Development**: `npm run start:dev` (localhost:5000)
- **Production**: `npm run start:prod` (0.0.0.0:5000)

## 📁 Important Files

- `.env` - Development configuration (not tracked in git)
- `.env.production` - Production configuration (not tracked in git)
- `.env.example` - Template for development setup
- `.env.production.example` - Template for production setup
