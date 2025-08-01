const Jwt = require("@hapi/jwt");

const UsersTableTestHelper = {
  async addUser({
    id = 1,
    email = "test@example.com",
    fullName = "Test User",
    role = "waiter",
    passwordHash = "hashed_password",
  }) {
    const query = `
      INSERT INTO "User" (id, email, "fullName", role, "passwordHash")
      VALUES ($1, $2, $3, $4, $5)
    `;

    // This would need to be implemented with actual database connection
    // For now, returning mock data
    return {
      id,
      email,
      fullName,
      role,
    };
  },

  async findUserById(id) {
    // Mock implementation
    return {
      id,
      email: "test@example.com",
      fullName: "Test User",
      role: "waiter",
    };
  },

  async cleanTable() {
    // Mock implementation for cleaning test data
  },
};

const SessionsTableTestHelper = {
  async addSession({
    id = 1,
    tableId = 1,
    startedById = 1,
    state = "submitted",
  }) {
    return {
      id,
      tableId,
      startedById,
      startedAt: new Date(),
      state,
    };
  },

  async findSessionById(id) {
    return {
      id,
      tableId: 1,
      startedById: 1,
      startedAt: new Date(),
      state: "submitted",
    };
  },

  async cleanTable() {
    // Mock implementation
  },
};

const OrdersTableTestHelper = {
  async addOrder({ id = 1, sessionId = 1, state = "submitted", note = null }) {
    return {
      id,
      sessionId,
      createdAt: new Date(),
      state,
      note,
    };
  },

  async addOrderItem({
    id = 1,
    orderId = 1,
    menuItemId = 1,
    quantity = 1,
    priceSnapshot = 25000,
    currentState = "queued",
  }) {
    return {
      id,
      orderId,
      menuItemId,
      quantity,
      priceSnapshot,
      currentState,
    };
  },

  async cleanTable() {
    // Mock implementation
  },
};

const TablesTableTestHelper = {
  async addTable({ id = 1, code = "T01", capacity = 4, isActive = true }) {
    return {
      id,
      code,
      capacity,
      isActive,
    };
  },

  async cleanTable() {
    // Mock implementation
  },
};

const createAccessToken = (payload = { id: 1, email: "test@example.com" }) => {
  return Jwt.token.generate(payload, process.env.ACCESS_TOKEN_KEY);
};

module.exports = {
  UsersTableTestHelper,
  SessionsTableTestHelper,
  OrdersTableTestHelper,
  TablesTableTestHelper,
  createAccessToken,
};
