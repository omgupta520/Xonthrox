import { useReveal } from "../useReveal.js";

const services = [
  {
    icon: "🧠",
    title: "AI Strategy & Consulting",
    desc: "We map your business to an AI roadmap — identifying high-impact use cases, data readiness and a path to production.",
  },
  {
    icon: "🤖",
    title: "Machine Learning Models",
    desc: "Custom models for prediction, classification and recommendation, trained on your data and tuned for real-world accuracy.",
  },
  {
    icon: "⚡",
    title: "Intelligent Automation",
    desc: "Agentic workflows and RPA that handle repetitive operations end-to-end, freeing your teams for higher-value work.",
  },
  {
    icon: "💬",
    title: "Generative AI & LLMs",
    desc: "Private copilots, RAG assistants and content engines built on the latest large language models — secure by design.",
  },
  {
    icon: "📊",
    title: "Data Engineering",
    desc: "Reliable pipelines, warehouses and feature stores that keep your models fed with clean, governed, real-time data.",
  },
  {
    icon: "🛡️",
    title: "MLOps & Governance",
    desc: "Deploy, monitor and scale models with full observability, versioning and compliance built into every release.",
  },
];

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

        <div className="grid grid-3 reveal" style={{ marginTop: 56 }}>
          {services.map((s) => (
            <article className="card" key={s.title}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="arrow">Learn more →</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
