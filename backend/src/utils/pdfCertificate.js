const PDFDocument = require("pdfkit");

function buildCertificatePdf(res, payload) {
  const doc = new PDFDocument({ margin: 50 });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${payload.batchId}-certificate.pdf"`
  );

  doc.pipe(res);

  doc.fontSize(22).text("Export Supply Chain Verification Certificate", { align: "center" });
  doc.moveDown();
  doc.fontSize(12).text(`Generated At: ${new Date().toLocaleString()}`);
  doc.text(`Batch ID: ${payload.batchId}`);
  doc.text(`Product Type: ${payload.productType}`);
  doc.text(`Origin: ${payload.origin}`);
  doc.text(`Harvest Date: ${new Date(payload.harvestDate).toLocaleDateString()}`);
  doc.text(`Status: ${payload.status}`);
  doc.moveDown();

  doc.fontSize(14).text("Blockchain Verification");
  doc.fontSize(12).text(
    `Verification Status: ${payload.authenticity.isAuthentic ? "Verified" : "Not Verified"}`
  );
  doc.text(`Transaction Hash: ${payload.blockchainTxHash || "Not available"}`);
  doc.text(`Stored Hash: ${payload.authenticity.storedHash || "Not available"}`);
  doc.text(`Recalculated Hash: ${payload.authenticity.recalculatedHash}`);
  doc.moveDown();

  doc.fontSize(14).text("Supply Chain History");
  payload.history.forEach((entry, index) => {
    doc
      .fontSize(12)
      .text(`${index + 1}. ${entry.action} by ${entry.actorName} (${entry.role})`);
    doc.fontSize(10).text(`Recorded: ${new Date(entry.recordedAt).toLocaleString()}`);
    doc.text(`Details: ${JSON.stringify(entry.details)}`);
    doc.moveDown(0.5);
  });

  if (payload.authenticity.warnings?.length) {
    doc.moveDown();
    doc.fontSize(14).text("Warnings");
    payload.authenticity.warnings.forEach((warning) => doc.fontSize(12).text(`- ${warning}`));
  }

  doc.end();
}

module.exports = { buildCertificatePdf };

