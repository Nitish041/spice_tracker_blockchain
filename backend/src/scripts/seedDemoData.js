const connectDatabase = require("../config/db");
const { disconnectDatabase } = require("../config/db");
const Batch = require("../models/Batch");
const User = require("../models/User");
const { defaultBatches } = require("../utils/bootstrapBatches");
const { ensureDefaultUsers } = require("../utils/bootstrapUsers");

async function main() {
  await connectDatabase();
  await ensureDefaultUsers();

  await User.updateOne(
    { email: "farmer@test.com" },
    { $set: { name: "Anita Joseph", password: "password123", role: "farmer" } }
  );
  await User.updateOne(
    { email: "processor@test.com" },
    { $set: { name: "Ravi Menon", password: "password123", role: "processor" } }
  );
  await User.updateOne(
    { email: "exporter@test.com" },
    { $set: { name: "Meera Das", password: "password123", role: "exporter" } }
  );
  await User.updateOne(
    { email: "consumer@test.com" },
    { $set: { name: "Regular User", password: "password123", role: "consumer" } }
  );

  for (const batch of defaultBatches) {
    await Batch.updateOne({ batchId: batch.batchId }, { $set: batch }, { upsert: true });
  }

  console.log("Demo users and batches seeded");
  await disconnectDatabase();
}

main().catch(async (error) => {
  console.error(error);
  await disconnectDatabase();
  process.exit(1);
});
