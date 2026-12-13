// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract SupplyChainTracker {
    struct BatchRecord {
        string dataHash;
        address currentOwner;
        bool exists;
        uint256 createdAt;
    }

    mapping(string => BatchRecord) private batches;

    event BatchCreated(string indexed batchId, string dataHash, address indexed owner, uint256 createdAt);
    event OwnerUpdated(string indexed batchId, address indexed newOwner);

    function createBatch(string memory batchId, string memory dataHash) external {
        require(!batches[batchId].exists, "Batch already exists");

        batches[batchId] = BatchRecord({
            dataHash: dataHash,
            currentOwner: msg.sender,
            exists: true,
            createdAt: block.timestamp
        });

        emit BatchCreated(batchId, dataHash, msg.sender, block.timestamp);
    }

    function updateOwner(string memory batchId, address newOwner) external {
        require(batches[batchId].exists, "Batch not found");
        require(newOwner != address(0), "Invalid owner");

        batches[batchId].currentOwner = newOwner;

        emit OwnerUpdated(batchId, newOwner);
    }

    function verifyBatch(
        string memory batchId
    ) external view returns (string memory dataHash, address currentOwner, bool exists, uint256 createdAt) {
        BatchRecord memory batch = batches[batchId];
        return (batch.dataHash, batch.currentOwner, batch.exists, batch.createdAt);
    }
}

