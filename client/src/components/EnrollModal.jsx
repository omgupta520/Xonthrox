import { useEffect, useState } from "react";

const CHECKOUT_SRC = "https://checkout.razorpay.com/v1/checkout.js";

// Load Razorpay's checkout script once, only when someone starts paying.
function loadCheckout() {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = CHECKOUT_SRC;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export const formatINR = (n) => "₹" + n.toLocaleString("en-IN");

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
      const ok = await loadCheckout();
      if (!ok) throw new Error("Could not load the payment window. Check your connection.");

      // 1. Ask our server to create the order (it decides the price).
      const res = await fetch("/api/payments/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: course.id, ...form }),
      });
      const order = await res.json().catch(() => ({}));
      if (!res.ok || !order.orderId) {
        throw new Error(order.error || "Online payments are not available right now. Please contact us.");
      }

      // 2. Open Razorpay checkout (UPI, cards incl. international, netbanking, wallets).
      const rzp = new window.Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: "Xonthrox",
        description: order.courseTitle,
        image: window.location.origin + "/logo.png",
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: "#8b5cf6" },
        handler: async (resp) => {
          // 3. Ask our server to verify the payment signature.
          try {
            const v = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(resp),
            });
            const data = await v.json().catch(() => ({}));
            if (!v.ok) throw new Error(data.error);
            setPaid(data.paymentId);
          } catch (err) {
            setStatus({
              type: "err",
              text:
                (err.message || "We couldn't confirm your payment.") +
                ` If money was deducted, contact us with payment ID ${resp.razorpay_payment_id}.`,
            });
          } finally {
            setLoading(false);
          }
        },
        modal: { ondismiss: () => setLoading(false) },
      });
      rzp.on("payment.failed", (resp) => {
        setStatus({ type: "err", text: resp.error?.description || "Payment failed. Please try again." });
        setLoading(false);
      });
      rzp.open();
    } catch (err) {
      setStatus({ type: "err", text: err.message || "Something went wrong." });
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
