/**
 * Database Initialization Script
 * Creates initial admin user and default emergency contacts
 */

const mongoose = require('mongoose');
const User = require('../models/User');
const Contact = require('../models/Contact');
require('dotenv').config();

async function initializeDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/security-system', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Connected to MongoDB');

    // Check if admin user exists
    const adminExists = await User.findOne({ username: 'admin' });
    if (!adminExists) {
      const admin = new User({
        username: 'admin',
        email: 'admin@security.local',
        password: 'admin123', // Change this in production!
        role: 'admin'
      });
      await admin.save();
      console.log('✅ Created default admin user (username: admin, password: admin123)');
      console.log('⚠️  Please change the default password after first login!');
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    // Create default emergency contacts if they don't exist
    const defaultContacts = [
      { name: 'Police', type: 'police', phoneNumber: '100', description: 'Emergency Police Service' },
      { name: 'Fire Brigade', type: 'fire', phoneNumber: '101', description: 'Fire Emergency Service' },
      { name: 'Ambulance', type: 'ambulance', phoneNumber: '102', description: 'Medical Emergency Service' }
    ];

    for (const contactData of defaultContacts) {
      const existing = await Contact.findOne({ 
        type: contactData.type,
        phoneNumber: contactData.phoneNumber 
      });
      
      if (!existing) {
        const contact = new Contact(contactData);
        await contact.save();
        console.log(`✅ Created default ${contactData.type} contact: ${contactData.name}`);
      }
    }

    console.log('✅ Database initialization complete!');

  } catch (error) {
    console.error('❌ Error initializing database:', error);
  } finally {
    // Close MongoDB connection
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed');
    process.exit(0);
  }
}

initializeDatabase();

