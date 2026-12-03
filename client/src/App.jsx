import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import About from "./components/About.jsx";
import Stats from "./components/Stats.jsx";
import WhyUs from "./components/WhyUs.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import TrainingPage from "./pages/TrainingPage.jsx";
import PayPage from "./pages/PayPage.jsx";

// Very small router: "/training" and "/pay" have their own pages, everything else is home.
const path = window.location.pathname.replace(/\/+$/, "") || "/";
const PAGES = {
  "/training": { component: TrainingPage, title: "Training — Xonthrox", nav: "training" },
  "/pay": { component: PayPage, title: "Pay — Xonthrox", nav: "pay" },
};
const page = PAGES[path];

function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <About />
      <Stats />
      <WhyUs />
      <Contact />
    </main>
  );
}

export default function App() {
  // After a page load like "/#contact" or "/training#training-ai",
  // scroll to that section once React has drawn it.
  useEffect(() => {
    if (page) document.title = page.title;
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Navbar active={page?.nav ?? null} />
      {page ? <page.component /> : <Home />}
      <Footer />
    </>
  );
}
