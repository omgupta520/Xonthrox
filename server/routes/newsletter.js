import express from "express";
import mongoose from "mongoose";
import Subscriber from "../models/Subscriber.js";

const router = express.Router();

const isEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

// POST /api/newsletter — subscribe an email
router.post("/", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !isEmail(email)) {
      return res
        .status(400)
        .json({ success: false, error: "Please provide a valid email address." });
    }

    if (mongoose.connection.readyState !== 1) {
      console.log("📥 Subscribe (no DB):", email);
      return res
        .status(202)
        .json({ success: true, message: "Subscribed. (Database offline — not persisted.)" });
    }

    await Subscriber.updateOne(
      { email: email.toLowerCase() },
      { $setOnInsert: { email: email.toLowerCase() } },
      { upsert: true }
    );
    return res.status(201).json({ success: true, message: "You're subscribed!" });
  } catch (err) {
    console.error("Newsletter error:", err.message);
    return res.status(500).json({ success: false, error: "Something went wrong." });
  }
});

export default router;
