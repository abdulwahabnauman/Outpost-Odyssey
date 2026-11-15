import React from 'react';
import { Terminal, ShieldAlert, CheckCircle, Info, AlertTriangle, Download } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';

export const MissionLog: React.FC = () => {
  const { dailyLogs, currentMission, currentDay, resources, activeEvents } = useGameStore();

  const handleExportBlackBox = () => {
    const telemetryData = {
      project: 'NASA Space Apps Challenge 2026 - Outpost Odyssey',
      missionName: currentMission?.name || 'Artemis Base Alpha',
      destination: currentMission?.destination || 'moon',
      solDay: currentDay,
      exportedAt: new Date().toISOString(),
      eclssTelemetry: {
        oxygen: resources.oxygen,
        water: resources.water,
        food: resources.food,
        power: resources.power,
        crewHealth: resources.crewHealth,
        radiationShield: resources.radiationShield,
        sciencePoints: resources.researchPoints.current,
        materialsSupplies: resources.supplies.current,
      },
      activeEventsCount: activeEvents.length,
      flightDataRecorderLogs: dailyLogs,
    };

    const blob = new Blob([JSON.stringify(telemetryData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Outpost_Odyssey_BlackBox_Sol${currentDay}_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getLogIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return <ShieldAlert className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />;
      case 'success':
        return <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />;
      default:
        return <Info className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />;
    }
  };

  const getLogColor = (type: string) => {
    switch (type) {
      case 'alert':
        return 'text-rose-300 bg-rose-950/20 border-rose-500/30';
      case 'warning':
        return 'text-amber-300 bg-amber-950/20 border-amber-500/30';
      case 'success':
        return 'text-emerald-300 bg-emerald-950/20 border-emerald-500/30';
      default:
        return 'text-slate-300 bg-slate-900/40 border-slate-800';
    }
  };

  return (
    <div className="p-3.5 rounded-2xl bg-space-950/90 border border-slate-800/80 space-y-2.5">
      <div className="flex items-center justify-between text-xs font-mono border-b border-slate-800/80 pb-2">
        <div className="flex items-center gap-2 text-slate-200 font-bold">
          <Terminal className="w-4 h-4 text-sky-400" />
          <span>Mission Operations Telemetry Log</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-500">{dailyLogs.length} Records</span>
          <button
            onClick={handleExportBlackBox}
            title="Export complete mission telemetry and flight recorder to JSON"
            className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-sky-950/60 hover:bg-sky-900/80 text-sky-300 border border-sky-800/50 transition-colors"
          >
            <Download className="w-3 h-3" />
            <span>Black Box (.json)</span>
          </button>
        </div>
      </div>

      <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1 font-mono text-xs">
        {dailyLogs.length === 0 ? (
          <p className="text-slate-500 text-center py-4">No logged events yet.</p>
        ) : (
          dailyLogs.map((log) => (
            <div
              key={log.id}
              className={`p-2 rounded-lg border flex items-start gap-2 ${getLogColor(log.type)}`}
            >
              <span className="mt-0.5">{getLogIcon(log.type)}</span>
              <div className="flex-1">
                <span className="text-[10px] font-bold opacity-75 mr-2">
                  [SOL {log.day}]
                </span>
                <span className="text-[11px] leading-relaxed">{log.message}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

