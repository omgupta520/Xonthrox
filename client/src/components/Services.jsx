import { useReveal } from "../useReveal.js";
import SkillIcon from "./SkillIcon.jsx";

// Featured offering, shown as a wide card above the grid.
const featured = {
  icon: "saas",
  colors: ["#22d3ee", "#d946ef"],
  title: "SaaS AI Solutions",
  desc: "We design, build and launch AI-powered SaaS products — or add AI to the software you already have. From idea to a secure, scalable platform your customers pay for.",
  points: [
    "AI-powered SaaS platforms",
    "AI copilots inside your app",
    "Multi-tenant architecture",
    "Subscriptions & billing",
    "Usage analytics dashboards",
    "Secure cloud hosting",
  ],
};

const services = [
  {
    icon: "strategy",
    colors: ["#fde047", "#f59e0b"],
    title: "AI Strategy & Consulting",
    desc: "We map your business to an AI roadmap — identifying high-impact use cases, data readiness and a path to production.",
  },
  {
    icon: "ai-ml",
    colors: ["#22d3ee", "#0ea5e9"],
    title: "Machine Learning Models",
    desc: "Custom models for prediction, classification and recommendation, trained on your data and tuned for real-world accuracy.",
  },
  {
    icon: "automation",
    colors: ["#fdba74", "#f97316"],
    title: "Intelligent Automation",
    desc: "Agentic workflows and RPA that handle repetitive operations end-to-end, freeing your teams for higher-value work.",
  },
  {
    icon: "generative-ai",
    colors: ["#d8b4fe", "#a855f7"],
    title: "Generative AI & LLMs",
    desc: "Private copilots, RAG assistants and content engines built on the latest large language models — secure by design.",
  },
  {
    icon: "database",
    colors: ["#2dd4bf", "#14b8a6"],
    title: "Data Engineering",
    desc: "Reliable pipelines, warehouses and feature stores that keep your models fed with clean, governed, real-time data.",
  },
  {
    icon: "mlops",
    colors: ["#86efac", "#22c55e"],
    title: "MLOps & Governance",
    desc: "Deploy, monitor and scale models with full observability, versioning and compliance built into every release.",
  },
];

const colorVars = (colors) => ({ "--c1": colors[0], "--c2": colors[1] });

export default function Services() {
  const ref = useReveal();
  return (
    <section className="section" id="services" ref={ref}>
      <div className="container">
        <div className="center reveal">
          <span className="eyebrow">What we do</span>
          <h2 className="section-title">
            AI solutions engineered to <span className="gradient-text">perform</span>
          </h2>
          <p className="section-sub">
            From first experiment to production scale, we deliver the full stack of
            intelligent systems your organisation needs.
          </p>
        </div>

        <article
          className="card skill-card featured-card reveal"
          style={{ ...colorVars(featured.colors), marginTop: 56 }}
        >
          <div className="featured-main">
            <div className="skill-icon skill-icon-lg">
              <SkillIcon slug={featured.icon} colors={featured.colors} size={38} />
            </div>
            <span className="new-badge">New</span>
            <h3>{featured.title}</h3>
            <p>{featured.desc}</p>
            <a href="#contact" className="btn btn-primary">
              Build your AI SaaS →
            </a>
          </div>
          <ul className="featured-points">
            {featured.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </article>

        <div className="grid grid-3 reveal" style={{ marginTop: 24 }}>
          {services.map((s) => (
            <article className="card skill-card" key={s.title} style={colorVars(s.colors)}>
              <div className="skill-icon">
                <SkillIcon slug={s.icon} colors={s.colors} size={30} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <a href="#contact" className="arrow">
                Learn more →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
