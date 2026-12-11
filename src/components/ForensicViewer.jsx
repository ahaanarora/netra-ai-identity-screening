import React, { useState, useRef, useEffect } from 'react';
import { Eye, Layers, ShieldCheck, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { generateElaVisualization, generateSrmVisualization, validateMrzLines } from '../services/forensicEngine';

export default function ForensicViewer({ activeCase, isScanning }) {
  const [viewMode, setViewMode] = useState('DOCUMENT'); // 'DOCUMENT', 'ANOMALY', 'ELA', 'SRM'
  const canvasRef = useRef(null);
  const mrzResult = validateMrzLines(activeCase.mrzLine1, activeCase.mrzLine2);

  useEffect(() => {
    if ((viewMode === 'ELA' || viewMode === 'SRM') && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const w = 600;
      const h = 380;
      canvas.width = w;
      canvas.height = h;

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      // Base passport styling
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(25, 75, 170, 220);

      ctx.fillStyle = '#64748b';
      for (let y = 80; y < 290; y += 28) {
        ctx.fillRect(220, y, 350, 12);
      }

      ctx.fillStyle = '#020617';
      ctx.fillRect(20, 315, 560, 50);

      if (viewMode === 'ELA') {
        generateElaVisualization(canvas, canvas, activeCase.anomalyZones);
      } else {
        generateSrmVisualization(canvas, canvas, activeCase.anomalyZones);
      }
    }
  }, [viewMode, activeCase]);

  return (
    <div className="sleek-card p-5 space-y-4">
      
      {/* Card Header & View Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
        <div>
          <h2 className="text-sm font-semibold text-white tracking-tight">
            Document Inspection & Forensics
          </h2>
          <p className="text-xs text-slate-400">
            {activeCase.issuingCountry} · {activeCase.docType} ({activeCase.docNumber})
          </p>
        </div>

        {/* Minimal Tab Switcher */}
        <div className="flex items-center space-x-1 bg-[#090A0F] p-1 rounded-lg border border-white/[0.08] text-xs">
          {[
            { id: 'DOCUMENT', label: 'Document' },
            { id: 'ANOMALY', label: 'Anomaly Map' },
            { id: 'ELA', label: 'ELA Heatmap' },
            { id: 'SRM', label: 'Noise Residual (SRM)' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setViewMode(tab.id)}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                viewMode === tab.id
                  ? 'bg-white text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Document Frame */}
      <div className="relative w-full aspect-[16/10] bg-[#0A0D15] rounded-xl border border-white/[0.08] overflow-hidden">
        
        {/* Subtle scan line animation */}
        {isScanning && (
          <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
            <div className="w-full h-0.5 bg-white opacity-70 animate-scan"></div>
          </div>
        )}

        {viewMode === 'DOCUMENT' || viewMode === 'ANOMALY' ? (
          <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-b from-[#111622] to-[#0A0D15] relative">
            
            {/* Top Bar inside Document */}
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-xs font-mono font-bold text-white">
                  {activeCase.nationality}
                </div>
                <div>
                  <div className="text-xs font-semibold text-white tracking-wide">
                    {activeCase.issuingCountry === 'IND' ? 'REPUBLIC OF INDIA / PASSPORT' : `${activeCase.issuingCountry} OFFICIAL IDENTITY DOCUMENT`}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    ICAO 9303 COMPLIANT MRTD TOKEN
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <span className="text-[10px] font-mono text-slate-500 block">DOCUMENT NO.</span>
                <span className="text-xs font-mono font-bold text-white tracking-wider">
                  {activeCase.docNumber}
                </span>
              </div>
            </div>

            {/* Document Data Grid */}
            <div className="grid grid-cols-12 gap-5 my-auto items-center">
              
              {/* Photo */}
              <div className="col-span-4 relative">
                <div className="w-full aspect-[3/4] max-h-44 rounded-lg overflow-hidden border border-white/15 bg-slate-950 flex items-center justify-center relative">
                  <div 
                    className="w-full h-full"
                    dangerouslySetInnerHTML={{ __html: activeCase.avatarSvg }}
                  />

                  {/* Anomaly Highlight */}
                  {viewMode === 'ANOMALY' && activeCase.anomalyZones.some(z => z.type.includes('PHOTO')) && (
                    <div className="absolute inset-0 border-2 border-rose-500 bg-rose-500/15 flex items-end p-2">
                      <span className="text-[9px] font-mono font-semibold text-white bg-rose-900/90 px-1.5 py-0.5 rounded border border-rose-600">
                        Spliced Photo Boundary
                      </span>
                    </div>
                  )}
                </div>
                <span className="text-[9px] font-mono text-slate-500 block text-center mt-1">
                  PORTRAIT CHIP
                </span>
              </div>

              {/* Data Fields */}
              <div className="col-span-8 grid grid-cols-2 gap-2.5 text-xs font-mono">
                <div>
                  <span className="text-[10px] text-slate-500 block">NAME</span>
                  <span className="font-semibold text-white font-sans text-xs">{activeCase.travellerName}</span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-500 block">NATIONALITY</span>
                  <span className="font-semibold text-white">{activeCase.nationality}</span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-500 block">DATE OF BIRTH</span>
                  <span className="font-semibold text-white">{activeCase.dob}</span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-500 block">SEX</span>
                  <span className="font-semibold text-white">{activeCase.gender}</span>
                </div>

                <div className="relative">
                  <span className="text-[10px] text-slate-500 block">DATE OF EXPIRY</span>
                  <span className={`font-semibold ${
                    activeCase.anomalyZones.some(z => z.type.includes('EXPIRY'))
                      ? 'text-rose-400 bg-rose-950/80 px-1 rounded border border-rose-800'
                      : 'text-white'
                  }`}>
                    {activeCase.expiryDate}
                  </span>
                  {viewMode === 'ANOMALY' && activeCase.anomalyZones.some(z => z.type.includes('EXPIRY')) && (
                    <span className="text-[9px] text-rose-400 block mt-0.5">Altered Font</span>
                  )}
                </div>

                <div>
                  <span className="text-[10px] text-slate-500 block">DATE OF ISSUE</span>
                  <span className="font-semibold text-white">{activeCase.issueDate}</span>
                </div>
              </div>

            </div>

            {/* Monospace MRZ Band */}
            <div className="bg-[#05070B] rounded-lg p-2.5 border border-white/[0.06] font-mono text-[11px] tracking-wider text-slate-300">
              <div className="truncate">{activeCase.mrzLine1}</div>
              <div className={`truncate ${mrzResult.isValid ? 'text-slate-300' : 'text-rose-400 font-bold'}`}>
                {activeCase.mrzLine2}
              </div>
            </div>

          </div>
        ) : (
          /* ELA or SRM Canvas */
          <div className="w-full h-full flex flex-col items-center justify-center bg-black relative">
            <canvas ref={canvasRef} className="max-w-full max-h-full object-contain" />
            <div className="absolute bottom-3 left-3 bg-black/80 px-2.5 py-1 rounded text-[10px] font-mono text-slate-400 border border-white/10">
              {viewMode === 'ELA' ? 'Thermal Compression Discrepancy Map' : 'High-Pass Splicing Noise Filter'}
            </div>
          </div>
        )}

      </div>

      {/* Clean ICAO 9303 Modulo-10 Checksum Row */}
      <div className="bg-[#0E121B] rounded-lg p-3 border border-white/[0.08] text-xs font-mono">
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-400 text-[11px] font-medium">
            ICAO 9303 CHECK DIGIT VALIDATION (WEIGHT VECTOR 7-3-1)
          </span>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
            mrzResult.isValid 
              ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800' 
              : 'bg-rose-950/80 text-rose-400 border border-rose-800'
          }`}>
            {mrzResult.isValid ? 'CHECKSUM VERIFIED' : 'CHECKSUM FAILURE'}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-[11px] text-slate-300">
          <div className="flex items-center justify-between p-2 rounded bg-[#090A0F] border border-white/[0.05]">
            <span className="text-slate-500">Doc Number:</span>
            <span className={mrzResult.docNumberValid ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-bold'}>
              {mrzResult.docNumberCheck} ({mrzResult.docNumberValid ? 'Valid' : 'Invalid'})
            </span>
          </div>

          <div className="flex items-center justify-between p-2 rounded bg-[#090A0F] border border-white/[0.05]">
            <span className="text-slate-500">Date of Birth:</span>
            <span className={mrzResult.dobValid ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-bold'}>
              {mrzResult.dobCheck} ({mrzResult.dobValid ? 'Valid' : 'Invalid'})
            </span>
          </div>

          <div className="flex items-center justify-between p-2 rounded bg-[#090A0F] border border-white/[0.05]">
            <span className="text-slate-500">Expiry Date:</span>
            <span className={mrzResult.expiryValid ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-bold'}>
              {mrzResult.expiryCheck} ({mrzResult.expiryValid ? 'Valid' : 'Invalid'})
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
