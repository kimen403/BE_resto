const TestHelper = require("../TestHelper");

describe("Authentication Endpoints", () => {
  let testHelper;
  let server;

  beforeAll(async () => {
    testHelper = new TestHelper();
    server = await testHelper.init();
  });

  afterAll(async () => {
    await testHelper.cleanup();
  });

  describe("POST /login", () => {
    test("should login successfully with valid credentials", async () => {
      const response = await server.inject({
        method: "POST",
        url: "/login",
        payload: {
          username: "admin",
          password: "admin123",
        },
      });

      expect(response.statusCode).toBe(201);
      expect(response.result.status).toBe("success");
      expect(response.result.data).toHaveProperty("accessToken");
      expect(response.result.data).toHaveProperty("refreshToken");
      expect(response.result.data.user).toHaveProperty("id");
      expect(response.result.data.user.username).toBe("admin");
    });

    test("should fail with invalid username", async () => {
      const response = await server.inject({
        method: "POST",
        url: "/login",
        payload: {
          username: "invaliduser",
          password: "admin123",
        },
      });

      expect(response.statusCode).toBe(401);
      expect(response.result.status).toBe("fail");
      expect(response.result.message).toBe("Username tidak ditemukan");
    });

    test("should fail with invalid password", async () => {
      const response = await server.inject({
        method: "POST",
        url: "/login",
        payload: {
          username: "admin",
          password: "wrongpassword",
        },
      });

      expect(response.statusCode).toBe(401);
      expect(response.result.status).toBe("fail");
      expect(response.result.message).toBe(
        "Kredensial yang Anda berikan salah"
      );
    });

    test("should fail with missing username", async () => {
      const response = await server.inject({
        method: "POST",
        url: "/login",
        payload: {
          password: "admin123",
        },
      });

      expect(response.statusCode).toBe(400);
    });

    test("should fail with missing password", async () => {
      const response = await server.inject({
        method: "POST",
        url: "/login",
        payload: {
          username: "admin",
        },
      });

      expect(response.statusCode).toBe(400);
    });
  });

  describe("PUT /authentications", () => {
    let refreshToken;

    beforeEach(async () => {
      const tokens = await testHelper.loginUser("admin", "admin123");
      refreshToken = tokens.refreshToken;
    });

    test("should refresh token successfully", async () => {
      const response = await server.inject({
        method: "PUT",
        url: "/authentications",
        payload: {
          refreshToken,
        },
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.status).toBe("success");
      expect(response.result.data).toHaveProperty("accessToken");
    });

    test("should fail with invalid refresh token", async () => {
      const response = await server.inject({
        method: "PUT",
        url: "/authentications",
        payload: {
          refreshToken: "invalid.token.here",
        },
      });

      expect(response.statusCode).toBe(400);
      expect(response.result.status).toBe("fail");
    });

    test("should fail with missing refresh token", async () => {
      const response = await server.inject({
        method: "PUT",
        url: "/authentications",
      });

      expect(response.statusCode).toBe(400);
    });
  });

  describe("DELETE /logout", () => {
    let refreshToken;

    beforeEach(async () => {
      const tokens = await testHelper.loginUser("admin", "admin123");
      refreshToken = tokens.refreshToken;
    });

    test("should logout successfully", async () => {
      const response = await server.inject({
        method: "DELETE",
        url: "/logout",
        payload: {
          refreshToken,
        },
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.status).toBe("success");
      expect(response.result.message).toBe("Refresh token berhasil dihapus");
    });

    test("should fail with invalid refresh token", async () => {
      const response = await server.inject({
        method: "DELETE",
        url: "/logout",
        payload: {
          refreshToken: "invalid.token.here",
        },
      });

      expect(response.statusCode).toBe(400);
      expect(response.result.status).toBe("fail");
    });

    test("should fail with missing refresh token", async () => {
      const response = await server.inject({
        method: "DELETE",
        url: "/logout",
      });

      expect(response.statusCode).toBe(400);
    });
  });
});
