import React from 'react';
import { X, Layers, Cpu, ShieldCheck } from 'lucide-react';

export default function TechStackModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl text-[#192520] border border-[#D1DCD6] overflow-hidden my-8">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#D8E5DF] flex items-center justify-between bg-[#F4F7F5]">
          <div>
            <h2 className="text-base font-serif text-[#192520] font-normal tracking-tight">
              AI Architecture & Forensic Pipeline
            </h2>
            <p className="text-xs text-[#61726A] font-sans">
              Smart India Hackathon 2026 · Problem Statement ID 26188 (Ministry of Home Affairs)
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 text-[#4A5B53] hover:text-[#192520] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-xs">
          
          <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#D1DCD6]">
            <span className="text-[10px] font-mono text-[#2D5A46] font-bold uppercase tracking-wider block mb-1">TEAM MISSION</span>
            <div className="text-base font-serif text-[#192520]">
              Team Hacknova — "Be The Noor - Illuminate The Way"
            </div>
            <p className="text-[#4A5B53] mt-1 leading-relaxed text-xs">
              Autonomous, high-speed document forensics and biometric identity screening to replace manual inspection at border checkpoints with explainable risk evidence.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-[11px] font-mono text-[#2D5A46] font-bold uppercase tracking-wider block">
              Core Neural Architectures & Models (Slide 5)
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#D1DCD6]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-[#192520] text-xs">DocTamper (DTD) & SegFormer</span>
                  <span className="text-[9px] font-mono text-[#2D5A46] bg-[#E8EFEA] px-2 py-0.5 rounded-full font-semibold">TEXT FORGERY</span>
                </div>
                <p className="text-[#4A5B53] text-[11px] leading-relaxed">
                  Pixel-level segmentation detecting altered digits, baseline jitter, forged expiry dates, and inpainting traces.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#D1DCD6]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-[#192520] text-xs">YOLOv8-Seg</span>
                  <span className="text-[9px] font-mono text-[#2D5A46] bg-[#E8EFEA] px-2 py-0.5 rounded-full font-semibold">STAMP FORGERY</span>
                </div>
                <p className="text-[#4A5B53] text-[11px] leading-relaxed">
                  Instance segmentation verifying consular stamp sharpness, ink dispersion gradients, and rosette guilloche pattern consistency.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#D1DCD6]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-[#192520] text-xs">ArcFace & InsightFace</span>
                  <span className="text-[9px] font-mono text-[#2D5A46] bg-[#E8EFEA] px-2 py-0.5 rounded-full font-semibold">512-D EMBEDDINGS</span>
                </div>
                <p className="text-[#4A5B53] text-[11px] leading-relaxed">
                  Additive Angular Margin Loss mapping facial features to invariant 512-d unit hyperspheres for real-time cosine similarity.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#D1DCD6]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-[#192520] text-xs">MiniFASNet 3D</span>
                  <span className="text-[9px] font-mono text-[#2D5A46] bg-[#E8EFEA] px-2 py-0.5 rounded-full font-semibold">ANTI-SPOOFING</span>
                </div>
                <p className="text-[#4A5B53] text-[11px] leading-relaxed">
                  Passive 3D liveness detector identifying presentation attacks including 2D photos, screen replay Moire patterns, and synthetic masks.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#D1DCD6]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-[#192520] text-xs">ELA & SRM Noise Filters</span>
                  <span className="text-[9px] font-mono text-[#2D5A46] bg-[#E8EFEA] px-2 py-0.5 rounded-full font-semibold">SPLICING DETECTION</span>
                </div>
                <p className="text-[#4A5B53] text-[11px] leading-relaxed">
                  Error Level Analysis and Spatial Rich Model high-pass filters quantifying compression variance to expose copy-move cloning and photo replacement boundaries.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#D1DCD6]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-[#192520] text-xs">Hyperledger Fabric</span>
                  <span className="text-[9px] font-mono text-[#2D5A46] bg-[#E8EFEA] px-2 py-0.5 rounded-full font-semibold">IMMUTABLE AUDIT</span>
                </div>
                <p className="text-[#4A5B53] text-[11px] leading-relaxed">
                  Permissioned blockchain ledger synchronizing revoked visas, officer screening decisions, and SHA-256 block receipts for judicial chain-of-custody.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
