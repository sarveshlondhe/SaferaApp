import express from "express";
import Contact from "../models/Contact.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// GET all contacts for logged-in user
router.get("/", protect, async (req, res) => {
  const contacts = await Contact.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ contacts });
});

// POST create contact
router.post("/", protect, async (req, res) => {
  try {
    const { name, phone, relation, isEmergency } = req.body;
    const contact = await Contact.create({ user: req.user._id, name, phone, relation, isEmergency });
    res.status(201).json({ message: "Contact added!", contact });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update contact
router.put("/:id", protect, async (req, res) => {
  try {
    const contact = await Contact.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!contact) return res.status(404).json({ message: "Contact not found." });
    res.json({ message: "Contact updated!", contact });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE contact
router.delete("/:id", protect, async (req, res) => {
  try {
    await Contact.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: "Contact deleted." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
