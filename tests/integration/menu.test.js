const TestHelper = require("../TestHelper");

describe("Menu Management Endpoints", () => {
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

  describe("GET /v1/menu/items", () => {
    test("should get all menu items successfully", async () => {
      const response = await server.inject({
        method: "GET",
        url: "/v1/menu/items",
      });

      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.result)).toBe(true);
      expect(response.result.length).toBeGreaterThan(0);
      expect(response.result[0]).toHaveProperty("id");
      expect(response.result[0]).toHaveProperty("name");
      expect(response.result[0]).toHaveProperty("price");
    });
  });

  describe("GET /v1/menu/categories", () => {
    test("should get all categories successfully", async () => {
      const response = await server.inject({
        method: "GET",
        url: "/v1/menu/categories",
      });

      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.result)).toBe(true);
      expect(response.result.length).toBeGreaterThan(0);
      expect(response.result[0]).toHaveProperty("id");
      expect(response.result[0]).toHaveProperty("name");
    });
  });

  describe("GET /v1/menu/items/{menuItemId}", () => {
    test("should get menu item by id successfully", async () => {
      const response = await server.inject({
        method: "GET",
        url: "/v1/menu/items/1",
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.menu_item).toHaveProperty("id");
      expect(response.result.menu_item).toHaveProperty("name");
      expect(response.result.menu_item).toHaveProperty("price");
      expect(response.result.menu_item.id).toBe(1);
    });

    test("should fail with non-existent menu item id", async () => {
      const response = await server.inject({
        method: "GET",
        url: "/v1/menu/items/999",
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });
  });

  describe("POST /v1/menu/categories", () => {
    test("should create category successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/menu/categories",
        headers: authHeaders,
        payload: {
          name: "New Category",
          description: "A new test category",
        },
      });

      expect(response.statusCode).toBe(201);
      expect(response.result.category).toHaveProperty("id");
      expect(response.result.category.name).toBe("New Category");
    });

    test("should fail with duplicate category name", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/menu/categories",
        headers: authHeaders,
        payload: {
          name: "Main Course", // Already exists
          description: "Duplicate category",
        },
      });

      expect(response.statusCode).toBe(400);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "POST",
        url: "/v1/menu/categories",
        payload: {
          name: "Unauthorized Category",
          description: "Should fail",
        },
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("POST /v1/menu/items", () => {
    test("should create menu item successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/menu/items",
        headers: authHeaders,
        payload: {
          name: "New Menu Item",
          description: "A new test menu item",
          price: 15000,
          category_id: "1",
          is_available: true,
        },
      });

      expect(response.statusCode).toBe(201);
      expect(response.result.menu_item).toHaveProperty("id");
      expect(response.result.menu_item.name).toBe("New Menu Item");
      expect(response.result.menu_item.price).toBe(15000);
    });

    test("should fail with invalid category id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/menu/items",
        headers: authHeaders,
        payload: {
          name: "Invalid Category Item",
          description: "Should fail",
          price: 15000,
          category_id: "999", // Non-existent category
          is_available: true,
        },
      });

      expect(response.statusCode).toBe(400);
      expect(response.result.status).toBe("fail");
    });

    test("should fail with missing required fields", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/menu/items",
        headers: authHeaders,
        payload: {
          name: "Incomplete Item",
          // Missing other required fields
        },
      });

      expect(response.statusCode).toBe(400);
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "POST",
        url: "/v1/menu/items",
        payload: {
          name: "Unauthorized Item",
          description: "Should fail",
          price: 15000,
          category_id: "1",
          is_available: true,
        },
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("PUT /v1/menu/items/{menuItemId}", () => {
    let createdItemId;

    beforeEach(async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/menu/items",
        headers: authHeaders,
        payload: {
          name: "Update Test Item",
          description: "For update testing",
          price: 20000,
          category_id: "1",
          is_available: true,
        },
      });

      createdItemId = response.result.menu_item.id;
    });

    test("should update menu item successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PUT",
        url: `/v1/menu/items/${createdItemId}`,
        headers: authHeaders,
        payload: {
          name: "Updated Item Name",
          price: 25000,
          is_available: false,
        },
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.menu_item.name).toBe("Updated Item Name");
      expect(response.result.menu_item.price).toBe(25000);
      expect(response.result.menu_item.is_available).toBe(false);
    });

    test("should fail with non-existent menu item id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "PUT",
        url: "/v1/menu/items/999",
        headers: authHeaders,
        payload: {
          name: "Updated Name",
        },
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "PUT",
        url: `/v1/menu/items/${createdItemId}`,
        payload: {
          name: "Updated Name",
        },
      });

      expect(response.statusCode).toBe(401);
    });
  });

  describe("DELETE /v1/menu/items/{menuItemId}", () => {
    let createdItemId;

    beforeEach(async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "POST",
        url: "/v1/menu/items",
        headers: authHeaders,
        payload: {
          name: "Delete Test Item",
          description: "For delete testing",
          price: 20000,
          category_id: "1",
          is_available: true,
        },
      });

      createdItemId = response.result.menu_item.id;
    });

    test("should delete menu item successfully", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "DELETE",
        url: `/v1/menu/items/${createdItemId}`,
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(200);
      expect(response.result.status).toBe("success");
    });

    test("should fail with non-existent menu item id", async () => {
      const authHeaders = testHelper.getAuthHeaders("admin");

      const response = await server.inject({
        method: "DELETE",
        url: "/v1/menu/items/999",
        headers: authHeaders,
      });

      expect(response.statusCode).toBe(404);
      expect(response.result.status).toBe("fail");
    });

    test("should fail without authentication", async () => {
      const response = await server.inject({
        method: "DELETE",
        url: `/v1/menu/items/${createdItemId}`,
      });

      expect(response.statusCode).toBe(401);
    });
  });
});
