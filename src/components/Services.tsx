import { useState } from "react";
import { MessageSquare, TrendingUp, Compass, Target, PenTool, Video, Globe, Cpu, Sparkles } from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: any;
  deliverables: string[];
  color: string;
}

const servicesList: ServiceItem[] = [
  {
    id: "smm",
    title: "Social Media Management",
    description: "End-to-end management of your organic accounts to drive brand visibility and community trust.",
    icon: MessageSquare,
    deliverables: ["Content Calendars", "Community Management", "Publishing Schedules"],
    color: "from-blue-500 to-cyan-400"
  },
  {
    id: "perf",
    title: "Performance Marketing",
    description: "Paid acquisition funnels engineered to convert attention into measurable revenue.",
    icon: TrendingUp,
    deliverables: ["Meta Ads Funnels", "A/B Testing Strategies", "Retargeting Frameworks"],
    color: "from-purple-500 to-pink-500"
  },
  {
    id: "strat",
    title: "Brand Strategy",
    description: "Creative direction and editorial positioning to build premium brand value.",
    icon: Compass,
    deliverables: ["Market Competitor Audits", "Creative Direction", "Positioning Maps"],
    color: "from-cyan-400 to-blue-500"
  },
  {
    id: "meta",
    title: "Meta Advertising",
    description: "Highly optimized scaling systems within Meta Ads Manager utilizing custom audiences.",
    icon: Target,
    deliverables: ["Pixel / CAPI Integration", "Custom Lookalike Audits", "ROAS Scaling"],
    color: "from-blue-600 to-indigo-500"
  },
  {
    id: "design",
    title: "Graphic Design Direction",
    description: "Directing the production of premium visual layouts and brand consistency guides.",
    icon: PenTool,
    deliverables: ["Canva Workspaces", "Layout Vector Briefs", "Brand Assets"],
    color: "from-pink-500 to-red-400"
  },
  {
    id: "video",
    title: "Video & Reel Strategy",
    description: "High-retention video strategies to capture organic reach and algorithm attention.",
    icon: Video,
    deliverables: ["Scripting LLM Chains", "CapCut Video Production", "Hook Testing"],
    color: "from-purple-600 to-blue-500"
  },
  {
    id: "web",
    title: "Website & SEO Audit",
    description: "Search engine presence optimization and Google Business Profile scaling.",
    icon: Globe,
    deliverables: ["GBP Optimization", "On-Page SEO Audits", "WordPress Management"],
    color: "from-green-500 to-teal-400"
  },
  {
    id: "ai",
    title: "AI Automation & CRM",
    description: "Streamlining operations and workflow speed using advanced API and CRM tools.",
    icon: Cpu,
    deliverables: ["ChatGPT Prompts", "ClickUp Workflow setup", "CRM Trigger Flow"],
    color: "from-teal-400 to-blue-600"
  }
];

export default function Services() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section id="services" className="relative w-full py-20 px-4 md:px-8 bg-[#040612] overflow-hidden select-none border-b border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-blue-400 text-xs font-subheading tracking-widest uppercase mb-4">
            <Sparkles size={13} className="text-blue-400 animate-pulse" /> CORE EXPERTISE
          </div>
          <h3 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
            High-Impact Marketing Services
          </h3>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {servicesList.map((service) => {
            const Icon = service.icon;
            const isHovered = hoveredCard === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredCard(service.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="glass-panel p-3 rounded-2xl border border-white/5 bg-slate-950/20 hover:bg-slate-950/40 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 relative flex flex-col justify-start group overflow-hidden h-[250px]"
              >
                {/* Custom SVG Glowing border trace on hover */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none stroke-current text-blue-500/0 group-hover:text-blue-500/60 transition-colors duration-500"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="0.5"
                    y="0.5"
                    width="99.5%"
                    height="99.5%"
                    rx="16"
                    className="stroke-[1.5]"
                    style={{
                      strokeDasharray: "1000",
                      strokeDashoffset: isHovered ? "0" : "1000",
                      transition: "stroke-dashoffset 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)"
                    }}
                  />
                </svg>

                {/* Top Half */}
                <div>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${service.color} p-[1px] mb-5 shadow-lg group-hover:scale-105 transition-transform duration-300`}>
                    <div className="w-full h-full rounded-xl bg-[#050816] flex items-center justify-center text-white">
                      <Icon size={18} />
                    </div>
                  </div>

                  <h4 className="font-heading text-base font-bold text-white mb-2 leading-tight group-hover:text-blue-400 transition-colors duration-300">
                    {service.title}
                  </h4>
                  <p className="font-subheading text-[11px] text-slate-400 leading-normal mb-4">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Deliverables */}
                <div className="space-y-1.5 border-t border-white/5 pt-4">
                  {service.deliverables.map((del, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-[9px] font-subheading text-slate-300">
                      <span className="w-1 h-1 rounded-full bg-blue-400" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
