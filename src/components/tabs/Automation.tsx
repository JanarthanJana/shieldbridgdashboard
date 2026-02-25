import React from 'react';
import { Zap, Plus, Trash2, Settings2, PlayCircle, History } from 'lucide-react';
import { useApp } from '../../AppContext';
import { GlassCard, Badge } from '../ui/Common';
import { motion } from 'motion/react';

const Automation: React.FC = () => {
  const { rules, toggleRule } = useApp();

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Automation Rules</h2>
          <p className="text-slate-400 mt-1">Define no-code logic for your data ecosystem</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-blue hover:bg-brand-blue/80 text-white px-6 py-3 rounded-xl font-bold transition-all glow-blue">
          <Plus className="w-5 h-5" />
          New Rule
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {rules.map((rule) => (
          <GlassCard key={rule.id} className="relative group">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center border", rule.active ? "bg-brand-blue/10 border-brand-blue/20 text-brand-blue" : "bg-white/5 border-white/10 text-slate-500")}>
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">{rule.name}</h3>
                  <Badge variant={rule.active ? 'success' : 'info'}>{rule.active ? 'Active' : 'Disabled'}</Badge>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div 
                  onClick={() => toggleRule(rule.id)}
                  className={cn("w-12 h-6 rounded-full relative cursor-pointer transition-all duration-300", rule.active ? "bg-brand-blue" : "bg-white/10")}
                >
                  <motion.div 
                    className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-lg"
                    animate={{ x: rule.active ? 24 : 0 }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[10px] font-bold text-slate-500 uppercase">IF</div>
                <p className="text-sm text-slate-300 font-mono">{rule.trigger}: {rule.condition}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[10px] font-bold text-slate-500 uppercase">THEN</div>
                <p className="text-sm text-slate-300 font-mono">{rule.action}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex gap-4">
                <button className="flex items-center gap-1 text-[10px] font-bold text-slate-500 hover:text-white uppercase tracking-wider transition-colors">
                  <History className="w-3 h-3" /> History
                </button>
                <button className="flex items-center gap-1 text-[10px] font-bold text-slate-500 hover:text-white uppercase tracking-wider transition-colors">
                  <Settings2 className="w-3 h-3" /> Configure
                </button>
              </div>
              <button className="text-slate-500 hover:text-rose-500 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="bg-gradient-to-br from-brand-blue/10 to-transparent border-brand-blue/20">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-2">Visual Rule Builder</h3>
            <p className="text-slate-400 text-sm mb-6">Drag and drop components to build complex multi-step automation workflows without writing a single line of code.</p>
            <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-xl font-bold transition-all border border-white/10">
              <PlayCircle className="w-5 h-5" />
              Open Designer
            </button>
          </div>
          <div className="w-full md:w-1/3 h-40 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 opacity-20">
                <svg width="100%" height="100%" viewBox="0 0 100 100">
                   <path d="M10 50 Q 50 10 90 50" fill="none" stroke="#3b82f6" strokeWidth="2" className="animate-flow" />
                   <rect x="5" y="40" width="20" height="20" rx="4" fill="#3b82f6" />
                   <rect x="75" y="40" width="20" height="20" rx="4" fill="#06b6d4" />
                </svg>
             </div>
             <span className="text-xs font-bold text-slate-500 uppercase tracking-widest relative z-10">Workflow Preview</span>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

import { cn } from '../../utils/cn';

export default Automation;
