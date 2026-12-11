import React from 'react';
import { ArrowLeft, CheckCircle2, ShieldCheck, Database, Layers, FileSearch, Sparkles } from 'lucide-react';

export default function HowItWorksView({ onBack }) {
  const steps = [
    {
      num: '01',
      title: 'Scan & Extract',
      desc: 'AI scans passports, visas, IDs, and permits. Automatically extracts key information such as name, DOB, document number, nationality, expiry date, and ICAO MRZ.'
    },
    {
      num: '02',
      title: 'Verify & Detect',
      desc: 'Validates extracted information against document formats, check digits (ICAO 9303 modulo-10 algorithm), and detects digital tampering, copy-paste cloning, and inpainting.'
    },
    {
      num: '03',
      title: 'Cross-Check & Assess',
      desc: 'Compares identity details across documents, IVFRT immigration registries, and Interpol SLTD stolen database. ArcFace matches live face to document portrait.'
    },
    {
      num: '04',
      title: 'Risk Score & Alert',
      desc: 'Combines all physical, digital, and biometric verification results into an explainable 0–100 risk score and flags high-risk anomalies in seconds.'
    },
    {
      num: '05',
      title: 'Officer Decision & Record',
      desc: 'Helps immigration officers make consistent decisions (Clear vs Secondary vs Detain) and permanently stores audit trails on the Hyperledger Fabric blockchain.'
    }
  ];

  const innovations = [
    {
      title: 'Multi-Layer Forensics',
      desc: 'Detects sophisticated document manipulation using DocTamper (DTD), SegFormer, and ELA/SRM noise residual filters.'
    },
    {
      title: 'Cross-Identity Intelligence',
      desc: 'Finds inconsistencies across passports, visas, national IDs, and live biometric captures to prevent impersonation.'
    },
    {
      title: 'Explainable Risk AI',
      desc: 'Converts all findings into an evidence-backed risk score with clear reasons and recommended secondary inspection.'
    },
    {
      title: 'High-Speed Screening',
      desc: 'Performs the complete verification workflow in under 1.4 seconds with ultra-low latency FastAPI asynchronous pipelines.'
    }
  ];

  return (
    <div className="space-y-8">
      
      {/* Back button */}
      <div className="flex items-center space-x-3 border-b border-[#D8E5DF] pb-4">
        <button
          onClick={onBack}
          className="p-2 rounded-full bg-white border border-[#D1DCD6] hover:bg-slate-100 text-[#4A5B53] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-serif text-[#192520]">How It Addresses The Problem</h1>
          <p className="text-xs text-[#61726A] font-sans">Ministry of Home Affairs · Problem Statement ID 26188 (Slide 2 & 3)</p>
        </div>
      </div>

      {/* 5 Core Steps (Slide 2) */}
      <div className="bg-[#FAF9F5] p-8 rounded-3xl border border-[#D1DCD6] space-y-6">
        <div>
          <span className="text-[10px] font-mono font-bold text-[#2D5A46] uppercase tracking-wider block">SLIDE 2 WORKFLOW</span>
          <h2 className="text-xl font-serif text-[#192520] mt-1">Five-Step Automated Screening Pipeline</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          {steps.map((st) => (
            <div key={st.num} className="p-5 rounded-2xl bg-white border border-[#D1DCD6] flex flex-col justify-between space-y-3">
              <div>
                <span className="text-2xl font-serif text-[#2D5A46] font-bold block">{st.num}</span>
                <h3 className="text-sm font-bold text-[#192520] mt-1">{st.title}</h3>
                <p className="text-xs text-[#4A5B53] leading-relaxed mt-1.5">{st.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Innovation & Uniqueness (Slide 3) */}
      <div className="bg-[#FAF9F5] p-8 rounded-3xl border border-[#D1DCD6] space-y-6">
        <div>
          <span className="text-[10px] font-mono font-bold text-[#2D5A46] uppercase tracking-wider block">SLIDE 3 INNOVATION</span>
          <h2 className="text-xl font-serif text-[#192520] mt-1">Innovation & Technical Uniqueness</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {innovations.map((inno, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white border border-[#D1DCD6] space-y-2">
              <h3 className="text-sm font-bold text-[#192520]">{inno.title}</h3>
              <p className="text-xs text-[#4A5B53] leading-relaxed">{inno.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
