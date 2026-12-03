import { useState } from "react";
import { useReveal } from "../useReveal.js";
import EnrollModal from "../components/EnrollModal.jsx";
import { formatINR } from "../payments.js";
import { courses, SHOW_PRICES } from "../courses.js";

export default function TrainingPage() {
  const ref = useReveal();
  const [enrolling, setEnrolling] = useState(null); // course being paid for
  return (
    <main>
      <section className="section page-hero" id="training" ref={ref}>
        <div className="container">
          <div className="center reveal">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a> <span>/</span> <span>Training</span>
            </nav>
            <span className="eyebrow">Xonthrox Training</span>
            <h1 className="section-title page-title">
              Learn the skills that power{" "}
              <span className="gradient-text">intelligent businesses</span>
            </h1>
            <p className="section-sub">
              Hands-on, project-based programmes taught by the engineers who build Xonthrox
              systems every day.
            </p>
          </div>

          <div className="grid grid-3 course-grid">
            {courses.map((c) => (
              <article key={c.id} id={c.id} className="card course-card reveal">
                <div className="course-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <ul className="course-topics">
                  {c.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="course-meta">
                  <span>⏱ {c.duration}</span>
                  <span>📈 {c.level}</span>
                </div>
                <div className="course-buy">
                  {SHOW_PRICES && <div className="course-price">{formatINR(c.price)}</div>}
                  <div className="course-actions">
                    {SHOW_PRICES ? (
                      <button type="button" className="btn btn-primary" onClick={() => setEnrolling(c)}>
                        Enroll &amp; Pay
                      </button>
                    ) : (
                      <a href="/#contact" className="btn btn-primary">
                        Enquire now
                      </a>
                    )}
                    {SHOW_PRICES ? (
                      <a href="/#contact" className="btn btn-ghost">
                        Enquire
                      </a>
                    ) : (
                      <a href={`/pay?for=${encodeURIComponent(c.title)}`} className="btn btn-ghost">
                        Pay fees
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {enrolling && <EnrollModal course={enrolling} onClose={() => setEnrolling(null)} />}
    </main>
  );
}
