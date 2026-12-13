const { randomUUID } = require("crypto");
const Batch = require("../models/Batch");
const { getContract, verifyContractDeployed } = require("../config/blockchain");
const { roleOwners } = require("../data/roleOwners");
const { buildInitialHashPayload, hashPayload } = require("../utils/hashBatch");
const { calculateVerification, deriveBatchStatus } = require("../utils/batchFormatters");
const { generateBatchQrCode } = require("../utils/qrcode");
const { buildCertificatePdf } = require("../utils/pdfCertificate");

function buildBatchQuery(query) {
  const filters = {};

  if (query.batchId) {
    filters.batchId = { $regex: query.batchId, $options: "i" };
  }

  if (query.productType) {
    filters.productType = query.productType;
  }

  if (query.status) {
    filters.status = query.status;
  }

  return filters;
}

async function createBatch(req, res) {
  try {
    const { productType, origin, harvestDate, quantity } = req.body;
    const farmerName = req.body.farmerName || req.user.name;

    const batchId = `BATCH-${Date.now()}-${randomUUID().slice(0, 6).toUpperCase()}`;
    const hashPayloadData = buildInitialHashPayload({
      batchId,
      productType,
      origin,
      harvestDate,
      quantity,
      farmerName
    });
    // The initial farmer payload is the immutable source proof anchored on-chain.
    const initialHash = hashPayload(hashPayloadData);

    const contract = getContract();
    const createTx = await contract.createBatch(batchId, initialHash);
    const createReceipt = await createTx.wait();
    const ownerTx = await contract.updateOwner(batchId, roleOwners.farmer);
    await ownerTx.wait();
    const onChainRecord = await contract.verifyBatch(batchId);

    const qrCodeDataUrl = await generateBatchQrCode(batchId);

    const batch = await Batch.create({
      batchId,
      productType,
      origin,
      harvestDate,
      quantity,
      farmerName,
      status: "created",
      initialHash,
      blockchainTxHash: createReceipt.hash,
      contractOwnerAddress: onChainRecord.currentOwner,
      qrCodeDataUrl,
      updates: [
        {
          role: "farmer",
          actorName: farmerName,
          action: "Batch created",
          details: {
            productType,
            origin,
            harvestDate,
            quantity
          }
        }
      ]
    });

    res.status(201).json(batch.toObject());
  } catch (error) {
    res.status(500).json({ message: error.message || "Unable to create batch" });
  }
}

async function listBatches(req, res) {
  try {
    // Search and filter stay on the server so the dashboard can scale beyond a tiny demo dataset.
    const batches = await Batch.find(buildBatchQuery(req.query)).sort({ createdAt: -1 }).lean();

    return res.json(
      batches.map((batch) => ({
        ...batch,
        status: deriveBatchStatus(batch)
      }))
    );
  } catch (error) {
    return res.status(500).json({ message: error.message || "Unable to list batches" });
  }
}

async function getBatchById(req, res) {
  try {
    const batch = await Batch.findOne({ batchId: req.params.id }).lean();

    if (!batch) {
      return res.status(404).json({ message: "Batch not found" });
    }

    return res.json({
      ...batch,
      status: deriveBatchStatus(batch)
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Unable to fetch batch" });
  }
}

async function updateBatch(req, res) {
  try {
    const { batchId } = req.body;
    const role = req.user.role;
    const actorName = req.user.name;
    const batch = await Batch.findOne({ batchId });

    if (!batch) {
      return res.status(404).json({ message: "Batch not found" });
    }

    const contract = getContract();

    if (role === "processor" || (role === "admin" && req.body.updateType === "processor")) {
      const { qualityGrade, processingDetails } = req.body;
      if (!qualityGrade || !processingDetails) {
        return res.status(400).json({ message: "Quality grade and processing details are required" });
      }
      batch.processor = { qualityGrade, processingDetails };
      batch.status = "processed";
      batch.updates.push({
        role: role === "admin" ? "admin" : role,
        actorName,
        action: "Processing details updated",
        details: { qualityGrade, processingDetails }
      });
    } else if (role === "exporter" || (role === "admin" && req.body.updateType === "exporter")) {
      const { shipmentDetails, destinationCountry, containerNumber } = req.body;
      if (!shipmentDetails || !destinationCountry || !containerNumber) {
        return res.status(400).json({ message: "Shipment details, destination country, and container number are required" });
      }
      batch.exporter = { shipmentDetails, destinationCountry, containerNumber };
      batch.status = "shipped";
      batch.updates.push({
        role: role === "admin" ? "admin" : role,
        actorName,
        action: "Export shipment updated",
        details: { shipmentDetails, destinationCountry, containerNumber }
      });
    } else if (role === "admin" && req.body.updateType === "delivered") {
      batch.status = "delivered";
      batch.updates.push({
        role,
        actorName,
        action: "Delivery status updated",
        details: { deliveredAt: new Date().toISOString() }
      });
    } else {
      return res.status(400).json({ message: "This role cannot perform the requested update" });
    }

    const nextOwner = roleOwners[role === "admin" ? req.body.updateType || "admin" : role] || roleOwners.admin;
    const ownerTx = await contract.updateOwner(batchId, nextOwner);
    await ownerTx.wait();

    const onChainRecord = await contract.verifyBatch(batchId);
    batch.contractOwnerAddress = onChainRecord.currentOwner;
    await batch.save();

    return res.json(batch);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Unable to update batch" });
  }
}

async function verifyBatch(req, res) {
  try {
    const batch = await Batch.findOne({ batchId: req.params.id });

    if (!batch) {
      return res.status(404).json({ message: "Batch not found" });
    }

    const contract = getContract();
    const onChainRecord = await contract.verifyBatch(batch.batchId);
    const authenticity = calculateVerification(batch.toObject(), onChainRecord);
    batch.verificationSnapshots += 1;
    batch.lastVerifiedAuthentic = authenticity.isAuthentic;
    await batch.save();

    return res.json({
      batchId: batch.batchId,
      origin: batch.origin,
      productType: batch.productType,
      harvestDate: batch.harvestDate,
      status: deriveBatchStatus(batch.toObject()),
      blockchainTxHash: batch.blockchainTxHash,
      history: batch.updates,
      exporter: batch.exporter,
      processor: batch.processor,
      authenticity
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Unable to verify batch" });
  }
}

async function downloadCertificate(req, res) {
  try {
    const batch = await Batch.findOne({ batchId: req.params.id }).lean();

    if (!batch) {
      return res.status(404).json({ message: "Batch not found" });
    }

    const contract = getContract();
    const onChainRecord = await contract.verifyBatch(batch.batchId);
    const authenticity = calculateVerification(batch, onChainRecord);

    return buildCertificatePdf(res, {
      ...batch,
      status: deriveBatchStatus(batch),
      history: batch.updates,
      authenticity
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Unable to generate certificate" });
  }
}

module.exports = {
  createBatch,
  listBatches,
  getBatchById,
  updateBatch,
  verifyBatch,
  downloadCertificate
};
