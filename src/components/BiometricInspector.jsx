import React from 'react';
import { ScanFace, CheckCircle2, AlertOctagon, User } from 'lucide-react';

export default function BiometricInspector({ activeCase }) {
  const { biometrics } = activeCase;
  const isMatch = biometrics.faceSimilarity >= 75;
  const isLivenessPass = biometrics.livenessScore >= 70;

  return (
    <div className="sleek-card p-5 space-y-4">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
        <div>
          <h2 className="text-sm font-semibold text-white tracking-tight">
            Biometric Face & Liveness
          </h2>
          <p className="text-xs text-slate-400">
            ArcFace 512-D Cosine Metric + MiniFASNet 3D Liveness
          </p>
        </div>
        <span className="text-[10px] font-mono text-slate-400 bg-white/[0.05] border border-white/10 px-2 py-0.5 rounded">
          THRESHOLD: 75.0%
        </span>
      </div>

      {/* Side-by-side Face Comparison */}
      <div className="grid grid-cols-2 gap-4">
        
        {/* Document Portrait */}
        <div className="space-y-1.5">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden border border-white/15 bg-slate-950 flex items-center justify-center">
            <div 
              className="w-full h-full"
              dangerouslySetInnerHTML={{ __html: activeCase.avatarSvg }}
            />
            <div className="absolute bottom-2 left-2 bg-black/80 px-1.5 py-0.5 rounded text-[9px] font-mono text-slate-300 border border-white/10">
              DOCUMENT CHIP
            </div>
          </div>
          <span className="text-[10px] font-mono text-slate-500 block text-center">
            Reference Portrait
          </span>
        </div>

        {/* Live e-Gate Capture */}
        <div className="space-y-1.5">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden border border-white/15 bg-slate-950 flex items-center justify-center">
            {activeCase.id === 'CASE-GBR-2026-002' ? (
              <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center relative">
                <svg viewBox="0 0 120 140" fill="none" className="w-full h-full">
                  <rect width="120" height="140" fill="#1e293b"/>
                  <circle cx="60" cy="50" r="26" fill="#f87171" opacity="0.9"/>
                  <path d="M34 35 C34 20, 86 20, 86 35 L86 48 L34 48 Z" fill="#0f172a"/>
                  <circle cx="50" cy="48" r="3" fill="#0f172a"/>
                  <circle cx="70" cy="48" r="3" fill="#0f172a"/>
                  <path d="M52 64 Q60 60 68 64" stroke="#0f172a" stroke-width="2" fill="none"/>
                  <path d="M20 140 C20 95, 100 95, 100 140 Z" fill="#334155"/>
                </svg>
                <div className="absolute top-2 right-2 bg-rose-900 text-white text-[9px] font-mono px-1.5 py-0.5 rounded border border-rose-700">
                  MISMATCH
                </div>
              </div>
            ) : (
              <div 
                className="w-full h-full"
                dangerouslySetInnerHTML={{ __html: activeCase.avatarSvg }}
              />
            )}
            
            <div className="absolute bottom-2 left-2 bg-black/80 px-1.5 py-0.5 rounded text-[9px] font-mono text-emerald-400 border border-white/10 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              LIVE FEED
            </div>
          </div>
          <span className="text-[10px] font-mono text-slate-500 block text-center">
            e-Gate Video Sensor
          </span>
        </div>

      </div>

      {/* Metrics Bars */}
      <div className="space-y-3 pt-2">
        
        {/* ArcFace Similarity */}
        <div className="bg-[#0E121B] p-3 rounded-lg border border-white/[0.08] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">ArcFace Similarity</span>
            <span className={`font-bold ${isMatch ? 'text-emerald-400' : 'text-rose-400'}`}>
              {biometrics.faceSimilarity}% ({isMatch ? 'Match' : 'Mismatch'})
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div 
              className={`h-full ${isMatch ? 'bg-emerald-500' : 'bg-rose-500'}`}
              style={{ width: `${biometrics.faceSimilarity}%` }}
            ></div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <span>Embedding Distance: {biometrics.embeddingsDistance}</span>
            <span>Cosine Angle: {(biometrics.embeddingsDistance * 57.3).toFixed(1)}°</span>
          </div>
        </div>

        {/* MiniFASNet 3D Passive Liveness */}
        <div className="bg-[#0E121B] p-3 rounded-lg border border-white/[0.08] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">3D Passive Liveness</span>
            <span className={`font-bold ${isLivenessPass ? 'text-emerald-400' : 'text-rose-400'}`}>
              {biometrics.livenessScore}% ({isLivenessPass ? 'Live Subject' : 'Presentation Attack'})
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div 
              className={`h-full ${isLivenessPass ? 'bg-emerald-500' : 'bg-rose-500'}`}
              style={{ width: `${biometrics.livenessScore}%` }}
            ></div>
          </div>

          {biometrics.presentationAttackDetected && (
            <div className="p-2 rounded bg-rose-950/60 border border-rose-800 text-rose-300 text-[11px] font-mono mt-1">
              {biometrics.attackType}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
