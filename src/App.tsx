import React, { useState } from 'react';
import AIPlatformMVP from './ai-platform-mvp';
import SyncEngineMVP from './sync-engine-mvp';
import FinancialPipelineMVP from './financial-pipeline-mvp';

function App() {
  const [activeProject, setActiveProject] = useState<'ai' | 'sync' | 'finance'>('finance');

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-8 flex flex-col items-center justify-start space-y-6">
      
      {/* Dynamic Multi-Showcase Switcher Control Panel */}
      <div className="flex flex-wrap gap-2 bg-slate-900 border border-slate-800 p-2 rounded-2xl shadow-xl justify-center">
        <button
          onClick={() => setActiveProject('finance')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeProject === 'finance' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Project 1: Financial Pipeline (Highly Recommended)
        </button>
        <button
          onClick={() => setActiveProject('ai')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeProject === 'ai' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Project 2: Multi-Tenant AI Platform
        </button>
        <button
          onClick={() => setActiveProject('sync')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeProject === 'sync' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Project 3: Offline Sync Engine
        </button>
      </div>

      {/* Render Selected Dynamic Architecture Workspace */}
      <div className="w-full">
        {activeProject === 'finance' && <FinancialPipelineMVP />}
        {activeProject === 'ai' && <AIPlatformMVP />}
        {activeProject === 'sync' && <SyncEngineMVP />}
      </div>
      
    </div>
  );
}

export default App;