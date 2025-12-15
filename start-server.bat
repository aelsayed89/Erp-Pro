@echo off
echo ========================================
echo Starting ERP Pro Application
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

REM Display Node version
echo Node.js version:
node --version
echo.

REM Check if dependencies are installed
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install --legacy-peer-deps
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Failed to install dependencies
        pause
        exit /b 1
    )
)

REM Check if build exists
if not exist ".next\" (
    echo Building application...
    call npm run build
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Build failed
        pause
        exit /b 1
    )
)

REM Start the server
echo.
echo Starting production server...
echo Access the application at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

node node_modules\next\dist\bin\next start

pause
