# Aegis Ledger & Data Pipeline (Financial Ingestion Engine)

An interactive enterprise-grade structural MVP demonstrating a resilient, audit-safe financial data ingestion pipeline. Built using **React**, **TypeScript**, and **Tailwind CSS**, this portfolio piece showcases critical distributed systems architecture and defensive programming patterns required for handling monetary data streams without relying on external infrastructure setup.

## 🛠️ Core Architectural Pillars (Showcase Features)

### 1. The "Zero-Float" Rule (Exact Monetary Precision)
* **The Problem:** IEEE 754 floating-point math (e.g., `0.1 + 0.2 // outputs 0.30000000000000004`) introduces catastrophic rounding errors when aggregating large ledger transactions. Furthermore, Large Language Models (LLMs) frequently hallucinate or miscalculate invoice totals during parsing.
* **The Architecture:** This engine enforces strict integer boundary arithmetic by scaling all monetary inputs into absolute **cents** immediately upon ingestion. 
* **Rule-Based Validation:** A structural validation layer acts as a gatekeeper. If an LLM extracts an invoice total that fails to perfectly match the absolute sum of its isolated line items down to the single cent, the engine flags a `Failed_Zero_Float_Rule` runtime execution warning and halts ledger mutations.

### 2. Idempotency via Source Hashing (Crash-Resilient Deduplication)
* **The Problem:** In production, batch processing pipelines processing 100+ page runs can crash mid-flight due to timeouts, network partitions, or rate limits. Naively restarting the batch leads to double-billing and dirty state stores.
* **The Architecture:** Implements a deterministic deduplication layer. Every inbound document binary stream is processed through a simulated **SHA-256 content hashing algorithm**. Before any heavy analytical parser or execution worker is spun up, the hash is matched against a write-ahead registry. If a matching hash is discovered, the pipeline instantly drops the document out of the execution loop with zero compute waste, maintaining strict system idempotency.

### 3. Bitemporal / Audit Trail Data Schema (Model Version Tracking)
* **The Problem:** As foundational AI infrastructure evolves (e.g., upgrading an extraction task from `gpt-4o-mini` to a newer model variant), historical records must remain strictly auditable to evaluate regression, lineage, and compliance drifts.
* **The Architecture:** Designed utilizing a bitemporal infrastructure model tracking mindset. The internal data schema explicitly isolates execution state parameters:
  ```typescript
  interface AuditLogEntry {
    id: string;
    fileName: string;
    fileHash: string;        // SHA-256 source signature
    extractedTotal: number;  // Evaluated in Cents
    lineItemsSum: number;    // Evaluated in Cents
    modelSignature: string;  // Explicit tracking of model versions (e.g., gpt-4o-mini)
    status: 'Pass' | 'Failed_Zero_Float_Rule';
    processedAt: string;     // Transaction System Time
  }