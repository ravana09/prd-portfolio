@echo off
title Pradeep portfolio
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install the LTS version from https://nodejs.org and run this file again.
  pause
  exit /b 1
)

node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>22||(a===22&&b>=12)||(a===20&&b>=19)?0:1)"
if errorlevel 1 (
  echo Your Node.js is too old for this project. Your version is:
  node -v
  echo Install the LTS version from https://nodejs.org and run this file again.
  pause
  exit /b 1
)

if not exist "node_modules\vite" (
  echo Installing. This happens only the first time.
  call npm install
  if errorlevel 1 (
    echo Installing failed. Copy the text above and search for the error.
    pause
    exit /b 1
  )
)

if not exist ".env" echo Note: the contact form cannot send mail until you create .env. See README.md.

echo Starting the site. Keep this window open. Close it to stop the site.
call npm run dev -- --open
pause
