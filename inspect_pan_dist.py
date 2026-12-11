import zipfile
import os
import numpy as np
from collections import Counter

downloads = r"C:\Users\HP\Downloads"

from train_netra_model import load_dataset, FEATURE_NAMES

X_te_p, y_te_p, meta_te_p = load_dataset(os.path.join(downloads, "test_pan_card_under20mb.zip"), "pan")
X_tr_p, y_tr_p, meta_tr_p = load_dataset(os.path.join(downloads, "pan train.zip"), "pan", max_per_class=100)

print("\nTest PAN labels distribution:", Counter(y_te_p))
print("Train PAN labels distribution:", Counter(y_tr_p))

lap_idx = FEATURE_NAMES.index("laplacian_variance")
print("\nTrain PAN Laplacian Variance mean by class:")
for c in [0, 1, 2]:
    vals = X_tr_p[y_tr_p == c, lap_idx]
    print(f"  Class {c}: min={np.min(vals):.1f}, mean={np.mean(vals):.1f}, max={np.max(vals):.1f}")

print("\nTest PAN Laplacian Variance mean by class:")
for c in [0, 1, 2]:
    vals = X_te_p[y_te_p == c, lap_idx]
    print(f"  Class {c}: min={np.min(vals):.1f}, mean={np.mean(vals):.1f}, max={np.max(vals):.1f}")
