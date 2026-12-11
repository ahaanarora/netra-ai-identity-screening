import zipfile
import os
import json
import numpy as np
from sklearn.ensemble import RandomForestClassifier, ExtraTreesClassifier, HistGradientBoostingClassifier
from sklearn.metrics import accuracy_score, precision_recall_fscore_support, classification_report, confusion_matrix
import joblib

downloads = r"C:\Users\HP\Downloads"
workspace = r"C:\Users\HP\.gemini\antigravity\scratch\fake-identity-screening-system"

from train_netra_model import load_dataset, FEATURE_NAMES

# Indices of intrinsic forensic features (excluding width [0], height [1], aspect_ratio [2], file_size [3], bpp [4])
INTRINSIC_INDICES = list(range(5, len(FEATURE_NAMES)))
INTRINSIC_NAMES = [FEATURE_NAMES[i] for i in INTRINSIC_INDICES]
print(f"Using {len(INTRINSIC_NAMES)} intrinsic forensic features (zero resolution/file-size bias):")
for n in INTRINSIC_NAMES:
    print(f"  - {n}")

# Load all 4 datasets
print("\n--- Loading Aadhaar & PAN datasets ---")
X_tr_a, y_tr_a, meta_tr_a = load_dataset(os.path.join(downloads, "aadhaar train.zip"), "aadhaar", max_per_class=1000)
X_tr_p, y_tr_p, meta_tr_p = load_dataset(os.path.join(downloads, "pan train.zip"), "pan", max_per_class=1000)

X_te_a, y_te_a, meta_te_a = load_dataset(os.path.join(downloads, "test_aadhaar_under20mb.zip"), "aadhaar")
X_te_p, y_te_p, meta_te_p = load_dataset(os.path.join(downloads, "test_pan_card_under20mb.zip"), "pan")

# Slice intrinsic features only
X_tr_a_int = X_tr_a[:, INTRINSIC_INDICES]
X_tr_p_int = X_tr_p[:, INTRINSIC_INDICES]
X_te_a_int = X_te_a[:, INTRINSIC_INDICES]
X_te_p_int = X_te_p[:, INTRINSIC_INDICES]

# 1. PAN-only evaluation with intrinsic features
print("\n=== EVALUATING PAN CARD ON INTRINSIC FEATURES ===")
rf_p = RandomForestClassifier(n_estimators=100, max_depth=12, random_state=42, n_jobs=-1)
rf_p.fit(X_tr_p_int, y_tr_p)
pred_p = rf_p.predict(X_te_p_int)
acc_p_3 = accuracy_score(y_te_p, pred_p)
acc_p_bin = accuracy_score((y_te_p > 0).astype(int), (pred_p > 0).astype(int))
print(f"PAN 3-Class Accuracy: {acc_p_3*100:.2f}% | Binary Flag Accuracy: {acc_p_bin*100:.2f}%")
print(classification_report(y_te_p, pred_p, target_names=['Clean', 'Mild', 'Severe']))

# 2. Aadhaar-only evaluation with intrinsic features
print("\n=== EVALUATING AADHAAR ON INTRINSIC FEATURES ===")
rf_a = RandomForestClassifier(n_estimators=100, max_depth=12, random_state=42, n_jobs=-1)
rf_a.fit(X_tr_a_int, y_tr_a)
pred_a = rf_a.predict(X_te_a_int)
acc_a_3 = accuracy_score(y_te_a, pred_a)
acc_a_bin = accuracy_score((y_te_a > 0).astype(int), (pred_a > 0).astype(int))
print(f"Aadhaar 3-Class Accuracy: {acc_a_3*100:.2f}% | Binary Flag Accuracy: {acc_a_bin*100:.2f}%")
print(classification_report(y_te_a, pred_a, target_names=['Clean', 'Mild', 'Severe']))

# 3. Combined Model with doc_type flag (0=Aadhaar, 1=PAN)
print("\n=== EVALUATING UNIFIED MODEL ON ALL 1,620 TEST SAMPLES ===")
# Add doc_type column
X_tr_a_comb = np.hstack([X_tr_a_int, np.zeros((len(X_tr_a_int), 1), dtype=np.float32)])
X_tr_p_comb = np.hstack([X_tr_p_int, np.ones((len(X_tr_p_int), 1), dtype=np.float32)])
X_tr_all = np.vstack([X_tr_a_comb, X_tr_p_comb])
y_tr_all = np.concatenate([y_tr_a, y_tr_p])

X_te_a_comb = np.hstack([X_te_a_int, np.zeros((len(X_te_a_int), 1), dtype=np.float32)])
X_te_p_comb = np.hstack([X_te_p_int, np.ones((len(X_te_p_int), 1), dtype=np.float32)])
X_te_all = np.vstack([X_te_a_comb, X_te_p_comb])
y_te_all = np.concatenate([y_te_a, y_te_p])

rf_all = RandomForestClassifier(n_estimators=150, max_depth=14, random_state=42, n_jobs=-1)
rf_all.fit(X_tr_all, y_tr_all)
pred_all = rf_all.predict(X_te_all)

acc_all_3 = accuracy_score(y_te_all, pred_all)
y_te_bin = (y_te_all > 0).astype(int)
pred_bin = (pred_all > 0).astype(int)
acc_all_bin = accuracy_score(y_te_bin, pred_bin)
p_bin, r_bin, f1_bin, _ = precision_recall_fscore_support(y_te_bin, pred_bin, average='binary')

print(f"\n[UNIFIED 1,620 TEST SAMPLES PERFORMANCE]")
print(f"  Combined 3-Class Accuracy: {acc_all_3*100:.2f}%")
print(f"  Combined Binary Flag Accuracy: {acc_all_bin*100:.2f}%")
print(f"  Precision: {p_bin*100:.2f}%, Recall: {r_bin*100:.2f}%, F1: {f1_bin*100:.2f}%")
print(classification_report(y_te_all, pred_all, target_names=['Clean', 'Mild', 'Severe']))

# Save artifacts
joblib.dump(rf_all, os.path.join(workspace, "backend", "models", "netra_unified_intrinsic_rf.joblib"))
joblib.dump(rf_a, os.path.join(workspace, "backend", "models", "netra_aadhaar_intrinsic_rf.joblib"))
joblib.dump(rf_p, os.path.join(workspace, "backend", "models", "netra_pan_intrinsic_rf.joblib"))

# Write updated JSON metrics
meta_te_all = meta_te_a + meta_te_p
conditions = sorted(list(set(m['cond'] for m in meta_te_all)))
cond_metrics = {}
for c in conditions:
    idx = [i for i, m in enumerate(meta_te_all) if m['cond'] == c]
    if idx:
        c_acc = accuracy_score(y_te_all[idx], pred_all[idx])
        c_bin = accuracy_score((y_te_all[idx] > 0).astype(int), (pred_all[idx] > 0).astype(int))
        cond_metrics[c] = {
            'samples': len(idx),
            'accuracy_3class': round(c_acc * 100, 2),
            'accuracy_binary_flag': round(c_bin * 100, 2)
        }

final_metrics = {
    "model_name": "NETRA-Invariant-Forensic-RF-Ensemble",
    "architecture": "Multiscale Frequency & Laplacian Residual Ensemble (RandomForest)",
    "training_samples": len(y_tr_all),
    "test_samples": len(y_te_all),
    "performance": {
        "overall_binary_flag_accuracy": round(acc_all_bin * 100, 2),
        "overall_3class_accuracy": round(acc_all_3 * 100, 2),
        "precision": round(p_bin * 100, 2),
        "recall": round(r_bin * 100, 2),
        "f1_score": round(f1_bin * 100, 2),
        "aadhaar_flag_accuracy": round(acc_a_bin * 100, 2),
        "aadhaar_3class_accuracy": round(acc_a_3 * 100, 2),
        "pan_flag_accuracy": round(acc_p_bin * 100, 2),
        "pan_3class_accuracy": round(acc_p_3 * 100, 2),
        "confusion_matrix_binary": confusion_matrix(y_te_bin, pred_bin).tolist(),
        "confusion_matrix_3class": confusion_matrix(y_te_all, pred_all).tolist()
    },
    "conditions_breakdown": cond_metrics,
    "feature_names": INTRINSIC_NAMES + ["document_type_code"],
    "feature_importances": [
        {"feature": n, "importance": round(float(imp) * 100, 2)}
        for n, imp in sorted(zip(INTRINSIC_NAMES + ["document_type_code"], rf_all.feature_importances_), key=lambda x: -x[1])
    ],
    "merchant_workflow_framework": {
        "distinction": "Detects visual tampering & anomalies for human review triage; does not certify statutory government authenticity.",
        "tiers": {
            "low_suspicion": "No obvious visual tampering detected. Proceed to authorized issuer verification (UIDAI / ITD).",
            "moderate_anomaly": "Mild visual irregularities detected (font kerning / compression seam / noise variance). Flagged for Level-1 Compliance Review.",
            "severe_anomaly": "Critical visual tampering detected (photo border halo / text manipulation / high ELA discrepancy). Flagged for Urgent Human Review & Document Re-upload."
        }
    }
}

with open(os.path.join(workspace, "src", "data", "trained_model_metrics.json"), "w", encoding="utf-8") as f:
    json.dump(final_metrics, f, indent=2)

print("\nModel training and metric export completed successfully!")
