const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is missing. Add it to backend/.env");
  }

  const connection = await mongoose.connect(mongoUri, {
    maxPoolSize: Number(process.env.DB_MAX_POOL_SIZE || 30),
    minPoolSize: Number(process.env.DB_MIN_POOL_SIZE || 5),
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    maxIdleTimeMS: 30000,
    autoIndex: process.env.NODE_ENV !== "production"
  });

  console.log(`MongoDB connected on ${connection.connection.host}`);
};

module.exports = connectDB;

