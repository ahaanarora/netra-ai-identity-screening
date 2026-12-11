import zipfile
import os
import numpy as np

downloads = r"C:\Users\HP\Downloads"

from train_netra_model import extract_forensic_features, FEATURE_NAMES

with zipfile.ZipFile(os.path.join(downloads, "pan train.zip"), 'r') as zf_tr:
    names_tr = [n for n in zf_tr.namelist() if n.endswith('.jpg')]
    # sample 1 clean, 1 mild, 1 severe
    clean_tr = [n for n in names_tr if 'clean' in n][0]
    mild_tr = [n for n in names_tr if 'mild' in n][0]
    sev_tr = [n for n in names_tr if 'severe' in n][0]
    f_clean_tr = extract_forensic_features(zf_tr.read(clean_tr))
    f_mild_tr = extract_forensic_features(zf_tr.read(mild_tr))
    f_sev_tr = extract_forensic_features(zf_tr.read(sev_tr))

with zipfile.ZipFile(os.path.join(downloads, "test_pan_card_under20mb.zip"), 'r') as zf_te:
    names_te = [n for n in zf_te.namelist() if n.endswith('.jpg')]
    clean_te = [n for n in names_te if 'clean' in n][0]
    mild_te = [n for n in names_te if 'mild' in n][0]
    sev_te = [n for n in names_te if 'severe' in n][0]
    f_clean_te = extract_forensic_features(zf_te.read(clean_te))
    f_mild_te = extract_forensic_features(zf_te.read(mild_te))
    f_sev_te = extract_forensic_features(zf_te.read(sev_te))

print(f"{'Feature':25s} | {'Tr Clean':10s} | {'Te Clean':10s} | {'Tr Mild':10s} | {'Te Mild':10s} | {'Tr Sev':10s} | {'Te Sev':10s}")
print("-" * 90)
for i, name in enumerate(FEATURE_NAMES):
    print(f"{name:25s} | {f_clean_tr[i]:10.2f} | {f_clean_te[i]:10.2f} | {f_mild_tr[i]:10.2f} | {f_mild_te[i]:10.2f} | {f_sev_tr[i]:10.2f} | {f_sev_te[i]:10.2f}")
