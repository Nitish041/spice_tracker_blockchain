const app = require("./app");
const connectDatabase = require("./config/db");
const { env } = require("./config/env");
const { ensureDefaultBatches } = require("./utils/bootstrapBatches");
const { ensureDefaultUsers } = require("./utils/bootstrapUsers");

async function startServer() {
  await connectDatabase();
  await ensureDefaultUsers();
  await ensureDefaultBatches();

  app.listen(env.port, () => {
    console.log(`Backend server running on http://localhost:${env.port}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start backend:", error);
  process.exit(1);
});
