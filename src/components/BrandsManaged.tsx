import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface BrandCard {
  name: string;
  industry: string;
  platforms: string[];
}

const row1Brands: BrandCard[] = [
  { name: "Kiswah Perfumes", industry: "Luxury Perfumes", platforms: ["Instagram", "Facebook", "Pinterest"] },
  { name: "AfroWema", industry: "Fashion Apparel", platforms: ["Instagram", "Facebook"] },
  { name: "Ayesha Mukri", industry: "Luxury Fashion", platforms: ["Instagram", "Pinterest", "LinkedIn"] },
  { name: "Essentia Wellbeing", industry: "Healthcare & Spa", platforms: ["Instagram", "Facebook"] },
  { name: "Burgan Equipment", industry: "Construction Tech", platforms: ["LinkedIn", "Facebook"] },
  { name: "Oceane Marine", industry: "Marine Logistics", platforms: ["LinkedIn", "YouTube"] },
  { name: "Luxury Acres", industry: "Premium Real Estate", platforms: ["Instagram", "LinkedIn", "Facebook"] },
  { name: "Famous Pets UAE", industry: "Pet Services", platforms: ["Instagram", "Facebook"] }
];

const row2Brands: BrandCard[] = [
  { name: "Catalyst Dubai", industry: "Corporate Agency", platforms: ["LinkedIn", "YouTube"] },
  { name: "Cruise World", industry: "Travel & Leisure", platforms: ["Instagram", "Facebook", "YouTube"] },
  { name: "Ukiyo Design", industry: "Lifestyle Decor", platforms: ["Instagram", "Pinterest"] },
  { name: "Adhyatmik", industry: "Spiritual Media", platforms: ["Instagram", "Facebook", "YouTube"] },
  { name: "Payal Herbal", industry: "Wellness Herbs", platforms: ["Instagram", "Facebook"] },
  { name: "Lavina Gupta", industry: "Beauty Cosmetics", platforms: ["Instagram", "Facebook", "Pinterest"] },
  { name: "Elegant Lifts", industry: "Heavy Infrastructure", platforms: ["LinkedIn"] }
];

// Double the elements to make a seamless marquee loop
const marqueeRow1 = [...row1Brands, ...row1Brands];
const marqueeRow2 = [...row2Brands, ...row2Brands];

export default function BrandsManaged() {
  return (
    <section id="brands" className="relative w-full py-24 bg-[#060813] overflow-hidden select-none border-b border-white/5">
      {/* Horizontal fade masks to blur edges */}
      <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#060813] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#060813] to-transparent z-10 pointer-events-none" />

      {/* Header Scroll Reveal */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-4 md:px-8 mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <div className="inline-flex items-center gap-2 text-blue-400 text-xs font-subheading tracking-widest uppercase mb-4">
            <Sparkles size={13} className="text-blue-400 animate-pulse" /> AUDITED LOGO WALL
          </div>
          <h3 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white leading-none">
            Brands I Have Scale-Managed
          </h3>
        </div>
        <p className="font-subheading text-xs text-slate-400 max-w-sm">
          Across luxury hospitality, heavy industry, consumer retail, health care, and professional service sectors.
        </p>
      </motion.div>

      {/* Marquee Row 1: Left scrolling */}
      <div className="w-full flex overflow-hidden py-2 pause-animation relative">
        <div className="flex gap-4 min-w-max animate-marquee-left">
          {marqueeRow1.map((brand, i) => (
            <div
              key={`row1-${i}`}
              className="glass-panel p-5 rounded-2xl border border-white/5 bg-slate-950/20 w-[240px] flex flex-col justify-between h-[110px] hover:border-blue-500/30 hover:bg-slate-900/40 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all duration-300 relative group overflow-hidden cursor-default"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <div>
                <span className="text-[8px] uppercase font-numbers bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/10 font-bold">
                  {brand.industry}
                </span>
                <h4 className="font-heading text-sm md:text-base font-bold text-white mt-3 group-hover:text-blue-400 transition-colors">
                  {brand.name}
                </h4>
              </div>
              <div className="flex flex-wrap gap-1 mt-2 text-[8px] text-slate-400">
                {brand.platforms.map((p, idx) => (
                  <span key={idx} className="bg-white/5 px-2 py-0.5 rounded border border-white/5">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2: Right scrolling */}
      <div className="w-full flex overflow-hidden py-2 pause-animation relative mt-4">
        <div className="flex gap-4 min-w-max animate-marquee-right">
          {marqueeRow2.map((brand, i) => (
            <div
              key={`row2-${i}`}
              className="glass-panel p-5 rounded-2xl border border-white/5 bg-slate-950/20 w-[240px] flex flex-col justify-between h-[110px] hover:border-purple-500/30 hover:bg-slate-900/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.1)] transition-all duration-300 relative group overflow-hidden cursor-default"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <div>
                <span className="text-[8px] uppercase font-numbers bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded border border-purple-500/10 font-bold">
                  {brand.industry}
                </span>
                <h4 className="font-heading text-sm md:text-base font-bold text-white mt-3 group-hover:text-purple-400 transition-colors">
                  {brand.name}
                </h4>
              </div>
              <div className="flex flex-wrap gap-1 mt-2 text-[8px] text-slate-400">
                {brand.platforms.map((p, idx) => (
                  <span key={idx} className="bg-white/5 px-2 py-0.5 rounded border border-white/5">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tailwind marquee hover pauses override */}
      <style>{`
        .pause-animation:hover .animate-marquee-left,
        .pause-animation:hover .animate-marquee-right {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
