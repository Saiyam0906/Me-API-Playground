const { MongoClient } = require('mongodb');


const MONGO_URL = process.env.MONGODB_URI || 'mongodb://localhost:27017/My-API';

let db;

async function connectToDatabase() {
  try {
    const client = await MongoClient.connect(MONGO_URL);
    console.log(' Connected to MongoDB');
    db = client.db('My-API');
    return db;
  } catch (error) {
    console.error(' MongoDB connection error:', error);
    process.exit(1);
  }
}


function getDatabase() {
  if (!db) {
    throw new Error('Database not connected. Call connectToDatabase() first.');
  }
  return db;
}

module.exports = {
  connectToDatabase,
  getDatabase
};