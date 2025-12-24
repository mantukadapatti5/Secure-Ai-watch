# Installing Without OpenCV (Quick Start)

The `opencv4nodejs` package is difficult to install on Windows. **Good news:** The system is designed to work without it! You can install OpenCV later if needed.

## Quick Install (Skip OpenCV)

### Step 1: Install without opencv4nodejs

The `opencv4nodejs` has been removed from package.json. Just install normally:

```bash
npm install
cd frontend
npm install
cd ..
```

### Step 2: Continue with Setup

The system will work in "browser-based mode" where:
- Video capture uses browser's MediaStream API
- Detection can be done in the browser
- All other features work normally (SMS, events, contacts, etc.)

## What Works Without OpenCV

✅ **All features work:**
- Backend server
- Frontend application
- Database operations
- SMS alerts
- Event management
- Contact management
- Video recording (from browser)

⚠️ **Limited functionality:**
- Server-side video processing (uses browser instead)
- Advanced motion detection (can be done in browser with JavaScript)

## Installing OpenCV Later (Optional)

If you want server-side OpenCV later, you'll need:

### Windows Requirements:
1. **Visual Studio Build Tools** with C++ workload
   - Download: https://visualstudio.microsoft.com/downloads/
   - Select "Desktop development with C++"

2. **CMake**
   - Download: https://cmake.org/download/
   - Add to PATH

3. **Python** (for OpenCV build scripts)
   - Download: https://www.python.org/downloads/

4. **Then install:**
   ```bash
   npm install opencv4nodejs --build-from-source
   ```

### Alternative: Use Pre-built OpenCV

Or use a Docker container with OpenCV pre-installed.

## Current Installation Status

Your installation should continue now. The warnings about cleanup are normal - just file locks that will clear.

Try running:
```bash
npm install
```

If it still fails, you can manually remove the problematic directory:
```bash
# Close all terminals/editors first, then:
rmdir /s "node_modules\opencv-build"
```

Then run `npm install` again.
