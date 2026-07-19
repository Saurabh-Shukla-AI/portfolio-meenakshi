import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import PremiumLoader from "./components/PremiumLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Experience from "./components/Experience";
import BrandsManaged from "./components/BrandsManaged";
import SkillsOrbit from "./components/SkillsOrbit";
import Services from "./components/Services";
import FeaturedProjects from "./components/FeaturedProjects";
import Achievements from "./components/Achievements";
import CreativeGallery from "./components/CreativeGallery";
import Testimonials from "./components/Testimonials";
import ToolsSuite from "./components/ToolsSuite";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Scroll Progress Bar Hooks
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 35,
    restDelta: 0.001
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Dynamic hover listeners for custom cursor glows
    const handleHoverStart = () => setIsHovering(true);
    const handleHoverEnd = () => setIsHovering(false);

    const addHoverListeners = () => {
      const interactives = document.querySelectorAll(
        "a, button, [role='button'], input, textarea, select, [onClick]"
      );
      interactives.forEach((el) => {
        el.addEventListener("mouseenter", handleHoverStart);
        el.addEventListener("mouseleave", handleHoverEnd);
      });
    };

    // Trigger after loaders have finished and components are in DOM
    let timeout: any;
    if (!loading) {
      timeout = setTimeout(addHoverListeners, 1000);
    }

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", handleMouseMove);
      if (timeout) clearTimeout(timeout);
    };
  }, [loading]);

  return (
    <div className="bg-[#050816] text-white min-h-screen font-body selection:bg-blue-500/30 selection:text-white overflow-x-hidden relative">
      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* Top Scroll Progress Indicator */}
      {!loading && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 origin-left z-50 shadow-[0_0_8px_rgba(6,182,212,0.6)]"
          style={{ scaleX }}
        />
      )}

      {/* Custom Cursor System */}
      {!loading && !isMobile && (
        <>
          <div
            className={`custom-cursor hidden md:block ${isHovering ? "cursor-hovering" : ""}`}
            style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
          />
          <div
            className="custom-cursor-dot hidden md:block"
            style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
          />
        </>
      )}

      {/* Premium Loader */}
      {loading && <PremiumLoader onComplete={() => setLoading(false)} />}

      {!loading && (
        <div className="w-full flex flex-col relative">
          <Navbar />
          <Hero />
          <AboutMe />
          <BrandsManaged />
          <Experience />
          <SkillsOrbit />
          <Services />
          <FeaturedProjects />
          <Achievements />
          <CreativeGallery />
          <Testimonials />
          <ToolsSuite />
          <Contact />
          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;
