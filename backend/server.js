import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import promptRoutes from "./routes/prompts.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// test route
app.get("/test", (req, res) => res.json({ message: "Backend is running" }));

// routes
app.use("/auth", authRoutes);
app.use("/prompts", promptRoutes);

// connect mongo
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error("MONGO_URI not set in .env");
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
