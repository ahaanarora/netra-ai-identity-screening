import React from 'react';
import { 
  Play, 
  History, 
  Layers, 
  Clock, 
  FileCheck, 
  AlertTriangle, 
  Blocks,
  ArrowRight
} from 'lucide-react';

export default function HomeScreen({ 
  officer, 
  onStartVerification, 
  onViewHistory, 
  onViewMethodology 
}) {
  return (
    <div className="space-y-8">
      
      {/* Welcome & Start Action */}
      <div className="border-b border-white/[0.08] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono tracking-widest text-slate-400 uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            HOME SCREEN · BORDER IMMIGRATION TERMINAL
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight metallic-title">
            Checkpoint Command Console
          </h1>
          <p className="text-xs text-slate-400 font-mono">
            Active Duty: <span className="text-white font-semibold">{officer.name}</span> ({officer.id}) · {officer.checkpoint}
          </p>
        </div>

        <button
          onClick={onStartVerification}
          className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs flex items-center justify-center space-x-2.5 transition-all shadow-xl shrink-0"
        >
          <Play className="w-4 h-4 fill-slate-950 text-slate-950" />
          <span>Start Traveller Verification</span>
        </button>
      </div>

      {/* KPI Cards in Titanium Finish */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="titanium-panel p-5">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2">
            <span>TODAY'S SCREENING</span>
            <FileCheck className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-3xl font-black font-mono text-white tabular-nums">
            1,482
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Documents processed across e-Gates
          </div>
        </div>

        <div className="titanium-panel p-5">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2">
            <span>FORGERIES INTERCEPTED</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-3xl font-black font-mono text-rose-400 tabular-nums">
            47 <span className="text-xs font-normal text-slate-500">(3.17%)</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Spliced photos, fake stamps & text edits
          </div>
        </div>

        <div className="titanium-panel p-5">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2">
            <span>INFERENCE LATENCY</span>
            <Clock className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black font-mono text-emerald-400 tabular-nums">
            1.38s
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            FastAPI async engine (&lt;2.0s target)
          </div>
        </div>

        <div className="titanium-panel p-5">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2">
            <span>BLOCKCHAIN SYNC</span>
            <Blocks className="w-4 h-4 text-white" />
          </div>
          <div className="text-3xl font-black font-mono text-white tabular-nums">
            Active
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Hyperledger Fabric audit ledger
          </div>
        </div>

      </div>

      {/* 5 Pillars (Slide 2: How It Addresses The Problem) */}
      <div className="titanium-panel p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div>
            <h2 className="text-sm font-semibold text-white">How It Addresses The Problem</h2>
            <p className="text-xs text-slate-400">Complete AI document and identity screening workflow (Slide 2)</p>
          </div>
          <span className="text-[10px] font-mono text-slate-400 bg-white/[0.05] px-2.5 py-0.5 rounded-full border border-white/10">
            SIH 2026 PS-26188
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs font-mono">
          <div className="p-3.5 rounded-xl titanium-card space-y-1">
            <span className="text-[10px] text-slate-500 font-bold block">1. SCAN & EXTRACT</span>
            <p className="text-slate-300 font-sans text-xs">AI scans documents and extracts identity details.</p>
          </div>
          <div className="p-3.5 rounded-xl titanium-card space-y-1">
            <span className="text-[10px] text-slate-500 font-bold block">2. VERIFY & DETECT</span>
            <p className="text-slate-300 font-sans text-xs">Validates documents and detects tampering.</p>
          </div>
          <div className="p-3.5 rounded-xl titanium-card space-y-1">
            <span className="text-[10px] text-slate-500 font-bold block">3. CROSS-CHECK</span>
            <p className="text-slate-300 font-sans text-xs">Compares info across documents and databases.</p>
          </div>
          <div className="p-3.5 rounded-xl titanium-card space-y-1">
            <span className="text-[10px] text-slate-500 font-bold block">4. RISK SCORE</span>
            <p className="text-slate-300 font-sans text-xs">Generates a risk score and flags suspicious cases.</p>
          </div>
          <div className="p-3.5 rounded-xl titanium-card space-y-1">
            <span className="text-[10px] text-slate-500 font-bold block">5. OFFICER DECISION</span>
            <p className="text-slate-300 font-sans text-xs">Helps officers decide and maintains a digital trail.</p>
          </div>
        </div>
      </div>

      {/* Navigation Quick Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <button
          onClick={onStartVerification}
          className="p-6 rounded-2xl titanium-panel text-left hover:border-white/30 transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white mb-3">
              <Play className="w-5 h-5 fill-white text-white" />
            </div>
            <div className="text-base font-bold text-white group-hover:text-slate-200">
              Start Verification
            </div>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Capture passport, click live selfie, and execute the 16-step AI multimodal screening pipeline.
            </p>
          </div>
          <div className="flex items-center text-xs font-mono text-slate-300 mt-4 group-hover:translate-x-1 transition-transform">
            <span>Launch Scanner</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </div>
        </button>

        <button
          onClick={onViewHistory}
          className="p-6 rounded-2xl titanium-panel text-left hover:border-white/30 transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white mb-3">
              <History className="w-5 h-5 text-white" />
            </div>
            <div className="text-base font-bold text-white group-hover:text-slate-200">
              Past Screenings
            </div>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Review traveller screening records and cryptographically verify the Hyperledger Fabric ledger.
            </p>
          </div>
          <div className="flex items-center text-xs font-mono text-slate-300 mt-4 group-hover:translate-x-1 transition-transform">
            <span>View Ledger</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </div>
        </button>

        <button
          onClick={onViewMethodology}
          className="p-6 rounded-2xl titanium-panel text-left hover:border-white/30 transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white mb-3">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div className="text-base font-bold text-white group-hover:text-slate-200">
              Methodology & AI
            </div>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Inspect DocTamper, YOLOv8-Seg, ArcFace, MiniFASNet, and ELA/SRM noise residual architectures.
            </p>
          </div>
          <div className="flex items-center text-xs font-mono text-slate-300 mt-4 group-hover:translate-x-1 transition-transform">
            <span>Inspect Architectures</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </div>
        </button>

      </div>

    </div>
  );
}
