const mongoose = require('mongoose');

async function connectDb() {
    const uri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
    const dbName = process.env.DB_NAME || 'billing_system';

    await mongoose.connect(uri, { dbName });
    console.log(`Connected to MongoDB: ${dbName}`);
}

module.exports = connectDb;
