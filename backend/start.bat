@echo off
echo ========================================
echo Starting ICOGroup Backend Server
echo ========================================
echo.

cd /d "%~dp0"

REM Check if node_modules exists
if not exist "node_modules\" (
    echo ERROR: Dependencies not installed!
    echo Please run install.bat first
    pause
    exit /b 1
)

REM Check if .env exists
if not exist ".env" (
    echo ERROR: .env file not found!
    echo.
    echo Please create .env file:
    echo 1. Copy .env.example to .env
    echo 2. Add your SUPABASE_SERVICE_ROLE_KEY from Supabase Dashboard
    echo.
    pause
    exit /b 1
)

echo Starting development server...
echo.
echo Server will run at: http://localhost:3001
echo Press Ctrl+C to stop
echo.
echo ========================================
echo.

call npm run dev
