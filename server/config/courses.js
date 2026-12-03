// Course prices used for payments. The server is the source of truth for the
// amount charged — never trust a price sent from the browser.
// Prices are in INR (rupees). Keep `price` in client/src/courses.js in sync
// for display.
export const COURSE_PRICES = {
  "training-programming": { title: "Programming Fundamentals", price: 4999 },
  "training-ai": { title: "AI & Machine Learning", price: 14999 },
  "training-automation": { title: "Automation", price: 9999 },
  "training-development": { title: "Development", price: 19999 },
  "training-interview": { title: "Interview Preparation", price: 3999 },
};
