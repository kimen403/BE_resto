const TestHelper = require("../TestHelper");

describe("Orders Management Endpoints", () => {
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

  describe("GET /v1/orders", () => {
    test("should get all orders successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "GET",
        url: "/v1/orders",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.result)).toBe(true);
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "GET",
        url: "/v1/orders",
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("POST /v1/orders", () => {
    let sessionId;

    beforeEach(async () => {
      const session = await testHelper.createTestSession("T01");
      sessionId = session.id;
    });

    test("should create order successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/orders",
        headers: authHeaders,
        payload: {
          session_id: sessionId.toString(),
          items: [
            {
              menu_item_id: "1",
              qty: 2,
            },
            {
              menu_item_id: "2",
              qty: 1,
            },
          ],
          note: "Test order",
        },
      });

      expect(response.statusCode).toBe(201);
      expect(response.result.order).toHaveProperty("id");
      expect(response.result.order).toHaveProperty("session_id");
      expect(response.result.order.session_id).toBe(sessionId.toString());
      expect(response.result.order).toHaveProperty("items");
      expect(response.result.order.items).toHaveLength(2);
      expect(response.result.order.state).toBe("submitted");
    });

    test("should fail with non-existent session id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/orders",
        headers: authHeaders,
        payload: {
          session_id: "999", // Non-existent session
          items: [
            {
              menu_item_id: "1",
              qty: 2,
            },
          ],
          note: "Test order",
        },
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail with non-existent menu item id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/orders",
        headers: authHeaders,
        payload: {
          session_id: sessionId.toString(),
          items: [
            {
              menu_item_id: "999", // Non-existent menu item
              qty: 2,
            },
          ],
          note: "Test order",
        },
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail with empty items array", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/orders",
        headers: authHeaders,
        payload: {
          session_id: sessionId.toString(),
          items: [], // Empty items
          note: "Test order",
        },
      });

      expect(response.statusCode).toBe(400);
    });

    test("should fail with missing required fields", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/orders",
        headers: authHeaders,
        payload: {
          session_id: sessionId.toString(),
          // Missing items
        },
      });

      expect(response.statusCode).toBe(400);
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "POST",
        url: "/v1/orders",
        payload: {
          session_id: sessionId.toString(),
          items: [
            {
              menu_item_id: "1",
              qty: 2,
            },
          ],
          note: "Test order",
        },
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("GET /v1/orders/{orderId}", () => {
    let createdOrderId;
    let sessionId;

    beforeEach(async () => {
      const session = await testHelper.createTestSession("T01");
      sessionId = session.id;
      const order = await testHelper.createTestOrder(sessionId);
      createdOrderId = order.id;
    });

    test("should get order by id successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "GET",
        url: `/v1/orders/${createdOrderId}`,
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.order).toHaveProperty("id");
      expect(response.result.order.id).toBe(createdOrderId);
      expect(response.result.order).toHaveProperty("session_id");
      expect(response.result.order).toHaveProperty("items");
    });

    test("should fail with non-existent order id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "GET",
        url: "/v1/orders/999",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "GET",
        url: `/v1/orders/${createdOrderId}`,
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("PUT /v1/orders/{orderId}/status", () => {
    let createdOrderId;
    let sessionId;

    beforeEach(async () => {
      const session = await testHelper.createTestSession("T01");
      sessionId = session.id;
      const order = await testHelper.createTestOrder(sessionId);
      createdOrderId = order.id;
    });

    test("should update order status successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PUT",
        url: `/v1/orders/${createdOrderId}/status`,
        headers: authHeaders,
        payload: {
          state: "confirmed",
        },
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.status).toBe("success");
    });

    test("should fail with invalid status", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PUT",
        url: `/v1/orders/${createdOrderId}/status`,
        headers: authHeaders,
        payload: {
          state: "invalid_status",
        },
      });

      expect(response.statusCode).toBe(400);
    });

    test("should fail with non-existent order id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PUT",
        url: "/v1/orders/999/status",
        headers: authHeaders,
        payload: {
          state: "confirmed",
        },
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "PUT",
        url: `/v1/orders/${createdOrderId}/status`,
        payload: {
          state: "confirmed",
        },
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("DELETE /v1/orders/{orderId}", () => {
    let createdOrderId;
    let sessionId;

    beforeEach(async () => {
      const session = await testHelper.createTestSession("T01");
      sessionId = session.id;
      const order = await testHelper.createTestOrder(sessionId);
      createdOrderId = order.id;
    });

    test("should cancel order successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "DELETE",
        url: `/v1/orders/${createdOrderId}`,
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.status).toBe("success");
    });

    test("should fail with non-existent order id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "DELETE",
        url: "/v1/orders/999",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "DELETE",
        url: `/v1/orders/${createdOrderId}`,
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("GET /v1/serve/ready-items", () => {
    test("should get ready items successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "GET",
        url: "/v1/serve/ready-items",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.result)).toBe(true);
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "GET",
        url: "/v1/serve/ready-items",
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("GET /v1/kds/queue", () => {
    test("should get KDS queue successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "GET",
        url: "/v1/kds/queue",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.result)).toBe(true);
    });

    test("should get KDS queue with state filter", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "GET",
        url: "/v1/kds/queue?state=queued,cooking",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.result)).toBe(true);
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "GET",
        url: "/v1/kds/queue",
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("PATCH /v1/order-items/{orderItemId}", () => {
    let createdOrderId;
    let sessionId;
    let orderItemId;

    beforeEach(async () => {
      const session = await testHelper.createTestSession("T01");
      sessionId = session.id;
      const order = await testHelper.createTestOrder(sessionId);
      createdOrderId = order.id;
      orderItemId = order.items[0].id;
    });

    test("should update order item state successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PATCH",
        url: `/v1/order-items/${orderItemId}`,
        headers: authHeaders,
        payload: {
          current_state: "cooking",
        },
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.status).toBe("success");
      expect(response.result.data.order_item).toHaveProperty("current_state");
    });

    test("should fail with invalid state", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PATCH",
        url: `/v1/order-items/${orderItemId}`,
        headers: authHeaders,
        payload: {
          current_state: "invalid_state",
        },
      });

      expect(response.statusCode).toBe(400);
    });

    test("should fail with non-existent order item id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PATCH",
        url: "/v1/order-items/999",
        headers: authHeaders,
        payload: {
          current_state: "cooking",
        },
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "PATCH",
        url: `/v1/order-items/${orderItemId}`,
        payload: {
          current_state: "cooking",
        },
      });

      expect(response.statusCode).toBe(401);
    });
  });
});
