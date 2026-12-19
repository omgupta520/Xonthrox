// All Skills page content lives here: the cards on /skills and the
// syllabus / roadmap on each /skills/<slug> page. Edit freely.
//
// Each module has a `stage` (Foundation, Core, Advanced, Projects & Career)
// so the roadmap reads as a path from beginner to job-ready.
// Each skill's icon is drawn in ../components/SkillIcon.jsx, keyed by slug,
// and `colors` (light, deep) tints its icon, card and roadmap.

export const skillGroups = [
  {
    slug: "ai-ml",
    colors: ["#22d3ee", "#0ea5e9"],
    title: "AI / ML",
    desc: "Build models that learn from data to predict, classify and recommend.",
    skills: ["Python", "Machine Learning", "Deep Learning", "PyTorch", "TensorFlow", "scikit-learn", "Computer Vision", "NLP"],
    intro:
      "Go from Python basics to training, evaluating and deploying real machine learning and deep learning models — the core skill set behind today's AI roles.",
    level: "Beginner → Advanced",
    modules: [
      {
        stage: "Foundation",
        title: "Python for Data & AI",
        topics: ["Python fundamentals, functions, OOP", "NumPy and Pandas for data handling", "Data visualization with Matplotlib & Seaborn", "Jupyter, VS Code and Git workflow"],
      },
      {
        stage: "Foundation",
        title: "Math for Machine Learning",
        topics: ["Linear algebra: vectors, matrices", "Probability and statistics", "Calculus for gradients and optimization", "Exploratory data analysis (EDA)"],
      },
      {
        stage: "Core",
        title: "Machine Learning with scikit-learn",
        topics: ["Regression and classification", "Decision trees, random forests, XGBoost", "Clustering and dimensionality reduction", "Feature engineering, cross-validation, metrics"],
      },
      {
        stage: "Core",
        title: "Deep Learning with PyTorch",
        topics: ["Neural networks and backpropagation", "Training loops, optimizers, regularization", "CNNs for images", "Transfer learning with pre-trained models"],
      },
      {
        stage: "Advanced",
        title: "NLP & Transformers",
        topics: ["Text preprocessing and embeddings", "Attention and the Transformer architecture", "Hugging Face models and fine-tuning", "Sentiment analysis, NER, summarization"],
      },
      {
        stage: "Advanced",
        title: "Computer Vision",
        topics: ["Image classification and augmentation", "Object detection (YOLO)", "Image segmentation", "OpenCV for real-world pipelines"],
      },
      {
        stage: "Advanced",
        title: "MLOps & Deployment",
        topics: ["Serving models with FastAPI", "Docker and cloud deployment", "Experiment tracking (MLflow)", "Monitoring models in production"],
      },
      {
        stage: "Projects & Career",
        title: "Capstone & Portfolio",
        topics: ["End-to-end ML project on real data", "Deployed demo app", "GitHub portfolio and Kaggle profile", "ML interview questions"],
      },
    ],
    projects: ["House price predictor", "Customer churn model", "Image classifier web app", "Sentiment analysis API"],
    careers: ["ML Engineer", "Data Scientist", "AI Engineer", "Computer Vision Engineer"],
  },
  {
    slug: "data-science",
    colors: ["#2dd4bf", "#14b8a6"],
    title: "Data Science",
    desc: "Turn raw data into insights, dashboards and data-driven decisions.",
    skills: ["Python", "SQL", "Pandas", "Statistics", "Power BI", "Tableau", "A/B Testing", "Spark"],
    intro:
      "Learn the full data science workflow companies hire for — collecting and cleaning data, analysing it with statistics, visualizing insights and building predictive models that drive business decisions.",
    level: "Beginner → Advanced",
    modules: [
      {
        stage: "Foundation",
        title: "Python & SQL for Data",
        topics: ["Python, NumPy and Pandas", "SQL: joins, group by, window functions", "Working with CSV, Excel, APIs and databases", "Jupyter notebooks and Git"],
      },
      {
        stage: "Foundation",
        title: "Statistics & Probability",
        topics: ["Descriptive statistics and distributions", "Probability for data science", "Hypothesis testing and confidence intervals", "Correlation vs causation"],
      },
      {
        stage: "Core",
        title: "Data Wrangling & EDA",
        topics: ["Cleaning messy, missing and duplicate data", "Feature engineering", "Exploratory data analysis", "Finding patterns and outliers"],
      },
      {
        stage: "Core",
        title: "Data Visualization & Storytelling",
        topics: ["Matplotlib, Seaborn and Plotly", "Power BI dashboards", "Tableau", "Presenting insights to business teams"],
      },
      {
        stage: "Core",
        title: "Machine Learning for Data Science",
        topics: ["Regression and classification", "Clustering and customer segmentation", "Time-series forecasting", "Model evaluation and explainability"],
      },
      {
        stage: "Advanced",
        title: "Experimentation & Business Analytics",
        topics: ["A/B testing", "Product and marketing metrics", "Cohort and funnel analysis", "Data-driven decision making"],
      },
      {
        stage: "Advanced",
        title: "Big Data, Cloud & AI for Analytics",
        topics: ["Apache Spark and PySpark", "Cloud data warehouses: BigQuery, Snowflake, Databricks", "Using LLMs and AI assistants for analysis", "Automated reporting pipelines"],
      },
      {
        stage: "Projects & Career",
        title: "Capstone & Portfolio",
        topics: ["End-to-end analysis on a real dataset", "Interactive business dashboard", "Kaggle and GitHub portfolio", "Data science interview prep"],
      },
    ],
    projects: ["Sales analytics dashboard", "Customer segmentation", "Demand forecasting model", "A/B test analysis report"],
    careers: ["Data Scientist", "Data Analyst", "Business Analyst", "Analytics Engineer"],
  },
  {
    slug: "software-development",
    colors: ["#a5b4fc", "#6366f1"],
    title: "Software Development",
    desc: "Design and ship reliable, scalable applications from idea to production.",
    skills: ["React", "Node.js", "Express", "MongoDB", "REST APIs", "Git & GitHub", "System Design"],
    intro:
      "Become a full-stack developer: build modern web apps with React and Node.js, work with databases and APIs, and ship them to the cloud like a professional team.",
    level: "Beginner → Advanced",
    modules: [
      {
        stage: "Foundation",
        title: "Web Fundamentals",
        topics: ["HTML5 and semantic markup", "CSS3, Flexbox, Grid, responsive design", "Modern JavaScript (ES6+)", "Git, GitHub and the command line"],
      },
      {
        stage: "Core",
        title: "Frontend with React",
        topics: ["Components, props, state and hooks", "Routing and forms", "Fetching data from APIs", "Tailwind CSS and component libraries"],
      },
      {
        stage: "Core",
        title: "Backend with Node.js & Express",
        topics: ["REST API design", "Authentication with JWT and sessions", "Validation and error handling", "File uploads and email"],
      },
      {
        stage: "Core",
        title: "Databases",
        topics: ["MongoDB and Mongoose", "SQL with PostgreSQL", "Data modeling and indexing", "ORMs (Prisma)"],
      },
      {
        stage: "Advanced",
        title: "TypeScript & Next.js",
        topics: ["TypeScript for safer code", "Next.js app router and server components", "Server-side rendering and SEO", "Building AI features into web apps"],
      },
      {
        stage: "Advanced",
        title: "Testing, DevOps & Cloud",
        topics: ["Unit and end-to-end testing", "Docker basics", "CI/CD with GitHub Actions", "Deploying to Vercel, Render and AWS"],
      },
      {
        stage: "Advanced",
        title: "System Design Basics",
        topics: ["Scalability, caching, load balancing", "Microservices vs monolith", "Message queues", "Designing real-world systems"],
      },
      {
        stage: "Projects & Career",
        title: "Capstone & Portfolio",
        topics: ["Full-stack MERN / Next.js project", "Team workflow with pull requests", "Portfolio website", "Developer interview prep"],
      },
    ],
    projects: ["E-commerce store", "Real-time chat app", "Job portal with auth", "AI-powered SaaS dashboard"],
    careers: ["Full-Stack Developer", "Frontend Developer", "Backend Developer", "Software Engineer"],
  },
  {
    slug: "generative-ai",
    colors: ["#d8b4fe", "#a855f7"],
    title: "Generative AI",
    desc: "Create with large language models — chatbots, copilots and content engines.",
    skills: ["LLMs", "Prompt Engineering", "RAG", "Fine-tuning", "LangChain", "Vector Databases"],
    intro:
      "Learn to build real products on top of large language models — from prompt engineering to RAG chatbots, fine-tuning and safe deployment.",
    level: "Intermediate → Advanced",
    modules: [
      {
        stage: "Foundation",
        title: "How LLMs Work",
        topics: ["Tokens, embeddings and Transformers", "Leading models: GPT, Claude, Gemini, Llama", "Open vs closed models", "Costs, context windows and limits"],
      },
      {
        stage: "Foundation",
        title: "Prompt Engineering",
        topics: ["Zero-shot, few-shot and chain-of-thought", "System prompts and roles", "Structured output (JSON)", "Prompt testing and iteration"],
      },
      {
        stage: "Core",
        title: "Building with LLM APIs",
        topics: ["Calling model APIs with Python and JavaScript", "Streaming responses", "Function / tool calling", "Building chat UIs"],
      },
      {
        stage: "Core",
        title: "RAG — Retrieval-Augmented Generation",
        topics: ["Embeddings and vector databases (Pinecone, Chroma, pgvector)", "Chunking and document loaders", "LangChain and LlamaIndex", "Chat with your PDFs and websites"],
      },
      {
        stage: "Advanced",
        title: "Fine-tuning & Open-Source Models",
        topics: ["When to fine-tune vs RAG", "LoRA / QLoRA fine-tuning", "Running models locally (Ollama)", "Hugging Face ecosystem"],
      },
      {
        stage: "Advanced",
        title: "Multimodal Generative AI",
        topics: ["Image generation (diffusion models)", "Vision models: understanding images", "Speech-to-text and text-to-speech", "Video and audio generation tools"],
      },
      {
        stage: "Advanced",
        title: "Evaluation, Safety & LLMOps",
        topics: ["Evaluating LLM outputs", "Guardrails and hallucination control", "Prompt injection and data privacy", "Monitoring, caching and cost control"],
      },
      {
        stage: "Projects & Career",
        title: "Capstone & Portfolio",
        topics: ["Deploy a production-grade GenAI app", "Document Q&A / support chatbot", "Portfolio and demo video", "GenAI interview questions"],
      },
    ],
    projects: ["Chat-with-PDF assistant", "AI content generator", "Customer support chatbot", "Resume analyzer"],
    careers: ["Generative AI Engineer", "LLM Engineer", "AI Product Developer", "Prompt Engineer"],
  },
  {
    slug: "agentic-ai",
    colors: ["#f9a8d4", "#ec4899"],
    title: "Agentic AI",
    desc: "AI agents that plan, use tools and complete multi-step tasks on their own.",
    skills: ["AI Agents", "Tool Calling", "Multi-Agent Systems", "MCP", "Workflow Automation", "n8n"],
    intro:
      "The fastest-growing area in AI: build agents that reason, call tools, work together and automate real business workflows end to end.",
    level: "Intermediate → Advanced",
    modules: [
      {
        stage: "Foundation",
        title: "From LLMs to Agents",
        topics: ["What makes an AI agent", "The reason → act → observe loop (ReAct)", "Planning and task decomposition", "When to use agents vs simple workflows"],
      },
      {
        stage: "Core",
        title: "Tool Calling & Function Calling",
        topics: ["Defining tools with JSON schemas", "Connecting agents to APIs and databases", "Web search and browsing tools", "Error handling and retries"],
      },
      {
        stage: "Core",
        title: "Agent Frameworks",
        topics: ["LangGraph", "CrewAI", "OpenAI Agents SDK and Claude Agent SDK", "AutoGen and comparing frameworks"],
      },
      {
        stage: "Core",
        title: "Model Context Protocol (MCP)",
        topics: ["What MCP is and why it matters", "Using existing MCP servers", "Building your own MCP server", "Connecting agents to company tools"],
      },
      {
        stage: "Advanced",
        title: "Memory, State & Multi-Agent Systems",
        topics: ["Short-term and long-term memory", "Agent state and checkpoints", "Multi-agent collaboration patterns", "Human-in-the-loop approvals"],
      },
      {
        stage: "Advanced",
        title: "No-Code & Low-Code Automation",
        topics: ["n8n workflows with AI nodes", "Make and Zapier automations", "Webhooks and scheduled jobs", "Email, CRM and Slack automation"],
      },
      {
        stage: "Advanced",
        title: "Evaluating & Deploying Agents",
        topics: ["Testing and evaluating agent behavior", "Safety, permissions and guardrails", "Observability and tracing", "Deploying agents to the cloud"],
      },
      {
        stage: "Projects & Career",
        title: "Capstone & Portfolio",
        topics: ["Build a multi-agent business assistant", "Automate a real workflow end to end", "Portfolio and case study", "Agentic AI interview prep"],
      },
    ],
    projects: ["AI research agent", "Sales lead automation with n8n", "Custom MCP server", "Multi-agent content team"],
    careers: ["AI Agent Developer", "AI Automation Engineer", "Agentic AI Engineer", "AI Solutions Architect"],
  },
  {
    slug: "dsa",
    colors: ["#fde047", "#f59e0b"],
    title: "DSA",
    desc: "Data structures and algorithms — the foundation of strong problem solving.",
    skills: ["Arrays & Strings", "Linked Lists", "Trees & Graphs", "Dynamic Programming", "Sorting & Searching", "Complexity Analysis"],
    intro:
      "Master the problem-solving skills top tech companies test for, with a pattern-based approach and hundreds of practice problems.",
    level: "Beginner → Advanced",
    modules: [
      {
        stage: "Foundation",
        title: "Basics & Complexity",
        topics: ["Choosing a language (C++, Java or Python)", "Time and space complexity, Big-O", "Math for DSA: primes, GCD, modulo", "Recursion fundamentals"],
      },
      {
        stage: "Core",
        title: "Arrays, Strings & Hashing",
        topics: ["Two pointers and sliding window", "Prefix sums", "Hash maps and sets", "String manipulation patterns"],
      },
      {
        stage: "Core",
        title: "Sorting, Searching & Recursion",
        topics: ["Merge sort, quick sort", "Binary search and its variations", "Backtracking", "Divide and conquer"],
      },
      {
        stage: "Core",
        title: "Linked Lists, Stacks & Queues",
        topics: ["Singly and doubly linked lists", "Stack and queue problems", "Monotonic stack", "Deque and LRU cache"],
      },
      {
        stage: "Advanced",
        title: "Trees & Heaps",
        topics: ["Binary trees and traversals", "Binary search trees", "Heaps and priority queues", "Tries"],
      },
      {
        stage: "Advanced",
        title: "Graphs",
        topics: ["BFS and DFS", "Shortest paths: Dijkstra, Bellman-Ford", "Topological sort", "Union-Find and minimum spanning trees"],
      },
      {
        stage: "Advanced",
        title: "Dynamic Programming & Greedy",
        topics: ["Memoization and tabulation", "1D, 2D and knapsack DP", "DP on strings, trees and grids", "Greedy algorithms"],
      },
      {
        stage: "Projects & Career",
        title: "Practice & Contests",
        topics: ["Pattern-wise LeetCode practice", "Company-tagged question sets", "Weekly timed contests", "Mock coding rounds"],
      },
    ],
    projects: ["300+ curated practice problems", "Topic-wise problem sheets", "Mock coding interviews", "Contest practice"],
    careers: ["Software Engineer (SDE)", "Backend Engineer", "Competitive Programmer", "Product-company roles"],
  },
  {
    slug: "cybersecurity",
    colors: ["#86efac", "#22c55e"],
    title: "Cybersecurity",
    desc: "Protect systems, networks and data from modern threats.",
    skills: ["Network Security", "Web Security", "Ethical Hacking", "Cryptography", "OWASP Top 10", "Secure Coding"],
    intro:
      "Learn how attackers think so you can defend systems — networking, ethical hacking in safe lab environments, web security, cloud security and incident response.",
    level: "Beginner → Advanced",
    modules: [
      {
        stage: "Foundation",
        title: "Networking & Operating Systems",
        topics: ["TCP/IP, DNS, HTTP and ports", "Linux command line and permissions", "Windows basics for security", "Setting up a safe home lab"],
      },
      {
        stage: "Foundation",
        title: "Security Fundamentals",
        topics: ["CIA triad and threat modeling", "Common attack types", "Cryptography basics: hashing, encryption, TLS", "Security policies and compliance"],
      },
      {
        stage: "Core",
        title: "Ethical Hacking & Penetration Testing",
        topics: ["Reconnaissance and scanning (Nmap)", "Vulnerability assessment", "Exploitation in legal labs (Metasploit)", "Writing a pentest report"],
      },
      {
        stage: "Core",
        title: "Web Application Security",
        topics: ["OWASP Top 10", "SQL injection, XSS, CSRF", "Burp Suite", "Secure coding practices"],
      },
      {
        stage: "Advanced",
        title: "Defensive Security & SOC",
        topics: ["Security monitoring and SIEM (Splunk, Wazuh)", "Log analysis", "Incident response", "Threat intelligence"],
      },
      {
        stage: "Advanced",
        title: "Cloud & AI Security",
        topics: ["AWS / Azure security basics", "Identity and access management", "Securing AI and LLM apps", "Prompt injection and data leakage"],
      },
      {
        stage: "Projects & Career",
        title: "Labs, CTFs & Certifications",
        topics: ["TryHackMe and Hack The Box labs", "Capture The Flag (CTF) practice", "Certification paths: Security+, CEH, OSCP", "Security interview prep"],
      },
    ],
    projects: ["Home security lab", "Web app vulnerability report", "SIEM monitoring dashboard", "CTF write-ups"],
    careers: ["SOC Analyst", "Penetration Tester", "Security Engineer", "Cloud Security Engineer"],
  },
  {
    slug: "programming",
    colors: ["#fdba74", "#f97316"],
    title: "Programming",
    desc: "Write clean, efficient code in the languages that power the industry.",
    skills: ["Python", "Java", "C++", "JavaScript", "C", "OOP"],
    intro:
      "Start from zero and learn to think like a programmer — strong fundamentals, object-oriented design and clean code in the languages companies hire for.",
    level: "Beginner → Intermediate",
    modules: [
      {
        stage: "Foundation",
        title: "Programming Fundamentals",
        topics: ["How computers run code", "Variables, data types and operators", "Conditions and loops", "Flowcharts and problem-solving logic"],
      },
      {
        stage: "Foundation",
        title: "Functions & Data Structures Basics",
        topics: ["Functions and scope", "Arrays, lists and strings", "Dictionaries / maps", "Input, output and file handling"],
      },
      {
        stage: "Core",
        title: "Object-Oriented Programming",
        topics: ["Classes and objects", "Inheritance and polymorphism", "Encapsulation and abstraction", "SOLID principles"],
      },
      {
        stage: "Core",
        title: "Choose Your Language Track",
        topics: ["Python — for AI, data and automation", "Java — for enterprise and Android", "C++ — for DSA and performance", "JavaScript — for the web"],
      },
      {
        stage: "Advanced",
        title: "Professional Coding Practices",
        topics: ["Git and GitHub", "Debugging and testing", "Clean code and code reviews", "Using AI coding assistants effectively"],
      },
      {
        stage: "Projects & Career",
        title: "Mini Projects",
        topics: ["Console and GUI applications", "Working with APIs", "Automation scripts", "Publishing projects on GitHub"],
      },
    ],
    projects: ["Calculator & to-do app", "Library management system", "Weather app using an API", "File automation scripts"],
    careers: ["Junior Developer", "Software Trainee", "Automation Developer", "Foundation for every tech role"],
  },
  {
    slug: "interview-preparation",
    colors: ["#fda4af", "#f43f5e"],
    title: "Interview Preparation",
    desc: "Get ready to crack technical interviews and land the role you want.",
    skills: ["Coding Rounds", "Mock Interviews", "System Design", "HR Rounds", "Resume Building", "Aptitude"],
    intro:
      "A complete placement roadmap — resume, aptitude, coding rounds, system design and HR — with mock interviews that mirror what companies ask today.",
    level: "All levels",
    modules: [
      {
        stage: "Foundation",
        title: "Resume, LinkedIn & GitHub",
        topics: ["ATS-friendly resume", "Strong LinkedIn profile", "GitHub portfolio that stands out", "Job search strategy and referrals"],
      },
      {
        stage: "Foundation",
        title: "Aptitude & Reasoning",
        topics: ["Quantitative aptitude", "Logical reasoning", "Verbal ability", "Online assessment practice"],
      },
      {
        stage: "Core",
        title: "Coding Rounds",
        topics: ["Top DSA patterns asked in interviews", "Solving problems out loud", "Online coding tests (HackerRank, CodeSignal)", "Company-wise question sets"],
      },
      {
        stage: "Core",
        title: "CS Fundamentals",
        topics: ["Operating systems", "DBMS and SQL", "Computer networks", "OOP concepts"],
      },
      {
        stage: "Advanced",
        title: "System Design & AI Rounds",
        topics: ["Low-level design (LLD)", "High-level design (HLD)", "AI/ML and GenAI interview questions", "Discussing your projects in depth"],
      },
      {
        stage: "Advanced",
        title: "HR & Behavioral Rounds",
        topics: ["Tell me about yourself", "STAR method for behavioral questions", "Communication and confidence", "Salary negotiation"],
      },
      {
        stage: "Projects & Career",
        title: "Mock Interviews",
        topics: ["1:1 mock technical interviews", "Mock HR interviews", "Detailed feedback", "Final placement readiness check"],
      },
    ],
    projects: ["Polished resume & portfolio", "Mock interview recordings", "Company-wise prep sheets", "Placement readiness report"],
    careers: ["Campus placements", "Off-campus SDE roles", "AI / ML roles", "Internships"],
  },
];

export const findSkill = (slug) => skillGroups.find((g) => g.slug === slug);
