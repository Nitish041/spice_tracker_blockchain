const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { env } = require("../config/env");

async function login(req, res) {
  const { email, password, role } = req.body;

  const user = await User.findOne({ email, role }).lean();

  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }       
  return res.json({
    token: jwt.sign({ userId: user._id.toString() }, env.jwtSecret, { expiresIn: "8h" }),
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
}      

async function register(req, res) {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const user = await User.create({
      name,
      email,
      password, // In a real app, hash this!
      role
    });

    return res.status(201).json({
      token: jwt.sign({ userId: user._id.toString() }, env.jwtSecret, { expiresIn: "8h" }),
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Registration failed" });
  }
}

module.exports = { login, register };

