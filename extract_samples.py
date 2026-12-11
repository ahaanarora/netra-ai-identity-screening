import zipfile
import os
from PIL import Image

workspace = r"C:\Users\HP\.gemini\antigravity\scratch\fake-identity-screening-system"
out_dir = os.path.join(workspace, "sample_test_data", "extracted_test_samples")
os.makedirs(out_dir, exist_ok=True)

for zname, prefix in [("test_aadhaar_under20mb.zip", "aadhaar"), ("test_pan_card_under20mb.zip", "pan")]:
    zpath = os.path.join(r"C:\Users\HP\Downloads", zname)
    with zipfile.ZipFile(zpath, 'r') as zf:
        # Extract 2 of clean, 2 of mild, 2 of severe for varied conditions
        by_class = {'clean': [], 'mild': [], 'severe': []}
        for n in zf.namelist():
            cls = n.split('.')[0].split('_')[-1]
            if cls in by_class and len(by_class[cls]) < 3:
                by_class[cls].append(n)
        
        for cls, files in by_class.items():
            for f in files:
                data = zf.read(f)
                out_path = os.path.join(out_dir, f)
                with open(out_path, 'wb') as out_f:
                    out_f.write(data)
                print(f"Extracted: {f} ({len(data)} bytes)")

print("\nExtracted samples ready in:", out_dir)
