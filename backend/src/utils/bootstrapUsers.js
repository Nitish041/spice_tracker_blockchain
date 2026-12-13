const User = require("../models/User");

const defaultUsers = [
  {
    name: "Anita Joseph",
    email: "farmer@test.com",
    password: "password123",
    role: "farmer"
  },
  {
    name: "Ravi Menon",
    email: "processor@test.com",
    password: "password123",
    role: "processor"
  },
  {
    name: "Meera Das",
    email: "exporter@test.com",
    password: "password123",
    role: "exporter"
  },
  {
    name: "Admin User",
    email: "admin@test.com",
    password: "password123",
    role: "admin"
  },
  {
    name: "Regular User",
    email: "consumer@test.com",
    password: "password123",
    role: "consumer"
  }
];

async function ensureDefaultUsers() {
  for (const user of defaultUsers) {
    await User.updateOne({ email: user.email }, { $setOnInsert: user }, { upsert: true });
  }
}

module.exports = { ensureDefaultUsers, defaultUsers };

