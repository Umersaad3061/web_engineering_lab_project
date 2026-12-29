import mongoose from "mongoose";

const DB_NAME = "imagify";

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not configured in server/.env");
  }

  mongoose.connection.on("connected", () => {
    console.log("MongoDB connected successfully");
  });

  mongoose.connection.on("error", (err) => {
    console.error("MongoDB connection error:", err.message);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected");
  });

  const normalizedUri = uri.replace(/\/+$/, "");
  await mongoose.connect(`${normalizedUri}/${DB_NAME}`);
};

export default connectDB;
