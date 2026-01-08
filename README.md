# 🦅 VULTURE SCAM HUNTER
### Advanced Cryptocurrency Forensic & OSINT System

<p align="center">
  <img src="public/HUNTER.png" alt="Vulture Scam Hunter" width="800"/>
</p>

**Vulture** is an enterprise-grade OSINT intelligence tool designed to trace illicit blockchain activities, map sophisticated scam networks, and generate forensic reports using advanced AI heuristics.

---

## 🚀 System Capabilities

Vulture streamlines the complex process of crypto-forensics by automating the detection of high-risk vectors such as "Rug Pulls", "Phishing Operations", and "Wallet Drainers".

1.  **Resilient Data Aggregation:** Orchestrates data collection across multiple RPC nodes and Explorer APIs for high availability.
2.  **Visual Forensics:** Renders obfuscated money flow into an interactive, force-directed graph for rapid pattern recognition.
3.  **Neural Analysis:** Leverages **Google Gemini 2.5 Flash** with deterministic preprocessing to draft legal-grade forensic assessments.

---

## 🛠 Technical Architecture

The system utilizes a **modular architecture** designed for high-performance client-side execution while supporting scalable backend integration for institutional-grade throughput.

### 1. Data Layer (Resilient Mesh)
*   **Multi-Provider RPC Aggregation:** Implements an automated failover mechanism switching between providers (Ankr, LlamaNodes, PublicNode) to ensure uninterrupted connectivity to the Ethereum Mainnet.
*   **Direct-to-Indexer Integration:** Bypasses standard rate limits via API key management, fetching deep historical ledger data directly from Etherscan.

### 2. Analysis Engine (Heuristic Core)
*   **Behavioral Risk Scoring:** Computes a composite **Risk Score (0-100)** using weighted vectors:
    *   *Velocity:* Rapid dispersion of funds.
    *   *Age:* Freshly seeded wallets interacting with high-value contracts.
    *   *Topology:* Interaction depth with known mixers or CEX hot wallets.
*   **Graph Theory Application:** Constructs a directed graph of transaction flows to identify "Collector" and "Disperser" nodes within a cluster.

### 3. AI Layer (Neural Forensic Engine)
*   **Context-Aware Prompt Engineering:** Raw on-chain data is normalized and enriched with heuristic flags before being fed into the LLM.
*   **Confidence Scoring:** The AI evaluates its own certainty based on the strength of the on-chain evidence (e.g., "High Confidence" if Mixer interaction is detected).
*   **Actionable Intelligence:** Outputs specific remediation steps (e.g., "Revoke Token Approvals", "Contact CEX Compliance").

---

## 🔬 Use Case: Phishing Investigation

**Scenario:** A user reports funds stolen after signing a malicious signature on a fake "Airdrop" site.

1.  **Input:** The analyst enters the reported "Drainer" address into Vulture.
2.  **Visualization:** The Force Graph reveals a "Fan-In" pattern where hundreds of victim wallets are sending funds to the target.
3.  **Trace:** The graph shows the target forwarding aggregated funds to a centralized address (The Master Wallet).
4.  **AI Verdict:** The Neural Engine classifies the wallet as `SCAM (High Confidence)`, identifies the role as `Intermediary Collector`, and flags the final destination as `Binance Deposit Address`.
5.  **Report:** A PDF Case File is generated containing the transaction hashes and the exchange deposit address for law enforcement.

---

## ✨ Key Features

*   **🕵️‍♂️ Deep Wallet Profiling:** Nonce analysis, First/Last seen timestamps, and Asset valuation.
*   **🕸️ Threat Topology Mapping:** Visualizing the relationship between Victims, Intermediaries, and Off-Ramps.
*   **⚡ Real-Time Mempool Monitoring:** Live tracking of suspicious high-value transfers or contract deployments.
*   **📄 Case File Management:** Persistent case tracking with exportable forensic data formats (JSON/PDF).
*   **🛡️ Community Intelligence Grid:** A decentralized reporting mechanism for crowd-sourced threat detection.

---

## 🗺️ Development Roadmap (Beta Phase)

The following modules are in active development to enhance the forensic suite:

### 1. Persistent Intelligence Database
*   **Objective:** Transition from session-based storage to a centralized PostgreSQL architecture for long-term case tracking and historical pattern matching.

### 2. Expanded Labeling Infrastructure
*   **Objective:** Integration of extensive entity databases (CEX, DeFi Protocols, Sanction Lists) to reduce false positives and identify sophisticated laundering services.

### 3. Multi-Chain Interoperability
*   **Objective:** Deployment of parsers for **BSC, Solana, and Tron** networks to cover the highest-volume scam environments.

### 4. Advanced Decoder Suite
*   **Objective:** Implementation of full ABI decoding to interpret complex contract calls (e.g., `permit` signatures, `flashLoan` attacks).

---

## 💻 Installation & Setup

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the application:
    ```bash
    npm start
    ```
4.  **Configuration:**
    *   **AI Engine:** A valid Gemini API Key is required for the Neural Analysis module.
    *   **Data Feed:** For production-level data reliability, input an Etherscan API Key in the *Settings* panel.

---

## 🚧 Beta Access & License Policy

### Beta Access Required
This software is currently distributed under a private **Beta Access program**.

Access to the full functionality of Vulture Scam Hunter requires a valid, one-time-use **Beta License Key** issued directly by the developer.

Without a valid license:
*   Core analysis services remain locked
*   RPC, live monitoring, and AI forensic features are disabled
*   The application will not operate beyond the landing interface

### 💳 Paid Early Access
Beta access is provided on a **paid early-access basis**.

Users must:
1.  Contact the developer directly
2.  Complete the agreed payment
3.  Receive a unique Beta License Key

Each license:
*   Is single-user
*   Is one-time activation only
*   Cannot be transferred, resold, or reused

### 🚫 Unauthorized Use Prohibited
The following actions are **strictly prohibited** without explicit written permission:

*   Commercial use
*   Redistribution (public or private)
*   Forking for production use
*   Offering the software or its derivatives as a service
*   Circumventing or attempting to bypass the license mechanism
*   Reverse engineering license or access controls

Any unauthorized use will result in immediate license revocation and may lead to legal action.

---

## 📜 License (Modified MIT – Restricted Use)

This project is based on the MIT License with **additional restrictions**.

**✅ Permitted:**
*   Viewing the source code
*   Evaluating the software for personal, non-commercial purposes
*   Security research and academic review (non-production)

**❌ Not Permitted Without Permission:**
*   Commercial deployment
*   SaaS / hosted offerings
*   White-labeling
*   Redistribution of modified or unmodified versions

**Important:**
The MIT License applies only to the source code structure.
The compiled application, runtime behavior, branding, name, and forensic logic are **proprietary**.

For commercial licensing or extended usage rights, contact the developer.

### 🛡 License Enforcement (Technical)
License enforcement is implemented at application startup and cannot be bypassed via the frontend.
*   License keys are never stored in source code
*   Only cryptographic hashes are persisted
*   Activation state is permanently recorded
*   Invalid or reused licenses prevent system initialization

Tampering with this mechanism is considered a violation of the license terms.

---

## 👤 Developer & Ownership

**Vulture Scam Hunter**
Developed by **@VulturesV**

All branding, naming, forensic methodologies, and system design are the intellectual property of the developer.

### 📬 Contact

For Beta access, commercial licensing, enterprise deployment, or forensic partnerships, contact the developer directly.
