@echo off
title Shiko LMS - Start all services
echo Starting Shiko LMS services...

start "Identity API" cmd /k "dotnet run --project backend\Shiko.Identity.Api\Shiko.Identity.Api.csproj --urls http://localhost:5101"
start "Learning API" cmd /k "dotnet run --project backend\Shiko.Learning.Api\Shiko.Learning.Api.csproj --urls http://localhost:5102"
start "Assessment API" cmd /k "dotnet run --project backend\Shiko.Assessment.Api\Shiko.Assessment.Api.csproj --urls http://localhost:5103"
start "Notification API" cmd /k "dotnet run --project backend\Shiko.Notification.Api\Shiko.Notification.Api.csproj --urls http://localhost:5104"
start "Next.js Frontend" cmd /k "cd frontend && npm.cmd run dev -- --hostname 127.0.0.1 --port 3000"

echo.
echo Wait until the frontend says "Ready", then open:
echo http://localhost:3000
echo.
pause
