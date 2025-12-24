# Fix PowerShell Execution Policy Error

## Quick Fix - Option 1: Change Execution Policy (Recommended)

Run PowerShell as Administrator and execute:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then try your command again:
```powershell
npm run install-all
```

## Quick Fix - Option 2: Bypass for Current Session

If you don't want to change the policy permanently:

```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
npm run install-all
```

## Quick Fix - Option 3: Use Command Prompt Instead

Open **Command Prompt** (cmd.exe) instead of PowerShell:

1. Press `Win + R`
2. Type `cmd` and press Enter
3. Navigate to your project:
   ```cmd
   cd "C:\Users\Mahanthesh V K\OneDrive\Desktop\security"
   ```
4. Run your commands:
   ```cmd
   npm run install-all
   ```

## Detailed Explanation

### What is Execution Policy?
PowerShell has a security feature that prevents scripts from running. This is why npm commands are blocked.

### Solution 1: RemoteSigned (Safest)
Allows local scripts and signed remote scripts:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Solution 2: Bypass (Temporary)
Only affects current PowerShell session:
```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

### Solution 3: Unrestricted (Less Secure)
Allows all scripts (not recommended):
```powershell
Set-ExecutionPolicy -ExecutionPolicy Unrestricted -Scope CurrentUser
```

## Verify the Fix

After changing the policy, verify it worked:
```powershell
Get-ExecutionPolicy
```

You should see: `RemoteSigned` or `Bypass`

## Recommended Approach

**For this project, use Option 1 (RemoteSigned):**
1. Open PowerShell as Administrator
2. Run: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`
3. Close and reopen PowerShell
4. Navigate to project and run `npm run install-all`

**Or simply use Command Prompt (Option 3)** - No policy changes needed!

