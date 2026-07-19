import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Mail, Loader2, CheckCircle2 } from "lucide-react";
import InteractiveGlobe from "./InteractiveGlobe";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Mock network request delay of 2 seconds
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({ name: "", email: "", message: "" });

      setTimeout(() => {
        setSuccess(false);
      }, 4000);
    }, 2000);
  };

  return (
    <section id="contact" className="relative w-full py-24 px-4 md:px-8 bg-brand-bg overflow-hidden select-none border-b border-white/5">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-stretch gap-12 lg:gap-16">
          
          {/* Left Side: 3D Earth */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 h-[450px] lg:h-[550px] relative rounded-3xl overflow-hidden glass-panel border border-white/5 flex items-center justify-center shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent z-10 pointer-events-none"></div>
            
            {/* 3D Interactive Globe */}
            <div className="w-[120%] h-[120%] -ml-[10%]">
              <InteractiveGlobe />
            </div>
            
            {/* Context Labels */}
            <div className="absolute bottom-8 left-8 z-20 flex flex-col gap-3">
              <div className="flex items-center gap-3 text-slate-300 font-subheading text-xs bg-slate-950/70 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-lg">
                <MapPin size={13} className="text-blue-400 animate-pulse" /> Ghaziabad, UP, India
              </div>
              <a 
                href="tel:+917827399233"
                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors font-subheading text-xs bg-slate-950/70 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/10 hover:border-blue-500/30 shadow-lg"
              >
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                +91 7827399233
              </a>
              <a 
                href="mailto:meenakshibhardwaj2817@gmail.com"
                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors font-subheading text-xs bg-slate-950/70 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/10 hover:border-blue-500/30 shadow-lg"
              >
                <Mail size={13} className="text-purple-400" /> meenakshibhardwaj2817@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Right Side: Contact Form in glassmorphism wrapper */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex flex-col justify-center glass-panel p-8 md:p-10 rounded-3xl border border-white/5 bg-slate-950/20 shadow-2xl relative overflow-hidden"
          >
            {/* Grid mesh on form background */}
            <div className="absolute inset-0 dynamic-grid-overlay opacity-[0.03] pointer-events-none" />

            <h2 className="font-heading text-4xl md:text-5xl font-black text-white tracking-tight mb-4 z-10">
              Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 drop-shadow-[0_0_15px_rgba(139,92,246,0.15)]">extraordinary.</span>
            </h2>
            <p className="font-subheading text-slate-400 text-sm mb-8 text-justify z-10">
              Ready to scale your brand with data-driven strategy and premium creative? Drop me a message below.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 z-10">
              <div className="flex flex-col gap-2">
                <label className="font-subheading text-[10px] font-bold text-slate-500 uppercase tracking-wider">Your Name</label>
                <input 
                  type="text"
                  required
                  disabled={loading || success}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 hover:border-white/15 focus:border-blue-500/60 focus:bg-white/10 rounded-xl px-4 py-3.5 text-white font-body focus:outline-none transition-all shadow-inner"
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-subheading text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                <input 
                  type="email"
                  required
                  disabled={loading || success}
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 hover:border-white/15 focus:border-blue-500/60 focus:bg-white/10 rounded-xl px-4 py-3.5 text-white font-body focus:outline-none transition-all shadow-inner"
                  placeholder="john@company.com"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-subheading text-[10px] font-bold text-slate-500 uppercase tracking-wider">Message</label>
                <textarea 
                  required
                  disabled={loading || success}
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 hover:border-white/15 focus:border-blue-500/60 focus:bg-white/10 rounded-xl px-4 py-3.5 text-white font-body focus:outline-none transition-all resize-none shadow-inner"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={loading || success}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative mt-4 w-full md:w-auto self-start overflow-hidden bg-white text-slate-900 font-heading font-bold px-8 py-4 rounded-xl group transition-all duration-300 shadow-xl cursor-pointer"
              >
                {/* Background glow hover slider */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-white transition-colors duration-300">
                  {loading ? (
                    <>
                      Sending message <Loader2 size={16} className="animate-spin text-slate-950 group-hover:text-white" />
                    </>
                  ) : success ? (
                    <>
                      Sent Successfully <CheckCircle2 size={16} className="text-green-500" />
                    </>
                  ) : (
                    <>
                      Send Message <Send size={15} className={`transition-transform duration-300 ${isHovered ? 'translate-x-1 -translate-y-1' : ''}`} />
                    </>
                  )}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
