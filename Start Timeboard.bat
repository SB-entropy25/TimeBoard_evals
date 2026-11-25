@echo off
REM Serves Timeboard on http://localhost:8765 and opens it in your browser.
REM Keep this window open while you use the app (minimize it).
cd /d "%~dp0"
start "" http://localhost:8765/
python -m http.server 8765 --bind 127.0.0.1
