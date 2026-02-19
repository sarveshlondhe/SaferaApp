import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/user.js";
import sosRoutes from "./routes/sos.js";
import contactRoutes from "./routes/contacts.js";
import broadcastRoutes from "./routes/broadcast.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173", credentials: true }));
app.use(express.json());

app.use("/api/auth",      authRoutes);
app.use("/api/user",      userRoutes);
app.use("/api/sos",       sosRoutes);
app.use("/api/contacts",  contactRoutes);
app.use("/api/broadcast", broadcastRoutes);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/safera", {
    serverSelectionTimeoutMS: 10000, socketTimeoutMS: 45000, family: 4,
  })
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => { console.error("❌ MongoDB connection error:", err.message); process.exit(1); });