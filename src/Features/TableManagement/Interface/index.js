const routes = require("./routes");
const TablesHandler = require("./handler");

module.exports = {
  name: "tables",
  register: async (server, { container }) => {
    const tablesHandler = new TablesHandler(container);
    server.route(routes(tablesHandler));
  },
};
