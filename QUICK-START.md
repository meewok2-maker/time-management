# Quick Start Guide

## ✅ Node.js is Installed!

Your dependencies are now installed. Here's how to use the app:

## Start the Development Server

### Option 1: Use the batch file (Easiest)
Double-click `start-dev.bat`

### Option 2: Use PowerShell
```powershell
npm.cmd run dev
```

### Option 3: Use full path
```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev
```

The app will open at `http://localhost:5173`

## Fix npm Command (Optional)

To use `npm` instead of `npm.cmd`, fix PowerShell's execution policy:

1. Open PowerShell as Administrator
2. Run: `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser`
3. Restart PowerShell
4. Now `npm` will work normally!

## Or Use Standalone Version

If you just want to use the app without a server, open `standalone.html` in your browser!

