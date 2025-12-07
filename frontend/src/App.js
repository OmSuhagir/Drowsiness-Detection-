import React, { useEffect, useRef, useState } from 'react';

export default function App() {
  const videoRef = useRef(null);
  const [isDrowsy, setIsDrowsy] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [alertCount, setAlertCount] = useState(0);
  const statusIntervalRef = useRef(null);

  useEffect(() => {
    // Start video stream
    const img = new Image();
    img.src = 'http://localhost:5000/video_feed';
    img.onload = () => {
      if (videoRef.current) {
        videoRef.current.src = 'http://localhost:5000/video_feed';
        setIsConnected(true);
      }
    };
    img.onerror = () => {
      console.error('Failed to connect to server');
      setIsConnected(false);
    };

    // Check drowsiness status periodically
    statusIntervalRef.current = setInterval(async () => {
      try {
        const response = await fetch('http://localhost:5000/status');
        const data = await response.json();
        setIsDrowsy(data.drowsy);
        
        if (data.drowsy) {
          setAlertCount(prev => prev + 1);
          // Play alert sound or show notification
          playAlertSound();
        }
      } catch (error) {
        console.error('Error fetching status:', error);
      }
    }, 500);

    return () => {
      if (statusIntervalRef.current) {
        clearInterval(statusIntervalRef.current);
      }
    };
  }, []);

  const playAlertSound = () => {
    // Create a simple beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            👁️ Drowsiness Detection
          </h1>
          <p className="text-blue-100">Real-time driver alertness monitoring</p>
        </div>

        {/* Status Card */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          {/* Video Feed */}
          <div className="relative bg-black aspect-video">
            <img
              ref={videoRef}
              alt="Video Feed"
              className="w-full h-full object-cover"
            />
            {!isConnected && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75">
                <div className="text-center">
                  <p className="text-white text-lg mb-2">Connecting...</p>
                  <p className="text-gray-300 text-sm">
                    Make sure the backend server is running on port 5000
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Status Info */}
          <div className="p-8">
            {/* Alert Status */}
            <div
              className={`p-6 rounded-lg mb-6 transition-all duration-300 ${
                isDrowsy
                  ? 'bg-red-100 border-2 border-red-500'
                  : 'bg-green-100 border-2 border-green-500'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-1">Status</p>
                  <p
                    className={`text-3xl font-bold ${
                      isDrowsy ? 'text-red-600' : 'text-green-600'
                    }`}
                  >
                    {isDrowsy ? '⚠️ DROWSY' : '✓ ALERT'}
                  </p>
                </div>
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl ${
                    isDrowsy
                      ? 'bg-red-200 animate-pulse'
                      : 'bg-green-200'
                  }`}
                >
                  {isDrowsy ? '😴' : '👁️'}
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm mb-1">Connection Status</p>
                <p className="text-xl font-bold text-blue-600">
                  {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
                </p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm mb-1">Drowsy Detections</p>
                <p className="text-xl font-bold text-orange-600">{alertCount}</p>
              </div>
            </div>

            {/* Instructions */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-700">
                <strong>💡 Tip:</strong> Position your face clearly in the camera frame.
                The system will monitor your eye movements to detect drowsiness.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-blue-100 text-sm">
            Stay safe! Take breaks if you feel tired.
          </p>
        </div>
      </div>
    </div>
  );
}
