const Batch = require("../models/Batch");

async function getDashboardAnalytics(req, res) {
  try {
    const [totalBatches, processedBatches, exportedBatches, verifiedBatches] = await Promise.all([
      Batch.countDocuments(),
      Batch.countDocuments({ status: { $in: ["processed", "shipped", "delivered"] } }),
      Batch.countDocuments({ status: { $in: ["shipped", "delivered"] } }),
      Batch.countDocuments({ lastVerifiedAuthentic: true })
    ]);

    res.json({
      totalBatches,
      processedBatches,
      exportedBatches,
      verifiedBatches
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Unable to load analytics" });
  }
}

module.exports = { getDashboardAnalytics };
