const MenuHandler = require("./handler");
const routes = require("./routes");

module.exports = {
  name: "menu",
  register: async (server, { container }) => {
    const menuHandler = new MenuHandler(container);
    server.route(routes(menuHandler));
  },
};
