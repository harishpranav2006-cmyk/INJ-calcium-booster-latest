@echo off
cd /d "%~dp0"
if not exist node_modules\.bin\next.cmd (
 call npm.cmd ci
 if errorlevel 1 goto done
)
echo Open http://127.0.0.1:4173
call npm.cmd run dev
:done
pause
