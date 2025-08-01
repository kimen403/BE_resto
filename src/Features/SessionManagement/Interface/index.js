const SessionsHandler = require("./handler");
const routes = require("./routes");

module.exports = {
  name: "sessions",
  register: async (server, { container }) => {
    const sessionsHandler = new SessionsHandler(container);
    server.route(routes(sessionsHandler));
  },
};
