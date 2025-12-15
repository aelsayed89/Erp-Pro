#!/bin/bash

echo "========================================"
echo "Starting ERP Pro Application"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org"
    exit 1
fi

# Display Node version
echo "Node.js version:"
node --version
echo ""

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install --legacy-peer-deps
    if [ $? -ne 0 ]; then
        echo "ERROR: Failed to install dependencies"
        exit 1
    fi
fi

# Check if build exists
if [ ! -d ".next" ]; then
    echo "Building application..."
    npm run build
    if [ $? -ne 0 ]; then
        echo "ERROR: Build failed"
        exit 1
    fi
fi

# Start the server
echo ""
echo "Starting production server..."
echo "Access the application at: http://localhost:3000"
echo "Press Ctrl+C to stop the server"
echo ""

node node_modules/next/dist/bin/next start
