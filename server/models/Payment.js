import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["course", "custom"], default: "course" },
    courseId: { type: String }, // set for course payments
    courseTitle: { type: String, required: true }, // course name, or "Payment: <purpose>"
    purpose: { type: String, trim: true, maxlength: 150 }, // custom payments
    note: { type: String, trim: true, maxlength: 500 }, // custom payments
    amount: { type: Number, required: true }, // in paise (₹1 = 100 paise)
    currency: { type: String, default: "INR" },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true, maxlength: 20 },
    orderId: { type: String, required: true, unique: true },
    paymentId: { type: String },
    status: { type: String, enum: ["created", "paid", "failed"], default: "created" },
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
