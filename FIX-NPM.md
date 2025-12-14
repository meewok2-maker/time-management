# Fixing npm in PowerShell

Node.js is installed, but PowerShell's execution policy is blocking npm. Here are solutions:

## Quick Fix (Use npm.cmd)

Instead of `npm`, use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

## Permanent Fix (Recommended)

### Option 1: Change Execution Policy (Requires Admin)

1. **Open PowerShell as Administrator:**
   - Right-click PowerShell → "Run as Administrator"

2. **Run this command:**
   ```powershell
   Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

3. **Restart PowerShell** (close and reopen)

4. **Now `npm` will work normally:**
   ```powershell
   npm install
   npm run dev
   ```

### Option 2: Use the Setup Script

Run the setup script I created:

```powershell
.\setup.ps1
```

If you get an execution policy error, run this first:
```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
.\setup.ps1
```

## For Now

You can use `npm.cmd` instead of `npm` for all commands:
- `npm.cmd install` - Install dependencies
- `npm.cmd run dev` - Start development server
- `npm.cmd run build` - Build for production

## Or Use the Standalone Version

If you just want to use the app right away, open `standalone.html` in your browser - it works without any setup!

