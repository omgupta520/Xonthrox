import { useState } from "react";
import { useReveal } from "../useReveal.js";

const empty = { name: "", email: "", company: "", subject: "", message: "" };

export default function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState(null); // { type, text }
  const [loading, setLoading] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: "ok", text: data.message || "Message sent!" });
        setForm(empty);
      } else {
        setStatus({ type: "err", text: data.error || "Something went wrong." });
      }
    } catch {
      setStatus({ type: "err", text: "Could not reach the server. Is the API running?" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="container">
        <div className="cta-band reveal" style={{ marginBottom: 70 }}>
          <h2>
            Ready to go <span className="gradient-text">beyond intelligence?</span>
          </h2>
          <p>
            Tell us about your challenge. We'll show you what intelligent systems can do for
            it — usually within 48 hours.
          </p>
          <a href="#contact-form" className="btn btn-primary">
            Talk to our team
          </a>
        </div>

        <div className="contact-grid" id="contact-form">
          <div className="contact-info reveal">
            <h3>Let's build something intelligent</h3>
            <p>
              Whether you're exploring your first AI use case or scaling a platform, our team
              is ready to help.
            </p>
            <div className="contact-item">
              <div className="ci">✉️</div>
              <div>
                <small>Email</small>
                <span>hello@xonthrox.com</span>
              </div>
            </div>
            <div className="contact-item">
              <div className="ci">📞</div>
              <div>
                <small>Phone</small>
                <span>+91 8874087494</span>
              </div>
            </div>
            <div className="contact-item">
              <div className="ci">📍</div>
              <div>
                <small>Headquarters</small>
                <span>Remote First • Serving Clients Worldwide • India Based </span>
              </div>
            </div>
          </div>

          <form className="form reveal" onSubmit={submit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Full name *</label>
                <input id="name" name="name" value={form.name} onChange={update} required />
              </div>
              <div className="field">
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={update}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" value={form.company} onChange={update} />
              </div>
              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" value={form.subject} onChange={update} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">How can we help? *</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={form.message}
                onChange={update}
                required
              />
            </div>

            {status && (
              <div className={`form-status ${status.type}`}>{status.text}</div>
            )}

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Sending…" : "Send message →"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
