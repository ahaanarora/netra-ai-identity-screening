import React from 'react';
import { Activity, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';

export default function HeroBar({ 
  totalScreened = 1482, 
  forgeriesDetected = 47, 
  avgLatency = '1.38s', 
  blockchainBlocks = 3 
}) {
  return (
    <div className="border-b border-white/[0.08] pb-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        
        {/* Title & Description */}
        <div className="max-w-2xl space-y-1.5">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
            <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase">
              BORDER SURVEILLANCE & VERIFICATION SYSTEM
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Document & Identity Screening
          </h1>
          <p className="text-sm text-slate-400 font-normal leading-relaxed">
            Multi-layer forensics for detecting photo replacement, text tampering, and biometric presentation attacks under ICAO 9303 standards.
          </p>
        </div>

        {/* Minimal Metrics Strip */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs font-mono">
          
          <div className="bg-[#0E121B] border border-white/[0.08] px-3.5 py-2 rounded-lg">
            <span className="text-[10px] text-slate-500 block uppercase">TOTAL SCREENED</span>
            <span className="text-base font-bold text-white tabular-nums">
              {totalScreened.toLocaleString()}
            </span>
          </div>

          <div className="bg-[#0E121B] border border-white/[0.08] px-3.5 py-2 rounded-lg">
            <span className="text-[10px] text-slate-500 block uppercase">INTERCEPT RATE</span>
            <span className="text-base font-bold text-rose-400 tabular-nums">
              {((forgeriesDetected / totalScreened) * 100).toFixed(1)}% ({forgeriesDetected})
            </span>
          </div>

          <div className="bg-[#0E121B] border border-white/[0.08] px-3.5 py-2 rounded-lg">
            <span className="text-[10px] text-slate-500 block uppercase">AVG LATENCY</span>
            <span className="text-base font-bold text-white tabular-nums">
              {avgLatency}
            </span>
          </div>

          <div className="bg-[#0E121B] border border-white/[0.08] px-3.5 py-2 rounded-lg flex flex-col justify-center">
            <span className="text-[10px] text-slate-500 block uppercase">LEDGER SYNC</span>
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 mt-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {blockchainBlocks} Blocks (Fabric)
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
