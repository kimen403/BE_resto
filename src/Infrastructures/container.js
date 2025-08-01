/* istanbul ignore file */
const { PrismaClient } = require("@prisma/client");
const { createContainer } = require("instances-container");

// external agency
const { nanoid } = require("nanoid");
const bcrypt = require("bcrypt");
const Jwt = require("@hapi/jwt");
const prisma = new PrismaClient();

// service (repository, helper, manager, etc)
const PasswordHash = require("../Applications/security/PasswordHash");
const BcryptPasswordHash = require("./security/BcryptPasswordHash");

// Repository imports - Feature-based structure
const AuthenticationRepository = require("../Features/Authentication/Domain/AuthenticationRepository");
const AuthenticationRepositoryPrisma = require("../Features/Authentication/Repository/AuthenticationRepositoryPrisma");
const UserRepository = require("../Features/UserManagement/Domain/UserRepository");
const UserRepositoryPrisma = require("../Features/UserManagement/Repository/UserRepositoryPrisma");
const MenuItemRepository = require("../Features/MenuManagement/Domain/MenuItemRepository");
const MenuItemRepositoryPrisma = require("../Features/MenuManagement/Repository/MenuItemRepositoryPrisma");
const MenuRepository = require("../Features/MenuManagement/Domain/MenuRepository");
const MenuRepositoryPrisma = require("../Features/MenuManagement/Repository/MenuRepositoryPrisma");
const SessionRepository = require("../Features/SessionManagement/Domain/SessionRepository");
const SessionRepositoryPrisma = require("../Features/SessionManagement/Repository/SessionRepositoryPrisma");
const OrderRepository = require("../Features/OrderManagement/Domain/OrderRepository");
const OrderRepositoryPrisma = require("../Features/OrderManagement/Repository/OrderRepositoryPrisma");
const MenuCategoryRepository = require("../Features/MenuManagement/Domain/MenuCategoryRepository");
const MenuCategoryRepositoryPrisma = require("../Features/MenuManagement/Repository/MenuCategoryRepositoryPrisma");
const TableRepository = require("../Features/TableManagement/Domain/TableRepository");
const TableRepositoryPrisma = require("../Features/TableManagement/Repository/TableRepositoryPrisma");

// Use Case imports - Feature-based structure
const AuthenticationTokenManager = require("../Applications/security/AuthenticationTokenManager");
const JwtTokenManager = require("./security/JwtTokenManager");
const RefreshAuthenticationUseCase = require("../Features/Authentication/UseCase/RefreshAuthenticationUseCase");

// User Management Use Cases
const AddUserUseCase = require("../Features/UserManagement/UseCase/AddUserUseCase");
const GetUsersUseCase = require("../Features/UserManagement/UseCase/GetUsersUseCase");
const GetUserByIdUseCase = require("../Features/UserManagement/UseCase/GetUserByIdUseCase");
const UpdateUserUseCase = require("../Features/UserManagement/UseCase/UpdateUserUseCase");
const DeleteUserUseCase = require("../Features/UserManagement/UseCase/DeleteUserUseCase");
const LoginUserUseCase = require("../Features/UserManagement/UseCase/LoginUserUseCase");
const LogoutUserUseCase = require("../Features/UserManagement/UseCase/LogoutUserUseCase");

// Menu Management Use Cases
const GetMenuItemsUseCase = require("../Features/MenuManagement/UseCase/GetMenuItems");
const GetMenuItemsByCategoryUseCase = require("../Features/MenuManagement/UseCase/GetMenuItemsByCategoryUseCase");
const GetMenuCategoriesUseCase = require("../Features/MenuManagement/UseCase/GetMenuCategoriesUseCase");
const GetMenuByIdUseCase = require("../Features/MenuManagement/UseCase/GetMenuByIdUseCase");
const AddMenuUseCase = require("../Features/MenuManagement/UseCase/AddMenuUseCase");
const UpdateMenuUseCase = require("../Features/MenuManagement/UseCase/UpdateMenuUseCase");
const DeleteMenuUseCase = require("../Features/MenuManagement/UseCase/DeleteMenuUseCase");

// Session Management Use Cases
const CreateSessionUseCase = require("../Features/SessionManagement/UseCase/CreateSessionUseCase");
const GetSessionsUseCase = require("../Features/SessionManagement/UseCase/GetSessionsUseCase");
const GetSessionByIdUseCase = require("../Features/SessionManagement/UseCase/GetSessionByIdUseCase");
const EndSessionUseCase = require("../Features/SessionManagement/UseCase/EndSessionUseCase");
const CloseSessionUseCase = require("../Features/SessionManagement/UseCase/CloseSessionUseCase");

// Order Management Use Cases
const CreateOrderUseCase = require("../Features/OrderManagement/UseCase/CreateOrderUseCase");
const GetOrdersUseCase = require("../Features/OrderManagement/UseCase/GetOrdersUseCase");
const GetOrderByIdUseCase = require("../Features/OrderManagement/UseCase/GetOrderByIdUseCase");
const UpdateOrderStatusUseCase = require("../Features/OrderManagement/UseCase/UpdateOrderStatusUseCase");
const CancelOrderUseCase = require("../Features/OrderManagement/UseCase/CancelOrderUseCase");
const GetReadyOrderItemsUseCase = require("../Features/OrderManagement/UseCase/GetReadyOrderItemsUseCase");
const UpdateOrderItemStateUseCase = require("../Features/OrderManagement/UseCase/UpdateOrderItemStateUseCase");

// Table Management Use Cases
const CreateTableUseCase = require("../Features/TableManagement/UseCase/CreateTableUseCase");

// creating container
const container = createContainer();

// registering services and repository
container.register([
  {
    key: UserRepository.name,
    Class: UserRepositoryPrisma,
    parameter: {
      dependencies: [{ concrete: prisma }, { concrete: nanoid }],
    },
  },
  {
    key: AuthenticationRepository.name,
    Class: AuthenticationRepositoryPrisma,
    parameter: {
      dependencies: [{ concrete: prisma }],
    },
  },
  {
    key: PasswordHash.name,
    Class: BcryptPasswordHash,
    parameter: {
      dependencies: [{ concrete: bcrypt }],
    },
  },
  {
    key: AuthenticationTokenManager.name,
    Class: JwtTokenManager,
    parameter: {
      dependencies: [{ concrete: Jwt.token }],
    },
  },
  {
    key: MenuItemRepository.name,
    Class: MenuItemRepositoryPrisma,
    parameter: {
      dependencies: [{ concrete: prisma }],
    },
  },
  {
    key: MenuRepository.name,
    Class: MenuRepositoryPrisma,
    parameter: {
      dependencies: [{ concrete: prisma }, { concrete: nanoid }],
    },
  },
  {
    key: SessionRepository.name,
    Class: SessionRepositoryPrisma,
    parameter: {
      dependencies: [{ concrete: prisma }],
    },
  },
  {
    key: OrderRepository.name,
    Class: OrderRepositoryPrisma,
    parameter: {
      dependencies: [{ concrete: prisma }],
    },
  },
  {
    key: MenuCategoryRepository.name,
    Class: MenuCategoryRepositoryPrisma,
    parameter: {
      dependencies: [{ concrete: prisma }],
    },
  },
  {
    key: TableRepository.name,
    Class: TableRepositoryPrisma,
    parameter: {
      dependencies: [{ concrete: prisma }, { concrete: nanoid }],
    },
  },
]);

// registering use cases
container.register([
  {
    key: AddUserUseCase.name,
    Class: AddUserUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        { name: "userRepository", internal: UserRepository.name },
        { name: "passwordHash", internal: PasswordHash.name },
      ],
    },
  },
  {
    key: GetUsersUseCase.name,
    Class: GetUsersUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [{ name: "userRepository", internal: UserRepository.name }],
    },
  },
  {
    key: GetUserByIdUseCase.name,
    Class: GetUserByIdUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [{ name: "userRepository", internal: UserRepository.name }],
    },
  },
  {
    key: UpdateUserUseCase.name,
    Class: UpdateUserUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        { name: "userRepository", internal: UserRepository.name },
        { name: "passwordHash", internal: PasswordHash.name },
      ],
    },
  },
  {
    key: DeleteUserUseCase.name,
    Class: DeleteUserUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [{ name: "userRepository", internal: UserRepository.name }],
    },
  },
  {
    key: LoginUserUseCase.name,
    Class: LoginUserUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        { name: "userRepository", internal: UserRepository.name },
        {
          name: "authenticationRepository",
          internal: AuthenticationRepository.name,
        },
        {
          name: "authenticationTokenManager",
          internal: AuthenticationTokenManager.name,
        },
        { name: "passwordHash", internal: PasswordHash.name },
      ],
    },
  },
  {
    key: LogoutUserUseCase.name,
    Class: LogoutUserUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "authenticationRepository",
          internal: AuthenticationRepository.name,
        },
      ],
    },
  },
  {
    key: RefreshAuthenticationUseCase.name,
    Class: RefreshAuthenticationUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "authenticationRepository",
          internal: AuthenticationRepository.name,
        },
        {
          name: "authenticationTokenManager",
          internal: AuthenticationTokenManager.name,
        },
      ],
    },
  },
  {
    key: GetMenuItemsUseCase.name,
    Class: GetMenuItemsUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "menuItemsRepository",
          internal: MenuItemRepository.name,
        },
      ],
    },
  },
  {
    key: GetMenuItemsByCategoryUseCase.name,
    Class: GetMenuItemsByCategoryUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "menuItemRepository",
          internal: MenuItemRepository.name,
        },
      ],
    },
  },
  {
    key: GetMenuCategoriesUseCase.name,
    Class: GetMenuCategoriesUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "menuCategoryRepository",
          internal: MenuCategoryRepository.name,
        },
      ],
    },
  },
  {
    key: GetMenuByIdUseCase.name,
    Class: GetMenuByIdUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [{ name: "menuRepository", internal: MenuRepository.name }],
    },
  },
  {
    key: AddMenuUseCase.name,
    Class: AddMenuUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [{ name: "menuRepository", internal: MenuRepository.name }],
    },
  },
  {
    key: UpdateMenuUseCase.name,
    Class: UpdateMenuUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [{ name: "menuRepository", internal: MenuRepository.name }],
    },
  },
  {
    key: DeleteMenuUseCase.name,
    Class: DeleteMenuUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [{ name: "menuRepository", internal: MenuRepository.name }],
    },
  },
  {
    key: CreateSessionUseCase.name,
    Class: CreateSessionUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "sessionRepository",
          internal: SessionRepository.name,
        },
      ],
    },
  },
  {
    key: GetSessionsUseCase.name,
    Class: GetSessionsUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        { name: "sessionRepository", internal: SessionRepository.name },
      ],
    },
  },
  {
    key: GetSessionByIdUseCase.name,
    Class: GetSessionByIdUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        { name: "sessionRepository", internal: SessionRepository.name },
      ],
    },
  },
  {
    key: EndSessionUseCase.name,
    Class: EndSessionUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        { name: "sessionRepository", internal: SessionRepository.name },
      ],
    },
  },
  {
    key: CloseSessionUseCase.name,
    Class: CloseSessionUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "sessionRepository",
          internal: SessionRepository.name,
        },
      ],
    },
  },
  {
    key: CreateOrderUseCase.name,
    Class: CreateOrderUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "orderRepository",
          internal: OrderRepository.name,
        },
        {
          name: "sessionRepository",
          internal: SessionRepository.name,
        },
        {
          name: "menuItemRepository",
          internal: MenuItemRepository.name,
        },
      ],
    },
  },
  {
    key: GetOrdersUseCase.name,
    Class: GetOrdersUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        { name: "orderRepository", internal: OrderRepository.name },
      ],
    },
  },
  {
    key: GetOrderByIdUseCase.name,
    Class: GetOrderByIdUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        { name: "orderRepository", internal: OrderRepository.name },
      ],
    },
  },
  {
    key: UpdateOrderStatusUseCase.name,
    Class: UpdateOrderStatusUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        { name: "orderRepository", internal: OrderRepository.name },
      ],
    },
  },
  {
    key: CancelOrderUseCase.name,
    Class: CancelOrderUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        { name: "orderRepository", internal: OrderRepository.name },
      ],
    },
  },
  {
    key: GetReadyOrderItemsUseCase.name,
    Class: GetReadyOrderItemsUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "orderRepository",
          internal: OrderRepository.name,
        },
      ],
    },
  },
  {
    key: UpdateOrderItemStateUseCase.name,
    Class: UpdateOrderItemStateUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "orderRepository",
          internal: OrderRepository.name,
        },
      ],
    },
  },
  {
    key: CreateTableUseCase.name,
    Class: CreateTableUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "tableRepository",
          internal: TableRepository.name,
        },
      ],
    },
  },
]);

module.exports = container;
