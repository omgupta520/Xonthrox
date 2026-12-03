import { useEffect, useState } from "react";
import { formatINR, startPayment } from "../payments.js";

export default function EnrollModal({ course, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [status, setStatus] = useState(null); // { type: "ok" | "err", text }
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(null); // payment ID once verified

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && !loading && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [loading, onClose]);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const pay = async (e) => {
    e.preventDefault();
    setStatus(null);
    setLoading(true);
    try {
      const paymentId = await startPayment({ type: "course", courseId: course.id }, form);
      if (paymentId) setPaid(paymentId);
    } catch (err) {
      setStatus({ type: "err", text: err.message || "Something went wrong." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && !loading && onClose()}>
      <div className="modal card" role="dialog" aria-modal="true" aria-labelledby="enroll-title">
        <button className="modal-close" aria-label="Close" onClick={onClose} disabled={loading}>
          ✕
        </button>

        {paid ? (
          <div className="modal-success">
            <div className="course-icon">✅</div>
            <h3 id="enroll-title">You're enrolled!</h3>
            <p>
              Payment for <b>{course.title}</b> was successful. We'll email{" "}
              <b>{form.email}</b> with your course details shortly.
            </p>
            <p className="modal-note">Payment ID: {paid}</p>
            <button className="btn btn-primary" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={pay}>
            <div className="modal-head">
              <span className="course-icon">{course.icon}</span>
              <div>
                <h3 id="enroll-title">Enroll in {course.title}</h3>
                <p className="modal-price">
                  {formatINR(course.price)} <small>· {course.duration}</small>
                </p>
              </div>
            </div>

            <label className="field">
              <span>Full name</span>
              <input name="name" value={form.name} onChange={update} required maxLength={100} autoComplete="name" />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" name="email" value={form.email} onChange={update} required autoComplete="email" />
            </label>
            <label className="field">
              <span>Phone (optional)</span>
              <input type="tel" name="phone" value={form.phone} onChange={update} maxLength={20} autoComplete="tel" />
            </label>

            {status && <p className={`form-status ${status.type}`}>{status.text}</p>}

            <button type="submit" className="btn btn-primary modal-pay" disabled={loading}>
              {loading ? "Processing…" : `Pay ${formatINR(course.price)}`}
            </button>
            <p className="modal-note">
              🇮🇳 UPI · Cards · Netbanking · Wallets &nbsp;|&nbsp; 🌍 International cards
              <br />
              Secure payments by Razorpay
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
