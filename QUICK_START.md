# Quick Start Guide

## Windows

### Quick Setup (Recommended)
1. Double-click `run.bat`
2. Wait for both servers to start
3. Open http://localhost:3000 in your browser

### Manual Setup
1. Open Command Prompt and navigate to the project folder
2. Run backend:
   ```bash
   cd backend
   pip install -r requirements.txt
   python download_models.py
   python app.py
   ```
3. In a new Command Prompt window:
   ```bash
   cd frontend
   npm install
   npm start
   ```

## Mac/Linux

### Quick Setup
1. Open Terminal and navigate to the project folder
2. Run:
   ```bash
   chmod +x run.sh
   ./run.sh
   ```
3. Open http://localhost:3000 in your browser

### Manual Setup
1. In Terminal, navigate to the project folder
2. Run backend:
   ```bash
   cd backend
   pip install -r requirements.txt
   python download_models.py
   python app.py
   ```
3. In another Terminal window:
   ```bash
   cd frontend
   npm install
   npm start
   ```

## First Time Only

Before running for the first time, make sure to download the model:
```bash
cd backend
python download_models.py
```

This only needs to be done once.

## Accessing the Application

Once both servers are running:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

Enjoy! 👁️
