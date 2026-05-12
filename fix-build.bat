@echo off
REM Clean build script to fix the framer-motion import error

echo 🔧 Fixing build error...

REM Remove cache files
rmdir /s /q node_modules\.vite 2>nul
rmdir /s /q .vite 2>nul
rmdir /s /q dist 2>nul

REM Clear npm cache
call npm cache clean --force

REM Reinstall dependencies
call npm install

REM Start dev server
call npm run dev

echo ✅ Build fixed! Dev server starting...
pause
