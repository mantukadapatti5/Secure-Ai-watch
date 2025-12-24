# How to Start Frontend from Terminal

## Step-by-Step Instructions

### Option 1: Using npm run client (from project root)

1. **Open PowerShell or Command Prompt**

2. **Navigate to project root:**
   ```powershell
   cd "C:\Users\Mahanthesh V K\OneDrive\Desktop\security"
   ```

3. **Start the frontend:**
   ```powershell
   npm run client
   ```

### Option 2: Direct start (from frontend folder)

1. **Open PowerShell or Command Prompt**

2. **Navigate to frontend folder:**
   ```powershell
   cd "C:\Users\Mahanthesh V K\OneDrive\Desktop\security\frontend"
   ```

3. **Start the frontend:**
   ```powershell
   npm start
   ```

## What to Expect

After running the command, you should see:

```
Compiling...
Compiled successfully!

You can now view security-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.
```

## If You See Errors

### Error: "Cannot find module"
**Solution:** Install dependencies first
```powershell
cd "C:\Users\Mahanthesh V K\OneDrive\Desktop\security\frontend"
npm install
```

### Error: "Port 3000 is already in use"
**Solution:** Kill the process using port 3000
```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with the number from above)
taskkill /PID <PID> /F
```

### Error: "EADDRINUSE: address already in use"
**Solution:** Use a different port
```powershell
# Create .env file in frontend folder
echo PORT=3001 > frontend\.env

# Then start again
npm start
```

## Troubleshooting

### Frontend not loading in browser

1. **Check if server is running:**
   - Look for "Compiled successfully!" message
   - Check if port 3000 is listening: `netstat -ano | findstr :3000`

2. **Check browser console:**
   - Press F12 in browser
   - Look for errors in Console tab

3. **Clear browser cache:**
   - Press Ctrl+Shift+Delete
   - Clear cache and reload

4. **Try different browser:**
   - Try Chrome, Firefox, or Edge

### Common Issues

**Issue:** Blank white page
- Check browser console (F12) for errors
- Verify backend is running on port 5000
- Check if API calls are failing

**Issue:** "Network Error" or "Failed to fetch"
- Make sure backend is running: `npm start` (in project root)
- Check backend is on port 5000
- Verify CORS is enabled in backend

**Issue:** Compilation errors
- Check the error message in terminal
- Usually indicates syntax error in React code
- Fix the error and save the file (auto-reload should work)

## Quick Commands Reference

```powershell
# From project root - start frontend
npm run client

# From frontend folder - start frontend
cd frontend
npm start

# Install dependencies (if needed)
cd frontend
npm install

# Check if port 3000 is in use
netstat -ano | findstr :3000

# Stop all node processes (if needed)
Get-Process -Name node | Stop-Process -Force
```

## Running Both Backend and Frontend

**Terminal 1 - Backend:**
```powershell
cd "C:\Users\Mahanthesh V K\OneDrive\Desktop\security"
npm start
```

**Terminal 2 - Frontend:**
```powershell
cd "C:\Users\Mahanthesh V K\OneDrive\Desktop\security"
npm run client
```

Or use the frontend folder:
```powershell
cd "C:\Users\Mahanthesh V K\OneDrive\Desktop\security\frontend"
npm start
```

