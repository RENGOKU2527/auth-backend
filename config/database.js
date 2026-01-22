const mongoose = require('mongoose');

async function connectToDatabase() {
    // Prefer env-provided URL; fall back to local Mongo instance.
    const rawUrl = process.env.MONGODB_URL || process.env.MONGO_URI || '';
    const dbUrl = rawUrl.trim() || 'mongodb+srv://harshnadar:WUXMDtMVUGvLfOJs@cluster0.xou9c84.mongodb.net/harshDatabase';

    // Fail fast if the URL is clearly malformed to avoid MongoParseError.
    if (!dbUrl.startsWith('mongodb://') && !dbUrl.startsWith('mongodb+srv://')) {
        throw new Error(
            'Invalid Mongo URL. Use mongodb://host:port/db or mongodb+srv://... in MONGODB_URL'
        );
    }

    try {
        await mongoose.connect(dbUrl);
        const dbName = mongoose.connection.db.databaseName;
        console.log(`✅ Connected to MongoDB`);
        console.log(`📦 Database: ${dbName}`);
        console.log(`🔗 Connection URL: ${dbUrl.replace(/\/\/.*@/, '//***@')}`); // Hide credentials
    } catch (error) {
        console.error('MongoDB connection error:', error.message);
        throw error;
    }
}

module.exports = connectToDatabase;
