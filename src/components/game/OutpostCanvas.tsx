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
  Search,
  CheckCircle2,
  X,
  Compass,
  Shield,
  Bot,
  Sparkles,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { BuildingState, BuildingType } from '../../types/game';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { soundFx } from '../../services/audioService';

interface OutpostCanvasProps {
  onSelectBuilding: (building: BuildingState) => void;
  onOpenBuildMenu: () => void;
}

export const OutpostCanvas: React.FC<OutpostCanvasProps> = ({
  onSelectBuilding,
  onOpenBuildMenu,
}) => {
  const {
    destination,
    buildings,
    activeEvents,
    resources,
    conductSurveyExpedition,
    toggleBuildingEnabled,
  } = useGameStore();

  const [hoveredBuilding, setHoveredBuilding] = useState<BuildingState | null>(null);
  const [scannedNodes, setScannedNodes] = useState<number[]>([]);
  const [scannedMethods, setScannedMethods] = useState<Record<number, string>>({});
  const [activeSurveyNode, setActiveSurveyNode] = useState<{
    id: number;
    label: string;
    title: string;
    note: string;
  } | null>(null);
  const [isRoverModalOpen, setIsRoverModalOpen] = useState(false);
  const [cachedSampleCount, setCachedSampleCount] = useState(1);
  const [isRoverScanning, setIsRoverScanning] = useState(false);
  const [roverStatusMessage, setRoverStatusMessage] = useState<string | null>(null);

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
        },
        {
          id: 2,
          left: '74%',
          top: '52%',
          label: 'Subsurface Lava Tube',
          title: 'Volcanic Lava Tube Shelter',
          note: 'Underground basalt lava tubes provide 100% protection from cosmic rays, solar flares, and micrometeoroids without heavy regolith bagging.',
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
        },
        {
          id: 2,
          left: '70%',
          top: '48%',
          label: 'Titanium-rich Ilmenite Bed',
          title: 'Lunar Regolith Oxygen Extraction',
          note: 'Ilmenite (FeTiO₃) minerals can be heated in an ISRU reactor with hydrogen to release pure breathable oxygen gas.',
        },
      ];

  const handleSelectExpedition = (method: 'rover' | 'eva' | 'orbital') => {
    if (!activeSurveyNode) return;
    const success = conductSurveyExpedition(
      activeSurveyNode.id,
      method,
      activeSurveyNode.label,
      activeSurveyNode.title
    );

    if (success) {
      setScannedNodes((prev) => [...prev, activeSurveyNode.id]);
      setScannedMethods((prev) => ({ ...prev, [activeSurveyNode.id]: method.toUpperCase() }));
      setActiveSurveyNode(null);
    }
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
    <div className="relative w-full h-[360px] sm:h-[420px] rounded-3xl overflow-hidden border border-slate-800 bg-space-950 shadow-2xl select-none">
      {/* Background Environment SVG Sky and Mountains */}
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1000 300"
      >
        <defs>
          <linearGradient id="lunarSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#02040a" />
            <stop offset="70%" stopColor="#080e1a" />
            <stop offset="100%" stopColor="#121824" />
          </linearGradient>

          <linearGradient id="marsSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d0404" />
            <stop offset="60%" stopColor="#2a100b" />
            <stop offset="100%" stopColor="#451a11" />
          </linearGradient>

          <linearGradient id="lunarTerrain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2e3846" />
            <stop offset="30%" stopColor="#1e2430" />
            <stop offset="100%" stopColor="#0f131a" />
          </linearGradient>

          <linearGradient id="marsTerrain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8c331b" />
            <stop offset="30%" stopColor="#5c2010" />
            <stop offset="100%" stopColor="#2e0e06" />
          </linearGradient>
        </defs>

        {/* Sky Fill */}
        <rect width="1000" height="300" fill={isMars ? 'url(#marsSky)' : 'url(#lunarSky)'} />

        {/* Stars */}
        <g fill="#ffffff" opacity="0.7">
          <circle cx="120" cy="40" r="1.2" />
          <circle cx="280" cy="80" r="1.5" />
          <circle cx="450" cy="30" r="1" />
          <circle cx="680" cy="90" r="1.8" />
          <circle cx="890" cy="50" r="1.2" />
          <circle cx="50" cy="110" r="0.8" />
          <circle cx="340" cy="140" r="1.1" />
          <circle cx="620" cy="60" r="1.4" />
          <circle cx="810" cy="120" r="1" />
          <circle cx="950" cy="85" r="1.5" />
        </g>

        {/* Background Celestial Body */}
        {isMars ? (
          <g transform="translate(750, 40)">
            <circle cx="50" cy="50" r="14" fill="#a89f91" />
            <circle cx="46" cy="46" r="3" fill="#665f57" opacity="0.6" />
            <text x="50" y="76" textAnchor="middle" fill="#d6cfc7" fontSize="8" fontFamily="monospace">
              PHOBOS
            </text>
          </g>
        ) : (
          <g transform="translate(680, 25)">
            <circle cx="60" cy="60" r="32" fill="#22d3ee" opacity="0.9" />
            <circle cx="60" cy="60" r="32" fill="url(#earthShadow)" />
            <path
              d="M 45 45 Q 60 55 75 50 Q 80 70 65 80 Q 40 75 45 45 Z"
              fill="#10b981"
              opacity="0.8"
            />
            <text x="60" y="105" textAnchor="middle" fill="#bae6fd" fontSize="9" fontFamily="monospace" fontWeight="bold">
              EARTH (384,400 KM)
            </text>
          </g>
        )}

        {/* Distant Orbital Relay */}
        <g transform="translate(80, 30)">
          <line x1="20" y1="20" x2="35" y2="20" stroke="#38bdf8" strokeWidth="1" />
          <rect x="25" y="18" width="5" height="4" fill="#ffffff" />
          <text x="28" y="32" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="monospace">
            {isMars ? 'MRO Orbiter [ALT: 300km]' : 'Lunar Gateway Station [ALT: 420km]'}
          </text>
        </g>

        {/* Distant Mountain Ridges */}
        <path
          d={
            isMars
              ? 'M 0 200 L 150 160 L 350 210 L 500 150 L 750 220 L 900 170 L 1000 200 L 1000 300 L 0 300 Z'
              : 'M 0 210 L 180 170 L 400 220 L 600 160 L 850 210 L 1000 180 L 1000 300 L 0 300 Z'
          }
          fill={isMars ? '#3f160d' : '#18202c'}
          opacity="0.8"
        />

        {/* Midground Hills */}
        <path
          d={
            isMars
              ? 'M 0 215 Q 180 180 350 205 T 700 195 Q 850 185 1000 215 L 1000 300 L 0 300 Z'
              : 'M 0 220 Q 200 190 450 210 T 900 200 L 1000 220 L 1000 300 L 0 300 Z'
          }
          fill={isMars ? '#521d11' : '#222c3c'}
          opacity="0.9"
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

      {/* Dynamic Atmospheric Storm Overlays (GOAL.md Section 8.1 & 8.3) */}
      {hasDustStorm && (
        <div className="absolute inset-0 bg-orange-700/25 pointer-events-none z-10 animate-pulse" />
      )}
      {hasSolarStorm && (
        <div className="absolute inset-0 bg-amber-400/10 pointer-events-none z-10" />
      )}

      {/* Surface Exploration Anomalies (Interactive NASA Survey Points) */}
      {explorationNodes.map((node) => {
        const isScanned = scannedNodes.includes(node.id);
        const method = scannedMethods[node.id];

        return (
          <button
            key={node.id}
            onClick={() => {
              if (isScanned) return;
              soundFx.playClick();
              setActiveSurveyNode(node);
            }}
            style={{ left: node.left, top: node.top }}
            className={`absolute z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono border backdrop-blur-md transition-all transform hover:scale-105 active:scale-95 ${
              isScanned
                ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                : 'bg-space-900/90 border-sky-400/70 text-sky-200 animate-pulse shadow-md hover:border-sky-300'
            }`}
            title="Click to dispatch scientific expedition"
          >
            {isScanned ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Search className="w-3.5 h-3.5 text-amber-400" />
            )}
            <span className="font-semibold">{node.label}</span>
            {isScanned && method && (
              <span className="text-[9px] px-1 rounded bg-black/40 text-emerald-400">
                [{method}]
              </span>
            )}
          </button>
        );
      })}

      {/* Surface Autonomous Exploration Rover Button on Terrain Ridge */}
      <button
        onClick={() => {
          soundFx.playClick();
          setIsRoverModalOpen(true);
        }}
        className="absolute top-[38%] left-[8%] z-20 flex items-center gap-1.5 bg-black/80 hover:bg-black border border-slate-700/80 hover:border-sky-400 px-2.5 py-1 rounded-full text-[10px] font-mono text-slate-300 backdrop-blur-sm shadow-md transition-all hover:scale-105 cursor-pointer"
        title="Click to view Rover Telemetry HUD"
      >
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        <Bot className="w-3 h-3 text-sky-400" />
        <span>{isMars ? 'Perseverance Rover' : 'VIPER Drill Rover'}</span>
      </button>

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

      {/* Building Quick Telemetry Tooltip */}
      {hoveredBuilding && (
        <div className="absolute top-4 left-4 z-30 p-3 rounded-xl bg-space-900/95 border border-sky-500/30 backdrop-blur-md max-w-xs text-xs font-mono animate-in fade-in shadow-xl">
          <div className="flex items-center justify-between text-slate-200 font-bold mb-1">
            <span>{hoveredBuilding.name}</span>
            <span className="text-sky-400">LVL {hoveredBuilding.level}</span>
          </div>
          <p className="text-[11px] text-slate-300 font-sans leading-tight mb-2">
            {hoveredBuilding.description}
          </p>
          <div className="flex items-center justify-between pt-1 border-t border-slate-800 text-[10px] text-slate-400">
            <span>Health: {hoveredBuilding.health}%</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleBuildingEnabled(hoveredBuilding.id);
              }}
              className={`px-1.5 py-0.5 rounded font-bold transition-colors ${
                hoveredBuilding.enabled
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30 hover:bg-rose-950 hover:text-rose-400'
                  : 'bg-slate-800 text-slate-400 hover:bg-emerald-950 hover:text-emerald-400'
              }`}
            >
              {hoveredBuilding.enabled ? 'POWER ON' : 'POWER OFF'}
            </button>
          </div>
        </div>
      )}

      {/* Geological Field Survey Tactical Directive Modal (GOAL.md Section 7 Decision 5) */}
      {activeSurveyNode && (
        <div className="absolute inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg p-5 rounded-2xl bg-space-900 border border-sky-400/50 shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-sky-400" />
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-100">
                    Field Directive: {activeSurveyNode.label}
                  </h4>
                  <span className="text-[10px] font-mono text-slate-400">
                    {activeSurveyNode.title}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setActiveSurveyNode(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              {activeSurveyNode.note}
            </p>

            <div className="space-y-2 pt-1 font-mono">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Select Exploration Method (Trade-Off):
              </span>

              {/* Option 1: Rover Autonomous Survey */}
              <div
                onClick={() => handleSelectExpedition('rover')}
                className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                  resources.power.current >= 5
                    ? 'bg-space-950/80 border-slate-800 hover:border-amber-400/60'
                    : 'bg-space-950/40 border-slate-900 opacity-60 cursor-not-allowed'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-xs text-amber-300">
                    <Bot className="w-3.5 h-3.5" />
                    <span>Deploy Autonomous Surface Rover</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                    100% crew safety. Gathers rock core samples and spectral imagery.
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <Badge variant="amber" size="sm">-5 kWh Power</Badge>
                  <p className="text-[10px] text-emerald-400 mt-1 font-bold">+15 SCI • +2 MAT</p>
                </div>
              </div>

              {/* Option 2: Astronaut Crew EVA */}
              <div
                onClick={() => handleSelectExpedition('eva')}
                className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                  resources.oxygen.current >= 6
                    ? 'bg-space-950/80 border-slate-800 hover:border-sky-400/60'
                    : 'bg-space-950/40 border-slate-900 opacity-60 cursor-not-allowed'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-xs text-sky-300">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Dispatch Astronaut Crew on Spacewalk (EVA)</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                    Highest scientific yield. Incurs physical exertion and breathing gas usage.
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <Badge variant="cyan" size="sm">-6 kg Oxygen</Badge>
                  <p className="text-[10px] text-emerald-400 mt-1 font-bold">+25 SCI • +5 MAT</p>
                </div>
              </div>

              {/* Option 3: Orbital Remote Sensing */}
              <div
                onClick={() => handleSelectExpedition('orbital')}
                className="p-3 rounded-xl border border-slate-800 bg-space-950/80 hover:border-slate-700 flex items-center justify-between gap-3 cursor-pointer transition-colors"
              >
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-xs text-slate-300">
                    <Radio className="w-3.5 h-3.5 text-purple-400" />
                    <span>Orbital Satellite Remote Sensing</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                    Free passive scan from orbit. Modest baseline science yield.
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <Badge variant="slate" size="sm">0 Cost</Badge>
                  <p className="text-[10px] text-purple-400 mt-1 font-bold">+8 SCI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rover Live Telemetry HUD & Field Dispatch Modal */}
      {isRoverModalOpen && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg p-5 rounded-2xl bg-space-900 border border-amber-500/50 shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-amber-400" />
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-100">
                    {isMars ? 'NASA Perseverance Mars 2020' : 'NASA VIPER Lunar Polar Rover'}
                  </h4>
                  <p className="text-[10px] font-mono text-amber-400/80">Surface Autonomous Field Unit</p>
                </div>
              </div>
              <button
                onClick={() => setIsRoverModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Rover Specs & Tube Storage Grid */}
            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              <div className="p-2.5 rounded-xl bg-black/60 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-400">Power Source</span>
                <p className="text-emerald-400 font-bold truncate">RTG Nuclear / Solar</p>
              </div>
              <div className="p-2.5 rounded-xl bg-black/60 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-400">Sample Return Tubes</span>
                <p className="text-amber-300 font-bold">{cachedSampleCount} / 5 Sealed</p>
              </div>
            </div>

            {/* Status Message or Last Finding */}
            {roverStatusMessage && (
              <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-2 animate-in fade-in">
                <Sparkles className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{roverStatusMessage}</span>
              </div>
            )}

            {/* Field Waypoint Dispatch Directives */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold text-slate-300 tracking-wider uppercase">
                Deploy Field Directives:
              </span>
              <div className="space-y-2">
                {(isMars
                  ? [
                      {
                        name: 'Jezero Delta Mudstones',
                        costPower: 4,
                        sciGain: 22,
                        matGain: 8,
                        sampleName: 'Fine-Grained Lacustrine Biosignature Core',
                        note: 'Core sample cached from ancient river delta clay sediments.',
                      },
                      {
                        name: 'Belva Crater Impact Ejecta',
                        costPower: 5,
                        sciGain: 28,
                        matGain: 10,
                        sampleName: 'Deep Crustal Olivine Core',
                        note: 'Deep asteroid impact strata containing primitive mantle silicates.',
                      },
                    ]
                  : [
                      {
                        name: 'Shackleton Cold Trap',
                        costPower: 4,
                        sciGain: 20,
                        matGain: 8,
                        sampleName: 'Cryogenic Volatile Ice Core',
                        note: 'Drill sample from permanently shadowed crater floor rich in water ice.',
                      },
                      {
                        name: 'Malapert Mountain Solar Ridge',
                        costPower: 3,
                        sciGain: 18,
                        matGain: 6,
                        sampleName: 'Titanium-rich Ilmenite Sinter',
                        note: 'High-sunlight ridge sample containing oxygen-extractable ilmenite.',
                      },
                    ]
                ).map((wp, idx) => (
                  <button
                    key={idx}
                    disabled={isRoverScanning || resources.power.current < wp.costPower}
                    onClick={() => {
                      if (resources.power.current < wp.costPower) {
                        soundFx.playAlert();
                        return;
                      }
                      setIsRoverScanning(true);
                      soundFx.playConstruct();
                      setTimeout(() => {
                        conductSurveyExpedition(900 + idx, 'rover', wp.name, wp.sampleName);
                        setCachedSampleCount((prev) => Math.min(5, prev + 1));
                        setRoverStatusMessage(`Sample Sealed: ${wp.sampleName} (+${wp.sciGain} Science, +${wp.matGain} Materials)`);
                        setIsRoverScanning(false);
                      }, 1200);
                    }}
                    className={`w-full p-3 rounded-xl border text-left flex items-start justify-between gap-3 transition-all ${
                      resources.power.current < wp.costPower
                        ? 'opacity-50 cursor-not-allowed bg-slate-900 border-slate-800'
                        : 'bg-slate-900/80 hover:bg-space-800 border-slate-700 hover:border-amber-500/50'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Compass className="w-3.5 h-3.5 text-amber-400" />
                        <span className="font-bold text-xs text-slate-100">{wp.name}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-sans leading-tight">{wp.note}</p>
                    </div>
                    <div className="text-right flex-shrink-0 font-mono text-[11px]">
                      <span className="text-amber-400 block font-bold">-{wp.costPower} kWh</span>
                      <span className="text-emerald-400 block font-bold">+{wp.sciGain} SCI</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Scientific Footer */}
            <p className="text-[11px] text-slate-400 font-sans leading-relaxed border-t border-slate-800/80 pt-2">
              {isMars
                ? 'NASA Perseverance is actively exploring Jezero Crater on Mars, caching rock core samples for future retrieval and return to Earth.'
                : 'NASA VIPER is designed to navigate into permanently shadowed craters at the Moon’s South Pole to map water ice deposits.'}
            </p>

            <div className="pt-1 flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-500">
                {isRoverScanning ? 'Rover Navigating Surface...' : 'Autonomous Telemetry Online'}
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsRoverModalOpen(false)}
              >
                Close Telemetry
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
