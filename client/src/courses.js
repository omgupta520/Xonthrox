// Training programmes shown in the navbar dropdown and the Training page.

// Set to true to show each course's price and a fixed-price "Enroll & Pay" button.
// While false, no prices appear on the site; students pay via the /pay page.
export const SHOW_PRICES = false;

export const courses = [
  {
    id: "training-programming",
    price: 4999, // INR — must match server/config/courses.js
    icon: "⌨️",
    title: "Programming Fundamentals",
    short: "Python, C++, Java & problem solving",
    desc: "Start from zero and learn to think like a programmer: core concepts, OOP and data structures in Python, C++ and Java.",
    topics: ["Logic & problem solving", "Python, C++ & Java", "OOP", "Data structures & algorithms"],
    duration: "10 weeks",
    level: "Absolute beginner",
  },
  {
    id: "training-ai",
    price: 14999, // INR — must match server/config/courses.js
    icon: "🧠",
    title: "AI & Machine Learning",
    short: "ML, deep learning & GenAI",
    desc: "Go from Python basics to building, training and deploying machine learning and generative AI models on real datasets.",
    topics: ["Python for data", "Machine learning", "Deep learning", "LLMs & prompt engineering"],
    duration: "12 weeks",
    level: "Beginner → Advanced",
  },
  {
    id: "training-automation",
    price: 9999, // INR — must match server/config/courses.js
    icon: "⚙️",
    title: "Automation",
    short: "RPA, workflows & AI agents",
    desc: "Learn to automate repetitive business work with scripting, workflow tools, APIs and AI-powered agents.",
    topics: ["Python scripting", "Workflow tools", "APIs & integrations", "AI agents"],
    duration: "8 weeks",
    level: "Beginner → Intermediate",
  },
  {
    id: "training-development",
    price: 19999, // INR — must match server/config/courses.js
    icon: "💻",
    title: "Development",
    short: "Full-stack web with the MERN stack",
    desc: "Build and ship complete web applications with React, Node.js, Express and MongoDB, from first commit to deployment.",
    topics: ["HTML, CSS & JavaScript", "React", "Node.js & Express", "MongoDB & deployment"],
    duration: "16 weeks",
    level: "Beginner → Job-ready",
  },
  {
    id: "training-interview",
    price: 3999, // INR — must match server/config/courses.js
    icon: "🎯",
    title: "Interview Preparation",
    short: "DSA, system design, mock interviews",
    desc: "Get placement-ready with coding interview practice, system design, a polished resume and mock interviews with real feedback.",
    topics: ["DSA & coding rounds", "System design basics", "Resume & LinkedIn", "Mock interviews & HR"],
    duration: "6 weeks",
    level: "Final-year & job seekers",
  },
];
