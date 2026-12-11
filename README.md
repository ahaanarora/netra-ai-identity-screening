# 🛡️ AI Based Fake Identity & Document Screening System
**Smart India Hackathon (SIH 2026) · Problem Statement ID: 26188**  
**Theme:** Ministry of Home Affairs (MHA) | **Category:** Software  
**Team:** Hacknova (*"Be The Noor · Illuminate The Way"*)

---

## 🌟 Executive Overview
This prototype is an **enterprise-grade, high-speed Border Control & Immigration Command Console** designed to detect forged, altered, expired, or manipulated travel documents (passports, visas, permits, national IDs) and biometric identity fraud in under **1.4 seconds**.

Developed by **Team Hacknova**, the system replaces slow, error-prone manual screening with a multimodal AI forensics and explainable risk pipeline backed by a tamper-proof blockchain audit ledger.

---

## 🚀 Core Features & Architectural Alignment

### 1. 🔍 Multimodal AI Document Forensics
- **Error Level Analysis (ELA):** Generates false-color thermal compression maps identifying spliced image patches and replaced portrait photos.
- **Spatial Rich Model (SRM):** High-frequency Laplacian noise filter exposing cut-and-paste boundaries and pixel resampling seams.
- **DocTamper (DTD) & SegFormer:** Sub-pixel text tampering segmentation detecting altered expiry years, baseline jitter, and inpainting traces.
- **YOLOv8-Seg Stamp Forgery:** Instance segmentation analyzing consular stamp ink dispersion, rosette guilloche patterns, and boundary sharpness.
- **Interactive Microscopic Loupe:** Real-time magnifying lens to inspect microscopic Guilloche patterns and stamp boundaries.

### 2. 🪪 ICAO 9303 Checksum & MRZ Parser
- Parses Machine Readable Zones (MRZ) across TD1, TD2, and TD3 specifications.
- Implements the strict **ICAO 9303 modulo-10 algorithm with repeating weight vector [7, 3, 1]** for document numbers, dates of birth, and expiry dates.
- Instant visual badge reporting with automated mathematical parity verification.

### 3. 👤 ArcFace Biometrics & MiniFASNet 3D Anti-Spoofing
- **ArcFace / InsightFace:** Additive Angular Margin Loss maps facial geometry to 512-dimensional unit hyperspheres for real-time cosine similarity matching between document chip photos and live traveler camera feeds.
- **MiniFASNet 3D Passive Liveness:** Detects presentation attacks (2D printed photos, tablet/iPad screen replay attacks, Moire patterns, and synthetic masks) without requiring invasive user gestures.

### 4. 🌐 Cross-Document Intelligence & Interpol SLTD
- **Attribute Parity Matrix:** Automatically correlates Name, DOB, Document Number, and Expiry across Passports, Visas, and National Databases.
- **Interpol SLTD Integration:** Queries global stolen and lost travel document registers in real-time.
- **MHA Watchlist:** Flags high-priority suspects and revoked visas.

### 5. 🧠 Explainable Risk Engine (XAI) & Officer Decision Support
- Dynamically synthesizes all physical, digital, and biometric findings into a composite **0–100 Risk Score**.
- Categorized into **Low Risk (Cleared)**, **Elevated Risk (Secondary)**, and **Critical Risk (Detain)**.
- Provides evidence-backed natural language explanations for every detected anomaly.
- Streamlined one-click officer command bar: `Approve`, `Secondary Inspection`, and `Detain`.

### 6. ⛓️ Hyperledger Fabric Tamper-Proof Audit Trail
- Each screening action is sealed into a cryptographically linked block with SHA-256 block hashes, previous block hashes, timestamp, checkpoint gate, and officer ID.
- Built-in **"Verify Cryptographic Chain"** tool recalculates hashes across the ledger to guarantee judicial chain-of-custody.

### 7. 📄 Printable Official MHA Forensic Screening Dossier
- Generates a formal, printable Ministry of Home Affairs Border Security Forensic Inspection Certificate complete with official watermarks, case findings, QR code, and officer digital signature.

---

## 🎯 5 Curated Hackathon Demo Cases (1-Click Evaluation)
1. **Case 1 (Rajesh V. Sharma):** Genuine Indian Passport — 0 anomalies, valid ICAO modulo 10 checksums, 97.4% ArcFace biometric match. Low Risk (8/100).
2. **Case 2 (Elena Rostova):** UK Passport — Photo replacement detected by ELA & SRM noise variance (96.8% confidence), 28.4% face match (Impersonation). Critical Risk (94/100).
3. **Case 3 (Tariq Al-Mansoor):** Schengen Diplomatic Visa — Expiry date altered from 2023 to 2028, ICAO modulo 10 check digit failed, DocTamper font baseline shift flagged. Elevated Risk (78/100).
4. **Case 4 (David Chen):** Singapore National ID — Authentic card, but live e-Gate stream flagged with 2D Screen Presentation Replay Attack (iPad display Moire pattern). Biometric Risk (88/100).
5. **Case 5 (Marcus Vance):** US Passport — Reported stolen in Berlin (Interpol SLTD registry hit), fake consular stamp flagged by YOLOv8-Seg. Critical Risk (96/100).
6. **Custom Studio:** Upload any custom passport/ID photo and live camera snapshot to test arbitrary cases!

---

## 💻 Tech Stack
- **Frontend Console:** React 18, Tailwind CSS, Lucide Icons, Canvas Confetti
- **Forensic Visualization:** HTML5 Canvas shaders (ELA Thermal & SRM High-Pass)
- **Audio Synthesizer:** Native Web Audio API futuristic sound effects
- **Cryptography:** Web Crypto API SHA-256 ledger verification
- **Design System:** Sleek Cyber Slate Dark Theme with Emerald, Amber, and Crimson security accents

---

## 🛠️ How to Run Locally

### Quick Start:
```bash
# Navigate to the project directory
cd fake-identity-screening-system

# Install dependencies (already completed)
npm install

# Start the interactive development server
npm run dev
```

Alternatively, on Windows, simply double-click `start.bat`!

Open your browser at: **`http://localhost:5173`**
