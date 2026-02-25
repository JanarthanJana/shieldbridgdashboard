import React, { useState } from 'react';
import { Code2, Key, Copy, Eye, EyeOff, Terminal, Webhook, Activity } from 'lucide-react';
import { GlassCard, Badge } from '../ui/Common';

const Developers: React.FC = () => {
  const [showKey, setShowKey] = useState(false);
  const apiKey = "sb_live_4f2a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1";

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">API & Developers</h2>
          <p className="text-slate-400 mt-1">Integrate ShieldBridg directly into your applications</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-blue hover:bg-brand-blue/80 text-white px-6 py-3 rounded-xl font-bold transition-all glow-blue">
          <Key className="w-5 h-5" />
          Generate New Key
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <Key className="text-brand-blue w-5 h-5" />
            API Keys
          </h3>
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
               <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Production Key</span>
                  <Badge variant="success">Active</Badge>
               </div>
               <div className="flex gap-2">
                  <div className="flex-1 bg-black/40 rounded-lg px-4 py-3 font-mono text-sm text-brand-cyan overflow-hidden whitespace-nowrap">
                    {showKey ? apiKey : "•".repeat(apiKey.length)}
                  </div>
                  <button 
                    onClick={() => setShowKey(!showKey)}
                    className="p-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 transition-all"
                  >
                    {showKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                  <button 
                    onClick={() => navigator.clipboard.writeText(apiKey)}
                    className="p-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 transition-all"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Rate Limit</p>
                  <p className="text-lg font-bold text-white">10,000 req/min</p>
               </div>
               <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Usage (24h)</p>
                  <p className="text-lg font-bold text-white">142,502 req</p>
               </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
           <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Webhook className="text-brand-cyan w-5 h-5" />
              Webhooks
           </h3>
           <p className="text-sm text-slate-400 mb-6">Receive real-time notifications when sync events occur.</p>
           <div className="space-y-4">
              <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5">
                 <span className="text-xs text-white">Sync Completed</span>
                 <div className="w-8 h-4 bg-brand-blue rounded-full relative">
                    <div className="absolute top-0.5 right-0.5 w-3 h-3 bg-white rounded-full" />
                 </div>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5">
                 <span className="text-xs text-white">Sync Failed</span>
                 <div className="w-8 h-4 bg-brand-blue rounded-full relative">
                    <div className="absolute top-0.5 right-0.5 w-3 h-3 bg-white rounded-full" />
                 </div>
              </div>
              <button className="w-full py-3 rounded-xl border border-dashed border-white/10 text-xs font-bold text-slate-500 uppercase tracking-widest hover:border-brand-blue hover:text-brand-blue transition-all mt-4">
                Add Webhook URL
              </button>
           </div>
        </GlassCard>
      </div>

      <GlassCard>
         <div className="flex items-center gap-3 mb-6">
            <Terminal className="text-brand-blue w-6 h-6" />
            <h3 className="font-bold text-lg">Quick Start Guide</h3>
         </div>
         <div className="bg-black/40 rounded-xl p-6 font-mono text-sm overflow-x-auto">
            <pre className="text-brand-cyan">
{`# Install the ShieldBridg SDK
npm install @shieldbridg/sdk

# Initialize the client
import { ShieldBridg } from '@shieldbridg/sdk';

const client = new ShieldBridg({
  apiKey: 'YOUR_API_KEY'
});

# Trigger a manual sync
await client.pipelines.sync('pipeline_id');`}
            </pre>
         </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         <DevToolCard icon={Code2} title="API Reference" description="Explore our comprehensive REST API documentation." />
         <DevToolCard icon={Activity} title="System Status" description="Check real-time status of our API and global nodes." />
         <DevToolCard icon={Terminal} title="CLI Tool" description="Manage your pipelines directly from the command line." />
      </div>
    </div>
  );
};

const DevToolCard: React.FC<{ icon: React.ElementType; title: string; description: string }> = ({ icon: Icon, title, description }) => (
  <GlassCard className="hover:bg-white/5 cursor-pointer group">
    <div className="flex items-center gap-4">
       <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-brand-blue transition-colors">
          <Icon className="w-5 h-5" />
       </div>
       <div>
          <h4 className="font-bold text-white">{title}</h4>
          <p className="text-xs text-slate-500">{description}</p>
       </div>
    </div>
  </GlassCard>
);

export default Developers;
