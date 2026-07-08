import express from "express";
import mongoose from "mongoose";
import Contact from "../models/Contact.js";

const router = express.Router();

const isEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

// POST /api/contact — store a contact request
router.post("/", async (req, res) => {
  try {
    const { name, email, company, subject, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ success: false, error: "Name, email and message are required." });
    }
    if (!isEmail(email)) {
      return res
        .status(400)
        .json({ success: false, error: "Please provide a valid email address." });
    }

    if (mongoose.connection.readyState !== 1) {
      // DB not connected — accept gracefully so the demo still works.
      console.log("📥 Contact (no DB):", { name, email, subject });
      return res.status(202).json({
        success: true,
        message: "Message received. (Database offline — not persisted.)",
      });
    }

    const entry = await Contact.create({ name, email, company, subject, message });
    return res
      .status(201)
      .json({ success: true, message: "Thanks! We'll be in touch soon.", id: entry._id });
  } catch (err) {
    console.error("Contact error:", err.message);
    return res.status(500).json({ success: false, error: "Something went wrong." });
  }
});

export default router;
