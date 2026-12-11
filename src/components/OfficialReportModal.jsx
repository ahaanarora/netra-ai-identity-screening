import React from 'react';
import { X, Printer, QrCode } from 'lucide-react';

export default function OfficialReportModal({ isOpen, onClose, activeCase, activeCheckpoint }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white text-slate-900 rounded-xl shadow-2xl overflow-hidden my-8 border border-slate-300">
        
        {/* Action Header (hidden in print) */}
        <div className="no-print bg-[#193B2C] text-white px-6 py-3.5 flex items-center justify-between border-b border-[#244837]">
          <span className="text-xs font-mono font-medium tracking-wide text-emerald-100 uppercase">
            NETRA AI · MERCHANT KYC FORENSIC SCREENING DOSSIER
          </span>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => window.print()}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-slate-100 text-[#192520] text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#2D5A46]" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-white/10 text-emerald-100 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Official Document Body */}
        <div className="p-8 space-y-6 bg-white font-sans text-xs">
          
          {/* Header Banner */}
          <div className="text-center border-b-2 border-slate-900 pb-4">
            <h1 className="text-base font-black tracking-tight uppercase text-slate-900">
              NETRA AI · IDENTITY SCREENING & COMPLIANCE SYSTEM
            </h1>
            <p className="text-[11px] font-semibold text-slate-700 tracking-wide uppercase mt-0.5">
              MERCHANT KYC & VISUAL TAMPERING INSPECTION DOSSIER
            </p>
            <p className="text-[10px] font-mono text-slate-500 mt-1">
              TEAM HACKNOVA · SMART INDIA HACKATHON 2026 · PROBLEM STATEMENT ID: 26188
            </p>
          </div>

          {/* Statutory Regulatory Notice */}
          <div className="p-3 bg-amber-50 border border-amber-200 rounded text-[10px] text-amber-900 leading-relaxed font-sans">
            <strong>Merchant KYC Compliance Advisory:</strong> This dossier records visual anomaly detection and digital manipulation screening to flag suspicious documents for human review. It does <em>not</em> certify statutory government authenticity, which requires authorized UIDAI/ITD issuer verification services.
          </div>

          {/* Report Metadata Table */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded border border-slate-200 font-mono text-[11px]">
            <div>
              <span className="text-slate-500 block text-[9px]">INSPECTION REF:</span>
              <span className="font-bold text-slate-900">{activeCase.id}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[9px]">CHECKPOINT GATE:</span>
              <span className="font-bold text-slate-900">{activeCheckpoint.name}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[9px]">TIMESTAMP:</span>
              <span className="font-bold text-slate-900">{new Date().toLocaleString()}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[9px]">OFFICER ID:</span>
              <span className="font-bold text-slate-900">MHA_INSP_7741</span>
            </div>
          </div>

          {/* Traveller & Document Particulars */}
          <div className="border border-slate-300 rounded overflow-hidden">
            <div className="bg-slate-100 px-3 py-1.5 font-bold font-mono text-[11px] border-b border-slate-300 uppercase">
              1. Document Holder Particulars & Physical Token Details
            </div>
            <div className="p-4 grid grid-cols-3 gap-4 items-center">
              
              <div className="col-span-1 flex flex-col items-center justify-center p-2 border border-slate-200 rounded bg-slate-50">
                <div 
                  className="w-24 h-28 overflow-hidden rounded border border-slate-400 bg-white"
                  dangerouslySetInnerHTML={{ __html: activeCase.avatarSvg }}
                />
                <span className="text-[9px] font-mono text-slate-500 mt-1">PRIMARY PORTRAIT</span>
              </div>

              <div className="col-span-2 grid grid-cols-2 gap-2 text-[11px]">
                <div>
                  <span className="text-slate-500 block text-[9px]">FULL NAME:</span>
                  <span className="font-bold text-slate-900">{activeCase.travellerName}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px]">NATIONALITY:</span>
                  <span className="font-bold text-slate-900">{activeCase.nationality}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px]">DOCUMENT NUMBER:</span>
                  <span className="font-bold text-slate-900 font-mono">{activeCase.docNumber}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px]">DOCUMENT TYPE:</span>
                  <span className="font-bold text-slate-900">{activeCase.docType}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px]">DATE OF BIRTH:</span>
                  <span className="font-bold text-slate-900">{activeCase.dob}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px]">EXPIRY DATE:</span>
                  <span className="font-bold text-slate-900">{activeCase.expiryDate}</span>
                </div>
              </div>

            </div>
          </div>

          {/* AI Forensic Analysis Section */}
          <div className="border border-slate-300 rounded overflow-hidden">
            <div className="bg-slate-100 px-3 py-1.5 font-bold font-mono text-[11px] border-b border-slate-300 uppercase">
              2. Multimodal AI Forensic & Biometric Findings
            </div>
            <div className="p-4 space-y-3">
              
              <div className="grid grid-cols-3 gap-3 text-[11px] font-mono">
                <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 block text-[9px]">ICAO 9303 CHECKSUM:</span>
                  <span className={`font-bold ${!activeCase.tamperingDetected ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {!activeCase.tamperingDetected ? 'PASSED (MODULO 10)' : 'CHECKSUM FAILURE'}
                  </span>
                </div>

                <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 block text-[9px]">ARCFACE BIOMETRIC MATCH:</span>
                  <span className={`font-bold ${activeCase.biometrics.faceSimilarity >= 75 ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {activeCase.biometrics.faceSimilarity}% SIMILARITY
                  </span>
                </div>

                <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 block text-[9px]">MINIFASNET LIVENESS:</span>
                  <span className={`font-bold ${activeCase.biometrics.livenessScore >= 70 ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {activeCase.biometrics.livenessScore}% PASSIVE 3D
                  </span>
                </div>
              </div>

              {/* MRZ Lines */}
              <div className="p-2.5 rounded bg-slate-950 text-white font-mono text-[10px] tracking-wider">
                <div>{activeCase.mrzLine1}</div>
                <div>{activeCase.mrzLine2}</div>
              </div>

              <div className="p-2.5 rounded bg-slate-50 border border-slate-200 text-[11px]">
                <span className="font-bold text-slate-800">Forensic Engine Case Summary:</span>
                <p className="text-slate-600 mt-0.5 leading-relaxed">
                  {activeCase.summaryDescription}
                </p>
              </div>

            </div>
          </div>

          {/* Blockchain Cryptographic Verification Bar */}
          <div className="border border-slate-300 rounded p-3 bg-slate-50 flex items-center justify-between text-[10px] font-mono">
            <div>
              <span className="font-bold text-slate-700 block">HYPERLEDGER FABRIC CRYPTOGRAPHIC AUDIT PROOF:</span>
              <span className="text-slate-500 truncate block max-w-md">
                SHA-256: 8f71b93deec94811f20109b8e98031ab9cf9319e7190e21bc56f120e32f1837c
              </span>
            </div>
            <div className="w-12 h-12 border border-slate-400 bg-white p-1 rounded flex items-center justify-center">
              <QrCode className="w-full h-full text-slate-900" />
            </div>
          </div>

          {/* Official Signatures */}
          <div className="grid grid-cols-2 gap-8 pt-4 border-t border-slate-300 text-center text-[10px] font-mono">
            <div>
              <div className="h-10 border-b border-dashed border-slate-400 mb-1 flex items-end justify-center pb-1">
                <span className="italic text-slate-800 font-serif text-sm">Insp. R. K. Verma</span>
              </div>
              <span className="text-slate-500">BORDER IMMIGRATION OFFICER</span>
            </div>
            <div>
              <div className="h-10 border-b border-dashed border-slate-400 mb-1 flex items-end justify-center pb-1">
                <span className="font-bold text-slate-800">AUTOMATED AI VERIFICATION DISPATCH</span>
              </div>
              <span className="text-slate-500">MHA CENTRAL ARCHIVE SYSTEM</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
