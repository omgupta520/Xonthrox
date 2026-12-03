import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Training from "./components/Training.jsx";
import About from "./components/About.jsx";
import Stats from "./components/Stats.jsx";
import WhyUs from "./components/WhyUs.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Training />
        <About />
        <Stats />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
