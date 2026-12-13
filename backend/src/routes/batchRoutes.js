const express = require("express");
const {
  createBatch,
  listBatches,
  getBatchById,
  updateBatch,
  verifyBatch,
  downloadCertificate
} = require("../controllers/batchController");
const { getDashboardAnalytics } = require("../controllers/dashboardController");
const { requireAuth, requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(requireAuth);
router.get("/dashboard/analytics", getDashboardAnalytics);
router.get("/batches", listBatches);
router.post("/batch/create", requireRole(["farmer", "admin"]), createBatch);
router.get("/batch/:id", getBatchById);
router.get("/batch/:id/certificate", downloadCertificate);
router.put("/batch/update", requireRole(["processor", "exporter", "admin"]), updateBatch);
router.get("/verify/:id", verifyBatch);

module.exports = router;

