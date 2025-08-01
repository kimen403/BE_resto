const SessionRepository = require("../Domain/SessionRepository");
const InvariantError = require("../../../Commons/exceptions/InvariantError");
const NotFoundError = require("../../../Commons/exceptions/NotFoundError");

class SessionRepositoryPrisma extends SessionRepository {
  constructor(prisma) {
    super();
    this._db = prisma;
  }

  async createSession({ tableCode, startedById }) {
    // First get the table by code
    const table = await this._db.restaurantTable.findFirst({
      where: { code: tableCode, isActive: true },
    });

    if (!table) {
      throw new NotFoundError("TABLE_NOT_FOUND");
    }

    // Create the session
    const session = await this._db.diningSession.create({
      data: {
        tableId: table.id,
        startedById: parseInt(startedById),
        state: "submitted",
      },
      include: {
        table: true,
      },
    });

    return {
      id: session.id,
      table_code: session.table.code,
      table_id: session.tableId,
      started_at: session.startedAt,
      state: session.state,
    };
  }

  async getSessionById(sessionId) {
    const session = await this._db.diningSession.findUnique({
      where: { id: parseInt(sessionId) },
      include: { table: true },
    });

    if (!session) {
      throw new NotFoundError("SESSION_NOT_FOUND");
    }

    return {
      id: session.id,
      tableCode: session.table.code,
      tableId: session.tableId,
      startedAt: session.startedAt,
      endedAt: session.endedAt,
      state: session.state,
    };
  }

  async getActiveSessionByTableCode(tableCode) {
    const session = await this._db.diningSession.findFirst({
      where: {
        table: { code: tableCode },
        endedAt: null,
      },
      include: { table: true },
    });

    if (!session) {
      return null;
    }

    return {
      id: session.id,
      tableCode: session.table.code,
      tableId: session.tableId,
      startedAt: session.startedAt,
      state: session.state,
    };
  }

  async getSessions() {
    const sessions = await this._db.diningSession.findMany({
      include: { table: true },
      orderBy: { startedAt: "desc" },
    });

    return sessions.map((session) => ({
      id: session.id,
      tableCode: session.table.code,
      tableId: session.tableId,
      startedAt: session.startedAt,
      endedAt: session.endedAt,
      state: session.state,
    }));
  }

  async closeSession(sessionId) {
    const session = await this._db.diningSession.update({
      where: { id: parseInt(sessionId) },
      data: { endedAt: new Date() },
      include: { table: true },
    });

    return {
      id: session.id,
      tableCode: session.table.code,
      endedAt: session.endedAt,
    };
  }

  async verifySessionExists(sessionId) {
    const session = await this._db.diningSession.findUnique({
      where: { id: parseInt(sessionId) },
    });

    if (!session) {
      throw new NotFoundError("SESSION_NOT_FOUND");
    }
  }
}

module.exports = SessionRepositoryPrisma;
