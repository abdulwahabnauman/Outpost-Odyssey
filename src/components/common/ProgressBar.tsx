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
  compact?: boolean;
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
  compact = false,
  statusColorOverride,
  tooltip,
}) => {
  const safeMax = Math.max(1, max);
  const percentage = Math.max(0, Math.min(100, (current / safeMax) * 100));
  const isCompact = compact || size === 'sm';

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
      bar: 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]',
      text: 'text-emerald-400',
      badge: 'bg-emerald-950/70 border-emerald-500/30 text-emerald-300',
      statusText: 'NOMINAL',
    },
    yellow: {
      bar: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.4)]',
      text: 'text-amber-400',
      badge: 'bg-amber-950/70 border-amber-500/30 text-amber-300',
      statusText: 'CAUTION',
    },
    orange: {
      bar: 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.4)]',
      text: 'text-orange-400',
      badge: 'bg-orange-950/70 border-orange-500/30 text-orange-300',
      statusText: 'CRITICAL',
    },
    red: {
      bar: 'bg-rose-500 animate-pulse shadow-[0_0_10px_rgba(244,63,94,0.6)]',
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
    <div className="w-full min-w-0 flex flex-col gap-1 overflow-hidden" title={tooltip}>
      {/* Header with label, value and trend */}
      <div className="flex items-center justify-between text-xs font-mono min-w-0 gap-1.5">
        <div className="flex items-center gap-1 font-medium text-slate-300 min-w-0 truncate">
          {icon && (
            <span className={`w-3.5 h-3.5 flex-shrink-0 ${colorStyles[status].text}`}>
              {icon}
            </span>
          )}
          <span className="truncate text-[11px] sm:text-xs">{label}</span>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          {/* Trend badge */}
          {showTrend && netChange !== undefined && (
            <span
              className={`inline-flex items-center text-[9px] sm:text-[10px] px-1 py-0.2 rounded font-semibold font-mono ${
                netChange > 0
                  ? 'text-emerald-400 bg-emerald-950/60'
                  : netChange < 0
                  ? 'text-rose-400 bg-rose-950/60'
                  : 'text-slate-400 bg-slate-800/60'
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
          <span className="font-semibold text-slate-200 text-[11px] sm:text-xs whitespace-nowrap">
            <span className={colorStyles[status].text}>{Math.round(current)}</span>
            {isCompact ? (
              <span className="text-slate-400 text-[10px] sm:text-[11px]">{unit}</span>
            ) : (
              <span className="text-slate-500 text-[11px]">/{max}{unit}</span>
            )}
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
