import React, { useRef, useState } from 'react';
import { Play, RefreshCw, Upload, Camera, Check } from 'lucide-react';
import { PRESET_CASES } from '../data/mockCases';

export default function CaseSelector({ 
  activeCase, 
  setActiveCase, 
  onRunScan, 
  isScanning, 
  scanProgress 
}) {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [customName, setCustomName] = useState('Ananya Sen');
  const [customDocNum, setCustomDocNum] = useState('T8194021');
  const [customCountry, setCustomCountry] = useState('IND');
  const fileInputRef = useRef(null);

  const handleCustomUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const customCase = {
          ...PRESET_CASES[0],
          id: `CUSTOM-${Date.now().toString().slice(-4)}`,
          title: `Custom Upload (${customName})`,
          travellerName: customName,
          docNumber: customDocNum,
          nationality: customCountry,
          issuingCountry: customCountry,
          avatarSvg: `<img src="${event.target.result}" class="w-full h-full object-cover rounded" />`,
          summaryDescription: 'Custom uploaded document evaluated under real-time multimodal optical forensics.'
        };
        setActiveCase(customCase);
        setShowUploadModal(false);
        onRunScan();
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-3 mb-6">
      
      {/* Label and Pipeline Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-wider">
            EVALUATION DOSSIERS
          </span>
          <span className="text-[11px] text-slate-600 font-mono">/</span>
          <span className="text-[11px] text-slate-400 font-sans">
            Select a verified or tampered document to run diagnostics
          </span>
        </div>

        {/* Primary Action Button */}
        <button
          onClick={onRunScan}
          disabled={isScanning}
          className="flex items-center justify-center space-x-2 px-4 py-2 rounded-lg bg-white hover:bg-slate-200 text-slate-950 font-medium text-xs transition-colors disabled:opacity-50 shadow-sm"
        >
          {isScanning ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-slate-950" />
              <span>Analyzing Pipeline ({scanProgress}%)...</span>
            </>
          ) : (
            <>
              <Play className="w-3 h-3 fill-slate-950 text-slate-950" />
              <span>Run AI Diagnostics</span>
            </>
          )}
        </button>
      </div>

      {/* Sleek Segmented Case List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
        {PRESET_CASES.map((c) => {
          const isSelected = activeCase.id === c.id;
          const isFlagged = c.tamperingDetected || c.watchlist.interpolSltd || c.biometrics.presentationAttackDetected;

          return (
            <button
              key={c.id}
              onClick={() => setActiveCase(c)}
              className={`p-3 rounded-lg border text-left transition-all relative ${
                isSelected
                  ? 'bg-[#151B27] border-white/30 shadow-sm'
                  : 'bg-[#0E121B] border-white/[0.06] hover:border-white/15'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono text-slate-500 uppercase">
                  {c.docType.split(' ')[0]} · {c.nationality}
                </span>
                <span className={`w-1.5 h-1.5 rounded-full ${
                  !isFlagged ? 'bg-emerald-400' : 'bg-rose-500'
                }`}></span>
              </div>

              <div className="text-xs font-semibold text-white truncate">
                {c.travellerName}
              </div>

              <div className="text-[11px] text-slate-400 truncate mt-0.5">
                {!isFlagged ? 'Genuine Document' : c.title.split('-')[1] || 'Anomaly Flagged'}
              </div>
            </button>
          );
        })}
      </div>

    </div>
  );
}
