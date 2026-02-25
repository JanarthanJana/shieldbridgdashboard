import React, { useState } from 'react';
import { Plus, Search, MoreVertical, Trash2, Edit3, ExternalLink } from 'lucide-react';
import { useApp } from '../../AppContext';
import { GlassCard, Badge } from '../ui/Common';
import { motion, AnimatePresence } from 'motion/react';

const Connections: React.FC = () => {
  const { connections, addConnection } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredConnections = connections.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Connections</h2>
          <p className="text-slate-400 mt-1">Manage your data sources and destinations</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-brand-blue hover:bg-brand-blue/80 text-white px-6 py-3 rounded-xl font-bold transition-all glow-blue"
        >
          <Plus className="w-5 h-5" />
          Add Integration
        </button>
      </header>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
        <input 
          type="text" 
          placeholder="Search connections..." 
          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-brand-blue/50 transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredConnections.map((conn) => (
            <motion.div
              key={conn.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <GlassCard className="group relative overflow-hidden">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                    <div className="w-8 h-8 bg-brand-blue/20 rounded-lg flex items-center justify-center">
                      <span className="text-brand-blue font-bold text-xs">{conn.name.charAt(0)}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant={conn.status === 'Connected' ? 'success' : 'error'}>{conn.status}</Badge>
                    <button className="text-slate-500 hover:text-white transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-white">{conn.name}</h3>
                <p className="text-xs text-slate-400 mb-6">{conn.type}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Last Sync: {conn.lastSync}</div>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg bg-white/5 hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-md glass-card p-8 bg-brand-navy border-white/10"
          >
            <h3 className="text-2xl font-bold text-white mb-2">New Integration</h3>
            <p className="text-slate-400 text-sm mb-6">Connect a new data source to ShieldBridg</p>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              addConnection({
                name: formData.get('name') as string,
                type: formData.get('type') as any,
                icon: 'default'
              });
              setIsModalOpen(false);
            }} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Platform Name</label>
                <input name="name" required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-brand-blue/50" placeholder="e.g. HubSpot CRM" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Platform Type</label>
                <select name="type" className="w-full bg-brand-navy border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-brand-blue/50">
                  <option value="CRM">CRM</option>
                  <option value="Accounting">Accounting</option>
                  <option value="E-commerce">E-commerce</option>
                  <option value="Spreadsheet">Spreadsheet</option>
                  <option value="Custom API">Custom API</option>
                </select>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-6 py-3 rounded-xl font-bold text-slate-400 hover:text-white hover:bg-white/5 transition-all">Cancel</button>
                <button type="submit" className="flex-1 bg-brand-blue text-white px-6 py-3 rounded-xl font-bold glow-blue transition-all">Connect</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Connections;
