/**
 * Contacts Routes
 * Handles API endpoints for emergency contacts
 */

const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const SystemLog = require('../models/SystemLog');

// Get all contacts
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find({ isActive: true }).sort({ type: 1, name: 1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get contacts by type
router.get('/type/:type', async (req, res) => {
  try {
    const contacts = await Contact.find({ 
      type: req.params.type,
      isActive: true 
    }).sort({ name: 1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new contact (admin only)
router.post('/', async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();

    await SystemLog.create({
      level: 'info',
      category: 'system',
      message: `New emergency contact created: ${contact.name}`
    });

    res.status(201).json(contact);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update contact
router.put('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    await SystemLog.create({
      level: 'info',
      category: 'system',
      message: `Emergency contact updated: ${contact.name}`
    });

    res.json(contact);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete contact (soft delete)
router.delete('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    await SystemLog.create({
      level: 'info',
      category: 'system',
      message: `Emergency contact deleted: ${contact.name}`
    });

    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

