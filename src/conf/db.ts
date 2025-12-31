import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL || 'mongodb://localhost:27017/campus-booking');
    console.log("MongoDB Connected");
  } catch (err) {
    console.log("DB connection error:", err);
    process.exit(1);
  }
};

export default connectDB;