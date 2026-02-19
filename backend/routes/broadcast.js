import express from "express";
import Broadcast from "../models/Broadcast.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// Admin: send broadcast
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { title, message, level, type } = req.body;
    if (!title || !message) return res.status(400).json({ message: "Title and message required." });
    const b = await Broadcast.create({ title, message, level, type, sentBy: req.user._id, sentByName: req.user.name });
    res.status(201).json({ message: "Broadcast sent!", broadcast: b });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// All users: get broadcasts
router.get("/", protect, async (req, res) => {
  try {
    const broadcasts = await Broadcast.find().sort({ createdAt: -1 }).limit(20);
    res.json({ broadcasts });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Admin: delete broadcast
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Broadcast.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted." });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

export default router;