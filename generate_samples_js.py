import os
import base64
import json

public_samples_dir = r"C:\Users\HP\.gemini\antigravity\scratch\fake-identity-screening-system\public\samples"
out_js_path = r"C:\Users\HP\.gemini\antigravity\scratch\fake-identity-screening-system\src\data\datasetSamples.js"

sample_defs = [
    {
        "id": "aadhaar-clean-c2",
        "name": "UIDAI Aadhaar Card (Clean / Authentic)",
        "docType": "aadhaar",
        "groundTruth": "CLEAN",
        "condition": "C2 Baseline (Intact Guilloche Pattern)",
        "filename": "P000291_aadhaar_C2_clean.jpg",
        "description": "Authentic Aadhaar layout, natural paper sensor noise, consistent UIDAI font kerning.",
        "expectedVerdict": "LOW_VISUAL_SUSPICION",
        "expectedAction": "Standard Processing (Proceed to UIDAI Issuer Verification)"
    },
    {
        "id": "aadhaar-mild-c1",
        "name": "UIDAI Aadhaar Card (Mild Alteration)",
        "docType": "aadhaar",
        "groundTruth": "MILD_FORGERY",
        "condition": "C1 Manipulation (Copy-Move Font Substitution)",
        "filename": "P000291_aadhaar_C1_mild.jpg",
        "description": "Mild font distortion and localized compression discrepancy around identity text.",
        "expectedVerdict": "FLAG_FOR_SECONDARY_REVIEW",
        "expectedAction": "Route to Level-1 Compliance Officer (Secondary Inspection)"
    },
    {
        "id": "aadhaar-severe-c3",
        "name": "UIDAI Aadhaar Card (Severe Splicing)",
        "docType": "aadhaar",
        "groundTruth": "SEVERE_FORGERY",
        "condition": "C3 Tampering (Photo Border Splicing & High ELA Seam)",
        "filename": "P000291_aadhaar_C3_severe.jpg",
        "description": "High ELA residual spike, photo perimeter halo, spliced portrait region.",
        "expectedVerdict": "FLAG_FOR_URGENT_REVIEW",
        "expectedAction": "Route to Senior Compliance Reviewer (Urgent Inspection Required)"
    },
    {
        "id": "pan-clean-c2",
        "name": "Income Tax PAN Card (Clean / Authentic)",
        "docType": "pan",
        "groundTruth": "CLEAN",
        "condition": "C2 Baseline (Authentic NSDL / UTIITSL Pattern)",
        "filename": "P000129_pan_C2_clean.jpg",
        "description": "Pristine PAN card, intact hologram gradient, uniform high-frequency response.",
        "expectedVerdict": "LOW_VISUAL_SUSPICION",
        "expectedAction": "Standard Processing (Proceed to ITD/NSDL Issuer Verification)"
    },
    {
        "id": "pan-mild-c1",
        "name": "Income Tax PAN Card (Mild Alteration)",
        "docType": "pan",
        "groundTruth": "MILD_FORGERY",
        "condition": "C1 Manipulation (PAN Number Re-compression)",
        "filename": "P000129_pan_C1_mild.jpg",
        "description": "Subtle compression noise variance across alphanumeric PAN string.",
        "expectedVerdict": "FLAG_FOR_SECONDARY_REVIEW",
        "expectedAction": "Route to Level-1 Compliance Officer (Secondary Inspection)"
    },
    {
        "id": "pan-severe-c00",
        "name": "Income Tax PAN Card (Severe Tampering)",
        "docType": "pan",
        "groundTruth": "SEVERE_FORGERY",
        "condition": "C00 Tampering (Heavy Resampling & Photo Splicing)",
        "filename": "P000129_pan_C00_severe.jpg",
        "description": "Severe resolution degradation, blur mask, boundary discontinuity.",
        "expectedVerdict": "FLAG_FOR_URGENT_REVIEW",
        "expectedAction": "Route to Senior Compliance Reviewer (Urgent Inspection Required)"
    }
]

for s in sample_defs:
    fpath = os.path.join(public_samples_dir, s["filename"])
    if os.path.exists(fpath):
        with open(fpath, "rb") as f:
            b64 = base64.b64encode(f.read()).decode("utf-8")
            s["dataUrl"] = f"data:image/jpeg;base64,{b64}"
            s["publicUrl"] = f"/samples/{s['filename']}"

content = f"// Pre-extracted test dataset samples from Aadhaar & PAN test archives\n"
content += f"export const DATASET_TEST_SAMPLES = {json.dumps(sample_defs, indent=2)};\n"

with open(out_js_path, "w", encoding="utf-8") as f:
    f.write(content)

print(f"Generated {out_js_path} with {len(sample_defs)} embedded dataset samples.")
