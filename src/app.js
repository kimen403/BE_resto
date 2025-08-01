// Load environment configuration based on NODE_ENV
const envFile =
  process.env.NODE_ENV === "production" ? ".env.production" : ".env";
require("dotenv").config({ path: envFile });

const createServer = require("./Infrastructures/http/createServer");
const container = require("./Infrastructures/container");

(async () => {
  const server = await createServer(container);
  await server.start();

  const environment = process.env.NODE_ENV || "development";
  const host = process.env.HOST || "localhost";
  const port = process.env.PORT || 5000;

  console.log(`🚀 Server started in ${environment} mode`);
  console.log(`📍 Server running at ${server.info.uri}`);
  console.log(`🌐 Host: ${host}:${port}`);
})();
