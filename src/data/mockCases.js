/**
 * Comprehensive Dataset for Hacknova AI Document Screening System
 * Problem Statement 26188: AI Based Fake Identity And Document Screening System
 */

export const PRESET_CASES = [
  {
    id: 'CASE-IND-2026-001',
    title: 'Authentic Indian Passport',
    travellerName: 'Rajesh V. Sharma',
    nationality: 'IND',
    docType: 'PASSPORT (TD3)',
    docNumber: 'M8492019',
    gender: 'M',
    dob: '15/08/1990',
    expiryDate: '15/11/2029',
    issueDate: '16/11/2019',
    issuingCountry: 'IND',
    mrzLine1: 'P<INDSHARMA<<RAJESH<V<<<<<<<<<<<<<<<<<<<<<<<',
    mrzLine2: 'M8492019<8IND9008154M2911158<<<<<<<<<<<<<<06',
    
    // Forensics
    tamperingDetected: false,
    tamperingConfidence: 4,
    anomalyZones: [],
    stampVerification: {
      status: 'VERIFIED',
      type: 'Official National Emblem Embossed Seal',
      confidence: 99.1,
      rosettePatternMatch: true
    },
    textTamperAnalysis: {
      status: 'CLEAN',
      fontConsistency: 99.4,
      baselineAlignment: 'PERFECT',
      alteredFields: []
    },
    
    // Biometrics
    biometrics: {
      faceSimilarity: 97.4,
      livenessScore: 99.6,
      presentationAttackDetected: false,
      attackType: 'NONE (LIVE_SUBJECT)',
      embeddingsDistance: 0.12
    },
    
    // Cross document
    crossDocChecks: [
      { doc: 'Passport (IND)', field: 'Full Name', value: 'RAJESH V. SHARMA', match: true },
      { doc: 'e-Visa Entry Permit', field: 'Full Name', value: 'RAJESH V. SHARMA', match: true },
      { doc: 'National DB (UIDAI)', field: 'DOB', value: '15/08/1990', match: true },
      { doc: 'Immigration Registry', field: 'Flight Ticket', value: 'AI-102 (DEL->LHR)', match: true }
    ],
    
    // Watchlist
    watchlist: {
      interpolSltd: false,
      mhaWatchlist: false,
      unSanctions: false
    },

    // Visual styles for realistic synthetic rendering
    docBadge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    avatarSvg: `
      <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="120" height="140" fill="#1e293b"/>
        <!-- Background gradient -->
        <circle cx="60" cy="55" r="32" fill="#d97706" opacity="0.15"/>
        <!-- Head -->
        <circle cx="60" cy="50" r="26" fill="#f59e0b" opacity="0.9"/>
        <!-- Hair -->
        <path d="M34 46 C34 30, 86 30, 86 46 C80 34, 40 34, 34 46 Z" fill="#1e1b4b"/>
        <!-- Eyes -->
        <circle cx="50" cy="48" r="3" fill="#0f172a"/>
        <circle cx="70" cy="48" r="3" fill="#0f172a"/>
        <!-- Eyebrows -->
        <path d="M45 42 Q50 40 55 42" stroke="#1e1b4b" stroke-width="2" fill="none"/>
        <path d="M65 42 Q70 40 75 42" stroke="#1e1b4b" stroke-width="2" fill="none"/>
        <!-- Smile -->
        <path d="M52 62 Q60 68 68 62" stroke="#0f172a" stroke-width="2" stroke-linecap="round" fill="none"/>
        <!-- Shoulders / Suit -->
        <path d="M20 140 C20 95, 100 95, 100 140 Z" fill="#1e293b"/>
        <path d="M42 105 L60 140 L78 105 Z" fill="#ffffff"/>
        <path d="M57 115 L60 140 L63 115 Z" fill="#0284c7"/>
      </svg>
    `,
    summaryDescription: 'Standard issue Indian Passport. All ICAO 9303 checksums, security guilloche patterns, and biometric live match confirmed.'
  },

  {
    id: 'CASE-GBR-2026-002',
    title: 'UK Passport - Spliced Photo Replacement',
    travellerName: 'Elena Rostova',
    nationality: 'GBR',
    docType: 'PASSPORT (TD3)',
    docNumber: '92841029',
    gender: 'F',
    dob: '22/04/1993',
    expiryDate: '10/05/2031',
    issueDate: '11/05/2021',
    issuingCountry: 'GBR',
    mrzLine1: 'P<GBRROSTOVA<<ELENA<<<<<<<<<<<<<<<<<<<<<<<<<',
    mrzLine2: '92841029<1GBR9304226F3105105<<<<<<<<<<<<<<02',

    // Forensics - Heavy Photo Tampering Detected
    tamperingDetected: true,
    tamperingConfidence: 96.8,
    anomalyZones: [
      { x: 0.05, y: 0.22, w: 0.32, h: 0.58, type: 'PHOTO_REPLACEMENT_SPLICING', label: 'Spliced Portrait Patch (ELA Anomaly 96.8%)' }
    ],
    stampVerification: {
      status: 'SUSPICIOUS',
      type: 'Embossed Crown Seal',
      confidence: 42.5,
      rosettePatternMatch: false
    },
    textTamperAnalysis: {
      status: 'SUSPICIOUS',
      fontConsistency: 81.2,
      baselineAlignment: 'MINOR_JITTER',
      alteredFields: ['Portrait Microprint Margin']
    },

    // Biometrics - Severe Impersonation Mismatch
    biometrics: {
      faceSimilarity: 28.4,
      livenessScore: 98.2,
      presentationAttackDetected: false,
      attackType: 'LIVE_IMPERSONATOR',
      embeddingsDistance: 0.88
    },

    // Cross document
    crossDocChecks: [
      { doc: 'Passport (GBR)', field: 'Doc Number', value: '92841029', match: true },
      { doc: 'Interpol SLTD', field: 'Status', value: 'FLAGGED_STOLEN_BLANK', match: false },
      { doc: 'Schengen DB', field: 'Registered Face ID', value: 'FACE_VEC_77194 (MISMATCH)', match: false }
    ],

    // Watchlist
    watchlist: {
      interpolSltd: true,
      mhaWatchlist: true,
      unSanctions: false
    },

    docBadge: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    avatarSvg: `
      <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="120" height="140" fill="#0f172a"/>
        <circle cx="60" cy="50" r="24" fill="#fbbf24" opacity="0.9"/>
        <!-- Hair -->
        <path d="M28 42 C28 20, 92 20, 92 42 C92 75, 84 88, 84 88 C84 88, 76 65, 60 65 C44 65, 36 88, 36 88 C36 88, 28 75, 28 42 Z" fill="#b45309"/>
        <!-- Eyes -->
        <circle cx="51" cy="48" r="3" fill="#0f172a"/>
        <circle cx="69" cy="48" r="3" fill="#0f172a"/>
        <path d="M54 62 Q60 66 66 62" stroke="#dc2626" stroke-width="2" fill="none"/>
        <!-- Clothes -->
        <path d="M25 140 C25 100, 95 100, 95 140 Z" fill="#047857"/>
        <!-- Tamper warning dotted border -->
        <rect x="2" y="2" width="116" height="136" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 4" fill="none"/>
      </svg>
    `,
    summaryDescription: 'High-threat forgery. Genuine passport body was physically delaminated to substitute portrait photo. ELA analysis confirms thermal noise discontinuity and ArcFace biometric similarity is only 28.4%.'
  },

  {
    id: 'CASE-SAU-2026-003',
    title: 'Schengen Visa - Text Tamper & Modulo 10 Checksum Failure',
    travellerName: 'Tariq Al-Mansoor',
    nationality: 'SAU',
    docType: 'DIPLOMATIC VISA (TD1)',
    docNumber: 'V7104992',
    gender: 'M',
    dob: '05/11/1984',
    expiryDate: '30/12/2028', // Visually forged to 2028 (original 2023)
    issueDate: '30/12/2018',
    issuingCountry: 'FRA',
    mrzLine1: 'V<FRAL-MANSOOR<<TARIQ<<<<<<<<<<<<<<<<<<<<<<',
    mrzLine2: 'V7104992<9SAU8411054M2812304<<<<<<<<<<<<<<99', // checksum manipulated

    // Forensics
    tamperingDetected: true,
    tamperingConfidence: 89.4,
    anomalyZones: [
      { x: 0.52, y: 0.44, w: 0.28, h: 0.16, type: 'TEXT_TAMPER_MODIFIED_EXPIRY', label: 'Forged Expiry Date "2028" (Original: 2023)' }
    ],
    stampVerification: {
      status: 'VERIFIED',
      type: 'Diplomatic Seal UV Ink',
      confidence: 91.2,
      rosettePatternMatch: true
    },
    textTamperAnalysis: {
      status: 'ALTERED',
      fontConsistency: 62.1,
      baselineAlignment: 'BASELINE_SHIFT_DETECTED',
      alteredFields: ['Expiry Date Field (DocTamper DTD)', 'MRZ Line 2 Modulo-10']
    },

    // Biometrics - Live traveler matches photo, but doc is expired!
    biometrics: {
      faceSimilarity: 94.1,
      livenessScore: 98.7,
      presentationAttackDetected: false,
      attackType: 'GENUINE_HOLDER_EXPIRED_DOC',
      embeddingsDistance: 0.18
    },

    crossDocChecks: [
      { doc: 'Diplomatic Visa', field: 'Expiry Date', value: '30/12/2028 (FORGED)', match: false },
      { doc: 'Central Visa System', field: 'Official Expiry', value: '30/12/2023 (EXPIRED)', match: false },
      { doc: 'Passport MRZ', field: 'Calculated Modulo', value: 'Expected Check: 4 vs Found: 9', match: false }
    ],

    watchlist: {
      interpolSltd: false,
      mhaWatchlist: false,
      unSanctions: false
    },

    docBadge: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    avatarSvg: `
      <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="120" height="140" fill="#1e293b"/>
        <circle cx="60" cy="50" r="25" fill="#f59e0b" opacity="0.9"/>
        <!-- Headdress / Ghutra -->
        <path d="M30 35 C30 20, 90 20, 90 35 L96 95 L84 100 L76 70 L44 70 L36 100 L24 95 Z" fill="#f8fafc"/>
        <path d="M32 36 L88 36" stroke="#0f172a" stroke-width="6"/>
        <circle cx="51" cy="49" r="3" fill="#0f172a"/>
        <circle cx="69" cy="49" r="3" fill="#0f172a"/>
        <path d="M48 64 Q60 67 72 64" stroke="#0f172a" stroke-width="2" fill="none"/>
        <!-- Beard -->
        <path d="M44 58 C44 78, 76 78, 76 58 Z" fill="#334155" opacity="0.5"/>
        <path d="M20 140 C20 100, 100 100, 100 140 Z" fill="#0f172a"/>
      </svg>
    `,
    summaryDescription: 'Digitally altered visa. Expiry year was edited from 2023 to 2028 using image inpainting. Algorithmic ICAO 9303 modulo-10 check digit failed immediately, and DocTamper flagged baseline misalignment.'
  },

  {
    id: 'CASE-SGP-2026-004',
    title: 'Singapore NRIC - 2D Screen Presentation Replay Attack',
    travellerName: 'David Chen',
    nationality: 'SGP',
    docType: 'NATIONAL ID (TD1)',
    docNumber: 'S8819203E',
    gender: 'M',
    dob: '18/06/1988',
    expiryDate: '18/06/2038',
    issueDate: '19/06/2018',
    issuingCountry: 'SGP',
    mrzLine1: 'I<SGPS8819203E3<<<<<<<<<<<<<<<<',
    mrzLine2: '8806187M3806182SGP<<<<<<<<<<<4',

    // Forensics - Document itself is genuine
    tamperingDetected: false,
    tamperingConfidence: 8.1,
    anomalyZones: [],
    stampVerification: {
      status: 'VERIFIED',
      type: 'Lion City Holographic Micro-Laser Seal',
      confidence: 97.4,
      rosettePatternMatch: true
    },
    textTamperAnalysis: {
      status: 'CLEAN',
      fontConsistency: 98.9,
      baselineAlignment: 'PERFECT',
      alteredFields: []
    },

    // Biometrics - High Similarity but LIVENESS FAILED!
    biometrics: {
      faceSimilarity: 95.8,
      livenessScore: 9.3, // Severe spoofing flag!
      presentationAttackDetected: true,
      attackType: '2D_DIGITAL_SCREEN_REPLAY (iPad Display Moire Pattern)',
      embeddingsDistance: 0.14
    },

    crossDocChecks: [
      { doc: 'Singapore NRIC', field: 'ID Number', value: 'S8819203E', match: true },
      { doc: 'Border e-Gate Camera', field: 'Liveness Pulse', value: 'Zero Micro-Vascular Blood Flow', match: false },
      { doc: 'Biometric Anti-Spoof', field: 'Moire Grid', value: 'LCD Pixel Grid Detected (MiniFASNet)', match: false }
    ],

    watchlist: {
      interpolSltd: false,
      mhaWatchlist: false,
      unSanctions: false
    },

    docBadge: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    avatarSvg: `
      <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="120" height="140" fill="#0c4a6e"/>
        <circle cx="60" cy="50" r="25" fill="#fcd34d" opacity="0.9"/>
        <!-- Hair -->
        <path d="M34 45 C34 25, 86 25, 86 45 C86 45, 82 30, 60 30 C38 30, 34 45, 34 45 Z" fill="#0f172a"/>
        <!-- Glasses -->
        <rect x="42" y="44" width="16" height="12" rx="2" stroke="#0f172a" stroke-width="2" fill="none"/>
        <rect x="62" y="44" width="16" height="12" rx="2" stroke="#0f172a" stroke-width="2" fill="none"/>
        <path d="M58 49 L62 49" stroke="#0f172a" stroke-width="2"/>
        <circle cx="50" cy="50" r="2" fill="#0f172a"/>
        <circle cx="70" cy="50" r="2" fill="#0f172a"/>
        <!-- Moire interference screen grid overlay -->
        <path d="M0 20 L120 20 M0 40 L120 40 M0 60 L120 60 M0 80 L120 80 M0 100 L120 100 M0 120 L120 120" stroke="#06b6d4" stroke-width="0.75" stroke-dasharray="2 3" opacity="0.6"/>
        <!-- Tablet screen boundary -->
        <rect x="8" y="8" width="104" height="124" rx="6" stroke="#ef4444" stroke-width="2" fill="none"/>
      </svg>
    `,
    summaryDescription: 'Biometric presentation attack. Impersonator held an iPad display showing the genuine cardholder photograph in front of the e-Gate camera. MiniFASNet anti-spoofing engine detected Moire pattern interference and lack of natural micro-saccadic eye blinks.'
  },

  {
    id: 'CASE-USA-2026-005',
    title: 'US Passport - Interpol SLTD Revoked & Fake Consulate Stamp',
    travellerName: 'Marcus Vance',
    nationality: 'USA',
    docType: 'PASSPORT (TD3)',
    docNumber: '540981928',
    gender: 'M',
    dob: '12/03/1981',
    expiryDate: '15/07/2030',
    issueDate: '16/07/2020',
    issuingCountry: 'USA',
    mrzLine1: 'P<USAVANCE<<MARCUS<<<<<<<<<<<<<<<<<<<<<<<<<<',
    mrzLine2: '5409819283USA8103125M3007151<<<<<<<<<<<<<<08',

    // Forensics
    tamperingDetected: true,
    tamperingConfidence: 87.6,
    anomalyZones: [
      { x: 0.65, y: 0.15, w: 0.28, h: 0.35, type: 'FORGED_CONSULATE_STAMP', label: 'Counterfeit Ink Stamp (YOLOv8-Seg 87.6%)' }
    ],
    stampVerification: {
      status: 'FORGED',
      type: 'Consular Visa Endorsement Stamp',
      confidence: 14.2,
      rosettePatternMatch: false
    },
    textTamperAnalysis: {
      status: 'SUSPICIOUS',
      fontConsistency: 74.0,
      baselineAlignment: 'MARGIN_DEVIATION',
      alteredFields: ['Consular Endorsement Stamp']
    },

    // Biometrics
    biometrics: {
      faceSimilarity: 91.2,
      livenessScore: 99.1,
      presentationAttackDetected: false,
      attackType: 'LIVE_SUBJECT_STOLEN_CREDENTIALS',
      embeddingsDistance: 0.22
    },

    // Cross document
    crossDocChecks: [
      { doc: 'Passport (USA)', field: 'Serial Number', value: '540981928', match: true },
      { doc: 'Interpol SLTD', field: 'Stolen Report', value: 'REPORTED STOLEN (BERLIN 2025)', match: false },
      { doc: 'MHA Watchlist', field: 'Immigration Alert', value: 'RED_NOTICE_FLAG_REVOKED', match: false },
      { doc: 'Consulate Database', field: 'Stamp Serial', value: 'UNAUTHORIZED_FORGED_STAMP', match: false }
    ],

    // Watchlist
    watchlist: {
      interpolSltd: true,
      mhaWatchlist: true,
      unSanctions: true
    },

    docBadge: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    avatarSvg: `
      <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="120" height="140" fill="#1e1b4b"/>
        <circle cx="60" cy="50" r="26" fill="#fcd34d" opacity="0.9"/>
        <!-- Hair -->
        <path d="M34 40 C34 24, 86 24, 86 40 C80 30, 40 30, 34 40 Z" fill="#64748b"/>
        <circle cx="50" cy="48" r="3" fill="#0f172a"/>
        <circle cx="70" cy="48" r="3" fill="#0f172a"/>
        <!-- Moustache -->
        <path d="M46 62 Q60 58 74 62 Q60 68 46 62 Z" fill="#475569"/>
        <path d="M20 140 C20 95, 100 95, 100 140 Z" fill="#0f172a"/>
        <!-- Forged stamp watermark overlay -->
        <circle cx="95" cy="35" r="20" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 3" fill="none"/>
        <text x="80" y="38" fill="#dc2626" font-size="8" font-family="monospace" font-weight="bold">FAKE</text>
      </svg>
    `,
    summaryDescription: 'Stolen passport and counterfeit consular stamp. Document serial was logged on Interpol SLTD after a theft in Berlin. YOLOv8-Seg identified forged ink dispersion on the consular endorsement seal.'
  }
];

export const BORDER_CHECKPOINTS = [
  { id: 'IGI_DELHI_T3', name: 'Indira Gandhi Intl Airport (T3 Gate 14B)', type: 'AIRPORT', country: 'INDIA' },
  { id: 'CSMIA_MUMBAI_T2', name: 'Chhatrapati Shivaji Intl Airport (T2)', type: 'AIRPORT', country: 'INDIA' },
  { id: 'ATTARI_WAGAH', name: 'Attari-Wagah Joint Check Post (Gate 01)', type: 'LAND_BORDER', country: 'INDIA' },
  { id: 'JNPT_MUMBAI', name: 'Jawaharlal Nehru Seaport Terminal', type: 'SEAPORT', country: 'INDIA' },
  { id: 'PETRAPOLE_WB', name: 'Petrapole ICP (India-Bangladesh Border)', type: 'LAND_BORDER', country: 'INDIA' }
];
