const mongoose = require("mongoose");

const updateSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["farmer", "processor", "exporter", "admin"],
      required: true
    },
    actorName: {
      type: String,
      required: true
    },
    action: {
      type: String,
      required: true
    },
    details: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    recordedAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const batchSchema = new mongoose.Schema(
  {
    batchId: {
      type: String,
      required: true,
      unique: true
    },
    productType: {
      type: String,
      enum: ["coffee", "spice"],
      required: true
    },
    origin: {
      type: String,
      required: true
    },
    harvestDate: {
      type: Date,
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
    farmerName: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ["created", "processed", "shipped", "delivered"],
      default: "created"
    },
    processor: {
      qualityGrade: String,
      processingDetails: String
    },
    exporter: {
      shipmentDetails: String,
      destinationCountry: String,
      containerNumber: String
    },
    initialHash: {
      type: String,
      required: true
    },
    blockchainTxHash: {
      type: String,
      required: true
    },
    contractOwnerAddress: {
      type: String,
      default: ""
    },
    verificationSnapshots: {
      type: Number,
      default: 0
    },
    lastVerifiedAuthentic: {
      type: Boolean,
      default: false
    },
    qrCodeDataUrl: {
      type: String,
      required: true
    },
    updates: {
      type: [updateSchema],
      default: []
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Batch", batchSchema);
