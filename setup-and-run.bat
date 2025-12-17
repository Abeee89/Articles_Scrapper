@echo off
echo ================================================
echo   DETIK NEWS SCRAPER - SETUP SCRIPT
echo ================================================
echo.

echo [1/4] Setting up Backend...
cd backend
echo Installing Python dependencies...
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Python dependencies
    pause
    exit /b 1
)
echo Backend setup complete!
echo.

echo [2/4] Setting up Frontend...
cd ..\frontend
echo Installing Node.js dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Node.js dependencies
    pause
    exit /b 1
)
echo Frontend setup complete!
echo.

echo [3/4] Setup completed successfully!
echo.

echo [4/4] Starting applications...
echo.
echo Opening Backend server...
start cmd /k "cd ..\backend && python app.py"

timeout /t 3 /nobreak > nul

echo Opening Frontend application...
start cmd /k "npm start"

echo.
echo ================================================
echo   SETUP COMPLETE!
echo ================================================
echo.
echo Backend running at: http://localhost:5000
echo Frontend running at: http://localhost:3000
echo.
echo Press any key to exit this window...
pause > nul
