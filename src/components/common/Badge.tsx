import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'orange' | 'emerald' | 'amber' | 'rose' | 'slate' | 'purple';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  pulse?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'cyan',
  size = 'md',
  icon,
  pulse = false,
}) => {
  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
  };

  const variantStyles = {
    cyan: 'bg-sky-950/80 text-sky-300 border border-sky-500/30',
    orange: 'bg-orange-950/80 text-orange-300 border border-orange-500/30',
    emerald: 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/30',
    amber: 'bg-amber-950/80 text-amber-300 border border-amber-500/30',
    rose: 'bg-rose-950/80 text-rose-300 border border-rose-500/30',
    purple: 'bg-purple-950/80 text-purple-300 border border-purple-500/30',
    slate: 'bg-slate-800 text-slate-300 border border-slate-700',
  };

  return (
    <span
      className={`inline-flex items-center font-mono font-medium rounded-full uppercase tracking-wider ${
        sizeStyles[size]
      } ${variantStyles[variant]}`}
    >
      {pulse && (
        <span className="relative flex h-2 w-2 mr-0.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-current" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
        </span>
      )}
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};

