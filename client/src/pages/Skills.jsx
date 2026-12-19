import { useEffect } from "react";
import { useReveal } from "../useReveal.js";
import SkillIcon from "../components/SkillIcon.jsx";

// The skill list and each syllabus live in ../data/skills.js
import { skillGroups } from "../data/skills.js";

export default function Skills() {
  const ref = useReveal();

  useEffect(() => {
    document.title = "Skills — Xonthrox";
  }, []);

  return (
    <section className="section skills-page" ref={ref}>
      <div className="container">
        <div className="center reveal">
          <span className="eyebrow">Our Skills</span>
          <h1 className="section-title">
            The expertise behind <span className="gradient-text">every build</span>
          </h1>
          <p className="section-sub">
            Pick a skill to see its full syllabus — a module-by-module roadmap built
            around what the industry is hiring for today.
          </p>
        </div>

        <div className="grid grid-3 reveal" style={{ marginTop: 56 }}>
          {skillGroups.map((g) => (
            <a
              className="card skill-card"
              href={`/skills/${g.slug}`}
              key={g.slug}
              style={{ "--c1": g.colors[0], "--c2": g.colors[1] }}
            >
              <div className="skill-icon">
                <SkillIcon slug={g.slug} colors={g.colors} size={30} />
              </div>
              <h3>{g.title}</h3>
              <p>{g.desc}</p>
              <ul className="skill-tags">
                {g.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="arrow">View syllabus &amp; roadmap →</div>
            </a>
          ))}
        </div>

        <div className="cta-band reveal" style={{ marginTop: 80 }}>
          <h2>
            Have a project that needs <span className="gradient-text">these skills?</span>
          </h2>
          <p>Tell us what you're building and we'll show you how we can help.</p>
          <a href="/#contact" className="btn btn-primary">
            Talk to our team
          </a>
        </div>
      </div>
    </section>
  );
}
