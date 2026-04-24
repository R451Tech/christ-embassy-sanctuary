@echo off
title Christ Embassy Sanctuary - Server
color 0A

echo.
echo =============================================
echo   Christ Embassy Sanctuary Website Server
echo =============================================
echo.

:: Configure your email settings here
set EMAIL_USER=christembassysanctuary@gmail.com
set EMAIL_PASS=your-app-password-here

echo Starting server...
echo.
echo Website:    http://localhost:3000
echo Admin:      http://localhost:3000/admin
echo.
echo Press Ctrl+C to stop the server
echo.

node server/index.js

pause