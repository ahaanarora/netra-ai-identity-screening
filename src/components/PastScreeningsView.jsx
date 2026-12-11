import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, RefreshCw, Hash, Clock, ShieldCheck } from 'lucide-react';
import { verifyEntireChain } from '../services/blockchainLedger';

export default function PastScreeningsView({ onBack, ledger = [], onOpenReportForTraveller }) {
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
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D8E5DF] pb-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-2 rounded-full bg-white border border-[#D1DCD6] hover:bg-slate-100 text-[#4A5B53] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-serif text-[#192520]">Past Screenings & Digital Audit Trail</h1>
            <p className="text-xs text-[#61726A] font-sans">Hyperledger Fabric Permissioned Blockchain (Slide 4, Step 16)</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {verified && (
            <span className="text-[11px] font-sans px-3.5 py-1 rounded-full bg-[#E8EFEA] text-[#2D5A46] border border-[#D1DCD6] flex items-center gap-1.5 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2D5A46]" />
              Blockchain Ledger Verified
            </span>
          )}

          <button
            onClick={handleVerify}
            disabled={verifying}
            className="btn-pill-primary px-4 py-2 rounded-full text-xs font-semibold flex items-center space-x-1.5 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${verifying ? 'animate-spin' : ''}`} />
            <span>{verifying ? 'Recalculating Hashes...' : 'Verify Ledger Integrity'}</span>
          </button>
        </div>
      </div>

      {/* Screenings Table in Clean Light Card */}
      <div className="bg-[#FAF9F5] rounded-3xl border border-[#D1DCD6] overflow-hidden p-2">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-[#E8EFEA] text-[#4A5B53] text-[10px] uppercase font-mono border-b border-[#D1DCD6]">
              <tr>
                <th className="py-3.5 px-4 font-bold">Block #</th>
                <th className="py-3.5 px-4 font-bold">Traveller Name</th>
                <th className="py-3.5 px-4 font-bold">Document No.</th>
                <th className="py-3.5 px-4 font-bold">Risk Score</th>
                <th className="py-3.5 px-4 font-bold">Officer Action</th>
                <th className="py-3.5 px-4 font-bold">Timestamp</th>
                <th className="py-3.5 px-4 font-bold">SHA-256 Block Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D1DCD6] text-[#192520] bg-white">
              {ledger.slice().reverse().map((block) => (
                <tr key={block.hash} className="hover:bg-[#FAF9F5] transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#2D5A46]">
                    #{block.index}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-[#192520]">
                    {block.travellerName}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#61726A]">
                    {block.docNumber}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`font-mono font-bold ${
                      block.riskScore >= 70 ? 'text-[#BE123C]' : block.riskScore >= 30 ? 'text-[#D97706]' : 'text-[#15803D]'
                    }`}>
                      {block.riskScore}/100
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      block.decision.includes('APPROV')
                        ? 'bg-[#DCFCE7] text-[#15803D]'
                        : block.decision.includes('DETAIN')
                        ? 'bg-[#FFE4E6] text-[#BE123C]'
                        : 'bg-[#FEF3C7] text-[#B45309]'
                    }`}>
                      {block.decision}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-[#61726A] text-[11px] font-mono">
                    {new Date(block.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="py-3.5 px-4 text-[#72847B] text-[10px] font-mono truncate max-w-[180px]" title={block.hash}>
                    {block.hash.slice(0, 18)}...
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
