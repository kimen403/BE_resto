const { PrismaClient } = require("@prisma/client");
const createServer = require("../src/Infrastructures/http/createServer");
const container = require("../src/Infrastructures/container");

// Import all table helpers
const UsersTableTestHelper = require("./UsersTableTestHelper");
const AuthenticationsTableTestHelper = require("./AuthenticationsTableTestHelper");
const MenuTableTestHelper = require("./MenuTableTestHelper");
const SessionTableTestHelper = require("./SessionTableTestHelper");
const OrderTableTestHelper = require("./OrderTableTestHelper");

class TestHelper {
  constructor() {
    this.server = null;
    this.prisma = new PrismaClient();
    this.authTokens = {};
  }

  async init() {
    // Create server instance
    this.server = await createServer(container);

    // Initialize database with test data
    await this.cleanDatabase();
    await this.seedTestData();

    return this.server;
  }

  async cleanup() {
    if (this.server) {
      await this.server.stop();
    }
    await this.cleanDatabase();

    // Disconnect all helpers
    await Promise.all([
      UsersTableTestHelper.disconnect(),
      AuthenticationsTableTestHelper.disconnect(),
      MenuTableTestHelper.disconnect(),
      SessionTableTestHelper.disconnect(),
      OrderTableTestHelper.disconnect(),
    ]);

    await this.prisma.$disconnect();
  }

  async cleanDatabase() {
    // Clean all tables in reverse dependency order
    await OrderTableTestHelper.cleanTables();
    await SessionTableTestHelper.cleanTables();
    await MenuTableTestHelper.cleanTables();
    await AuthenticationsTableTestHelper.cleanTable();
    await UsersTableTestHelper.cleanTable();
  }

  async seedTestData() {
    // Create test users using helper
    const bcrypt = require("bcrypt");
    const adminPassword = await bcrypt.hash("admin123", 10);
    const managerPassword = await bcrypt.hash("manager123", 10);

    await UsersTableTestHelper.addUser({
      id: "user-admin-test",
      username: "admin",
      email: "admin@test.com",
      fullname: "Admin Test",
      password: adminPassword,
      role: "admin",
    });

    await UsersTableTestHelper.addUser({
      id: "user-manager-test",
      username: "manager",
      email: "manager@test.com",
      fullname: "Manager Test",
      password: managerPassword,
      role: "manager",
    });

    // Create test categories using helper
    await MenuTableTestHelper.addCategory({
      id: 1,
      name: "Main Course",
      description: "Main course items",
    });

    await MenuTableTestHelper.addCategory({
      id: 2,
      name: "Beverages",
      description: "Drinks and beverages",
    });

    // Create test menu items using helper
    await MenuTableTestHelper.addMenuItem({
      id: 1,
      name: "Nasi Goreng",
      description: "Indonesian fried rice",
      price: 25000,
      isAvailable: true,
      categoryId: 1,
    });

    await MenuTableTestHelper.addMenuItem({
      id: 2,
      name: "Es Teh",
      description: "Ice tea",
      price: 5000,
      isAvailable: true,
      categoryId: 2,
    });

    // Create test tables using helper
    await SessionTableTestHelper.addTable({
      id: 1,
      code: "T01",
      capacity: 4,
      isAvailable: true,
    });

    await SessionTableTestHelper.addTable({
      id: 2,
      code: "T02",
      capacity: 6,
      isAvailable: true,
    });

    return {
      users: {
        admin: { id: "user-admin-test", username: "admin" },
        manager: { id: "user-manager-test", username: "manager" },
      },
      categories: {
        mainCourse: { id: 1, name: "Main Course" },
        beverages: { id: 2, name: "Beverages" },
      },
      menuItems: {
        nasiGoreng: { id: 1, name: "Nasi Goreng" },
        esTeh: { id: 2, name: "Es Teh" },
      },
      tables: {
        table1: { id: 1, code: "T01" },
        table2: { id: 2, code: "T02" },
      },
    };
  }

  async loginUser(username, password) {
    const response = await this.server.inject({
      method: "POST",
      url: "/login",
      payload: {
        username,
        password,
      },
    });

    if (response.statusCode === 201) {
      const { accessToken, refreshToken } = response.result.data;
      this.authTokens[username] = { accessToken, refreshToken };
      return { accessToken, refreshToken };
    }

    throw new Error(`Login failed: ${response.result.message}`);
  }

  getAuthHeaders(username) {
    const tokens = this.authTokens[username];
    if (!tokens) {
      throw new Error(`No auth tokens found for user: ${username}`);
    }
    return {
      Authorization: `Bearer ${tokens.accessToken}`,
    };
  }

  async createTestSession(tableCode = "T01") {
    const authHeaders = this.getAuthHeaders("admin");

    const response = await this.server.inject({
      method: "POST",
      url: "/v1/sessions",
      headers: authHeaders,
      payload: {
        table_code: tableCode,
      },
    });

    if (response.statusCode === 201) {
      return response.result.session;
    }

    throw new Error(`Session creation failed: ${response.result.message}`);
  }

  async createTestOrder(sessionId, items = [{ menu_item_id: "1", qty: 2 }]) {
    const authHeaders = this.getAuthHeaders("admin");

    const response = await this.server.inject({
      method: "POST",
      url: "/v1/orders",
      headers: authHeaders,
      payload: {
        session_id: sessionId.toString(),
        items,
        note: "Test order",
      },
    });

    if (response.statusCode === 201) {
      return response.result.order;
    }

    throw new Error(`Order creation failed: ${response.result.message}`);
  }
}

module.exports = TestHelper;
