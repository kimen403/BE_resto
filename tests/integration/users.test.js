const TestHelper = require("../TestHelper");

describe("Users Endpoints", () => {
  let testHelper;
  let server;

  beforeAll(async () => {
    testHelper = new TestHelper();
    server = await testHelper.init();
    await testHelper.loginUser("admin", "admin123");
  });

  afterAll(async () => {
    await testHelper.cleanup();
  });

  describe("GET /users", () => {
    test("should get all users successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "GET",
        url: "/users",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.status).toBe("success");
      expect(Array.isArray(response.result.data.users)).toBe(true);
      expect(response.result.data.users.length).toBeGreaterThan(0);
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "GET",
        url: "/users",
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("GET /users/{userId}", () => {
    test("should get user by id successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "GET",
        url: "/users/user-admin-test",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.status).toBe("success");
      expect(response.result.data.user).toHaveProperty("id");
      expect(response.result.data.user.username).toBe("admin");
    });

    test("should fail with non-existent user id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "GET",
        url: "/users/non-existent-id",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "GET",
        url: "/users/user-admin-test",
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("POST /users", () => {
    test("should create user successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/users",
        headers: authHeaders,
        payload: {
          username: "newuser",
          email: "newuser@test.com",
          fullname: "New User",
          password: "password123",
          role: "staff",
        },
      });

      expect(response.statusCode).toBe(201);
      expect(response.result.status).toBe("success");
      expect(response.result.data.addedUser).toHaveProperty("id");
      expect(response.result.data.addedUser.username).toBe("newuser");
    });

    test("should fail with duplicate username", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/users",
        headers: authHeaders,
        payload: {
          username: "admin", // Already exists
          email: "admin2@test.com",
          fullname: "Admin Two",
          password: "password123",
          role: "staff",
        },
      });

      expect(response.statusCode).toBe(400);
      expect(response.result.status).toBe("fail");
    });

    test("should fail with duplicate email", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/users",
        headers: authHeaders,
        payload: {
          username: "admin2",
          email: "admin@test.com", // Already exists
          fullname: "Admin Two",
          password: "password123",
          role: "staff",
        },
      });

      expect(response.statusCode).toBe(400);
      expect(response.result.status).toBe("fail");
    });

    test("should fail with missing required fields", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/users",
        headers: authHeaders,
        payload: {
          username: "incomplete",
          // Missing other required fields
        },
      });

      expect(response.statusCode).toBe(400);
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "POST",
        url: "/users",
        payload: {
          username: "newuser",
          email: "newuser@test.com",
          fullname: "New User",
          password: "password123",
          role: "staff",
        },
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("PUT /users/{userId}", () => {
    let createdUserId;

    beforeEach(async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/users",
        headers: authHeaders,
        payload: {
          username: "updateuser",
          email: "updateuser@test.com",
          fullname: "Update User",
          password: "password123",
          role: "staff",
        },
      });

      createdUserId = response.result.data.addedUser.id;
    });

    test("should update user successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PUT",
        url: `/users/${createdUserId}`,
        headers: authHeaders,
        payload: {
          fullname: "Updated User Name",
          role: "manager",
        },
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.status).toBe("success");
    });

    test("should fail with non-existent user id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PUT",
        url: "/users/non-existent-id",
        headers: authHeaders,
        payload: {
          fullname: "Updated Name",
        },
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "PUT",
        url: `/users/${createdUserId}`,
        payload: {
          fullname: "Updated Name",
        },
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("DELETE /users/{userId}", () => {
    let createdUserId;

    beforeEach(async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/users",
        headers: authHeaders,
        payload: {
          username: "deleteuser",
          email: "deleteuser@test.com",
          fullname: "Delete User",
          password: "password123",
          role: "staff",
        },
      });

      createdUserId = response.result.data.addedUser.id;
    });

    test("should delete user successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "DELETE",
        url: `/users/${createdUserId}`,
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.status).toBe("success");
    });

    test("should fail with non-existent user id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "DELETE",
        url: "/users/non-existent-id",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "DELETE",
        url: `/users/${createdUserId}`,
      });

      expect(response.statusCode).toBe(401);
    });
  });
});
