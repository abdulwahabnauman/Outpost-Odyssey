import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

export interface ProgressBarProps {
  label: string;
  current: number;
  max: number;
  unit?: string;
  icon?: React.ReactNode;
  netChange?: number;
  showTrend?: boolean;
  size?: 'sm' | 'md' | 'lg';
  statusColorOverride?: 'green' | 'yellow' | 'orange' | 'red';
  tooltip?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  current,
  max,
  unit = 'u',
  icon,
  netChange,
  showTrend = true,
  size = 'md',
  statusColorOverride,
  tooltip,
}) => {
  const safeMax = Math.max(1, max);
  const percentage = Math.max(0, Math.min(100, (current / safeMax) * 100));

  // Determine health state based on percentage
  let status: 'green' | 'yellow' | 'orange' | 'red' = 'green';
  if (statusColorOverride) {
    status = statusColorOverride;
  } else {
    if (percentage <= 15) status = 'red';
    else if (percentage <= 35) status = 'orange';
    else if (percentage <= 60) status = 'yellow';
    else status = 'green';
  }

  const colorStyles = {
    green: {
      bar: 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]',
      text: 'text-emerald-400',
      badge: 'bg-emerald-950/70 border-emerald-500/30 text-emerald-300',
      statusText: 'NOMINAL',
    },
    yellow: {
      bar: 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]',
      text: 'text-amber-400',
      badge: 'bg-amber-950/70 border-amber-500/30 text-amber-300',
      statusText: 'CAUTION',
    },
    orange: {
      bar: 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]',
      text: 'text-orange-400',
      badge: 'bg-orange-950/70 border-orange-500/30 text-orange-300',
      statusText: 'CRITICAL',
    },
    red: {
      bar: 'bg-rose-500 animate-pulse shadow-[0_0_12px_rgba(244,63,94,0.7)]',
      text: 'text-rose-400',
      badge: 'bg-rose-950/80 border-rose-500/40 text-rose-300',
      statusText: 'EMERGENCY',
    },
  };

  const heightStyles = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-3.5',
  };

  return (
    <div className="w-full flex flex-col gap-1" title={tooltip}>
      {/* Header with label, value and trend */}
      <div className="flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-1.5 font-medium text-slate-300">
          {icon && <span className={`w-3.5 h-3.5 ${colorStyles[status].text}`}>{icon}</span>}
          <span>{label}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Trend badge */}
          {showTrend && netChange !== undefined && (
            <span
              className={`inline-flex items-center text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                netChange > 0
                  ? 'text-emerald-400 bg-emerald-950/50'
                  : netChange < 0
                  ? 'text-rose-400 bg-rose-950/50'
                  : 'text-slate-400 bg-slate-800/50'
              }`}
            >
              {netChange > 0 ? (
                <>
                  <ArrowUp className="w-2.5 h-2.5 mr-0.5" />+{netChange}
                </>
              ) : netChange < 0 ? (
                <>
                  <ArrowDown className="w-2.5 h-2.5 mr-0.5" />
                  {netChange}
                </>
              ) : (
                <>
                  <Minus className="w-2.5 h-2.5 mr-0.5" />0
                </>
              )}
            </span>
          )}

          {/* Current / Max values */}
          <span className="font-semibold text-slate-200">
            <span className={colorStyles[status].text}>{Math.round(current)}</span>
            <span className="text-slate-500 text-[11px]">/{max}{unit}</span>
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div className={`w-full bg-slate-900/90 rounded-full overflow-hidden border border-slate-800 ${heightStyles[size]}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorStyles[status].bar}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

