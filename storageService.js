/**
 * Storage Service
 * Manages video file storage and cleanup
 */

const fs = require('fs-extra');
const path = require('path');
const Event = require('../models/Event');
const SystemLog = require('../models/SystemLog');

class StorageService {
  constructor() {
    this.recordingsDir = path.join(__dirname, '..', 'recordings');
    this.retentionDays = parseInt(process.env.RETENTION_DAYS) || 30;
  }

  /**
   * Initialize storage service
   */
  async initialize() {
    await fs.ensureDir(this.recordingsDir);
    console.log('✅ Storage service initialized');
  }

  /**
   * Clean up old recordings based on retention policy
   */
  async cleanupOldRecordings() {
    try {
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - this.retentionDays);

      // Find events older than retention period
      const oldEvents = await Event.find({
        timestamp: { $lt: cutoffDate }
      });

      let deletedCount = 0;
      let totalFreed = 0;

      for (const event of oldEvents) {
        const videoPath = path.join(__dirname, '..', event.videoPath);
        
        if (await fs.pathExists(videoPath)) {
          const stats = await fs.stat(videoPath);
          await fs.remove(videoPath);
          totalFreed += stats.size;
          deletedCount++;
        }

        // Delete event record
        await Event.findByIdAndDelete(event._id);
      }

      if (deletedCount > 0) {
        await SystemLog.create({
          level: 'info',
          category: 'system',
          message: `Cleaned up ${deletedCount} old recordings (${(totalFreed / 1024 / 1024).toFixed(2)} MB freed)`
        });

        console.log(`🧹 Cleaned up ${deletedCount} old recordings`);
      }

      return { deletedCount, totalFreed };
    } catch (error) {
      console.error('❌ Error cleaning up recordings:', error);
      throw error;
    }
  }

  /**
   * Get storage statistics
   */
  async getStorageStats() {
    try {
      const events = await Event.find();
      let totalSize = 0;
      let existingFiles = 0;

      for (const event of events) {
        const videoPath = path.join(__dirname, '..', event.videoPath);
        if (await fs.pathExists(videoPath)) {
          const stats = await fs.stat(videoPath);
          totalSize += stats.size;
          existingFiles++;
        }
      }

      return {
        totalEvents: events.length,
        existingFiles,
        totalSize,
        totalSizeMB: (totalSize / 1024 / 1024).toFixed(2),
        retentionDays: this.retentionDays
      };
    } catch (error) {
      console.error('❌ Error getting storage stats:', error);
      throw error;
    }
  }

  /**
   * Schedule automatic cleanup (runs daily)
   */
  scheduleCleanup() {
    // Run cleanup once per day at midnight
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    const msUntilMidnight = tomorrow.getTime() - now.getTime();

    setTimeout(() => {
      this.cleanupOldRecordings();
      // Schedule next cleanup (24 hours)
      setInterval(() => {
        this.cleanupOldRecordings();
      }, 24 * 60 * 60 * 1000);
    }, msUntilMidnight);

    console.log('⏰ Storage cleanup scheduled');
  }
}

module.exports = new StorageService();

