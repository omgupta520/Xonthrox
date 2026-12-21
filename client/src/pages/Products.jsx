import { useEffect, useMemo, useState } from "react";
import { useReveal } from "../useReveal.js";
import SkillIcon from "../components/SkillIcon.jsx";
// The product list lives in ../data/products.js
import { products } from "../data/products.js";

const statusClass = (status) => "status-" + status.toLowerCase().replace(/\s+/g, "-");

export default function Products() {
  const ref = useReveal();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.title = "Products — Xonthrox";
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.category))],
    []
  );

  const shown = products.filter((p) => {
    if (category !== "All" && p.category !== category) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [p.name, p.category, p.tagline, p.desc, ...p.features]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });

  return (
    <section className="section skills-page" ref={ref}>
      <div className="container">
        <div className="center reveal">
          <span className="eyebrow">Our Products</span>
          <h1 className="section-title">
            Products built for the <span className="gradient-text">AI era</span>
          </h1>
          <p className="section-sub">
            Ready-to-use AI software from Xonthrox — designed to save time, cut costs and
            put intelligence into every part of your business.
          </p>
        </div>

        <div className="product-toolbar reveal">
          <div className="filter-chips" role="tablist" aria-label="Product categories">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={category === c}
                className={`filter-chip ${category === c ? "active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <input
            type="search"
            className="product-search"
            placeholder="Search products…"
            aria-label="Search products"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {shown.length === 0 ? (
          <p className="center product-empty">No products match your search.</p>
        ) : (
          <div className="grid grid-3" style={{ marginTop: 32 }}>
            {shown.map((p) => (
              <article
                className="card skill-card product-card"
                key={p.name}
                style={{ "--c1": p.colors[0], "--c2": p.colors[1] }}
              >
                <div className="product-head">
                  <div className="skill-icon">
                    <SkillIcon slug={p.icon} colors={p.colors} size={30} />
                  </div>
                  <span className={`status-badge ${statusClass(p.status)}`}>{p.status}</span>
                </div>
                <span className="product-category">{p.category}</span>
                <h3>{p.name}</h3>
                <p className="product-tagline">{p.tagline}</p>
                <p>{p.desc}</p>
                <ul className="topic-list product-features">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div className="product-actions">
                  {p.link ? (
                    <a href={p.link} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                      {p.cta || "Visit"} →
                    </a>
                  ) : (
                    <a href="/#contact" className="btn btn-primary">
                      {p.cta || (p.status === "Coming soon" ? "Join waitlist" : "Request a demo")}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="cta-band reveal" style={{ marginTop: 80 }}>
          <h2>
            Need something <span className="gradient-text">custom?</span>
          </h2>
          <p>We also build AI products to order — tell us what you have in mind.</p>
          <a href="/#contact" className="btn btn-primary">
            Talk to our team
          </a>
        </div>
      </div>
    </section>
  );
}
