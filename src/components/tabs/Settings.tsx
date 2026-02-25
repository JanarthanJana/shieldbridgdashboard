import React from 'react';
import { Settings as SettingsIcon, User, Shield, Bell, Moon, CreditCard, LogOut } from 'lucide-react';
import { GlassCard, Badge } from '../ui/Common';

const Settings: React.FC = () => {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Settings</h2>
          <p className="text-slate-400 mt-1">Configure your organization and personal preferences</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-2">
           <SettingsNavItem icon={User} label="General" active />
           <SettingsNavItem icon={Shield} label="Security" />
           <SettingsNavItem icon={Bell} label="Notifications" />
           <SettingsNavItem icon={Moon} label="Appearance" />
           <SettingsNavItem icon={CreditCard} label="Billing" />
           <div className="pt-4 mt-4 border-t border-white/5">
              <SettingsNavItem icon={LogOut} label="Sign Out" variant="danger" />
           </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
           <GlassCard>
              <h3 className="font-bold text-lg mb-6">Organization Profile</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Organization Name</label>
                    <input type="text" defaultValue="ShieldBridg Enterprise" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-brand-blue/50" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Primary Contact Email</label>
                    <input type="email" defaultValue="admin@shieldbridg.ai" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-brand-blue/50" />
                 </div>
              </div>
              <div className="mt-8 flex justify-end">
                 <button className="bg-brand-blue text-white px-8 py-3 rounded-xl font-bold glow-blue transition-all">Save Changes</button>
              </div>
           </GlassCard>

           <GlassCard>
              <h3 className="font-bold text-lg mb-6">Plan & Usage</h3>
              <div className="p-6 rounded-2xl bg-brand-blue/5 border border-brand-blue/20 flex flex-col md:flex-row justify-between items-center gap-6">
                 <div>
                    <Badge variant="info">Enterprise Plan</Badge>
                    <h4 className="text-2xl font-bold text-white mt-2">Unlimited Syncs</h4>
                    <p className="text-sm text-slate-400 mt-1">Your next billing date is March 15, 2026.</p>
                 </div>
                 <button className="bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-xl font-bold border border-white/10 transition-all">
                    Manage Billing
                 </button>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                 <UsageStat label="Data Processed" value="4.2 TB" limit="10 TB" />
                 <UsageStat label="API Calls" value="1.2M" limit="5M" />
                 <UsageStat label="Active Users" value="12" limit="50" />
              </div>
           </GlassCard>

           <GlassCard>
              <h3 className="font-bold text-lg mb-6">Security Settings</h3>
              <div className="space-y-4">
                 <SecurityToggle label="Two-Factor Authentication" description="Add an extra layer of security to your account." enabled />
                 <SecurityToggle label="Single Sign-On (SSO)" description="Allow users to sign in with your corporate identity provider." enabled={false} />
                 <SecurityToggle label="API Key Rotation" description="Automatically rotate API keys every 90 days." enabled />
              </div>
           </GlassCard>
        </div>
      </div>
    </div>
  );
};

const SettingsNavItem: React.FC<{ icon: React.ElementType; label: string; active?: boolean; variant?: 'default' | 'danger' }> = ({ icon: Icon, label, active, variant = 'default' }) => (
  <button className={cn(
    "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm",
    active ? "bg-brand-blue/10 text-brand-blue" : "text-slate-400 hover:text-white hover:bg-white/5",
    variant === 'danger' && "text-rose-500 hover:bg-rose-500/10 hover:text-rose-500"
  )}>
    <Icon className="w-5 h-5" />
    {label}
  </button>
);

const UsageStat: React.FC<{ label: string; value: string; limit: string }> = ({ label, value, limit }) => (
  <div className="space-y-2">
     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</p>
     <p className="text-lg font-bold text-white">{value}</p>
     <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-brand-blue" style={{ width: '42%' }} />
     </div>
     <p className="text-[10px] text-slate-500">Limit: {limit}</p>
  </div>
);

const SecurityToggle: React.FC<{ label: string; description: string; enabled: boolean }> = ({ label, description, enabled }) => (
  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
     <div>
        <h4 className="text-sm font-bold text-white">{label}</h4>
        <p className="text-xs text-slate-400">{description}</p>
     </div>
     <div className={cn("w-12 h-6 rounded-full relative cursor-pointer transition-all duration-300", enabled ? "bg-brand-blue" : "bg-white/10")}>
        <div className={cn("absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-all", enabled ? "translate-x-6" : "translate-x-0")} />
     </div>
  </div>
);

import { cn } from '../../utils/cn';

export default Settings;
