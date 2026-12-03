import express from "express";
import crypto from "crypto";
import mongoose from "mongoose";
import Payment from "../models/Payment.js";
import { COURSE_PRICES } from "../config/courses.js";
import { sendNotificationEmail } from "../config/mailer.js";

const router = express.Router();

const isEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
const esc = (v = "") =>
  String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const dbReady = () => mongoose.connection.readyState === 1;

const keys = () => ({
  keyId: process.env.RAZORPAY_KEY_ID,
  keySecret: process.env.RAZORPAY_KEY_SECRET,
});

// POST /api/payments/order — create a Razorpay order for a course
router.post("/order", async (req, res) => {
  const { keyId, keySecret } = keys();
  if (!keyId || !keySecret) {
    return res
      .status(503)
      .json({ success: false, error: "Online payments are not set up yet. Please contact us." });
  }

  try {
    const { courseId, name, email, phone } = req.body;
    const course = Object.hasOwn(COURSE_PRICES, courseId) ? COURSE_PRICES[courseId] : null;

    if (!course) {
      return res.status(400).json({ success: false, error: "Unknown course." });
    }
    if (typeof name !== "string" || typeof email !== "string" || !name.trim() || !email) {
      return res.status(400).json({ success: false, error: "Name and email are required." });
    }
    if (!isEmail(email)) {
      return res
        .status(400)
        .json({ success: false, error: "Please provide a valid email address." });
    }

    const amount = Math.round(course.price * 100); // rupees → paise
    const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64"),
      },
      body: JSON.stringify({
        amount,
        currency: "INR",
        receipt: `xon_${Date.now()}`,
        notes: { courseId, courseTitle: course.title, name, email },
      }),
    });
    const order = await rzpRes.json();
    if (!rzpRes.ok) {
      console.error("Razorpay order error:", order?.error?.description || rzpRes.status);
      return res
        .status(502)
        .json({ success: false, error: "Could not start the payment. Please try again." });
    }

    if (dbReady()) {
      await Payment.create({
        courseId,
        courseTitle: course.title,
        amount,
        currency: "INR",
        name,
        email,
        phone,
        orderId: order.id,
      });
    } else {
      console.log("💳 Order created (no DB):", { orderId: order.id, courseId, email });
    }

    return res.json({
      success: true,
      keyId, // the key ID is public; the secret never leaves the server
      orderId: order.id,
      amount,
      currency: "INR",
      courseTitle: course.title,
    });
  } catch (err) {
    console.error("Payment order error:", err.message);
    return res.status(500).json({ success: false, error: "Something went wrong." });
  }
});

// POST /api/payments/verify — confirm the payment really came from Razorpay
router.post("/verify", async (req, res) => {
  const { keySecret } = keys();
  if (!keySecret) {
    return res.status(503).json({ success: false, error: "Payments are not set up." });
  }

  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, error: "Missing payment details." });
    }

    const expected = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const valid =
      expected.length === razorpay_signature.length &&
      crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(razorpay_signature));

    if (!valid) {
      if (dbReady()) {
        await Payment.updateOne({ orderId: razorpay_order_id }, { status: "failed" });
      }
      return res.status(400).json({ success: false, error: "Payment could not be verified." });
    }

    let entry = null;
    if (dbReady()) {
      entry = await Payment.findOneAndUpdate(
        { orderId: razorpay_order_id },
        { status: "paid", paymentId: razorpay_payment_id },
        { new: true }
      );
    } else {
      console.log("✅ Payment verified (no DB):", { razorpay_order_id, razorpay_payment_id });
    }

    if (entry) {
      sendNotificationEmail({
        subject: `New enrollment: ${entry.courseTitle} — ${entry.name}`,
        replyTo: entry.email,
        html: `
          <h2>New paid enrollment</h2>
          <p><strong>Course:</strong> ${esc(entry.courseTitle)}</p>
          <p><strong>Amount:</strong> ₹${(entry.amount / 100).toLocaleString("en-IN")}</p>
          <p><strong>Name:</strong> ${esc(entry.name)}</p>
          <p><strong>Email:</strong> ${esc(entry.email)}</p>
          <p><strong>Phone:</strong> ${esc(entry.phone || "—")}</p>
          <p><strong>Payment ID:</strong> ${esc(razorpay_payment_id)}</p>
        `,
      });
    }

    return res.json({
      success: true,
      message: "Payment successful! We'll email you the course details shortly.",
      paymentId: razorpay_payment_id,
    });
  } catch (err) {
    console.error("Payment verify error:", err.message);
    return res.status(500).json({ success: false, error: "Something went wrong." });
  }
});

export default router;
