import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Mongo db connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("Connection error:", error);
  }
};

export default connectDB;