import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export async function connectDb() {
  const uri = process.env.MONGO_URL || "mongodb://localhost:27017/lms";
  await mongoose.connect(uri);
  return mongoose.connection;
}

export { mongoose };
