const partners = ["NEURALCORE", "QUANTA", "HELIOS AI", "DATABRIDGE", "VERTEX LABS", "OMNISYS"];

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-grid" />
      <div className="container">
        <img src="/logo.png" alt="Xonthrox" className="hero-logo" />
        <span className="eyebrow">Beyond Intelligence</span>
        <h1>
          Intelligence that thinks
          <br />
          <span className="gradient-text">beyond the possible</span>
        </h1>
        <p className="lead">
          Xonthrox builds enterprise-grade AI systems, machine learning models and
          intelligent automation that turn raw data into decisive advantage.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary">
            Start a project →
          </a>
          <a href="#services" className="btn btn-ghost">
            Explore solutions
          </a>
        </div>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {[...partners, ...partners].map((p, i) => (
            <span key={i}>{p}</span>
          ))}
        </div>
      </div>
    </header>
  );
}
