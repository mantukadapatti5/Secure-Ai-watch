# How to Run the Security Theft Detection System

## Prerequisites Check

First, make sure you have everything installed:

```bash
# Check Node.js version (should be v14 or higher)
node --version

# Check npm version
npm --version

# Check if MongoDB is running (if using local MongoDB)
# Windows: Check Services or run 'mongod'
# Linux/Mac: Check with 'ps aux | grep mongod'
```

## Step-by-Step Terminal Commands

### Step 1: Navigate to Project Directory

```bash
cd "C:\Users\Mahanthesh V K\OneDrive\Desktop\security"
```

### Step 2: Install Dependencies

**Install backend dependencies:**
```bash
npm install
```

**Install frontend dependencies:**
```bash
cd frontend
npm install
cd ..
```

**Or install both at once:**
```bash
npm run install-all
```

### Step 3: Setup Environment Variables

```bash
# Copy the example environment file
copy backend\.env.example backend\.env
```

Then edit `backend\.env` with your settings (use any text editor like Notepad, VS Code, etc.)

### Step 4: Initialize Database (First Time Only)

```bash
npm run init-db
```

This creates:
- Default admin user (username: `admin`, password: `admin123`)
- Default emergency contacts (Police, Fire, Ambulance)

### Step 5: Start the Backend Server

**Open Terminal/Command Prompt Window 1:**

```bash
# Make sure you're in the project root directory
cd "C:\Users\Mahanthesh V K\OneDrive\Desktop\security"

# Start the backend server
npm start
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
✅ Detection service initialized
✅ Storage service initialized
```

**For development with auto-reload:**
```bash
npm run dev
```

### Step 6: Start the Frontend (New Terminal)

**Open a NEW Terminal/Command Prompt Window 2:**

```bash
# Navigate to project directory
cd "C:\Users\Mahanthesh V K\OneDrive\Desktop\security"

# Start the React frontend
npm run client
```

Or manually:
```bash
cd frontend
npm start
```

You should see:
```
Compiled successfully!
You can now view security-frontend in the browser.
  Local:            http://localhost:3000
```

### Step 7: Access the Application

Open your web browser and go to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Quick Reference Commands

### Backend Commands
```bash
# Start backend server
npm start

# Start with auto-reload (development)
npm run dev

# Initialize database
npm run init-db
```

### Frontend Commands
```bash
# Start frontend (from project root)
npm run client

# Or from frontend directory
cd frontend
npm start
```

### Stop Servers
- Press `Ctrl + C` in each terminal window to stop the servers

## Running Both Servers in One Terminal (Windows PowerShell)

You can run both in the same terminal using background jobs:

```powershell
# Start backend in background
Start-Job -ScriptBlock { cd "C:\Users\Mahanthesh V K\OneDrive\Desktop\security"; npm start }

# Start frontend
cd "C:\Users\Mahanthesh V K\OneDrive\Desktop\security"
npm run client
```

## Troubleshooting

### Port Already in Use
If port 5000 or 3000 is already in use:

**Backend (port 5000):**
```bash
# Change PORT in backend/.env
PORT=5001
```

**Frontend (port 3000):**
```bash
# Create .env file in frontend/ directory
echo PORT=3001 > frontend/.env
```

### MongoDB Connection Error
```bash
# If using local MongoDB, make sure it's running
# Windows: Check Services for "MongoDB"
# Or start manually:
mongod
```

### OpenCV Installation Issues
If you see errors about `opencv4nodejs`:
- The system will still work, but detection may not function
- See SETUP.md for OpenCV installation instructions
- SMS alerts will still work (logged to console if Twilio not configured)

### Camera Not Working
```bash
# Check camera permissions
# Try different camera index in backend/.env:
CAMERA_URL=0  # Try 0, 1, 2, etc.
```

## Expected Output

### Backend Terminal Output:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
✅ Detection service initialized
✅ Storage service initialized
⏰ Storage cleanup scheduled
```

### Frontend Terminal Output:
```
Compiled successfully!

You can now view security-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.
```

## Next Steps After Starting

1. **Login**: Go to http://localhost:3000/login
   - Username: `admin`
   - Password: `admin123`
   - ⚠️ Change password after first login!

2. **View Live Feed**: Navigate to "Live CCTV Feed"
   - Camera feed will appear if camera is connected
   - Motion detection will trigger automatically

3. **Start Detection** (if not auto-started):
   ```bash
   # Use API endpoint or add to server.js
   curl -X POST http://localhost:5000/api/detection/start
   ```

4. **View Events**: Check "Recorded Events" for saved videos

5. **Manage Contacts**: Edit emergency contacts in "Help & Emergency"

## Production Build

To create production builds:

```bash
# Build frontend
cd frontend
npm run build

# The built files will be in frontend/build/
# Serve with a static server or integrate with backend
```

## Stopping the Servers

- **Backend**: Press `Ctrl + C` in backend terminal
- **Frontend**: Press `Ctrl + C` in frontend terminal
- Or close the terminal windows

