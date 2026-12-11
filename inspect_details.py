import zipfile
import io
from PIL import Image
import numpy as np

downloads_dir = r"C:\Users\HP\Downloads"

with zipfile.ZipFile(r"C:\Users\HP\Downloads\test_aadhaar_under20mb.zip") as zf:
    names = zf.namelist()
    classes = [n.split('_')[-1].split('.')[0] for n in names if '_' in n]
    conditions = [n.split('_')[2] for n in names if len(n.split('_')) >= 3]
    from collections import Counter
    print("Test Aadhaar Classes:", Counter(classes))
    print("Test Aadhaar Conditions:", Counter(conditions))
    
    # Read one sample
    sample_data = zf.read(names[0])
    im = Image.open(io.BytesIO(sample_data))
    print(f"Sample {names[0]}: size={im.size}, mode={im.mode}")

with zipfile.ZipFile(r"C:\Users\HP\Downloads\test_pan_card_under20mb.zip") as zf:
    names = zf.namelist()
    classes = [n.split('_')[-1].split('.')[0] for n in names if '_' in n]
    conditions = [n.split('_')[2] for n in names if len(n.split('_')) >= 3]
    from collections import Counter
    print("\nTest PAN Classes:", Counter(classes))
    print("Test PAN Conditions:", Counter(conditions))
    
    # Read one sample
    sample_data = zf.read(names[0])
    im = Image.open(io.BytesIO(sample_data))
    print(f"Sample {names[0]}: size={im.size}, mode={im.mode}")
