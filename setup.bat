@echo off
REM PROJECT-TEMP frontend setup (Windows): install dependencies and start dev server.
REM Usage: setup.bat [port]   (default port 5173)
setlocal
cd /d "%~dp0"
set PORT=%1
if "%PORT%"=="" set PORT=5173

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js not found. Install Node 18+ from https://nodejs.org and re-run.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo npm not found. It normally ships with Node.js - reinstall Node and re-run.
  pause
  exit /b 1
)

for /f "delims=" %%v in ('node --version') do echo Node %%v
echo Installing dependencies (into .\node_modules only)...
call npm install
if errorlevel 1 (
  echo npm install failed.
  pause
  exit /b 1
)

REM Some npm setups block install scripts; esbuild needs its postinstall to run.
call npm install-scripts approve esbuild >nul 2>nul

echo.
echo Starting dev server at http://localhost:%PORT%/  (Ctrl+C to stop)
echo Demo login: any valid +91 mobile number, OTP 123456
call npm run dev -- --port %PORT%
endlocal
