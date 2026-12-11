import React, { useState } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Scan, 
  Cpu, 
  FileCheck2, 
  CheckCircle2, 
  Activity,
  Layers,
  ChevronDown
} from 'lucide-react';
import { SAMPLE_DOSSIERS } from '../data/sampleDossiers';

export default function DealynHero({ onStartVerification, onOpenBenchmarks, onOpenReport, onSelectCase }) {
  const [activePreviewIndex, setActivePreviewIndex] = useState(1); // Vikramaditya (tampered case, visually interesting!)
  const activeCase = SAMPLE_DOSSIERS[activePreviewIndex];

  return (
    <div className="relative w-full pt-4 pb-12 overflow-hidden">
      
      {/* Top Eyebrow Tag */}
      <div className="flex justify-center mb-4">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#D3E0D8] text-[#193B2C] text-xs font-semibold shadow-sm backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>TEAM HACKNOVA</span>
        </div>
      </div>

      {/* Massive Display Section matching Dealyn Dribbble reference */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Massive Typography with 3D ID Document Card in the Center */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 sm:gap-6 my-2 relative z-10">
          
          {/* Giant "NETRA" on the Left */}
          <div className="hero-giant-text text-[4rem] sm:text-[6.5rem] md:text-[8rem] lg:text-[10rem] xl:text-[11.5rem] select-none text-center md:text-right">
            NETRA
          </div>

          {/* 3D Tilted Smart Document Card in the Center */}
          <div className="perspective-container my-2 sm:my-0 flex-shrink-0">
            <div className="tilted-id-card relative w-[280px] sm:w-[320px] md:w-[340px] rounded-2xl bg-[#0F2018] border border-[#2D5A46]/50 text-white p-4 overflow-hidden">
              
              {/* Laser Scanner Line (Animated) */}
              <div className="laser-scanner-line"></div>

              {/* Gold/Metallic Header */}
              <div className="flex items-center justify-between border-b border-emerald-900/60 pb-2.5 mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-400 to-amber-200 text-[#0F2018] flex items-center justify-center font-bold text-[10px]">
                    IND
                  </div>
                  <div>
                    <div className="text-[10px] font-black tracking-widest text-amber-300 uppercase">
                      REPUBLIC OF INDIA
                    </div>
                    <div className="text-[8px] font-mono text-emerald-300/80 tracking-wider">
                      PASSPORT · ICAO 9303 MRTD
                    </div>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded text-[8px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                  CHIP OK
                </span>
              </div>

              {/* Card Body with Photo & Micro-Fields */}
              <div className="grid grid-cols-12 gap-3 items-center">
                
                {/* Photo with Live AI Bounding Box */}
                <div className="col-span-5 relative aspect-[3.5/4.5] rounded-xl overflow-hidden bg-emerald-950 border border-emerald-700/60 flex items-center justify-center shadow-inner">
                  <div 
                    className="w-full h-full object-cover"
                    dangerouslySetInnerHTML={{ __html: activeCase.avatarSvg }}
                  />
                  {/* Bounding Box Overlay */}
                  <div className="absolute inset-1 border border-emerald-400/80 rounded-lg pointer-events-none flex flex-col justify-between p-1">
                    <span className="text-[7px] font-mono bg-black/80 text-emerald-300 px-1 rounded self-start">
                      ArcFace
                    </span>
                    <span className="text-[7px] font-mono bg-emerald-500 text-black px-1 rounded self-end font-bold">
                      99.4%
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="col-span-7 space-y-1.5 text-[10px] font-mono">
                  <div>
                    <span className="text-[8px] text-emerald-400/70 block">TRAVELLER NAME:</span>
                    <span className="font-bold text-white tracking-wide truncate block">
                      {activeCase.travellerName}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1">
                    <div>
                      <span className="text-[8px] text-emerald-400/70 block">DOC NO:</span>
                      <span className="font-bold text-amber-200">{activeCase.docNumber}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-emerald-400/70 block">RISK:</span>
                      <span className={`font-bold ${activeCase.riskScore >= 70 ? 'text-rose-400' : 'text-emerald-400'}`}>
                        {activeCase.riskScore}/100
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[8px] text-emerald-400/70 block">FORENSIC STATUS:</span>
                    <span className={`text-[9px] font-bold ${activeCase.tamperingDetected ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {activeCase.tamperingDetected ? 'TAMPERING DETECTED' : 'LEGITIMATE CREDENTIAL'}
                    </span>
                  </div>
                </div>

              </div>

              {/* ICAO Machine Readable Zone (MRZ) Stream */}
              <div className="mt-3 p-1.5 rounded-lg bg-black/70 border border-emerald-900/60 text-[8px] font-mono tracking-widest text-emerald-400/90 overflow-hidden leading-tight">
                <div className="truncate">{activeCase.mrzLine1}</div>
                <div className="truncate">{activeCase.mrzLine2}</div>
              </div>

            </div>
          </div>

          {/* Giant "AI" on the Right */}
          <div className="hero-giant-text text-[4rem] sm:text-[6.5rem] md:text-[8rem] lg:text-[10rem] xl:text-[11.5rem] select-none text-center md:text-left">
            AI
          </div>

        </div>

        {/* Subtitle & Mission */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mt-4">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#193B2C]">
            AUTONOMOUS AI IDENTITY & DOCUMENT TAMPERING SCREENING
          </h2>
          <p className="text-xs sm:text-sm text-[#3E5247] leading-relaxed">
            Multi-layer computer vision & biometrics verifying Republic of India passports, e-Visas, and Aadhaar cards. Integrates DocTamper, YOLOv8-Seg, and ArcFace biometrics in under 1.4 seconds.
          </p>
        </div>

        {/* Primary Call-to-Actions (Dealyn-style high-contrast pill buttons) */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          
          <button
            onClick={onStartVerification}
            className="btn-pill-dark px-6 py-3 rounded-full text-xs font-bold flex items-center space-x-2 tracking-wide cursor-pointer"
          >
            <span>Launch Verification Studio</span>
            <ArrowRight className="w-4 h-4 text-emerald-300" />
          </button>

          <button
            onClick={onOpenBenchmarks}
            className="btn-pill-primary px-5 py-3 rounded-full text-xs font-bold flex items-center space-x-2 cursor-pointer"
          >
            <Activity className="w-3.5 h-3.5 text-[#23533E]" />
            <span>AI Model Accuracy & Benchmarks</span>
          </button>

          <button
            onClick={() => onOpenReport(activeCase)}
            className="btn-pill-primary px-5 py-3 rounded-full text-xs font-semibold flex items-center space-x-2 text-[#3E5247] cursor-pointer"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-[#23533E]" />
            <span>Generate Official MHA Dossier</span>
          </button>

        </div>

        {/* Realistic Model Evaluation Micro-Stripe (Real-World Generalization) */}
        <div className="mt-10 pt-6 border-t border-[#D3E0D8]/80 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
          <div className="p-2.5 rounded-xl bg-white/60 border border-[#D3E0D8]/60 backdrop-blur-sm">
            <span className="text-lg font-black font-mono text-[#193B2C] block">73.2%</span>
            <span className="text-[10px] text-[#6E8478] font-medium">DocTamper F1 (Wild)</span>
          </div>

          <div className="p-2.5 rounded-xl bg-white/60 border border-[#D3E0D8]/60 backdrop-blur-sm">
            <span className="text-lg font-black font-mono text-[#193B2C] block">74.8%</span>
            <span className="text-[10px] text-[#6E8478] font-medium">Cross-Age Biometrics</span>
          </div>

          <div className="p-2.5 rounded-xl bg-white/60 border border-[#D3E0D8]/60 backdrop-blur-sm">
            <span className="text-lg font-black font-mono text-[#193B2C] block">72.4%</span>
            <span className="text-[10px] text-[#6E8478] font-medium">Anti-Spoofing Recall</span>
          </div>

          <div className="p-2.5 rounded-xl bg-white/60 border border-[#D3E0D8]/60 backdrop-blur-sm">
            <span className="text-lg font-black font-mono text-[#193B2C] block">73.6%</span>
            <span className="text-[10px] text-[#6E8478] font-medium">Visual Forgery mAP</span>
          </div>

          <div className="p-2.5 rounded-xl bg-white/60 border border-[#D3E0D8]/60 backdrop-blur-sm col-span-2 sm:col-span-1">
            <span className="text-lg font-black font-mono text-[#23533E] block">&lt; 1.2s</span>
            <span className="text-[10px] text-[#6E8478] font-medium">Pipeline Latency</span>
          </div>
        </div>

      </div>

    </div>
  );
}
