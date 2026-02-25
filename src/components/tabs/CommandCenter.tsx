import React from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  Zap, 
  Cpu, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight,
  Network,
  Shield
} from 'lucide-react';
import { useApp } from '../../AppContext';
import { GlassCard, Badge } from '../ui/Common';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const data = [
  { time: '00:00', val: 400 },
  { time: '04:00', val: 300 },
  { time: '08:00', val: 600 },
  { time: '12:00', val: 800 },
  { time: '16:00', val: 500 },
  { time: '20:00', val: 900 },
  { time: '23:59', val: 700 },
];

const CommandCenter: React.FC = () => {
  const { metrics, connections, pipelines } = useApp();

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Command Center</h2>
          <p className="text-slate-400 mt-1">Real-time AI synchronization engine status</p>
        </div>
        <div className="flex gap-4">
          <GlassCard className="py-2 px-4 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-semibold">System Optimal</span>
          </GlassCard>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Active Connections" 
          value={connections.length.toString()} 
          icon={Activity} 
          trend="+2" 
          trendType="up" 
        />
        <StatCard 
          label="Sync Throughput" 
          value={`${metrics.throughput}/s`} 
          icon={Zap} 
          trend="12%" 
          trendType="up" 
        />
        <StatCard 
          label="GPU Utilization" 
          value={`${Math.round(metrics.gpuUsage)}%`} 
          icon={Cpu} 
          trend="-3%" 
          trendType="down" 
        />
        <StatCard 
          label="Avg Latency" 
          value={`${metrics.latency}ms`} 
          icon={Clock} 
          trend="0.2ms" 
          trendType="down" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg">Throughput Trends</h3>
            <Badge variant="info">Live Data</Badge>
          </div>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                  itemStyle={{ color: '#3b82f6' }}
                />
                <Area type="monotone" dataKey="val" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVal)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col">
          <h3 className="font-bold text-lg mb-6">Network Topology</h3>
          <div className="flex-1 flex items-center justify-center relative">
             <svg width="200" height="200" viewBox="0 0 200 200" className="overflow-visible">
                {/* Central Node */}
                <circle cx="100" cy="100" r="30" fill="none" stroke="#3b82f6" strokeWidth="2" />
                <circle cx="100" cy="100" r="25" fill="#3b82f6" fillOpacity="0.2" />
                <Shield className="text-brand-blue w-8 h-8" x="84" y="84" />
                
                {/* Outer Nodes */}
                {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                  const x = 100 + 70 * Math.cos((angle * Math.PI) / 180);
                  const y = 100 + 70 * Math.sin((angle * Math.PI) / 180);
                  return (
                    <g key={i}>
                      <line 
                        x1="100" y1="100" x2={x} y2={y} 
                        stroke="#ffffff10" strokeWidth="1" 
                      />
                      <line 
                        x1="100" y1="100" x2={x} y2={y} 
                        stroke="#06b6d4" strokeWidth="2" 
                        className="animate-flow"
                      />
                      <circle cx={x} cy={y} r="8" fill="#070b14" stroke="#06b6d4" strokeWidth="1" />
                    </g>
                  );
                })}
             </svg>
             <div className="absolute bottom-0 w-full text-center">
                <p className="text-xs text-slate-400">Active Data Streams: <span className="text-brand-cyan font-bold">12</span></p>
             </div>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="font-bold text-lg mb-4">Live Activity</h3>
          <div className="space-y-4">
            {pipelines.map((p, i) => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className={cn("w-2 h-2 rounded-full", p.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500')} />
                  <div>
                    <p className="text-sm font-bold">{p.name}</p>
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider">{p.source} → {p.destination}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-mono text-brand-cyan">{p.recordsProcessed.toLocaleString()} records</p>
                  <p className="text-[10px] text-slate-500">Health: {p.health}%</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col justify-center items-center text-center">
          <div className="relative w-32 h-32 mb-4">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="#ffffff05" strokeWidth="8" />
              <circle 
                cx="50" cy="50" r="45" fill="none" stroke="#06b6d4" strokeWidth="8" 
                strokeDasharray={`${metrics.aiConfidence * 2.82} 282`}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-white">{Math.round(metrics.aiConfidence)}%</span>
            </div>
          </div>
          <h3 className="font-bold text-lg">AI Confidence Score</h3>
          <p className="text-sm text-slate-400 mt-2 max-w-[240px]">
            Current confidence level of the automated conflict resolution engine.
          </p>
        </GlassCard>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string; icon: React.ElementType; trend: string; trendType: 'up' | 'down' }> = ({ label, value, icon: Icon, trend, trendType }) => (
  <GlassCard className="relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
      <Icon className="w-12 h-12 text-brand-blue" />
    </div>
    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
    <div className="mt-2 flex items-baseline gap-2">
      <h4 className="text-2xl font-bold text-white">{value}</h4>
      <div className={cn("flex items-center text-[10px] font-bold", trendType === 'up' ? 'text-emerald-500' : 'text-rose-500')}>
        {trendType === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        {trend}
      </div>
    </div>
  </GlassCard>
);

export default CommandCenter;
