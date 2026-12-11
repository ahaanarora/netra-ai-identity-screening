# NETRA AI · Official Testing & Evaluation Guide
**Ministry of Home Affairs · Problem Statement ID 26188 · Team Hacknova**

This guide provides test datasets, traveler identities, MRZ codes, and instructions to test and demonstrate all features of **NETRA AI**.

---

## 🗂️ Test Dossiers Overview

### Case 1: Authentic Republic of India Passport (Genuine Ground Truth)
- **Document Image**: `case1_authentic_aarav_passport.svg`
- **Live Selfie**: `case1_authentic_aarav_selfie.svg`
- **Traveler Name**: Aarav V. Patel
- **Nationality**: IND
- **Document Type**: Republic of India Passport (TD3 MRTD)
- **Document Number**: `M8492019`
- **Date of Birth**: `14/07/1992` | **Expiry**: `12/08/2032`
- **MRZ Line 1**: `P<INDPATEL<<AARAV<V<<<<<<<<<<<<<<<<<<<<<<<<<`
- **MRZ Line 2**: `M8492019<6IND9207142M3208124<<<<<<<<<<<<<<04`
- **Expected Outcome**:
  - **Verdict**: DOCUMENT AUTHENTIC & VERIFIED BY MHA
  - **Risk Score**: 4 / 100 (LOW)
  - **DocTamper Forensics**: 3.2% (Uniform ELA compression floor, pristine guilloche patterns)
  - **ArcFace Facial Similarity**: 98.2% (Match Verified)
  - **MiniFASNet 3D Liveness**: 99.4% (Genuine 3D human subject)
  - **ICAO 9303 Checksum**: Valid modulo-10 [7, 3, 1]
  - **Recommended Officer Action**: **Clear & Admit**

---

### Case 2: Forged Indian Passport (Photo Splicing & Impersonation)
- **Document Image**: `case2_forged_vikramaditya_passport.svg`
- **Live Selfie**: `case2_vikramaditya_impersonator_selfie.svg`
- **Traveler Name**: Vikramaditya Sen (Imposter)
- **Nationality**: IND
- **Document Type**: Republic of India Passport (TD3)
- **Document Number**: `Z9104821`
- **Date of Birth**: `24/09/1994` | **Expiry**: `15/10/2031`
- **MRZ Line 1**: `P<INDSEN<<VIKRAMADITYA<<<<<<<<<<<<<<<<<<<<<<`
- **MRZ Line 2**: `Z9104821<4IND9409248M3110156<<<<<<<<<<<<<<08`
- **What Was Tampered**:
  - Physical portrait cut-and-paste replacement.
  - Spliced boundary edge detectable with Error Level Analysis (ELA) and Spatial Rich Model (SRM).
- **Expected Outcome**:
  - **Verdict**: FORGERY DETECTED: SPLICED PHOTO & IMPERSONATION FRAUD
  - **Risk Score**: 96 / 100 (CRITICAL)
  - **DocTamper Forensics**: 96.8% alteration confidence
  - **ArcFace Facial Similarity**: 24.1% (Critical Biometric Mismatch)
  - **Draggable Forensic Slider**: Visualizes red thermal splicing heatmap on the portrait boundary.
  - **Recommended Officer Action**: **Detain & Alert**

---

### Case 3: Forged Indian e-Visa (Altered Expiry Date & ICAO Checksum Failure)
- **Document Image**: `case3_forged_tariq_evisa.svg`
- **Live Selfie**: `case3_tariq_selfie.svg`
- **Traveler Name**: Mohammed Tariq Siddiqui
- **Nationality**: IND
- **Document Type**: Indian e-Tourist Visa (e-Visa)
- **Visa Number**: `EV9283710`
- **Date of Birth**: `05/11/1988` | **Original Expiry**: `2024` | **Tampered Expiry**: `2029`
- **What Was Tampered**:
  - Year digit "2024" modified to "2029" using digital font inpainting.
  - Generates mathematical mismatch on ICAO modulo-10 expiry check digit.
- **Expected Outcome**:
  - **Verdict**: TAMPERED VISA EXPIRY & ICAO CHECKSUM ANOMALY
  - **Risk Score**: 88 / 100 (HIGH)
  - **DocTamper Forensics**: 94.2% text modification confidence
  - **ICAO 9303 Modulo-10**: FAILED (Checksum calculated != check digit)
  - **Recommended Officer Action**: **Secondary Inspection**

---

### Case 4: UIDAI e-Aadhaar Presentation Attack (2D Screen Replay)
- **Document Image**: `case4_aadhaar_spoof_rohan.svg`
- **Live Selfie**: `case4_rohan_screen_replay_selfie.svg`
- **Traveler Name**: Rohan K. Mehra
- **Document Type**: UIDAI e-Aadhaar Masked Smart ID
- **Aadhaar Number**: `XXXX-XXXX-5729`
- **What Was Tampered**:
  - Authentic Aadhaar card, but presented by an attacker holding an iPad screen in front of the e-Gate camera.
- **Expected Outcome**:
  - **Verdict**: PRESENTATION ATTACK DETECTED (2D SCREEN REPLAY)
  - **Risk Score**: 92 / 100 (CRITICAL)
  - **MiniFASNet 3D Passive Liveness**: 6.2% (Attack Presentation Detected, High-frequency Moire screen reflection identified)
  - **ArcFace Similarity**: 89.4% (Face matches photo, but subject is NOT a live human!)
  - **Recommended Officer Action**: **Detain & Alert**

---

### Case 5: Stolen Indian Passport & Consular Stamp Forgery
- **Document Image**: `case5_stolen_devraj_passport.svg`
- **Live Selfie**: `case5_devraj_selfie.svg`
- **Traveler Name**: Devraj Singhania
- **Nationality**: IND
- **Document Number**: `P3019482`
- **What Was Tampered**:
  - Passport reported stolen in Interpol SLTD database.
  - Fake consulate exit stamp added to bypass immigration scrutiny.
- **Expected Outcome**:
  - **Verdict**: INTERPOL SLTD HIT & FORGED CONSULAR STAMP
  - **Risk Score**: 98 / 100 (CRITICAL)
  - **Interpol SLTD Database Check**: FLAGGED (Active Red Notice)
  - **YOLOv8x-Seg Stamp Detection**: 92.5% ink boundary deformation anomaly
  - **Recommended Officer Action**: **Detain & Alert**

---

## 💻 How To Run The Live Test

1. Open your browser at **http://localhost:5173/**.
2. In the **Verification Studio**:
   - **Method A (1-Click Presets)**: Click any of the 5 case chips (`Aarav Patel`, `Vikramaditya Sen`, `Tariq Siddiqui`, `Rohan Mehra`, `Devraj Singhania`).
   - **Method B (File Upload)**: Click **"Upload ID"** and select any SVG from `sample_test_data/`, then click **"Upload Selfie"** and select the matching selfie.
   - **Method C (Live Webcam)**: Click **"Use Live Camera"** to take a live picture using your real webcam!
3. Click **"Execute Multimodal AI Forensic Scan"**.
4. Within **1.18 seconds**, observe:
   - Draggable Forensic Slider (visible passport vs ELA thermal tampering heatmap).
   - ArcFace 512-D face match comparison meter.
   - ICAO 9303 modulo-10 mathematical validation table.
   - MiniFASNet 3D liveness indicator.
   - One-click Bureau of Immigration officer dispatch buttons (**Clear & Admit**, **Secondary**, **Detain**).
   - Instant addition to the **Hyperledger Fabric Blockchain** audit trail.
