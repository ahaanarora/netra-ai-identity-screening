import zipfile
import os
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, accuracy_score

downloads = r"C:\Users\HP\Downloads"
from train_netra_model import load_dataset, FEATURE_NAMES

X_te_p, y_te_p, meta_p = load_dataset(os.path.join(downloads, "test_pan_card_under20mb.zip"), "pan")

# Evaluate an internal 70/30 train/test split of the under-20mb PAN dataset
X_tr, X_val, y_tr, y_val = train_test_split(X_te_p, y_te_p, test_size=0.3, stratify=y_te_p, random_state=42)

rf = RandomForestClassifier(n_estimators=100, random_state=42)
rf.fit(X_tr, y_tr)
preds = rf.predict(X_val)

acc = accuracy_score(y_val, preds)
acc_bin = accuracy_score((y_val > 0).astype(int), (preds > 0).astype(int))

print(f"\nInternal 70/30 Split of test_pan_card_under20mb:")
print(f"  3-Class Accuracy: {acc*100:.2f}%")
print(f"  Binary Flag Accuracy: {acc_bin*100:.2f}%")
print(classification_report(y_val, preds, target_names=['Clean', 'Mild', 'Severe']))

# Check feature importances
print("\nTop Features for PAN under 20MB:")
for imp, name in sorted(zip(rf.feature_importances_, FEATURE_NAMES), reverse=True)[:8]:
    print(f"  {name:25s}: {imp*100:.2f}%")
