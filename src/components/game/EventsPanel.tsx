import React from 'react';
import {
  AlertTriangle,
  Sun,
  Wind,
  Wrench,
  ThermometerSnowflake,
  Droplet,
  Sparkles,
  ShieldAlert,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { GameEvent } from '../../types/game';
import { Badge } from '../common/Badge';

export const EventsPanel: React.FC = () => {
  const { activeEvents } = useGameStore();

  const getEventIcon = (type: GameEvent['eventType']) => {
    switch (type) {
      case 'solar_storm':
        return <Sun className="w-4 h-4 text-amber-400" />;
      case 'dust_storm':
        return <Wind className="w-4 h-4 text-orange-400" />;
      case 'equipment_failure':
        return <Wrench className="w-4 h-4 text-rose-400" />;
      case 'extreme_temperature':
        return <ThermometerSnowflake className="w-4 h-4 text-sky-400" />;
      case 'water_leak':
        return <Droplet className="w-4 h-4 text-cyan-400" />;
      case 'scientific_discovery':
        return <Sparkles className="w-4 h-4 text-purple-400" />;
      default:
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
    }
  };

  const getSeverityBadge = (severity: GameEvent['severity']) => {
    switch (severity) {
      case 'critical':
        return <Badge variant="rose" size="sm" pulse>Critical</Badge>;
      case 'high':
        return <Badge variant="orange" size="sm">Severe</Badge>;
      case 'medium':
        return <Badge variant="amber" size="sm">Elevated</Badge>;
      case 'low':
        return <Badge variant="slate" size="sm">Notice</Badge>;
    }
  };

  if (activeEvents.length === 0) {
    return (
      <div className="p-4 rounded-xl bg-space-950/60 border border-slate-800/80 text-center font-mono">
        <div className="inline-flex p-2 rounded-full bg-emerald-950/50 text-emerald-400 border border-emerald-500/20 mb-2">
          <ShieldAlert className="w-4 h-4" />
        </div>
        <p className="text-xs font-semibold text-slate-200">Environmental Telemetry Quiet</p>
        <p className="text-[11px] text-slate-400 mt-0.5">
          No dangerous space weather or external anomalies detected.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {activeEvents.map((evt) => (
        <div
          key={evt.id}
          className="p-3.5 rounded-xl bg-space-950/80 border border-slate-800 hover:border-slate-700 transition-all space-y-2.5 shadow-md"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-black/40 border border-slate-800">
                {getEventIcon(evt.eventType)}
              </div>
              <div>
                <h5 className="font-display font-bold text-xs text-slate-100">{evt.title}</h5>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400 mt-0.5">
                  <Clock className="w-3 h-3" />
                  <span>{evt.remainingDays} day(s) remaining</span>
                </div>
              </div>
            </div>
            {getSeverityBadge(evt.severity)}
          </div>

          <p className="text-xs text-slate-300 font-sans leading-relaxed">{evt.description}</p>

          {/* NASA Context Note */}
          <div className="p-2 rounded-lg bg-sky-950/40 border border-sky-500/20 text-[11px] text-sky-300 font-sans">
            <strong>NASA Science:</strong> {evt.educationalContext}
            {evt.nasaDataReference?.url && (
              <a
                href={evt.nasaDataReference.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 text-sky-400 hover:underline ml-1"
              >
                <span>[Source]</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
