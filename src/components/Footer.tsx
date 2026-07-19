import { motion } from "framer-motion";
import { ArrowUp, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full pt-24 pb-12 px-4 md:px-8 bg-[#02030a] overflow-hidden select-none border-t border-white/5">
      {/* Background ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[300px] bg-gradient-to-t from-blue-600/10 via-purple-600/5 to-transparent blur-[80px] pointer-events-none rounded-t-full" />
      
      <div className="w-full max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-heading text-2xl font-black text-white tracking-tight mb-4">
              MEENAKSHI
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 ml-2">
                BHARDWAJ
              </span>
            </h3>
            <p className="font-subheading text-slate-400 text-sm leading-relaxed max-w-md mb-6 text-justify">
              A premium creative agency approach to social media management, performance marketing, and brand scaling. Let's elevate your brand to the next level.
            </p>
            <div className="flex flex-col gap-3 mt-6">
              <a 
                href="mailto:meenakshibhardwaj2817@gmail.com" 
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white font-bold font-subheading text-sm transition-colors"
              >
                <Mail size={16} className="text-blue-400" /> meenakshibhardwaj2817@gmail.com
              </a>
              <a 
                href="tel:+917827399233" 
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white font-bold font-subheading text-sm transition-colors"
              >
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                +91 7827399233
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-xs font-bold text-slate-300 uppercase tracking-widest mb-6">Navigation</h4>
            <ul className="flex flex-col gap-4 font-subheading text-sm text-slate-400">
              <li><a href="#about" className="hover:text-white transition-colors flex items-center gap-1 group">About <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -translate-y-1 translate-x-1 group-hover:translate-y-0 group-hover:translate-x-0"/></a></li>
              <li><a href="#skills" className="hover:text-white transition-colors flex items-center gap-1 group">Skills <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -translate-y-1 translate-x-1 group-hover:translate-y-0 group-hover:translate-x-0"/></a></li>
              <li><a href="#services" className="hover:text-white transition-colors flex items-center gap-1 group">Services <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -translate-y-1 translate-x-1 group-hover:translate-y-0 group-hover:translate-x-0"/></a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors flex items-center gap-1 group">Portfolio <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -translate-y-1 translate-x-1 group-hover:translate-y-0 group-hover:translate-x-0"/></a></li>
            </ul>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h4 className="font-heading text-xs font-bold text-slate-300 uppercase tracking-widest mb-6">Connect</h4>
              <div className="flex gap-3">
                <a 
                  href="https://www.linkedin.com/in/meenakshi-bhardwaj-smo" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-blue-500/20 hover:text-blue-400 hover:border-blue-500/50 transition-all duration-300 shadow-md"
                  aria-label="LinkedIn"
                >
                  <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a 
                  href="https://www.instagram.com/at__meenakshi" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-pink-500/20 hover:text-pink-400 hover:border-pink-500/50 transition-all duration-300 shadow-md"
                  aria-label="Instagram"
                >
                  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
              </div>
            </div>

            {/* Back to Top Trigger Button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -4, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 lg:mt-0 w-11 h-11 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/10 transition-all cursor-pointer shadow-lg self-start"
              title="Back to Top"
            >
              <ArrowUp size={16} className="animate-bounce" />
            </motion.button>
          </div>

        </div>

        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 font-subheading text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Meenakshi Bhardwaj. All rights reserved.</p>
          <p className="flex items-center gap-1 font-semibold">Designed for Excellence <span className="text-blue-500 text-sm">✦</span></p>
        </div>
      </div>
    </footer>
  );
}
