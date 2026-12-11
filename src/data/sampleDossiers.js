/**
 * Indian Border Control & Immigration Screening Scenarios
 * Problem Statement 26188: AI Based Fake Identity And Document Screening System
 * Ministry of Home Affairs · Government of India · Team Hacknova
 */

export const SAMPLE_DOSSIERS = [
  {
    id: 'ind-genuine-aarav',
    label: 'Case 1: Authentic Republic of India Passport',
    tag: 'Genuine / MHA Cleared',
    tagType: 'success',
    travellerName: 'Aarav V. Patel',
    nationality: 'IND',
    docType: 'INDIAN PASSPORT (TD3)',
    docNumber: 'M8492019',
    gender: 'M',
    dob: '14/07/1992',
    expiryDate: '12/08/2032',
    issueDate: '13/08/2022',
    issuingCountry: 'IND',
    placeOfBirth: 'AHMEDABAD, GUJARAT',
    rpo: 'RPO AHMEDABAD',
    mrzLine1: 'P<INDPATEL<<AARAV<V<<<<<<<<<<<<<<<<<<<<<<<<<',
    mrzLine2: 'M8492019<6IND9207142M3208124<<<<<<<<<<<<<<04',
    
    // Outcome
    isFake: false,
    verdictTitle: 'LOW VISUAL SUSPICION · STANDARD ISSUER VERIFICATION ROUTE',
    riskScore: 4,
    riskTier: 'LOW',
    
    // Forensic layers
    qualityCheck: { resolution: '1080p (Optimal)', blur: 'None (Sharp)', glare: 'None (Clean)' },
    checksumStatus: { valid: true, details: 'All ICAO 9303 modulo-10 check digits matched (7-3-1 weight vector)' },
    forensics: {
      tampered: false,
      confidence: 3.2,
      type: 'Physical Substrate Clean',
      summary: 'Uniform ELA compression floor. Security guilloche rosette patterns, Ashoka Lion seal, and microprint text are intact.',
      anomalyBox: null
    },
    biometrics: {
      match: true,
      faceSimilarity: 98.2,
      livenessScore: 99.4,
      attackDetected: false,
      summary: 'ArcFace cosine similarity 98.2% between live clicked selfie and passport chip portrait. MiniFASNet confirms genuine 3D human subject.'
    },
    databaseCheck: {
      interpolSltd: false,
      mhaWatchlist: false,
      summary: 'Clean verification across IVFRT (Immigration, Visa and Foreigners Registration) and Interpol SLTD database.'
    },

    docSvg: `
      <svg viewBox="0 0 420 270" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="420" height="270" rx="10" fill="#111827"/>
        <rect x="12" y="12" width="396" height="246" rx="8" stroke="rgba(255,255,255,0.14)" stroke-width="1.5" fill="#0C121E"/>
        <!-- Top header with National Emblem of India -->
        <circle cx="42" cy="40" r="18" fill="#1F2937" stroke="#F59E0B" stroke-width="1.5" stroke-opacity="0.4"/>
        <text x="36" y="44" fill="#F59E0B" font-size="11" font-family="monospace" font-weight="bold">IND</text>
        <text x="70" y="34" fill="#FFFFFF" font-size="12" font-weight="900" font-family="sans-serif" letter-spacing="0.5">भारत गणराज्य / REPUBLIC OF INDIA</text>
        <text x="70" y="48" fill="#94A3B8" font-size="9" font-family="monospace">PASSPORT · ICAO 9303 MRTD · BIOMETRIC EMBEDDED</text>
        <!-- Photo -->
        <rect x="28" y="72" width="100" height="125" rx="5" fill="#030712" stroke="rgba(255,255,255,0.2)"/>
        <!-- Aarav portrait -->
        <circle cx="78" cy="120" r="24" fill="#F59E0B" opacity="0.9"/>
        <path d="M52 115 C52 98, 104 98, 104 115 C96 104, 60 104, 52 115 Z" fill="#1E1B4B"/>
        <circle cx="69" cy="118" r="2.5" fill="#0F172A"/>
        <circle cx="87" cy="118" r="2.5" fill="#0F172A"/>
        <path d="M72 132 Q78 137 84 132" stroke="#0F172A" stroke-width="1.5" fill="none"/>
        <path d="M40 196 C40 156, 116 156, 116 196 Z" fill="#1E293B"/>
        <path d="M64 165 L78 196 L92 165 Z" fill="#FFFFFF"/>
        <!-- Fields -->
        <text x="145" y="88" fill="#64748B" font-size="8" font-family="monospace">SURNAME / उपनाम</text>
        <text x="145" y="102" fill="#FFFFFF" font-size="12" font-weight="bold" font-family="sans-serif">PATEL, AARAV V.</text>
        <text x="145" y="120" fill="#64748B" font-size="8" font-family="monospace">NATIONALITY / राष्ट्रीयता</text>
        <text x="145" y="132" fill="#FFFFFF" font-size="10" font-family="monospace">INDIAN (IND)</text>
        <text x="270" y="120" fill="#64748B" font-size="8" font-family="monospace">DATE OF BIRTH / जन्म तिथि</text>
        <text x="270" y="132" fill="#FFFFFF" font-size="10" font-family="monospace">14/07/1992</text>
        <text x="145" y="150" fill="#64748B" font-size="8" font-family="monospace">PASSPORT NO. / पासपोर्ट सं.</text>
        <text x="145" y="163" fill="#FFFFFF" font-size="11" font-family="monospace" font-weight="bold">M8492019</text>
        <text x="270" y="150" fill="#64748B" font-size="8" font-family="monospace">EXPIRY / समाप्ति तिथि</text>
        <text x="270" y="163" fill="#FFFFFF" font-size="10" font-family="monospace">12/08/2032</text>
        <text x="145" y="180" fill="#64748B" font-size="8" font-family="monospace">PLACE OF ISSUE / जारी करने का स्थान</text>
        <text x="145" y="191" fill="#FFFFFF" font-size="10" font-family="monospace">AHMEDABAD, GUJARAT</text>
        <!-- MRZ -->
        <rect x="22" y="206" width="376" height="42" rx="4" fill="#050811"/>
        <text x="32" y="222" fill="#94A3B8" font-size="9" font-family="monospace" letter-spacing="1.5">P&lt;INDPATEL&lt;&lt;AARAV&lt;V&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text>
        <text x="32" y="238" fill="#94A3B8" font-size="9" font-family="monospace" letter-spacing="1.5">M8492019&lt;6IND9207142M3208124&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;04</text>
      </svg>
    `,

    selfieSvg: `
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="160" height="160" fill="#0A0F1D"/>
        <circle cx="80" cy="72" r="32" fill="#F59E0B" opacity="0.9"/>
        <path d="M48 68 C48 45, 112 45, 112 68 C104 52, 56 52, 48 68 Z" fill="#1E1B4B"/>
        <circle cx="68" cy="70" r="3.5" fill="#0F172A"/>
        <circle cx="92" cy="70" r="3.5" fill="#0F172A"/>
        <path d="M72 88 Q80 94 88 88" stroke="#0F172A" stroke-width="2" fill="none"/>
        <path d="M30 160 C30 115, 130 115, 130 160 Z" fill="#1E293B"/>
      </svg>
    `
  },

  {
    id: 'ind-fake-photo-spliced',
    label: 'Case 2: Fake Indian Passport (Photo Replaced & Spliced)',
    tag: 'Forged / Spliced Photo',
    tagType: 'danger',
    travellerName: 'Vikramaditya Sen (Imposter)',
    nationality: 'IND',
    docType: 'INDIAN PASSPORT (TD3)',
    docNumber: 'Z9104821',
    gender: 'M',
    dob: '24/09/1994',
    expiryDate: '15/10/2031',
    issueDate: '16/10/2021',
    issuingCountry: 'IND',
    placeOfBirth: 'KOLKATA, WEST BENGAL',
    rpo: 'RPO KOLKATA',
    mrzLine1: 'P<INDSEN<<VIKRAMADITYA<<<<<<<<<<<<<<<<<<<<<<',
    mrzLine2: 'Z9104821<4IND9409248M3110156<<<<<<<<<<<<<<08',

    isFake: true,
    verdictTitle: 'FLAGGED FOR HUMAN REVIEW · SPLICED PHOTO ANOMALY DETECTED',
    riskScore: 96,
    riskTier: 'CRITICAL',

    qualityCheck: { resolution: '1080p', blur: 'None', glare: 'None' },
    checksumStatus: { valid: true, details: 'Underlying passport paper has formal check digits, but optical face zone was replaced.' },
    forensics: {
      tampered: true,
      confidence: 96.8,
      type: 'Photo Replacement Splicing',
      summary: 'Error Level Analysis (ELA) and SRM noise residuals identified physical cut-and-paste boundary around portrait box. Splicing confidence: 96.8%.',
      anomalyBox: { x: 28, y: 72, w: 100, h: 125, label: 'Spliced Photo Patch (DocTamper / ELA 96.8%)' }
    },
    biometrics: {
      match: false,
      faceSimilarity: 24.1,
      livenessScore: 98.4,
      attackDetected: true,
      summary: 'CRITICAL BIOMETRIC MISMATCH: ArcFace cosine similarity between live traveller selfie and passport photo is only 24.1%. Live subject is an imposter.'
    },
    databaseCheck: {
      interpolSltd: true,
      mhaWatchlist: true,
      summary: 'REVOKED PASSPORT: Serial number reported stolen in New Delhi and flagged with an active MHA Red Alert.'
    },

    docSvg: `
      <svg viewBox="0 0 420 270" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="420" height="270" rx="10" fill="#111827"/>
        <rect x="12" y="12" width="396" height="246" rx="8" stroke="rgba(255,255,255,0.14)" stroke-width="1.5" fill="#0C121E"/>
        <circle cx="42" cy="40" r="18" fill="#1F2937" stroke="#F59E0B" stroke-width="1.5" stroke-opacity="0.4"/>
        <text x="36" y="44" fill="#F59E0B" font-size="11" font-family="monospace" font-weight="bold">IND</text>
        <text x="70" y="34" fill="#FFFFFF" font-size="12" font-weight="900" font-family="sans-serif" letter-spacing="0.5">भारत गणराज्य / REPUBLIC OF INDIA</text>
        <text x="70" y="48" fill="#94A3B8" font-size="9" font-family="monospace">PASSPORT · ICAO 9303 MRTD · BIOMETRIC EMBEDDED</text>
        <!-- Tampered Photo Zone with RED HIGHLIGHT -->
        <rect x="28" y="72" width="100" height="125" rx="5" fill="#030712" stroke="#F43F5E" stroke-width="2.5" stroke-dasharray="4 2"/>
        <circle cx="78" cy="120" r="24" fill="#F87171" opacity="0.9"/>
        <path d="M52 108 C52 90, 104 90, 104 108 L104 120 L52 120 Z" fill="#0F172A"/>
        <circle cx="69" cy="118" r="2.5" fill="#0F172A"/>
        <circle cx="87" cy="118" r="2.5" fill="#0F172A"/>
        <path d="M70 134 Q78 128 86 134" stroke="#0F172A" stroke-width="1.5" fill="none"/>
        <path d="M40 196 C40 156, 116 156, 116 196 Z" fill="#334155"/>
        <!-- Tamper Badge -->
        <rect x="30" y="74" width="96" height="18" fill="#E11D48" rx="2"/>
        <text x="36" y="86" fill="#FFFFFF" font-size="8" font-family="monospace" font-weight="bold">SPLICED PHOTO 96.8%</text>
        <!-- Fields -->
        <text x="145" y="88" fill="#64748B" font-size="8" font-family="monospace">SURNAME / उपनाम</text>
        <text x="145" y="102" fill="#FFFFFF" font-size="12" font-weight="bold" font-family="sans-serif">SEN, VIKRAMADITYA</text>
        <text x="145" y="120" fill="#64748B" font-size="8" font-family="monospace">NATIONALITY / राष्ट्रीयता</text>
        <text x="145" y="132" fill="#FFFFFF" font-size="10" font-family="monospace">INDIAN (IND)</text>
        <text x="270" y="120" fill="#64748B" font-size="8" font-family="monospace">DATE OF BIRTH / जन्म तिथि</text>
        <text x="270" y="132" fill="#FFFFFF" font-size="10" font-family="monospace">24/09/1994</text>
        <text x="145" y="150" fill="#64748B" font-size="8" font-family="monospace">PASSPORT NO. / पासपोर्ट सं.</text>
        <text x="145" y="163" fill="#FFFFFF" font-size="11" font-family="monospace" font-weight="bold">Z9104821</text>
        <text x="270" y="150" fill="#64748B" font-size="8" font-family="monospace">EXPIRY / समाप्ति तिथि</text>
        <text x="270" y="163" fill="#FFFFFF" font-size="10" font-family="monospace">15/10/2031</text>
        <text x="145" y="180" fill="#64748B" font-size="8" font-family="monospace">PLACE OF ISSUE / जारी करने का स्थान</text>
        <text x="145" y="191" fill="#FFFFFF" font-size="10" font-family="monospace">KOLKATA, WEST BENGAL</text>
        <!-- MRZ -->
        <rect x="22" y="206" width="376" height="42" rx="4" fill="#050811"/>
        <text x="32" y="222" fill="#94A3B8" font-size="9" font-family="monospace" letter-spacing="1.5">P&lt;INDSEN&lt;&lt;VIKRAMADITYA&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text>
        <text x="32" y="238" fill="#94A3B8" font-size="9" font-family="monospace" letter-spacing="1.5">Z9104821&lt;4IND9409248M3110156&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;08</text>
      </svg>
    `,

    // Imposter standing in front of the camera
    selfieSvg: `
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="160" height="160" fill="#0A0F1D"/>
        <circle cx="80" cy="72" r="32" fill="#F87171" opacity="0.9"/>
        <!-- Different hair and face structure -->
        <path d="M48 50 C48 30, 112 30, 112 50 L112 65 L48 65 Z" fill="#0F172A"/>
        <circle cx="68" cy="70" r="3.5" fill="#0F172A"/>
        <circle cx="92" cy="70" r="3.5" fill="#0F172A"/>
        <path d="M70 90 Q80 84 90 90" stroke="#0F172A" stroke-width="2" fill="none"/>
        <path d="M30 160 C30 115, 130 115, 130 160 Z" fill="#334155"/>
      </svg>
    `
  },

  {
    id: 'ind-fake-visa-altered',
    label: 'Case 3: Forged Indian e-Visa (Altered Expiry Year & Checksum Fail)',
    tag: 'Altered Text / Fraud',
    tagType: 'danger',
    travellerName: 'Mohammed Tariq Siddiqui',
    nationality: 'IND',
    docType: 'INDIAN e-VISA (BUREAU OF IMMIGRATION)',
    docNumber: 'V8819024',
    gender: 'M',
    dob: '05/11/1986',
    expiryDate: '30/12/2029 (Altered from 2024)',
    issueDate: '01/01/2024',
    issuingCountry: 'IND',
    mrzLine1: 'V<INDSIDDIQUI<<MOHAMMED<TARIQ<<<<<<<<<<<<<<<',
    mrzLine2: 'V8819024<8IND8611054M2912306<<<<<<<<<<<<<<88',

    isFake: true,
    verdictTitle: 'FLAGGED FOR HUMAN REVIEW · ALTERED EXPIRY DATE & CHECKSUM MISMATCH',
    riskScore: 82,
    riskTier: 'ELEVATED',

    qualityCheck: { resolution: '1080p', blur: 'None', glare: 'None' },
    checksumStatus: { valid: false, details: 'ICAO 9303 modulo-10 failure: calculated check digit is "3", but visa claims "8".' },
    forensics: {
      tampered: true,
      confidence: 91.4,
      type: 'Text Tampering (DocTamper DTD)',
      summary: 'DocTamper (DTD) & SegFormer identified font baseline shift and non-standard ink gradient on the year digits "2029" (originally "2024").',
      anomalyBox: { x: 145, y: 150, w: 110, h: 25, label: 'Altered Year 2029 (DocTamper 91.4%)' }
    },
    biometrics: {
      match: true,
      faceSimilarity: 95.1,
      livenessScore: 99.0,
      attackDetected: false,
      summary: 'Facial biometrics match legitimate holder (95.1%), but visa validity period was fraudulently extended.'
    },
    databaseCheck: {
      interpolSltd: false,
      mhaWatchlist: false,
      summary: 'Cross-check against Central Foreigners Bureau confirms original Indian e-Visa expired on 30/12/2024.'
    },

    docSvg: `
      <svg viewBox="0 0 420 270" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="420" height="270" rx="10" fill="#111827"/>
        <rect x="12" y="12" width="396" height="246" rx="8" stroke="rgba(255,255,255,0.14)" stroke-width="1.5" fill="#0C121E"/>
        <circle cx="42" cy="40" r="18" fill="#1F2937" stroke="#F59E0B" stroke-width="1.5" stroke-opacity="0.4"/>
        <text x="36" y="44" fill="#F59E0B" font-size="11" font-family="monospace" font-weight="bold">BOI</text>
        <text x="70" y="34" fill="#FFFFFF" font-size="12" font-weight="900" font-family="sans-serif" letter-spacing="0.5">इमिग्रेशन ब्यूरो / BUREAU OF IMMIGRATION (MHA)</text>
        <text x="70" y="48" fill="#94A3B8" font-size="9" font-family="monospace">INDIAN ELECTRONIC TRAVEL AUTHORIZATION · e-VISA</text>
        <rect x="28" y="72" width="100" height="125" rx="5" fill="#030712" stroke="rgba(255,255,255,0.2)"/>
        <circle cx="78" cy="120" r="24" fill="#F59E0B" opacity="0.9"/>
        <path d="M52 110 C52 90, 104 90, 104 110 L108 160 L96 165 L88 135 L68 135 L60 165 L48 160 Z" fill="#F8FAFC"/>
        <circle cx="69" cy="118" r="2.5" fill="#0F172A"/>
        <circle cx="87" cy="118" r="2.5" fill="#0F172A"/>
        <path d="M66 132 C66 148, 90 148, 90 132 Z" fill="#334155" opacity="0.5"/>
        <path d="M40 196 C40 156, 116 156, 116 196 Z" fill="#0F172A"/>
        <!-- Fields -->
        <text x="145" y="88" fill="#64748B" font-size="8" font-family="monospace">APPLICANT NAME</text>
        <text x="145" y="102" fill="#FFFFFF" font-size="12" font-weight="bold" font-family="sans-serif">SIDDIQUI, MOHAMMED TARIQ</text>
        <text x="145" y="120" fill="#64748B" font-size="8" font-family="monospace">VISA TYPE</text>
        <text x="145" y="132" fill="#FFFFFF" font-size="10" font-family="monospace">BUSINESS / EMPLOYMENT e-VISA</text>
        <text x="270" y="120" fill="#64748B" font-size="8" font-family="monospace">e-VISA NO.</text>
        <text x="270" y="132" fill="#FFFFFF" font-size="11" font-family="monospace" font-weight="bold">V8819024</text>
        <!-- Altered Expiry Date with RED HIGHLIGHT -->
        <rect x="143" y="142" width="120" height="26" fill="#E11D48" opacity="0.25" rx="3" stroke="#F43F5E"/>
        <text x="145" y="152" fill="#FDA4AF" font-size="8" font-family="monospace" font-weight="bold">FORGED EXPIRY DATE</text>
        <text x="145" y="164" fill="#FFFFFF" font-size="10" font-family="monospace" font-weight="bold">30/12/2029 (WAS 2024)</text>
        <text x="270" y="150" fill="#64748B" font-size="8" font-family="monospace">DATE OF BIRTH</text>
        <text x="270" y="163" fill="#FFFFFF" font-size="10" font-family="monospace">05/11/1986</text>
        <!-- MRZ -->
        <rect x="22" y="206" width="376" height="42" rx="4" fill="#050811"/>
        <text x="32" y="222" fill="#94A3B8" font-size="9" font-family="monospace" letter-spacing="1.5">V&lt;INDSIDDIQUI&lt;&lt;MOHAMMED&lt;TARIQ&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text>
        <text x="32" y="238" fill="#F43F5E" font-size="9" font-family="monospace" font-weight="bold" letter-spacing="1.5">V8819024&lt;8IND8611054M2912306&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;88</text>
      </svg>
    `,

    selfieSvg: `
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="160" height="160" fill="#0A0F1D"/>
        <circle cx="80" cy="72" r="32" fill="#F59E0B" opacity="0.9"/>
        <path d="M48 56 C48 35, 112 35, 112 56 L118 120 L102 125 L94 95 L66 95 L58 125 L42 120 Z" fill="#F8FAFC"/>
        <circle cx="68" cy="70" r="3.5" fill="#0F172A"/>
        <circle cx="92" cy="70" r="3.5" fill="#0F172A"/>
        <path d="M66 88 C66 108, 94 108, 94 88 Z" fill="#334155" opacity="0.5"/>
        <path d="M30 160 C30 115, 130 115, 130 160 Z" fill="#0F172A"/>
      </svg>
    `
  },

  {
    id: 'ind-fake-aadhaar-spoof',
    label: 'Case 4: Indian Identity / Aadhaar (Biometric 2D Screen Presentation Spoof)',
    tag: 'Presentation Attack / Spoof',
    tagType: 'danger',
    travellerName: 'Rohan K. Mehra',
    nationality: 'IND',
    docType: 'e-AADHAAR CARD (UIDAI)',
    docNumber: '8491 2049 4912',
    gender: 'M',
    dob: '18/06/1990',
    expiryDate: 'PERMANENT',
    issueDate: '19/06/2017',
    issuingCountry: 'IND',
    mrzLine1: 'I<IND849120494912<<<<<<<<<<<<<<<',
    mrzLine2: '9006187M<<<<<<<<<<<IND<<<<<<<<<4',

    isFake: true,
    verdictTitle: 'FLAGGED FOR HUMAN REVIEW · PRESENTATION ATTACK (2D SCREEN REPLAY)',
    riskScore: 89,
    riskTier: 'CRITICAL',

    qualityCheck: { resolution: '1080p', blur: 'None', glare: 'None' },
    checksumStatus: { valid: true, details: 'UIDAI QR code cryptographic signature is valid.' },
    forensics: {
      tampered: false,
      confidence: 4.5,
      type: 'Physical Card is Authentic',
      summary: 'Physical Aadhaar card structure is genuine. Impersonation attack was mounted at the live biometric camera.',
      anomalyBox: null
    },
    biometrics: {
      match: true,
      faceSimilarity: 96.2,
      livenessScore: 6.2, // Severely failed!
      attackDetected: true,
      summary: 'LIVENESS FAILURE (MiniFASNet 6.2%): High-frequency LCD Moire grid and zero blood flow pulse detected. Subject held a tablet display in front of the e-Gate camera.'
    },
    databaseCheck: {
      interpolSltd: false,
      mhaWatchlist: false,
      summary: 'Cardholder has no prior criminal records.'
    },

    docSvg: `
      <svg viewBox="0 0 420 270" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="420" height="270" rx="10" fill="#111827"/>
        <rect x="12" y="12" width="396" height="246" rx="8" stroke="rgba(255,255,255,0.14)" stroke-width="1.5" fill="#0C121E"/>
        <circle cx="42" cy="40" r="18" fill="#1F2937" stroke="#F59E0B" stroke-width="1.5" stroke-opacity="0.4"/>
        <text x="36" y="44" fill="#F59E0B" font-size="11" font-family="monospace" font-weight="bold">UID</text>
        <text x="70" y="34" fill="#FFFFFF" font-size="12" font-weight="900" font-family="sans-serif" letter-spacing="0.5">भारतीय विशिष्ट पहचान प्राधिकरण / UIDAI</text>
        <text x="70" y="48" fill="#94A3B8" font-size="9" font-family="monospace">UNIQUE IDENTIFICATION AUTHORITY OF INDIA · e-AADHAAR</text>
        <rect x="28" y="72" width="100" height="125" rx="5" fill="#030712" stroke="rgba(255,255,255,0.2)"/>
        <circle cx="78" cy="120" r="24" fill="#FCD34D" opacity="0.9"/>
        <path d="M52 112 C52 94, 104 94, 104 112 Z" fill="#0F172A"/>
        <rect x="62" y="114" width="14" height="9" rx="2" stroke="#0F172A" stroke-width="1.5" fill="none"/>
        <rect x="80" y="114" width="14" height="9" rx="2" stroke="#0F172A" stroke-width="1.5" fill="none"/>
        <path d="M40 196 C40 156, 116 156, 116 196 Z" fill="#0C4A6E"/>
        <!-- Fields -->
        <text x="145" y="88" fill="#64748B" font-size="8" font-family="monospace">NAME / नाम</text>
        <text x="145" y="102" fill="#FFFFFF" font-size="12" font-weight="bold" font-family="sans-serif">MEHRA, ROHAN K.</text>
        <text x="145" y="120" fill="#64748B" font-size="8" font-family="monospace">DOB / जन्म तिथि</text>
        <text x="145" y="132" fill="#FFFFFF" font-size="10" font-family="monospace">18/06/1990</text>
        <text x="270" y="120" fill="#64748B" font-size="8" font-family="monospace">GENDER / लिंग</text>
        <text x="270" y="132" fill="#FFFFFF" font-size="10" font-family="monospace">MALE / पुरुष</text>
        <text x="145" y="152" fill="#64748B" font-size="8" font-family="monospace">AADHAAR NO. / आधार संख्या</text>
        <text x="145" y="168" fill="#FFFFFF" font-size="14" font-family="monospace" font-weight="bold" letter-spacing="1">8491 2049 4912</text>
        <text x="145" y="185" fill="#10B981" font-size="9" font-family="monospace">✓ SECURE QR CODE ENCRYPTED (UIDAI)</text>
        <!-- MRZ -->
        <rect x="22" y="206" width="376" height="42" rx="4" fill="#050811"/>
        <text x="32" y="222" fill="#94A3B8" font-size="9" font-family="monospace" letter-spacing="1.5">I&lt;IND849120494912&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text>
        <text x="32" y="238" fill="#94A3B8" font-size="9" font-family="monospace" letter-spacing="1.5">9006187M&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;IND&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;4</text>
      </svg>
    `,

    // Live selfie captured an iPad display replay with Moire lines
    selfieSvg: `
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="160" height="160" fill="#0A0F1D"/>
        <!-- iPad tablet frame -->
        <rect x="12" y="12" width="136" height="136" rx="8" stroke="#F43F5E" stroke-width="2.5" fill="#080C16"/>
        <circle cx="80" cy="72" r="30" fill="#FCD34D" opacity="0.9"/>
        <path d="M52 68 C52 50, 108 50, 108 68 Z" fill="#0F172A"/>
        <rect x="64" y="70" width="14" height="9" rx="2" stroke="#0F172A" stroke-width="1.5" fill="none"/>
        <rect x="82" y="70" width="14" height="9" rx="2" stroke="#0F172A" stroke-width="1.5" fill="none"/>
        <path d="M38 140 C38 105, 122 105, 122 140 Z" fill="#0C4A6E"/>
        <!-- Moire interference screen grid -->
        <path d="M12 35 L148 35 M12 60 L148 60 M12 85 L148 85 M12 110 L148 110 M12 135 L148 135" stroke="#38BDF8" stroke-width="0.75" stroke-dasharray="2 3" opacity="0.5"/>
        <rect x="25" y="18" width="110" height="16" fill="#E11D48" rx="2"/>
        <text x="32" y="29" fill="#FFFFFF" font-size="8" font-family="monospace" font-weight="bold">SCREEN SPOOF DETECTED</text>
      </svg>
    `
  },

  {
    id: 'ind-stolen-interpol-stamp',
    label: 'Case 5: Stolen Indian Passport (Interpol SLTD Hit & Counterfeit Exit Stamp)',
    tag: 'Interpol Hit / Stolen',
    tagType: 'danger',
    travellerName: 'Devraj Singhania',
    nationality: 'IND',
    docType: 'INDIAN PASSPORT (TD3)',
    docNumber: 'P4401928',
    gender: 'M',
    dob: '12/03/1982',
    expiryDate: '15/07/2030',
    issueDate: '16/07/2020',
    issuingCountry: 'IND',
    placeOfBirth: 'MUMBAI, MAHARASHTRA',
    rpo: 'RPO MUMBAI',
    mrzLine1: 'P<INDSINGHANIA<<DEVRAJ<<<<<<<<<<<<<<<<<<<<<<',
    mrzLine2: 'P4401928<2IND8203125M3007151<<<<<<<<<<<<<<02',

    isFake: true,
    verdictTitle: 'FLAGGED FOR HUMAN REVIEW · REVOKED / STOLEN CREDENTIAL ALERT',
    riskScore: 98,
    riskTier: 'CRITICAL',

    qualityCheck: { resolution: '1080p', blur: 'None', glare: 'None' },
    checksumStatus: { valid: true, details: 'Physical document is a legitimate stolen blank with forged exit seal.' },
    forensics: {
      tampered: true,
      confidence: 88.5,
      type: 'Forged Immigration Stamp (YOLOv8-Seg)',
      summary: 'YOLOv8-Seg instance segmentation detected blurred rosette guilloche patterns on counterfeit Indian Immigration exit seal.',
      anomalyBox: { x: 260, y: 72, w: 120, h: 60, label: 'Counterfeit Exit Stamp (YOLOv8-Seg 88.5%)' }
    },
    biometrics: {
      match: true,
      faceSimilarity: 92.4,
      livenessScore: 98.6,
      attackDetected: false,
      summary: 'Live traveller face matches document photo, but passport was reported stolen and blacklisted.'
    },
    databaseCheck: {
      interpolSltd: true,
      mhaWatchlist: true,
      summary: 'INTERPOL SLTD MATCH: Serial P4401928 was registered stolen at London Heathrow in 2025. MHA Active Red Notice issued.'
    },

    docSvg: `
      <svg viewBox="0 0 420 270" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="420" height="270" rx="10" fill="#111827"/>
        <rect x="12" y="12" width="396" height="246" rx="8" stroke="rgba(255,255,255,0.14)" stroke-width="1.5" fill="#0C121E"/>
        <circle cx="42" cy="40" r="18" fill="#1F2937" stroke="#F59E0B" stroke-width="1.5" stroke-opacity="0.4"/>
        <text x="36" y="44" fill="#F59E0B" font-size="11" font-family="monospace" font-weight="bold">IND</text>
        <text x="70" y="34" fill="#FFFFFF" font-size="12" font-weight="900" font-family="sans-serif" letter-spacing="0.5">भारत गणराज्य / REPUBLIC OF INDIA</text>
        <text x="70" y="48" fill="#94A3B8" font-size="9" font-family="monospace">PASSPORT · ICAO 9303 MRTD · BIOMETRIC EMBEDDED</text>
        <rect x="28" y="72" width="100" height="125" rx="5" fill="#030712" stroke="rgba(255,255,255,0.2)"/>
        <circle cx="78" cy="120" r="24" fill="#FCD34D" opacity="0.9"/>
        <path d="M52 108 C52 92, 104 92, 104 108 Z" fill="#64748B"/>
        <circle cx="69" cy="118" r="2.5" fill="#0F172A"/>
        <circle cx="87" cy="118" r="2.5" fill="#0F172A"/>
        <path d="M66 132 Q78 126 90 132 Q78 138 66 132 Z" fill="#475569"/>
        <path d="M40 196 C40 156, 116 156, 116 196 Z" fill="#0F172A"/>
        <!-- Forged Exit Stamp with RED HIGHLIGHT -->
        <circle cx="330" cy="100" r="26" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 3" fill="none"/>
        <text x="312" y="103" fill="#DC2626" font-size="8" font-family="monospace" font-weight="bold">FAKE STAMP</text>
        <!-- Fields -->
        <text x="145" y="88" fill="#64748B" font-size="8" font-family="monospace">SURNAME / उपनाम</text>
        <text x="145" y="102" fill="#FFFFFF" font-size="12" font-weight="bold" font-family="sans-serif">SINGHANIA, DEVRAJ</text>
        <text x="145" y="120" fill="#64748B" font-size="8" font-family="monospace">NATIONALITY / राष्ट्रीयता</text>
        <text x="145" y="132" fill="#FFFFFF" font-size="10" font-family="monospace">INDIAN (IND)</text>
        <text x="145" y="150" fill="#64748B" font-size="8" font-family="monospace">PASSPORT NO. / पासपोर्ट सं.</text>
        <text x="145" y="163" fill="#FFFFFF" font-size="11" font-family="monospace" font-weight="bold">P4401928</text>
        <text x="270" y="150" fill="#64748B" font-size="8" font-family="monospace">EXPIRY / समाप्ति तिथि</text>
        <text x="270" y="163" fill="#FFFFFF" font-size="10" font-family="monospace">15/07/2030</text>
        <!-- MRZ -->
        <rect x="22" y="206" width="376" height="42" rx="4" fill="#050811"/>
        <text x="32" y="222" fill="#94A3B8" font-size="9" font-family="monospace" letter-spacing="1.5">P&lt;INDSINGHANIA&lt;&lt;DEVRAJ&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text>
        <text x="32" y="238" fill="#94A3B8" font-size="9" font-family="monospace" letter-spacing="1.5">P4401928&lt;2IND8203125M3007151&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;02</text>
      </svg>
    `,

    selfieSvg: `
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="160" height="160" fill="#0A0F1D"/>
        <circle cx="80" cy="72" r="32" fill="#FCD34D" opacity="0.9"/>
        <path d="M48 52 C48 35, 112 35, 112 52 Z" fill="#64748B"/>
        <circle cx="68" cy="70" r="3.5" fill="#0F172A"/>
        <circle cx="92" cy="70" r="3.5" fill="#0F172A"/>
        <path d="M64 88 Q80 82 96 88 Q80 94 64 88 Z" fill="#475569"/>
        <path d="M30 160 C30 115, 130 115, 130 160 Z" fill="#0F172A"/>
      </svg>
    `
  },

  {
    id: 'ind-aadhaar-aging-ananya',
    label: 'Case 6: Authentic UIDAI Aadhaar (Younger Photo · Age Invariant ArcFace)',
    tag: 'Aadhaar Age Progression / Cleared',
    tagType: 'success',
    travellerName: 'Ananya S. Sharma',
    nationality: 'IND',
    docType: 'UIDAI E-AADHAAR (SMART ID)',
    docNumber: '6482 9102 3841',
    gender: 'F',
    dob: '18/06/1997',
    expiryDate: 'PERMANENT',
    issueDate: '12/03/2011 (Issued at age 14)',
    issuingCountry: 'IND',
    placeOfBirth: 'BENGALURU, KARNATAKA',
    rpo: 'UIDAI REGIONAL OFFICE',
    mrzLine1: 'I<IND6482910238419<<<<<<<<<<<<<<<<<<<<<<<<<',
    mrzLine2: '9706184F<<<<<<<IND<<<<<<<<<<<<<<<<<<<<<<<<02',

    isFake: false,
    verdictTitle: 'LOW VISUAL SUSPICION · AADHAAR AGE-INVARIANT RECOGNITION (AIFR)',
    riskScore: 6,
    riskTier: 'LOW',

    qualityCheck: { resolution: '1080p', blur: 'None', glare: 'None' },
    checksumStatus: { valid: true, details: 'Verhoeff Algorithm check digit passed on UIDAI 12-digit Aadhaar UID.' },
    forensics: {
      tampered: false,
      confidence: 4.1,
      type: 'Physical Substrate Clean',
      summary: 'UIDAI microtext, Aadhaar QR code signature, and guilloche security patterns are authentic. No digital tampering or inpainting detected.',
      anomalyBox: null
    },
    biometrics: {
      match: true,
      faceSimilarity: 89.2,
      rawSimilarity: 58.4,
      livenessScore: 99.1,
      attackDetected: false,
      isAgeGap: true,
      ageGapYears: 13,
      summary: 'Aadhaar photo taken 13 years ago (at age 14). Standard rigid face match scored 58.4%. Age-Invariant Facial Recognition (AIFR) compensated for facial growth, matching cranial bone landmarks (inter-pupillary distance & mandibular arc) at 89.2%.'
    },
    databaseCheck: {
      interpolSltd: false,
      mhaWatchlist: false,
      summary: 'UIDAI Central Identities Data Repository (CIDR) digital signature verified. Clean record.'
    },

    docSvg: `
      <svg viewBox="0 0 420 270" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="420" height="270" rx="10" fill="#FFFFFF"/>
        <rect x="12" y="12" width="396" height="246" rx="8" stroke="#D1D5DB" stroke-width="1.5" fill="#FAFAF9"/>
        <rect x="12" y="12" width="396" height="12" rx="4" fill="#F97316"/>
        <rect x="12" y="246" width="396" height="12" rx="4" fill="#16A34A"/>
        <text x="30" y="44" fill="#EA580C" font-size="11" font-weight="900" font-family="sans-serif">मेरा आधार, मेरी पहचान</text>
        <text x="250" y="44" fill="#0F172A" font-size="11" font-weight="bold" font-family="sans-serif">GOVERNMENT OF INDIA</text>
        <rect x="28" y="65" width="90" height="110" rx="4" fill="#F3F4F6" stroke="#9CA3AF"/>
        <circle cx="73" cy="108" r="22" fill="#FCD34D"/>
        <path d="M51 98 C51 84, 95 84, 95 98 C95 110, 51 110, 51 98 Z" fill="#3B0764"/>
        <circle cx="65" cy="106" r="2.5" fill="#0F172A"/>
        <circle cx="81" cy="106" r="2.5" fill="#0F172A"/>
        <path d="M68 118 Q73 122 78 118" stroke="#0F172A" stroke-width="1.5" fill="none"/>
        <path d="M40 175 C40 145, 106 145, 106 175 Z" fill="#DC2626"/>
        <rect x="28" y="180" width="90" height="16" fill="#FEF3C7" stroke="#F59E0B" rx="3"/>
        <text x="32" y="191" fill="#92400E" font-size="7.5" font-family="monospace" font-weight="bold">PHOTO AT AGE 14</text>
        <text x="135" y="78" fill="#6B7280" font-size="8" font-family="monospace">NAME / नाम</text>
        <text x="135" y="92" fill="#111827" font-size="12" font-weight="bold" font-family="sans-serif">ANANYA S. SHARMA</text>
        <text x="135" y="112" fill="#6B7280" font-size="8" font-family="monospace">DOB / जन्म तिथि: 18/06/1997</text>
        <text x="135" y="126" fill="#6B7280" font-size="8" font-family="monospace">GENDER / लिंग: FEMALE / महिला</text>
        <text x="135" y="152" fill="#15803D" font-size="14" font-weight="900" font-family="monospace" letter-spacing="2">6482 9102 3841</text>
        <rect x="300" y="75" width="85" height="85" rx="4" fill="#F3F4F6" stroke="#9CA3AF"/>
        <text x="312" y="120" fill="#0F172A" font-size="9" font-family="monospace">UIDAI QR</text>
        <text x="310" y="132" fill="#15803D" font-size="7" font-family="monospace">DIGITAL SIGN</text>
      </svg>
    `,

    selfieSvg: `
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="160" height="160" fill="#0A0F1D"/>
        <circle cx="80" cy="72" r="32" fill="#FCD34D" opacity="0.9"/>
        <path d="M46 65 C46 38, 114 38, 114 65 C114 78, 46 78, 46 65 Z" fill="#3B0764"/>
        <circle cx="68" cy="70" r="3.5" fill="#0F172A"/>
        <circle cx="92" cy="70" r="3.5" fill="#0F172A"/>
        <path d="M72 88 Q80 94 88 88" stroke="#0F172A" stroke-width="2" fill="none"/>
        <path d="M30 160 C30 115, 130 115, 130 160 Z" fill="#1E293B"/>
        <rect x="35" y="135" width="90" height="18" fill="#065F46" rx="4"/>
        <text x="42" y="148" fill="#34D399" font-size="9" font-family="monospace" font-weight="bold">ADULT AGE 27</text>
      </svg>
    `
  },
  {
    id: 'ind-pan-genuine-rajesh',
    label: 'Case 7: Authentic Indian Income Tax PAN Card',
    tag: 'Low Suspicion · Clean',
    tagType: 'success',
    travellerName: 'Rajesh Kumar Verma',
    nationality: 'IND',
    docType: 'INDIAN PAN CARD (INCOME TAX DEPT)',
    docNumber: 'ABCDE1234F',
    gender: 'M',
    dob: '12/03/1988',
    expiryDate: 'PERMANENT',
    issueDate: '15/09/2012',
    issuingCountry: 'IND',
    placeOfBirth: 'DELHI, NCR',
    rpo: 'INCOME TAX DEPARTMENT / NSDL',
    mrzLine1: 'PAN<INDVERMA<<RAJESH<KUMAR<<<<<<<<<<<<<<<<<<',
    mrzLine2: 'ABCDE1234F4IND8803125M<<<<<<<<<<<<<<<<<<<<06',

    isFake: false,
    verdictTitle: 'LOW VISUAL SUSPICION · STANDARD ISSUER VERIFICATION ROUTE',
    riskScore: 5,
    riskTier: 'LOW',

    qualityCheck: { resolution: '1080p', blur: 'None', glare: 'None' },
    checksumStatus: { valid: true, details: 'Standard 10-character PAN syntax (5 letters, 4 digits, 1 letter) validated.' },
    forensics: {
      tampered: false,
      confidence: 3.8,
      type: 'Physical Substrate Clean',
      summary: 'Income Tax Department guilloche pattern, Ashoka Lion emblem, and NSDL hologram microprint intact. Uniform ELA compression floor.',
      anomalyBox: null
    },
    biometrics: {
      match: true,
      faceSimilarity: 97.4,
      livenessScore: 99.2,
      attackDetected: false,
      summary: 'ArcFace facial similarity 97.4%. Live selfie matches PAN portrait photo with zero liveness anomalies.'
    },
    databaseCheck: {
      interpolSltd: false,
      mhaWatchlist: false,
      summary: 'ITD e-Filing database record clean. No adverse compliance alerts.'
    },

    docSvg: `
      <svg viewBox="0 0 420 270" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="420" height="270" rx="10" fill="#E0F2FE"/>
        <rect x="12" y="12" width="396" height="246" rx="8" stroke="#0284C7" stroke-width="1.5" fill="#F0F9FF"/>
        <rect x="12" y="12" width="396" height="28" rx="4" fill="#0369A1"/>
        <text x="24" y="30" fill="#FFFFFF" font-size="10" font-weight="900" font-family="sans-serif">आयकर विभाग / INCOME TAX DEPARTMENT</text>
        <text x="290" y="30" fill="#E0F2FE" font-size="9" font-family="monospace">GOVT OF INDIA</text>
        <circle cx="38" cy="62" r="14" fill="#0284C7" opacity="0.3"/>
        <text x="32" y="66" fill="#0369A1" font-size="9" font-family="sans-serif" font-weight="bold">IND</text>
        <text x="60" y="58" fill="#0C4A6E" font-size="9" font-weight="bold" font-family="sans-serif">स्थायी लेखा संख्या कार्ड / PERMANENT ACCOUNT NUMBER CARD</text>
        <!-- Photo -->
        <rect x="28" y="82" width="90" height="110" rx="4" fill="#BAE6FD" stroke="#0284C7"/>
        <circle cx="73" cy="122" r="22" fill="#FCD34D"/>
        <path d="M51 112 C51 98, 95 98, 95 112 C95 125, 51 125, 51 112 Z" fill="#1E293B"/>
        <circle cx="65" cy="120" r="2.5" fill="#0F172A"/>
        <circle cx="81" cy="120" r="2.5" fill="#0F172A"/>
        <path d="M42 190 C42 160, 104 160, 104 190 Z" fill="#0369A1"/>
        <!-- Signature -->
        <rect x="28" y="200" width="90" height="26" fill="#FFFFFF" stroke="#94A3B8" rx="3"/>
        <path d="M35 215 Q50 205 65 218 T95 212" stroke="#0F172A" stroke-width="1.5" fill="none"/>
        <text x="32" y="234" fill="#64748B" font-size="7" font-family="monospace">SIGNATURE / हस्ताक्षर</text>
        <!-- Details -->
        <text x="135" y="90" fill="#64748B" font-size="8" font-family="monospace">NAME / नाम</text>
        <text x="135" y="104" fill="#0F172A" font-size="12" font-weight="bold" font-family="sans-serif">RAJESH KUMAR VERMA</text>
        <text x="135" y="122" fill="#64748B" font-size="8" font-family="monospace">FATHER'S NAME / पिता का नाम</text>
        <text x="135" y="134" fill="#0F172A" font-size="10" font-family="sans-serif">SURESH VERMA</text>
        <text x="135" y="152" fill="#64748B" font-size="8" font-family="monospace">DATE OF BIRTH / जन्म की तारीख</text>
        <text x="135" y="164" fill="#0F172A" font-size="10" font-family="monospace">12/03/1988</text>
        <!-- PAN Number -->
        <rect x="135" y="176" width="250" height="34" rx="6" fill="#0284C7" opacity="0.1" stroke="#0284C7"/>
        <text x="145" y="198" fill="#0369A1" font-size="15" font-weight="900" font-family="monospace" letter-spacing="3">ABCDE1234F</text>
        <rect x="330" y="82" width="60" height="60" rx="4" fill="#FFFFFF" stroke="#CBD5E1"/>
        <text x="340" y="115" fill="#64748B" font-size="8" font-family="monospace">NSDL QR</text>
      </svg>
    `,

    selfieSvg: `
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="160" height="160" fill="#0A0F1D"/>
        <circle cx="80" cy="72" r="32" fill="#FCD34D" opacity="0.9"/>
        <path d="M48 68 C48 45, 112 45, 112 68 C104 52, 56 52, 48 68 Z" fill="#1E293B"/>
        <circle cx="68" cy="70" r="3.5" fill="#0F172A"/>
        <circle cx="92" cy="70" r="3.5" fill="#0F172A"/>
        <path d="M72 88 Q80 94 88 88" stroke="#0F172A" stroke-width="2" fill="none"/>
        <path d="M30 160 C30 115, 130 115, 130 160 Z" fill="#0369A1"/>
      </svg>
    `
  },
  {
    id: 'ind-pan-forged-karan',
    label: 'Case 8: Forged PAN Card (Altered Number & Resampling Spliced)',
    tag: 'Flagged · Splicing Anomaly',
    tagType: 'danger',
    travellerName: 'Karan Malhotra (Forged)',
    nationality: 'IND',
    docType: 'INDIAN PAN CARD (TAMPERED)',
    docNumber: 'BKZPK9421M',
    gender: 'M',
    dob: '19/08/1993',
    expiryDate: 'PERMANENT',
    issueDate: '20/11/2016',
    issuingCountry: 'IND',
    placeOfBirth: 'MUMBAI, MAHARASHTRA',
    rpo: 'NSDL / FORGED SYNTHETIC',
    mrzLine1: 'PAN<INDMALHOTRA<<KARAN<<<<<<<<<<<<<<<<<<<<<<',
    mrzLine2: 'BKZPK9421M8IND9308192M<<<<<<<<<<<<<<<<<<<<04',

    isFake: true,
    verdictTitle: 'FLAGGED FOR HUMAN REVIEW · SUSPICIOUS VISUAL TAMPERING DETECTED',
    riskScore: 94,
    riskTier: 'CRITICAL',

    qualityCheck: { resolution: '1080p', blur: 'None', glare: 'None' },
    checksumStatus: { valid: true, details: 'Alphanumeric syntax passes standard regex, but digital texture analysis indicates forgery.' },
    forensics: {
      tampered: true,
      confidence: 97.8,
      type: 'Text Splicing & Boundary Inpainting',
      summary: 'High ELA noise spikes around the PAN alphanumeric string and photo boundary. Dual-stage model detected 98.94% tampering confidence with localized font kerning inconsistency.',
      anomalyBox: { x: 135, y: 176, w: 250, h: 34, label: 'Altered PAN String (ELA Seam 97.8%)' }
    },
    biometrics: {
      match: false,
      faceSimilarity: 32.1,
      livenessScore: 98.4,
      attackDetected: false,
      summary: 'Face mismatch: live applicant does not match the spliced photo on the PAN card (ArcFace similarity 32.1%).'
    },
    databaseCheck: {
      interpolSltd: false,
      mhaWatchlist: false,
      summary: 'PAN Number BKZPK9421M is registered under another entity in ITD database (Identity Theft Discrepancy).'
    },

    docSvg: `
      <svg viewBox="0 0 420 270" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="420" height="270" rx="10" fill="#E0F2FE"/>
        <rect x="12" y="12" width="396" height="246" rx="8" stroke="#E11D48" stroke-width="2" fill="#F0F9FF"/>
        <rect x="12" y="12" width="396" height="28" rx="4" fill="#0369A1"/>
        <text x="24" y="30" fill="#FFFFFF" font-size="10" font-weight="900" font-family="sans-serif">आयकर विभाग / INCOME TAX DEPARTMENT</text>
        <text x="290" y="30" fill="#E0F2FE" font-size="9" font-family="monospace">GOVT OF INDIA</text>
        <!-- Spliced Photo with Red Anomaly Border -->
        <rect x="28" y="82" width="90" height="110" rx="4" fill="#BAE6FD" stroke="#E11D48" stroke-width="2"/>
        <circle cx="73" cy="122" r="22" fill="#F87171"/>
        <path d="M51 112 C51 98, 95 98, 95 112 C95 125, 51 125, 51 112 Z" fill="#450A0A"/>
        <circle cx="65" cy="120" r="2.5" fill="#0F172A"/>
        <circle cx="81" cy="120" r="2.5" fill="#0F172A"/>
        <path d="M42 190 C42 160, 104 160, 104 190 Z" fill="#991B1B"/>
        <rect x="28" y="194" width="90" height="14" fill="#FEE2E2" stroke="#EF4444" rx="2"/>
        <text x="32" y="204" fill="#991B1B" font-size="6.5" font-family="monospace" font-weight="bold">SPLICED PHOTO HALO</text>
        <!-- Details -->
        <text x="135" y="90" fill="#64748B" font-size="8" font-family="monospace">NAME / नाम</text>
        <text x="135" y="104" fill="#0F172A" font-size="12" font-weight="bold" font-family="sans-serif">KARAN MALHOTRA</text>
        <text x="135" y="122" fill="#64748B" font-size="8" font-family="monospace">FATHER'S NAME / पिता का नाम</text>
        <text x="135" y="134" fill="#0F172A" font-size="10" font-family="sans-serif">VINOD MALHOTRA</text>
        <text x="135" y="152" fill="#64748B" font-size="8" font-family="monospace">DATE OF BIRTH / जन्म की तारीख</text>
        <text x="135" y="164" fill="#0F172A" font-size="10" font-family="monospace">19/08/1993</text>
        <!-- Spliced PAN Number Area -->
        <rect x="135" y="176" width="250" height="34" rx="6" fill="#FEE2E2" stroke="#E11D48" stroke-width="2"/>
        <text x="145" y="198" fill="#BE123C" font-size="15" font-weight="900" font-family="monospace" letter-spacing="3">BKZPK9421M</text>
        <rect x="140" y="214" width="130" height="14" fill="#EF4444" rx="2"/>
        <text x="145" y="224" fill="#FFFFFF" font-size="7" font-family="monospace" font-weight="bold">ELA SPLICING SEAM: 97.8%</text>
      </svg>
    `,

    selfieSvg: `
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect width="160" height="160" fill="#0A0F1D"/>
        <circle cx="80" cy="72" r="32" fill="#FCD34D" opacity="0.9"/>
        <path d="M48 68 C48 45, 112 45, 112 68 C104 52, 56 52, 48 68 Z" fill="#1E293B"/>
        <circle cx="68" cy="70" r="3.5" fill="#0F172A"/>
        <circle cx="92" cy="70" r="3.5" fill="#0F172A"/>
        <path d="M72 88 Q80 94 88 88" stroke="#0F172A" stroke-width="2" fill="none"/>
        <path d="M30 160 C30 115, 130 115, 130 160 Z" fill="#1E293B"/>
      </svg>
    `
  }
];
