// ─────────────────────────────────────────────────────────────────────────
//  PRODUCTS — everything on the /products page comes from this list.
//
//  To add a product, copy one { ... } block, paste it into the list and
//  change the text. To remove one, delete its block.
//
//  The products below are EXAMPLES to show the layout. Replace them with
//  your real products (names, text, status) before going live.
//
//  Fields:
//    name      Product name
//    category  Used for the filter buttons (any text; new ones appear
//              automatically)
//    status    "Live", "Beta" or "Coming soon"
//    icon      One of: ebook, saas, generative-ai, agentic-ai, automation,
//              data-science, database, ai-ml, strategy, mlops,
//              software-development, programming, cybersecurity, dsa,
//              interview-preparation
//    colors    [light, deep] color for the icon and card
//    tagline   One short line under the name
//    desc      A sentence or two about the product
//    features  3–4 short bullet points
//    cta       Optional: the main button's text (default "Request a demo",
//              or "Join waitlist" for Coming soon)
//    link      Optional: where the main button goes — e.g. a payment page
//              (Razorpay, Instamojo, Gumroad) or the product's website.
//              Opens in a new tab. Leave out and the button goes to the
//              contact form instead.
// ─────────────────────────────────────────────────────────────────────────

export const products = [
  {
    name: "Hired in 7 Days",
    category: "Ebooks",
    status: "Live",
    icon: "ebook",
    colors: ["#fde68a", "#f59e0b"],
    tagline: "The Tech Job Hunt Playbook · by Om Gupta",
    desc: "12 insider strategies recruiters use that most job seekers never hear about — for freshers, interns and working professionals.",
    features: [
      "12 strategies: find jobs, insider moves, get hired",
      "7-day rapid job plan & urgent-hiring keywords",
      "ATS resume guide & copy-paste recruiter messages",
      "Bonus: 290+ company recruiter list",
      "Bonus: salary negotiation scripts",
    ],
    cta: "Buy the ebook",
    // Paste your payment page link here (Razorpay / Instamojo / Gumroad…)
    // and the button will take buyers straight to it:
    // link: "https://rzp.io/l/your-link",
  },
  {
    name: "Xonthrox Copilot",
    category: "AI SaaS",
    status: "Coming soon",
    icon: "generative-ai",
    colors: ["#d8b4fe", "#a855f7"],
    tagline: "Your company's AI assistant",
    desc: "Ask questions across your documents, wikis and tools and get instant, sourced answers — securely, inside your own workspace.",
    features: ["Chat with your documents", "Answers with sources", "Private & secure", "Team workspaces"],
  },
  {
    name: "Xonthrox Agents",
    category: "AI Agents",
    status: "Coming soon",
    icon: "agentic-ai",
    colors: ["#f9a8d4", "#ec4899"],
    tagline: "AI agents that get work done",
    desc: "Build AI agents that research, plan and complete multi-step business tasks using your tools and data.",
    features: ["No-code agent builder", "Connects to your apps", "Human approval steps", "Activity logs"],
  },
  {
    name: "Xonthrox Flow",
    category: "Automation",
    status: "Coming soon",
    icon: "automation",
    colors: ["#fdba74", "#f97316"],
    tagline: "Workflow automation with AI built in",
    desc: "Automate repetitive work across email, CRM, sheets and more — with AI steps that read, write and decide.",
    features: ["Drag-and-drop workflows", "AI steps in every flow", "Scheduled & triggered runs", "Pre-built templates"],
  },
  {
    name: "Xonthrox Insights",
    category: "Analytics",
    status: "Coming soon",
    icon: "data-science",
    colors: ["#2dd4bf", "#14b8a6"],
    tagline: "AI dashboards that explain your data",
    desc: "Connect your data and ask questions in plain English. Get charts, trends and forecasts without writing SQL.",
    features: ["Ask in plain English", "Auto-generated dashboards", "Forecasts & alerts", "Connects to your databases"],
  },
  {
    name: "Xonthrox Chat",
    category: "AI SaaS",
    status: "Coming soon",
    icon: "saas",
    colors: ["#22d3ee", "#0ea5e9"],
    tagline: "AI customer support for your website",
    desc: "A chatbot trained on your website and help docs that answers customers 24/7 and hands off to your team when needed.",
    features: ["Trained on your content", "24/7 instant answers", "Hand-off to humans", "Works on any website"],
  },
  {
    name: "Xonthrox Learn",
    category: "EdTech",
    status: "Coming soon",
    icon: "programming",
    colors: ["#fda4af", "#f43f5e"],
    tagline: "Learn in-demand tech skills",
    desc: "Guided learning paths in AI, data science, development and more — with projects, practice and interview prep.",
    features: ["Structured roadmaps", "Hands-on projects", "Practice & quizzes", "Interview preparation"],
  },
];
