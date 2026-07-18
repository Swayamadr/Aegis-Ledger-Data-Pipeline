import React, { useState } from 'react';
import { Database, CloudLightning, Wifi, WifiOff, RefreshCw, CheckCircle2, HardDrive, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

interface TransactionRecord {
  id: string;
  amount: number;
  type: 'Credit' | 'Debit';
  category: string;
  timestamp: string;
  syncStatus: 'Synced' | 'Local_Only' | 'Syncing';
}

const MOCK_LOCAL_DB: TransactionRecord[] = [
  { id: 'tx-101', amount: 12500, type: 'Credit', category: 'SaaS Subscription', timestamp: 'Jul 18, 14:20', syncStatus: 'Synced' },
  { id: 'tx-102', amount: 4200, type: 'Debit', category: 'Cloud Infrastructure', timestamp: 'Jul 18, 15:10', syncStatus: 'Synced' },
];

export default function SyncEngineMVP() {
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [localStore, setLocalStore] = useState<TransactionRecord[]>(MOCK_LOCAL_DB);
  const [cloudStore, setCloudStore] = useState<TransactionRecord[]>([...MOCK_LOCAL_DB]);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [inputAmount, setInputAmount] = useState<string>('');
  const [inputCategory, setInputCategory] = useState<string>('Consulting');

  const handleCreateTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputAmount || isNaN(Number(inputAmount))) return;

    const newTx: TransactionRecord = {
      id: `tx-${Date.now()}`,
      amount: parseFloat(inputAmount),
      type: 'Credit',
      category: inputCategory,
      timestamp: 'Just Now',
      syncStatus: isOnline ? 'Syncing' : 'Local_Only'
    };

    setLocalStore(prev => [newTx, ...prev]);
    setInputAmount('');

    if (isOnline) {
      setIsSyncing(true);
      setTimeout(() => {
        setCloudStore(prev => [newTx, ...prev]);
        setLocalStore(currentLocal => 
          currentLocal.map(tx => tx.id === newTx.id ? { ...tx, syncStatus: 'Synced' } : tx)
        );
        setIsSyncing(false);
      }, 1500);
    }
  };

  const handleForceSync = () => {
    if (!isOnline || isSyncing) return;
    setIsSyncing(true);
    setTimeout(() => {
      const localDeltas = localStore.filter(tx => tx.syncStatus === 'Local_Only');
      setCloudStore(prev => [...localDeltas, ...prev]);
      setLocalStore(prev => prev.map(tx => ({ ...tx, syncStatus: 'Synced' })));
      setIsSyncing(false);
    }, 2000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto bg-[#F4F5F6] text-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 font-sans antialiased">
      <div className="px-8 py-5 bg-white border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
            <CloudLightning className="text-slate-900 w-6 h-6 stroke-[1.5]" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Chronos Sync Engine</h2>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsOnline(!isOnline)}
            className={`flex items-center gap-2 text-xs px-4 py-2.5 rounded-xl font-bold border transition-all ${
              isOnline ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'
            }`}
          >
            {isOnline ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
            Simulate: {isOnline ? 'Network Online' : 'Network Offline'}
          </button>
          <button
            onClick={handleForceSync}
            disabled={!isOnline || isSyncing}
            className="bg-blue-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            Sync Delta Queue
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 bg-[#0E131F]">
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-md font-bold text-slate-900 flex items-center gap-2"><HardDrive className="w-5 h-5" />Local Storage Node</h3>
            <form onSubmit={handleCreateTransaction} className="space-y-4">
              <input 
                type="number"
                placeholder="Amount ($)"
                value={inputAmount}
                onChange={(e) => setInputAmount(e.target.value)}
                className="w-full bg-[#F8FAFC] text-sm font-medium rounded-xl border border-slate-200 px-4 py-2.5 focus:outline-none"
              />
              <button type="submit" className="w-full bg-slate-900 text-white font-bold text-sm py-2.5 rounded-xl">Commit to Local Ledger</button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-bold text-slate-900 border-b pb-2 mb-2 flex items-center gap-1"><ArrowDownLeft className="w-4 h-4 text-blue-500" />Local Store (SQLite State)</h4>
              {localStore.map(tx => (
                <div key={tx.id} className="p-3 bg-slate-50 border rounded-xl flex justify-between items-center text-xs mb-2">
                  <span className="font-bold">${tx.amount}</span>
                  <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${tx.syncStatus === 'Synced' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{tx.syncStatus}</span>
                </div>
              ))}
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 border-b pb-2 mb-2 flex items-center gap-1"><ArrowUpRight className="w-4 h-4 text-emerald-500" />Remote Cluster (Supabase Cloud State)</h4>
              {cloudStore.map(tx => (
                <div key={tx.id} className="p-3 bg-slate-50 border rounded-xl flex justify-between text-xs mb-2">
                  <span className="font-bold">${tx.amount}</span>
                  <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-bold text-[10px]">Cloud Production</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}