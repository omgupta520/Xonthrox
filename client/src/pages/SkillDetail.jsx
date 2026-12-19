import { useEffect } from "react";
import { useReveal } from "../useReveal.js";
import SkillIcon from "../components/SkillIcon.jsx";
import { findSkill } from "../data/skills.js";

export default function SkillDetail({ slug }) {
  const ref = useReveal();
  const skill = findSkill(slug);

  useEffect(() => {
    document.title = skill ? `${skill.title} Syllabus & Roadmap — Xonthrox` : "Skill not found — Xonthrox";
  }, [skill]);

  if (!skill) {
    return (
      <section className="section skills-page">
        <div className="container center">
          <h1 className="section-title">Skill not found</h1>
          <p className="section-sub">We couldn't find that skill.</p>
          <a href="/skills" className="btn btn-primary" style={{ marginTop: 24 }}>
            ← Back to all skills
          </a>
        </div>
      </section>
    );
  }

  return (
    <section
      className="section skills-page skill-themed"
      ref={ref}
      style={{ "--c1": skill.colors[0], "--c2": skill.colors[1] }}
    >
      <div className="container">
        <a href="/skills" className="back-link">
          ← All skills
        </a>

        <header className="skill-hero reveal">
          <div className="skill-icon skill-icon-lg">
            <SkillIcon slug={skill.slug} colors={skill.colors} size={36} />
          </div>
          <span className="eyebrow">Syllabus &amp; Roadmap</span>
          <h1 className="section-title">
            <span className="gradient-text">{skill.title}</span>
          </h1>
          <p className="section-sub">{skill.intro}</p>
          <ul className="skill-meta">
            <li>📈 {skill.level}</li>
            <li>📚 {skill.modules.length} modules</li>
            <li>🛠️ Hands-on projects</li>
          </ul>
        </header>

        <ol className="roadmap">
          {skill.modules.map((m, i) => (
            <li className="roadmap-item reveal" key={m.title}>
              <div className="roadmap-dot">{i + 1}</div>
              <div className="card roadmap-card">
                <span className={`stage stage-${m.stage.split(" ")[0].toLowerCase()}`}>
                  {m.stage}
                </span>
                <h3>
                  Module {i + 1}: {m.title}
                </h3>
                <ul className="topic-list">
                  {m.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="grid grid-2 reveal" style={{ marginTop: 56 }}>
          <div className="card">
            <h3>🚀 Projects you'll build</h3>
            <ul className="topic-list">
              {skill.projects.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3>💼 Career paths</h3>
            <ul className="skill-tags">
              {skill.careers.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="cta-band reveal" style={{ marginTop: 80 }}>
          <h2>
            Ready to start <span className="gradient-text">{skill.title}?</span>
          </h2>
          <p>Talk to our team about batches, mentorship and the right path for you.</p>
          <a href="/#contact" className="btn btn-primary">
            Talk to our team
          </a>
        </div>
      </div>
    </section>
  );
}
