import zipfile
import io
from PIL import Image
import numpy as np

with zipfile.ZipFile(r"C:\Users\HP\Downloads\test_aadhaar_under20mb.zip") as zf:
    names = zf.namelist()
    # Find matching triplet (clean, mild, severe) for same ID and condition
    id_cond = {}
    for n in names:
        parts = n.split('.')[0].split('_')
        pid = parts[0]
        cond = parts[2]
        sev = parts[3]
        key = (pid, cond)
        if key not in id_cond:
            id_cond[key] = {}
        id_cond[key][sev] = n

    for key, sev_dict in list(id_cond.items())[:6]:
        pid, cond = key
        print(f"\nComparing triplet for {pid} {cond}:")
        if 'clean' in sev_dict and 'mild' in sev_dict and 'severe' in sev_dict:
            img_clean = np.array(Image.open(io.BytesIO(zf.read(sev_dict['clean']))).convert('RGB'), dtype=np.float32)
            img_mild = np.array(Image.open(io.BytesIO(zf.read(sev_dict['mild']))).convert('RGB'), dtype=np.float32)
            img_severe = np.array(Image.open(io.BytesIO(zf.read(sev_dict['severe']))).convert('RGB'), dtype=np.float32)
            
            diff_mild = np.abs(img_clean - img_mild)
            diff_severe = np.abs(img_clean - img_severe)
            
            non_zero_mild = np.mean(diff_mild > 5) * 100
            non_zero_sev = np.mean(diff_severe > 5) * 100
            max_mild = np.max(diff_mild)
            max_sev = np.max(diff_severe)
            
            print(f"  Condition: {cond}")
            print(f"  Clean: {sev_dict['clean']}, Mild: {sev_dict['mild']}, Severe: {sev_dict['severe']}")
            print(f"  Diff mild vs clean: {non_zero_mild:.2f}% pixels diff > 5, max diff: {max_mild}")
            print(f"  Diff severe vs clean: {non_zero_sev:.2f}% pixels diff > 5, max diff: {max_sev}")
