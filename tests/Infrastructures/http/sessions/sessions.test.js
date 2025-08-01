const createServer = require("../../../../src/Infrastructures/http/createServer");
const container = require("../../../../src/Infrastructures/container");
const { createAccessToken } = require("../_helper/TestHelper");

describe("/v1/sessions endpoint", () => {
  let server;

  beforeAll(async () => {
    server = await createServer(container);
  });

  afterAll(async () => {
    await server.stop();
  });

  describe("when POST /v1/sessions", () => {
    it("should response 201 and create session", async () => {
      // Arrange
      const requestPayload = {
        table_code: "T01",
      };
      const accessToken = createAccessToken({
        id: 1,
        email: "waiter@test.com",
      });

      // Action
      const response = await server.inject({
        method: "POST",
        url: "/v1/sessions",
        payload: requestPayload,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      // Assert
      const responseJson = JSON.parse(response.payload);
      expect(response.statusCode).toEqual(201);
      expect(responseJson.status).toEqual("success");
      expect(responseJson.message).toEqual("Session created successfully");
      expect(responseJson.data.session).toBeDefined();
    });

    it("should response 400 when request payload not contain needed property", async () => {
      // Arrange
      const requestPayload = {};
      const accessToken = createAccessToken({
        id: 1,
        email: "waiter@test.com",
      });

      // Action
      const response = await server.inject({
        method: "POST",
        url: "/v1/sessions",
        payload: requestPayload,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      // Assert
      const responseJson = JSON.parse(response.payload);
      expect(response.statusCode).toEqual(400);
      expect(responseJson.status).toEqual("fail");
    });

    it("should response 401 when request not contain access token", async () => {
      // Arrange
      const requestPayload = {
        table_code: "T01",
      };

      // Action
      const response = await server.inject({
        method: "POST",
        url: "/v1/sessions",
        payload: requestPayload,
      });

      // Assert
      expect(response.statusCode).toEqual(401);
    });
  });

  describe("when PATCH /v1/sessions/{sessionId}/close", () => {
    it("should response 200 and close session", async () => {
      // Arrange
      const sessionId = 1;
      const accessToken = createAccessToken({
        id: 1,
        email: "waiter@test.com",
      });

      // Action
      const response = await server.inject({
        method: "PATCH",
        url: `/v1/sessions/${sessionId}/close`,
        payload: {},
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      // Assert
      const responseJson = JSON.parse(response.payload);
      expect(response.statusCode).toEqual(200);
      expect(responseJson.status).toEqual("success");
      expect(responseJson.message).toEqual("Session closed successfully");
      expect(responseJson.data.session).toBeDefined();
    });

    it("should response 401 when request not contain access token", async () => {
      // Arrange
      const sessionId = 1;

      // Action
      const response = await server.inject({
        method: "PATCH",
        url: `/v1/sessions/${sessionId}/close`,
        payload: {},
      });

      // Assert
      expect(response.statusCode).toEqual(401);
    });
  });
});
