@echo off
title bloom.io MULTIPLAYER HOST
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found on this PC.
  echo Install it once from https://nodejs.org then run this file again.
  pause
  exit /b 1
)

if not exist node_modules (
  echo First run: installing game files, about a minute...
  call npm install
  if errorlevel 1 (
    echo Install failed. Check your internet and try again.
    pause
    exit /b 1
  )
)

set LANIP=
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "IPv4"') do set LANIP=%%a
if defined LANIP set LANIP=%LANIP:~1%

echo ============================================================
echo  BLOOM.IO MULTIPLAYER IS STARTING
echo.
echo  YOU play at:                  http://localhost:3000
if defined LANIP echo  FRIENDS OPEN THIS:          http://%LANIP%:3000
echo.
echo  Keep this black window OPEN while everyone plays.
echo  Closing it stops the game for everyone.
echo.
echo  Friends in OTHER houses: open a second black window and run
echo      npx localtunnel --port 3000
echo  then send them the https link it prints.
echo ============================================================
start "bloom.io game" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:3000"
node server.js
echo.
echo Server stopped.
pause
