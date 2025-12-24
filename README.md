# Security Theft Detection System

A comprehensive web-based security system that uses CCTV camera integration with real-time theft detection, automatic recording, and SMS alerts.

## Features

- **Live CCTV Feed**: Real-time video streaming with motion detection
- **Theft Detection**: AI-powered detection using OpenCV and motion detection algorithms
- **Automatic Recording**: Records video segments when suspicious activity is detected
- **SMS Alerts**: Sends instant SMS notifications to configured phone numbers
- **Event Management**: View, download, and manage recorded events
- **Storage Management**: Automatic cleanup of old recordings (configurable retention period)
- **Emergency Contacts**: Manage emergency contacts (Police, Fire, Ambulance)
- **System Logs**: Comprehensive logging of all system events
- **Admin Authentication**: Secure login system for admin access

## Technology Stack

- **Frontend**: React.js
- **Backend**: Node.js with Express
- **Database**: MongoDB
- **Computer Vision**: OpenCV (opencv4nodejs)
- **SMS Service**: Twilio / Fast2SMS
- **Real-time Communication**: Socket.IO

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Webcam or IP camera
- Twilio account (for SMS alerts) or Fast2SMS API key

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd security
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Configure environment variables**
   - Copy `backend/.env.example` to `backend/.env`
   - Update the configuration with your settings:
     - MongoDB connection string
     - Twilio credentials (or Fast2SMS API key)
     - Camera URL/index
     - Alert phone number

4. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

5. **Initialize database**
   - The system will create necessary collections automatically
   - Create an admin user via the registration endpoint or directly in MongoDB

6. **Start the backend server**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```

7. **Start the frontend (in a new terminal)**
   ```bash
   npm run client
   ```

## Configuration

### Camera Setup

- **Webcam**: Set `CAMERA_URL=0` (or 1, 2, etc. for multiple cameras)
- **IP Camera**: Set `CAMERA_URL=http://username:password@ip-address:port/video`

### SMS Configuration

#### Option 1: Twilio (Recommended)
1. Sign up at [Twilio](https://www.twilio.com/)
2. Get your Account SID and Auth Token
3. Purchase a phone number
4. Add to `.env`:
   ```
   TWILIO_ACCOUNT_SID=your_account_sid
   TWILIO_AUTH_TOKEN=your_auth_token
   TWILIO_PHONE_NUMBER=+1234567890
   ```

#### Option 2: Fast2SMS (India)
1. Sign up at [Fast2SMS](https://www.fast2sms.com/)
2. Get your API key
3. Add to `.env`:
   ```
   FAST2SMS_API_KEY=your_api_key
   ```

### Alert Phone Number

Set the target phone number in `.env`:
```
ALERT_PHONE_NUMBER=7259206163
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Register new admin user
- `GET /api/auth/verify` - Verify JWT token

### Events
- `GET /api/events` - Get all events (with pagination)
- `GET /api/events/:id` - Get single event
- `DELETE /api/events/:id` - Delete event and video
- `GET /api/events/:id/download` - Download video file
- `GET /api/events/stats/summary` - Get statistics

### Contacts
- `GET /api/contacts` - Get all emergency contacts
- `GET /api/contacts/type/:type` - Get contacts by type
- `POST /api/contacts` - Create new contact (admin)
- `PUT /api/contacts/:id` - Update contact (admin)
- `DELETE /api/contacts/:id` - Delete contact (admin)

### Detection
- `GET /api/detection/status` - Get detection system status
- `GET /api/detection/logs` - Get system logs

## Project Structure

```
security/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── services/        # Business logic services
│   ├── recordings/      # Stored video files
│   └── server.js        # Main server file
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   └── App.js       # Main app component
│   └── public/
└── package.json
```

## Usage

1. **Access the application**: Open `http://localhost:3000` in your browser

2. **Live Feed**: Navigate to "Live CCTV Feed" to see real-time video with detection overlays

3. **Recorded Events**: View all detected events, download videos, or delete old recordings

4. **Help & Emergency**: Manage emergency contacts and view emergency information

5. **Admin Panel**: Login to access admin features like editing contacts and managing events

## Development Notes

- The detection system uses motion detection algorithms. For production, consider integrating YOLO or other deep learning models for better accuracy.
- Video files are stored locally. For production, consider cloud storage (AWS S3, Google Cloud Storage).
- The system automatically cleans up recordings older than the retention period (default: 30 days).

## Troubleshooting

### Camera not opening
- Check camera permissions
- Verify camera index/URL in `.env`
- Ensure camera is not being used by another application

### SMS not sending
- Verify Twilio/Fast2SMS credentials
- Check phone number format (include country code)
- Review system logs for error messages

### MongoDB connection issues
- Ensure MongoDB is running
- Verify connection string in `.env`
- Check network connectivity

## License

ISC

## Support

For issues and questions, please check the system logs or contact support.

