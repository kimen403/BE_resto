const routes = require("./menuItemsRoutes");
const MenuItemsHandler = require("./MenuItemsHandler");

module.exports = {
  name: "MenuItems",
  version: "1.0.0",
  register: async (server, { container }) => {
    const menuItemsHandler = new MenuItemsHandler(container);
    server.route(routes(menuItemsHandler));
  },
};
