import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Share2, 
  GitBranch, 
  Zap, 
  Cpu, 
  Server, 
  FileText, 
  BarChart3, 
  Code2, 
  Settings,
  Shield
} from 'lucide-react';
import { useApp } from '../AppContext';
import { TabType } from '../types';
import { cn } from '../utils/cn';

const navItems: { id: TabType; label: string; icon: React.ElementType }[] = [
  { id: 'command-center', label: 'Command Center', icon: LayoutDashboard },
  { id: 'connections', label: 'Connections', icon: Share2 },
  { id: 'pipelines', label: 'Sync Pipelines', icon: GitBranch },
  { id: 'automation', label: 'Automation Rules', icon: Zap },
  { id: 'ai-engine', label: 'AI Engine', icon: Cpu },
  { id: 'infrastructure', label: 'Infrastructure', icon: Server },
  { id: 'logs', label: 'Logs & Incidents', icon: FileText },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'developers', label: 'API & Developers', icon: Code2 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  return (
    <div className="w-64 h-screen border-r border-white/5 bg-brand-navy/50 backdrop-blur-md flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-brand-blue flex items-center justify-center glow-blue">
          <Shield className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight text-white">ShieldBridg</h1>
          <p className="text-[10px] uppercase tracking-widest text-brand-cyan font-semibold">AI Data Sync</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative",
                isActive 
                  ? "bg-brand-blue/10 text-brand-blue" 
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute left-0 w-1 h-6 bg-brand-blue rounded-r-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon className={cn(
                "w-5 h-5 transition-transform duration-300",
                isActive ? "scale-110" : "group-hover:scale-110"
              )} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="glass-card p-4 bg-white/5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">System Online</span>
          </div>
          <p className="text-xs text-slate-400">v2.4.0-stable</p>
        </div>
      </div>
    </div>
  );
};
