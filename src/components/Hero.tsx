import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import Sphere3D from "./Sphere3D";

const titles = [
  "Social Media Manager",
  "Creative Strategist",
  "Performance Marketer",
  "Brand Growth Expert",
  "Meta Ads Specialist",
  "AI Marketing Expert",
];

/* ─── Typewriter Text Component ─── */
function TypewriterText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayText("");
    const interval = setInterval(() => {
      setDisplayText((prev) => prev + text.charAt(index));
      index++;
      if (index >= text.length) {
        clearInterval(interval);
      }
    }, 70);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayText}</span>;
}

/* ─── Magnetic Button Component ─── */
function MagneticButton({
  children,
  className,
  onClick
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    // Elastic pull factor
    setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 200, damping: 20, mass: 0.1 }}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.button>
  );
}

/* ─── SVG icons for GitHub & LinkedIn ─── */

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}

const socialLinks = [
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/meenakshi-bhardwaj-smo",
    label: "LinkedIn",
    icon: LinkedinIcon,
    hoverColor: "hover:text-blue-400 hover:border-blue-400/50 hover:shadow-blue-500/20",
  },
  {
    id: "instagram",
    href: "https://www.instagram.com/at__meenakshi",
    label: "Instagram",
    icon: InstagramIcon,
    hoverColor: "hover:text-pink-400 hover:border-pink-400/50 hover:shadow-pink-500/20",
  },
];

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % titles.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full min-h-screen bg-brand-bg flex items-center justify-center overflow-hidden py-24 px-4 md:px-8 select-none">
      {/* Aurora Mesh Gradient Backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[55%] h-[55%] rounded-full bg-blue-500/10 filter blur-[120px] animate-aurora" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[55%] h-[55%] rounded-full bg-purple-500/10 filter blur-[120px] animate-aurora" style={{ animationDelay: "-5s" }} />
      <div className="absolute top-[30%] right-[20%] w-[30%] h-[30%] rounded-full bg-cyan-500/5 filter blur-[100px]" />

      {/* Mouse Spotlight Glow */}
      <div
        className="pointer-events-none absolute hidden md:block w-[500px] h-[500px] rounded-full bg-gradient-to-r from-blue-500/6 to-cyan-500/6 filter blur-[80px] -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ease-out"
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      />

      {/* Background grid lines */}
      <div className="absolute inset-0 dynamic-grid-overlay opacity-25 pointer-events-none" />

      {/* ── Main Hero Wrapper ── */}
      <div className="w-full max-w-7xl flex flex-col md:flex-row items-center justify-between gap-12 z-10">

        {/* ── LEFT: Text Content ── */}
        <div className="flex-1 text-center md:text-left flex flex-col justify-center max-w-2xl">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-[10px] md:text-xs font-subheading tracking-widest text-slate-300 w-fit mx-auto md:mx-0 mb-6"
          >
            <Sparkles size={12} className="text-cyan-400 animate-pulse" />
            <span>AI-POWERED GROWTH ENGINE</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight mb-4"
          >
            Hi, I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-300 hover:brightness-110 transition-all duration-300 drop-shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              Meenakshi.
            </span>
          </motion.h1>

          {/* Sub Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-2xl md:text-4xl font-black text-white/40 tracking-tight leading-none uppercase mb-6"
          >
            Create. Strategize. Scale.
          </motion.h2>

          {/* Description — text-justify */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-slate-400 text-sm md:text-base leading-relaxed mb-8 text-justify font-body"
          >
            I help brands grow through strategy, creativity, paid media, AI-powered
            marketing, and data-driven decision making. Over 5+ years I've managed
            60+ brands across Fashion, Luxury, Healthcare, Real Estate, Marine,
            Education, Technology and more — building brands that don't just look
            beautiful but generate real, measurable business growth.
          </motion.p>

          {/* Animated Title Shuffler with Typewriter */}
          <div className="h-9 mb-8 flex justify-center md:justify-start items-center">
            <span className="text-xs font-subheading uppercase tracking-widest text-slate-500 mr-2.5">
              Specializing in:
            </span>
            <div className="relative h-8 overflow-hidden inline-block min-w-[210px] text-left">
              <AnimatePresence mode="wait">
                <motion.span
                  key={titles[titleIdx]}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute font-subheading text-sm md:text-base font-bold text-blue-400 border-b border-blue-500/40 pb-0.5 tracking-wider"
                >
                  <TypewriterText text={titles[titleIdx]} />
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* CTA Buttons with Magnetic Effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mb-8"
          >
            <MagneticButton
              onClick={() => scrollToSection("portfolio")}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-heading text-sm font-bold px-8 py-3.5 rounded-lg transition-all shadow-lg hover:shadow-blue-500/30 cursor-pointer"
            >
              View Portfolio
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollToSection("contact")}
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 font-heading text-sm font-bold px-8 py-3.5 rounded-lg transition-all cursor-pointer"
            >
              Contact Me
            </MagneticButton>
          </motion.div>

          {/* Animated Social Icons Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex items-center gap-3 justify-center md:justify-start"
          >
            {socialLinks.map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                  whileHover={{ y: -4, scale: 1.15 }}
                  whileTap={{ scale: 0.92 }}
                  className={`
                    w-10 h-10 rounded-full border border-white/10 bg-white/5
                    backdrop-blur-sm flex items-center justify-center
                    text-slate-400 transition-all duration-300 cursor-pointer
                    hover:shadow-lg ${link.hoverColor}
                  `}
                >
                  <Icon size={16} />
                </motion.a>
              );
            })}
            <div className="w-px h-6 bg-white/10 ml-1" />
            <span className="text-[10px] font-subheading tracking-widest text-slate-600 uppercase">
              Follow Me
            </span>
          </motion.div>
        </div>

        {/* ── RIGHT: Profile Image + Sphere ── */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center relative w-full max-w-[340px] h-[400px] md:max-w-[420px] md:h-[480px]">
          {/* Sphere background canvas */}
          <div className="absolute inset-0 w-full h-full">
            <Sphere3D />
          </div>

          {/* Glowing Profile Image */}
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative z-20"
          >
            {/* Outer glow ring animated */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-500 via-purple-500 to-cyan-400 opacity-30 blur-2xl animate-pulse" />
            {/* Spinning gradient border */}
            <div className="absolute -inset-[3px] rounded-full bg-gradient-to-tr from-blue-500 via-purple-500 to-cyan-400 animate-spin-slow" />

            {/* Image container */}
            <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-full overflow-hidden bg-[#050816] group z-10 border border-white/5 shadow-2xl">
              <img
                src="/me.webp"
                alt="Meenakshi Bhardwaj — Social Media Manager & Creative Strategist"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-in-out group-hover:scale-105"
                style={{ display: "block" }}
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800";
                }}
              />
              {/* Subtle inner vignette */}
              <div className="absolute inset-0 rounded-full shadow-[inset_0_0_30px_rgba(5,8,22,0.6)] pointer-events-none" />
            </div>

            {/* Ping ring */}
            <div className="absolute inset-0 rounded-full border-2 border-blue-400/20 animate-ping opacity-25 pointer-events-none" />
          </motion.div>

          {/* Floating stat badges */}
          <div className="absolute inset-0 pointer-events-none z-30">
            {[
              { id: 1, label: "Meta Ads Expert", emoji: "⚡", top: "8%", left: "0%", color: "text-blue-300" },
              { id: 2, label: "60+ Brands", emoji: "🏆", top: "8%", right: "0%", color: "text-green-300" },
              { id: 3, label: "5+ Years", emoji: "✦", bottom: "18%", left: "0%", color: "text-purple-300" },
              { id: 4, label: "ROAS 4.8×", emoji: "📈", bottom: "18%", right: "0%", color: "text-cyan-300" },
            ].map((node) => (
              <motion.div
                key={node.id}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: node.id * 0.6 }}
                className="absolute bg-slate-950/90 border border-white/10 px-3.5 py-1.5 rounded-xl text-[10px] font-subheading font-bold text-white flex items-center gap-1.5 shadow-2xl backdrop-blur-md hover:border-blue-500/40 pointer-events-auto"
                style={{ top: node.top, left: node.left, right: node.right, bottom: node.bottom }}
              >
                <span className={node.color}>{node.emoji}</span>
                <span>{node.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
        onClick={() => scrollToSection("about")}
      >
        <span className="font-subheading text-[9px] tracking-[0.35em] uppercase text-slate-500">
          SCROLL DOWN
        </span>
        <ArrowDown size={13} className="animate-bounce text-blue-400" />
      </div>
    </section>
  );
}
