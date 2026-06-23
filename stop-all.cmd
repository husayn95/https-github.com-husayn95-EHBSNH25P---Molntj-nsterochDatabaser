@echo off
title Shiko LMS - Stop services
echo Stopping Shiko LMS local services...

taskkill /F /IM dotnet.exe > nul 2>&1
taskkill /F /IM node.exe > nul 2>&1

echo Done.
pause

