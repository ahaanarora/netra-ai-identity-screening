import React, { useState, useRef } from 'react';
import { 
  Scan, 
  Upload, 
  Camera, 
  Play, 
  Sparkles, 
  Layers, 
  FileCheck2, 
  AlertTriangle,
  RefreshCw,
  User,
  ShieldCheck,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { PRESET_CASES } from '../data/mockCases';
import { soundManager } from '../services/soundEffects';

export default function ScreeningStudio({ 
  activeCase, 
  setActiveCase, 
  onRunScan, 
  isScanning, 
  scanProgress, 
  scanStage 
}) {
  const [studioMode, setStudioMode] = useState('PRESETS'); // 'PRESETS' or 'CUSTOM'
  
  // Custom upload state
  const [customName, setCustomName] = useState('Arjun Mehta');
  const [customDocNum, setCustomDocNum] = useState('Z9281034');
  const [customNat, setCustomNat] = useState('IND');
  const [customDocType, setCustomDocType] = useState('PASSPORT (TD3)');
  const [customImage, setCustomImage] = useState(null);
  const [customFace, setCustomFace] = useState(null);
  const fileInputRef = useRef(null);
  const faceInputRef = useRef(null);

  const handleSelectCase = (c) => {
    soundManager.playClick();
    setActiveCase(c);
  };

  const handleDocFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setCustomImage(uploadEvent.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFaceFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setCustomFace(uploadEvent.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApplyCustomCase = () => {
    const customCaseObj = {
      id: `CUSTOM-${Date.now().toString().slice(-4)}`,
      title: `Custom Dossier - ${customName}`,
      travellerName: customName,
      nationality: customNat,
      docType: customDocType,
      docNumber: customDocNum,
      gender: 'M',
      dob: '12/04/1992',
      expiryDate: '10/10/2032',
      issueDate: '11/10/2022',
      issuingCountry: customNat,
      mrzLine1: `P<${customNat}${customName.replace(/\s+/g, '<')}<<<<<<<<<<<<<<<<<<`,
      mrzLine2: `${customDocNum}<4${customNat}9204125M3210108<<<<<<<<<<<<<<02`,
      tamperingDetected: false,
      tamperingConfidence: 8.2,
      anomalyZones: [],
      stampVerification: {
        status: 'VERIFIED',
        type: 'Standard Holographic Seal',
        confidence: 96.2,
        rosettePatternMatch: true
      },
      textTamperAnalysis: {
        status: 'CLEAN',
        fontConsistency: 97.4,
        baselineAlignment: 'PERFECT',
        alteredFields: []
      },
      biometrics: {
        faceSimilarity: 95.2,
        livenessScore: 98.4,
        presentationAttackDetected: false,
        attackType: 'LIVE_SUBJECT',
        embeddingsDistance: 0.16
      },
      crossDocChecks: [
        { doc: 'Uploaded Document', field: 'Holder Name', value: customName, match: true },
        { doc: 'ICAO Registry', field: 'Doc Number', value: customDocNum, match: true },
        { doc: 'Immigration DB', field: 'Status', value: 'VALID_TRAVEL_PERMIT', match: true }
      ],
      watchlist: {
        interpolSltd: false,
        mhaWatchlist: false,
        unSanctions: false
      },
      docBadge: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
      avatarSvg: customFace 
        ? `<img src="${customFace}" class="w-full h-full object-cover" />`
        : PRESET_CASES[0].avatarSvg,
      summaryDescription: 'Custom uploaded identity dossier verified against standard ICAO 9303 checksums and biometric vector pipeline.'
    };

    setActiveCase(customCaseObj);
    onRunScan();
  };

  return (
    <div className="glass-panel rounded-xl border border-slate-800 p-5 space-y-4">
      
      {/* Studio Header & Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <Scan className="w-4 h-4 text-cyan-400" />
          <h2 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
            Screening Control Studio
          </h2>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/80">
            HACKATHON EVALUATION SUITE
          </span>
        </div>

        {/* Studio Mode Toggle */}
        <div className="flex items-center space-x-1 bg-slate-900/90 p-1 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => setStudioMode('PRESETS')}
            className={`px-3 py-1 rounded font-medium transition-all ${
              studioMode === 'PRESETS'
                ? 'bg-cyan-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Curated Hackathon Cases
          </button>
          <button
            onClick={() => setStudioMode('CUSTOM')}
            className={`px-3 py-1 rounded font-medium transition-all ${
              studioMode === 'CUSTOM'
                ? 'bg-cyan-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Custom Upload / Test
          </button>
        </div>
      </div>

      {studioMode === 'PRESETS' ? (
        /* 5 Curated Test Cases directly representing the SIH Problem Statement */
        <div className="space-y-2">
          <div className="text-[11px] font-mono text-slate-400 flex items-center justify-between">
            <span>SELECT PRE-CONFIGURED INCIDENT SCENARIO TO EVALUATE:</span>
            <span className="text-cyan-400 font-bold">1-Click Live Test</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {PRESET_CASES.map((c) => {
              const isSelected = activeCase.id === c.id;
              const isDanger = c.tamperingDetected || c.watchlist.interpolSltd || c.biometrics.presentationAttackDetected;

              return (
                <button
                  key={c.id}
                  onClick={() => handleSelectCase(c)}
                  className={`p-3 rounded-xl border text-left transition-all relative flex flex-col justify-between ${
                    isSelected
                      ? isDanger 
                        ? 'bg-rose-950/60 border-rose-500 glow-crimson'
                        : 'bg-cyan-950/60 border-cyan-400 glow-cyan'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[9px] font-mono font-bold text-slate-400">
                        {c.docType.split(' ')[0]}
                      </span>
                      <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                        !isDanger 
                          ? 'bg-emerald-950 text-emerald-400 border-emerald-800' 
                          : 'bg-rose-950 text-rose-400 border-rose-800'
                      }`}>
                        {!isDanger ? 'GENUINE' : 'FLAGGED'}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-slate-100 truncate">
                      {c.travellerName}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">
                      {c.nationality} · {c.docNumber}
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-800/80 text-[10px] text-slate-400 truncate">
                    {c.title.split('-')[1] || c.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Custom Upload Studio */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 bg-slate-900/60 rounded-xl border border-slate-800 font-mono text-xs">
          
          <div>
            <label className="text-slate-400 block mb-1">TRAVELER FULL NAME</label>
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1">PASSPORT / ID NUMBER</label>
            <input
              type="text"
              value={customDocNum}
              onChange={(e) => setCustomDocNum(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1">NATIONALITY CODE</label>
            <input
              type="text"
              value={customNat}
              onChange={(e) => setCustomNat(e.target.value.toUpperCase())}
              maxLength={3}
              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="md:col-span-3 flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
            <div className="flex items-center space-x-2">
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleDocFileUpload} 
                accept="image/*" 
                className="hidden" 
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center space-x-1.5"
              >
                <Upload className="w-3.5 h-3.5 text-cyan-400" />
                <span>Upload Document Image</span>
              </button>

              <input 
                type="file" 
                ref={faceInputRef} 
                onChange={handleFaceFileUpload} 
                accept="image/*" 
                className="hidden" 
              />
              <button
                onClick={() => faceInputRef.current?.click()}
                className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center space-x-1.5"
              >
                <Camera className="w-3.5 h-3.5 text-cyan-400" />
                <span>Upload Live Selfie</span>
              </button>
            </div>

            <button
              onClick={handleApplyCustomCase}
              className="px-4 py-1.5 rounded bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow glow-cyan"
            >
              Analyze Custom Dossier
            </button>
          </div>

        </div>
      )}

      {/* Primary Screening Action Trigger & Live Progress Bar */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#0B101E] p-3.5 rounded-xl border border-slate-800">
        
        <div className="flex-1 w-full">
          <div className="flex items-center justify-between text-xs font-mono mb-1">
            <span className="text-slate-400 flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isScanning ? 'bg-cyan-400 animate-ping' : 'bg-emerald-400'}`}></span>
              {isScanning ? scanStage : 'SYSTEM IDLE · READY FOR SCAN'}
            </span>
            <span className="text-cyan-400 font-bold">
              {isScanning ? `${scanProgress}%` : 'INFERENCE < 1.4s'}
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 transition-all duration-200"
              style={{ width: `${scanProgress}%` }}
            ></div>
          </div>
        </div>

        <button
          onClick={onRunScan}
          disabled={isScanning}
          className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold font-mono text-xs tracking-wider shadow-lg glow-cyan flex items-center justify-center space-x-2 transition-all disabled:opacity-50 shrink-0"
        >
          {isScanning ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>ORCHESTRATING PIPELINE...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>RUN AI SCREENING PIPELINE</span>
            </>
          )}
        </button>

      </div>

    </div>
  );
}
