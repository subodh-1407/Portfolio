import { useEffect, useRef } from "react";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import SkillMarquee from "./components/Skills/SkillMarquee";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import "./motion.css";

const App = () => {
  const portfolio = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = portfolio.current.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;

        target.classList.replace("reveal-pending", "reveal-entered");
        observer.unobserve(target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });

    function syncMotionPreference() {
      observer.disconnect();
      elements.forEach((element) => {
        element.classList.remove("reveal-pending");
        if (motionPreference.matches || element.classList.contains("reveal-entered")) return;

        element.classList.add("reveal-pending");
        observer.observe(element);
      });
    }

    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", syncMotionPreference);
      elements.forEach((element) => element.classList.remove("reveal-pending", "reveal-entered"));
    };
  }, []);

  return (
    <div className="portfolio-background" ref={portfolio}>
      <div className="relative">
        <Navbar />
        <About />
        <SkillMarquee />
        <Skills />
        <Experience />
        <Work />
        <Education />
        <Contact />
        <Footer />
      </div>

    </div>
  );
};

export default App;
