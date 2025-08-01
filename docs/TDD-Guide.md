# Test-Driven Development (TDD) Guide

## 🎯 TDD Workflow

### 1. RED Phase - Write Failing Test
```bash
# Write a test that fails
npm run tdd:watch  # Watch mode for continuous testing
```

### 2. GREEN Phase - Make Test Pass
```bash
# Write minimal code to make test pass
npm run tdd        # Run tests once
```

### 3. REFACTOR Phase - Improve Code
```bash
# Refactor while keeping tests green
npm run test:coverage  # Check coverage after refactor
```

## 📁 TDD Structure Example

We implemented **Table Management** using TDD:

```
src/Features/TableManagement/
├── Domain/
│   ├── entities/
│   │   └── CreateTable.js          # ✅ 5 tests
│   └── TableRepository.js          # Abstract repository
├── UseCase/
│   └── CreateTableUseCase.js       # ✅ 2 tests
└── Repository/
    └── TableRepositoryPrisma.js    # ✅ 5 tests

tests/
├── Domains/tables/
│   └── CreateTable.test.js         # Domain tests
├── use-cases/tables/
│   └── CreateTableUseCase.test.js  # Use case tests
└── Infrastructures/repository/tables/
    └── TableRepositoryPrisma.test.js # Repository tests
```

## 🧪 TDD Commands

### Development Commands
```bash
# Start TDD workflow
npm run tdd

# Watch mode for continuous TDD
npm run tdd:watch

# TDD for specific feature
npm run tdd:tables

# Run all unit tests
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Categories
```bash
# Unit Tests (Domain & Use Cases)
npm run test tests/Domains tests/use-cases

# Integration Tests (with database)
npm run test tests/integration

# Repository Tests (mocked)
npm run test tests/Infrastructures/repository
```

## 📋 TDD Checklist

### ✅ RED Phase
- [ ] Write test for new requirement
- [ ] Ensure test fails (RED)
- [ ] Test covers edge cases
- [ ] Test has clear assertions

### ✅ GREEN Phase  
- [ ] Write minimal code to pass
- [ ] All tests pass (GREEN)
- [ ] No over-engineering
- [ ] Focus on making test pass

### ✅ REFACTOR Phase
- [ ] Improve code quality
- [ ] Remove duplication
- [ ] Better naming
- [ ] Tests still pass (GREEN)

## 🎯 TDD Benefits Achieved

1. **100% Test Coverage** for core business logic
2. **Confident Refactoring** - tests catch regressions
3. **Better Design** - testable code is well-designed
4. **Documentation** - tests serve as living documentation
5. **Fast Feedback** - know immediately if something breaks

## 📊 Current TDD Coverage

**Table Management Feature:**
- ✅ Domain Entity: 5/5 tests passing
- ✅ Use Case: 2/2 tests passing  
- ✅ Repository: 5/5 tests passing
- ✅ Total: 12/12 tests passing (100%)

## 🚀 Next TDD Features

Apply TDD to remaining features:
1. **Order Item Management**
2. **Payment Processing**  
3. **Reporting System**
4. **Notification Service**

## 💡 TDD Tips

1. **Start Small** - Write the smallest test possible
2. **One Test at a Time** - Focus on single requirement
3. **Red-Green-Refactor** - Follow the cycle strictly
4. **Test Behavior, Not Implementation** - Test what, not how
5. **Keep Tests Simple** - Tests should be easy to understand

## 🔧 Debugging TDD

```bash
# Run single test file
npx jest tests/Domains/tables/CreateTable.test.js

# Run tests with debug info
npx jest --detectOpenHandles --forceExit

# Watch specific test pattern
npx jest tests/Domains --watch

# Run tests with coverage
npx jest --coverage
```
