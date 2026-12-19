import { useId } from "react";

// Custom line icons for each skill, keyed by the skill's slug in
// ../data/skills.js. Drawn with the skill's own two-color gradient, or the
// brand's cyan → magenta gradient when no colors are given.
const paths = {
  // Neural network: three layers of connected nodes
  "ai-ml": (
    <>
      <path d="M4.5 7L12 4.5M4.5 7L12 12M4.5 7L12 19.5M4.5 17L12 4.5M4.5 17L12 12M4.5 17L12 19.5M12 4.5L19.5 12M12 12L19.5 12M12 19.5L19.5 12" opacity="0.5" />
      <circle cx="4.5" cy="7" r="2" fill="#10142e" />
      <circle cx="4.5" cy="17" r="2" fill="#10142e" />
      <circle cx="12" cy="4.5" r="2" fill="#10142e" />
      <circle cx="12" cy="12" r="2" fill="#10142e" />
      <circle cx="12" cy="19.5" r="2" fill="#10142e" />
      <circle cx="19.5" cy="12" r="2.4" fill="#10142e" />
    </>
  ),
  // Bar chart with a rising trend line
  "data-science": (
    <>
      <path d="M3 3v18h18" />
      <path d="M7 17v-3M11 17v-6M15 17v-4M19 17V8" opacity="0.6" />
      <path d="M6 11l4.5-4 4 3L20 4" />
      <circle cx="20" cy="4" r="1.4" fill="#10142e" />
    </>
  ),
  // Browser window with code brackets
  "software-development": (
    <>
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
      <path d="M2.5 8.5h19" />
      <circle cx="5.4" cy="6.25" r="0.35" />
      <circle cx="8.2" cy="6.25" r="0.35" />
      <path d="M9.5 11.5L7 14l2.5 2.5M14.5 11.5L17 14l-2.5 2.5M12.8 11l-1.6 6" />
    </>
  ),
  // Sparkles
  "generative-ai": (
    <>
      <path d="M10 3.5l1.6 4.4a2 2 0 0 0 1.2 1.2L17.2 10.7l-4.4 1.6a2 2 0 0 0-1.2 1.2L10 17.9l-1.6-4.4a2 2 0 0 0-1.2-1.2L2.8 10.7l4.4-1.6a2 2 0 0 0 1.2-1.2L10 3.5z" />
      <path d="M18 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2zM18.5 2.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6.6-1.4z" />
    </>
  ),
  // Robot head with antenna
  "agentic-ai": (
    <>
      <rect x="4" y="8" width="16" height="12" rx="3.5" />
      <path d="M12 8V5" />
      <circle cx="12" cy="3.6" r="1.4" />
      <circle cx="9" cy="13.5" r="1.3" />
      <circle cx="15" cy="13.5" r="1.3" />
      <path d="M9.5 17h5M2 13v2.5M22 13v2.5" />
    </>
  ),
  // Binary tree
  dsa: (
    <>
      <path d="M12 4L6 12M12 4l6 8M6 12l-3 8M6 12l3 8M18 12v8" opacity="0.6" />
      <circle cx="12" cy="4" r="2.2" fill="#10142e" />
      <circle cx="6" cy="12" r="2" fill="#10142e" />
      <circle cx="18" cy="12" r="2" fill="#10142e" />
      <circle cx="3" cy="20" r="1.7" fill="#10142e" />
      <circle cx="9" cy="20" r="1.7" fill="#10142e" />
      <circle cx="18" cy="20" r="1.7" fill="#10142e" />
    </>
  ),
  // Shield with a lock
  cybersecurity: (
    <>
      <path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6l8-3z" />
      <rect x="8.6" y="11" width="6.8" height="5.4" rx="1.2" />
      <path d="M10.2 11V9.6a1.8 1.8 0 0 1 3.6 0V11" />
    </>
  ),
  // Terminal prompt
  programming: (
    <>
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
      <path d="M7 10l3 2.5L7 15M12.5 15.5H17" />
    </>
  ),
  // Target with arrow
  "interview-preparation": (
    <>
      <circle cx="11" cy="13" r="8" />
      <circle cx="11" cy="13" r="4.5" opacity="0.75" />
      <circle cx="11" cy="13" r="1.3" />
      <path d="M11 13l8.5-8.5M16.5 4.5h3v3" />
    </>
  ),
};

const BRAND = ["#22d3ee", "#3b82f6", "#8b5cf6", "#d946ef"];

export default function SkillIcon({ slug, size = 30, colors = BRAND }) {
  const id = useId().replace(/:/g, "");
  const shape = paths[slug];
  if (!shape) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={`url(#g${id})`}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          {colors.map((c, i) => (
            <stop key={i} offset={`${(i / (colors.length - 1)) * 100}%`} stopColor={c} />
          ))}
        </linearGradient>
      </defs>
      {shape}
    </svg>
  );
}
