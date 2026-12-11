import zipfile
import os
import json
import numpy as np
from sklearn.ensemble import RandomForestClassifier, ExtraTreesClassifier
from sklearn.metrics import accuracy_score, precision_recall_fscore_support, classification_report
import joblib

# Let's inspect the PAN training and test sets directly
downloads = r"C:\Users\HP\Downloads"
workspace = r"C:\Users\HP\.gemini\antigravity\scratch\fake-identity-screening-system"

from train_netra_model import load_dataset, FEATURE_NAMES

print("Loading PAN train and test specifically...")
X_tr_pan, y_tr_pan, meta_tr_pan = load_dataset(
    os.path.join(downloads, "pan train.zip"), "pan", max_per_class=1000
)
X_te_pan, y_te_pan, meta_te_pan = load_dataset(
    os.path.join(downloads, "test_pan_card_under20mb.zip"), "pan", max_per_class=None
)

# Train PAN-specific model
rf_pan = RandomForestClassifier(n_estimators=100, max_depth=16, random_state=42, n_jobs=-1)
rf_pan.fit(X_tr_pan, y_tr_pan)
y_pred_pan = rf_pan.predict(X_te_pan)

acc_3class = accuracy_score(y_te_pan, y_pred_pan)
acc_bin = accuracy_score((y_te_pan > 0).astype(int), (y_pred_pan > 0).astype(int))

print(f"\n[DEDICATED PAN MODEL RESULTS]")
print(f"  3-Class Test Accuracy: {acc_3class*100:.2f}%")
print(f"  Binary Flag Accuracy: {acc_bin*100:.2f}%")
print(classification_report(y_te_pan, y_pred_pan, target_names=['Clean', 'Mild', 'Severe']))

# Now test a Unified Model with doc_type feature (0 for Aadhaar, 1 for PAN)
X_tr_aadhaar, y_tr_aadhaar, _ = load_dataset(
    os.path.join(downloads, "aadhaar train.zip"), "aadhaar", max_per_class=1000
)
X_te_aadhaar, y_te_aadhaar, _ = load_dataset(
    os.path.join(downloads, "test_aadhaar_under20mb.zip"), "aadhaar", max_per_class=None
)

# Add doc_type feature: 0 for Aadhaar, 1 for PAN
X_tr_aadhaar_mod = np.hstack([X_tr_aadhaar, np.zeros((len(X_tr_aadhaar), 1), dtype=np.float32)])
X_tr_pan_mod = np.hstack([X_tr_pan, np.ones((len(X_tr_pan), 1), dtype=np.float32)])
X_tr_unified = np.vstack([X_tr_aadhaar_mod, X_tr_pan_mod])
y_tr_unified = np.concatenate([y_tr_aadhaar, y_tr_pan])

X_te_aadhaar_mod = np.hstack([X_te_aadhaar, np.zeros((len(X_te_aadhaar), 1), dtype=np.float32)])
X_te_pan_mod = np.hstack([X_te_pan, np.ones((len(X_te_pan), 1), dtype=np.float32)])
X_te_unified = np.vstack([X_te_aadhaar_mod, X_te_pan_mod])
y_te_unified = np.concatenate([y_te_aadhaar, y_te_pan])

rf_unified = RandomForestClassifier(n_estimators=150, max_depth=16, random_state=42, n_jobs=-1)
rf_unified.fit(X_tr_unified, y_tr_unified)

y_pred_unified = rf_unified.predict(X_te_unified)
acc_uni_3 = accuracy_score(y_te_unified, y_pred_unified)
acc_uni_bin = accuracy_score((y_te_unified > 0).astype(int), (y_pred_unified > 0).astype(int))

print(f"\n[UNIFIED DOC-AWARE MODEL RESULTS - ALL 1,620 TEST SAMPLES]")
print(f"  3-Class Test Accuracy: {acc_uni_3*100:.2f}%")
print(f"  Binary Flag Accuracy: {acc_uni_bin*100:.2f}%")
print(classification_report(y_te_unified, y_pred_unified, target_names=['Clean', 'Mild', 'Severe']))

# Save both models
joblib.dump(rf_pan, os.path.join(workspace, "backend", "models", "netra_pan_rf.joblib"))
joblib.dump(rf_unified, os.path.join(workspace, "backend", "models", "netra_unified_rf.joblib"))
print("Saved models successfully.")
