# Quick Start Guide

## Fast Setup (5 minutes)

### 1. Install Dependencies
```bash
# Install all dependencies
npm run install-all
```

### 2. Setup Environment
```bash
# Copy environment file
cp backend/.env.example backend/.env

# Edit backend/.env and set:
# - MONGODB_URI (default: mongodb://localhost:27017/security-system)
# - ALERT_PHONE_NUMBER=7259206163
# - (Optional) Twilio credentials for SMS
```

### 3. Initialize Database
```bash
# Create admin user and default contacts
npm run init-db
```

**Default Admin Credentials:**
- Username: `admin`
- Password: `admin123`
⚠️ **Change this immediately after first login!**

### 4. Start Services

**Terminal 1 - Backend:**
```bash
npm start
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

### 5. Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Important Notes

### OpenCV Installation
The `opencv4nodejs` package requires native compilation. If installation fails:

1. **Windows**: Install Visual Studio Build Tools with C++ workload
2. **Linux**: `sudo apt-get install build-essential cmake libopencv-dev`
3. **macOS**: `brew install opencv`

If it still fails, the system will log SMS alerts to console (Twilio not configured mode).

### Camera Setup
- Default webcam: Set `CAMERA_URL=0` in `.env`
- IP Camera: Set `CAMERA_URL=http://username:password@ip:port/video`
- To start detection manually, use the API endpoint: `POST /api/detection/start`

### SMS Configuration
**Option 1: Twilio (Recommended)**
```env
TWILIO_ACCOUNT_SID=your_sid
TWILIO_AUTH_TOKEN=your_token
TWILIO_PHONE_NUMBER=+1234567890
```

**Option 2: Fast2SMS (India)**
```env
FAST2SMS_API_KEY=your_api_key
```

If neither is configured, alerts will be logged to console.

## Testing the System

1. **Login**: Go to `/login` and use admin credentials
2. **View Live Feed**: Navigate to "Live CCTV Feed"
3. **Trigger Detection**: Move in front of camera to trigger motion detection
4. **View Events**: Check "Recorded Events" for saved videos
5. **Manage Contacts**: Edit emergency contacts in "Help & Emergency"

## Troubleshooting

- **Camera not working?** Check camera permissions and try different camera index (0, 1, 2...)
- **MongoDB error?** Ensure MongoDB is running: `mongod` or use MongoDB Atlas
- **SMS not sending?** Check Twilio credentials and phone number format (+country code)
- **OpenCV errors?** See SETUP.md for detailed troubleshooting

## Next Steps

- Change default admin password
- Configure SMS service (Twilio/Fast2SMS)
- Set camera location in `.env`
- Adjust detection sensitivity in `detectionService.js`
- Configure retention period (default: 30 days)

