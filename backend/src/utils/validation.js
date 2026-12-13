function buildBatchWarnings(batch) {
  const warnings = [];

  if (Number(batch.quantity) <= 0) {
    warnings.push("Batch quantity should be greater than zero.");
  }

  if (new Date(batch.harvestDate) > new Date()) {
    warnings.push("Harvest date is in the future.");
  }

  if (batch.exporter?.shipmentDetails && !batch.processor?.qualityGrade) {
    warnings.push("Shipment data exists before quality grading was recorded.");
  }

  return warnings;
}

module.exports = { buildBatchWarnings };

