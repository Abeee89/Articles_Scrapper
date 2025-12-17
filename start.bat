@echo off
echo ================================================
echo   STARTING DETIK NEWS SCRAPER
echo ================================================
echo.

echo Starting Backend server...
start cmd /k "cd backend && python app.py"

timeout /t 3 /nobreak > nul

echo Starting Frontend application...
start cmd /k "cd frontend && npm start"

echo.
echo ================================================
echo   APPLICATIONS STARTED!
echo ================================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause > nul
