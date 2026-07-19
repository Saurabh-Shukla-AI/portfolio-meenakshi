import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Layout, Type, Palette, Compass, Layers, Check, Calendar, Plus, Grid } from "lucide-react";

interface InstagramMockupProps {
  type: "instagram-post" | "instagram-feed" | "canva" | "meta-ads" | "notion";
  projectData?: {
    client: string;
    industry: string;
    platforms: string[];
    campaign?: string;
    metrics?: { label: string; val: string }[];
  };
}

export default function InstagramMockup({ type, projectData }: InstagramMockupProps) {
  const clientName = projectData?.client || "Kiswah Perfumes";
  const industry = projectData?.industry || "Luxury Perfumes";

  if (type === "instagram-post") {
    return (
      <div className="bg-slate-900/50 border border-white/10 rounded-xl overflow-hidden max-w-sm mx-auto shadow-2xl font-body text-xs text-white">
        {/* Post Header */}
        <div className="flex items-center justify-between p-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 p-[1.5px]">
              <div className="w-full h-full rounded-full bg-slate-900/50 flex items-center justify-center font-bold text-[10px] text-white">
                {clientName.substring(0, 2).toUpperCase()}
              </div>
            </div>
            <div>
              <div className="font-bold flex items-center gap-1">
                {clientName.replace(/\s+/g, "").toLowerCase()}
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 flex items-center justify-center text-[6px] font-black text-white">✓</span>
              </div>
              <p className="text-[10px] text-slate-400">Sponsored</p>
            </div>
          </div>
          <MoreHorizontal size={16} className="text-slate-400 cursor-pointer" />
        </div>

        {/* Post Creative image - Pure CSS Luxury Poster */}
        <div className="aspect-square w-full bg-gradient-to-br from-indigo-950 via-slate-950 to-purple-950 flex flex-col justify-between p-6 relative group overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl" />

          {/* Luxury Poster Branding */}
          <div className="flex justify-between items-start z-10">
            <span className="font-heading text-sm font-bold tracking-wider">{clientName.toUpperCase()}</span>
            <span className="text-[8px] uppercase tracking-widest text-slate-400">{industry}</span>
          </div>

          {/* Central Mockup Bottle / Design */}
          <div className="flex flex-col items-center justify-center my-auto z-10">
            <div className="w-20 h-36 bg-gradient-to-b from-white/20 to-white/5 border border-white/20 rounded-lg flex flex-col justify-between p-2 shadow-2xl relative">
              <div className="absolute inset-0 bg-blue-500/5 filter blur-md" />
              <div className="w-6 h-6 border border-white/20 rounded bg-black/10 mx-auto" />
              <div className="text-center font-heading text-[10px] font-bold tracking-wider leading-tight text-white mb-4">
                EAU DE<br/>PARFUM
              </div>
              <div className="h-0.5 w-8 bg-white/20 mx-auto" />
              <div className="text-[7px] text-slate-400 text-center tracking-widest uppercase">KISWAH</div>
            </div>
            <div className="font-heading text-lg font-medium tracking-tight text-white mt-4 text-center">
              The Essence of Luxury
            </div>
          </div>

          <div className="flex justify-between items-end z-10">
            <div>
              <p className="text-[8px] text-slate-400 uppercase">Shop Now</p>
              <h4 className="font-subheading text-[11px] font-bold text-white">Up to 20% Off Storewide</h4>
            </div>
            <button className="bg-slate-900/50 text-slate-950 font-bold px-3 py-1 rounded hover:bg-slate-200 transition-colors text-[10px]">
              Learn More
            </button>
          </div>
        </div>

        {/* Post Actions */}
        <div className="p-3">
          <div className="flex justify-between items-center mb-2.5">
            <div className="flex gap-4">
              <Heart size={18} className="cursor-pointer text-red-500 fill-current" />
              <MessageCircle size={18} className="cursor-pointer" />
              <Send size={18} className="cursor-pointer" />
            </div>
            <Bookmark size={18} className="cursor-pointer" />
          </div>

          {/* Post Metrics */}
          <p className="font-bold mb-1 text-[11px]">1,284 likes</p>
          <p className="leading-normal">
            <span className="font-bold mr-1.5">{clientName.replace(/\s+/g, "").toLowerCase()}</span>
            Unlock your unique signature scent. Crafted for the modern connoisseur, our new collection is now available online. ✨
          </p>
        </div>
      </div>
    );
  }

  if (type === "canva") {
    return (
      <div className="bg-[#18191b] border border-white/15 rounded-xl shadow-2xl flex flex-col h-[360px] text-white font-body overflow-hidden">
        {/* Canva Header */}
        <div className="bg-[#0f1011] px-4 py-2 border-b border-white/5 flex justify-between items-center text-xs">
          <div className="flex items-center gap-3">
            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 text-sm">
              Canva
            </span>
            <span className="text-[10px] bg-black/10 px-2 py-0.5 rounded text-slate-300">
              Editing: {clientName}_Social_Campaign.design
            </span>
          </div>
          <div className="flex gap-2">
            <span className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-2.5 py-1 rounded text-[10px] cursor-pointer">
              Export Creative
            </span>
          </div>
        </div>

        {/* Workspace Body */}
        <div className="flex flex-1 overflow-hidden">
          {/* Canva Sidebar Options */}
          <div className="w-14 bg-[#0f1011] border-r border-white/5 flex flex-col items-center py-4 gap-4 text-[9px] text-slate-400">
            <div className="flex flex-col items-center gap-1 cursor-pointer text-blue-400">
              <Layout size={16} /> Layouts
            </div>
            <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-white">
              <Compass size={16} /> Elements
            </div>
            <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-white">
              <Type size={16} /> Typography
            </div>
            <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-white">
              <Palette size={16} /> Palette
            </div>
            <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-white">
              <Layers size={16} /> Layers
            </div>
          </div>

          {/* Canva Elements Panel */}
          <div className="w-36 bg-[#1f2022] border-r border-white/5 p-3 flex flex-col gap-3">
            <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Brand Assets
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="aspect-square bg-slate-100 rounded border border-white/5 p-1 flex items-center justify-center text-[10px]">
                Logo
              </div>
              <div className="aspect-square bg-slate-100 rounded border border-white/5 p-1 flex items-center justify-center text-[10px]">
                Scent
              </div>
              <div className="aspect-square bg-slate-100 rounded border border-white/5 p-1 flex items-center justify-center text-[10px]">
                Typography
              </div>
              <div className="aspect-square bg-slate-100 rounded border border-white/5 p-1 flex items-center justify-center text-[10px]">
                Icons
              </div>
            </div>
          </div>

          {/* Canva Main Design Area */}
          <div className="flex-1 bg-[#101112] flex items-center justify-center p-4 relative">
            <div className="absolute top-2 left-2 text-[9px] text-slate-500">
              Canvas: 1080 x 1080 px
            </div>
            {/* The actual design item inside canvas */}
            <div className="w-56 aspect-square bg-[#0c0d12] border border-blue-500 rounded shadow-xl flex flex-col justify-between p-4 relative select-none cursor-move">
              {/* Canva Editor Resize Points */}
              <div className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-blue-500 border border-white rounded-full" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-blue-500 border border-white rounded-full" />
              <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-blue-500 border border-white rounded-full" />
              <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-blue-500 border border-white rounded-full" />

              {/* Poster content */}
              <div className="flex justify-between items-center text-[8px] text-slate-400">
                <span>{clientName.toUpperCase()}</span>
                <span>AUTUMN COLLECTION</span>
              </div>
              <div className="text-center my-auto">
                <span className="font-heading text-lg font-bold tracking-tight text-white block">
                  SCENT OF<br/>ELEGANCE
                </span>
                <span className="text-[7px] text-slate-400 block tracking-widest mt-1">
                  100% ORGANIC INGREDIENTS
                </span>
              </div>
              <div className="flex justify-between items-end">
                <div className="text-[7px] text-blue-400 border border-blue-400/30 px-1 py-0.5 rounded">
                  Active Layer
                </div>
                <div className="text-[8px] text-white font-bold bg-blue-500/20 px-2 py-0.5 rounded">
                  20% OFF
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "meta-ads") {
    return (
      <div className="bg-[#0f172a] border border-white/10 rounded-xl shadow-2xl p-4 text-white font-body overflow-x-auto w-full text-xs">
        {/* Meta Ads Manager Header */}
        <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-500" />
            <h4 className="font-bold text-sm">Meta Ads Manager</h4>
            <span className="text-[10px] text-slate-400">Account: Meenakshi_Performance_Growth</span>
          </div>
          <div className="flex gap-2">
            <span className="bg-green-500/20 text-green-400 px-2.5 py-0.5 rounded text-[10px] font-bold">
              ● Connected
            </span>
          </div>
        </div>

        {/* Meta Ads Manager Table Mockup */}
        <table className="w-full text-left border-collapse min-w-[500px]">
          <thead>
            <tr className="border-b border-white/5 text-slate-400 text-[10px] uppercase tracking-wider">
              <th className="py-2.5 px-2">Campaign Name</th>
              <th className="py-2.5 px-2">Delivery</th>
              <th className="py-2.5 px-2">Budget</th>
              <th className="py-2.5 px-2">Results (Leads)</th>
              <th className="py-2.5 px-2">Cost / Result</th>
              <th className="py-2.5 px-2">ROAS</th>
            </tr>
          </thead>
          <tbody>
            {[
              { name: "Kiswah Luxury Launch", status: "Active", budget: "$150/day", results: "1,248", cpl: "$1.12", roas: "5.4x" },
              { name: "AfroWema Conversions", status: "Active", budget: "$80/day", results: "892", cpl: "$1.45", roas: "4.2x" },
              { name: "Ayesha Mukri Leads", status: "Completed", budget: "$120/day", results: "604", cpl: "$1.82", roas: "3.9x" },
              { name: "Luxury Acres Scale", status: "Active", budget: "$300/day", results: "482", cpl: "$8.40", roas: "6.2x" },
              { name: "Famous Pets Re-targeting", status: "Active", budget: "$50/day", results: "520", cpl: "$0.92", roas: "4.8x" }
            ].map((row, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-black/5 transition-colors">
                <td className="py-3 px-2 font-medium flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded border-slate-700 bg-white" />
                  {row.name}
                </td>
                <td className="py-3 px-2">
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                    row.status === "Active" ? "bg-green-500/10 text-green-400" : "bg-slate-500/10 text-slate-400"
                  }`}>
                    {row.status}
                  </span>
                </td>
                <td className="py-3 px-2 font-numbers font-medium">{row.budget}</td>
                <td className="py-3 px-2 font-numbers">{row.results}</td>
                <td className="py-3 px-2 font-numbers text-green-400 font-medium">{row.cpl}</td>
                <td className="py-3 px-2 font-numbers text-blue-400 font-bold">{row.roas}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (type === "notion") {
    return (
      <div className="bg-[#191919] border border-white/10 rounded-xl shadow-2xl p-4 text-slate-300 font-body text-xs overflow-hidden h-[360px] flex flex-col">
        {/* Notion Header */}
        <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-white">Notion Workspace</span>
            <span className="text-[10px] text-slate-500">/ 📅 Content Planner & Approval Workflow</span>
          </div>
          <div className="flex gap-2 text-[10px] text-slate-400">
            <span className="flex items-center gap-1"><Grid size={12} /> Board View</span>
            <span className="flex items-center gap-1 font-bold text-white"><Calendar size={12} /> Calendar</span>
          </div>
        </div>

        {/* Notion Calendar Grid Layout */}
        <div className="grid grid-cols-5 gap-2 flex-1 overflow-y-auto">
          {[
            { day: "Mon", date: "15", title: "Perfume Launch Reel", client: "Kiswah", status: "Approved" },
            { day: "Tue", date: "16", title: "Fashion Carousel", client: "AfroWema", status: "In Review" },
            { day: "Wed", date: "17", title: "Real Estate Story Ad", client: "Luxury Acres", status: "Approved" },
            { day: "Thu", date: "18", title: "Beauty Trends Video", client: "Essentia", status: "Drafting" },
            { day: "Fri", date: "19", title: "SEO Optimization Post", client: "Catalyst", status: "Approved" }
          ].map((item, index) => (
            <div key={index} className="bg-[#202020] rounded border border-white/5 p-2 flex flex-col justify-between hover:border-white/10 transition-colors">
              <div>
                <div className="flex justify-between items-center text-[10px] text-slate-500 font-numbers mb-2">
                  <span>{item.day}</span>
                  <span className="font-bold">{item.date}</span>
                </div>
                <h5 className="font-bold text-white text-[11px] leading-tight mb-1">{item.title}</h5>
                <span className="text-[9px] bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded">
                  {item.client}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className={`text-[8px] px-1.5 py-0.5 rounded font-medium ${
                  item.status === "Approved" ? "bg-green-500/10 text-green-400" :
                  item.status === "In Review" ? "bg-amber-500/10 text-amber-400" : "bg-blue-500/10 text-blue-400"
                }`}>
                  {item.status}
                </span>
                <Check size={12} className={item.status === "Approved" ? "text-green-400" : "text-slate-400"} />
              </div>
            </div>
          ))}
          {/* Empty cells for calendar simulation */}
          {[20, 21, 22, 23, 24].map((num) => (
            <div key={num} className="bg-[#202020]/30 rounded border border-white/5 border-dashed p-2 flex flex-col justify-between opacity-50">
              <div className="flex justify-between items-center text-[10px] text-slate-500 font-numbers">
                <span>Next Week</span>
                <span>{num}</span>
              </div>
              <div className="flex justify-center items-center h-12 text-slate-400">
                <Plus size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Instagram Feed Layout
  return (
    <div className="grid grid-cols-3 gap-2 w-full max-w-md mx-auto">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <div key={i} className="aspect-square bg-gradient-to-tr from-slate-900 to-indigo-950 border border-white/5 rounded relative group overflow-hidden cursor-pointer hover:border-blue-500/30 transition-all">
          <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center text-white">
            <span className="font-heading text-[8px] tracking-wider text-slate-400">POST {i}</span>
            <span className="font-subheading text-[10px] font-bold mt-1 text-slate-200">Creative Grid</span>
            <span className="text-[7px] text-blue-400 mt-2">✨ Engagement</span>
          </div>
          <div className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Heart size={10} className="text-red-400 fill-current" />
          </div>
        </div>
      ))}
    </div>
  );
}
