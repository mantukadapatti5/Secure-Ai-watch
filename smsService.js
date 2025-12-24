/**
 * SMS Service
 * Handles sending SMS alerts via Twilio
 */

const twilio = require('twilio');
const SystemLog = require('../models/SystemLog');
require('dotenv').config();

class SMSService {
  constructor() {
    // Initialize Twilio client
    // For production, use environment variables:
    // TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER
    this.client = null;
    this.phoneNumber = process.env.TWILIO_PHONE_NUMBER || '';
    this.targetPhone = process.env.ALERT_PHONE_NUMBER || '7259206163';
    
    // Initialize Twilio if credentials are available
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      this.client = twilio(
        process.env.TWILIO_ACCOUNT_SID,
        process.env.TWILIO_AUTH_TOKEN
      );
    }
  }

  /**
   * Send SMS alert for detected theft event
   */
  async sendAlert(event) {
    try {
      const message = this.formatAlertMessage(event);
      
      if (this.client) {
        // Send via Twilio
        const result = await this.client.messages.create({
          body: message,
          from: this.phoneNumber,
          to: `+${this.targetPhone}` // Ensure country code format
        });

        await SystemLog.create({
          level: 'alert',
          category: 'alert',
          message: `SMS alert sent successfully to ${this.targetPhone}`,
          details: { 
            eventId: event._id,
            twilioSid: result.sid 
          }
        });

        console.log('✅ SMS sent:', result.sid);
        return result;
      } else {
        // Fallback: Log to console (for development/testing)
        console.log('📱 SMS Alert (Twilio not configured):');
        console.log('To:', this.targetPhone);
        console.log('Message:', message);
        
        await SystemLog.create({
          level: 'warning',
          category: 'alert',
          message: `SMS alert logged (Twilio not configured) to ${this.targetPhone}`,
          details: { 
            eventId: event._id,
            message: message
          }
        });

        // Alternative: Use Fast2SMS or other SMS service
        // await this.sendViaFast2SMS(message);
        
        return { success: true, message: 'SMS logged (Twilio not configured)' };
      }
    } catch (error) {
      console.error('❌ Error sending SMS:', error);
      
      await SystemLog.create({
        level: 'error',
        category: 'alert',
        message: `Failed to send SMS alert: ${error.message}`,
        details: { eventId: event._id }
      });

      throw error;
    }
  }

  /**
   * Format alert message with event details
   */
  formatAlertMessage(event) {
    const baseUrl = process.env.BASE_URL || 'http://localhost:5000';
    const videoUrl = `${baseUrl}${event.videoUrl}`;
    const location = event.cameraLocation;
    const timestamp = new Date(event.timestamp).toLocaleString();
    
    return `🚨 SECURITY ALERT 🚨\n\n` +
           `Possible theft activity detected!\n\n` +
           `Location: ${location}\n` +
           `Time: ${timestamp}\n` +
           `Detection Type: ${event.detectionType}\n` +
           `Confidence: ${(event.confidence * 100).toFixed(0)}%\n\n` +
           `View recording: ${videoUrl}\n\n` +
           `Please check the security system immediately.`;
  }

  /**
   * Alternative SMS service using Fast2SMS (Indian service)
   */
  async sendViaFast2SMS(message) {
    try {
      const axios = require('axios');
      const apiKey = process.env.FAST2SMS_API_KEY;
      
      if (!apiKey) {
        throw new Error('Fast2SMS API key not configured');
      }

      const response = await axios.post('https://www.fast2sms.com/dev/bulkV2', {
        message: message,
        language: 'english',
        route: 'q',
        numbers: this.targetPhone
      }, {
        headers: {
          'authorization': apiKey,
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error) {
      console.error('❌ Fast2SMS error:', error);
      throw error;
    }
  }
}

module.exports = new SMSService();

