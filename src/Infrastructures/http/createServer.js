const Hapi = require("@hapi/hapi");
const Jwt = require("@hapi/jwt");

const ClientError = require("../../Commons/exceptions/ClientError");
const DomainErrorTranslator = require("../../Commons/exceptions/DomainErrorTranslator");

const users = require("../../Features/UserManagement/Interface");
const authentications = require("../../Features/Authentication/Interface");
const hacli = require("@antoniogiordano/hacli");
const menuItems = require("../../Features/MenuManagement/Interface/menuItems");
const menu = require("../../Features/MenuManagement/Interface");
const sessions = require("../../Features/SessionManagement/Interface");
const orders = require("../../Features/OrderManagement/Interface");
const tables = require("../../Features/TableManagement/Interface");

const createServer = async (container) => {
  const server = Hapi.server({
    host: process.env.HOST,
    port: process.env.PORT,
    routes: {
      cors: {
        origin: ["*"],
      },
    },
  });

  await server.register([
    {
      plugin: Jwt,
    },
    {
      plugin: hacli,
      options: {
        permissions: ["ADMIN", "OWNER", "MANAGER", "user"],
      },
    },
  ]);

  server.route({
    method: "GET",
    path: "/",
    handler: () => ({
      value: "WL-Menu API is running",
    }),
    options: {
      auth: false,
    },
  });

  server.auth.strategy("wl-auth", "jwt", {
    keys: process.env.ACCESS_TOKEN_KEY,
    verify: {
      aud: false,
      iss: false,
      sub: false,
      maxAgeSec: process.env.ACCESS_TOKEN_AGE,
    },
    validate: (artifacts) => {
      console.log(artifacts.decoded.payload);
      return {
        isValid: true,
        credentials: {
          id: artifacts.decoded.payload.id,
          permissions: artifacts.decoded.payload.role,
        },
      };
    },
  });

  server.auth.default("wl-auth");

  await server.register([
    {
      plugin: users,
      options: { container },
    },
    {
      plugin: authentications,
      options: { container },
    },
    {
      plugin: menuItems,
      options: { container },
    },
    {
      plugin: menu,
      options: { container },
    },
    {
      plugin: sessions,
      options: { container },
    },
    {
      plugin: orders,
      options: { container },
    },
    {
      plugin: tables,
      options: { container },
    },
  ]);

  server.ext("onPreResponse", (request, h) => {
    // mendapatkan konteks response dari request
    const { response } = request;

    if (response instanceof Error) {
      // bila response tersebut error, tangani sesuai kebutuhan
      const translatedError = DomainErrorTranslator.translate(response);

      // penanganan client error secara internal.
      if (translatedError instanceof ClientError) {
        const newResponse = h.response({
          status: "fail",
          message: translatedError.message,
        });
        newResponse.code(translatedError.statusCode);
        return newResponse;
      }

      // mempertahankan penanganan client error oleh hapi secara native, seperti 404, etc.
      if (!translatedError.isServer) {
        return h.continue;
      }

      // penanganan server error sesuai kebutuhan
      console.error("Server Error:", response.message);
      console.error("Stack trace:", response.stack);
      const newResponse = h.response({
        status: "error",
        message: "terjadi kegagalan pada server kami",
        debug:
          process.env.NODE_ENV === "development" ? response.message : undefined,
      });
      newResponse.code(500);
      return newResponse;
    }

    // jika bukan error, lanjutkan dengan response sebelumnya (tanpa terintervensi)
    return h.continue;
  });

  return server;
};

module.exports = createServer;
