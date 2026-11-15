import React, { useState } from 'react';
import {
  Wind,
  Sun,
  BatteryCharging,
  Droplets,
  Sprout,
  ShieldAlert,
  Microscope,
  Radio,
  HeartPulse,
  Home,
  AlertTriangle,
  PowerOff,
  Zap,
  Sparkles,
  Search,
  CheckCircle2,
  X,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { BuildingState, BuildingType } from '../../types/game';
import { soundFx } from '../../services/audioService';

interface OutpostCanvasProps {
  onSelectBuilding: (building: BuildingState) => void;
  onOpenBuildMenu: () => void;
}

export const OutpostCanvas: React.FC<OutpostCanvasProps> = ({
  onSelectBuilding,
  onOpenBuildMenu,
}) => {
  const { destination, buildings, activeEvents } = useGameStore();
  const [hoveredBuilding, setHoveredBuilding] = useState<BuildingState | null>(null);
  const [scannedNodes, setScannedNodes] = useState<number[]>([]);
  const [discoveryNote, setDiscoveryNote] = useState<{ title: string; note: string; bonus: string } | null>(null);

  const isMars = destination === 'mars';
  const hasDustStorm = activeEvents.some((e) => !e.resolved && e.eventType === 'dust_storm');
  const hasSolarStorm = activeEvents.some((e) => !e.resolved && e.eventType === 'solar_storm');

  // Surface exploration anomalies based on NASA exploration data
  const explorationNodes = isMars
    ? [
        {
          id: 1,
          left: '18%',
          top: '46%',
          label: 'Jezero Delta Sediments',
          title: 'NASA Mars 2020: River Delta Sediments',
          note: 'Perseverance rover confirmed fine-grained mudstones deposited by an ancient Martian lake, ideal for preserving microscopic biosignatures.',
          bonus: '+10 Scientific Research Points',
        },
        {
          id: 2,
          left: '74%',
          top: '52%',
          label: 'Subsurface Lava Tube',
          title: 'Volcanic Lava Tube Shelter',
          note: 'Underground basalt lava tubes provide 100% protection from cosmic rays, solar flares, and micrometeoroids without heavy regolith bagging.',
          bonus: '+5 Construction Supplies',
        },
      ]
    : [
        {
          id: 1,
          left: '22%',
          top: '44%',
          label: 'Shackleton Ice Deposit',
          title: 'NASA LCROSS: Permanently Shadowed Water Ice',
          note: 'Deep craters at the Lunar South Pole never receive direct sunlight, preserving billions of tons of ancient comet water ice.',
          bonus: '+10 Scientific Research Points',
        },
        {
          id: 2,
          left: '70%',
          top: '48%',
          label: 'Titanium-rich Ilmenite Bed',
          title: 'Lunar Regolith Oxygen Extraction',
          note: 'Ilmenite (FeTiO₃) minerals can be heated in an ISRU reactor with hydrogen to release pure breathable oxygen gas.',
          bonus: '+5 Construction Supplies',
        },
      ];

  const handleScanNode = (node: (typeof explorationNodes)[0]) => {
    if (scannedNodes.includes(node.id)) return;
    soundFx.playResearchUnlock();
    setScannedNodes((prev) => [...prev, node.id]);
    setDiscoveryNote({ title: node.title, note: node.note, bonus: node.bonus });

    // Grant bonus to store resources
    useGameStore.setState((state) => {
      if (node.bonus.includes('Scientific')) {
        return {
          resources: {
            ...state.resources,
            researchPoints: {
              ...state.resources.researchPoints,
              current: state.resources.researchPoints.current + 10,
            },
          },
        };
      } else {
        return {
          resources: {
            ...state.resources,
            supplies: {
              ...state.resources.supplies,
              current: state.resources.supplies.current + 5,
            },
          },
        };
      }
    });
  };

  const getBuildingIcon = (type: BuildingType) => {
    switch (type) {
      case 'life_support':
        return <Wind className="w-5 h-5 text-sky-400" />;
      case 'solar_array':
        return <Sun className="w-5 h-5 text-amber-400" />;
      case 'battery_storage':
        return <BatteryCharging className="w-5 h-5 text-emerald-400" />;
      case 'water_recycler':
        return <Droplets className="w-5 h-5 text-cyan-400" />;
      case 'greenhouse':
        return <Sprout className="w-5 h-5 text-emerald-400" />;
      case 'radiation_shield':
        return <ShieldAlert className="w-5 h-5 text-purple-400" />;
      case 'research_lab':
        return <Microscope className="w-5 h-5 text-fuchsia-400" />;
      case 'comm_array':
        return <Radio className="w-5 h-5 text-indigo-400" />;
      case 'medical_bay':
        return <HeartPulse className="w-5 h-5 text-rose-400" />;
      case 'habitat_module':
        return <Home className="w-5 h-5 text-amber-300" />;
    }
  };

  return (
    <div className="relative w-full h-[380px] sm:h-[460px] rounded-2xl overflow-hidden border border-slate-800 bg-space-950 select-none shadow-2xl">
      {/* Dynamic Sky / Space Background */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          isMars
            ? hasDustStorm
              ? 'bg-gradient-to-b from-amber-950 via-stone-900 to-orange-950 opacity-95'
              : 'bg-gradient-to-b from-slate-950 via-stone-950 to-orange-950'
            : 'bg-gradient-to-b from-black via-space-950 to-slate-950'
        }`}
      >
        {/* Stars (Moon or clear Mars sky) */}
        {(!isMars || !hasDustStorm) && (
          <div className="absolute inset-0 opacity-70">
            <div className="absolute top-8 left-16 w-1 h-1 bg-white rounded-full animate-pulse" />
            <div className="absolute top-24 left-1/3 w-1.5 h-1.5 bg-sky-200 rounded-full opacity-80" />
            <div className="absolute top-12 right-1/4 w-1 h-1 bg-white rounded-full opacity-60" />
            <div className="absolute top-32 right-16 w-1.5 h-1.5 bg-amber-100 rounded-full opacity-90" />
            <div className="absolute top-44 left-1/4 w-1 h-1 bg-white rounded-full opacity-40" />
          </div>
        )}

        {/* Celestial Body in Sky: Earth for Moon, Phobos for Mars */}
        <div className="absolute top-8 right-10 flex flex-col items-center pointer-events-none">
          {isMars ? (
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-stone-700 border border-stone-500 shadow-[0_0_20px_rgba(214,211,209,0.3)] flex items-center justify-center text-[9px] font-mono text-stone-200">
                Phobos
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-700 via-sky-400 to-emerald-300 shadow-[0_0_25px_rgba(56,189,248,0.5)] border border-sky-300/60 relative overflow-hidden animate-pulse-slow">
                <div className="absolute inset-0 bg-white/20 rounded-full transform -rotate-45 translate-x-2" />
              </div>
              <span className="text-[10px] font-mono text-sky-300 mt-1 uppercase tracking-wider font-bold">
                Earth (384,400 km)
              </span>
            </div>
          )}
        </div>

        {/* Orbiting Station / Satellite Flyby */}
        <div className="absolute top-14 left-0 w-full overflow-hidden pointer-events-none opacity-60">
          <div className="inline-flex items-center gap-1.5 text-[9px] font-mono text-sky-300/80 animate-[float_8s_ease-in-out_infinite] translate-x-24">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
            <span>{isMars ? 'MRO Orbiter' : 'Lunar Gateway Station'} [ALT: 420km]</span>
          </div>
        </div>

        {/* Solar Radiation Storm Visual Aura */}
        {hasSolarStorm && (
          <div className="absolute inset-0 bg-gradient-to-b from-purple-600/15 via-transparent to-transparent animate-pulse pointer-events-none" />
        )}

        {/* Mars Dust Storm Particle Blur Overlay */}
        {isMars && hasDustStorm && (
          <div className="absolute inset-0 bg-orange-700/25 backdrop-blur-[1px] animate-pulse pointer-events-none" />
        )}
      </div>

      {/* Surface Terrain Curve (SVG) */}
      <svg
        className="absolute bottom-0 inset-x-0 w-full h-44 sm:h-56 pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1000 300"
      >
        <defs>
          <linearGradient id="lunarTerrain" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <linearGradient id="marsTerrain" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#431407" />
            <stop offset="100%" stopColor="#1a0604" />
          </linearGradient>
        </defs>
        {/* Background Ridge */}
        <path
          d={
            isMars
              ? 'M 0 120 Q 250 80 500 130 T 1000 100 L 1000 300 L 0 300 Z'
              : 'M 0 140 Q 200 90 450 150 T 1000 110 L 1000 300 L 0 300 Z'
          }
          fill={isMars ? '#2a0c06' : '#111827'}
          opacity="0.6"
        />
        {/* Foreground Terrain */}
        <path
          d={
            isMars
              ? 'M 0 180 Q 200 140 400 170 T 800 150 Q 900 160 1000 180 L 1000 300 L 0 300 Z'
              : 'M 0 190 Q 250 150 500 180 T 1000 170 L 1000 300 L 0 300 Z'
          }
          fill={isMars ? 'url(#marsTerrain)' : 'url(#lunarTerrain)'}
        />
      </svg>

      {/* Surface Exploration Anomalies (Interactive NASA Survey Points) */}
      {explorationNodes.map((node) => {
        const isScanned = scannedNodes.includes(node.id);
        return (
          <button
            key={node.id}
            onClick={() => handleScanNode(node)}
            style={{ left: node.left, top: node.top }}
            className={`absolute z-20 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono border backdrop-blur-md transition-all transform hover:scale-105 active:scale-95 ${
              isScanned
                ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300'
                : 'bg-space-900/90 border-sky-400/60 text-sky-200 animate-pulse shadow-sm'
            }`}
            title="Click to survey geological feature"
          >
            {isScanned ? (
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            ) : (
              <Search className="w-3 h-3 text-amber-400" />
            )}
            <span className="font-semibold">{node.label}</span>
          </button>
        );
      })}

      {/* Surface Autonomous Exploration Rover Animation on Terrain Ridge */}
      <div className="absolute top-[38%] left-[8%] z-10 pointer-events-none animate-[float_6s_ease-in-out_infinite]">
        <div className="flex items-center gap-1 bg-black/70 border border-slate-700/80 px-2 py-0.5 rounded-full text-[9px] font-mono text-slate-300 backdrop-blur-sm shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
          <span>{isMars ? 'Perseverance Rover' : 'VIPER Drill Rover'}</span>
        </div>
      </div>

      {/* Surface Details Status Bar */}
      <div className="hidden sm:flex absolute bottom-2 left-4 text-slate-500 font-mono text-[10px] items-center gap-2 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
        <span>Telemetry Stream Nominal • Subsurface Seismic Quiet</span>
      </div>

      {/* Outpost Buildings Interactive Grid on Terrain */}
      <div className="absolute inset-x-0 bottom-8 sm:bottom-12 max-w-5xl mx-auto px-4 z-10">
        <div className="flex flex-wrap items-end justify-center gap-2.5 sm:gap-4">
          {buildings.map((building) => {
            const isDamaged = building.health < 50;
            const isOffline = !building.enabled || building.health <= 0;

            return (
              <div
                key={building.id}
                onClick={() => {
                  soundFx.playClick();
                  onSelectBuilding(building);
                }}
                onMouseEnter={() => setHoveredBuilding(building)}
                onMouseLeave={() => setHoveredBuilding(null)}
                className={`group relative cursor-pointer flex flex-col items-center transition-all duration-200 transform hover:-translate-y-2 active:scale-95`}
              >
                {/* Building Status Ping Indicator */}
                <div className="absolute -top-3 right-0 z-20">
                  {isOffline ? (
                    <span className="p-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400">
                      <PowerOff className="w-3 h-3" />
                    </span>
                  ) : isDamaged ? (
                    <span className="p-0.5 rounded-full bg-rose-950 border border-rose-500 text-rose-400 animate-bounce">
                      <AlertTriangle className="w-3 h-3" />
                    </span>
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  )}
                </div>

                {/* Building Structural Visual Shell */}
                <div
                  className={`w-14 h-16 sm:w-20 sm:h-22 rounded-xl sm:rounded-2xl p-2 flex flex-col items-center justify-between border backdrop-blur-md transition-all shadow-lg ${
                    isOffline
                      ? 'bg-slate-900/60 border-slate-700 text-slate-500'
                      : isDamaged
                      ? 'bg-rose-950/60 border-rose-500/50 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.3)]'
                      : isMars
                      ? 'bg-stone-900/80 border-orange-500/30 text-orange-200 group-hover:border-orange-400 group-hover:shadow-[0_0_20px_rgba(251,146,60,0.3)]'
                      : 'bg-slate-900/80 border-sky-500/30 text-sky-200 group-hover:border-sky-400 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.3)]'
                  }`}
                >
                  {/* Top Level indicator */}
                  <div className="w-full flex items-center justify-between text-[10px] font-mono px-1">
                    <span className="font-bold text-slate-400">L{building.level}</span>
                    <span
                      className={`text-[9px] font-semibold ${
                        building.health > 70
                          ? 'text-emerald-400'
                          : building.health > 35
                          ? 'text-amber-400'
                          : 'text-rose-400'
                      }`}
                    >
                      {building.health}%
                    </span>
                  </div>

                  {/* Building Icon */}
                  <div className="p-1 sm:p-2 rounded-lg bg-black/40 group-hover:scale-110 transition-transform">
                    {getBuildingIcon(building.type)}
                  </div>

                  {/* Power Flow Indicator */}
                  <div className="w-full flex items-center justify-center gap-0.5 text-[9px] font-mono">
                    {building.powerProduction > 0 ? (
                      <span className="text-amber-400 flex items-center">
                        <Zap className="w-2.5 h-2.5 inline" />+{building.powerProduction}
                      </span>
                    ) : (
                      <span className="text-slate-400 flex items-center">
                        <Zap className="w-2.5 h-2.5 inline text-slate-500" />-{building.powerConsumption}
                      </span>
                    )}
                  </div>
                </div>

                {/* Building Name Label Below */}
                <span className="mt-1.5 text-[10px] sm:text-xs font-mono font-medium text-slate-300 text-center max-w-[70px] sm:max-w-[85px] truncate">
                  {building.name.split(' ')[0]}
                </span>
              </div>
            );
          })}

          {/* Construct New Building Slot Button */}
          <button
            onClick={() => {
              soundFx.playClick();
              onOpenBuildMenu();
            }}
            className="w-14 h-16 sm:w-20 sm:h-22 rounded-xl sm:rounded-2xl border-2 border-dashed border-sky-500/40 hover:border-sky-400 bg-sky-950/20 hover:bg-sky-900/30 flex flex-col items-center justify-center text-sky-400 transition-all hover:scale-105 active:scale-95 group"
          >
            <span className="text-xl font-bold group-hover:rotate-90 transition-transform">+</span>
            <span className="text-[10px] font-mono font-semibold uppercase mt-0.5">Build</span>
          </button>
        </div>
      </div>

      {/* Hover Info Tooltip */}
      {hoveredBuilding && (
        <div className="absolute top-4 left-4 z-30 p-3 rounded-xl bg-space-900/90 border border-sky-500/30 backdrop-blur-md max-w-xs text-xs font-mono animate-in fade-in">
          <div className="flex items-center justify-between text-slate-200 font-bold mb-1">
            <span>{hoveredBuilding.name}</span>
            <span className="text-sky-400">LVL {hoveredBuilding.level}</span>
          </div>
          <p className="text-[11px] text-slate-300 font-sans leading-tight mb-2">
            {hoveredBuilding.description}
          </p>
          <div className="flex items-center justify-between pt-1 border-t border-slate-800 text-[10px] text-slate-400">
            <span>Health: {hoveredBuilding.health}%</span>
            <span>Status: {hoveredBuilding.condition.toUpperCase()}</span>
          </div>
        </div>
      )}

      {/* Geological Discovery Card Popup */}
      {discoveryNote && (
        <div className="absolute top-4 right-4 z-40 p-3.5 rounded-xl bg-space-900/95 border border-sky-400/60 shadow-xl max-w-xs text-xs font-mono animate-in fade-in slide-in-from-top-2">
          <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-1.5 mb-1.5">
            <div className="flex items-center gap-1.5 text-sky-300 font-bold">
              <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span className="line-clamp-1">{discoveryNote.title}</span>
            </div>
            <button
              onClick={() => setDiscoveryNote(null)}
              className="text-slate-400 hover:text-white p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[11px] text-slate-300 font-sans leading-relaxed mb-2">
            {discoveryNote.note}
          </p>
          <div className="pt-1.5 border-t border-slate-800 text-[10px] text-emerald-400 font-bold">
            Bonus Awarded: {discoveryNote.bonus}
          </div>
        </div>
      )}
    </div>
  );
};
