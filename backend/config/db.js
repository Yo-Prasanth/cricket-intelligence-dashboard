const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cricket_intelligence';
    console.log(`Connecting to MongoDB at: ${uri}...`);
    
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2000 // 2 seconds timeout for fast fallback
    });
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    isConnected = true;
    return true;
  } catch (error) {
    console.log(`⚠️ MongoDB Connection Failed: ${error.message}`);
    console.log('🔄 Fallback: Backend will operate using the in-memory Mock Datastore.');
    isConnected = false;
    return false;
  }
};

const isDbConnected = () => isConnected;

// Helper to check and force mock mode if needed
const setDbStatus = (status) => {
  isConnected = status;
};

module.exports = { connectDB, isDbConnected, setDbStatus };
