import { useState } from "react";
import { MAX_AMOUNT, MIN_AMOUNT, formatINR, startPayment } from "../payments.js";
import { courses } from "../courses.js";

// What people can say the payment is for.
const PURPOSES = [
  ...courses.map((c) => `Training: ${c.title}`),
  "AI Strategy & Consulting",
  "Machine Learning Models",
  "Intelligent Automation",
  "Generative AI & LLMs",
  "Data Engineering",
  "MLOps & Governance",
  "Project milestone / Invoice",
  "Other",
];

const empty = { name: "", email: "", phone: "", amount: "", purpose: "", other: "", note: "" };

// "/pay?for=AI%20%26%20Machine%20Learning" pre-selects that course.
function initialForm() {
  const wanted = new URLSearchParams(window.location.search).get("for");
  const match = wanted && PURPOSES.find((p) => p === `Training: ${wanted}`);
  return { ...empty, purpose: match || "" };
}

export default function PayPage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(null); // { id, amount, purpose }

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const amount = Number(form.amount);
  const amountValid = Number.isInteger(amount) && amount >= MIN_AMOUNT && amount <= MAX_AMOUNT;
  const purpose = form.purpose === "Other" ? form.other.trim() : form.purpose;

  const pay = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!amountValid) {
      setStatus({
        type: "err",
        text: `Enter a whole amount between ${formatINR(MIN_AMOUNT)} and ${formatINR(MAX_AMOUNT)}.`,
      });
      return;
    }
    if (!purpose) {
      setStatus({ type: "err", text: "Please tell us what this payment is for." });
      return;
    }
    setLoading(true);
    try {
      const paymentId = await startPayment(
        { type: "custom", amount, purpose, note: form.note },
        { name: form.name, email: form.email, phone: form.phone }
      );
      if (paymentId) setPaid({ id: paymentId, amount, purpose });
    } catch (err) {
      setStatus({ type: "err", text: err.message || "Something went wrong." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <section className="section page-hero" id="pay">
        <div className="container">
          <div className="center">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a> <span>/</span> <span>Pay</span>
            </nav>
            <span className="eyebrow">Secure payment</span>
            <h1 className="section-title page-title">
              Pay for <span className="gradient-text">any service</span>
            </h1>
            <p className="section-sub">
              Enter the amount agreed with our team and tell us what it's for — course
              fees, consulting or project work. Pay by UPI, card, netbanking or wallet;
              international cards welcome.
            </p>
          </div>

          <div className="pay-card card">
            {paid ? (
              <div className="modal-success">
                <div className="course-icon">✅</div>
                <h3>Payment successful</h3>
                <p>
                  We received <b>{formatINR(paid.amount)}</b> for <b>{paid.purpose}</b>. A
                  confirmation will be sent to <b>{form.email}</b>, and our team will be in
                  touch shortly.
                </p>
                <p className="modal-note">Payment ID: {paid.id}</p>
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    setPaid(null);
                    setForm(empty);
                  }}
                >
                  Make another payment
                </button>
              </div>
            ) : (
              <form onSubmit={pay} className="pay-form">
                <label className="field">
                  <span>Amount (₹)</span>
                  <div className="amount-input">
                    <span>₹</span>
                    <input
                      type="number"
                      name="amount"
                      inputMode="numeric"
                      min={MIN_AMOUNT}
                      max={MAX_AMOUNT}
                      step="1"
                      placeholder="Enter amount"
                      value={form.amount}
                      onChange={update}
                      required
                    />
                  </div>
                </label>
                <label className="field">
                  <span>Payment for</span>
                  <select name="purpose" value={form.purpose} onChange={update} required>
                    <option value="" disabled>
                      Select a service
                    </option>
                    {PURPOSES.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </label>
                {form.purpose === "Other" && (
                  <label className="field">
                    <span>Describe the service</span>
                    <input name="other" value={form.other} onChange={update} maxLength={150} required />
                  </label>
                )}

                <div className="form-row">
                  <label className="field">
                    <span>Full name</span>
                    <input name="name" value={form.name} onChange={update} required maxLength={100} autoComplete="name" />
                  </label>
                  <label className="field">
                    <span>Email</span>
                    <input type="email" name="email" value={form.email} onChange={update} required autoComplete="email" />
                  </label>
                </div>
                <label className="field">
                  <span>Phone (optional)</span>
                  <input type="tel" name="phone" value={form.phone} onChange={update} maxLength={20} autoComplete="tel" />
                </label>
                <label className="field">
                  <span>Note / invoice number (optional)</span>
                  <textarea name="note" rows={3} value={form.note} onChange={update} maxLength={500} />
                </label>

                {status && <p className={`form-status ${status.type}`}>{status.text}</p>}

                <button type="submit" className="btn btn-primary modal-pay" disabled={loading}>
                  {loading
                    ? "Processing…"
                    : amountValid
                    ? `Pay ${formatINR(amount)}`
                    : "Pay securely"}
                </button>
                <p className="modal-note">
                  🇮🇳 UPI · Cards · Netbanking · Wallets &nbsp;|&nbsp; 🌍 International cards
                  <br />
                  Secure payments by Razorpay · Amounts in INR
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
