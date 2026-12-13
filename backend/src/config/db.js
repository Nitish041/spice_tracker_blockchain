const mongoose = require("mongoose");
const path = require("path");
const { MongoMemoryServer } = require("mongodb-memory-server");
const { env } = require("./env");

let memoryServer;

async function connectDatabase() {
  if (env.useInMemoryDb) {
    memoryServer = await MongoMemoryServer.create({
      binary: {
        downloadDir: path.join(process.cwd(), ".cache", "mongodb-binaries")
      }
    });
    await mongoose.connect(memoryServer.getUri(), {
      dbName: "coffee_spice_tracker"
    });
    console.log("In-memory MongoDB connected");
    return;
  }

  await mongoose.connect(env.mongoUri);
  console.log("MongoDB connected");
}

async function disconnectDatabase() {
  await mongoose.disconnect();

  if (memoryServer) {
    await memoryServer.stop();
  }
}

module.exports = connectDatabase;
module.exports.disconnectDatabase = disconnectDatabase;
