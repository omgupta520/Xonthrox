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

// Custom-payment limits in INR — keep in sync with client/src/payments.js.
const MIN_AMOUNT = 100;
const MAX_AMOUNT = 500000;

// POST /api/payments/order — create a Razorpay order
//   { type: "course", courseId, name, email, phone }            fixed course price
//   { type: "custom", amount, purpose, note, name, email, phone } amount chosen by the buyer
router.post("/order", async (req, res) => {
  const { keyId, keySecret } = keys();
  if (!keyId || !keySecret) {
    return res
      .status(503)
      .json({ success: false, error: "Online payments are not set up yet. Please contact us." });
  }

  try {
    const { type = "course", courseId, name, email, phone } = req.body;

    if (typeof name !== "string" || typeof email !== "string" || !name.trim() || !email) {
      return res.status(400).json({ success: false, error: "Name and email are required." });
    }
    if (!isEmail(email)) {
      return res
        .status(400)
        .json({ success: false, error: "Please provide a valid email address." });
    }

    // Work out what is being paid for and how much (in rupees).
    let rupees, title, purpose, note;
    if (type === "custom") {
      rupees = Number(req.body.amount);
      purpose = typeof req.body.purpose === "string" ? req.body.purpose.trim().slice(0, 150) : "";
      note = typeof req.body.note === "string" ? req.body.note.trim().slice(0, 500) : "";
      if (!Number.isInteger(rupees) || rupees < MIN_AMOUNT || rupees > MAX_AMOUNT) {
        return res.status(400).json({
          success: false,
          error: `Enter a whole amount between ₹${MIN_AMOUNT.toLocaleString("en-IN")} and ₹${MAX_AMOUNT.toLocaleString("en-IN")}.`,
        });
      }
      if (!purpose) {
        return res
          .status(400)
          .json({ success: false, error: "Please tell us what this payment is for." });
      }
      title = `Payment: ${purpose}`;
    } else {
      const course = Object.hasOwn(COURSE_PRICES, courseId) ? COURSE_PRICES[courseId] : null;
      if (!course) {
        return res.status(400).json({ success: false, error: "Unknown course." });
      }
      rupees = course.price; // price comes from the server, never the browser
      title = course.title;
    }

    const amount = Math.round(rupees * 100); // rupees → paise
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
        notes: { type, courseId: courseId || "", title, name, email },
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
        type: type === "custom" ? "custom" : "course",
        courseId: type === "custom" ? undefined : courseId,
        courseTitle: title,
        purpose,
        note,
        amount,
        currency: "INR",
        name,
        email,
        phone,
        orderId: order.id,
      });
    } else {
      console.log("💳 Order created (no DB):", { orderId: order.id, title, amount, email });
    }

    return res.json({
      success: true,
      keyId, // the key ID is public; the secret never leaves the server
      orderId: order.id,
      amount,
      currency: "INR",
      description: title,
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
        subject: `${entry.type === "custom" ? "New payment" : "New enrollment"}: ${entry.courseTitle} — ${entry.name}`,
        replyTo: entry.email,
        html: `
          <h2>${entry.type === "custom" ? "New custom payment" : "New paid enrollment"}</h2>
          <p><strong>Course:</strong> ${esc(entry.courseTitle)}</p>
          <p><strong>Amount:</strong> ₹${(entry.amount / 100).toLocaleString("en-IN")}</p>
          <p><strong>Name:</strong> ${esc(entry.name)}</p>
          <p><strong>Email:</strong> ${esc(entry.email)}</p>
          <p><strong>Phone:</strong> ${esc(entry.phone || "—")}</p>
          ${entry.note ? `<p><strong>Note:</strong> ${esc(entry.note)}</p>` : ""}
          <p><strong>Payment ID:</strong> ${esc(razorpay_payment_id)}</p>
        `,
      });
    }

    return res.json({
      success: true,
      message: "Payment successful! We'll be in touch shortly.",
      paymentId: razorpay_payment_id,
    });
  } catch (err) {
    console.error("Payment verify error:", err.message);
    return res.status(500).json({ success: false, error: "Something went wrong." });
  }
});

export default router;
