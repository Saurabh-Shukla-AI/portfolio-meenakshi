// Removed unused react imports
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    text: "Meenakshi transformed our entire digital presence. Our ROAS tripled within the first quarter of her taking over our Meta Ads strategy. Highly recommend her analytical approach.",
    author: "Sarah Jenkins",
    role: "CMO, Kiswah Perfumes"
  },
  {
    id: 2,
    text: "The combination of premium aesthetics and hard data she brings is rare. She didn't just manage our social media; she elevated our brand identity to a luxury standard.",
    author: "David Chen",
    role: "Founder, Ukiyo"
  },
  {
    id: 3,
    text: "Her AI-driven workflows saved our team countless hours. We scaled our content production by 400% while maintaining absolute consistency in our brand voice.",
    author: "Elena Rodriguez",
    role: "Director, Catalyst Dubai"
  },
  {
    id: 4,
    text: "Working with Meenakshi was a game changer for our real estate firm. The lead quality from our social channels improved drastically thanks to her precise targeting.",
    author: "Michael Sterling",
    role: "CEO, Luxury Acres"
  }
];

export default function Testimonials() {
  // Duplicate for seamless infinite scroll
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="relative w-full py-24 bg-brand-bg overflow-hidden select-none border-b border-white/5">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 mb-16">
        <div className="flex flex-col items-center text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Testimonials</span>
          </h2>
          <p className="font-subheading text-slate-400 max-w-2xl text-sm md:text-base text-center">
            Feedback from industry leaders, founders, and executives who have experienced measurable brand growth.
          </p>
        </div>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative w-full overflow-hidden flex items-center py-10 mask-edges">
        <motion.div
          className="flex gap-6 px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 30,
            repeat: Infinity,
          }}
        >
          {duplicatedTestimonials.map((t, idx) => (
            <div
              key={`${t.id}-${idx}`}
              className="relative w-[320px] md:w-[400px] shrink-0 glass-panel p-8 rounded-2xl border border-white/5 bg-slate-900/50 hover:bg-slate-900/80 hover:border-white/20 transition-all duration-300 group"
            >
              <Quote size={40} className="text-blue-500/20 absolute top-6 right-6 group-hover:text-blue-500/40 transition-colors" />
              <p className="font-subheading text-slate-300 text-sm md:text-base leading-relaxed mb-8 relative z-10 text-justify">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-[2px]">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center font-heading font-bold text-xs text-white">
                    {t.author.charAt(0)}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-white font-heading text-sm">{t.author}</h4>
                  <p className="text-[10px] text-slate-400 font-subheading tracking-wider uppercase">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .mask-edges {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
    </section>
  );
}
