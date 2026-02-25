import React, { useState } from 'react';
import { Search, Filter, Download, AlertTriangle, Info, CheckCircle, ShieldAlert } from 'lucide-react';
import { useApp } from '../../AppContext';
import { GlassCard, Badge } from '../ui/Common';
import { motion } from 'motion/react';

const Logs: React.FC = () => {
  const { logs } = useApp();
  const [filter, setFilter] = useState<'All' | 'Info' | 'Warning' | 'Critical'>('All');
  const [search, setSearch] = useState('');

  const filteredLogs = logs.filter(log => {
    const matchesFilter = filter === 'All' || log.level === filter;
    const matchesSearch = log.message.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Logs & Incidents</h2>
          <p className="text-slate-400 mt-1">System audit trail and AI incident management</p>
        </div>
        <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-xl font-bold transition-all border border-white/10">
          <Download className="w-5 h-5" />
          Export JSON
        </button>
      </header>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search logs..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-brand-blue/50 transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
           {['All', 'Info', 'Warning', 'Critical'].map((f) => (
             <button
               key={f}
               onClick={() => setFilter(f as any)}
               className={cn(
                 "px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border",
                 filter === f ? "bg-brand-blue/20 border-brand-blue/50 text-brand-blue" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
               )}
             >
               {f}
             </button>
           ))}
        </div>
      </div>

      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/5">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Level</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Timestamp</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Message</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">AI Confidence</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Auto-Fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {log.level === 'Info' && <Info className="w-4 h-4 text-brand-blue" />}
                      {log.level === 'Warning' && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                      {log.level === 'Critical' && <ShieldAlert className="w-4 h-4 text-rose-500" />}
                      <span className={cn(
                        "text-xs font-bold",
                        log.level === 'Info' && "text-brand-blue",
                        log.level === 'Warning' && "text-amber-500",
                        log.level === 'Critical' && "text-rose-500",
                      )}>{log.level}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-400 font-mono">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-200">{log.message}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-cyan" style={{ width: `${log.confidence}%` }} />
                       </div>
                       <span className="text-[10px] font-bold text-slate-400">{log.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {log.autoFixed ? (
                      <div className="flex items-center gap-1 text-emerald-500">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-[10px] font-bold uppercase">Resolved</span>
                      </div>
                    ) : (
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Pending</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredLogs.length === 0 && (
          <div className="py-20 text-center">
             <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">No logs found matching criteria</p>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

import { cn } from '../../utils/cn';

export default Logs;
