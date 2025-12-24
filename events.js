/**
 * Events Routes
 * Handles API endpoints for theft detection events
 */

const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const SystemLog = require('../models/SystemLog');
const fs = require('fs-extra');
const path = require('path');

// Get all events with pagination
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const events = await Event.find()
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Event.countDocuments();

    res.json({
      events,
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

// Get single event by ID
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete event and associated video file
router.delete('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Delete video file
    const videoPath = path.join(__dirname, '..', event.videoPath);
    if (await fs.pathExists(videoPath)) {
      await fs.remove(videoPath);
    }

    // Delete event record
    await Event.findByIdAndDelete(req.params.id);

    // Log the deletion
    await SystemLog.create({
      level: 'info',
      category: 'system',
      message: `Event ${req.params.id} deleted along with video file`
    });

    res.json({ message: 'Event and video deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Download video file
router.get('/:id/download', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    const videoPath = path.join(__dirname, '..', event.videoPath);
    if (!(await fs.pathExists(videoPath))) {
      return res.status(404).json({ error: 'Video file not found' });
    }

    res.download(videoPath, `event_${event._id}.mp4`);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const totalEvents = await Event.countDocuments();
    const todayEvents = await Event.countDocuments({
      timestamp: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) }
    });
    const totalSize = await Event.aggregate([
      { $group: { _id: null, total: { $sum: '$fileSize' } } }
    ]);

    res.json({
      totalEvents,
      todayEvents,
      totalStorageSize: totalSize[0]?.total || 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

