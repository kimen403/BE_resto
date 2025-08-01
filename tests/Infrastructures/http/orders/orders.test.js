const createServer = require("../../../../src/Infrastructures/http/createServer");
const container = require("../../../../src/Infrastructures/container");
const { createAccessToken } = require("../_helper/TestHelper");

describe("/v1/orders endpoint", () => {
  let server;

  beforeAll(async () => {
    server = await createServer(container);
  });

  afterAll(async () => {
    await server.stop();
  });

  describe("when POST /v1/orders", () => {
    it("should response 201 and create order", async () => {
      // Arrange
      const requestPayload = {
        session_id: 1,
        note: "Test order",
        items: [
          {
            menu_item_id: 1,
            qty: 2,
          },
        ],
      };
      const accessToken = createAccessToken({
        id: 1,
        email: "waiter@test.com",
      });

      // Action
      const response = await server.inject({
        method: "POST",
        url: "/v1/orders",
        payload: requestPayload,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      // Assert
      const responseJson = JSON.parse(response.payload);
      expect(response.statusCode).toEqual(201);
      expect(responseJson.status).toEqual("success");
      expect(responseJson.message).toEqual("Order created successfully");
      expect(responseJson.data.order).toBeDefined();
    });

    it("should response 400 when session_id is missing", async () => {
      // Arrange
      const requestPayload = {
        items: [
          {
            menu_item_id: 1,
            qty: 2,
          },
        ],
      };
      const accessToken = createAccessToken({
        id: 1,
        email: "waiter@test.com",
      });

      // Action
      const response = await server.inject({
        method: "POST",
        url: "/v1/orders",
        payload: requestPayload,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      // Assert
      const responseJson = JSON.parse(response.payload);
      expect(response.statusCode).toEqual(400);
      expect(responseJson.status).toEqual("fail");
      expect(responseJson.message).toContain(
        "properti yang dibutuhkan tidak ada"
      );
    });

    it("should response 400 when items array is empty", async () => {
      // Arrange
      const requestPayload = {
        session_id: 1,
        items: [],
      };
      const accessToken = createAccessToken({
        id: 1,
        email: "waiter@test.com",
      });

      // Action
      const response = await server.inject({
        method: "POST",
        url: "/v1/orders",
        payload: requestPayload,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      // Assert
      const responseJson = JSON.parse(response.payload);
      expect(response.statusCode).toEqual(400);
      expect(responseJson.status).toEqual("fail");
      expect(responseJson.message).toContain("minimal satu item");
    });
  });

  describe("when GET /v1/serve/ready-items", () => {
    it("should response 200 and return ready items", async () => {
      // Arrange
      const accessToken = createAccessToken({
        id: 1,
        email: "waiter@test.com",
      });

      // Action
      const response = await server.inject({
        method: "GET",
        url: "/v1/serve/ready-items",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      // Assert
      const responseJson = JSON.parse(response.payload);
      expect(response.statusCode).toEqual(200);
      expect(responseJson.status).toEqual("success");
      expect(responseJson.data.items).toBeDefined();
      expect(Array.isArray(responseJson.data.items)).toBe(true);
    });
  });

  describe("when PATCH /v1/order-items/{orderItemId}", () => {
    it("should response 200 and update order item state", async () => {
      // Arrange
      const orderItemId = 1;
      const requestPayload = {
        new_state: "served",
      };
      const accessToken = createAccessToken({
        id: 1,
        email: "waiter@test.com",
      });

      // Action
      const response = await server.inject({
        method: "PATCH",
        url: `/v1/order-items/${orderItemId}`,
        payload: requestPayload,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      // Assert
      const responseJson = JSON.parse(response.payload);
      expect(response.statusCode).toEqual(200);
      expect(responseJson.status).toEqual("success");
      expect(responseJson.message).toEqual(
        "Order item state updated successfully"
      );
      expect(responseJson.data.order_item).toBeDefined();
    });

    it("should response 400 when new_state is invalid", async () => {
      // Arrange
      const orderItemId = 1;
      const requestPayload = {
        new_state: "invalid_state",
      };
      const accessToken = createAccessToken({
        id: 1,
        email: "waiter@test.com",
      });

      // Action
      const response = await server.inject({
        method: "PATCH",
        url: `/v1/order-items/${orderItemId}`,
        payload: requestPayload,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      // Assert
      const responseJson = JSON.parse(response.payload);
      expect(response.statusCode).toEqual(400);
      expect(responseJson.status).toEqual("fail");
      expect(responseJson.message).toContain("status item tidak valid");
    });
  });
});
