const Batch = require("../models/Batch");

const defaultBatches = [
  {
    batchId: "BATCH-DEMO-COFFEE-001",
    productType: "coffee",
    origin: "Coorg, Karnataka, India",
    harvestDate: new Date("2026-03-18"),
    quantity: 480,
    farmerName: "Anita Joseph",
    status: "processed",
    initialHash: "demo-coffee-hash",
    blockchainTxHash: "demo-coffee-tx",
    contractOwnerAddress: "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    qrCodeDataUrl: "demo-coffee-qr",
    processor: {
      qualityGrade: "AA",
      processingDetails: "Wet processed and sun dried."
    },
    verificationSnapshots: 1,
    lastVerifiedAuthentic: false,
    updates: [
      {
        role: "farmer",
        actorName: "Anita Joseph",
        action: "Batch created",
        details: {
          productType: "coffee",
          origin: "Coorg, Karnataka, India",
          quantity: 480
        }
      },
      {
        role: "processor",
        actorName: "Ravi Menon",
        action: "Processing details updated",
        details: {
          qualityGrade: "AA",
          processingDetails: "Wet processed and sun dried."
        }
      }
    ]
  },
  {
    batchId: "BATCH-DEMO-SPICE-001",
    productType: "spice",
    origin: "Karnataka, India",
    harvestDate: new Date("2026-02-11"),
    quantity: 260,
    farmerName: "Anita Joseph",
    status: "shipped",
    initialHash: "demo-spice-hash",
    blockchainTxHash: "demo-spice-tx",
    contractOwnerAddress: "0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC",
    qrCodeDataUrl: "demo-spice-qr",
    exporter: {
      shipmentDetails: "Container loaded for Hamburg",
      destinationCountry: "Germany",
      containerNumber: "DEMO-9981"
    },
    verificationSnapshots: 1,
    lastVerifiedAuthentic: false,
    updates: [
      {
        role: "farmer",
        actorName: "Anita Joseph",
        action: "Batch created",
        details: {
          productType: "spice",
          origin: "Karnataka, India",
          quantity: 260
        }
      },
      {
        role: "exporter",
        actorName: "Meera Das",
        action: "Export shipment updated",
        details: {
          shipmentDetails: "Container loaded for Hamburg",
          destinationCountry: "Germany",
          containerNumber: "DEMO-9981"
        }
      }
    ]
  },
  { batchId: "BATCH-DEMO-COFFEE-002", productType: "coffee", origin: "Chikmagalur", harvestDate: new Date("2026-03-20"), quantity: 500, farmerName: "Anita Joseph", status: "created", initialHash: "hash2", blockchainTxHash: "tx2", contractOwnerAddress: "0x123", qrCodeDataUrl: "qr2", verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: { productType: "coffee", origin: "Chikmagalur", quantity: 500 } }] },
  { batchId: "BATCH-DEMO-COFFEE-003", productType: "coffee", origin: "Wayanad", harvestDate: new Date("2026-03-22"), quantity: 600, farmerName: "Anita Joseph", status: "shipped", initialHash: "hash3", blockchainTxHash: "tx3", contractOwnerAddress: "0x123", qrCodeDataUrl: "qr3", exporter: { shipmentDetails: "Container for USA", destinationCountry: "USA", containerNumber: "US-001" }, verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }, { role: "exporter", actorName: "Meera Das", action: "Export shipment updated", details: {} }] },
  { batchId: "BATCH-DEMO-COFFEE-004", productType: "coffee", origin: "Araku Valley", harvestDate: new Date("2026-04-01"), quantity: 300, farmerName: "Anita Joseph", status: "delivered", initialHash: "hash4", blockchainTxHash: "tx4", contractOwnerAddress: "0x123", qrCodeDataUrl: "qr4", verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] },
  { batchId: "BATCH-DEMO-COFFEE-005", productType: "coffee", origin: "Yercaud", harvestDate: new Date("2026-04-05"), quantity: 250, farmerName: "Anita Joseph", status: "processed", initialHash: "hash5", blockchainTxHash: "tx5", contractOwnerAddress: "0x123", qrCodeDataUrl: "qr5", processor: { qualityGrade: "A", processingDetails: "Dry processed" }, verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] },
  { batchId: "BATCH-DEMO-SPICE-002", productType: "spice", origin: "Kerala", harvestDate: new Date("2026-02-15"), quantity: 150, farmerName: "Anita Joseph", status: "created", initialHash: "shash2", blockchainTxHash: "stx2", contractOwnerAddress: "0x123", qrCodeDataUrl: "sqr2", verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] },
  { batchId: "BATCH-DEMO-SPICE-003", productType: "spice", origin: "Tamil Nadu", harvestDate: new Date("2026-02-20"), quantity: 200, farmerName: "Anita Joseph", status: "processed", initialHash: "shash3", blockchainTxHash: "stx3", contractOwnerAddress: "0x123", qrCodeDataUrl: "sqr3", processor: { qualityGrade: "Premium", processingDetails: "Sun dried" }, verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] },
  { batchId: "BATCH-DEMO-SPICE-004", productType: "spice", origin: "Andhra Pradesh", harvestDate: new Date("2026-03-01"), quantity: 400, farmerName: "Anita Joseph", status: "shipped", initialHash: "shash4", blockchainTxHash: "stx4", contractOwnerAddress: "0x123", qrCodeDataUrl: "sqr4", exporter: { shipmentDetails: "To UK", destinationCountry: "UK", containerNumber: "UK-992" }, verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] },
  { batchId: "BATCH-DEMO-SPICE-005", productType: "spice", origin: "Assam", harvestDate: new Date("2026-03-10"), quantity: 300, farmerName: "Anita Joseph", status: "delivered", initialHash: "shash5", blockchainTxHash: "stx5", contractOwnerAddress: "0x123", qrCodeDataUrl: "sqr5", verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] },
  { batchId: "BATCH-DEMO-SPICE-006", productType: "spice", origin: "Goa", harvestDate: new Date("2026-03-15"), quantity: 120, farmerName: "Anita Joseph", status: "created", initialHash: "shash6", blockchainTxHash: "stx6", contractOwnerAddress: "0x123", qrCodeDataUrl: "sqr6", verificationSnapshots: 0, lastVerifiedAuthentic: false, updates: [{ role: "farmer", actorName: "Anita Joseph", action: "Batch created", details: {} }] }
];

async function ensureDefaultBatches() {
  const count = await Batch.countDocuments();

  if (count > 0) {
    return;
  }

  await Batch.insertMany(defaultBatches);
}

module.exports = { ensureDefaultBatches, defaultBatches };
