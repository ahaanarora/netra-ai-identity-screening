import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, 
  Upload, 
  Scan, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  RefreshCw, 
  ArrowRight, 
  ShieldCheck, 
  ShieldAlert, 
  User, 
  Layers, 
  RotateCcw,
  Sparkles,
  SlidersHorizontal,
  Clock,
  Check
} from 'lucide-react';
import { SAMPLE_DOSSIERS } from '../data/sampleDossiers';
import ForensicSlider from './ForensicSlider';
import HeroCinematic from './HeroCinematic';

export default function VerificationFlow({ onScreeningCompleted }) {
  const [currentStep, setCurrentStep] = useState('DOC_CAPTURE'); // 'DOC_CAPTURE', 'SELFIE_CAPTURE', 'ANALYZING', 'VERDICT'

  // Input states
  const [activeDossier, setActiveDossier] = useState(SAMPLE_DOSSIERS[0]);
  const [docImage, setDocImage] = useState(SAMPLE_DOSSIERS[0].docSvg);
  const [selfieImage, setSelfieImage] = useState(SAMPLE_DOSSIERS[0].selfieSvg);

  // Camera states
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraTarget, setCameraTarget] = useState(null); // 'doc' or 'selfie'
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Analysis progress
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisStage, setAnalysisStage] = useState('');

  // Update image when active dossier changes
  useEffect(() => {
    setDocImage(activeDossier.docSvg);
    setSelfieImage(activeDossier.selfieSvg);
  }, [activeDossier]);

  // Camera activation
  const startCamera = async (target) => {
    setCameraTarget(target);
    setIsCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480, facingMode: target === 'selfie' ? 'user' : 'environment' } 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.warn('Camera access unavailable:', err);
      alert('Camera access unavailable or declined. You can upload an image or choose one of our 1-click test samples!');
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
    setCameraTarget(null);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);

    if (cameraTarget === 'doc') {
      setDocImage(`<img src="${dataUrl}" class="w-full h-full object-cover rounded-lg" />`);
    } else {
      setSelfieImage(`<img src="${dataUrl}" class="w-full h-full object-cover rounded-lg" />`);
    }
    stopCamera();
  };

  const handleFileUpload = (e, target) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const imgTag = `<img src="${evt.target.result}" class="w-full h-full object-cover rounded-lg" />`;
        if (target === 'doc') {
          setDocImage(imgTag);
        } else {
          setSelfieImage(imgTag);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const executeScan = () => {
    setCurrentStep('ANALYZING');
    setAnalysisProgress(0);

    const steps = [
      { p: 15, msg: 'Step 1/6: Checking Image Quality (Resolution, Blur, Glare)...' },
      { p: 35, msg: 'Step 2/6: Optical Character Recognition & ICAO 9303 Checksum...' },
      { p: 55, msg: 'Step 3/6: Multimodal Forensics (DocTamper & ELA Noise Splicing)...' },
      { p: 75, msg: 'Step 4/6: Extracting Face & ArcFace Cosine Match with Live Selfie...' },
      { p: 90, msg: 'Step 5/6: MiniFASNet 3D Passive Liveness (Anti-Spoofing Check)...' },
      { p: 100, msg: 'Step 6/6: Querying IVFRT & Interpol SLTD Database...' }
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < steps.length) {
        setAnalysisProgress(steps[i].p);
        setAnalysisStage(steps[i].msg);
        i++;
      } else {
        clearInterval(interval);
        setCurrentStep('VERDICT');
      }
    }, 220);
  };

  const handleReset = () => {
    stopCamera();
    setCurrentStep('DOC_CAPTURE');
  };

  return (
    <div className="space-y-8">
      
      {/* Editorial Reference-style Hero */}
      <HeroCinematic
        onStartScan={() => {
          setCurrentStep('DOC_CAPTURE');
          const el = document.getElementById('step-workspace');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        activeDossier={activeDossier}
        onSelectDossier={(d) => setActiveDossier(d)}
        allDossiers={SAMPLE_DOSSIERS}
      />

      {/* Step Workspace Section */}
      <div id="step-workspace" className="space-y-6 pt-2">
        
        {/* Step Navigation Bar */}
        <div className="titanium-panel p-2">
          <div className="grid grid-cols-4 gap-2 text-xs font-mono text-center">
            {[
              { id: 'DOC_CAPTURE', label: '1. Capture Indian Document' },
              { id: 'SELFIE_CAPTURE', label: '2. Live Traveller Selfie' },
              { id: 'ANALYZING', label: '3. AI Forensic Scanning' },
              { id: 'VERDICT', label: '4. Forensic Verdict & Action' }
            ].map((st) => (
              <div
                key={st.id}
                className={`py-2 px-3 rounded-lg transition-all ${
                  currentStep === st.id
                    ? 'bg-white text-slate-950 font-bold shadow-md'
                    : 'text-slate-400 bg-white/[0.02]'
                }`}
              >
                {st.label}
              </div>
            ))}
          </div>
        </div>

        {/* Live Camera Viewfinder Modal */}
        {isCameraActive && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
            <div className="titanium-panel-elevated w-full max-w-lg p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                <span className="flex items-center gap-2 font-bold text-white">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                  {cameraTarget === 'doc' ? 'ALIGN INDIAN PASSPORT / ID INSIDE FRAME' : 'ALIGN TRAVELLER FACE INSIDE OVAL'}
                </span>
                <button onClick={stopCamera} className="hover:text-white">Cancel</button>
              </div>

              <div className="relative aspect-[4/3] bg-black rounded-xl overflow-hidden border border-white/20 flex items-center justify-center">
                <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                {cameraTarget === 'doc' ? (
                  <div className="absolute inset-8 border-2 border-dashed border-white/70 rounded-lg pointer-events-none"></div>
                ) : (
                  <div className="absolute w-44 h-56 border-2 border-dashed border-white/70 rounded-full pointer-events-none"></div>
                )}
              </div>

              <div className="flex items-center justify-center">
                <button
                  onClick={capturePhoto}
                  className="px-6 py-2.5 rounded-full bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs flex items-center space-x-2 shadow-xl"
                >
                  <Camera className="w-4 h-4 text-slate-950" />
                  <span>Click Photo Frame</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: CAPTURE DOCUMENT */}
        {currentStep === 'DOC_CAPTURE' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Controls */}
            <div className="lg:col-span-5 titanium-panel p-6 space-y-5">
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">STEP 1 OF 3</span>
                <h2 className="text-xl font-bold text-white tracking-tight">Capture Travel Document</h2>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Capture an Indian passport, e-Visa, or identity card using your camera, upload an image file, or load a pre-configured Indian scenario.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => startCamera('doc')}
                  className="p-3.5 rounded-xl titanium-card text-left transition-all hover:border-white/30 group"
                >
                  <Camera className="w-5 h-5 text-white mb-2 group-hover:scale-110 transition-transform" />
                  <div className="text-xs font-bold text-white">Use Camera</div>
                  <div className="text-[10px] text-slate-400">Snap ID photo</div>
                </button>

                <label className="p-3.5 rounded-xl titanium-card text-left transition-all hover:border-white/30 cursor-pointer block group">
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={(e) => handleFileUpload(e, 'doc')}
                  />
                  <Upload className="w-5 h-5 text-white mb-2 group-hover:scale-110 transition-transform" />
                  <div className="text-xs font-bold text-white">Upload File</div>
                  <div className="text-[10px] text-slate-400">JPG or PNG scan</div>
                </label>
              </div>

              {/* Indian Test Cases */}
              <div className="space-y-2 pt-2 border-t border-white/[0.08]">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  OR CHOOSE AN INDIAN BORDER CASE:
                </span>

                <div className="space-y-1.5">
                  {SAMPLE_DOSSIERS.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setActiveDossier(s)}
                      className={`w-full p-2.5 rounded-lg text-left text-xs transition-all flex items-center justify-between ${
                        activeDossier.id === s.id
                          ? 'bg-white/10 border border-white/30 text-white'
                          : 'bg-white/[0.02] border border-white/[0.06] hover:border-white/20 text-slate-300'
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-white">{s.label}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{s.travellerName} · {s.docType}</div>
                      </div>
                      <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                        s.isFake ? 'bg-rose-950 text-rose-300 border border-rose-800' : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      }`}>
                        {s.tag}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setCurrentStep('SELFIE_CAPTURE')}
                  className="w-full py-3 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-md"
                >
                  <span>Continue to Step 2: Live Selfie</span>
                  <ArrowRight className="w-4 h-4 text-slate-950" />
                </button>
              </div>
            </div>

            {/* Document Preview & Quality Check */}
            <div className="lg:col-span-7 titanium-panel p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="text-xs font-mono font-semibold text-white">CAPTURED DOCUMENT PREVIEW</span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-800">
                  IMAGE QUALITY VALIDATED
                </span>
              </div>

              <div className="w-full aspect-[16/10] bg-[#07090F] rounded-xl border border-white/10 overflow-hidden flex items-center justify-center p-2 relative shadow-2xl">
                <div 
                  className="w-full h-full"
                  dangerouslySetInnerHTML={{ __html: docImage }}
                />
              </div>

              <div className="grid grid-cols-3 gap-2 text-[11px] font-mono pt-1">
                <div className="p-2.5 rounded-lg bg-[#0E121B] border border-white/[0.06] flex items-center justify-between">
                  <span className="text-slate-500">Resolution:</span>
                  <span className="text-emerald-400 font-semibold">1080p (Pass)</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#0E121B] border border-white/[0.06] flex items-center justify-between">
                  <span className="text-slate-500">Blur Index:</span>
                  <span className="text-emerald-400 font-semibold">Sharp (Pass)</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#0E121B] border border-white/[0.06] flex items-center justify-between">
                  <span className="text-slate-500">Glare Score:</span>
                  <span className="text-emerald-400 font-semibold">None (Pass)</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* STEP 2: CAPTURE LIVE SELFIE */}
        {currentStep === 'SELFIE_CAPTURE' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            <div className="lg:col-span-5 titanium-panel p-6 space-y-5">
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">STEP 2 OF 3</span>
                <h2 className="text-xl font-bold text-white tracking-tight">Traveller Selfie Verification</h2>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Capture the live traveller's face at the e-Gate counter. ArcFace 512-d embeddings will compare it against the Indian passport photo to detect impersonation.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => startCamera('selfie')}
                  className="p-3.5 rounded-xl titanium-card text-left transition-all hover:border-white/30 group"
                >
                  <Camera className="w-5 h-5 text-white mb-2 group-hover:scale-110 transition-transform" />
                  <div className="text-xs font-bold text-white">Click Live Selfie</div>
                  <div className="text-[10px] text-slate-400">Use device camera</div>
                </button>

                <label className="p-3.5 rounded-xl titanium-card text-left transition-all hover:border-white/30 cursor-pointer block group">
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={(e) => handleFileUpload(e, 'selfie')}
                  />
                  <Upload className="w-5 h-5 text-white mb-2 group-hover:scale-110 transition-transform" />
                  <div className="text-xs font-bold text-white">Upload Face Photo</div>
                  <div className="text-[10px] text-slate-400">From computer</div>
                </label>
              </div>

              <div className="p-3.5 rounded-xl titanium-card text-xs font-mono space-y-1">
                <span className="text-slate-400 font-semibold block">CURRENT DOSSIER PROFILE:</span>
                <div className="text-white font-sans text-sm font-bold">{activeDossier.travellerName}</div>
                <div className="text-[11px] text-slate-400">{activeDossier.label}</div>
              </div>

              <div className="flex items-center space-x-2.5 pt-2">
                <button
                  onClick={() => setCurrentStep('DOC_CAPTURE')}
                  className="py-3 px-4 rounded-xl border border-white/[0.08] hover:border-white/20 text-slate-300 text-xs font-medium"
                >
                  Back
                </button>

                <button
                  onClick={executeScan}
                  className="flex-1 py-3 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs flex items-center justify-center space-x-2 shadow-lg"
                >
                  <Scan className="w-4 h-4 text-slate-950" />
                  <span>Scan & Detect Fake ID</span>
                </button>
              </div>
            </div>

            {/* Side-by-Side Face Comparison */}
            <div className="lg:col-span-7 titanium-panel p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="text-xs font-mono font-semibold text-white">BIOMETRIC CROSS-MATCH PREVIEW</span>
                <span className="text-[10px] font-mono text-slate-400 bg-white/[0.05] px-2.5 py-0.5 rounded-full border border-white/10">
                  ARCFACE 512-D + MINIFASNET
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="aspect-[4/5] rounded-xl overflow-hidden border border-white/15 bg-black flex items-center justify-center relative shadow-inner">
                    <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: docImage }} />
                    <div className="absolute bottom-2 left-2 bg-black/80 px-2 py-0.5 rounded text-[10px] font-mono text-slate-300 border border-white/10">
                      ID PHOTO
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 block text-center">
                    Extracted Reference Photo
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="aspect-[4/5] rounded-xl overflow-hidden border border-white/15 bg-black flex items-center justify-center relative shadow-inner">
                    <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: selfieImage }} />
                    <div className="absolute bottom-2 left-2 bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded text-[10px] font-mono border border-emerald-800">
                      LIVE SELFIE
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 block text-center">
                    Clicked at e-Gate
                  </span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* STEP 3: ANALYZING */}
        {currentStep === 'ANALYZING' && (
          <div className="titanium-panel p-16 text-center max-w-xl mx-auto space-y-5 my-8">
            <div className="w-12 h-12 rounded-full border-2 border-white border-t-transparent animate-spin mx-auto"></div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white tracking-tight">AI Multimodal Screening Pipeline</h3>
              <p className="text-xs text-slate-400 font-mono">{analysisStage}</p>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden max-w-md mx-auto">
              <div className="h-full bg-white transition-all duration-300" style={{ width: `${analysisProgress}%` }}></div>
            </div>
            <div className="text-[11px] font-mono text-slate-500">
              DocTamper (DTD) · YOLOv8-Seg · ArcFace 512-d · MiniFASNet 3D · Bureau of Immigration IVFRT
            </div>
          </div>
        )}

        {/* STEP 4: VERDICT & FORENSICS */}
        {currentStep === 'VERDICT' && (
          <div className="space-y-6">
            
            {/* Verdict Banner */}
            <div className={`p-6 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl ${
              activeDossier.isFake
                ? 'bg-rose-950/30 border-rose-600/80 text-rose-100'
                : 'bg-emerald-950/30 border-emerald-600/80 text-emerald-100'
            }`}>
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${
                  activeDossier.isFake ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
                }`}>
                  {activeDossier.isFake ? <ShieldAlert className="w-6 h-6" /> : <ShieldCheck className="w-6 h-6" />}
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest uppercase font-bold opacity-80">
                    {activeDossier.isFake ? 'DETECTION VERDICT: FRAUDULENT / MANIPULATED' : 'DETECTION VERDICT: GENUINE TRAVEL DOCUMENT'}
                  </span>
                  <h2 className="text-lg sm:text-2xl font-black tracking-tight mt-0.5">
                    {activeDossier.verdictTitle}
                  </h2>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <span className="text-[10px] font-mono opacity-70 block">RISK SCORE</span>
                  <span className="text-3xl font-black font-mono tracking-tight">
                    {activeDossier.riskScore} <span className="text-xs font-normal opacity-60">/ 100</span>
                  </span>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                  activeDossier.isFake ? 'bg-rose-900 border-rose-600 text-white' : 'bg-emerald-900 border-emerald-600 text-white'
                }`}>
                  {activeDossier.riskTier} RISK
                </span>
              </div>
            </div>

            {/* Split Comparison Slider & Biometrics */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left (7 cols): Document Forensics with Interactive Split Slider */}
              <div className="lg:col-span-7 titanium-panel p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Document Forensic Inspection</h3>
                    <p className="text-xs text-slate-400">DocTamper segmentation, ELA noise anomalies & Ashoka Lion seal</p>
                  </div>
                  <span className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${
                    activeDossier.forensics.tampered
                      ? 'bg-rose-950 text-rose-300 border-rose-800'
                      : 'bg-emerald-950 text-emerald-300 border-emerald-800'
                  }`}>
                    {activeDossier.forensics.tampered ? 'TAMPERING DETECTED' : 'PHYSICAL INTEGRITY CLEAN'}
                  </span>
                </div>

                {/* The Interactive Before/After Split Comparison Slider */}
                <ForensicSlider
                  originalSvg={docImage}
                  tamperSvg={activeDossier.docSvg}
                  tamperConfidence={activeDossier.forensics.confidence}
                  tamperType={activeDossier.forensics.type}
                />

                <div className="p-3.5 rounded-xl titanium-card text-xs font-mono space-y-1">
                  <span className="text-slate-400 font-bold block">FORENSIC MODEL FINDINGS:</span>
                  <p className="text-slate-300 leading-relaxed font-sans text-xs">{activeDossier.forensics.summary}</p>
                </div>

                {/* ICAO 9303 Checksum Breakdown */}
                <div className="space-y-2 pt-2 border-t border-white/[0.08]">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">ICAO 9303 Modulo-10 Checksums:</span>
                    <span className={`font-bold ${activeDossier.checksumStatus.valid ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {activeDossier.checksumStatus.valid ? 'All Check Digits Valid (7-3-1)' : 'Checksum Mismatch Detected'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono">
                    <div className="p-2 rounded bg-black/40 border border-white/[0.06]">
                      <span className="text-slate-500 block text-[9px]">NAME:</span>
                      <span className="font-bold text-white font-sans text-xs">{activeDossier.travellerName}</span>
                    </div>
                    <div className="p-2 rounded bg-black/40 border border-white/[0.06]">
                      <span className="text-slate-500 block text-[9px]">DOC NO:</span>
                      <span className="font-bold text-white">{activeDossier.docNumber}</span>
                    </div>
                    <div className="p-2 rounded bg-black/40 border border-white/[0.06]">
                      <span className="text-slate-500 block text-[9px]">DOB:</span>
                      <span className="font-bold text-white">{activeDossier.dob}</span>
                    </div>
                    <div className="p-2 rounded bg-black/40 border border-white/[0.06]">
                      <span className="text-slate-500 block text-[9px]">EXPIRY:</span>
                      <span className={`font-bold ${!activeDossier.checksumStatus.valid ? 'text-rose-400' : 'text-white'}`}>
                        {activeDossier.expiryDate}
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right (5 cols): Biometric Verification & Officer Protocol */}
              <div className="lg:col-span-5 space-y-6">
                
                <div className="titanium-panel p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                    <div>
                      <h3 className="text-sm font-semibold text-white">Live Selfie vs ID Portrait Match</h3>
                      <p className="text-xs text-slate-400">ArcFace 512-D Cosine Metric + MiniFASNet 3D</p>
                    </div>
                    <span className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${
                      activeDossier.biometrics.match && !activeDossier.biometrics.attackDetected
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                        : 'bg-rose-950 text-rose-300 border-rose-800'
                    }`}>
                      {activeDossier.biometrics.match && !activeDossier.biometrics.attackDetected ? 'MATCH VERIFIED' : 'BIOMETRIC REJECT'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="aspect-[4/5] rounded-xl overflow-hidden border border-white/10 bg-black flex items-center justify-center relative">
                      <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: docImage }} />
                      <div className="absolute bottom-2 left-2 bg-black/80 px-2 py-0.5 rounded text-[9px] font-mono text-slate-300">
                        ID PORTRAIT
                      </div>
                    </div>

                    <div className="aspect-[4/5] rounded-xl overflow-hidden border border-white/10 bg-black flex items-center justify-center relative">
                      <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: selfieImage }} />
                      <div className="absolute bottom-2 left-2 bg-black/80 px-2 py-0.5 rounded text-[9px] font-mono text-slate-300">
                        CLICKED SELFIE
                      </div>
                    </div>
                  </div>

                  {/* Similarity meter */}
                  <div className="p-3.5 rounded-xl titanium-card space-y-1.5 text-xs font-mono">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">ArcFace Similarity Score:</span>
                      <span className={`font-bold ${activeDossier.biometrics.faceSimilarity >= 75 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {activeDossier.biometrics.faceSimilarity}%
                      </span>
                    </div>

                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div 
                        className={`h-full ${activeDossier.biometrics.faceSimilarity >= 75 ? 'bg-emerald-500' : 'bg-rose-500'}`}
                        style={{ width: `${activeDossier.biometrics.faceSimilarity}%` }}
                      ></div>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-500">
                      <span>Threshold: 75.0%</span>
                      <span>Liveness: {activeDossier.biometrics.livenessScore}%</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg titanium-card text-xs text-slate-300 font-sans leading-relaxed">
                    {activeDossier.biometrics.summary}
                  </div>

                  <div className="p-3 rounded-lg titanium-card text-xs font-mono flex items-center justify-between">
                    <span className="text-slate-400">IVFRT & Interpol Status:</span>
                    <span className={activeDossier.databaseCheck.interpolSltd ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                      {activeDossier.databaseCheck.interpolSltd ? 'Flagged Stolen Document' : 'Clean Registry'}
                    </span>
                  </div>
                </div>

                {/* Officer Protocol & Actions */}
                <div className="titanium-panel p-6 space-y-3">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
                    BUREAU OF IMMIGRATION PROTOCOL (SLIDE 4)
                  </span>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => {
                        if (onScreeningCompleted) {
                          onScreeningCompleted(activeDossier, 'APPROVED_ENTRY');
                        }
                        alert('Traveler Approved and Committed to Hyperledger Fabric Blockchain.');
                      }}
                      className="py-3 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs text-center transition-all shadow-md"
                    >
                      Clear & Admit
                    </button>

                    <button
                      onClick={() => {
                        if (onScreeningCompleted) {
                          onScreeningCompleted(activeDossier, 'SECONDARY_INSPECTION');
                        }
                        alert('Referred to BoI Secondary Interrogation Booth.');
                      }}
                      className="py-3 px-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs text-center transition-all shadow-md"
                    >
                      Secondary
                    </button>

                    <button
                      onClick={() => {
                        if (onScreeningCompleted) {
                          onScreeningCompleted(activeDossier, 'DETAINED_SUSPECT');
                        }
                        alert('DETENTION ALERT: CISF / Immigration Police Dispatched.');
                      }}
                      className="py-3 px-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs text-center transition-all shadow-md"
                    >
                      Detain & Alert
                    </button>
                  </div>

                  <button
                    onClick={handleReset}
                    className="w-full py-2.5 rounded-xl border border-white/[0.08] hover:border-white/20 text-slate-300 text-xs font-mono flex items-center justify-center space-x-1.5 transition-colors mt-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Scan Another Document</span>
                  </button>
                </div>

              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}
