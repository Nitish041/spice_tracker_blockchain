const express = require("express");
const { login, register } = require("../controllers/authController");
const { requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.get("/me", requireAuth, (req, res) => res.json({ user: req.user }));

module.exports = router;
