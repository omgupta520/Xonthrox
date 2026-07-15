import express from "express";
import mongoose from "mongoose";
import Contact from "../models/Contact.js";
import { sendNotificationEmail } from "../config/mailer.js";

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

    // Fire-and-forget — don't make the visitor wait on email delivery.
    sendNotificationEmail({
      subject: `New contact form message from ${name}`,
      replyTo: email,
      html: `
        <h2>New message from the Xonthrox contact form</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || "—"}</p>
        <p><strong>Subject:</strong> ${subject || "—"}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    });

    return res
      .status(201)
      .json({ success: true, message: "Thanks! We'll be in touch soon.", id: entry._id });
  } catch (err) {
    console.error("Contact error:", err.message);
    return res.status(500).json({ success: false, error: "Something went wrong." });
  }
});

export default router;
