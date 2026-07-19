import { useEffect, useState, useRef } from "react";
import { useInView, motion } from "framer-motion";
import { CheckCircle, Award, Target, Briefcase } from "lucide-react";

const stats = [
  { id: "years", label: "Years Experience", limit: 5, suffix: "+" },
  { id: "brands", label: "Global Brands", limit: 60, suffix: "+" }, // updated to match Hero/resume
  { id: "roas", label: "Average ROAS", limit: 4.8, suffix: "x" },
  { id: "budget", label: "Ad Spend Managed", limit: 2, suffix: "M+" },
];

const industries = [
  "Luxury Perfumes",
  "Fashion Apparel",
  "Real Estate Leads",
  "E-Commerce Brands",
  "Health & Wellness",
  "Heavy Infrastructure"
];

// Simple counter hook for the stats
function CountUp({ limit, suffix }: { limit: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // ms
      const increment = limit / (duration / 16); // 60fps

      const timer = setInterval(() => {
        start += increment;
        if (start >= limit) {
          clearInterval(timer);
          setCount(limit);
        } else {
          // Check if limit is decimal
          if (limit % 1 === 0) {
            setCount(Math.floor(start));
          } else {
            setCount(Number(start.toFixed(1)));
          }
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, limit]);

  return (
    <span ref={ref} className="font-numbers text-3xl md:text-5xl font-black text-white tracking-tight filter drop-shadow-[0_0_15px_rgba(59,130,246,0.2)]">
      {count}{suffix}
    </span>
  );
}

export default function AboutMe() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.8, 0.25, 1] as const }
    }
  };

  return (
    <section id="about" className="relative w-full py-24 px-4 md:px-8 bg-brand-bg overflow-hidden select-none border-t border-b border-white/5">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="w-full max-w-7xl mx-auto"
      >
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-2 text-blue-400 text-xs font-subheading tracking-widest uppercase mb-10"
        >
          <Award size={13} className="animate-pulse" /> ABOUT ME
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-stretch">

          {/* Column 1: Portrait */}
          <motion.div
            variants={itemVariants}
            className="w-full aspect-[4/5] lg:aspect-auto min-h-[350px] lg:h-full rounded-2xl bg-slate-900 flex items-center justify-center overflow-hidden border border-white/10 relative group shadow-2xl"
          >
            {/* Spinning gradient border overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 mix-blend-overlay z-10 opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
            {/* Soft background blue glow */}
            <div className="absolute bottom-4 left-4 right-4 top-4 border border-white/5 rounded-xl z-20 pointer-events-none group-hover:border-cyan-400/25 transition-colors duration-500" />
            <img
              src="/me.webp"
              alt="Meenakshi Bhardwaj Portrait"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-in-out group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80';
              }}
            />
          </motion.div>

          {/* Column 2: Biography Copywriting */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col justify-center h-full"
          >
            <h3 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white mb-6 leading-tight">
              Driving Brand Expansion Through Strategy, Paid Media & AI Creativity
            </h3>

            <p className="font-subheading text-sm text-slate-300 leading-relaxed mb-6 text-justify">
              Over the last 5+ years, I have engineered high-impact social media strategies for diverse international brands. My approach bridges the gap between premium design aesthetics and cold, hard performance metrics.
            </p>

            <p className="font-subheading text-sm text-slate-400 leading-relaxed mb-8 text-justify">
              I specialize in structuring campaigns that don't just accumulate views, but convert organic attention into qualified sales, scaling brand growth via Meta Ads, advanced AI automation workflows, and rigorous analytics audits.
            </p>

            {/* Managed Industries Section */}
            <div>
              <h4 className="font-heading text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Briefcase size={12} className="text-purple-400" /> Sector Expertise
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {industries.map((ind, index) => (
                  <motion.span
                    whileHover={{ y: -2, scale: 1.05 }}
                    key={index}
                    className="glass-panel text-[10px] font-subheading tracking-wider uppercase text-slate-300 px-3.5 py-1.5 rounded-full border border-white/10 hover:border-blue-500/50 hover:text-white hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] transition-all cursor-default bg-white/5"
                  >
                    {ind}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Column 3: Visual Counters & Core Values */}
          <motion.div
            variants={itemVariants}
            className="w-full flex flex-col justify-between gap-6"
          >
            {/* Stats list */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((st) => (
                <motion.div
                  whileHover={{ y: -4, borderColor: "rgba(139, 92, 246, 0.3)" }}
                  key={st.id}
                  className="glass-panel p-5 rounded-2xl border border-white/5 bg-slate-950/20 flex flex-col justify-between h-32 hover:bg-slate-950/40 transition-all duration-300"
                >
                  <CountUp limit={st.limit} suffix={st.suffix} />
                  <span className="font-subheading text-[10px] uppercase tracking-widest text-slate-400 font-semibold mt-2">
                    {st.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Core Value Glass Panel */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-blue-500/5 to-purple-500/5 flex flex-col gap-4 h-full justify-center shadow-xl">
              <div className="flex items-center gap-2 font-heading font-bold text-white text-xs tracking-wider uppercase">
                <Target size={14} className="text-cyan-400 animate-pulse" /> Core Methodology
              </div>
              <div className="space-y-4 text-xs text-slate-300 leading-normal font-subheading mt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle size={14} className="text-green-400 mt-0.5 shrink-0" />
                  <span><strong>AI-Accelerated Workflows:</strong> Leveraging models for campaign ideation, copy variations, and speed execution.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle size={14} className="text-green-400 mt-0.5 shrink-0" />
                  <span><strong>Data-Driven Meta Scaling:</strong> Structuring CBO/ABO ad campaigns for high ROAS conversion values.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle size={14} className="text-green-400 mt-0.5 shrink-0" />
                  <span><strong>Consistent Brand Integrity:</strong> Ensuring aesthetic alignment across premium channels.</span>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
