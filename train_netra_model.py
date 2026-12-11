import zipfile
import io
import os
import json
import time
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import cv2
from sklearn.ensemble import RandomForestClassifier, ExtraTreesClassifier, HistGradientBoostingClassifier
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix, precision_recall_fscore_support
import joblib

def extract_forensic_features(img_bytes):
    nparr = np.frombuffer(img_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    if img is None:
        return np.zeros(25, dtype=np.float32)
    
    h, w = img.shape[:2]
    aspect_ratio = float(w) / float(h) if h > 0 else 1.58
    
    # 1. Error Level Analysis (ELA) simulation
    encode_param = [int(cv2.IMWRITE_JPEG_QUALITY), 90]
    result, encimg = cv2.imencode('.jpg', img, encode_param)
    recompressed = cv2.imdecode(encimg, cv2.IMREAD_COLOR)
    ela_diff = cv2.absdiff(img, recompressed).astype(np.float32)
    ela_mean = float(np.mean(ela_diff))
    ela_std = float(np.std(ela_diff))
    ela_max = float(np.max(ela_diff))
    ela_high_ratio = float(np.mean(ela_diff > 12.0))
    
    # 2. Laplacian edge & blur statistics
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    lap = cv2.Laplacian(gray, cv2.CV_64F)
    lap_var = float(lap.var())
    lap_mean = float(np.mean(np.abs(lap)))
    lap_std = float(np.std(lap))
    
    # 3. High-frequency noise residuals
    med = cv2.medianBlur(gray, 3)
    noise_residual = cv2.absdiff(gray, med)
    noise_var = float(noise_residual.var())
    noise_mean = float(np.mean(noise_residual))
    
    # 4. Sobel gradients
    sobelx = cv2.Sobel(gray, cv2.CV_64F, 1, 0, ksize=3)
    sobely = cv2.Sobel(gray, cv2.CV_64F, 0, 1, ksize=3)
    grad_mag = np.sqrt(sobelx**2 + sobely**2)
    grad_mean = float(np.mean(grad_mag))
    grad_std = float(np.std(grad_mag))
    grad_p90 = float(np.percentile(grad_mag, 90))
    
    # 5. Color moments
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    sat_mean = float(np.mean(hsv[:, :, 1]))
    sat_std = float(np.std(hsv[:, :, 1]))
    val_mean = float(np.mean(hsv[:, :, 2]))
    val_std = float(np.std(hsv[:, :, 2]))
    
    # 6. Frequency domain (FFT energy)
    small_gray = cv2.resize(gray, (128, 128)).astype(np.float32)
    f = np.fft.fft2(small_gray)
    fshift = np.fft.fftshift(f)
    mag_spec = 20 * np.log(np.abs(fshift) + 1e-6)
    fft_high_freq = float(np.mean(mag_spec[0:32, :]) + np.mean(mag_spec[96:128, :]))
    fft_low_freq = float(np.mean(mag_spec[48:80, 48:80]))
    fft_ratio = float(fft_high_freq / (fft_low_freq + 1e-6))
    
    # 7. Compression density
    file_size = len(img_bytes)
    bpp = float(file_size) / float(w * h) if (w * h) > 0 else 0.0
    
    # 8. Local 8x8 block boundary discontinuity
    block_h, block_w = (h // 8) * 8, (w // 8) * 8
    if block_h > 16 and block_w > 16:
        cropped = gray[:block_h, :block_w]
        c1 = cropped[7::8, :].astype(np.float32)
        c2 = cropped[8::8, :].astype(np.float32)
        min_rows = min(len(c1), len(c2))
        blockiness_h = float(np.mean(np.abs(c1[:min_rows] - c2[:min_rows]))) if min_rows > 0 else 0.0
    else:
        blockiness_h = 0.0

    features = [
        float(w), float(h), aspect_ratio, float(file_size), bpp,
        ela_mean, ela_std, ela_max, ela_high_ratio,
        lap_var, lap_mean, lap_std,
        noise_var, noise_mean,
        grad_mean, grad_std, grad_p90,
        sat_mean, sat_std, val_mean, val_std,
        fft_high_freq, fft_low_freq, fft_ratio,
        blockiness_h
    ]
    return np.array(features, dtype=np.float32)

FEATURE_NAMES = [
    "width", "height", "aspect_ratio", "file_size_bytes", "bytes_per_pixel",
    "ela_residual_mean", "ela_residual_std", "ela_max_diff", "ela_high_anomaly_ratio",
    "laplacian_variance", "laplacian_mean", "laplacian_std",
    "noise_residual_variance", "noise_residual_mean",
    "gradient_magnitude_mean", "gradient_magnitude_std", "gradient_90th_percentile",
    "hsv_saturation_mean", "hsv_saturation_std", "hsv_value_mean", "hsv_value_std",
    "fft_high_freq_energy", "fft_low_freq_energy", "fft_frequency_ratio",
    "jpeg_grid_blockiness"
]

def load_dataset(zip_path, doc_type, max_per_class=None):
    class_map = {'clean': 0, 'mild': 1, 'severe': 2}
    items_to_process = []
    
    print(f"\nScanning {os.path.basename(zip_path)}...")
    with zipfile.ZipFile(zip_path, 'r') as zf:
        class_counts = {0: 0, 1: 0, 2: 0}
        for fname in zf.namelist():
            if not fname.lower().endswith(('.jpg', '.jpeg', '.png')):
                continue
            parts = fname.split('.')[0].split('_')
            cls_str = parts[-1]
            if cls_str not in class_map:
                continue
            cls_idx = class_map[cls_str]
            if max_per_class and class_counts[cls_idx] >= max_per_class:
                continue
            
            cond = parts[2] if len(parts) >= 4 else "Unknown"
            pid = parts[0]
            
            items_to_process.append((fname, zf.read(fname), cls_idx, cond, doc_type, pid))
            class_counts[cls_idx] += 1
            
    print(f"  Extracted {len(items_to_process)} image bytes into memory. Processing features...")
    
    def process_item(item):
        fname, raw_bytes, cls_idx, cond, doc_t, pid = item
        feats = extract_forensic_features(raw_bytes)
        return feats, cls_idx, cond, doc_t, fname

    with ThreadPoolExecutor(max_workers=10) as executor:
        results = list(executor.map(process_item, items_to_process))
        
    X = np.array([r[0] for r in results], dtype=np.float32)
    y = np.array([r[1] for r in results], dtype=np.int32)
    meta = [{'cond': r[2], 'doc_type': r[3], 'fname': r[4]} for r in results]
    print(f"  Finished: X shape = {X.shape}, y shape = {y.shape}")
    return X, y, meta

def main():
    downloads = r"C:\Users\HP\Downloads"
    workspace = r"C:\Users\HP\.gemini\antigravity\scratch\fake-identity-screening-system"
    
    os.makedirs(os.path.join(workspace, "backend", "models"), exist_ok=True)
    os.makedirs(os.path.join(workspace, "src", "data"), exist_ok=True)
    
    start_time = time.time()
    
    # 1. Load Training Data (Aadhaar + PAN)
    # Using 1,000 per class from each dataset -> 6,000 training images (high statistical power, fast training)
    print("=== STEP 1: LOADING TRAINING DATA ===")
    X_train_aadhaar, y_train_aadhaar, meta_tr_aadhaar = load_dataset(
        os.path.join(downloads, "aadhaar train.zip"), "aadhaar", max_per_class=1000
    )
    X_train_pan, y_train_pan, meta_tr_pan = load_dataset(
        os.path.join(downloads, "pan train.zip"), "pan", max_per_class=1000
    )
    
    X_train = np.vstack([X_train_aadhaar, X_train_pan])
    y_train = np.concatenate([y_train_aadhaar, y_train_pan])
    meta_train = meta_tr_aadhaar + meta_tr_pan
    print(f"\nTOTAL TRAINING SET: {X_train.shape[0]} samples (Aadhaar: {len(y_train_aadhaar)}, PAN: {len(y_train_pan)})")
    
    # 2. Load Full Test Data (810 Aadhaar + 810 PAN = 1,620 test images)
    print("\n=== STEP 2: LOADING TEST DATA ===")
    X_test_aadhaar, y_test_aadhaar, meta_te_aadhaar = load_dataset(
        os.path.join(downloads, "test_aadhaar_under20mb.zip"), "aadhaar", max_per_class=None
    )
    X_test_pan, y_test_pan, meta_te_pan = load_dataset(
        os.path.join(downloads, "test_pan_card_under20mb.zip"), "pan", max_per_class=None
    )
    
    X_test = np.vstack([X_test_aadhaar, X_test_pan])
    y_test = np.concatenate([y_test_aadhaar, y_test_pan])
    meta_test = meta_te_aadhaar + meta_te_pan
    print(f"TOTAL TEST SET: {X_test.shape[0]} samples (Aadhaar: {len(y_test_aadhaar)}, PAN: {len(y_test_pan)})")
    
    # 3. Train Model
    print("\n=== STEP 3: TRAINING ENSEMBLE FORENSIC MODEL ===")
    t_train = time.time()
    rf = RandomForestClassifier(n_estimators=150, max_depth=16, random_state=42, n_jobs=-1)
    rf.fit(X_train, y_train)
    train_duration = time.time() - t_train
    print(f"Random Forest fitted in {train_duration:.2f} seconds.")
    
    # 4. Evaluate Test Performance
    print("\n=== STEP 4: EVALUATION METRICS ===")
    y_pred = rf.predict(X_test)
    y_prob = rf.predict_proba(X_test)
    
    acc_3class = float(accuracy_score(y_test, y_pred))
    p_3, r_3, f1_3, _ = precision_recall_fscore_support(y_test, y_pred, average='weighted')
    cm_3class = confusion_matrix(y_test, y_pred).tolist()
    
    # Binary Evaluation: Clean (0) vs Flagged for Human Review (1 or 2)
    y_test_bin = (y_test > 0).astype(int)
    y_pred_bin = (y_pred > 0).astype(int)
    acc_bin = float(accuracy_score(y_test_bin, y_pred_bin))
    p_bin, r_bin, f1_bin, _ = precision_recall_fscore_support(y_test_bin, y_pred_bin, average='binary')
    cm_bin = confusion_matrix(y_test_bin, y_pred_bin).tolist()
    
    # Aadhaar-specific metrics
    y_pred_aadhaar = rf.predict(X_test_aadhaar)
    acc_aadhaar_3class = float(accuracy_score(y_test_aadhaar, y_pred_aadhaar))
    acc_aadhaar_bin = float(accuracy_score((y_test_aadhaar > 0).astype(int), (y_pred_aadhaar > 0).astype(int)))
    
    # PAN-specific metrics
    y_pred_pan = rf.predict(X_test_pan)
    acc_pan_3class = float(accuracy_score(y_test_pan, y_pred_pan))
    acc_pan_bin = float(accuracy_score((y_test_pan > 0).astype(int), (y_pred_pan > 0).astype(int)))
    
    # Per-condition breakdown (C00, C01, C1, C2, C3, C4)
    conditions = sorted(list(set(m['cond'] for m in meta_test)))
    cond_metrics = {}
    for c in conditions:
        idx = [i for i, m in enumerate(meta_test) if m['cond'] == c]
        if idx:
            c_y_true = y_test[idx]
            c_y_pred = y_pred[idx]
            c_acc = float(accuracy_score(c_y_true, c_y_pred))
            c_acc_bin = float(accuracy_score((c_y_true > 0).astype(int), (c_y_pred > 0).astype(int)))
            cond_metrics[c] = {
                'samples': len(idx),
                'accuracy_3class': round(c_acc * 100, 2),
                'accuracy_binary_flag': round(c_acc_bin * 100, 2)
            }
            
    # Feature Importances
    importances = rf.feature_importances_
    sorted_feat_idx = np.argsort(importances)[::-1]
    top_features = [
        {'feature': FEATURE_NAMES[i], 'importance': round(float(importances[i]) * 100, 2)}
        for i in sorted_feat_idx
    ]
    
    print(f"\n[OVERALL COMBINED TEST RESULTS - 1,620 IMAGES]")
    print(f"  3-Class Test Accuracy (Clean / Mild / Severe): {acc_3class*100:.2f}%")
    print(f"  Binary Flag Accuracy (Clean vs Review-Flagged): {acc_bin*100:.2f}%")
    print(f"  Precision: {p_bin*100:.2f}%, Recall: {r_bin*100:.2f}%, F1-Score: {f1_bin*100:.2f}%")
    print(f"  Aadhaar Specific Accuracy: {acc_aadhaar_bin*100:.2f}% (3-Class: {acc_aadhaar_3class*100:.2f}%)")
    print(f"  PAN Card Specific Accuracy: {acc_pan_bin*100:.2f}% (3-Class: {acc_pan_3class*100:.2f}%)")
    print("\nPer-Condition Detection Rates:")
    for c, stats in cond_metrics.items():
        print(f"  {c:5s}: {stats['accuracy_binary_flag']}% Flag Accuracy ({stats['samples']} images)")
    
    print("\nTop 5 Most Discriminative Forensic Features:")
    for tf in top_features[:5]:
        print(f"  - {tf['feature']}: {tf['importance']}%")
        
    # 5. Serialize Model & Metrics
    print("\n=== STEP 5: SAVING ARTIFACTS ===")
    model_path = os.path.join(workspace, "backend", "models", "netra_visual_forgery_rf.joblib")
    joblib.dump(rf, model_path)
    print(f"Saved trained model weights to: {model_path}")
    
    metrics_data = {
        "model_name": "NETRA-Forensic-RF-Ensemble",
        "timestamp": time.strftime("%Y-%m-%d %H:%M:%S"),
        "training_time_seconds": round(train_duration, 2),
        "total_dataset_size": {
            "training_images": len(y_train),
            "test_images": len(y_test),
            "aadhaar_training": len(y_train_aadhaar),
            "pan_training": len(y_train_pan),
            "aadhaar_test": len(y_test_aadhaar),
            "pan_test": len(y_test_pan)
        },
        "performance": {
            "combined_binary_accuracy": round(acc_bin * 100, 2),
            "combined_3class_accuracy": round(acc_3class * 100, 2),
            "precision": round(p_bin * 100, 2),
            "recall": round(r_bin * 100, 2),
            "f1_score": round(f1_bin * 100, 2),
            "confusion_matrix_binary": cm_bin,
            "confusion_matrix_3class": cm_3class,
            "aadhaar_binary_accuracy": round(acc_aadhaar_bin * 100, 2),
            "aadhaar_3class_accuracy": round(acc_aadhaar_3class * 100, 2),
            "pan_binary_accuracy": round(acc_pan_bin * 100, 2),
            "pan_3class_accuracy": round(acc_pan_3class * 100, 2)
        },
        "conditions_breakdown": cond_metrics,
        "feature_importances": top_features,
        "classes": {
            "0": "Low Visual Suspicion (Clean - Low Risk)",
            "1": "Moderate Visual Anomaly (Mild Manipulation - Flag for Secondary Review)",
            "2": "Severe Visual Anomaly (Severe Tampering - Flag for Urgent Review)"
        },
        "compliance_disclaimer": "NETRA AI screens visual presentation and pixel integrity for digital manipulation, recompression artifacts, and font/photo splicing. This system does not certify official government authenticity (which requires authorized UIDAI/ITD database query APIs). In a merchant-facing workflow, flagged documents are routed to a human compliance officer for manual review."
    }
    
    metrics_path = os.path.join(workspace, "src", "data", "trained_model_metrics.json")
    with open(metrics_path, "w", encoding="utf-8") as f:
        json.dump(metrics_data, f, indent=2)
    print(f"Exported metrics JSON to: {metrics_path}")
    
    print(f"\nAll operations completed successfully in {time.time()-start_time:.2f} seconds!")

if __name__ == "__main__":
    main()
