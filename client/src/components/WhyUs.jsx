import { useReveal } from "../useReveal.js";

const features = [
  {
    icon: "🎯",
    h: "Outcome-obsessed",
    p: "We measure success in business outcomes — revenue, cost, speed — not model metrics alone.",
  },
  {
    icon: "🔬",
    h: "Frontier expertise",
    p: "Deep specialists in LLMs, computer vision, forecasting and reinforcement learning.",
  },
  {
    icon: "🔒",
    h: "Secure & compliant",
    p: "SOC 2-aligned practices, private hosting and full audit trails on every model.",
  },
  {
    icon: "🚀",
    h: "Ship in weeks",
    p: "A pragmatic delivery model that gets a working pilot live fast, then scales it.",
  },
  {
    icon: "🤝",
    h: "True partnership",
    p: "Embedded teams that transfer knowledge so your people own what we build together.",
  },
  {
    icon: "♾️",
    h: "Always evolving",
    p: "Continuous retraining and monitoring keep your systems sharp as the world shifts.",
  },
];

export default function WhyUs() {
  const ref = useReveal();
  return (
    <section className="section" id="why" ref={ref}>
      <div className="container">
        <div className="center reveal">
          <span className="eyebrow">Why Xonthrox</span>
          <h2 className="section-title">
            A partner built for the <span className="gradient-text">AI era</span>
          </h2>
          <p className="section-sub">
            Everything we do is engineered around one promise: intelligence that earns its
            place in your business.
          </p>
        </div>

        <div className="feature-row reveal" style={{ marginTop: 56 }}>
          {features.map((f) => (
            <div className="feature" key={f.h}>
              <div className="f-icon">{f.icon}</div>
              <div>
                <h4>{f.h}</h4>
                <p>{f.p}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
