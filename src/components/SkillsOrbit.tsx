import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Award, Target, PenTool, Cpu } from "lucide-react";

interface SkillNode {
  name: string;
  angle: number;
}

const innerSkills: SkillNode[] = [
  { name: "Meta Ads", angle: 0 },
  { name: "Instagram", angle: 60 },
  { name: "Facebook", angle: 120 },
  { name: "LinkedIn", angle: 180 },
  { name: "Pinterest", angle: 240 },
  { name: "YouTube", angle: 300 },
];

const middleSkills: SkillNode[] = [
  { name: "Canva", angle: 30 },
  { name: "Photoshop", angle: 90 },
  { name: "Premiere Pro", angle: 150 },
  { name: "CapCut", angle: 210 },
  { name: "ChatGPT", angle: 270 },
  { name: "WordPress", angle: 330 },
];

const outerSkills: SkillNode[] = [
  { name: "AI Automation", angle: 0 },
  { name: "SEO Optimization", angle: 45 },
  { name: "Analytics GA4", angle: 90 },
  { name: "Email Marketing", angle: 135 },
  { name: "CRM Integration", angle: 180 },
  { name: "Copywriting", angle: 225 },
  { name: "Meta Suite", angle: 270 },
  { name: "GMB Audit", angle: 315 },
];

const skillsCategories = [
  {
    title: "Paid Media & Strategy",
    icon: <Target className="text-blue-400" size={15} />,
    skills: [
      { name: "Meta Ads Manager", level: 95 },
      { name: "Brand Growth Strategy", level: 90 },
      { name: "Lead Generation Funnels", level: 88 },
      { name: "Google Analytics (GA4)", level: 85 }
    ]
  },
  {
    title: "Creative Production",
    icon: <PenTool className="text-purple-400" size={15} />,
    skills: [
      { name: "Canva Pro Design", level: 98 },
      { name: "CapCut Video Strategy", level: 92 },
      { name: "Aesthetic Graphic Design", level: 88 },
      { name: "Adobe Suite Basics", level: 75 }
    ]
  },
  {
    title: "Growth & Automation",
    icon: <Cpu className="text-cyan-400" size={15} />,
    skills: [
      { name: "AI Automation & Prompts", level: 95 },
      { name: "SEO & Google Business Profile", level: 90 },
      { name: "CRM Integration & Trigger Flows", level: 82 },
      { name: "Email Marketing Sequences", level: 85 }
    ]
  }
];

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

export default function SkillsOrbit() {
  const isMobile = useIsMobile();

  const r1 = isMobile ? 65 : 100;
  const r2 = isMobile ? 100 : 160;
  const r3 = isMobile ? 135 : 220;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const }
    }
  };

  return (
    <section
      id="skills"
      className="relative w-full py-24 px-4 md:px-8 bg-[#050816] overflow-hidden select-none border-b border-white/5"
    >
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-10 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 max-w-xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 text-blue-400 text-xs font-subheading tracking-widest uppercase mb-4">
            <Award size={13} className="animate-pulse" /> MARKETING SKILLS
          </div>
          <h3 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
            My Marketing Skill Ecosystem
          </h3>
          <p className="font-subheading text-xs text-slate-400 mt-3 text-center">
            Core strategy at the center, surrounded by execution channels, design suites, and
            growth automation tools. Each orbit represents a layer of my expertise.
          </p>
        </motion.div>

        {/* 2-Column Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Concentric Orbit Visual (Desktop size 5cols, Mobile full) */}
          <div className="col-span-1 lg:col-span-5 flex justify-center items-center relative h-[360px] md:h-[480px]">
            {/* Radial Orbit Container */}
            <div className="relative w-[280px] h-[280px] sm:w-[300px] sm:h-[300px] md:w-[480px] md:h-[480px] flex items-center justify-center scale-95 md:scale-100">
              
              {/* Core Center Bubble */}
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-400 p-[1.5px] shadow-[0_0_40px_rgba(59,130,246,0.25)] z-30 flex items-center justify-center text-center cursor-default"
              >
                <div className="w-full h-full rounded-full bg-slate-950 flex flex-col justify-center items-center p-2">
                  <Sparkles size={14} className="text-blue-400 mb-1 animate-pulse" />
                  <span className="font-heading text-[8px] md:text-[10px] font-bold text-white tracking-widest uppercase leading-tight">
                    MARKETING<br />MASTERY
                  </span>
                </div>
              </motion.div>

              {/* Orbit Ring 1 */}
              <div className="absolute w-[130px] h-[130px] md:w-[200px] md:h-[200px] rounded-full border border-white/5 pointer-events-none" />
              <div className="absolute w-[130px] h-[130px] md:w-[200px] md:h-[200px] animate-orbit-cw z-20">
                {innerSkills.map((skill, idx) => {
                  const rad = (skill.angle * Math.PI) / 180;
                  const x = r1 * Math.cos(rad);
                  const y = r1 * Math.sin(rad);
                  return (
                    <div
                      key={idx}
                      className="absolute pointer-events-auto"
                      style={{ left: `calc(50% + ${x}px - 28px)`, top: `calc(50% + ${y}px - 12px)` }}
                    >
                      <div className="animate-orbit-ccw px-1.5 py-0.5 rounded bg-slate-950/90 border border-white/10 text-[7px] md:text-[8px] font-subheading font-bold text-slate-300 hover:text-white hover:border-blue-400/40 hover:bg-slate-900 transition-colors shadow-lg cursor-default select-none whitespace-nowrap">
                        {skill.name}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Orbit Ring 2 */}
              <div className="absolute w-[200px] h-[200px] md:w-[320px] md:h-[320px] rounded-full border border-white/5 pointer-events-none" />
              <div className="absolute w-[200px] h-[200px] md:w-[320px] md:h-[320px] animate-orbit-ccw-slow z-20">
                {middleSkills.map((skill, idx) => {
                  const rad = (skill.angle * Math.PI) / 180;
                  const x = r2 * Math.cos(rad);
                  const y = r2 * Math.sin(rad);
                  return (
                    <div
                      key={idx}
                      className="absolute pointer-events-auto"
                      style={{ left: `calc(50% + ${x}px - 32px)`, top: `calc(50% + ${y}px - 12px)` }}
                    >
                      <div className="animate-orbit-cw-slow px-2 py-0.5 rounded bg-slate-950/90 border border-white/10 text-[7px] md:text-[8px] font-subheading font-bold text-slate-300 hover:text-white hover:border-purple-400/40 hover:bg-slate-900 transition-colors shadow-lg cursor-default select-none whitespace-nowrap">
                        {skill.name}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Orbit Ring 3 */}
              <div className="absolute w-[270px] h-[270px] md:w-[440px] md:h-[440px] rounded-full border border-white/5 pointer-events-none" />
              <div className="absolute w-[270px] h-[270px] md:w-[440px] md:h-[440px] animate-orbit-cw-slow z-10">
                {outerSkills.map((skill, idx) => {
                  const rad = (skill.angle * Math.PI) / 180;
                  const x = r3 * Math.cos(rad);
                  const y = r3 * Math.sin(rad);
                  return (
                    <div
                      key={idx}
                      className="absolute pointer-events-auto"
                      style={{ left: `calc(50% + ${x}px - 40px)`, top: `calc(50% + ${y}px - 12px)` }}
                    >
                      <div className="animate-orbit-ccw-slow px-2.5 py-0.5 rounded bg-slate-950/90 border border-white/10 text-[7px] md:text-[8px] font-subheading font-bold text-slate-400 hover:text-white hover:border-cyan-400/40 hover:bg-slate-900 transition-colors shadow-lg cursor-default select-none whitespace-nowrap">
                        {skill.name}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Column 2: Modern Cards with Animated Progress Bars (Desktop size 7cols) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="col-span-1 lg:col-span-7 flex flex-col gap-6"
          >
            {skillsCategories.map((category, idx) => (
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -2 }}
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-white/5 bg-slate-950/20 hover:bg-slate-950/40 hover:border-white/15 transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-3">
                  {category.icon}
                  <h4 className="font-heading text-sm md:text-base font-bold text-white tracking-wide">
                    {category.title}
                  </h4>
                </div>

                {/* Progress bars stack */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-subheading">
                        <span className="text-slate-300 font-semibold">{skill.name}</span>
                        <span className="font-numbers text-slate-400 font-bold">{skill.level}%</span>
                      </div>
                      
                      {/* Animated Progress Bar track */}
                      <div className="w-full h-1.5 bg-slate-800/40 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: [0.25, 0.8, 0.25, 1] as const, delay: sIdx * 0.1 }}
                          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
