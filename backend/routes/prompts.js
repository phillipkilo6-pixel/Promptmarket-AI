import express from "express";
import Prompt from "../models/Prompt.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// public: list all prompts (paginated can be added later)
router.get("/", async (req, res) => {
  try {
    const prompts = await Prompt.find().sort({ createdAt: -1 }).limit(200);
    res.json(prompts);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// protected: create prompt
router.post("/", verifyToken, async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ error: "Title required" });
    const newPrompt = await Prompt.create({ title, description, user: req.user.id });
    res.json(newPrompt);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// protected: delete prompt (owner only)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const p = await Prompt.findById(req.params.id);
    if (!p) return res.status(404).json({ error: "Not found" });
    if (p.user?.toString() !== req.user.id) return res.status(403).json({ error: "Forbidden" });
    await p.deleteOne();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
