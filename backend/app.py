import cv2
import numpy as np
from flask import Flask, Response, jsonify
from flask_cors import CORS
import mediapipe as mp
from scipy.spatial import distance
import threading

app = Flask(__name__)
CORS(app)

# MediaPipe Face Mesh setup
mp_face_mesh = mp.solutions.face_mesh
face_mesh = mp_face_mesh.FaceMesh(static_image_mode=False, max_num_faces=1,
                                  refine_landmarks=True, min_detection_confidence=0.5, min_tracking_confidence=0.5)

# Global variables
drowsiness_detected = False
frame_buffer = None
lock = threading.Lock()


def eye_aspect_ratio(eye):
    """Calculate eye aspect ratio to detect if eyes are closed."""
    A = distance.euclidean(eye[1], eye[5])
    B = distance.euclidean(eye[2], eye[4])
    C = distance.euclidean(eye[0], eye[3])
    if C == 0:
        return 0.0
    ear = (A + B) / (2.0 * C)
    return ear


def detect_drowsiness(frame):
    """Detect drowsiness from frame using MediaPipe face mesh."""
    global drowsiness_detected

    rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    results = face_mesh.process(rgb_frame)

    is_drowsy = False

    if results.multi_face_landmarks:
        for face_landmarks in results.multi_face_landmarks:
            h, w = frame.shape[:2]

            # MediaPipe landmark indices for eyes (commonly used)
            left_idxs = [33, 160, 158, 133, 153, 144]
            right_idxs = [362, 385, 387, 263, 373, 380]

            left_eye = []
            right_eye = []
            for idx in left_idxs:
                lm = face_landmarks.landmark[idx]
                left_eye.append((int(lm.x * w), int(lm.y * h)))
            for idx in right_idxs:
                lm = face_landmarks.landmark[idx]
                right_eye.append((int(lm.x * w), int(lm.y * h)))

            left_eye = np.array(left_eye)
            right_eye = np.array(right_eye)

            left_ear = eye_aspect_ratio(left_eye)
            right_ear = eye_aspect_ratio(right_eye)
            ear = (left_ear + right_ear) / 2.0

            # Threshold for drowsiness (tuneable)
            if ear < 0.25:
                is_drowsy = True
                cv2.putText(frame, "DROWSY!", (50, 100), cv2.FONT_HERSHEY_SIMPLEX, 1.5, (0, 0, 255), 3)
            else:
                cv2.putText(frame, "ALERT", (50, 100), cv2.FONT_HERSHEY_SIMPLEX, 1.5, (0, 255, 0), 3)

            # Draw eye contours
            cv2.polylines(frame, [left_eye], True, (0, 255, 0), 2)
            cv2.polylines(frame, [right_eye], True, (0, 255, 0), 2)

    drowsiness_detected = is_drowsy
    return frame, is_drowsy


def generate_frames():
    """Generate frames from webcam."""
    cap = cv2.VideoCapture(0)
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)

    while True:
        ret, frame = cap.read()

        if not ret:
            break

        frame, _ = detect_drowsiness(frame)

        with lock:
            global frame_buffer
            frame_buffer = frame.copy()

        # Encode frame to JPEG
        ret, buffer = cv2.imencode('.jpg', frame)
        frame_bytes = buffer.tobytes()

        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')

    cap.release()


@app.route('/')
def index():
    return jsonify({'message': 'Drowsiness Detection API is running'})


@app.route('/video_feed')
def video_feed():
    return Response(generate_frames(), mimetype='multipart/x-mixed-replace; boundary=frame')


@app.route('/status')
def status():
    return jsonify({'drowsy': drowsiness_detected})


if __name__ == '__main__':
    app.run(debug=False, host='0.0.0.0', port=5000, threaded=True)
