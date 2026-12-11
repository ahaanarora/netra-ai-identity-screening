import cv2
import numpy as np
import os

sample_dir = r"C:\Users\HP\.gemini\antigravity\scratch\fake-identity-screening-system\sample_test_data\extracted_test_samples"

for name in sorted(os.listdir(sample_dir)):
    p = os.path.join(sample_dir, name)
    img = cv2.imread(p)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    
    # Laplacian variance (sharpness / blur)
    lap_var = cv2.Laplacian(gray, cv2.CV_64F).var()
    
    # High frequency energy (via FFT or Sobel)
    sobelx = cv2.Sobel(gray, cv2.CV_64F, 1, 0, ksize=3)
    sobely = cv2.Sobel(gray, cv2.CV_64F, 0, 1, ksize=3)
    edge_energy = np.mean(np.sqrt(sobelx**2 + sobely**2))
    
    # Color variance / saturation
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    sat_mean = np.mean(hsv[:, :, 1])
    
    # File size / pixel ratio (compression density)
    fsize = os.path.getsize(p)
    h, w = img.shape[:2]
    bytes_per_pixel = fsize / (h * w)
    
    print(f"{name:35s} | {w}x{h} | LapVar: {lap_var:7.1f} | EdgeEnergy: {edge_energy:5.1f} | Sat: {sat_mean:5.1f} | BPP: {bytes_per_pixel:.3f}")
