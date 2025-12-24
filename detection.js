/**
 * Detection Routes
 * Handles detection system status and configuration
 */

const express = require('express');
const router = express.Router();
const SystemLog = require('../models/SystemLog');
const detectionService = require('../services/detectionService');

// Get detection system status
router.get('/status', async (req, res) => {
  try {
    const status = detectionService.getStatus();
    
    // Get recent logs
    const recentLogs = await SystemLog.find({
      category: 'detection'
    })
    .sort({ timestamp: -1 })
    .limit(10);

    res.json({
      ...status,
      recentLogs
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get system logs
router.get('/logs', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;
    const level = req.query.level;
    const category = req.query.category;

    const query = {};
    if (level) query.level = level;
    if (category) query.category = category;

    const logs = await SystemLog.find(query)
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit)
      .populate('userId', 'username');

    const total = await SystemLog.countDocuments(query);

    res.json({
      logs,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
