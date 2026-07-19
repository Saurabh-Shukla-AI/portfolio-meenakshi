import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Calendar, ChevronRight, MapPin, Sparkles } from "lucide-react";

interface Role {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
  platforms: string[];
  responsibilities: string[];
  achievements: string[];
}

const experienceHistory: Role[] = [
  {
    id: "cubeweb",
    title: "Social Media Manager",
    company: "Cubeweb Technologies",
    period: "Jan 2023 – July 2026",
    location: "Ghaziabad, UP, IN",
    platforms: ["Facebook", "Instagram", "LinkedIn", "Pinterest", "YouTube", "Meta Ads Manager", "Google Analytics"],
    responsibilities: [
      "Directed content strategy and executed campaigns for 20+ international brands across Europe, UAE, and US.",
      "Developed high-converting Meta Ads funnels resulting in direct e-commerce lead generation and brand scale.",
      "Established advanced AI workflows utilizing LLMs and prompt chains to accelerate creative ideation and scripting.",
      "Audited and optimized Google Business Profiles and localized SEO rankings.",
      "Supervised creative production pipelines, coordinating with video editors and graphic directors for quality control."
    ],
    achievements: [
      "Scaled Meta Ads ROAS to average 4.8x across premium retail clients.",
      "Delivered over 1,000 visual creatives, keeping client satisfaction rate above 95%."
    ]
  },
  {
    id: "adhyatmik",
    title: "Social Media Executive",
    company: "Adhyatmik Media",
    period: "Nov 2020 – Dec 2022",
    location: "Noida, UP, IN",
    platforms: ["Facebook", "Instagram", "YouTube", "Meta Business Suite", "Canva"],
    responsibilities: [
      "Managed organic social channels and drove community outreach for spiritual and wellness organizations.",
      "Coordinated live stream production and publishing schedules for major event campaigns.",
      "Assisted senior strategists in executing paid advertising campaigns on Meta platforms.",
      "Created content calendars, written copy, and designed graphic assets maintaining strict guidelines."
    ],
    achievements: [
      "Grew YouTube organic viewer subscriber base by 35% in 12 months.",
      "Co-managed social operations for 5 large scale national virtual events."
    ]
  }
];

export default function Experience() {
  const [expandedRole, setExpandedRole] = useState<string | null>("cubeweb");

  const toggleExpand = (id: string) => {
    setExpandedRole(expandedRole === id ? null : id);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.25, 0.8, 0.25, 1] as const }
    }
  };

  return (
    <section id="experience" className="relative w-full py-24 px-4 md:px-8 bg-[#050816] overflow-hidden select-none border-b border-white/5">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 text-blue-400 text-xs font-subheading tracking-widest uppercase mb-4">
            <Briefcase size={13} className="animate-pulse" /> PROFESSIONAL JOURNEY
          </div>
          <h3 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
            Work Experience Timeline
          </h3>
        </motion.div>

        {/* Timeline List */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative border-l border-white/10 pl-6 md:pl-12 ml-5 md:ml-8 space-y-12"
        >
          {experienceHistory.map((role) => {
            const isExpanded = expandedRole === role.id;
            return (
              <motion.div 
                variants={itemVariants}
                key={role.id} 
                className="relative group"
              >
                
                {/* Timeline node point */}
                <motion.span 
                  whileInView={{ scale: [0.8, 1.2, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="absolute -left-[31px] md:-left-[55px] top-1.5 w-4 h-4 rounded-full bg-[#050816] border-2 border-blue-500 group-hover:bg-blue-400 group-hover:scale-125 transition-all duration-300 shadow-[0_0_10px_rgba(59,130,246,0.6)] z-10" 
                />

                {/* Main Card */}
                <div
                  onClick={() => toggleExpand(role.id)}
                  className="p-6 md:p-8 rounded-2xl border border-white/5 hover:border-blue-500/25 bg-slate-950/20 hover:bg-slate-950/40 transition-all duration-300 cursor-pointer select-none relative overflow-hidden backdrop-blur-sm shadow-xl"
                >
                  {/* Glowing background card element */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-blue-500/10 transition-colors" />

                  {/* Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-5 mb-5">
                    <div>
                      <h4 className="font-heading text-lg md:text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                        {role.title}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2 font-subheading text-xs text-slate-400 mt-1">
                        <span className="font-bold text-slate-300">{role.company}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><MapPin size={11} /> {role.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 font-numbers text-xs text-blue-400 font-semibold bg-blue-500/10 border border-blue-500/20 px-3.5 py-1 rounded-full w-fit shrink-0">
                      <Calendar size={12} /> {role.period}
                    </div>
                  </div>

                  {/* Platform tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {role.platforms.slice(0, 5).map((p, i) => (
                      <span key={i} className="text-[9px] font-subheading font-bold text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                        {p}
                      </span>
                    ))}
                    {role.platforms.length > 5 && (
                      <span className="text-[9px] font-subheading text-purple-400 font-bold bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-md">
                        +{role.platforms.length - 5} more
                      </span>
                    )}
                  </div>

                  {/* Expand/Collapse Chevron */}
                  <div className="absolute bottom-5 right-5 text-slate-400 group-hover:text-white transition-colors">
                    <ChevronRight
                      size={18}
                      className="transform transition-transform duration-300"
                      style={{ transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)" }}
                    />
                  </div>

                  {/* Detailed Expanded Responsibilities */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden text-xs font-subheading text-slate-300 space-y-4 pt-3 mt-1"
                      >
                        <div>
                          <h5 className="font-bold text-white uppercase text-[10px] tracking-wider mb-2 flex items-center gap-1.5">
                            <Sparkles size={11} className="text-blue-400 animate-pulse" /> Key Responsibilities
                          </h5>
                          <ul className="list-disc pl-4 space-y-2 text-slate-300">
                            {role.responsibilities.map((resp, i) => (
                              <li key={i} className="leading-relaxed text-justify">
                                {resp}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="border-t border-white/5 pt-4 mt-4">
                          <h5 className="font-bold text-purple-400 uppercase text-[10px] tracking-wider mb-2 flex items-center gap-1.5">
                            <Sparkles size={11} className="text-purple-400" /> Selected Achievements
                          </h5>
                          <ul className="list-disc pl-4 space-y-1.5 text-slate-400">
                            {role.achievements.map((ach, i) => (
                              <li key={i} className="leading-relaxed text-justify">
                                {ach}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
