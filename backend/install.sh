#!/bin/bash

echo "========================================"
echo "ICOGroup Backend Installation"
echo "========================================"
echo ""

cd "$(dirname "$0")"

echo "[1/4] Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi
node --version
echo ""

echo "[2/4] Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install dependencies!"
    exit 1
fi
echo ""

echo "[3/4] Checking .env file..."
if [ ! -f ".env" ]; then
    echo "WARNING: .env file not found!"
    echo "Please create .env file from .env.example"
    echo ""
    echo "Instructions:"
    echo "1. Copy .env.example to .env"
    echo "2. Add your SUPABASE_SERVICE_ROLE_KEY"
    echo ""
else
    echo ".env file found!"
fi
echo ""

echo "[4/4] Installation complete!"
echo ""
echo "========================================"
echo "Next Steps:"
echo "========================================"
echo "1. Configure .env file if not already done"
echo "2. Run: npm run dev"
echo "3. Visit: http://localhost:3001/health"
echo "========================================"
echo ""
