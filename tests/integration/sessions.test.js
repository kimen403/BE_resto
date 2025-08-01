const TestHelper = require("../TestHelper");

describe("Sessions Management Endpoints", () => {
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

  describe("GET /v1/sessions", () => {
    test("should get all sessions successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "GET",
        url: "/v1/sessions",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.result)).toBe(true);
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "GET",
        url: "/v1/sessions",
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("POST /v1/sessions", () => {
    test("should create session successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/sessions",
        headers: authHeaders,
        payload: {
          table_code: "T01",
        },
      });

      expect(response.statusCode).toBe(201);
      expect(response.result.session).toHaveProperty("id");
      expect(response.result.session).toHaveProperty("table_id");
      expect(response.result.session).toHaveProperty("started_at");
      expect(response.result.session.state).toBe("active");
    });

    test("should fail with non-existent table code", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/sessions",
        headers: authHeaders,
        payload: {
          table_code: "T99", // Non-existent table
        },
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail with table already in use", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      // Create first session
      await server.inject({
        method: "POST",
        url: "/v1/sessions",
        headers: authHeaders,
        payload: {
          table_code: "T02",
        },
      });

      // Try to create another session for same table
      const response = await server.inject({
        method: "POST",
        url: "/v1/sessions",
        headers: authHeaders,
        payload: {
          table_code: "T02",
        },
      });

      expect(response.statusCode).toBe(400);
      expect(response.result.status).toBe("fail");
    });

    test("should fail with missing table_code", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/sessions",
        headers: authHeaders,
        payload: {},
      });

      expect(response.statusCode).toBe(400);
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "POST",
        url: "/v1/sessions",
        payload: {
          table_code: "T01",
        },
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("GET /v1/sessions/{sessionId}", () => {
    let createdSessionId;

    beforeEach(async () => {
      const session = await testHelper.createTestSession("T01");
      createdSessionId = session.id;
    });

    test("should get session by id successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "GET",
        url: `/v1/sessions/${createdSessionId}`,
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.session).toHaveProperty("id");
      expect(response.result.session.id).toBe(createdSessionId);
      expect(response.result.session).toHaveProperty("table_id");
      expect(response.result.session).toHaveProperty("started_at");
    });

    test("should fail with non-existent session id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "GET",
        url: "/v1/sessions/999",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "GET",
        url: `/v1/sessions/${createdSessionId}`,
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("PUT /v1/sessions/{sessionId}/end", () => {
    let createdSessionId;

    beforeEach(async () => {
      const session = await testHelper.createTestSession("T01");
      createdSessionId = session.id;
    });

    test("should end session successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PUT",
        url: `/v1/sessions/${createdSessionId}/end`,
        headers: authHeaders,
        payload: {},
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.status).toBe("success");
    });

    test("should fail with non-existent session id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PUT",
        url: "/v1/sessions/999/end",
        headers: authHeaders,
        payload: {},
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "PUT",
        url: `/v1/sessions/${createdSessionId}/end`,
        payload: {},
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("PATCH /v1/sessions/{sessionId}/close", () => {
    let createdSessionId;

    beforeEach(async () => {
      const session = await testHelper.createTestSession("T01");
      createdSessionId = session.id;
    });

    test("should close session successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PATCH",
        url: `/v1/sessions/${createdSessionId}/close`,
        headers: authHeaders,
        payload: {},
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.status).toBe("success");
    });

    test("should fail with non-existent session id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PATCH",
        url: "/v1/sessions/999/close",
        headers: authHeaders,
        payload: {},
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "PATCH",
        url: `/v1/sessions/${createdSessionId}/close`,
        payload: {},
      });

      expect(response.statusCode).toBe(401);
    });
  });
});
