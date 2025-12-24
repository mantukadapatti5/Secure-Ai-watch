/**
 * Detection Service (Simplified - No OpenCV)
 * Handles video recording and basic motion detection via browser
 */

const fs = require('fs-extra');
const path = require('path');
const Event = require('../models/Event');
const SystemLog = require('../models/SystemLog');
const smsService = require('./smsService');

class DetectionService {
  constructor() {
    this.isRunning = false;
    this.recording = false;
    this.io = null;
  }

  /**
   * Initialize the detection service
   */
  async initialize(io) {
    this.io = io;
    
    // Create recordings directory if it doesn't exist
    const recordingsDir = path.join(__dirname, '..', 'recordings');
    await fs.ensureDir(recordingsDir);

    await SystemLog.create({
      level: 'info',
      category: 'system',
      message: 'Detection service initialized (browser-based mode)'
    });

    console.log('✅ Detection service initialized (Simple mode - No OpenCV)');
  }

  /**
   * Handle motion detection from browser
   */
  async handleMotionDetected(data) {
    try {
      console.log('🚨 Motion detected from browser!');

      // Log detection
      await SystemLog.create({
        level: 'alert',
        category: 'detection',
        message: `Motion detected with ${data.detections?.length || 0} areas`,
        details: { detections: data.detections }
      });

      // Emit alert to all connected clients
      if (this.io) {
        this.io.emit('theft-detected', {
          timestamp: new Date(),
          detections: data.detections || [],
          message: 'Possible theft activity detected'
        });
      }

    } catch (error) {
      console.error('❌ Error handling motion detection:', error);
    }
  }

  /**
   * Handle video recording from browser
   */
  async handleVideoRecording(videoBlob, metadata) {
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `event_${timestamp}.mp4`;
      const filepath = path.join(__dirname, '..', 'recordings', filename);

      // Save video file
      await fs.writeFile(filepath, videoBlob);

      const stats = await fs.stat(filepath);
      const fileSize = stats.size;

      // Create event record
      const event = new Event({
        cameraLocation: metadata?.location || process.env.CAMERA_LOCATION || 'Main Entrance',
        videoPath: path.relative(path.join(__dirname, '..'), filepath),
        videoUrl: `/recordings/${filename}`,
        detectionType: metadata?.type || 'theft',
        confidence: metadata?.confidence || 0.7,
        description: metadata?.description || 'Possible theft activity detected',
        fileSize: fileSize
      });

      await event.save();

      // Send SMS alert
      await smsService.sendAlert(event);

      // Mark alert as sent
      event.alertSent = true;
      event.alertSentAt = new Date();
      await event.save();

      console.log('✅ Video recorded and alert sent:', event._id);

      await SystemLog.create({
        level: 'alert',
        category: 'recording',
        message: `Video recorded and saved: ${event._id}`,
        details: { eventId: event._id }
      });

      return event;

    } catch (error) {
      console.error('❌ Error saving video recording:', error);
      throw error;
    }
  }

  /**
   * Get current status
   */
  getStatus() {
    return {
      isRunning: this.isRunning,
      recording: this.recording,
      mode: 'browser-based'
    };
  }
}

// Export singleton instance
const detectionService = new DetectionService();

module.exports = detectionService;
