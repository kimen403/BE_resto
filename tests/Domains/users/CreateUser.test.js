const CreateUser = require("../../../src/Features/UserManagement/Domain/entities/CreateUser");

describe("CreateUser entity", () => {
  test("should create CreateUser object correctly", () => {
    // Arrange
    const payload = {
      username: "testuser",
      email: "test@example.com",
      fullname: "Test User",
      password: "password123",
      role: "staff",
    };

    // Action
    const { username, email, fullname, password, role } = new CreateUser(
      payload
    );

    // Assert
    expect(username).toEqual(payload.username);
    expect(email).toEqual(payload.email);
    expect(fullname).toEqual(payload.fullname);
    expect(password).toEqual(payload.password);
    expect(role).toEqual(payload.role);
  });

  test("should throw error when payload not contain needed property", () => {
    // Arrange
    const payload = {
      username: "testuser",
      email: "test@example.com",
      // missing fullname, password, role
    };

    // Action and Assert
    expect(() => new CreateUser(payload)).toThrowError(
      "CREATE_USER.NOT_CONTAIN_NEEDED_PROPERTY"
    );
  });

  test("should throw error when payload did not meet data type specification", () => {
    // Arrange
    const payload = {
      username: 123, // should be string
      email: "test@example.com",
      fullname: "Test User",
      password: "password123",
      role: "staff",
    };

    // Action and Assert
    expect(() => new CreateUser(payload)).toThrowError(
      "CREATE_USER.NOT_MEET_DATA_TYPE_SPECIFICATION"
    );
  });

  test("should throw error when username contains restricted character", () => {
    // Arrange
    const payload = {
      username: "test user", // contains space
      email: "test@example.com",
      fullname: "Test User",
      password: "password123",
      role: "staff",
    };

    // Action and Assert
    expect(() => new CreateUser(payload)).toThrowError(
      "CREATE_USER.USERNAME_CONTAIN_RESTRICTED_CHARACTER"
    );
  });

  test("should throw error when username more than 50 character", () => {
    // Arrange
    const payload = {
      username: "verylongusernameverylongusernameverylongusername", // more than 50 chars
      email: "test@example.com",
      fullname: "Test User",
      password: "password123",
      role: "staff",
    };

    // Action and Assert
    expect(() => new CreateUser(payload)).toThrowError(
      "CREATE_USER.USERNAME_LIMIT_CHAR"
    );
  });

  test("should throw error when invalid email format", () => {
    // Arrange
    const payload = {
      username: "testuser",
      email: "invalid-email", // invalid email format
      fullname: "Test User",
      password: "password123",
      role: "staff",
    };

    // Action and Assert
    expect(() => new CreateUser(payload)).toThrowError(
      "CREATE_USER.EMAIL_NOT_VALID"
    );
  });

  test("should throw error when invalid role", () => {
    // Arrange
    const payload = {
      username: "testuser",
      email: "test@example.com",
      fullname: "Test User",
      password: "password123",
      role: "invalid_role", // invalid role
    };

    // Action and Assert
    expect(() => new CreateUser(payload)).toThrowError(
      "CREATE_USER.ROLE_NOT_VALID"
    );
  });
});
