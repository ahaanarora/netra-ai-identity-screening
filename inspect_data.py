import zipfile
import os
import glob
from collections import Counter

downloads_dir = r"C:\Users\HP\Downloads"
zip_files = [
    "test_pan_card_under20mb.zip",
    "test_aadhaar_under20mb.zip",
    "aadhaar train.zip",
    "pan train.zip"
]

print("=== INSPECTING ZIP FILES IN DOWNLOADS ===")
for zname in zip_files:
    zpath = os.path.join(downloads_dir, zname)
    if not os.path.exists(zpath):
        print(f"[MISSING] {zpath}")
        continue
    size_mb = os.path.getsize(zpath) / (1024 * 1024)
    print(f"\n[EXISTS] {zname} ({size_mb:.2f} MB)")
    with zipfile.ZipFile(zpath, 'r') as zf:
        infolist = zf.infolist()
        total_files = len(infolist)
        img_files = [f.filename for f in infolist if f.filename.lower().endswith(('.jpg', '.jpeg', '.png'))]
        print(f"  Total items: {total_files}, Image files: {len(img_files)}")
        
        # Check directory structure or file patterns
        top_dirs = Counter()
        corruption_types = Counter()
        for f in img_files[:200]:
            parts = f.replace('\\', '/').split('/')
            if len(parts) > 1:
                top_dirs[parts[0]] += 1
            # check condition code in filename e.g. C00, C01, C1, C2, C3, C4
            for c in ['C00', 'C01', 'C1', 'C2', 'C3', 'C4']:
                if c in f:
                    corruption_types[c] += 1
                    break
        print(f"  Top dirs sample: {dict(top_dirs)}")
        print(f"  Corruption sample: {dict(corruption_types)}")
        print(f"  Sample 5 filenames:")
        for name in img_files[:5]:
            print(f"    - {name}")
