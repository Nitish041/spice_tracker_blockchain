const fs = require("fs");
const path = require("path");
const hre = require("hardhat");

async function main() {
  const trackerFactory = await hre.ethers.getContractFactory("SupplyChainTracker");
  const tracker = await trackerFactory.deploy();
  await tracker.waitForDeployment();

  const address = await tracker.getAddress();
  const artifact = await hre.artifacts.readArtifact("SupplyChainTracker");

  const addressPayload = {
    contractAddress: address,
    network: "localhost",
    updatedAt: new Date().toISOString()
  };

  const outputTargets = [
    path.join(__dirname, "..", "backend", "src", "config", "contract-address.json"),
    path.join(__dirname, "..", "frontend", "src", "config", "contract-address.json")
  ];

  const abiTargets = [
    path.join(__dirname, "..", "backend", "src", "contracts", "SupplyChainTracker.json"),
    path.join(__dirname, "..", "frontend", "src", "contracts", "SupplyChainTracker.json")
  ];

  outputTargets.forEach((target) => {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, JSON.stringify(addressPayload, null, 2));
  });

  abiTargets.forEach((target) => {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, JSON.stringify({ abi: artifact.abi }, null, 2));
  });

  console.log(`SupplyChainTracker deployed to: ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

