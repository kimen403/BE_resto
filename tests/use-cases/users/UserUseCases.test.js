const CreateUserUseCase = require("../../../src/Features/UserManagement/UseCase/CreateUserUseCase");
const CreateUser = require("../../../src/Features/UserManagement/Domain/entities/CreateUser");
const UserRepository = require("../../../src/Features/UserManagement/Domain/UserRepository");
const PasswordHash = require("../../../src/Applications/security/PasswordHash");

describe("CreateUserUseCase", () => {
  test("should orchestrating the create user action correctly", async () => {
    // Arrange
    const useCasePayload = {
      username: "testuser",
      email: "test@example.com",
      fullname: "Test User",
      password: "password123",
      role: "staff",
    };

    const expectedCreatedUser = new CreateUser({
      username: useCasePayload.username,
      email: useCasePayload.email,
      fullname: useCasePayload.fullname,
      password: useCasePayload.password,
      role: useCasePayload.role,
    });

    const expectedRegisteredUser = {
      id: "user-123",
      username: useCasePayload.username,
      email: useCasePayload.email,
      fullname: useCasePayload.fullname,
      role: useCasePayload.role,
    };

    // Creating dependency of use case
    const mockUserRepository = new UserRepository();
    const mockPasswordHash = new PasswordHash();

    // Mocking needed function
    mockUserRepository.verifyAvailableUsername = jest
      .fn()
      .mockImplementation(() => Promise.resolve());
    mockUserRepository.verifyAvailableEmail = jest
      .fn()
      .mockImplementation(() => Promise.resolve());
    mockPasswordHash.hash = jest
      .fn()
      .mockImplementation(() => Promise.resolve("encrypted_password"));
    mockUserRepository.createUser = jest
      .fn()
      .mockImplementation(() => Promise.resolve(expectedRegisteredUser));

    // Creating use case instance
    const getUserUseCase = new CreateUserUseCase({
      userRepository: mockUserRepository,
      passwordHash: mockPasswordHash,
    });

    // Action
    const registeredUser = await getUserUseCase.execute(useCasePayload);

    // Assert
    expect(registeredUser).toStrictEqual(expectedRegisteredUser);
    expect(mockUserRepository.verifyAvailableUsername).toBeCalledWith(
      expectedCreatedUser.username
    );
    expect(mockUserRepository.verifyAvailableEmail).toBeCalledWith(
      expectedCreatedUser.email
    );
    expect(mockPasswordHash.hash).toBeCalledWith(expectedCreatedUser.password);
    expect(mockUserRepository.createUser).toBeCalledWith({
      ...expectedCreatedUser,
      password: "encrypted_password",
    });
  });
});

describe("GetUsersUseCase", () => {
  test("should orchestrating the get users action correctly", async () => {
    // Arrange
    const expectedUsers = [
      {
        id: "user-123",
        username: "testuser1",
        email: "test1@example.com",
        fullname: "Test User 1",
        role: "staff",
      },
      {
        id: "user-124",
        username: "testuser2",
        email: "test2@example.com",
        fullname: "Test User 2",
        role: "manager",
      },
    ];

    // Creating dependency of use case
    const mockUserRepository = new UserRepository();

    // Mocking needed function
    mockUserRepository.getUsers = jest
      .fn()
      .mockImplementation(() => Promise.resolve(expectedUsers));

    // Creating use case instance
    const GetUsersUseCase = require("../../../src/Features/UserManagement/UseCase/GetUsersUseCase");
    const getUsersUseCase = new GetUsersUseCase({
      userRepository: mockUserRepository,
    });

    // Action
    const users = await getUsersUseCase.execute();

    // Assert
    expect(users).toStrictEqual(expectedUsers);
    expect(mockUserRepository.getUsers).toBeCalled();
  });
});
