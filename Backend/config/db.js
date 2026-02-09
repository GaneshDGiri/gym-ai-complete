const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const dbURI = process.env.MONGO_URI || 'mongodb://localhost:27017/gymaiapp';
    await mongoose.connect(dbURI);
    console.log(`✅ MongoDB Connected to: ${dbURI}`);
  } catch (err) {
    console.error('❌ Database Connection Error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;