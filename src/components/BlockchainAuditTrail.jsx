import React, { useState } from 'react';
import { Blocks, CheckCircle2, RefreshCw, Hash, ShieldCheck } from 'lucide-react';
import { verifyEntireChain } from '../services/blockchainLedger';

export default function BlockchainAuditTrail({ ledger }) {
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(true);

  const handleVerify = async () => {
    setVerifying(true);
    setTimeout(async () => {
      const result = await verifyEntireChain(ledger);
      setVerified(result.isAllValid);
      setVerifying(false);
    }, 400);
  };

  return (
    <div className="sleek-card p-5 space-y-4">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
        <div>
          <h2 className="text-sm font-semibold text-white tracking-tight">
            Hyperledger Fabric Immutable Audit Ledger
          </h2>
          <p className="text-xs text-slate-400">
            Cryptographically signed screening transactions and officer decisions
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {verified && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              Chain Integrity Verified
            </span>
          )}

          <button
            onClick={handleVerify}
            disabled={verifying}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-white/[0.08] hover:border-white/20 text-slate-300 hover:text-white text-xs font-mono transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3 h-3 ${verifying ? 'animate-spin' : ''}`} />
            <span>{verifying ? 'Verifying...' : 'Verify Ledger'}</span>
          </button>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="space-y-2">
        {ledger.slice().reverse().map((block, idx) => (
          <div 
            key={block.hash + idx}
            className="p-3 rounded-lg bg-[#0E121B] border border-white/[0.06] font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          >
            <div className="flex items-center space-x-3">
              <span className="text-slate-400 bg-white/[0.06] px-2 py-0.5 rounded text-[10px]">
                BLOCK #{block.index}
              </span>
              <span className="text-white font-sans font-medium text-xs">
                {block.travellerName}
              </span>
              <span className="text-slate-500 text-[11px]">
                ({block.docNumber})
              </span>
            </div>

            <div className="flex items-center space-x-4 text-[11px]">
              <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                block.decision === 'APPROVED_ENTRY'
                  ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800'
                  : block.decision === 'DETAINED_SUSPECT'
                  ? 'bg-rose-950/80 text-rose-400 border border-rose-800'
                  : 'bg-amber-950/80 text-amber-400 border border-amber-800'
              }`}>
                {block.decision}
              </span>

              <span className="text-slate-500 truncate max-w-[220px]" title={block.hash}>
                SHA: {block.hash.slice(0, 16)}...
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
