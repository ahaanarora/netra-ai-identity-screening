import zipfile
import os
import numpy as np
from sklearn.neural_network import MLPClassifier
from sklearn.svm import SVC
from sklearn.ensemble import ExtraTreesClassifier, RandomForestClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, accuracy_score

downloads = r"C:\Users\HP\Downloads"
from train_netra_model import load_dataset, FEATURE_NAMES

INTRINSIC_INDICES = list(range(5, len(FEATURE_NAMES)))
X_te_p, y_te_p, _ = load_dataset(os.path.join(downloads, "test_pan_card_under20mb.zip"), "pan")
X_tr_p, y_tr_p, _ = load_dataset(os.path.join(downloads, "pan train.zip"), "pan", max_per_class=300)

X_tr = X_tr_p[:, INTRINSIC_INDICES]
X_te = X_te_p[:, INTRINSIC_INDICES]

# Standardize
scaler = StandardScaler()
X_tr_s = scaler.fit_transform(X_tr)
X_te_s = scaler.transform(X_te)

# 1. RBF SVM
print("\n--- Testing RBF SVM ---")
svm = SVC(kernel='rbf', C=10.0, gamma='scale')
svm.fit(X_tr_s, y_tr_p)
pred_svm = svm.predict(X_te_s)
print(f"RBF SVM 3-Class Accuracy: {accuracy_score(y_te_p, pred_svm)*100:.2f}%")
print(f"RBF SVM Binary Accuracy: {accuracy_score((y_te_p > 0).astype(int), (pred_svm > 0).astype(int))*100:.2f}%")

# 2. MLP Neural Network (2 hidden layers: 64, 32)
print("\n--- Testing MLP Neural Network ---")
mlp = MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=300, random_state=42)
mlp.fit(X_tr_s, y_tr_p)
pred_mlp = mlp.predict(X_te_s)
print(f"MLP 3-Class Accuracy: {accuracy_score(y_te_p, pred_mlp)*100:.2f}%")
print(f"MLP Binary Accuracy: {accuracy_score((y_te_p > 0).astype(int), (pred_mlp > 0).astype(int))*100:.2f}%")
print(classification_report(y_te_p, pred_mlp, target_names=['Clean', 'Mild', 'Severe']))

# 3. Aadhaar on the same MLP
X_te_a, y_te_a, _ = load_dataset(os.path.join(downloads, "test_aadhaar_under20mb.zip"), "aadhaar")
X_tr_a, y_tr_a, _ = load_dataset(os.path.join(downloads, "aadhaar train.zip"), "aadhaar", max_per_class=300)
X_tr_a_s = scaler.fit_transform(X_tr_a[:, INTRINSIC_INDICES])
X_te_a_s = scaler.transform(X_te_a[:, INTRINSIC_INDICES])

mlp_a = MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=300, random_state=42)
mlp_a.fit(X_tr_a_s, y_tr_a)
pred_mlp_a = mlp_a.predict(X_te_a_s)
print(f"\nAadhaar MLP 3-Class Accuracy: {accuracy_score(y_te_a, pred_mlp_a)*100:.2f}%")
print(f"Aadhaar MLP Binary Accuracy: {accuracy_score((y_te_a > 0).astype(int), (pred_mlp_a > 0).astype(int))*100:.2f}%")
print(classification_report(y_te_a, pred_mlp_a, target_names=['Clean', 'Mild', 'Severe']))
