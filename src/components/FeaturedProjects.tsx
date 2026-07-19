import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Sparkles, ExternalLink } from "lucide-react";
import CaseStudyDetail from "./CaseStudyDetail";

interface Project {
  id: string;
  title: string;
  client: string;
  industry: string;
  platforms: string[];
  metrics: { label: string; val: string; trend?: string }[];
  overview: string;
  challenge: string;
  goal: string;
  strategy: string;
  execution: string;
  learnings: string;
  mockupType: "instagram-post" | "canva" | "meta-ads" | "notion";
  image: string;
  demoUrl: string;
  githubUrl: string;
}

const projectsData: Project[] = [
  {
    id: "kiswah",
    title: "Scent of Luxury Scaling",
    client: "Kiswah Perfumes",
    industry: "Luxury Perfumes",
    platforms: ["Instagram", "Facebook", "Meta Ads"],
    metrics: [
      { label: "ROAS", val: "5.42x", trend: "+24%" },
      { label: "Click Rate", val: "4.8%", trend: "+15%" },
      { label: "Sales Growth", val: "220%", trend: "+80%" }
    ],
    overview: "Successfully launched and scaled the digital presence of Kiswah Perfumes across the GCC region, leveraging premium editorial design aesthetics and high-intent funnel optimizations.",
    challenge: "Low organic reach and high acquisition costs on standard Meta ad campaigns due to heavy market competition and default creative layouts.",
    goal: "Establish a premium brand perception while reducing Cost Per Acquisition (CPA) by at least 25% and scaling weekly conversions.",
    strategy: "Redesigned the creative assets to feature luxury editorial typography (Clash Display) and custom packaging layout grids. Structured high-intent Lookalike Meta Ads campaigns.",
    execution: "Produced high-retention reel scripts, built premium Canva workspace templates, and ran conversion-optimized campaigns in Meta Ads Manager targeting high-net-worth audiences.",
    learnings: "Luxury cosmetics respond heavily to visual hierarchy. Elevating typography style and messaging structure immediately reduces CPC by up to 35%.",
    mockupType: "instagram-post",
    image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800",
    demoUrl: "https://example.com/kiswah-demo",
    githubUrl: "https://github.com"
  },
  {
    id: "afrowema",
    title: "Ethical Fashion Brand Launch",
    client: "AfroWema",
    industry: "Luxury Fashion",
    platforms: ["Instagram", "Facebook", "Meta Ads"],
    metrics: [
      { label: "Organic Reach", val: "2.4M", trend: "+140%" },
      { label: "Engagement", val: "6.8%", trend: "+20%" },
      { label: "CPC", val: "$0.28", trend: "-35%" }
    ],
    overview: "Built the global launch campaigns for AfroWema, an ethical fashion brand celebrating sustainable apparel. Scaled organic community engagement alongside targeted conversion funnels.",
    challenge: "Establishing brand authority for a new sustainability label without massive initial ad budgets.",
    goal: "Achieve 500k+ organic monthly reach and build a highly active early-adopter e-commerce community within 90 days.",
    strategy: "Implemented a content calendar system centered around sustainable craftsmanship stories, utilizing high-quality short reels and Pinterest boards.",
    execution: "Developed interactive Notion planning boards, ran high-funnel Meta Ads for story leads, and established user-generated content workflows.",
    learnings: "Authentic storytelling builds high trust. Showing behind-the-scenes material yields 4x higher comments than direct product mockups.",
    mockupType: "notion",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800",
    demoUrl: "https://example.com/afrowema-demo",
    githubUrl: "https://github.com"
  },
  {
    id: "luxuryacres",
    title: "Premium Real Estate Leads",
    client: "Luxury Acres",
    industry: "Real Estate",
    platforms: ["Facebook", "LinkedIn", "Meta Ads"],
    metrics: [
      { label: "Qualified Leads", val: "1,480", trend: "+45%" },
      { label: "Cost Per Lead", val: "$8.40", trend: "-40%" },
      { label: "ROAS", val: "6.2x", trend: "+30%" }
    ],
    overview: "Scaled premium lead capture operations for Luxury Acres, targeting luxury villa and property buyers across major metro markets.",
    challenge: "High cost-per-lead on generic real estate forms and low conversion quality from generic home buyers.",
    goal: "Reduce CPL while raising applicant financial qualification rates for high-ticket property purchases.",
    strategy: "Built multi-step qualifying interactive forms in the lead generation funnel. Directed targeted Meta campaign structures targeting high-net-worth interest stacks.",
    execution: "Designed high-contrast, scroll-stopping graphic brochures and executed campaign tables within Meta Ads Manager.",
    learnings: "High-ticket real estate leads require rigorous upfront filtering. Fewer, highly-qualified leads save 80% of sales rep follow-up time.",
    mockupType: "meta-ads",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    demoUrl: "https://example.com/luxury-acres-demo",
    githubUrl: "https://github.com"
  },
  {
    id: "ayeshamukri",
    title: "Editorial Design Pipeline",
    client: "Ayesha Mukri Designs",
    industry: "Luxury Fashion",
    platforms: ["Instagram", "Pinterest", "Canva"],
    metrics: [
      { label: "Pinterest Views", val: "1.2M", trend: "+110%" },
      { label: "IG Followers", val: "+22k", trend: "+45%" },
      { label: "Inquiries", val: "+340", trend: "+90%" }
    ],
    overview: "Established a scalable content design workflow for Ayesha Mukri Designs, creating high-fashion editorial layouts and Pinterest board collections.",
    challenge: "Creative delays in asset approvals slowing down posting frequency and compromising aesthetic consistency.",
    goal: "Build a modular Canva workspace system that accelerates post production while preserving top-tier design values.",
    strategy: "Created custom typography grids and HSL-color variables inside a shared design library, allowing rapid creation of high-end carousels and pins.",
    execution: "Designed and implemented a 30-day template suite inside Canva and coordinated asset reviews via an automated Notion board.",
    learnings: "Standardizing grids and fonts reduces asset iteration cycles by 60% while maintaining a highly premium brand wall.",
    mockupType: "canva",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    demoUrl: "https://example.com/ayesha-mukri-demo",
    githubUrl: "https://github.com"
  }
];

const filters = ["All", "Luxury", "Fashion", "Real Estate"];

export default function FeaturedProjects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = projectsData.filter((project) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Luxury") return project.industry.toLowerCase().includes("luxury") || project.industry.toLowerCase().includes("perfumes");
    if (activeFilter === "Fashion") return project.industry.toLowerCase().includes("fashion");
    if (activeFilter === "Real Estate") return project.industry.toLowerCase().includes("real estate");
    return true;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.8, 0.25, 1] as const }
    }
  };

  return (
    <section id="portfolio" className="relative w-full py-24 px-4 md:px-8 bg-[#050816] overflow-hidden select-none border-b border-white/5">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 text-center md:text-left">
          <div>
            <div className="inline-flex items-center gap-2 text-blue-400 text-xs font-subheading tracking-widest uppercase mb-4 mx-auto md:mx-0">
              <Sparkles size={13} className="text-blue-400 animate-pulse" /> CASE STUDIES
            </div>
            <h3 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
              Featured Growth Projects
            </h3>
          </div>
          <p className="font-subheading text-xs text-slate-400 max-w-xs md:text-right">
            Click cards to inspect live data metrics and read full detailed campaign case studies.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-xs font-subheading font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20 border border-blue-500/20"
                  : "bg-white/5 text-slate-400 border border-white/5 hover:border-white/10 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry/Grid of Projects */}
        <motion.div 
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              return (
                <motion.div
                  layout
                  key={project.id}
                  variants={cardVariants}
                  onClick={() => setActiveProject(project)}
                  className="glass-panel rounded-2xl border border-white/5 hover:border-blue-500/20 bg-slate-950/20 hover:bg-slate-950/40 transition-all duration-500 cursor-pointer select-none relative overflow-hidden group flex flex-col justify-between h-[420px] shadow-2xl"
                >
                  {/* Top Cover Image with zoom on hover */}
                  <div className="relative w-full h-48 overflow-hidden bg-slate-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Shadow overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    
                    {/* Platform Tags on image */}
                    <span className="absolute top-4 right-4 text-[9px] uppercase font-numbers bg-slate-950/80 backdrop-blur-md text-slate-300 px-2.5 py-1 rounded-full border border-white/10 font-bold">
                      {project.platforms.slice(0, 2).join(" // ")}
                    </span>
                  </div>

                  {/* Body content */}
                  <div className="px-6 py-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] uppercase font-numbers bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/10 font-bold">
                          {project.industry}
                        </span>
                        <span className="text-[10px] text-slate-500 font-subheading font-medium">
                          {project.client}
                        </span>
                      </div>

                      <h4 className="font-heading text-lg md:text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300 leading-tight">
                        {project.title}
                      </h4>
                      <p className="font-subheading text-xs text-slate-400 mt-2 leading-relaxed text-justify">
                        {project.overview.substring(0, 115)}...
                      </p>
                    </div>

                    {/* Bottom stats row & buttons */}
                    <div className="flex justify-between items-center border-t border-white/5 pt-4 mt-4">
                      {/* Stats metrics */}
                      <div className="flex gap-6">
                        {project.metrics.slice(0, 2).map((m, idx) => (
                          <div key={idx}>
                            <span className="text-[8px] text-slate-500 uppercase tracking-wider block font-bold">{m.label}</span>
                            <span className="font-numbers text-xs md:text-sm font-bold text-white block mt-0.5">{m.val}</span>
                          </div>
                        ))}
                      </div>

                      {/* Action buttons with tool hover stops */}
                      <div className="flex items-center gap-3">
                        {/* Live demo mock link */}
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()} // Stop triggering card open modal
                          className="w-8 h-8 rounded-full border border-white/5 bg-white/3 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all shadow-md"
                          title="Live Demo"
                        >
                          <ExternalLink size={13} />
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-8 h-8 rounded-full border border-white/5 bg-white/3 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all shadow-md"
                          title="Source Assets"
                        >
                          <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                          </svg>
                        </a>
                        
                        <div className="flex items-center gap-1 text-[11px] text-blue-400 font-bold font-subheading group-hover:text-white transition-colors duration-300 ml-2">
                          Case Study <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Case Study Fullscreen Modal overlay */}
      <AnimatePresence>
        {activeProject && (
          <CaseStudyDetail
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>

    </section>
  );
}
