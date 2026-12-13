const QRCode = require("qrcode");

async function generateBatchQrCode(batchId) {
  return QRCode.toDataURL(batchId, {
    width: 280,
    margin: 2
  });
}

module.exports = { generateBatchQrCode };

