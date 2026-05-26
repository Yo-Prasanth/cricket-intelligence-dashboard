require('dotenv').config();
const { connectDB, isDbConnected } = require('../config/db');
const Player = require('../models/Player');
const Match = require('../models/Match');
const { playersData, matchesData } = require('./mockSource');
const mongoose = require('mongoose');

const seedData = async () => {
  console.log('🌱 Starting database seeding script...');
  
  // Try connecting
  const connected = await connectDB();
  if (!connected) {
    console.error('❌ Database connection failed. Seeding aborted.');
    process.exit(1);
  }

  try {
    // Delete existing
    console.log('🧹 Clearing existing database collections...');
    await Player.deleteMany({});
    await Match.deleteMany({});
    console.log('🧹 Collections cleared.');

    // Seed Players
    console.log(`👤 Seeding ${playersData.length} Players...`);
    // Remove _id from schema to let Mongo generate them, or keep them for absolute consistency in mock routing
    await Player.insertMany(playersData);
    console.log('👤 Players seeded successfully.');

    // Seed Matches
    console.log(`🏏 Seeding ${matchesData.length} Matches...`);
    await Match.insertMany(matchesData);
    console.log('🏏 Matches seeded successfully.');

    console.log('🎉 Database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error(`❌ Seeding Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
