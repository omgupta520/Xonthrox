import { useEffect, useRef, useState } from "react";

const stats = [
  { target: 120, suffix: "+", label: "AI models in production" },
  { target: 40, suffix: "M+", label: "Decisions automated daily" },
  { target: 98, suffix: "%", label: "Client retention rate" },
  { target: 15, suffix: "x", label: "Average ROI delivered" },
];

function Counter({ target, suffix }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1500;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="num gradient-text">
      {val}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="section stats" id="stats">
      <div className="container grid grid-4">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <Counter target={s.target} suffix={s.suffix} />
            <div className="label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
