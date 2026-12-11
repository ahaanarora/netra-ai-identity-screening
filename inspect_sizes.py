import zipfile
import io
from PIL import Image

with zipfile.ZipFile(r"C:\Users\HP\Downloads\test_aadhaar_under20mb.zip") as zf:
    names = zf.namelist()
    for n in names[:15]:
        im = Image.open(io.BytesIO(zf.read(n)))
        print(f"{n}: size={im.size}, mode={im.mode}")
