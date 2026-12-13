const { ethers } = require("ethers");
const { env } = require("./env");
const contractAddressConfig = require("./contract-address.json");
const contractArtifact = require("../contracts/SupplyChainTracker.json");

let cachedContract;

function getContract() {
  if (cachedContract) {
    return cachedContract;
  }

  if (!contractAddressConfig.contractAddress) {
    throw new Error("Contract address missing. Run the Hardhat deploy script first.");
  }

  if (!env.privateKey) {
    throw new Error("PRIVATE_KEY missing in backend/.env");
  }

  const provider = new ethers.JsonRpcProvider(env.rpcUrl);
  const wallet = new ethers.Wallet(env.privateKey, provider);
  const signer = new ethers.NonceManager(wallet);

  cachedContract = new ethers.Contract(
    contractAddressConfig.contractAddress,
    contractArtifact.abi,
    signer
  );

  return cachedContract;
}

async function verifyContractDeployed() {
  const contract = getContract();
  const provider = contract.runner.provider;
  const code = await provider.getCode(await contract.getAddress());
  if (code === "0x") {
    throw new Error("Contract not found at address. Did you restart the node? Run 'npm run deploy' first.");
  }
}

module.exports = { getContract, verifyContractDeployed };
