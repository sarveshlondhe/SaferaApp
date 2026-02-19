import mongoose from "mongoose";

const broadcastSchema = new mongoose.Schema(
  {
    title:    { type: String, required: true },
    message:  { type: String, required: true },
    level:    { type: String, enum: ["INFO", "WARNING", "CRITICAL"], default: "WARNING" },
    type:     { type: String, enum: ["Fire", "Flood", "Earthquake", "Cyclone", "Security", "General"], default: "General" },
    sentBy:   { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    sentByName: String,
  },
  { timestamps: true }
);

export default mongoose.model("Broadcast", broadcastSchema);