import React from 'react';
import { Play, Pause, RefreshCw, Plus, ArrowRight, Activity, AlertCircle } from 'lucide-react';
import { useApp } from '../../AppContext';
import { GlassCard, Badge } from '../ui/Common';
import { motion } from 'motion/react';

const Pipelines: React.FC = () => {
  const { pipelines, togglePipeline } = useApp();

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Sync Pipelines</h2>
          <p className="text-slate-400 mt-1">Configure and monitor automated data flows</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-cyan hover:bg-brand-cyan/80 text-brand-navy px-6 py-3 rounded-xl font-bold transition-all glow-cyan">
          <Plus className="w-5 h-5" />
          Create Pipeline
        </button>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {pipelines.map((p) => (
          <GlassCard key={p.id} className="relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center gap-8">
              <div className="flex-1 flex items-center gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-2">
                    <span className="text-brand-blue font-bold">{p.source.charAt(0)}</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase">{p.source}</span>
                </div>
                
                <div className="flex-1 flex flex-col items-center justify-center px-4">
                  <div className="w-full h-1 bg-white/5 rounded-full relative overflow-hidden">
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-cyan"
                      animate={p.status === 'Active' ? { x: ['-100%', '100%'] } : { x: '0%' }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <Badge variant={p.status === 'Active' ? 'success' : 'warning'}>{p.status}</Badge>
                    <span className="text-[10px] text-slate-500 font-bold uppercase">{p.mode}</span>
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-2">
                    <span className="text-brand-cyan font-bold">{p.destination.charAt(0)}</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase">{p.destination}</span>
                </div>
              </div>

              <div className="lg:w-px lg:h-16 bg-white/10" />

              <div className="flex flex-wrap gap-8 items-center">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Processed</p>
                  <p className="text-xl font-mono font-bold text-white">{p.recordsProcessed.toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Errors</p>
                  <p className={cn("text-xl font-mono font-bold", p.errorCount > 0 ? "text-rose-500" : "text-emerald-500")}>
                    {p.errorCount}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Health</p>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-cyan" style={{ width: `${p.health}%` }} />
                    </div>
                    <span className="text-xs font-bold text-white">{p.health}%</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => togglePipeline(p.id)}
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all"
                >
                  {p.status === 'Active' ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </button>
                <button className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all">
                  <RefreshCw className="w-5 h-5" />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard>
          <div className="flex items-center gap-3 mb-4">
            <Activity className="text-brand-blue w-6 h-6" />
            <h3 className="font-bold text-lg">System Health</h3>
          </div>
          <p className="text-sm text-slate-400 mb-6">Overall pipeline health is optimal. 98.4% of all records synced successfully in the last 24 hours.</p>
          <div className="space-y-4">
             <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span className="text-slate-500">Resource Allocation</span>
                <span className="text-brand-blue">84%</span>
             </div>
             <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-brand-blue" style={{ width: '84%' }} />
             </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="text-rose-500 w-6 h-6" />
            <h3 className="font-bold text-lg">Recent Anomalies</h3>
          </div>
          <div className="space-y-3">
             <div className="p-3 rounded-lg bg-rose-500/5 border border-rose-500/10 flex justify-between items-center">
                <span className="text-xs text-rose-200">Rate limit exceeded: Shopify API</span>
                <span className="text-[10px] text-rose-500 font-bold">10m ago</span>
             </div>
             <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/10 flex justify-between items-center">
                <span className="text-xs text-amber-200">Schema mismatch: Salesforce Contact</span>
                <span className="text-[10px] text-amber-500 font-bold">1h ago</span>
             </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

import { cn } from '../../utils/cn';

export default Pipelines;
