import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { evaluateRiskAssessment } from '../services/forensicEngine';

export default function RiskScorePanel({ activeCase, onRecordOfficerDecision, isCommitting }) {
  const [officerNotes, setOfficerNotes] = useState('');

  const riskResult = evaluateRiskAssessment({
    mrzValid: !activeCase.tamperingDetected && activeCase.stampVerification.status === 'VERIFIED',
    tamperingConfidence: activeCase.tamperingConfidence,
    faceSimilarity: activeCase.biometrics.faceSimilarity,
    antiSpoofingScore: activeCase.biometrics.livenessScore,
    crossDocMismatch: activeCase.crossDocChecks.some(c => !c.match),
    interpolSltdHit: activeCase.watchlist.interpolSltd,
    mhaWatchlistHit: activeCase.watchlist.mhaWatchlist
  });

  const handleAction = (decision) => {
    onRecordOfficerDecision(decision, officerNotes);
    setOfficerNotes('');
  };

  const getScoreBadge = () => {
    if (riskResult.riskTier === 'CRITICAL') {
      return {
        text: 'CRITICAL RISK',
        color: 'text-rose-400 bg-rose-950/80 border-rose-800',
        scoreColor: 'text-rose-400',
        banner: 'bg-rose-950/40 border-rose-800/80 text-rose-200'
      };
    }
    if (riskResult.riskTier === 'ELEVATED') {
      return {
        text: 'ELEVATED RISK',
        color: 'text-amber-400 bg-amber-950/80 border-amber-800',
        scoreColor: 'text-amber-400',
        banner: 'bg-amber-950/40 border-amber-800/80 text-amber-200'
      };
    }
    return {
      text: 'LOW RISK',
      color: 'text-emerald-400 bg-emerald-950/80 border-emerald-800',
      scoreColor: 'text-emerald-400',
      banner: 'bg-emerald-950/40 border-emerald-800/80 text-emerald-200'
    };
  };

  const badge = getScoreBadge();

  return (
    <div className="sleek-card p-5 space-y-4">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
        <div>
          <h2 className="text-sm font-semibold text-white tracking-tight">
            Risk Assessment & Decision Support
          </h2>
          <p className="text-xs text-slate-400">
            Explainable AI composite scoring and officer protocol
          </p>
        </div>
        <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${badge.color}`}>
          {badge.text}
        </span>
      </div>

      {/* Main Score Display */}
      <div className="flex items-center space-x-6 p-4 rounded-xl bg-[#0E121B] border border-white/[0.08]">
        <div>
          <span className="text-[10px] font-mono text-slate-500 uppercase block">COMPOSITE RISK</span>
          <div className="flex items-baseline space-x-1">
            <span className={`text-4xl font-extrabold font-mono tracking-tight ${badge.scoreColor}`}>
              {riskResult.score}
            </span>
            <span className="text-xs font-mono text-slate-500">/ 100</span>
          </div>
        </div>

        <div className="h-10 w-px bg-white/[0.08]"></div>

        <div className="flex-1">
          <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">RECOMMENDED ACTION</span>
          <div className={`p-2 rounded text-xs font-mono font-medium border ${badge.banner}`}>
            {riskResult.recommendation}
          </div>
        </div>
      </div>

      {/* Explainable Reasons */}
      <div className="space-y-2">
        <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
          Key Risk Factors
        </span>

        {riskResult.reasons.length === 0 ? (
          <div className="p-3 rounded-lg bg-[#0E121B] border border-white/[0.08] text-xs text-slate-400 flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>All verification layers cleared without integrity anomalies.</span>
          </div>
        ) : (
          <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
            {riskResult.reasons.map((reason, idx) => (
              <div 
                key={idx}
                className="p-2.5 rounded-lg bg-[#0E121B] border border-white/[0.06] text-xs font-mono flex items-start space-x-2"
              >
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-white/[0.08] text-slate-300 shrink-0">
                  {reason.category}
                </span>
                <span className="text-slate-300 flex-1 leading-relaxed">{reason.description}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Officer Decision Buttons */}
      <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
        <input
          type="text"
          value={officerNotes}
          onChange={(e) => setOfficerNotes(e.target.value)}
          placeholder="Officer notes (appended to blockchain receipt)..."
          className="w-full bg-[#0A0D15] border border-white/[0.08] rounded-lg px-3 py-2 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-white/30"
        />

        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => handleAction('APPROVED_ENTRY')}
            disabled={isCommitting}
            className="py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium font-mono transition-colors disabled:opacity-50"
          >
            Clear & Approve
          </button>

          <button
            onClick={() => handleAction('SECONDARY_INSPECTION')}
            disabled={isCommitting}
            className="py-2 px-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium font-mono transition-colors disabled:opacity-50"
          >
            Secondary
          </button>

          <button
            onClick={() => handleAction('DETAINED_SUSPECT')}
            disabled={isCommitting}
            className="py-2 px-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-medium font-mono transition-colors disabled:opacity-50"
          >
            Detain & Flag
          </button>
        </div>
      </div>

    </div>
  );
}
