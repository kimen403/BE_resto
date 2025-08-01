/* eslint-disable no-unused-vars */
class SessionRepository {
  async addSession(session) {
    throw new Error("SESSION_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async getSessionById(id) {
    throw new Error("SESSION_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async updateSessionStatus(id, status) {
    throw new Error("SESSION_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }
}

module.exports = SessionRepository;
