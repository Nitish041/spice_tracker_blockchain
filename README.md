# TraceChain — Coffee & Spice Export Supply Chain Tracking

> A full-stack traceability application that records coffee and spice export batches across farmers, processors, exporters, and administrators, with an immutable source hash anchored on a local Ethereum network.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Solidity](https://img.shields.io/badge/Solidity-0.8.24-363636?logo=solidity&logoColor=white)](https://soliditylang.org/)
[![Hardhat](https://img.shields.io/badge/Hardhat-local%20network-FFF100?logo=ethereum&logoColor=111111)](https://hardhat.org/)
[![ethers.js](https://img.shields.io/badge/ethers.js-v6-2535A0)](https://docs.ethers.org/v6/)

**Author:** [Nitish Naik](https://github.com/Nitish041) · **GitHub:** [Nitish041](https://github.com/Nitish041)

This is an academic/demo-oriented blockchain application. It demonstrates Solidity, Ethereum transaction handling, REST APIs, MongoDB modeling, JWT sessions, role-based workflows, QR lookup, and PDF certificate generation. It currently runs against a local Hardhat node; it is not a production deployment or a decentralized public network.

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [System Architecture](#system-architecture)
- [Supply Chain Workflow](#supply-chain-workflow)
- [User Roles and Permissions](#user-roles-and-permissions)
- [Technology Stack](#technology-stack)
- [Project Directory Structure](#project-directory-structure)
- [Installation and Setup](#installation-and-setup)
- [Environment Configuration](#environment-configuration)
- [Demo Credentials](#demo-credentials)
- [Blockchain Implementation](#blockchain-implementation)
- [QR Code Verification](#qr-code-verification)
- [PDF Export Certificate](#pdf-export-certificate)
- [API Documentation](#api-documentation)
- [Search and Filtering](#search-and-filtering)
- [Database Design](#database-design)
- [Security Considerations](#security-considerations)
- [Screenshots and Demonstration](#screenshots-and-demonstration)
- [Future Enhancements](#future-enhancements)
- [Testing](#testing)
- [Contribution Guidelines](#contribution-guidelines)
- [License](#license)
- [Author](#author)

## Project Overview

Coffee and spice exports pass through several organizations before reaching a destination market. In a traditional workflow, origin information, processing records, shipment details, and verification documents may be distributed across spreadsheets, paper records, and disconnected systems. That makes it difficult to answer basic questions consistently:

- Where was a batch produced?
- Which processor handled it and what quality information was recorded?
- Which shipment contains the batch?
- Has the record been changed after the fact?

TraceChain keeps operational batch data in MongoDB and anchors a SHA-256 digest of the initial farmer-provided batch data on a Solidity smart contract. During verification, the API reads the on-chain record, recalculates the digest from the stored MongoDB fields, and compares the two values. This provides a clear separation between searchable off-chain data and tamper-evident on-chain proof.

The blockchain in this repository is a local Hardhat Ethereum network. It demonstrates the integration pattern and transaction flow; it does not provide public-network decentralization, production consensus, or real-world regulatory certification.

## Key Features

- Blockchain-backed registration of new coffee and spice batches.
- SHA-256 hashing of the initial source payload and on-chain storage of that hash.
- Separate farmer, processor, exporter, administrator, and consumer experiences.
- Processor updates for quality grade and processing details.
- Exporter updates for shipment, destination country, and container number.
- Administrator updates for processor/exporter actions and delivery status.
- QR code generation containing the batch ID only.
- Browser QR scanning with html5-qrcode.
- Batch lookup, supply-chain timeline, and blockchain authenticity comparison.
- Dashboard analytics for total, processed, exported, and verified batches.
- Server-side batch search and filtering by ID, product type, and status.
- JWT authentication with role-based authorization middleware.
- PDF verification certificates generated with PDFKit.
- Optional MetaMask connection for a client-side on-chain verification preview.

## System Architecture

~~~mermaid
flowchart TD
    UI[React + Vite frontend] --> API[Express REST API]
    API --> AUTH[JWT authentication<br/>and role authorization]
    API --> DB[(MongoDB or<br/>MongoDB Memory Server)]
    API --> ETH[ethers.js provider +<br/>backend signer]
    ETH --> CONTRACT[SupplyChainTracker.sol]
    CONTRACT --> HH[Local Hardhat<br/>Ethereum network]
    UI -. optional MetaMask preview .-> CONTRACT
~~~

### Data and proof flow

1. A farmer or administrator submits product type, origin, harvest date, quantity, and farmer name.
2. The backend generates a batch ID and builds the initial payload in **backend/src/utils/hashBatch.js**.
3. The payload is serialized with JSON.stringify and hashed with SHA-256.
4. The backend calls createBatch(batchId, initialHash) through ethers.js and waits for the transaction receipt.
5. The backend calls updateOwner with the configured demo role address, generates a QR data URL, and stores the operational batch record in MongoDB.
6. Verification reads the MongoDB batch and calls verifyBatch(batchId) on the contract.
7. The backend recalculates the hash from the original source fields and reports whether the recalculated value matches the on-chain hash.

The contract stores the initial hash, current owner address, existence flag, and creation timestamp. Processor, exporter, and delivery details remain off-chain in MongoDB; they are represented in the application timeline and are not individually written to the contract.

## Supply Chain Workflow

~~~mermaid
flowchart LR
    F[Farmer] --> C[Create batch]
    C --> H[Build SHA-256 source hash]
    H --> R[Register hash on Hardhat contract]
    R --> P[Processor]
    P --> Q[Record quality grade and processing details]
    Q --> E[Exporter]
    E --> S[Record shipment details]
    S --> A[Administrator]
    A --> D[Mark delivered]
    C -. generate QR with batch ID .-> QR[QR code]
    QR -. scan and lookup .-> V[Verification page]
    R -. compare on-chain hash .-> V
~~~

## User Roles and Permissions

Authorization is enforced by backend middleware and controller logic. The administrator can select a processor update, exporter update, or delivery update. A consumer account can browse and verify records but cannot create or update batches.

| Role | Permissions |
| --- | --- |
| Farmer | Create coffee and spice batches; browse, track, scan, and verify batches |
| Processor | Update quality grade and processing details; browse, track, scan, and verify batches |
| Exporter | Add shipment details, destination country, and container number; browse, track, scan, and verify batches |
| Admin | Create batches; perform processor/exporter updates; mark batches delivered; access the full application |
| Consumer | Browse and verify batches through the consumer view; no batch mutation permissions |

## Technology Stack

| Area | Technologies |
| --- | --- |
| Frontend | React 18, React Router, Vite, Tailwind CSS, Axios, html5-qrcode, Lucide React, React Hot Toast |
| Backend | Node.js 18+, Express.js, CORS, Nodemon |
| Database | MongoDB with Mongoose; mongodb-memory-server for local demos |
| Blockchain | Solidity 0.8.24, Ethereum-compatible local Hardhat network, Hardhat Toolbox |
| Blockchain integration | ethers.js v6, JSON-RPC provider, backend signer, optional MetaMask browser provider |
| Authentication | JWT with eight-hour tokens, login/register routes, role middleware |
| Utilities | QRCode, PDFKit, SHA-256 via Node.js crypto |

## Project Directory Structure

~~~text
.
├── contracts/
│   └── SupplyChainTracker.sol       # Solidity contract
├── scripts/
│   ├── deploy.js                    # Deploys contract and copies ABI/address
│   └── sample-payloads.json         # Sample login and batch payloads
├── backend/
│   ├── src/
│   │   ├── config/                  # Environment, MongoDB, blockchain config
│   │   ├── controllers/             # Auth, batch, and dashboard handlers
│   │   ├── data/                    # Local role-to-address mapping
│   │   ├── middleware/              # JWT/RBAC and error handling
│   │   ├── models/                  # User and Batch Mongoose schemas
│   │   ├── routes/                  # Express route definitions
│   │   ├── scripts/                 # Demo seed scripts
│   │   └── utils/                   # Hashing, QR, PDF, validation, bootstrap
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/                     # Axios client and auth token interceptor
│   │   ├── components/              # Layout, navigation, tables, timelines
│   │   ├── config/                  # Deployed contract address
│   │   ├── context/                 # Auth and wallet state
│   │   ├── contracts/               # Frontend contract ABI
│   │   └── pages/                   # Login, dashboards, tracking, scanning, verification
│   ├── vite.config.js               # Dev server and /api proxy
│   └── package.json
├── artifacts/                      # Hardhat build artifacts
├── hardhat.config.js
└── package.json                    # Root orchestration scripts
~~~

## Installation and Setup

### Prerequisites

- Node.js 18 or newer.
- npm.
- MongoDB Community Server, if using persistent MongoDB. It is optional when using the in-memory mode.
- A modern browser. Camera access is required for QR scanning.
- MetaMask is optional; it is used only for the frontend wallet connection and verification preview.

### Clone and install dependencies

~~~bash
git clone <repository-url>
cd blockchainpro

npm install
npm --prefix backend install
npm --prefix frontend install
~~~

### Configure the backend

Create a local environment file from the supplied template:

~~~bash
cd backend
copy .env.example .env        # Windows PowerShell/cmd
# cp .env.example .env        # macOS/Linux
cd ..
~~~

For a self-contained demo, set USE_IN_MEMORY_DB=true. For persistent MongoDB, set it to false and ensure MongoDB is running at the configured URI.

### Start the local blockchain

Use separate terminals from the project root:

~~~bash
npm run node
~~~

This starts the Hardhat JSON-RPC node at http://127.0.0.1:8545. The accounts and private keys printed by Hardhat are deterministic development accounts and must never be used with real funds or a public network.

### Compile and deploy the contract

In another project-root terminal:

~~~bash
npm run compile
npm run deploy
~~~

The deployment script writes the deployed contract address and ABI to:

- **backend/src/config/contract-address.json**
- **backend/src/contracts/SupplyChainTracker.json**
- **frontend/src/config/contract-address.json**
- **frontend/src/contracts/SupplyChainTracker.json**

If the Hardhat node is restarted, deploy again because the local chain state and contract address may be reset.

### Start the backend

~~~bash
npm run backend
~~~

The API listens on http://localhost:5000 by default. The server bootstraps demo users and sample batches when the database is empty.

### Start the frontend

~~~bash
npm run frontend
~~~

Open http://localhost:5173. Vite proxies /api requests to http://localhost:5000.

### Seed demo data manually

~~~bash
npm run seed
~~~

This invokes **backend/src/scripts/seedDemoData.js**. It is most useful with persistent MongoDB. In in-memory mode, the backend already creates default users and batches on startup, and a separate seed process uses its own temporary database instance.

## Environment Configuration

The variables below are defined in **backend/.env.example**:

| Variable | Purpose | Local guidance |
| --- | --- | --- |
| PORT | Express API port | Defaults to 5000 |
| MONGODB_URI | Persistent MongoDB connection string | Used when USE_IN_MEMORY_DB=false |
| RPC_URL | Ethereum JSON-RPC endpoint | Defaults to http://127.0.0.1:8545 |
| PRIVATE_KEY | Backend signer key for local contract transactions | Use only a disposable Hardhat development account; never commit or reuse it elsewhere |
| USE_IN_MEMORY_DB | Selects MongoDB Memory Server when true | Recommended for a self-contained local demo |
| JWT_SECRET | Secret used to sign JWT tokens | Replace with a strong secret outside local demos; never commit it |

Do not copy real credentials, private keys, or production secrets into documentation. The key shown in the template is the standard Hardhat development key and is safe only for the local deterministic chain it belongs to.

## Demo Credentials

The backend bootstraps these demo accounts with the password password123:

| Role | Email | Password |
| --- | --- | --- |
| Farmer | farmer@test.com | password123 |
| Processor | processor@test.com | password123 |
| Exporter | exporter@test.com | password123 |
| Admin | admin@test.com | password123 |
| Consumer | consumer@test.com | password123 |

These credentials are for local demonstrations only. The current implementation stores demo passwords in plain text; do not deploy this authentication model to production.

## Blockchain Implementation

### Smart contract

**contracts/SupplyChainTracker.sol** defines the SupplyChainTracker contract:

- createBatch(batchId, dataHash) creates a unique record and stores the hash, caller address, existence flag, and block timestamp.
- updateOwner(batchId, newOwner) updates the current owner address and emits OwnerUpdated.
- verifyBatch(batchId) returns the stored hash, owner, existence flag, and creation timestamp.
- BatchCreated and OwnerUpdated events expose the core on-chain changes.

The contract does not store origin, quantity, processing data, shipment data, QR images, usernames, or certificates. Those remain in MongoDB or are generated by the backend.

### Hash and verification model

The initial hash covers these fields in a fixed object shape:

~~~text
batchId, farmerName, harvestDate, origin, productType, quantity
~~~

The backend computes a SHA-256 digest from the JSON representation. Later processor, exporter, and delivery updates do not change that initial hash. Verification compares the recalculated source hash with the contract dataHash and also returns warning messages for conditions such as a non-positive quantity, a future harvest date, or shipment data without a processor grade.

### Transaction model

The backend creates an ethers.js JSON-RPC provider and a signer from PRIVATE_KEY. Batch creation waits for both the batch registration transaction and the owner update transaction. The application's JWT/RBAC layer decides who may request these operations. The Solidity contract itself currently does not restrict updateOwner to a particular caller, which is a known security limitation.

## QR Code Verification

When a batch is created, the backend uses the qrcode package to create a QR data URL whose encoded content is the batch ID, not the complete batch record or a secret token.

The frontend's /scan page uses html5-qrcode to read the code with a device camera. The decoded batch ID is sent to GET /api/batch/:id, after which the user can open the tracking or verification view. The verification view calls GET /api/verify/:id, which compares MongoDB's source fields with the hash read from the local blockchain.

## PDF Export Certificate

GET /api/batch/:id/certificate generates a PDF with PDFKit after reading the batch and checking its blockchain record. The certificate includes:

- Batch ID, product type, origin, harvest date, and current status.
- Generation timestamp.
- Blockchain verification status.
- Transaction hash, stored hash, and recalculated hash.
- Supply-chain history with actor, role, action, timestamp, and details.
- Data-consistency warnings when applicable.

The certificate is generated dynamically; it is not stored on-chain.

## API Documentation

All routes under /api require Authorization: Bearer <jwt> except /api/health, /api/auth/login, and /api/auth/register.

| Method | Endpoint | Purpose | Auth / role | Parameters or body |
| --- | --- | --- | --- | --- |
| GET | /api/health | Health check | None | None |
| POST | /api/auth/login | Issue an eight-hour JWT | Public | { email, password, role } |
| POST | /api/auth/register | Create a user and issue a JWT | Public | { name, email, password, role } |
| GET | /api/auth/me | Return the authenticated user | JWT | None |
| GET | /api/dashboard/analytics | Return total, processed, exported, and verified counts | JWT | None |
| GET | /api/batches | List batches, newest first | JWT | Optional query filters below |
| POST | /api/batch/create | Hash, register, and persist a new batch | JWT: farmer/admin | productType, origin, harvestDate, quantity, optional farmerName |
| GET | /api/batch/:id | Return one batch and derived status | JWT | id is the batch ID |
| PUT | /api/batch/update | Add processing, shipment, or delivery data and update on-chain owner | JWT: processor/exporter/admin | batchId plus role-specific fields; admin also sends updateType |
| GET | /api/verify/:id | Recalculate and compare the batch hash | JWT | id is the batch ID |
| GET | /api/batch/:id/certificate | Stream a generated PDF certificate | JWT | id is the batch ID |

### Example requests

Login:

~~~bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"farmer@test.com","password":"password123","role":"farmer"}'
~~~

Create a batch using the returned token:

~~~bash
curl -X POST http://localhost:5000/api/batch/create \
  -H "Authorization: Bearer <jwt>" \
  -H "Content-Type: application/json" \
  -d '{"productType":"coffee","origin":"Coorg, Karnataka, India","harvestDate":"2026-03-18","quantity":480,"farmerName":"Anita Joseph"}'
~~~

## Search and Filtering

GET /api/batches supports these query parameters:

| Parameter | Behavior | Example |
| --- | --- | --- |
| batchId | Case-insensitive regular-expression match against the batch ID | /api/batches?batchId=COFFEE-001 |
| productType | Exact product filter: coffee or spice | /api/batches?productType=spice |
| status | Exact status filter: created, processed, shipped, or delivered | /api/batches?status=shipped |

Filters can be combined:

~~~text
GET /api/batches?batchId=BATCH-DEMO&productType=coffee&status=processed
~~~

## Database Design

MongoDB stores two Mongoose collections:

### users

The User model contains name, unique email, plain-text password, and a role enum of farmer, processor, exporter, admin, or consumer. Mongoose timestamps add createdAt and updatedAt.

### batches

The Batch model contains:

- Identity and source fields: batchId, productType, origin, harvestDate, quantity, farmerName.
- Workflow state: status (created, processed, shipped, or delivered).
- Processor data: qualityGrade, processingDetails.
- Exporter data: shipmentDetails, destinationCountry, containerNumber.
- Proof metadata: initialHash, blockchainTxHash, contractOwnerAddress.
- Verification data: verificationSnapshots, lastVerifiedAuthentic.
- Presentation data: qrCodeDataUrl.
- Timeline: an embedded updates array containing role, actor name, action, details, and timestamp.
- Mongoose createdAt and updatedAt timestamps.

MongoDB is the queryable operational store. The local blockchain stores only the contract record described in Blockchain Implementation.

## Security Considerations

Implemented controls include JWT authentication, eight-hour token expiry, authenticated-session lookup, backend role checks, Mongoose required/enum constraints, and manual required-field checks for processor and exporter updates. The frontend also protects routes with role guards, but backend authorization is the security boundary.

Current limitations must be addressed before any production use:

- Passwords are currently stored and compared in plain text. Replace this with a modern password hash such as Argon2id or bcrypt.
- Demo JWT secrets and Hardhat private keys are local-development values only and must never be reused in production.
- The Solidity updateOwner function has no caller authorization; contract-level access control should be added.
- The local Hardhat node and deterministic accounts do not provide production security or public-network finality.
- No rate limiting, account lockout, password reset flow, audit-log hardening, CSRF strategy, schema validation library, or production secret manager is configured.
- CORS is enabled broadly with cors() defaults.
- PDF and QR outputs are generated by the API and are not content-addressed or stored in an immutable document store.
- MongoDB Memory Server is ephemeral; restarting the backend loses data created during that process.
- A real deployment would need HTTPS, secure cookies or carefully managed token storage, monitoring, backups, key rotation, contract audits, and comprehensive automated tests.

## Screenshots and Demonstration

Screenshots are not currently committed to this repository. Suggested captures for a project demonstration are:

| Suggested file | Screen |
| --- | --- |
| docs/screenshots/login.png | Login page with role selector |
| docs/screenshots/farmer-dashboard.png | Farmer dashboard and batch creation modal |
| docs/screenshots/batch-creation.png | Batch registration result with generated ID/QR |
| docs/screenshots/processor-dashboard.png | Processor quality update workflow |
| docs/screenshots/exporter-dashboard.png | Exporter shipment update workflow |
| docs/screenshots/qr-scanner.png | Camera-based QR scanning screen |
| docs/screenshots/blockchain-verification.png | Authenticity and on-chain proof view |
| docs/screenshots/pdf-certificate.png | Generated PDF certificate |

## Future Enhancements

The following are proposed improvements, not implemented functionality:

- Deploy to an Ethereum testnet or permissioned production-compatible network.
- Add secure password hashing, refresh tokens, email verification, and account recovery.
- Add automated Solidity, API, and end-to-end tests.
- Use a managed cloud MongoDB deployment with backups and observability.
- Store certificates, source documents, and media through IPFS or another content-addressed store.
- Add richer analytics, export reporting, and anomaly detection.
- Add contract-level access control and event indexing.
- Add CI/CD, automated deployment, dependency scanning, and environment-specific configuration.
- Add stronger audit logging and immutable event history for every workflow transition.

## Testing

There is currently no automated test directory and no test script in the root, backend, or frontend package.json files. Do not interpret the following commands as a completed test suite:

~~~bash
# Solidity compilation check
npm run compile

# Frontend production build check
cd frontend
npm run build
~~~

The Hardhat Toolbox is installed and can support future contract tests. API integration, authentication, role authorization, database, and browser end-to-end tests should be added before production use.

## Contribution Guidelines

1. Fork the repository and create a focused branch from the default branch.
2. Keep frontend, backend, and contract changes separately reviewable where possible.
3. Update the README and sample payloads when public behavior or setup changes.
4. Never commit .env files, private keys, JWT secrets, generated credentials, or production data.
5. Add or update automated tests for new behavior before opening a pull request.
6. Run the relevant build, compile, and local integration checks.
7. Open a pull request describing the change, validation performed, and any migration or configuration impact.

## License

No LICENSE file is currently present in the repository. The project does not declare an open-source license at this time. Add an explicit license file before distributing or accepting contributions under defined reuse terms.

## Author

**Nitish Naik**

- GitHub: [github.com/Nitish041](https://github.com/Nitish041)

