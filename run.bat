@echo off
REM This script runs both the backend and frontend servers

echo ====================================
echo   Drowsiness Detection Application
echo ====================================

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Python is not installed or not in PATH
    echo Please install Python from https://www.python.org/
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Python and Node.js found. Starting application...
echo.

REM Start backend in a new window
echo Starting Backend Server...
start cmd /k "cd backend && python app.py"
timeout /t 3

REM Start frontend in a new window
echo Starting Frontend Server...
start cmd /k "cd frontend && npm start"

echo.
echo ====================================
echo Servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo ====================================
pause
