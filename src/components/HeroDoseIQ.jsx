import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export default function HeroDoseIQ({ onStartVerification }) {
  return (
    <div className="text-center max-w-3xl mx-auto pt-8 pb-10 px-4 space-y-5">
      
      {/* Category Pill */}
      <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#E8EFEA] border border-[#D1DCD6] text-[#2D5A46] text-xs font-semibold">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Autonomous Document Forensics & Biometrics</span>
      </div>

      {/* Editorial Title matching DoseIQ reference screenshot */}
      <h1 className="text-4xl sm:text-6xl editorial-title text-[#192520] leading-[1.08]">
        Precision Identity Screening,<br />
        <span className="italic">Powered by AI.</span>
      </h1>

      {/* Subtitle */}
      <p className="text-sm sm:text-base text-[#4A5B53] font-normal leading-relaxed max-w-2xl mx-auto">
        Stop guessing. Screen with data. SIH 2026 analyzes Indian passports, e-Visas, and Aadhaar cards using DocTamper, YOLOv8-Seg, and ArcFace biometrics to detect forgeries in under 1.4 seconds.
      </p>

      {/* Pill CTA button matching "Take the 1-Min Test" in DoseIQ screenshot */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={onStartVerification}
          className="btn-pill-primary px-7 py-3 rounded-full text-xs font-bold text-[#192520] tracking-wide flex items-center space-x-2"
        >
          <span>Start Verification Assessment</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#2D5A46]" />
        </button>
      </div>

      {/* Trust micro-row */}
      <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] font-sans text-[#72847B] pt-2">
        <span>✓ 16-Step Incident Workflow</span>
        <span>✓ ICAO 9303 Modulo-10 [7, 3, 1]</span>
        <span>✓ Hyperledger Fabric Audit Layer</span>
        <span>✓ IVFRT & Interpol SLTD</span>
      </div>

    </div>
  );
}
