const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

const seedUsers = async () => {
  try {
    const User = require('../models/User');
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('No users found in database. Seeding default credentials...');
      
      const admin = new User({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'adminpassword',
        role: 'admin',
        department: 'Management',
        position: 'Administrator'
      });
      await admin.save();

      const employee = new User({
        name: 'John Doe',
        email: 'employee@example.com',
        password: 'employeepassword',
        role: 'employee',
        department: 'Engineering',
        position: 'Software Engineer'
      });
      await employee.save();

      console.log('Default credentials seeded successfully:');
      console.log(' - Admin: admin@example.com / adminpassword');
      console.log(' - Employee: employee@example.com / employeepassword');
    }
  } catch (error) {
    console.error('Error seeding database:', error.message);
  }
};

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 2000
    });
    console.log('MongoDB connected');
    await seedUsers();
  } catch (err) {
    console.log('Local MongoDB connection failed. Starting in-memory MongoDB Server...');
    try {
      mongoServer = await MongoMemoryServer.create();
      const mongoUri = mongoServer.getUri();
      await mongoose.connect(mongoUri);
      console.log(`In-memory MongoDB connected successfully`);
      await seedUsers();
    } catch (memErr) {
      console.error('Failed to start in-memory MongoDB:', memErr.message);
      process.exit(1);
    }
  }
};

module.exports = connectDB;