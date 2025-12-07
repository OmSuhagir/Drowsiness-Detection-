# 👁️ Drowsiness Detection Application

A real-time driver alertness monitoring system that uses computer vision to detect drowsiness through eye tracking. Features a Python Flask backend with OpenCV/dlib and a modern React frontend with Tailwind CSS.

## ✨ Features

- **Real-time Eye Detection**: Uses dlib's facial landmarks to track eyes
- **Drowsiness Alert**: Immediate visual and audio alerts when drowsiness is detected
- **Live Webcam Feed**: Stream processing with low latency
- **Beautiful UI**: Modern, responsive interface built with React and Tailwind CSS
- **Easy Setup**: Simple one-command installation and startup

## 🔧 Requirements

- Python 3.8+
- Node.js 14+
- Webcam
- Windows/Mac/Linux

## 📋 Installation

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create a Python virtual environment** (optional but recommended)
   ```bash
   python -m venv venv
   venv\Scripts\activate  # Windows
   # or
   source venv/bin/activate  # Mac/Linux
   ```

3. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Download the face landmark model**
   ```bash
   python download_models.py
   ```
   
   This downloads the dlib face landmark predictor (about 100MB). It may take a few minutes.

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install Node dependencies**
   ```bash
   npm install
   ```

## 🚀 Running the Application

### Start Backend Server

1. Navigate to the backend folder
   ```bash
   cd backend
   ```

2. Run the Flask app
   ```bash
   python app.py
   ```
   
   You should see:
   ```
   * Running on http://0.0.0.0:5000
   ```

### Start Frontend (in a new terminal)

1. Navigate to the frontend folder
   ```bash
   cd frontend
   ```

2. Start the React development server
   ```bash
   npm start
   ```
   
   The app will automatically open in your browser at `http://localhost:3000`

## 📖 How to Use

1. **Allow Camera Access**: When prompted, allow the browser to access your webcam
2. **Position Your Face**: Make sure your face is clearly visible in the video frame
3. **Monitor Status**: Watch the status indicator:
   - 🟢 **Green/✓ ALERT**: Eyes are open, you're alert
   - 🔴 **Red/⚠️ DROWSY**: Eyes detected as closed, stay awake!
4. **Audio Alerts**: You'll hear a beep sound when drowsiness is detected

## 🎯 How It Works

### Backend (Python)
- Uses **OpenCV** for webcam video capture
- Uses **dlib** to detect faces and facial landmarks (68 points)
- Calculates **Eye Aspect Ratio (EAR)** to determine if eyes are open/closed
- If EAR < 0.25, drowsiness is detected
- Streams video feed with eye tracking overlays to frontend

### Frontend (React)
- Displays live video stream from backend
- Polls backend every 500ms for drowsiness status
- Shows real-time alerts with visual indicators
- Plays audio notification when drowsiness detected
- Tracks total drowsy detections

## 🛠️ Troubleshooting

### "Failed to connect to server"
- Make sure the backend is running on port 5000
- Check if Flask app is started: `python app.py`
- Verify backend directory has the face landmark model file

### Model file not found
- Run `python download_models.py` again
- Or manually download from: https://github.com/davisking/dlib-models/raw/master/shape_predictor_68_face_landmarks.dat.bz2

### Camera not working
- Check if camera permissions are granted in your browser
- Try another USB camera or webcam
- Restart the browser and try again

### High CPU usage
- This is normal for real-time vision processing
- Reduce video resolution if needed by modifying `app.py`

## 📝 Project Structure

```
Detection/
├── backend/
│   ├── app.py                          # Main Flask application
│   ├── download_models.py              # Model downloader script
│   ├── requirements.txt                # Python dependencies
│   └── shape_predictor_68_face_landmarks.dat  # (downloaded file)
│
└── frontend/
    ├── src/
    │   ├── App.js                      # Main React component
    │   ├── index.js                    # React entry point
    │   └── index.css                   # Tailwind styles
    ├── public/
    │   └── index.html                  # HTML template
    ├── package.json                    # Node dependencies
    ├── tailwind.config.js              # Tailwind configuration
    └── postcss.config.js               # PostCSS configuration
```

## 🎓 How to Customize

### Adjust Drowsiness Sensitivity
Edit `backend/app.py` and change the EAR threshold (default 0.25):
```python
if ear < 0.25:  # Lower = more sensitive to drowsiness
    is_drowsy = True
```

### Change UI Colors
Edit `frontend/src/App.js` and modify the Tailwind classes

### Adjust Video Resolution
In `backend/app.py`, change:
```python
cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
```

## ⚠️ Notes

- This application requires a functional webcam
- Best results with good lighting and clear face visibility
- The model works best with faces 10-50cm from the camera
- Works on Windows, Mac, and Linux

## 📄 License

Free to use and modify for personal projects.

## 🤝 Support

If you encounter issues:
1. Check the troubleshooting section
2. Ensure all dependencies are installed correctly
3. Verify camera and microphone permissions
4. Check that both backend and frontend are running

---

**Stay safe! Take breaks if you feel tired.** 💙
