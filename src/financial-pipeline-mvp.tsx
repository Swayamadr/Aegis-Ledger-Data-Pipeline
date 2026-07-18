import React, { useState } from 'react';
import { ShieldCheck, BrainCircuit, HelpCircle, FileSpreadsheet, Fingerprint, History, RefreshCw, CheckCircle2, AlertTriangle, Play, FileCheck, Layers } from 'lucide-react';

// --- STABLE DESIGN SCHEMAS (INTERNAL AUDIT STORAGE) ---
interface AuditLogEntry {
  id: string;
  fileName: string;
  fileHash: string; // SHA-256 simulation
  extractedTotal: number; // Stored/Calculated via "Zero-Float" integer cents
  lineItemsSum: number;
  modelSignature: string; // Tracks model versioning metadata
  status: 'Pass' | 'Failed_Zero_Float_Rule';
  processedAt: string;
}

// Pre-seeded local cache data simulating a persistent audit trail
const INITIAL_AUDIT_TRAIL: AuditLogEntry[] = [
  { id: 'tx-801', fileName: 'Q1_Cloud_Invoice.pdf', fileHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', extractedTotal: 150050, lineItemsSum: 150050, modelSignature: 'gpt-4o-mini', status: 'Pass', processedAt: 'Jul 18, 14:10' },
  { id: 'tx-802', fileName: 'Vendor_Receipt_04.pdf', fileHash: '8f43c08b85b46e8c71d6f2824687d7b320349b934ca495991b7852b855abcdef', extractedTotal: 42000, lineItemsSum: 41999, modelSignature: 'gpt-4o-mini', status: 'Failed_Zero_Float_Rule', processedAt: 'Jul 18, 15:45' }
];

export default function FinancialPipelineMVP() {
  // Application Internal State Engines
  const [auditTrail, setAuditTrail] = useState<AuditLogEntry[]>(INITIAL_AUDIT_TRAIL);
  const [activeModel, setActiveModel] = useState<string>('gpt-4o-mini');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [pipelineAlert, setPipelineAlert] = useState<{ type: 'success' | 'warning' | 'error'; message: string } | null>(null);

  // --- ENGINE WORKFLOW LIFECYCLES ---

  // Pipeline execution matching user's specific architectural choices
  const triggerPipelineExecution = (fileName: string, simulatedContent: string, extTotalCents: number, lineItemsCents: number) => {
    if (isProcessing) return;
    setIsProcessing(true);
    setPipelineAlert(null);

    // 1. Idempotency Check: Perform a quick deterministic look-up using string hashing simulation
    // Simulating SHA-256 hashing of file contents
    const calculatedHash = btoa(simulatedContent).toLowerCase().substring(0, 32) + '...sha256';
    
    const isDuplicate = auditTrail.some(entry => entry.fileHash === calculatedHash);
    if (isDuplicate) {
      setTimeout(() => {
        setPipelineAlert({
          type: 'warning',
          message: `Idempotency Layer Hit: Document hash match discovered. Skipped ingestion to protect ledger integrity.`
        });
        setIsProcessing(false);
      }, 1000);
      return;
    }

    // 2. Process / Enforce "Zero-Float" Arithmetic Rule
    // Using exact structural integer boundaries instead of floating double calculations
    const passesZeroFloat = extTotalCents === lineItemsCents;

    const newAuditRecord: AuditLogEntry = {
      id: `tx-${Date.now()}`,
      fileName,
      fileHash: calculatedHash,
      extractedTotal: extTotalCents,
      lineItemsSum: lineItemsCents,
      modelSignature: activeModel,
      status: passesZeroFloat ? 'Pass' : 'Failed_Zero_Float_Rule',
      processedAt: 'Just Now'
    };

    setTimeout(() => {
      setAuditTrail(prev => [newAuditRecord, ...prev]);
      if (passesZeroFloat) {
        setPipelineAlert({
          type: 'success',
          message: `Pipeline Execution Complete: Clean ledger ingestion verified using ${activeModel}.`
        });
      } else {
        setPipelineAlert({
          type: 'error',
          message: `Zero-Float Rule Violation: Discovered discrepancy between file declaration total and line total sum.`
        });
      }
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto bg-[#F4F5F6] text-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 font-sans antialiased">
      
      {/* HEADER CONTROLS NAVIGATION */}
      <div className="px-8 py-5 bg-white border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
            <Layers className="text-slate-900 w-6 h-6 stroke-[1.5]" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Aegis Ledger & Data Pipeline
          </h2>
        </div>
        
        {/* Bitemporal Dynamic Model Selector */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Model Engine:</span>
          <select 
            value={activeModel} 
            onChange={(e) => setActiveModel(e.target.value)}
            className="appearance-none bg-[#F8FAFC] text-sm font-semibold text-slate-700 rounded-xl border border-slate-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="gpt-4o-mini">gpt-4o-mini (Stable Legacy)</option>
            <option value="o1-preview-v2">o1-preview-v2 (Next-Gen Production)</option>
          </select>
        </div>
      </div>

      {/* DASHBOARD GRID MATRIX */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 bg-[#0E131F]">
        
        {/* LEFT COLUMN: ARCHITECTURAL PIPELINE TRIGGER LABS (4 COLS) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
            <h3 className="text-md font-bold text-slate-900 flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-slate-800" />
              Ingestion Simulation Engine
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Select a real-world document transaction package context to fire into your analytical data parsing layers below.
            </p>

            <div className="space-y-3 pt-2">
              {/* Button A: Clean data layout packet */}
              <button
                onClick={() => triggerPipelineExecution('Standard_Vendor_Invoice.pdf', 'raw_binary_invoice_payload_123', 85000, 85000)}
                disabled={isProcessing}
                className="w-full bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs p-3.5 rounded-xl flex items-center justify-between transition-all"
              >
                <span>Process Clean Document ($850.00)</span>
                <Play className="w-3.5 h-3.5 text-slate-400 fill-current" />
              </button>

              {/* Button B: Flawed data packet (Zero-Float Trigger) */}
              <button
                onClick={() => triggerPipelineExecution('Malformed_Total_Invoice.pdf', 'raw_binary_invoice_payload_456', 99000, 98999)}
                disabled={isProcessing}
                className="w-full bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs p-3.5 rounded-xl flex items-center justify-between transition-all"
              >
                <span className="text-left">Process Mismatched Invoice (Float Error)</span>
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              </button>

              {/* Button C: Idempotency Verification Trigger */}
              <button
                onClick={() => triggerPipelineExecution('Q1_Cloud_Invoice.pdf', 'raw_binary_invoice_payload_123', 150050, 150050)}
                disabled={isProcessing}
                className="w-full bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs p-3.5 rounded-xl flex items-center justify-between transition-all"
              >
                <span>Trigger Duplicate File Re-run</span>
                <Fingerprint className="w-3.5 h-3.5 text-blue-500" />
              </button>
            </div>
          </div>

          {/* Engine Feedback Alert Banners */}
          {pipelineAlert && (
            <div className={`p-4 rounded-xl border text-xs font-semibold flex items-start gap-2.5 shadow-sm ${
              pipelineAlert.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' :
              pipelineAlert.type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-800' :
              'bg-red-50 border-red-200 text-red-800'
            }`}>
              <HelpCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{pipelineAlert.message}</span>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: RECONCILIATION LEDGER & AUDIT TRAIL DATA GRID (8 COLS) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-md font-bold text-slate-900 flex items-center gap-2">
                  <History className="w-5 h-5 text-slate-700" />
                  Bitemporal Pipeline Ingestion Log
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Immutable audit verification tracing model records metadata logs.</p>
              </div>
              {isProcessing && (
                <span className="flex items-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Execution Active
                </span>
              )}
            </div>

            {/* Ingestion Audit Data Grid Layer */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-xs font-bold uppercase text-slate-400 tracking-wider">
                    <th className="pb-3 font-semibold">Document Node / Hash</th>
                    <th className="pb-3 font-semibold">Model Version</th>
                    <th className="pb-3 text-right font-semibold">Extraction Metrics</th>
                    <th className="pb-3 text-center font-semibold">Audit Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {auditTrail.map((entry) => (
                    <tr key={entry.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="py-4 font-semibold text-slate-900 max-w-[240px]">
                        <div className="truncate flex items-center gap-1.5">
                          <FileCheck className="w-4 h-4 text-slate-500 shrink-0" />
                          {entry.fileName}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono font-medium tracking-tight truncate max-w-[200px] mt-1">
                          HASH: {entry.fileHash}
                        </div>
                      </td>
                      <td className="py-4">
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-mono font-bold">
                          {entry.modelSignature}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <div className="font-mono font-bold text-slate-900 text-xs">
                          Extracted: ${(entry.extractedTotal / 100).toFixed(2)}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                          Line Sum: ${(entry.lineItemsSum / 100).toFixed(2)}
                        </div>
                      </td>
                      <td className="py-4 text-center">
                        {entry.status === 'Pass' ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                            Verified Clean
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-full border border-red-100">
                            Zero-Float Alert
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pipeline Integrity Footer */}
            <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-400 font-medium flex items-center justify-between">
              <span>Bitemporal Query Capability Active (Filterable by Ingestion Version & Valid Record State)</span>
              <span>Ledger Verified</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}