import { 
  PenTool, 
  MessageSquare, 
  Layout, 
  MonitorPlay, 
  BrainCircuit, 
  Search, 
  Mail, 
  LineChart, 
  Database, 
  Megaphone,
  Video
} from "lucide-react";

const tools = [
  { name: "Meta Business Suite", icon: <Megaphone /> },
  { name: "Google Analytics", icon: <LineChart /> },
  { name: "Google Ads", icon: <Search /> },
  { name: "Canva", icon: <Layout /> },
  { name: "Photoshop", icon: <PenTool /> },
  { name: "Premiere Pro", icon: <MonitorPlay /> },
  { name: "CapCut", icon: <Video /> },
  { name: "ChatGPT", icon: <BrainCircuit /> },
  { name: "Notion", icon: <Database /> },
  { name: "WordPress", icon: <Layout /> },
  { name: "Email Marketing", icon: <Mail /> },
  { name: "CRM", icon: <MessageSquare /> }
];

export default function ToolsSuite() {
  return (
    <section id="tools" className="relative w-full py-24 px-4 md:px-8 bg-[#02040a] overflow-hidden select-none border-b border-white/5">
      <div className="w-full max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Tech & <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">Tools Suite</span>
          </h2>
          <p className="font-subheading text-slate-400 max-w-2xl text-sm md:text-base">
            The professional software ecosystem I utilize to manage, design, analyze, and scale brands effectively.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {tools.map((tool, index) => (
            <div 
              key={index}
              className="glass-panel group flex flex-col items-center justify-center p-6 rounded-2xl border border-white/5 bg-slate-900/30 hover:bg-slate-800/80 hover:border-white/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300 mb-4">
                {tool.icon}
              </div>
              <span className="font-heading font-bold text-[11px] tracking-wider uppercase text-slate-400 group-hover:text-white transition-colors text-center">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
