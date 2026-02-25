import React from 'react';
import { Cpu, Brain, ShieldCheck, Zap, Activity, Layers } from 'lucide-react';
import { useApp } from '../../AppContext';
import { GlassCard, Badge } from '../ui/Common';
import { motion } from 'motion/react';

const AIEngine: React.FC = () => {
  const { metrics } = useApp();

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">AI Engine</h2>
          <p className="text-slate-400 mt-1">Neural sync optimization and conflict resolution</p>
        </div>
        <div className="flex gap-3">
           <Badge variant="success">Model: SB-v4-Turbo</Badge>
           <Badge variant="info">GPU Accelerated</Badge>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <svg width="100%" height="100%" viewBox="0 0 800 400">
                <defs>
                   <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
                   </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
             </svg>
          </div>
          
          <div className="relative z-10">
            <h3 className="font-bold text-xl mb-8 flex items-center gap-3">
              <Brain className="text-brand-cyan w-6 h-6" />
              Neural Network Activity
            </h3>
            
            <div className="flex justify-between items-center h-48 px-12">
               {[1, 2, 3, 4, 5].map((layer, i) => (
                 <div key={i} className="flex flex-col gap-4">
                    {[1, 2, 3].map((node, j) => (
                      <motion.div 
                        key={j}
                        className="w-4 h-4 rounded-full bg-brand-cyan/20 border border-brand-cyan/40"
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.4, 1, 0.4],
                          boxShadow: ["0 0 0px #06b6d4", "0 0 10px #06b6d4", "0 0 0px #06b6d4"]
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity, 
                          delay: (i + j) * 0.2 
                        }}
                      />
                    ))}
                 </div>
               ))}
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8">
               <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Inference Speed</p>
                  <p className="text-lg font-mono font-bold text-white">12.4ms</p>
               </div>
               <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Batch Size</p>
                  <p className="text-lg font-mono font-bold text-white">512 ops</p>
               </div>
               <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Accuracy</p>
                  <p className="text-lg font-mono font-bold text-white">99.98%</p>
               </div>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard>
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <ShieldCheck className="text-emerald-500 w-5 h-5" />
              Conflict Resolution
            </h3>
            <div className="space-y-4">
               <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Auto-resolved today</span>
                  <span className="text-sm font-bold text-white">1,245</span>
               </div>
               <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Manual review req.</span>
                  <span className="text-sm font-bold text-rose-500">2</span>
               </div>
               <div className="pt-4 border-t border-white/5">
                  <button className="w-full py-2 rounded-lg bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-wider hover:bg-brand-blue/20 transition-all">
                    Review Conflicts
                  </button>
               </div>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Zap className="text-amber-500 w-5 h-5" />
              Anomaly Detection
            </h3>
            <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10 flex items-center gap-3">
               <Activity className="w-4 h-4 text-emerald-500" />
               <span className="text-xs text-emerald-200">No anomalies detected in last 6h</span>
            </div>
          </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <AIFeatureCard icon={Layers} title="Schema Mapping" description="Auto-detects and maps complex data structures between platforms." />
         <AIFeatureCard icon={ShieldCheck} title="Data Sanitization" description="Cleans and normalizes data before sync to prevent errors." />
         <AIFeatureCard icon={Cpu} title="Predictive Scaling" description="Scales infrastructure based on predicted data volume spikes." />
         <AIFeatureCard icon={Brain} title="Semantic Sync" description="Understands data context to resolve logical sync conflicts." />
      </div>
    </div>
  );
};

const AIFeatureCard: React.FC<{ icon: React.ElementType; title: string; description: string }> = ({ icon: Icon, title, description }) => (
  <GlassCard className="hover:bg-white/5">
    <Icon className="w-8 h-8 text-brand-blue mb-4" />
    <h4 className="font-bold text-white mb-2">{title}</h4>
    <p className="text-xs text-slate-400 leading-relaxed">{description}</p>
  </GlassCard>
);

export default AIEngine;
