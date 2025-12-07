import urllib.request
import os

print("Downloading dlib face landmark predictor model...")
print("This may take a few minutes (about 100MB)...")

url = "https://github.com/davisking/dlib-models/raw/master/shape_predictor_68_face_landmarks.dat.bz2"
filename = "shape_predictor_68_face_landmarks.dat.bz2"

try:
    urllib.request.urlretrieve(url, filename)
    print(f"Downloaded {filename}")
    
    # Extract bz2 file
    import bz2
    with bz2.BZ2File(filename) as f_in:
        with open("shape_predictor_68_face_landmarks.dat", 'wb') as f_out:
            f_out.write(f_in.read())
    
    os.remove(filename)
    print("Model extracted successfully!")
    
except Exception as e:
    print(f"Error downloading model: {e}")
    print("You can manually download from: https://github.com/davisking/dlib-models/raw/master/shape_predictor_68_face_landmarks.dat.bz2")
