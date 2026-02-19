import express from "express";
import User from "../models/User.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// ── GET /api/user/profile ─────────────────────────────────────────────────────
router.get("/profile", protect, async (req, res) => {
  res.json({ user: req.user });
});

// ── PUT /api/user/profile ─────────────────────────────────────────────────────
router.put("/profile", protect, async (req, res) => {
  try {
    const { name, phone, department } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, department },
      { new: true, runValidators: true }
    );
    res.json({ message: "Profile updated!", user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PUT /api/user/change-password ────────────────────────────────────────────
router.put("/change-password", protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select("+password");
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) return res.status(400).json({ message: "Current password is incorrect." });

    user.password = newPassword;
    await user.save();
    res.json({ message: "Password changed successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── ADMIN: GET all users ──────────────────────────────────────────────────────
router.get("/all", protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ users, count: users.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── ADMIN: DELETE user ────────────────────────────────────────────────────────
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── ADMIN: Update user role ───────────────────────────────────────────────────
router.put("/:id/role", protect, adminOnly, async (req, res) => {
  try {
    const { role } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
    res.json({ message: "Role updated.", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
