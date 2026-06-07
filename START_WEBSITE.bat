@echo off
cd /d "%~dp0"
echo Starting Thai Easy Learning website...
start "" http://127.0.0.1:5173/
npm run dev -- --host 127.0.0.1
pause
