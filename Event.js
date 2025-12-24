/**
 * Event Model
 * Stores metadata about detected theft events
 */

const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  timestamp: {
    type: Date,
    default: Date.now,
    required: true
  },
  cameraLocation: {
    type: String,
    required: true,
    default: 'Main Entrance'
  },
  videoPath: {
    type: String,
    required: true
  },
  videoUrl: {
    type: String,
    required: true
  },
  detectionType: {
    type: String,
    enum: ['theft', 'suspicious_motion', 'intruder'],
    default: 'suspicious_motion'
  },
  confidence: {
    type: Number,
    min: 0,
    max: 1,
    default: 0.5
  },
  alertSent: {
    type: Boolean,
    default: false
  },
  alertSentAt: {
    type: Date
  },
  description: {
    type: String,
    default: 'Possible theft activity detected'
  },
  fileSize: {
    type: Number, // in bytes
    default: 0
  }
}, {
  timestamps: true
});

// Index for efficient queries
eventSchema.index({ timestamp: -1 });
eventSchema.index({ cameraLocation: 1 });

module.exports = mongoose.model('Event', eventSchema);

