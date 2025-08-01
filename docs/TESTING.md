# Test Documentation

## Overview

This project uses Jest for comprehensive testing, covering unit tests, integration tests, and API endpoint tests. The test suite is designed to ensure code quality, functionality, and API compliance.

## Test Structure

```
tests/
├── setup.js                     # Global test setup
├── TestHelper.js                 # Test utilities and helpers
├── domains/                      # Domain entity tests
│   ├── users/
│   │   └── CreateUser.test.js
│   ├── orders/
│   │   └── CreateOrder.test.js
│   └── menu/
│       └── CreateMenuItem.test.js
├── use-cases/                    # Business logic tests
│   ├── users/
│   │   └── UserUseCases.test.js
│   └── orders/
│       └── OrderUseCases.test.js
└── integration/                  # API endpoint tests
    ├── authentication.test.js
    ├── users.test.js
    ├── menu.test.js
    ├── sessions.test.js
    └── orders.test.js
```

## Available Test Commands

### Jest Tests

```bash
# Run all tests
npm test
npm run test:all

# Run unit tests only (domains + use cases)
npm run test:unit

# Run integration tests only (API endpoints)
npm run test:integration

# Run tests with coverage report
npm run test:coverage

# Run tests in watch mode
npm run test:watch:jest

# Run specific test file
npx jest tests/integration/authentication.test.js

# Run tests matching a pattern
npx jest --testNamePattern="should login successfully"
```

### API Tests (Newman/Postman)

```bash
# Run all API tests
npm run test:api

# Run specific feature tests
npm run test:api:auth       # Authentication tests
npm run test:api:users      # User management tests
npm run test:api:menu       # Menu management tests
npm run test:api:sessions   # Session management tests
npm run test:api:orders     # Order management tests

# Performance testing
npm run test:api:performance

# Generate HTML report
npm run test:api:report
```

## Test Categories

### 1. Unit Tests

#### Domain Entity Tests
- **Location**: `tests/domains/`
- **Purpose**: Test business rules and validation logic
- **Coverage**: Entity constructors, validation methods, business rules

Example entities tested:
- `CreateUser` - User creation validation
- `CreateOrder` - Order creation validation
- `CreateMenuItem` - Menu item validation

#### Use Case Tests
- **Location**: `tests/use-cases/`
- **Purpose**: Test business logic orchestration
- **Coverage**: Use case execution flow, dependency interaction

Example use cases tested:
- `CreateUserUseCase` - User creation flow
- `CreateOrderUseCase` - Order creation flow
- `GetUsersUseCase` - User retrieval flow

### 2. Integration Tests

#### API Endpoint Tests
- **Location**: `tests/integration/`
- **Purpose**: Test complete API functionality
- **Coverage**: HTTP endpoints, authentication, authorization, data flow

Features tested:
- **Authentication**: Login, logout, token refresh
- **User Management**: CRUD operations, validation
- **Menu Management**: CRUD operations, categories
- **Session Management**: Session lifecycle
- **Order Management**: Order creation, status updates

### 3. API Tests (Newman)

#### Postman Collection Tests
- **Location**: `postman/`
- **Purpose**: End-to-end API testing
- **Coverage**: Real HTTP requests, response validation

## Test Data Management

### Test Database

Tests use a separate test database that is:
- Cleaned before each test suite
- Seeded with consistent test data
- Isolated from development/production data

### Test Helper

The `TestHelper` class provides:
- Database setup/cleanup
- Test data seeding
- Authentication helpers
- Common test utilities

```javascript
const testHelper = new TestHelper();
await testHelper.init();           // Setup database and server
await testHelper.loginUser('admin', 'admin123');  // Login helper
const authHeaders = testHelper.getAuthHeaders('admin');  // Get auth headers
await testHelper.cleanup();        // Cleanup after tests
```

## Test Configuration

### Jest Configuration (`jest.config.js`)

```javascript
module.exports = {
  testEnvironment: 'node',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  testMatch: ['**/tests/**/*.test.js'],
  collectCoverageFrom: ['src/**/*.js'],
  coverageDirectory: 'coverage',
  verbose: true,
  forceExit: true
};
```

### Environment Variables

Tests use environment variables from `.env` file:
- Database connection for test database
- JWT secrets
- API configuration

## Writing Tests

### Unit Test Example

```javascript
describe('CreateUser entity', () => {
  test('should create CreateUser object correctly', () => {
    const payload = {
      username: 'testuser',
      email: 'test@example.com',
      fullname: 'Test User',
      password: 'password123',
      role: 'staff'
    };

    const { username, email, fullname, password, role } = new CreateUser(payload);

    expect(username).toEqual(payload.username);
    expect(email).toEqual(payload.email);
    // ... more assertions
  });
});
```

### Integration Test Example

```javascript
describe('Authentication Endpoints', () => {
  let testHelper;
  let server;

  beforeAll(async () => {
    testHelper = new TestHelper();
    server = await testHelper.init();
  });

  afterAll(async () => {
    await testHelper.cleanup();
  });

  test('should login successfully with valid credentials', async () => {
    const response = await server.inject({
      method: 'POST',
      url: '/login',
      payload: {
        username: 'admin',
        password: 'admin123'
      }
    });

    expect(response.statusCode).toBe(201);
    expect(response.result.data).toHaveProperty('accessToken');
  });
});
```

## Test Coverage

The test suite aims for high coverage across:

- **Entities**: 100% - All validation rules tested
- **Use Cases**: 90%+ - Main flows and error cases
- **API Endpoints**: 90%+ - Success and error responses
- **Repositories**: Integration tests cover repository functionality

## Continuous Integration

Tests are designed to run in CI/CD environments:

```bash
# CI test command
npm run test:coverage
npm run test:api
```

## Troubleshooting

### Common Issues

1. **Database Connection**: Ensure test database is running
2. **Port Conflicts**: Make sure test server port is available
3. **Authentication**: Check JWT secrets in environment
4. **Test Data**: Ensure test data is properly seeded

### Debug Tests

```bash
# Run with verbose output
npx jest --verbose

# Run specific test with debug
npx jest tests/integration/authentication.test.js --verbose

# Run with coverage details
npx jest --coverage --verbose
```

## Performance

- Tests run in isolated transactions
- Database is cleaned between test suites
- Tests run serially to avoid conflicts
- Average test suite execution: 30-60 seconds

## Best Practices

1. **Test Isolation**: Each test should be independent
2. **Descriptive Names**: Test names should clearly describe what they test
3. **Setup/Teardown**: Proper cleanup after tests
4. **Mock External Dependencies**: Use mocks for external services
5. **Test Data**: Use consistent, meaningful test data
6. **Error Cases**: Test both success and failure scenarios

## Reporting

Test results are available in multiple formats:
- Console output (CLI)
- HTML coverage reports (`coverage/lcov-report/index.html`)
- JSON reports for CI integration
- Newman HTML reports for API tests
