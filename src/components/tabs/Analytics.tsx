import React from 'react';
import { BarChart3, TrendingUp, Users, Zap, Calendar } from 'lucide-react';
import { GlassCard, Badge } from '../ui/Common';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Line, 
  Area, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';

const data = [
  { name: 'Mon', syncs: 4000, errors: 240, amt: 2400 },
  { name: 'Tue', syncs: 3000, errors: 139, amt: 2210 },
  { name: 'Wed', syncs: 2000, errors: 980, amt: 2290 },
  { name: 'Thu', syncs: 2780, errors: 390, amt: 2000 },
  { name: 'Fri', syncs: 1890, errors: 480, amt: 2181 },
  { name: 'Sat', syncs: 2390, errors: 380, amt: 2500 },
  { name: 'Sun', syncs: 3490, errors: 430, amt: 2100 },
];

const Analytics: React.FC = () => {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Analytics</h2>
          <p className="text-slate-400 mt-1">Deep insights into your data synchronization performance</p>
        </div>
        <div className="flex gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
           {['24h', '7d', '30d', '90d'].map((t) => (
             <button key={t} className={cn("px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all", t === '7d' ? "bg-brand-blue text-white" : "text-slate-400 hover:text-white")}>
               {t}
             </button>
           ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg">Sync Performance vs Errors</h3>
            <div className="flex gap-4">
               <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-brand-blue" />
                  <span className="text-xs text-slate-400">Syncs</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="text-xs text-slate-400">Errors</span>
               </div>
            </div>
          </div>
          <div className="h-full pb-12">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="syncs" fill="#3b82f6" fillOpacity={0.1} stroke="#3b82f6" strokeWidth={2} />
                <Bar dataKey="errors" barSize={20} fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard className="flex flex-col justify-center items-center text-center p-8">
             <div className="w-20 h-20 rounded-full bg-brand-blue/10 flex items-center justify-center mb-4 border border-brand-blue/20">
                <TrendingUp className="w-10 h-10 text-brand-blue" />
             </div>
             <h4 className="text-3xl font-bold text-white">94.2%</h4>
             <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Efficiency Score</p>
             <p className="text-xs text-slate-400 mt-4 leading-relaxed">Your workflows are performing 12% better than last week due to AI optimizations.</p>
          </GlassCard>

          <GlassCard>
             <h3 className="font-bold text-lg mb-4">Top Data Sources</h3>
             <div className="space-y-4">
                <SourceProgress label="Salesforce" value={75} color="blue" />
                <SourceProgress label="HubSpot" value={45} color="cyan" />
                <SourceProgress label="QuickBooks" value={30} color="emerald" />
             </div>
          </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <MetricCard icon={Users} label="Unique Records" value="1.2M" trend="+12%" />
         <MetricCard icon={Zap} label="API Requests" value="450k" trend="+5%" />
         <MetricCard icon={Calendar} label="Scheduled Jobs" value="124" trend="0%" />
         <MetricCard icon={BarChart3} label="Data Volume" value="4.2 TB" trend="+18%" />
      </div>
    </div>
  );
};

const SourceProgress: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-xs font-bold">
      <span className="text-slate-400">{label}</span>
      <span className="text-white">{value}%</span>
    </div>
    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
      <div className={`h-full bg-brand-${color}`} style={{ width: `${value}%` }} />
    </div>
  </div>
);

const MetricCard: React.FC<{ icon: React.ElementType; label: string; value: string; trend: string }> = ({ icon: Icon, label, value, trend }) => (
  <GlassCard className="flex items-center gap-4">
    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-brand-blue border border-white/10">
       <Icon className="w-5 h-5" />
    </div>
    <div>
       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</p>
       <div className="flex items-baseline gap-2">
          <h4 className="text-xl font-bold text-white">{value}</h4>
          <span className="text-[10px] font-bold text-emerald-500">{trend}</span>
       </div>
    </div>
  </GlassCard>
);

import { cn } from '../../utils/cn';

export default Analytics;
