const connectDatabase = require("../config/db");
const { disconnectDatabase } = require("../config/db");
const Batch = require("../models/Batch");

const extraBatches = [
  // COFFEE
  { batchId: "BATCH-DEMO-COFFEE-002", productType: "coffee", origin: "Chikmagalur", harvestDate: new Date("2026-03-20"), quantity: 500, farmerName: "Anita Joseph", status: "created", initialHash: "hash2", blockchainTxHash: "tx2", contractOwnerAddress: "0x123", qrCodeDataUrl: "qr2", verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: { productType: "coffee", origin: "Chikmagalur", quantity: 500 } }] },
  { batchId: "BATCH-DEMO-COFFEE-003", productType: "coffee", origin: "Wayanad", harvestDate: new Date("2026-03-22"), quantity: 600, farmerName: "Anita Joseph", status: "shipped", initialHash: "hash3", blockchainTxHash: "tx3", contractOwnerAddress: "0x123", qrCodeDataUrl: "qr3", exporter: { shipmentDetails: "Container for USA", destinationCountry: "USA", containerNumber: "US-001" }, verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }, { role: "exporter", actorName: "Meera Das", action: "Export shipment updated", details: {} }] },
  { batchId: "BATCH-DEMO-COFFEE-004", productType: "coffee", origin: "Araku Valley", harvestDate: new Date("2026-04-01"), quantity: 300, farmerName: "Anita Joseph", status: "delivered", initialHash: "hash4", blockchainTxHash: "tx4", contractOwnerAddress: "0x123", qrCodeDataUrl: "qr4", verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] },
  { batchId: "BATCH-DEMO-COFFEE-005", productType: "coffee", origin: "Yercaud", harvestDate: new Date("2026-04-05"), quantity: 250, farmerName: "Anita Joseph", status: "processed", initialHash: "hash5", blockchainTxHash: "tx5", contractOwnerAddress: "0x123", qrCodeDataUrl: "qr5", processor: { qualityGrade: "A", processingDetails: "Dry processed" }, verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] },
  // SPICE
  { batchId: "BATCH-DEMO-SPICE-002", productType: "spice", origin: "Kerala", harvestDate: new Date("2026-02-15"), quantity: 150, farmerName: "Anita Joseph", status: "created", initialHash: "shash2", blockchainTxHash: "stx2", contractOwnerAddress: "0x123", qrCodeDataUrl: "sqr2", verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] },
  { batchId: "BATCH-DEMO-SPICE-003", productType: "spice", origin: "Tamil Nadu", harvestDate: new Date("2026-02-20"), quantity: 200, farmerName: "Anita Joseph", status: "processed", initialHash: "shash3", blockchainTxHash: "stx3", contractOwnerAddress: "0x123", qrCodeDataUrl: "sqr3", processor: { qualityGrade: "Premium", processingDetails: "Sun dried" }, verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] },
  { batchId: "BATCH-DEMO-SPICE-004", productType: "spice", origin: "Andhra Pradesh", harvestDate: new Date("2026-03-01"), quantity: 400, farmerName: "Anita Joseph", status: "shipped", initialHash: "shash4", blockchainTxHash: "stx4", contractOwnerAddress: "0x123", qrCodeDataUrl: "sqr4", exporter: { shipmentDetails: "To UK", destinationCountry: "UK", containerNumber: "UK-992" }, verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] },
  { batchId: "BATCH-DEMO-SPICE-005", productType: "spice", origin: "Assam", harvestDate: new Date("2026-03-10"), quantity: 300, farmerName: "Anita Joseph", status: "delivered", initialHash: "shash5", blockchainTxHash: "stx5", contractOwnerAddress: "0x123", qrCodeDataUrl: "sqr5", verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] },
  { batchId: "BATCH-DEMO-SPICE-006", productType: "spice", origin: "Goa", harvestDate: new Date("2026-03-15"), quantity: 120, farmerName: "Anita Joseph", status: "created", initialHash: "shash6", blockchainTxHash: "stx6", contractOwnerAddress: "0x123", qrCodeDataUrl: "sqr6", verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] }
];

async function main() {
  await connectDatabase();
  for (const batch of extraBatches) {
    await Batch.updateOne({ batchId: batch.batchId }, { $set: batch }, { upsert: true });
  }
  console.log("Extra data seeded");
  await disconnectDatabase();
}

main().catch(async (error) => {
  console.error(error);
  await disconnectDatabase();
  process.exit(1);
});
