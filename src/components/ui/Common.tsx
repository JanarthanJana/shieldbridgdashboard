import React from 'react';
import { cn } from '../../utils/cn';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'blue' | 'cyan' | 'none';
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, glowColor = 'none' }) => {
  return (
    <div className={cn(
      "glass-card p-6 transition-all duration-300 hover:border-white/20",
      glowColor === 'blue' && "hover:glow-blue",
      glowColor === 'cyan' && "hover:glow-cyan",
      className
    )}>
      {children}
    </div>
  );
};

export const Badge: React.FC<{ children: React.ReactNode; variant?: 'success' | 'warning' | 'error' | 'info' }> = ({ children, variant = 'info' }) => {
  const variants = {
    success: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    error: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    info: "bg-brand-blue/10 text-brand-blue border-brand-blue/20",
  };

  return (
    <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border", variants[variant])}>
      {children}
    </span>
  );
};
