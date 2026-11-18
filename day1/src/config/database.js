import mongoose from "mongoose";
import dns from "node:dns";
import config from "./config.js";

// Use Google's DNS for MongoDB SRV resolution
dns.setServers(["8.8.8.8", "8.8.4.4"]);

async function connectDB() {
  try {
    await mongoose.connect(config.mongoURI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    process.exit(1);
  }
}

export default connectDB;