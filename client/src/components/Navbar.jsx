import { useEffect, useState } from "react";

// "/#..." links work from any page: on the home page they just scroll,
// on other pages (like /skills) they go back home to that section.
const links = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Solutions" },
  { href: "/products", label: "Products", page: "products" },
  { href: "/skills", label: "Skills", page: "skills" },
  { href: "/#why", label: "Why Xonthrox" },
  { href: "/#stats", label: "Impact" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar({ page = "home" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="/#top" className="brand">
          <img src="/logo.png" alt="Xonthrox logo" />
          <span>XONTHROX</span>
        </a>

        <div className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={l.page === page ? "active" : undefined}
              aria-current={l.page === page ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="nav-cta">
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
