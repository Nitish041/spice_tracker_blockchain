const { buildInitialHashPayload, hashPayload } = require("./hashBatch");
const { buildBatchWarnings } = require("./validation");

function calculateVerification(batch, onChainRecord) {
  const recalculatedHash = hashPayload(
    buildInitialHashPayload({
      batchId: batch.batchId,
      productType: batch.productType,
      origin: batch.origin,
      harvestDate: new Date(batch.harvestDate).toISOString().split("T")[0],
      quantity: batch.quantity,
      farmerName: batch.farmerName
    })
  );

  const isAuthentic = Boolean(onChainRecord.exists) && onChainRecord.dataHash === recalculatedHash;

  return {
    isAuthentic,
    storedHash: onChainRecord.dataHash,
    recalculatedHash,
    blockchainOwner: onChainRecord.currentOwner,
    blockchainCreatedAt: Number(onChainRecord.createdAt),
    warnings: buildBatchWarnings(batch)
  };
}

function deriveBatchStatus(batch) {
  if (batch.status) {
    return batch.status;
  }

  if (batch.exporter?.shipmentDetails) {
    return "shipped";
  }

  if (batch.processor?.qualityGrade) {
    return "processed";
  }

  return "created";
}

module.exports = { calculateVerification, deriveBatchStatus };

