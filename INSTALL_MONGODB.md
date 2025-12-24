# MongoDB Installation Guide for Windows

## Step-by-Step Installation

### Step 1: Download MongoDB Community Server

1. **Visit MongoDB Download Center:**
   - Go to: https://www.mongodb.com/try/download/community
   - Select:
     - **Version**: Latest (or 7.0+)
     - **Platform**: Windows
     - **Package**: MSI
   - Click **Download**

### Step 2: Install MongoDB

1. **Run the Installer:**
   - Locate the downloaded `.msi` file (usually in Downloads folder)
   - Double-click to start installation
   - Click **Next** on the welcome screen

2. **Accept License Agreement:**
   - Check "I accept the terms in the License Agreement"
   - Click **Next**

3. **Choose Setup Type:**
   - Select **Complete** (recommended)
   - Click **Next**

4. **Service Configuration:**
   - ✅ **IMPORTANT**: Check "Install MongoDB as a Service"
   - Service Name: `MongoDB` (default)
   - ✅ Check "Run service as Network Service user" (default)
   - ✅ Check "Install MongoDB Compass" (optional but helpful GUI tool)
   - Click **Next**

5. **Install MongoDB Compass (Optional):**
   - MongoDB Compass is a GUI tool to view your databases
   - Recommended: Keep it checked
   - Click **Next**

6. **Complete Installation:**
   - Click **Install**
   - Wait for installation to complete
   - Click **Finish**

### Step 3: Verify Installation

1. **Check if MongoDB Service is Running:**
   - Open PowerShell (as Administrator)
   - Run:
     ```powershell
     Get-Service MongoDB
     ```
   - Status should show "Running"

2. **If Service is Not Running:**
   ```powershell
   # Start MongoDB service
   net start MongoDB
   ```

3. **Test MongoDB Connection:**
   - Open Command Prompt or PowerShell
   - Run:
     ```powershell
     mongosh
     ```
   - If you see `test>` prompt, MongoDB is working!
   - Type `exit` to quit

### Step 4: Create Data Directory (If Needed)

MongoDB should create this automatically, but if you get errors:

```powershell
# Create data directory
mkdir C:\data\db
```

## Step 5: Connect Your Application

### Create Environment File

1. **Create `.env` file in `backend` folder:**
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/security-system
   JWT_SECRET=your-secret-key-change-this-in-production
   CAMERA_URL=0
   CAMERA_LOCATION=Main Entrance
   ALERT_PHONE_NUMBER=7259206163
   RETENTION_DAYS=30
   ```

2. **Initialize Database:**
   ```powershell
   npm run init-db
   ```

## Troubleshooting

### MongoDB Service Won't Start

1. **Check if port 27017 is in use:**
   ```powershell
   netstat -ano | findstr :27017
   ```

2. **Start MongoDB manually:**
   ```powershell
   # Navigate to MongoDB bin directory (usually)
   cd "C:\Program Files\MongoDB\Server\7.0\bin"
   mongod
   ```

3. **Check Windows Services:**
   - Press `Win + R`
   - Type `services.msc`
   - Find "MongoDB" service
   - Right-click → Start

### "mongosh" command not found

1. **Add MongoDB to PATH:**
   - MongoDB bin directory is usually: `C:\Program Files\MongoDB\Server\7.0\bin`
   - Add this to your system PATH environment variable

2. **Or use full path:**
   ```powershell
   "C:\Program Files\MongoDB\Server\7.0\bin\mongosh.exe"
   ```

### Connection Refused Error

- Make sure MongoDB service is running
- Check firewall settings (port 27017)
- Verify connection string: `mongodb://localhost:27017/security-system`

## Quick Commands Reference

```powershell
# Start MongoDB service
net start MongoDB

# Stop MongoDB service
net stop MongoDB

# Check MongoDB status
Get-Service MongoDB

# Connect to MongoDB shell
mongosh

# In MongoDB shell, show databases
show dbs

# Exit MongoDB shell
exit
```

## Next Steps

After MongoDB is installed and running:

1. ✅ Create `backend/.env` file with connection string
2. ✅ Run `npm run init-db` to initialize database
3. ✅ Start backend: `npm start`
4. ✅ Start frontend: `npm run client`
5. ✅ Access app at http://localhost:3000

