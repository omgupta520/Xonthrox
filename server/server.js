import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

import connectDB from "./config/db.js";
import contactRoutes from "./routes/contact.js";
import newsletterRoutes from "./routes/newsletter.js";
import paymentRoutes from "./routes/payments.js";

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);
app.use(express.json());

// Basic rate limiting on the public write endpoints.
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  standardHeaders: true,
  legacyHeaders: false,
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "xonthrox-api" });
});

app.use("/api/contact", apiLimiter, contactRoutes);
app.use("/api/newsletter", apiLimiter, newsletterRoutes);
app.use("/api/payments", apiLimiter, paymentRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Xonthrox API running on http://localhost:${PORT}`);
});
