# Setup Instructions

## Prerequisites Installation

### 1. Node.js and npm
- Download and install Node.js (v14 or higher) from [nodejs.org](https://nodejs.org/)
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

### 2. MongoDB
**Option A: Local MongoDB**
- Download from [mongodb.com](https://www.mongodb.com/try/download/community)
- Install and start MongoDB service
- Default connection: `mongodb://localhost:27017`

**Option B: MongoDB Atlas (Cloud)**
- Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get connection string

### 3. OpenCV (for opencv4nodejs)
**Windows:**
- Install Visual Studio Build Tools (C++ workload)
- Install CMake from [cmake.org](https://cmake.org/download/)
- OpenCV will be compiled during npm install

**Linux:**
```bash
sudo apt-get update
sudo apt-get install build-essential cmake libopencv-dev
```

**macOS:**
```bash
brew install opencv
```

**Note:** If opencv4nodejs installation fails, you can use an alternative approach:
- Use a Python-based detection service (Flask + OpenCV)
- Use browser-based MediaStream API for video capture
- Use a pre-built Docker image with OpenCV

### 4. Camera Setup
- **Webcam**: Ensure your webcam is connected and accessible
- **IP Camera**: Note the camera URL/RTSP stream URL

## Installation Steps

1. **Clone/Navigate to project directory**
   ```bash
   cd security
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```
   
   **Note:** If `opencv4nodejs` installation fails:
   - On Windows: Install Visual Studio Build Tools
   - Try: `npm install --build-from-source opencv4nodejs`
   - Or use alternative detection method (see alternatives below)

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Configure environment variables**
   ```bash
   # Copy example file
   cp backend/.env.example backend/.env
   
   # Edit backend/.env with your settings:
   # - MongoDB connection string
   # - Twilio credentials (or Fast2SMS)
   # - Camera URL/index
   # - Alert phone number
   ```

5. **Start MongoDB** (if using local installation)
   ```bash
   # Windows (if installed as service, it starts automatically)
   # Linux/macOS
   mongod
   ```

6. **Create initial admin user**
   ```bash
   # Option 1: Use API endpoint
   curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"username":"admin","email":"admin@example.com","password":"admin123"}'
   
   # Option 2: Use MongoDB directly
   # Connect to MongoDB and insert user document
   ```

7. **Start the backend server**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```

8. **Start the frontend** (in a new terminal)
   ```bash
   cd frontend
   npm start
   ```

9. **Access the application**
   - Open browser: `http://localhost:3000`
   - Backend API: `http://localhost:5000`

## Alternative Detection Methods

If `opencv4nodejs` doesn't work, you can use these alternatives:

### Option 1: Python Detection Service
Create a Python service using Flask + OpenCV:
```python
# detection_service.py
import cv2
import base64
from flask import Flask, jsonify
import socketio

app = Flask(__name__)
sio = socketio.Server(cors_allowed_origins="*")

# Detection logic here
```

### Option 2: Browser-Based Detection
Use MediaStream API in the frontend:
```javascript
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    // Process video in browser
  });
```

### Option 3: Docker Container
Use a pre-built Docker image with OpenCV:
```dockerfile
FROM node:14
RUN apt-get update && apt-get install -y opencv-python
# ... rest of setup
```

## Troubleshooting

### opencv4nodejs Installation Issues
- **Error: "node-gyp rebuild failed"**
  - Install build tools: `npm install -g windows-build-tools` (Windows)
  - Install CMake
  - Try: `npm install --build-from-source opencv4nodejs`

- **Error: "Cannot find OpenCV"**
  - Install OpenCV system libraries
  - Set environment variables: `OPENCV4NODEJS_DISABLE_AUTOBUILD=1`

### Camera Not Opening
- Check camera permissions
- Verify camera index (try 0, 1, 2, etc.)
- For IP cameras, test URL in VLC player first
- Check firewall settings

### MongoDB Connection Issues
- Verify MongoDB is running: `mongosh` or `mongo`
- Check connection string format
- Ensure network access (for Atlas)

### SMS Not Sending
- Verify Twilio credentials
- Check phone number format (include country code: +91 for India)
- Review Twilio console for errors
- Check account balance (Twilio)

## Production Deployment

1. **Environment Variables**
   - Use secure secrets management
   - Never commit `.env` files
   - Use environment-specific configs

2. **Database**
   - Use MongoDB Atlas or managed database
   - Enable authentication
   - Set up backups

3. **Video Storage**
   - Consider cloud storage (AWS S3, Google Cloud Storage)
   - Implement CDN for video delivery
   - Set up proper retention policies

4. **Security**
   - Use HTTPS
   - Implement rate limiting
   - Add CORS restrictions
   - Secure JWT secrets

5. **Monitoring**
   - Set up logging (Winston, Morgan)
   - Monitor system resources
   - Set up alerts for critical events

