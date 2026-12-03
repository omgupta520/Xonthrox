import { useEffect, useRef, useState } from "react";
import { courses } from "../courses.js";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Solutions" },
  { href: "/training", label: "Training", dropdown: courses },
  { href: "/#why", label: "Why Xonthrox" },
  { href: "/#stats", label: "Impact" },
  { href: "/#contact", label: "Contact" },
  { href: "/pay", label: "Pay Online", mobileOnly: true },
];

export default function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the dropdown on an outside click or the Escape key.
  useEffect(() => {
    if (!dropOpen) return;
    const onClick = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setDropOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropOpen]);

  const closeAll = () => {
    setOpen(false);
    setDropOpen(false);
  };

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="/" className="brand">
          <img src="/logo.png" alt="Xonthrox logo" />
          <span>XONTHROX</span>
        </a>

        <div className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) =>
            l.dropdown ? (
              <div
                key={l.href}
                ref={dropRef}
                className={`nav-drop ${dropOpen ? "open" : ""} ${active === "training" ? "active" : ""}`}
                // Hover opens it on desktop; in the mobile menu it opens on tap only.
                onMouseEnter={() => !open && setDropOpen(true)}
                onMouseLeave={() => !open && setDropOpen(false)}
              >
                <button
                  type="button"
                  className="nav-drop-toggle"
                  aria-haspopup="true"
                  aria-expanded={dropOpen}
                  onClick={() => setDropOpen((v) => !v)}
                >
                  {l.label} <span className="caret">▾</span>
                </button>
                <div className="nav-drop-menu" role="menu">
                  {l.dropdown.map((c) => (
                    <a key={c.id} href={`/training#${c.id}`} role="menuitem" onClick={closeAll}>
                      <span className="nav-drop-icon">{c.icon}</span>
                      <span>
                        <strong>{c.title}</strong>
                        <small>{c.short}</small>
                      </span>
                    </a>
                  ))}
                  <a href={l.href} className="nav-drop-all" role="menuitem" onClick={closeAll}>
                    View all courses →
                  </a>
                </div>
              </div>
            ) : (
              <a key={l.href} href={l.href} onClick={closeAll} className={l.mobileOnly ? "mobile-only" : ""}>
                {l.label}
              </a>
            )
          )}
        </div>

        <div className="nav-cta">
          <a href="/pay" className={`btn btn-ghost nav-pay ${active === "pay" ? "active" : ""}`}>
            Pay
          </a>
          <a href="/#contact" className="btn btn-primary">
            Get Started
          </a>
          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </nav>
  );
}
