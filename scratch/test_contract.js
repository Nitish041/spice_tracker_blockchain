const { ethers } = require("ethers");
const contractAddressConfig = require("./backend/src/config/contract-address.json");
const contractArtifact = require("./backend/src/contracts/SupplyChainTracker.json");

async function test() {
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
  const contract = new ethers.Contract(
    contractAddressConfig.contractAddress,
    contractArtifact.abi,
    provider
  );

  console.log("Contract Address:", contractAddressConfig.contractAddress);
  const batchId = "BATCH-1745775432924-4B3B8A"; // from screenshot
  console.log("Testing verifyBatch with ID:", batchId);

  try {
    const result = await contract.verifyBatch(batchId);
    console.log("Result:", result);
  } catch (err) {
    console.error("Error:", err.message);
    if (err.data) console.error("Data:", err.data);
    if (err.value) console.error("Value:", err.value);
  }
}

test();
