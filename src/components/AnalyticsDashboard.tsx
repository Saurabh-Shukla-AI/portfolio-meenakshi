import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { TrendingUp, Users, ArrowUpRight, DollarSign, Target, BarChart2, PieChart as PieIcon, RefreshCw } from "lucide-react";

// Growth Data
const growthData = [
  { name: "Jan", Organic: 12000, Paid: 5000 },
  { name: "Feb", Organic: 19000, Paid: 12000 },
  { name: "Mar", Organic: 26000, Paid: 18000 },
  { name: "Apr", Organic: 38000, Paid: 29000 },
  { name: "May", Organic: 51000, Paid: 45000 },
  { name: "Jun", Organic: 68000, Paid: 59000 }
];

// Ads Data
const adsPerformance = [
  { campaign: "Luxury Perfume", CTR: 4.8, ROAS: 5.4, Cost: 2400 },
  { campaign: "Fashion Apparel", CTR: 3.9, ROAS: 4.2, Cost: 3800 },
  { campaign: "Real Estate Leads", CTR: 2.7, ROAS: 3.8, Cost: 5100 },
  { campaign: "Wellness Wellness", CTR: 4.2, ROAS: 4.9, Cost: 1900 },
  { campaign: "Tech AI SaaS", CTR: 3.1, ROAS: 4.5, Cost: 3200 }
];

// Channels Data
const channelDistribution = [
  { name: "Meta Ads (FB/IG)", value: 45, color: "#3B82F6" },
  { name: "Organic Instagram", value: 25, color: "#8B5CF6" },
  { name: "LinkedIn Professional", value: 15, color: "#06B6D4" },
  { name: "Pinterest/YouTube", value: 15, color: "#10B981" }
];

export default function AnalyticsDashboard() {
  const [activeTab, setActiveTab] = useState<"growth" | "ads" | "channels">("growth");
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const formatNumber = (num: number) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + "k";
    return num.toString();
  };

  return (
    <div className="glass-panel rounded-2xl border border-white/5 bg-white/5 p-4 md:p-6 w-full max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
      {/* Background glow lines */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <h3 className="font-heading text-lg font-bold tracking-wide text-white">
              Live Performance Campaign Center
            </h3>
          </div>
          <p className="font-subheading text-xs text-slate-400 mt-1">
            Aggregated marketing accounts data // Last updated 5m ago
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-black/5 p-1 rounded-lg border border-white/5 text-xs font-subheading">
          <button
            onClick={() => setActiveTab("growth")}
            className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
              activeTab === "growth" ? "bg-blue-500 text-white font-medium" : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Users size={13} /> Audience Growth
            </span>
          </button>
          <button
            onClick={() => setActiveTab("ads")}
            className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
              activeTab === "ads" ? "bg-blue-500 text-white font-medium" : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-1.5">
              <BarChart2 size={13} /> Meta Ad ROAS
            </span>
          </button>
          <button
            onClick={() => setActiveTab("channels")}
            className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
              activeTab === "channels" ? "bg-blue-500 text-white font-medium" : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-1.5">
              <PieIcon size={13} /> Channel Share
            </span>
          </button>
        </div>
      </div>

      {/* Grid of Key Stats Indicators */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { id: "impressions", title: "Total Impressions", val: "14.2M", diff: "+28%", icon: TrendingUp, color: "text-blue-400" },
          { id: "leads", title: "CPL (Avg Cost/Lead)", val: "$1.42", diff: "-18%", icon: DollarSign, color: "text-green-400" },
          { id: "roas", title: "Meta Ads ROAS", val: "4.82x", diff: "+15%", icon: ArrowUpRight, color: "text-purple-400" },
          { id: "ctr", title: "Click-Through Rate", val: "3.84%", diff: "+12%", icon: Target, color: "text-cyan-400" }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="glass-panel p-3.5 rounded-xl border border-white/5 transition-all duration-300 relative group overflow-hidden"
              style={{
                boxShadow: hoveredCard === item.id ? "0 0 20px rgba(59, 130, 246, 0.1)" : ""
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="flex justify-between items-start text-slate-400 text-xs font-subheading">
                <span>{item.title}</span>
                <Icon size={14} className={item.color} />
              </div>
              <div className="flex justify-between items-end mt-2">
                <span className="font-numbers text-xl font-bold text-white tracking-tight">{item.val}</span>
                <span className={`text-[10px] font-numbers font-medium ${
                  item.diff.startsWith("+") ? "text-green-400" : "text-blue-400"
                }`}>
                  {item.diff}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Chart Container */}
      <div className="h-[280px] w-full flex items-center justify-center font-subheading text-sm">
        {activeTab === "growth" && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={growthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorOrganic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPaid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} tickFormatter={formatNumber} />
              <Tooltip
                contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }}
                labelStyle={{ color: "#ffffff", fontWeight: "bold" }}
              />
              <Area type="monotone" dataKey="Organic" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorOrganic)" />
              <Area type="monotone" dataKey="Paid" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#colorPaid)" />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {activeTab === "ads" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={adsPerformance} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="campaign" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }}
              />
              <Bar dataKey="ROAS" fill="#3B82F6" radius={[4, 4, 0, 0]}>
                {adsPerformance.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={index % 2 === 0 ? "#3B82F6" : "#8B5CF6"} />
                ))}
              </Bar>
              <Bar dataKey="CTR" fill="#06B6D4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {activeTab === "channels" && (
          <div className="flex flex-col md:flex-row items-center justify-around w-full h-full">
            <div className="w-[180px] h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={channelDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {channelDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Chart Legends */}
            <div className="flex flex-col gap-2 mt-4 md:mt-0">
              {channelDistribution.map((c) => (
                <div key={c.name} className="flex items-center gap-3 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="font-medium text-white">{c.name}</span>
                  <span className="font-numbers text-slate-400 font-bold ml-auto">{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Meta Metrics */}
      <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-3 border-t border-white/5 pt-4 text-xs font-subheading text-slate-400">
        <div className="flex items-center gap-2">
          <RefreshCw size={12} className="animate-spin text-blue-400" />
          <span>Syncing Meta Ads API & Google Analytics 4</span>
        </div>
        <div className="flex gap-4">
          <span>Avg CPM: <strong className="text-white">$4.85</strong></span>
          <span>Avg CPC: <strong className="text-white">$0.32</strong></span>
          <span>Budget: <strong className="text-white">Active</strong></span>
        </div>
      </div>
    </div>
  );
}
