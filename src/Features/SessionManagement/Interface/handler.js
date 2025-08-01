const autoBind = require("auto-bind");
const GetSessionsUseCase = require("../UseCase/GetSessionsUseCase");
const GetSessionByIdUseCase = require("../UseCase/GetSessionByIdUseCase");
const CreateSessionUseCase = require("../UseCase/CreateSessionUseCase");
const EndSessionUseCase = require("../UseCase/EndSessionUseCase");
const CloseSessionUseCase = require("../UseCase/CloseSessionUseCase");

class SessionsHandler {
  constructor(container) {
    this._container = container;

    autoBind(this);
  }

  async getSessionsHandler(request, h) {
    const getSessionsUseCase = this._container.getInstance(
      GetSessionsUseCase.name
    );
    const sessions = await getSessionsUseCase.execute();

    const response = h.response({
      status: "success",
      data: {
        sessions,
      },
    });
    response.code(200);
    return response;
  }

  async getSessionByIdHandler(request, h) {
    const getSessionByIdUseCase = this._container.getInstance(
      GetSessionByIdUseCase.name
    );
    const session = await getSessionByIdUseCase.execute(request.params.id);

    return {
      id: session.id,
      table_id: session.table_id || session.tableId,
      table_code: session.table_code || session.tableCode,
      started_by_id: session.started_by_id || session.startedById,
      started_at: session.started_at || session.startedAt,
      ended_at: session.ended_at || session.endedAt,
      state: session.state || session.status,
    };
  }

  async getActiveSessionsHandler(request, h) {
    const getSessionsUseCase = this._container.getInstance(
      GetSessionsUseCase.name
    );
    const sessions = await getSessionsUseCase.execute();

    // Filter only active sessions
    const activeSessions = sessions.filter(
      (session) =>
        session.state === "inProgress" || session.status === "inProgress"
    );

    return activeSessions.map((session) => ({
      id: session.id,
      table_code: session.table_code || session.tableCode,
      started_at: session.started_at || session.startedAt,
      state: session.state || session.status,
    }));
  }

  async postSessionHandler(request, h) {
    const createSessionUseCase = this._container.getInstance(
      CreateSessionUseCase.name
    );

    const { credentials } = request.auth;
    const payload = {
      ...request.payload,
      startedById: credentials.id,
    };

    const session = await createSessionUseCase.execute(payload);

    const response = h.response({
      id: session.id,
      table_id: session.table_id || session.tableId,
      table_code: session.table_code || session.tableCode,
      started_by_id: session.started_by_id || session.startedById,
      started_at: session.started_at || session.startedAt,
      ended_at: session.ended_at || session.endedAt,
      state: session.state || session.status || "inProgress",
    });
    response.code(201);
    return response;
  }

  async putSessionStateHandler(request, h) {
    const endSessionUseCase = this._container.getInstance(
      EndSessionUseCase.name
    );
    const { state } = request.payload;

    if (state === "completed") {
      await endSessionUseCase.execute(request.params.id);
    }

    return {
      id: parseInt(request.params.id),
      state: state,
      ended_at: new Date().toISOString(),
    };
  }

  async putEndSessionHandler(request, h) {
    const endSessionUseCase = this._container.getInstance(
      EndSessionUseCase.name
    );
    await endSessionUseCase.execute(request.params.sessionId);

    const response = h.response({
      status: "success",
      message: "Session ended successfully",
    });
    response.code(200);
    return response;
  }

  async patchCloseSessionHandler(request, h) {
    const closeSessionUseCase = this._container.getInstance(
      CloseSessionUseCase.name
    );

    const { sessionId } = request.params;
    const session = await closeSessionUseCase.execute(parseInt(sessionId));

    return {
      status: "success",
      message: "Session closed successfully",
      data: {
        session,
      },
    };
  }
}

module.exports = SessionsHandler;
