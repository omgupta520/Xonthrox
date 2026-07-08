import { useReveal } from "../useReveal.js";

const points = [
  {
    h: "Research-led engineering",
    p: "Our work is grounded in the latest AI research and shipped with production discipline.",
  },
  {
    h: "Your data stays yours",
    p: "Private deployments, strict governance and security baked into every layer.",
  },
  {
    h: "Built to scale",
    p: "Systems that grow from pilot to millions of decisions a day without a rebuild.",
  },
];

export default function About() {
  const ref = useReveal();
  return (
    <section className="section" id="about" ref={ref}>
      <div className="container about-grid">
        <div className="reveal">
          <span className="eyebrow">Who we are</span>
          <h2 className="section-title">
            We exist to push intelligence{" "}
            <span className="gradient-text">beyond its limits</span>
          </h2>
          <p className="section-sub" style={{ maxWidth: "none" }}>
            Xonthrox is a team of AI engineers, data scientists and product thinkers on a
            single mission: to make advanced intelligence practical, trustworthy and
            transformative for the businesses we partner with.
          </p>
          <ul className="checklist">
            {points.map((pt) => (
              <li key={pt.h}>
                <span className="check">✓</span>
                <span>
                  <b>{pt.h}.</b> {pt.p}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-visual reveal">
          <div className="ring r1" />
          <div className="ring r2" />
          <img src="/logo.png" alt="Xonthrox mark" />
        </div>
      </div>
    </section>
  );
}
