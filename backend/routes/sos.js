import express from "express";
import SOS from "../models/SOS.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// ── POST /api/sos ─────────────────────────────────────────────────────────────
router.post("/", protect, async (req, res) => {
  try {
    const { location, message } = req.body;
    const sos = await SOS.create({
      user: req.user._id,
      userName: req.user.name,
      userEmail: req.user.email,
      location,
      message: message || "SOS - Emergency Help Needed!",
    });
    res.status(201).json({ message: "SOS alert sent!", sos });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/sos/my ───────────────────────────────────────────────────────────
router.get("/my", protect, async (req, res) => {
  try {
    const alerts = await SOS.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ alerts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── ADMIN: GET all SOS ────────────────────────────────────────────────────────
router.get("/all", protect, adminOnly, async (req, res) => {
  try {
    const alerts = await SOS.find().sort({ createdAt: -1 });
    res.json({ alerts, count: alerts.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── ADMIN: Update SOS status ──────────────────────────────────────────────────
router.put("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const sos = await SOS.findByIdAndUpdate(
      req.params.id,
      {
        status,
        ...(status === "resolved" ? { resolvedAt: new Date(), resolvedBy: req.user._id } : {}),
      },
      { new: true }
    );
    res.json({ message: "SOS status updated.", sos });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
