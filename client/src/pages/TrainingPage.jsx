import { useReveal } from "../useReveal.js";
import { courses } from "../courses.js";

export default function TrainingPage() {
  const ref = useReveal();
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
                <a href="/#contact" className="btn btn-ghost course-btn">
                  Enquire now →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
