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

// Very small router: "/training" shows the Training page, everything else the home page.
const path = window.location.pathname.replace(/\/+$/, "") || "/";
const isTraining = path === "/training";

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
    if (isTraining) document.title = "Training — Xonthrox";
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Navbar active={isTraining ? "training" : null} />
      {isTraining ? <TrainingPage /> : <Home />}
      <Footer />
    </>
  );
}
