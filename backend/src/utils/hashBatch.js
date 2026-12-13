const crypto = require("crypto");

function buildInitialHashPayload(payload) {
  return {
    batchId: payload.batchId,
    farmerName: payload.farmerName,
    harvestDate: payload.harvestDate,
    origin: payload.origin,
    productType: payload.productType,
    quantity: payload.quantity
  };
}

function hashPayload(payload) {
  return crypto
    .createHash("sha256")
    .update(JSON.stringify(payload))
    .digest("hex");
}

module.exports = {
  buildInitialHashPayload,
  hashPayload
};

