import React from 'react';
import { Server, Database, Globe, Cpu, HardDrive, Activity } from 'lucide-react';
import { useApp } from '../../AppContext';
import { GlassCard, Badge } from '../ui/Common';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

const cpuData = [
  { time: '10:00', usage: 45 },
  { time: '10:05', usage: 52 },
  { time: '10:10', usage: 48 },
  { time: '10:15', usage: 70 },
  { time: '10:20', usage: 65 },
  { time: '10:25', usage: 58 },
  { time: '10:30', usage: 50 },
];

const Infrastructure: React.FC = () => {
  const { metrics } = useApp();

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Infrastructure</h2>
          <p className="text-slate-400 mt-1">Global cluster monitoring and resource management</p>
        </div>
        <div className="flex gap-3">
           <Badge variant="success">Cluster: US-EAST-1</Badge>
           <Badge variant="info">Nodes: 12 Active</Badge>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <Activity className="text-brand-blue w-5 h-5" />
              CPU Load Distribution
            </h3>
            <div className="flex gap-2">
               <button className="px-3 py-1 rounded-lg bg-white/5 text-[10px] font-bold text-white uppercase">1h</button>
               <button className="px-3 py-1 rounded-lg bg-brand-blue/20 text-[10px] font-bold text-brand-blue uppercase">24h</button>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cpuData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                />
                <Line type="monotone" dataKey="usage" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-bold text-lg mb-6">Resource Allocation</h3>
          <div className="space-y-6">
             <ResourceBar label="Memory Usage" value={68} color="blue" />
             <ResourceBar label="Storage Capacity" value={42} color="cyan" />
             <ResourceBar label="Network Bandwidth" value={89} color="emerald" />
             <ResourceBar label="GPU Compute" value={metrics.gpuUsage} color="amber" />
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         <ServerNode name="Node-01" region="US-East" status="Healthy" load={45} />
         <ServerNode name="Node-02" region="EU-West" status="Healthy" load={32} />
         <ServerNode name="Node-03" region="AP-South" status="Warning" load={88} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
           <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Globe className="text-brand-cyan w-5 h-5" />
              Global Latency Map
           </h3>
           <div className="h-48 bg-white/5 rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/map/800/400')] bg-cover grayscale" />
              <div className="relative z-10 flex gap-8">
                 <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">New York</p>
                    <p className="text-lg font-bold text-emerald-500">12ms</p>
                 </div>
                 <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">London</p>
                    <p className="text-lg font-bold text-emerald-500">24ms</p>
                 </div>
                 <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Tokyo</p>
                    <p className="text-lg font-bold text-amber-500">142ms</p>
                 </div>
              </div>
           </div>
        </GlassCard>

        <GlassCard>
           <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Database className="text-brand-blue w-5 h-5" />
              Database Health
           </h3>
           <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                 <p className="text-[10px] font-bold text-slate-500 uppercase">Read IOPS</p>
                 <p className="text-xl font-bold text-white">12.5k</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                 <p className="text-[10px] font-bold text-slate-500 uppercase">Write IOPS</p>
                 <p className="text-xl font-bold text-white">4.2k</p>
              </div>
           </div>
        </GlassCard>
      </div>
    </div>
  );
};

const ResourceBar: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
      <span className="text-slate-500">{label}</span>
      <span className={`text-brand-${color}`}>{Math.round(value)}%</span>
    </div>
    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
      <div className={`h-full bg-brand-${color}`} style={{ width: `${value}%` }} />
    </div>
  </div>
);

const ServerNode: React.FC<{ name: string; region: string; status: string; load: number }> = ({ name, region, status, load }) => (
  <GlassCard className="flex items-center gap-4">
    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center border", status === 'Healthy' ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500" : "bg-amber-500/10 border-amber-500/20 text-amber-500")}>
      <Server className="w-6 h-6" />
    </div>
    <div className="flex-1">
       <h4 className="font-bold text-white">{name}</h4>
       <p className="text-[10px] text-slate-500 uppercase font-bold">{region}</p>
    </div>
    <div className="text-right">
       <p className="text-xs font-bold text-white">{load}% Load</p>
       <Badge variant={status === 'Healthy' ? 'success' : 'warning'}>{status}</Badge>
    </div>
  </GlassCard>
);

import { cn } from '../../utils/cn';

export default Infrastructure;
