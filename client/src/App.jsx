import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import About from "./components/About.jsx";
import Stats from "./components/Stats.jsx";
import WhyUs from "./components/WhyUs.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Skills from "./pages/Skills.jsx";
import SkillDetail from "./pages/SkillDetail.jsx";
import Products from "./pages/Products.jsx";

// Tiny router:
//   /products       -> Products page
//   /skills         -> Skills page
//   /skills/<slug>  -> that skill's syllabus & roadmap
//   anything else   -> home page
const path = window.location.pathname.replace(/\/+$/, "") || "/";
const skillMatch = path.match(/^\/skills\/([\w-]+)$/);

export default function App() {
  const page =
    path === "/products" ? "products" : path === "/skills" || skillMatch ? "skills" : "home";

  // Coming from another page (e.g. /skills -> /#about), the browser tries to
  // jump to the section before React has drawn it, so scroll once rendered.
  useEffect(() => {
    if (page !== "home" || !window.location.hash) return;
    const el = document.getElementById(window.location.hash.slice(1));
    if (el) el.scrollIntoView({ behavior: "instant" });
  }, [page]);

  return (
    <>
      <Navbar page={page} />
      <main>
        {page === "products" ? (
          <Products />
        ) : skillMatch ? (
          <SkillDetail slug={skillMatch[1]} />
        ) : page === "skills" ? (
          <Skills />
        ) : (
          <>
            <Hero />
            <Services />
            <About />
            <Stats />
            <WhyUs />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
