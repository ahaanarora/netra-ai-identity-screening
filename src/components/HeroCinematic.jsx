import React from 'react';
import { ArrowRight, Play, Shield, SlidersHorizontal, Sparkles } from 'lucide-react';

export default function HeroCinematic({ onStartScan, activeDossier, onSelectDossier, allDossiers }) {
  return (
    <div className="relative overflow-hidden rounded-2xl titanium-panel border border-white/[0.12] p-6 sm:p-10 mb-8 shadow-2xl">
      
      {/* Background ambient lighting */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-cyan-500/10 blur-[100px] pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Side: Dramatic Headline inspired by the reference image */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span className="text-[11px] font-mono tracking-[0.25em] text-slate-400 uppercase">
              MINISTRY OF HOME AFFAIRS · PROBLEM STATEMENT 26188
            </span>
          </div>

          {/* Towering Giant Lettering matching "SOUND MEETS DESIGN" */}
          <div className="space-y-0">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight uppercase leading-[0.95] text-white select-none">
              <span className="block text-white">IDENTITY</span>
              <span className="block text-slate-300">MEETS</span>
              <span className="block metallic-title">SECURITY.</span>
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-lg font-sans">
            Autonomous multimodal optical forensics, ICAO 9303 checksum analysis, and ArcFace biometric verification engineered for the Bureau of Immigration & Ministry of Home Affairs. Catches forged passports, altered visas, and 2D replay attacks in under 1.4 seconds.
          </p>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={onStartScan}
              className="px-6 py-3 rounded-full bg-white hover:bg-slate-200 text-slate-950 font-extrabold text-xs flex items-center space-x-2.5 transition-all shadow-xl hover:scale-105"
            >
              <Play className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
              <span>START VERIFICATION WORKFLOW</span>
            </button>

            <div className="text-xs font-mono text-slate-400 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>FastAPI &lt; 1.4s Inference</span>
            </div>
          </div>

          {/* Dossier Quick Switcher */}
          <div className="pt-2">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
              QUICK TEST CASES (INDIAN IMMIGRATION SCENARIOS):
            </span>

            <div className="flex flex-wrap gap-2">
              {allDossiers.map((d) => (
                <button
                  key={d.id}
                  onClick={() => onSelectDossier(d)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center space-x-1.5 ${
                    activeDossier.id === d.id
                      ? 'bg-white text-slate-950 font-bold shadow-md'
                      : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/10'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${d.isFake ? 'bg-rose-500' : 'bg-emerald-400'}`}></span>
                  <span>{d.travellerName.split(' ')[0]} ({d.isFake ? 'Fake' : 'Valid'})</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: The Focal Schematic Visualizer with Precision Pointer Rings */}
        <div className="lg:col-span-6 relative">
          
          <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/20 bg-[#0A0D16] shadow-2xl p-3">
            
            {/* The Document SVG */}
            <div 
              className="w-full h-full transform transition-transform duration-500 hover:scale-[1.02]"
              dangerouslySetInnerHTML={{ __html: activeDossier.docSvg }}
            />

            {/* Precision Schematic Pointer 1: Pointing to Portrait Photo */}
            <div className="absolute top-[35%] left-[24%] pointer-events-none hidden sm:block">
              {/* Outer pulsing ring */}
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-6 w-6 rounded-full bg-cyan-400 opacity-30"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-white border-2 border-cyan-500"></span>
              </div>
              
              {/* Connector line extending out */}
              <div className="absolute top-1.5 left-3 w-16 h-px bg-white/60"></div>
              <div className="absolute -top-3 left-20 bg-black/85 backdrop-blur-md px-2.5 py-1 rounded border border-white/20 text-[9px] font-mono text-slate-200 whitespace-nowrap shadow-xl">
                <strong className="text-cyan-400">DocTamper (DTD)</strong>: Splicing & photo replacement
              </div>
            </div>

            {/* Precision Schematic Pointer 2: Pointing to Ashoka Lion Emblem / Stamp */}
            <div className="absolute top-[18%] left-[10%] pointer-events-none hidden sm:block">
              <div className="relative flex items-center justify-center">
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400 border border-white"></span>
              </div>
              <div className="absolute top-1 left-2.5 w-12 h-px bg-amber-400/60"></div>
              <div className="absolute -top-3 left-16 bg-black/85 backdrop-blur-md px-2 py-0.5 rounded border border-white/20 text-[9px] font-mono text-amber-300 whitespace-nowrap">
                <strong>YOLOv8-Seg</strong>: Guilloche & stamp mask
              </div>
            </div>

            {/* Precision Schematic Pointer 3: Pointing to ICAO MRZ Line */}
            <div className="absolute bottom-[16%] right-[15%] pointer-events-none hidden sm:block">
              <div className="relative flex items-center justify-center">
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 border border-white"></span>
              </div>
              <div className="absolute bottom-1 right-2.5 w-14 h-px bg-emerald-400/60"></div>
              <div className="absolute -top-6 right-18 bg-black/85 backdrop-blur-md px-2.5 py-1 rounded border border-white/20 text-[9px] font-mono text-emerald-300 whitespace-nowrap">
                <strong>ICAO 9303</strong>: Modulo-10 checksum [7, 3, 1]
              </div>
            </div>

          </div>

          {/* Bottom badge */}
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 px-2 pt-3">
            <span>BHARAT GANRAJYA · EMBEDDED CHIP MRTD</span>
            <span className="text-white font-semibold">ICAO SPECIFICATION TD3</span>
          </div>

        </div>

      </div>

    </div>
  );
}
