import express from "express";
import Prompt from "../models/Prompt.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all prompts (public)
router.get("/", async (req, res) => {
  const prompts = await Prompt.find().sort({ createdAt: -1 });
  res.json(prompts);
});

// Create a prompt (protected)
router.post("/", protect, async (req, res) => {
  const { title, description } = req.body;
  try {
    const prompt = await Prompt.create({
      title,
      description,
      user: req.user.id,
    });
    res.json(prompt);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
