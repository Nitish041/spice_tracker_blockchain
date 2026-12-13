const dotenv = require("dotenv");

dotenv.config();

const env = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/coffee_spice_tracker",
  rpcUrl: process.env.RPC_URL || "http://127.0.0.1:8545",
  privateKey: process.env.PRIVATE_KEY || "",
  useInMemoryDb: process.env.USE_IN_MEMORY_DB === "true",
  jwtSecret: process.env.JWT_SECRET || "tracechain-demo-secret"
};

module.exports = { env };
