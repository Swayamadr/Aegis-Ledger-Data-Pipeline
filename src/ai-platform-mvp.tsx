import React, { useState } from 'react';
import { ShieldCheck, BrainCircuit, Layers3, Activity, UserCog, KeyRound, PlayCircle, LoaderCircle, Trash2, DatabaseZap, Clock3, EyeOff, BarChart3, TrendingUp, CheckCircle2 } from 'lucide-react';

interface Tenant {
  id: string;
  name: string;
  plan: 'Growth' | 'Enterprise';
  apiKeyHint: string;
}

interface WorkflowDocument {
  id: string;
  tenantId: string;
  name: string;
  type: 'Invoice' | 'Contract' | 'Receipt';
  status: 'Completed' | 'Processing' | 'Failed';
  aiConfidence: number;
  processedAt: string;
}

const MOCK_TENANTS: Tenant[] = [
  { id: 'tenant-acme', name: 'Acme Logistics Corp', plan: 'Enterprise', apiKeyHint: 'sk_live_...ac99ACTIVE' },
  { id: 'tenant-global', name: 'Global Tech Industries', plan: 'Growth', apiKeyHint: 'sk_live_...e102ACTIVE' }
];

const MOCK_DOCUMENTS: WorkflowDocument[] = [
  { id: 'doc-1', tenantId: 'tenant-acme', name: 'Q2_Vendor_Invoice.pdf', type: 'Invoice', status: 'Completed', aiConfidence: 98.4, processedAt: 'Jul 18, 14:22' }
];

export default function AIPlatformMVP() {
  const [activeTenant, setActiveTenant] = useState<Tenant>(MOCK_TENANTS[0]);
  const [currentRole, setCurrentRole] = useState<'Admin' | 'Member'>('Admin');
  const [documents, setDocuments] = useState<WorkflowDocument[]>(MOCK_DOCUMENTS);
  const [isProcessing, setIsProcessing] = useState(false);

  const tenantIsolatedDocuments = documents.filter(doc => doc.tenantId === activeTenant.id);

  const handleTriggerAIWorkflow = () => {
    if (isProcessing) return;
    setIsProcessing(true);
    
    const newDocId = `doc-${Date.now()}`;
    const pendingDoc: WorkflowDocument = {
      id: newDocId,
      tenantId: activeTenant.id,
      name: 'Supplier_Agreement_v4.pdf',
      type: 'Contract',
      status: 'Processing',
      aiConfidence: 0,
      processedAt: 'Just Now'
    };

    setDocuments(prev => [pendingDoc, ...prev]);

    setTimeout(() => {
      setDocuments(prev => 
        prev.map(doc => 
          doc.id === newDocId 
            ? { ...doc, status: 'Completed', aiConfidence: 94.2 }
            : doc
        )
      );
      setIsProcessing(false);
    }, 2000);
  };

  const handleDeleteDocument = (id: string) => {
    if (currentRole !== 'Admin') return;
    setDocuments(prev => prev.filter(doc => doc.id !== id));
  };

  return (
    <div className="w-full max-w-7xl mx-auto bg-[#F4F5F6] text-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 font-sans antialiased">
      <div className="px-8 py-5 bg-white border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
            <BrainCircuit className="text-slate-900 w-6 h-6 stroke-[1.5]" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">NexusAI Business Hub</h2>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Layers3 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <select 
              value={activeTenant.id} 
              onChange={(e) => setActiveTenant(MOCK_TENANTS.find(t => t.id === e.target.value)!)}
              className="appearance-none bg-[#F8FAFC] text-sm font-medium text-slate-700 rounded-xl border border-slate-200 pl-10 pr-10 py-2.5 focus:outline-none"
            >
              {MOCK_TENANTS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>

          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/60">
            <button onClick={() => setCurrentRole('Admin')} className={`text-xs px-4 py-2 rounded-lg font-semibold ${currentRole === 'Admin' ? 'bg-blue-600 text-white' : 'text-slate-600'}`}>Admin</button>
            <button onClick={() => setCurrentRole('Member')} className={`text-xs px-4 py-2 rounded-lg font-semibold ${currentRole === 'Member' ? 'bg-blue-600 text-white' : 'text-slate-600'}`}>Member</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 bg-[#0E131F]">
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-6 space-y-4">
            <h3 className="text-md font-bold text-slate-900 flex items-center gap-2"><ShieldCheck className="w-5 h-5" />Isolated Context Integrity</h3>
            <div className="text-sm font-medium text-slate-800">PostgreSQL_{activeTenant.id.replace('-', '_')}</div>
          </div>
          <div className="bg-white rounded-2xl p-6">
            <h3 className="text-md font-bold text-slate-900 flex items-center gap-2"><KeyRound className="w-5 h-5" />API Gateway</h3>
            {currentRole === 'Admin' ? <div className="p-3 bg-slate-50 font-mono text-xs truncate">{activeTenant.apiKeyHint}</div> : <div className="text-xs text-red-500 font-bold">Access Restricted</div>}
          </div>
        </div>

        <div className="lg:col-span-8 bg-white rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-md font-bold text-slate-900">Document Processing Engine</h3>
            <button onClick={handleTriggerAIWorkflow} disabled={isProcessing} className="bg-blue-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl">
              {isProcessing ? 'Processing...' : '+ Ingest New Document'}
            </button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs text-slate-400 uppercase"><th className="pb-2">File</th><th className="pb-2">Status</th><th className="pb-2">Confidence</th></tr>
            </thead>
            <tbody>
              {tenantIsolatedDocuments.map(doc => (
                <tr key={doc.id} className="text-sm border-t border-slate-100">
                  <td className="py-3 font-semibold">{doc.name}</td>
                  <td className="py-3">{doc.status}</td>
                  <td className="py-3 font-mono">{doc.status === 'Processing' ? '--' : `${doc.aiConfidence}%`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}