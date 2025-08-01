# 🧪 Clean TDD Test Structure

## 📁 Current Test Structure

```
tests/
├── setup.js                           # Jest setup configuration
├── TestHelper.js                      # Integration test helper with Prisma
├── ServerTestHelper.js                # Server test utilities
│
├── Domains/                           # 🔴 TDD Unit Tests - Domain Entities
│   ├── users/CreateUser.test.js       # User entity validation tests
│   ├── orders/CreateOrder.test.js     # Order entity validation tests
│   ├── menu/CreateMenuItem.test.js    # Menu entity validation tests
│   └── tables/CreateTable.test.js     # ✅ Table entity tests (TDD complete)
│
├── use-cases/                         # 🟢 TDD Unit Tests - Business Logic
│   ├── users/UserUseCases.test.js     # User business logic tests
│   ├── orders/OrderUseCases.test.js   # Order business logic tests
│   └── tables/CreateTableUseCase.test.js  # ✅ Table use case tests (TDD complete)
│
├── Infrastructures/repository/        # 🔵 TDD Unit Tests - Data Layer
│   └── tables/TableRepositoryPrisma.test.js  # ✅ Table repository tests (TDD complete)
│
├── integration/                       # 🌐 Integration Tests (E2E with real DB)
│   ├── authentication.test.js         # Auth endpoints integration
│   ├── users.test.js                  # User endpoints integration
│   ├── menu.test.js                   # Menu endpoints integration
│   ├── sessions.test.js               # Session endpoints integration
│   └── orders.test.js                 # Order endpoints integration
│
└── Applications/use_case/             # Legacy tests (will be migrated to TDD)
    ├── OrderUseCase/
    └── SessionUseCase/
```

## 🎯 TDD Commands (Simplified)

### Core TDD Development
```bash
# Start TDD development cycle
npm run tdd:watch

# Run specific feature TDD
npm run tdd:tables

# Run all unit tests (Domain + Use Cases + Repository)
npm run test:watch

# Run all tests with coverage
npm run test:coverage
```

### Integration Testing
```bash
# Run integration tests (with real database)
npm run test:integration

# Run API tests with Postman/Newman
npm run test:api
```

### Database Management
```bash
# Reset database and seed
npm run db:reset

# Run migrations
npm run migrate:dev
```

## ✅ TDD Completed Features

### Table Management (100% TDD)
- ✅ **Domain Entity**: `CreateTable.test.js` (5 tests)
- ✅ **Use Case**: `CreateTableUseCase.test.js` (2 tests)
- ✅ **Repository**: `TableRepositoryPrisma.test.js` (5 tests)
- **Total**: 12/12 tests passing

## 🔄 Next TDD Features

1. **User Management** (partially done)
2. **Menu Management** (partially done)
3. **Order Management** (partially done)
4. **Session Management** (needs TDD)
5. **Payment Processing** (needs TDD)

## 📊 Test Strategy

### 1. TDD Unit Tests (Fast, Isolated)
- **Domain Entities**: Business rules validation
- **Use Cases**: Business logic orchestration
- **Repositories**: Data access logic (mocked)

### 2. Integration Tests (Slower, Real Dependencies)
- **API Endpoints**: Full request/response cycle
- **Database**: Real Prisma operations
- **Authentication**: JWT token validation

### 3. API Tests (External, Black Box)
- **Postman/Newman**: End-to-end API testing
- **Performance**: Load testing
- **Contract**: API specification compliance

## 🚀 Development Workflow

1. **Start TDD**: `npm run tdd:watch`
2. **Write failing test** (RED)
3. **Write minimal code** (GREEN)
4. **Refactor code** (REFACTOR)
5. **Run integration tests**: `npm run test:integration`
6. **Run API tests**: `npm run test:api`

## 📋 Files Removed (Cleanup)

### Helper Files (Replaced by TDD)
- ❌ `AuthenticationsTableTestHelper.js`
- ❌ `CommentTestTableHelper.js`
- ❌ `ThreadTableTestHelper.js`
- ❌ `UsersTableTestHelper.js`
- ❌ `MenuTableTestHelper.js`
- ❌ `OrderTableTestHelper.js`
- ❌ `SessionTableTestHelper.js`

### Script Files (Simplified)
- ❌ `complete-test-suite.js`
- ❌ `test-runner.js`
- ❌ `test-watch.js`
- ❌ `debug-test.js`

### Test Files (Thread-related, not needed)
- ❌ `tests/Domains/threads/`
- ❌ `tests/Infrastructures/repository/ThreadRepositoryPostgres.test.js`
- ❌ `tests/Applications/use_case/AddThreadUseCase.test.js`

### Configuration Files
- ❌ `jest.simple.config.js`

## 🎯 Benefits of Clean TDD Structure

1. **Focused Development**: Only essential test files
2. **Fast Feedback**: Unit tests run in milliseconds
3. **Clear Separation**: Unit vs Integration vs API tests
4. **Easy Navigation**: Logical folder structure
5. **Maintainable**: Less complexity, more focus

## 📝 Notes

- Integration tests use `TestHelper.js` for database setup
- TDD unit tests are completely isolated (no database)
- API tests use Newman for Postman collection execution
- All TDD tests follow Red-Green-Refactor cycle
