/**
 * System Log Model
 * Records all system events and detection history
 */

const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  timestamp: {
    type: Date,
    default: Date.now,
    required: true
  },
  level: {
    type: String,
    enum: ['info', 'warning', 'error', 'alert'],
    default: 'info'
  },
  category: {
    type: String,
    enum: ['detection', 'alert', 'recording', 'system', 'auth'],
    default: 'system'
  },
  message: {
    type: String,
    required: true
  },
  details: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Index for efficient queries
logSchema.index({ timestamp: -1 });
logSchema.index({ level: 1, category: 1 });

module.exports = mongoose.model('SystemLog', logSchema);

