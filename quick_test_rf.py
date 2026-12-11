import zipfile
import io
import os
import numpy as np
from PIL import Image
import cv2
from sklearn.ensemble import RandomForestClassifier, ExtraTreesClassifier
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix
import time

def extract_forensic_features(img_bytes):
    # Decode image
    nparr = np.frombuffer(img_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    if img is None:
        return np.zeros(32, dtype=np.float32)
    
    h, w = img.shape[:2]
    aspect_ratio = w / float(h)
    
    # 1. Error Level Analysis (ELA) simulation
    # Recompress at JPEG 90 and calculate difference
    encode_param = [int(cv2.IMWRITE_JPEG_QUALITY), 90]
    result, encimg = cv2.imencode('.jpg', img, encode_param)
    recompressed = cv2.imdecode(encimg, cv2.IMREAD_COLOR)
    ela_diff = cv2.absdiff(img, recompressed).astype(np.float32)
    ela_mean = np.mean(ela_diff)
    ela_std = np.std(ela_diff)
    ela_max = np.max(ela_diff)
    ela_high_ratio = np.mean(ela_diff > 12.0)
    
    # 2. Laplacian edge & blur statistics
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    lap = cv2.Laplacian(gray, cv2.CV_64F)
    lap_var = lap.var()
    lap_mean = np.mean(np.abs(lap))
    lap_std = np.std(lap)
    
    # 3. High-frequency noise residuals (via median filter subtraction)
    med = cv2.medianBlur(gray, 3)
    noise_residual = cv2.absdiff(gray, med)
    noise_var = noise_residual.var()
    noise_mean = np.mean(noise_residual)
    
    # 4. Sobel gradients
    sobelx = cv2.Sobel(gray, cv2.CV_64F, 1, 0, ksize=3)
    sobely = cv2.Sobel(gray, cv2.CV_64F, 0, 1, ksize=3)
    grad_mag = np.sqrt(sobelx**2 + sobely**2)
    grad_mean = np.mean(grad_mag)
    grad_std = np.std(grad_mag)
    grad_p90 = np.percentile(grad_mag, 90)
    
    # 5. Color moments
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    sat_mean = np.mean(hsv[:, :, 1])
    sat_std = np.std(hsv[:, :, 1])
    val_mean = np.mean(hsv[:, :, 2])
    val_std = np.std(hsv[:, :, 2])
    
    # 6. Frequency domain (FFT energy distribution)
    # Downsample gray to 128x128 for fast FFT
    small_gray = cv2.resize(gray, (128, 128)).astype(np.float32)
    f = np.fft.fft2(small_gray)
    fshift = np.fft.fftshift(f)
    magnitude_spectrum = 20 * np.log(np.abs(fshift) + 1e-6)
    fft_high_freq = np.mean(magnitude_spectrum[0:32, :]) + np.mean(magnitude_spectrum[96:128, :])
    fft_low_freq = np.mean(magnitude_spectrum[48:80, 48:80])
    fft_ratio = fft_high_freq / (fft_low_freq + 1e-6)
    
    # 7. File size & compression ratio
    file_size = len(img_bytes)
    bpp = file_size / float(w * h)
    
    # 8. Local variance blockiness (8x8 grid boundary artifacts)
    # Tampered/spliced images have boundary discontinuity across 8x8 blocks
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
        w, h, aspect_ratio, file_size, bpp,
        ela_mean, ela_std, ela_max, ela_high_ratio,
        lap_var, lap_mean, lap_std,
        noise_var, noise_mean,
        grad_mean, grad_std, grad_p90,
        sat_mean, sat_std, val_mean, val_std,
        fft_high_freq, fft_low_freq, fft_ratio,
        blockiness_h
    ]
    return np.array(features, dtype=np.float32)

print("Testing feature extractor on sample images...")
downloads = r"C:\Users\HP\Downloads"

# Let's load 100 train images and 50 test images to test the pipeline
def load_sample_set(zip_path, max_per_class=100):
    X, y, files = [], [], []
    class_map = {'clean': 0, 'mild': 1, 'severe': 2}
    counts = {0: 0, 1: 0, 2: 0}
    with zipfile.ZipFile(zip_path, 'r') as zf:
        for fname in zf.namelist():
            if not fname.lower().endswith(('.jpg', '.jpeg', '.png')):
                continue
            cls_str = fname.split('.')[0].split('_')[-1]
            if cls_str not in class_map:
                continue
            cls_idx = class_map[cls_str]
            if counts[cls_idx] >= max_per_class:
                continue
            data = zf.read(fname)
            feats = extract_forensic_features(data)
            X.append(feats)
            y.append(cls_idx)
            files.append(fname)
            counts[cls_idx] += 1
            if all(c >= max_per_class for c in counts.values()):
                break
    return np.array(X), np.array(y), files

t0 = time.time()
X_tr, y_tr, _ = load_sample_set(os.path.join(downloads, "aadhaar train.zip"), max_per_class=150)
X_te, y_te, _ = load_sample_set(os.path.join(downloads, "test_aadhaar_under20mb.zip"), max_per_class=80)
print(f"Extracted {len(X_tr)} train, {len(X_te)} test samples in {time.time()-t0:.2f}s")

rf = RandomForestClassifier(n_estimators=100, random_state=42)
rf.fit(X_tr, y_tr)
preds = rf.predict(X_te)
acc = accuracy_score(y_te, preds)
print(f"\n3-Class Test Accuracy (Clean vs Mild vs Severe): {acc*100:.2f}%")
print("\nClassification Report (0=Clean, 1=Mild, 2=Severe):")
print(classification_report(y_te, preds, target_names=['Clean', 'Mild', 'Severe']))

# Binary: Clean (0) vs Tampered (1 or 2 -> Flag for Human Review)
y_te_bin = (y_te > 0).astype(int)
preds_bin = (preds > 0).astype(int)
acc_bin = accuracy_score(y_te_bin, preds_bin)
print(f"Binary Test Accuracy (Clean vs Flag-for-Review): {acc_bin*100:.2f}%")
