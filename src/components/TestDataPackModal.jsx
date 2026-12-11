import React, { useState } from 'react';
import { X, Download, Copy, Check, FileText, Database, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { SAMPLE_DOSSIERS } from '../data/sampleDossiers';

export default function TestDataPackModal({ isOpen, onClose, onSelectCase }) {
  const [copiedId, setCopiedId] = useState(null);

  if (!isOpen) return null;

  const downloadFile = (fileName, content, mimeType = 'image/svg+xml') => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyMRZ = (mrzText, id) => {
    navigator.clipboard.writeText(mrzText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl text-[#0F1F17] border border-[#D3E0D8] overflow-hidden my-6">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#D8E5DF] flex items-center justify-between bg-[#F4F7F5]">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-[#193B2C] text-emerald-300 flex items-center justify-center">
              <Database className="w-4 h-4 text-emerald-300" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0F1F17] tracking-tight">
                NETRA AI · Test Dataset & Sample Files
              </h2>
              <p className="text-xs text-[#6E8478] font-sans">
                Sample Passports, e-Visas, Aadhaar IDs, and MRZ checksum strings for testing
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 text-[#3E5247] hover:text-[#0F1F17] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[72vh] overflow-y-auto text-xs">
          
          <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#D3E0D8] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono text-[#23533E] font-bold uppercase tracking-wider block">
                TEST DATA USAGE INSTRUCTIONS
              </span>
              <p className="text-[11px] text-[#3E5247] mt-1 leading-relaxed max-w-xl">
                Use the download buttons to save sample document and selfie SVGs to your computer to test the <strong>"Upload ID"</strong> and <strong>"Upload Selfie"</strong> file inputs, or click <strong>"Load into Scanner"</strong> to immediately evaluate the case.
              </p>
            </div>

            <div className="text-right">
              <span className="px-3 py-1.5 rounded-full bg-[#E8EFEA] text-[#193B2C] font-mono text-[11px] font-bold">
                5 Indian Scenarios
              </span>
            </div>
          </div>

          {/* Dossiers List */}
          <div className="space-y-4">
            {SAMPLE_DOSSIERS.map((d, idx) => (
              <div 
                key={d.id} 
                className="p-5 rounded-2xl bg-white border border-[#D3E0D8] hover:border-[#193B2C]/40 transition-colors space-y-3"
              >
                {/* Title & Badges */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8EFEA] pb-2.5">
                  <div className="flex items-center space-x-2">
                    <span className="w-6 h-6 rounded-full bg-[#193B2C] text-white flex items-center justify-center font-bold text-xs font-mono">
                      {idx + 1}
                    </span>
                    <div>
                      <span className="font-bold text-[#0F1F17] text-sm">{d.travellerName}</span>
                      <span className="text-xs text-[#6E8478] ml-2 font-mono">({d.docType})</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      d.isFake ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {d.tag}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#193B2C]">
                      Risk: {d.riskScore}/100
                    </span>
                  </div>
                </div>

                {/* Grid details */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono bg-[#FAF9F5] p-3 rounded-xl border border-[#E8EFEA]">
                  <div>
                    <span className="text-[#6E8478] text-[9px] block">DOC NUMBER:</span>
                    <span className="font-bold text-[#0F1F17]">{d.docNumber}</span>
                  </div>
                  <div>
                    <span className="text-[#6E8478] text-[9px] block">DATE OF BIRTH:</span>
                    <span className="text-[#0F1F17]">{d.dob}</span>
                  </div>
                  <div>
                    <span className="text-[#6E8478] text-[9px] block">EXPIRY DATE:</span>
                    <span className="text-[#0F1F17]">{d.expiryDate}</span>
                  </div>
                  <div>
                    <span className="text-[#6E8478] text-[9px] block">NATIONALITY:</span>
                    <span className="text-[#0F1F17]">{d.nationality} (India)</span>
                  </div>
                </div>

                {/* MRZ Box with 1-Click Copy */}
                <div className="relative p-2.5 rounded-xl bg-[#0C121E] text-slate-200 font-mono text-[10px] tracking-wider leading-relaxed">
                  <div className="truncate">{d.mrzLine1}</div>
                  <div className="truncate">{d.mrzLine2}</div>

                  <button
                    onClick={() => copyMRZ(`${d.mrzLine1}\n${d.mrzLine2}`, d.id)}
                    className="absolute top-2 right-2 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-[9px] font-sans flex items-center space-x-1 cursor-pointer transition-colors"
                  >
                    {copiedId === d.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-300 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-slate-400" />
                        <span>Copy MRZ</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Forensic & Biometric Summary */}
                <div className="text-[11px] text-[#3E5247] space-y-1">
                  <div>
                    <strong className="text-[#0F1F17]">Forensic Anomaly: </strong>
                    {d.forensics.summary}
                  </div>
                  <div>
                    <strong className="text-[#0F1F17]">Biometric Match: </strong>
                    {d.biometrics.summary}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E8EFEA]">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => downloadFile(`${d.id}_document.svg`, d.docSvg)}
                      className="px-3 py-1.5 rounded-full bg-white hover:bg-[#FAF9F5] border border-[#D3E0D8] text-[#0F1F17] text-xs font-semibold flex items-center space-x-1.5 cursor-pointer shadow-sm transition-all"
                    >
                      <Download className="w-3.5 h-3.5 text-[#23533E]" />
                      <span>Download ID Document</span>
                    </button>

                    <button
                      onClick={() => downloadFile(`${d.id}_selfie.svg`, d.selfieSvg)}
                      className="px-3 py-1.5 rounded-full bg-white hover:bg-[#FAF9F5] border border-[#D3E0D8] text-[#0F1F17] text-xs font-semibold flex items-center space-x-1.5 cursor-pointer shadow-sm transition-all"
                    >
                      <Download className="w-3.5 h-3.5 text-[#23533E]" />
                      <span>Download Selfie</span>
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      if (onSelectCase) onSelectCase(d);
                      onClose();
                    }}
                    className="btn-pill-dark px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer"
                  >
                    Load into Scanner →
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-[#D8E5DF] bg-[#FAF9F5] flex items-center justify-between text-xs text-[#6E8478]">
          <span>Full JSON dataset located in sample_test_data/TEST_CASES_DATASET.json</span>
          <button
            onClick={onClose}
            className="btn-pill-primary px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
          >
            Close Data Pack
          </button>
        </div>

      </div>
    </div>
  );
}
