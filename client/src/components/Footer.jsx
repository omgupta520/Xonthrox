import { useState } from "react";

const cols = [
  {
    h: "Solutions",
    links: ["AI Strategy", "Machine Learning", "Automation", "Generative AI", "Data Engineering"],
  },
  {
    h: "Company",
    links: ["About", "Careers", "Insights", "Press", "Contact"],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState(null);

  const subscribe = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setMsg({ ok: res.ok, text: res.ok ? data.message : data.error });
      if (res.ok) setEmail("");
    } catch {
      setMsg({ ok: false, text: "Could not subscribe right now." });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" className="brand">
              <img src="/logo.svg" alt="Xonthrox" style={{ width: 36, height: 36 }} />
              <span>XONTHROX</span>
            </a>
            <p>
              Beyond Intelligence. Enterprise AI systems, machine learning and intelligent
              automation built for what's next.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.h}>
              <h5>{c.h}</h5>
              <ul>
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h5>Stay ahead</h5>
            <p style={{ color: "var(--muted)", fontSize: "0.95rem", marginBottom: 8 }}>
              AI insights, no noise. Once a month.
            </p>
            <form className="newsletter-form" onSubmit={subscribe}>
              <input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">
                Join
              </button>
            </form>
            {msg && (
              <p
                className="footer-note"
                style={{ color: msg.ok ? "var(--cyan)" : "#fca5a5" }}
              >
                {msg.text}
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Xonthrox. All rights reserved.</span>
          <div className="socials">
            <a href="#" aria-label="X">𝕏</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="GitHub">⌥</a>
            <a href="#" aria-label="Email">✉</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
