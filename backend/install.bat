@echo off
echo ========================================
echo ICOGroup Backend Installation
echo ========================================
echo.

cd /d "%~dp0"

echo [1/4] Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
node --version
echo.

echo [2/4] Installing dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)
echo.

echo [3/4] Checking .env file...
if not exist ".env" (
    echo WARNING: .env file not found!
    echo Please create .env file from .env.example
    echo.
    echo Instructions:
    echo 1. Copy .env.example to .env
    echo 2. Add your SUPABASE_SERVICE_ROLE_KEY
    echo.
) else (
    echo .env file found!
)
echo.

echo [4/4] Installation complete!
echo.
echo ========================================
echo Next Steps:
echo ========================================
echo 1. Configure .env file if not already done
echo 2. Run: npm run dev
echo 3. Visit: http://localhost:3001/health
echo ========================================
echo.

pause
