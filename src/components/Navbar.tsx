import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavLink {
  label: string;
  id: string;
}

const navLinks: NavLink[] = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Services", id: "services" },
  { label: "Portfolio", id: "portfolio" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Background dark transparent toggle on scroll
      setScrolled(window.scrollY > 20);

      // Scroll Spy logic to detect active section
      const scrollPos = window.scrollY + 200;
      let currentSection = "";

      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            currentSection = link.id;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    // Trigger initially
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 border-b ${
          scrolled
            ? "bg-[#050816]/75 backdrop-blur-md border-white/5 py-4"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-heading text-lg md:text-xl font-black text-white tracking-widest cursor-pointer select-none"
          >
            MEENAKSHI
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 ml-1">
              BHARDWAJ
            </span>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 font-subheading text-xs font-semibold tracking-wider uppercase">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="relative text-slate-300 hover:text-white transition-colors duration-300 cursor-pointer py-1 select-none"
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-blue-500 to-purple-500"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}

            {/* Premium CTA Button in Nav */}
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-white/5 border border-white/10 hover:border-blue-500/30 hover:bg-blue-500/5 text-white font-heading font-bold px-5 py-2.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-lg hover:shadow-blue-500/10"
            >
              Let's Talk <ArrowUpRight size={13} />
            </button>
          </div>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 rounded-full border border-white/10 bg-white/3 flex items-center justify-center text-white hover:bg-white/10 transition-all cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[#050816]/95 backdrop-blur-lg z-30 md:hidden flex flex-col justify-center items-center p-8 select-none"
          >
            <div className="flex flex-col gap-6 items-center text-center font-heading text-2xl font-bold tracking-wider uppercase">
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={`cursor-pointer select-none relative py-2 ${
                      isActive
                        ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </motion.button>
                );
              })}

              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ delay: navLinks.length * 0.08, duration: 0.4 }}
                onClick={() => scrollToSection("contact")}
                className="mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-heading text-sm font-bold px-8 py-3.5 rounded-lg transition-all cursor-pointer shadow-lg hover:shadow-blue-500/20"
              >
                Let's Talk
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
