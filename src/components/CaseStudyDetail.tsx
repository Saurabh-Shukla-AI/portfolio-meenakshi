import { useState } from "react";
import { motion } from "framer-motion";
import { X, CheckCircle2, AlertTriangle, TrendingUp, Compass, Target, ArrowRight } from "lucide-react";
import InstagramMockup from "./InstagramMockup";

interface CaseStudyDetailProps {
  project: {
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
  };
  onClose: () => void;
}

export default function CaseStudyDetail({ project, onClose }: CaseStudyDetailProps) {
  const [sliderVal, setSliderVal] = useState(50); // For Before/After comparison

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/90 backdrop-blur-md p-4 md:p-8 flex items-center justify-center font-body text-white"
    >
      <motion.div
        initial={{ y: 50, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 50, scale: 0.95 }}
        transition={{ type: "spring", damping: 25, stiffness: 180 }}
        className="w-full max-w-5xl bg-[#090d16] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
      >
        {/* Left Side: Mockups and Metrics Visuals */}
        <div className="w-full md:w-[42%] bg-black/50 p-6 flex flex-col justify-between border-r border-white/5 overflow-y-auto">
          <div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] uppercase font-numbers bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/20 font-bold">
                {project.industry}
              </span>
              <span className="text-slate-400 text-xs font-subheading">Case Analysis</span>
            </div>

            <h3 className="font-heading text-2xl font-bold tracking-tight text-white mb-2 leading-tight">
              {project.title}
            </h3>
            <p className="font-subheading text-xs text-slate-400 mb-6">
              Managed on {project.platforms.join(" // ")}
            </p>

            {/* Campaign Live Mockup */}
            <div className="glass-panel border border-white/5 p-4 rounded-xl mb-6 bg-white/5">
              <h4 className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-3">
                Asset Mockup View
              </h4>
              <InstagramMockup type={project.mockupType} projectData={project} />
            </div>

            {/* Interactive Before/After Compare Slider */}
            <div className="glass-panel border border-white/5 p-4 rounded-xl mb-6 bg-white/5">
              <h4 className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-3">
                Creative Optimization (Before vs After)
              </h4>
              
              <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-white/10 select-none bg-slate-950">
                {/* Before Screen (Left) */}
                <div className="absolute inset-0 bg-red-950/20 flex flex-col justify-center p-4">
                  <div className="text-[9px] uppercase font-bold text-red-400 mb-1 flex items-center gap-1">
                    <AlertTriangle size={10} /> Original Creative
                  </div>
                  <p className="text-[10px] text-slate-400 line-through leading-tight">
                    Low-contrast default fonts, unaligned layouts, generic stock images, no CTA structure, CTR ~0.9%.
                  </p>
                </div>

                {/* After Screen (Right) - Clipped via CSS width */}
                <div
                  className="absolute inset-0 bg-[#0c1020] flex flex-col justify-center p-4 border-l border-blue-500/40"
                  style={{ left: `${sliderVal}%`, width: `${100 - sliderVal}%`, overflow: "hidden" }}
                >
                  <div className="min-w-[200px]">
                    <div className="text-[9px] uppercase font-bold text-green-400 mb-1 flex items-center gap-1">
                      <CheckCircle2 size={10} /> Re-engineered Asset
                    </div>
                    <p className="text-[10px] text-white leading-tight font-medium">
                      Premium brand typography, magnetic styling hierarchy, high-intent value messaging, CTR 3.8%+.
                    </p>
                  </div>
                </div>

                {/* Slider divider line and indicator */}
                <div
                  className="absolute top-0 bottom-0 w-[1px] bg-blue-500 pointer-events-none"
                  style={{ left: `${sliderVal}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-blue-600 border border-white flex items-center justify-center text-[8px] font-bold text-white shadow-lg">
                    ⇄
                  </div>
                </div>

                {/* Slider range input overlay */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderVal}
                  onChange={(e) => setSliderVal(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                />
              </div>
            </div>
          </div>

          {/* Metrics grids */}
          <div className="grid grid-cols-3 gap-3 border-t border-white/5 pt-4">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="text-center">
                <span className="block text-[9px] text-slate-400 uppercase">{m.label}</span>
                <span className="font-numbers text-sm font-bold text-white block mt-1">{m.val}</span>
                {m.trend && (
                  <span className="text-[8px] text-green-400 font-bold block mt-0.5">{m.trend}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Case Study Contents */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-heading text-lg font-bold text-slate-300">
                Performance Case Study
              </h4>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-black/5 border border-white/15 flex items-center justify-center hover:bg-black/10 transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            {/* Case Sections */}
            <div className="space-y-6 text-xs leading-relaxed text-slate-300">
              <div>
                <h5 className="font-heading font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5 text-[10px]">
                  <Compass size={12} className="text-blue-400" /> Executive Overview
                </h5>
                <p className="bg-black/5 border border-white/5 rounded-lg p-3">
                  {project.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-heading font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5 text-[10px]">
                    <AlertTriangle size={12} className="text-amber-400" /> The Challenge
                  </h5>
                  <p>{project.challenge}</p>
                </div>
                <div>
                  <h5 className="font-heading font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5 text-[10px]">
                    <Target size={12} className="text-green-400" /> The Goal
                  </h5>
                  <p>{project.goal}</p>
                </div>
              </div>

              <div>
                <h5 className="font-heading font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5 text-[10px]">
                  <CheckCircle2 size={12} className="text-purple-400" /> Strategic Approach
                </h5>
                <p>{project.strategy}</p>
              </div>

              <div>
                <h5 className="font-heading font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5 text-[10px]">
                  <TrendingUp size={12} className="text-cyan-400" /> Creative & Media Execution
                </h5>
                <p>{project.execution}</p>
              </div>

              <div className="border-t border-white/5 pt-4">
                <h5 className="font-heading font-bold text-white uppercase tracking-wider mb-2 text-[10px]">
                  💡 Key Growth Learnings
                </h5>
                <p>{project.learnings}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end gap-3 border-t border-white/5 pt-4">
            <button
              onClick={onClose}
              className="bg-blue-600 hover:bg-blue-700 text-white font-heading text-xs font-bold px-6 py-2.5 rounded-lg transition-colors flex items-center gap-2 cursor-pointer"
            >
              Close Case Study <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
