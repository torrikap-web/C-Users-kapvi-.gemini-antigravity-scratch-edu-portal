@echo off
chcp 65001 >nul
echo Starting SmartClass NUSH server on http://localhost:8080 ...
start "" http://localhost:8080
python server.py
pause
