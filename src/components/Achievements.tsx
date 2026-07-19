import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import AnalyticsDashboard from "./AnalyticsDashboard";

export default function Achievements() {
  return (
    <section id="achievements" className="relative w-full py-24 px-4 md:px-8 bg-[#050816] overflow-hidden select-none border-b border-white/5">
      {/* Glow backgrounds */}
      <div className="absolute top-[20%] right-0 w-[450px] h-[450px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-0 w-[450px] h-[450px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 dynamic-grid-overlay opacity-20 pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto relative z-10">
        
        {/* Header Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 text-blue-400 text-xs font-subheading tracking-widest uppercase mb-4">
            <Trophy size={13} className="text-blue-400 animate-bounce" /> CAMPAIGN METRICS
          </div>
          <h3 className="font-heading text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
            Proven Performance Achievements
          </h3>
          <p className="font-subheading text-xs md:text-sm text-slate-400 mt-4 leading-relaxed">
            I connect organic storytelling with data-driven advertising engines. Below is the live aggregated performance dashboard showcasing averaged metrics from scale-managed accounts.
          </p>
        </motion.div>

        {/* Dashboard Embed with Entrance animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.8, 0.25, 1] }}
          className="w-full"
        >
          <AnalyticsDashboard />
        </motion.div>

      </div>
    </section>
  );
}
