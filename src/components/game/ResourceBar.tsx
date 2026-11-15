import React from 'react';
import {
  Wind,
  Droplets,
  Sprout,
  Zap,
  HeartPulse,
  ShieldCheck,
  Wrench,
  FlaskConical,
  Calendar,
  Play,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { ProgressBar } from '../common/ProgressBar';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

export const ResourceBar: React.FC = () => {
  const {
    resources,
    currentDay,
    targetDays,
    destination,
    difficulty,
    advanceDay,
    isGameOver,
    isVictory,
  } = useGameStore();

  const isMars = destination === 'mars';

  return (
    <div className="w-full bg-space-900/95 backdrop-blur-md border-b border-slate-800/80 py-2 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-2.5">
        {/* Left: Station Identity & Sol Counter */}
        <div className="flex items-center justify-between xl:justify-start gap-2.5 flex-shrink-0 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <div
              className={`px-2 py-1 rounded-lg flex items-center justify-center font-mono font-bold text-xs flex-shrink-0 ${
                isMars
                  ? 'bg-orange-950/80 border border-orange-500/40 text-orange-400'
                  : 'bg-sky-950/80 border border-sky-500/40 text-sky-400'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 mr-1" />
              <span>
                {isMars ? 'SOL' : 'DAY'} {currentDay}
                <span className="text-slate-500 font-normal">/{targetDays}</span>
              </span>
            </div>

            <div className="flex flex-col min-w-0">
              <span className="font-display font-bold text-xs text-slate-100 uppercase tracking-wide truncate">
                {isMars ? 'Ares Settlement' : 'Artemis Base Alpha'}
              </span>
              <div className="flex items-center gap-1 mt-0.5">
                <Badge variant={isMars ? 'orange' : 'cyan'} size="sm">
                  {destination.toUpperCase()}
                </Badge>
                <Badge variant="slate" size="sm">
                  {difficulty.toUpperCase()}
                </Badge>
              </div>
            </div>
          </div>

          {/* End Day Button on tablet/mobile screens (shown when not in xl row) */}
          <div className="flex xl:hidden items-center gap-2">
            <div className="flex items-center gap-2 font-mono text-xs pr-2 border-r border-slate-800">
              <div className="flex items-center gap-1" title="Construction supplies">
                <Wrench className="w-3 h-3 text-amber-400" />
                <span className="font-bold text-slate-100">{resources.supplies.current}</span>
                <span className="text-[9px] text-slate-500">MAT</span>
              </div>
              <div className="flex items-center gap-1" title="Research telemetry">
                <FlaskConical className="w-3 h-3 text-purple-400" />
                <span className="font-bold text-slate-100">{resources.researchPoints.current}</span>
                <span className="text-[9px] text-slate-500">SCI</span>
              </div>
            </div>

            <Button
              variant={isMars ? 'mars' : 'lunar'}
              size="sm"
              onClick={advanceDay}
              disabled={isGameOver || isVictory}
              icon={<Play className="w-3 h-3 fill-current" />}
            >
              End Sol {currentDay}
            </Button>
          </div>
        </div>

        {/* Center: Vital 6 Life Support & Infrastructure Meters */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2 flex-1 min-w-0">
          {/* Oxygen */}
          <div className="bg-space-950/80 p-1.5 sm:p-2 rounded-lg border border-slate-800/80 hover:border-slate-700 transition-colors min-w-0 overflow-hidden">
            <ProgressBar
              label="Oxygen"
              current={resources.oxygen.current}
              max={resources.oxygen.max}
              unit="%"
              icon={<Wind className="w-3.5 h-3.5" />}
              netChange={resources.oxygen.netChange}
              size="sm"
              compact={true}
              tooltip="Breathable air. Consumed by crew, produced by Life Support (ECLSS)."
            />
          </div>

          {/* Water */}
          <div className="bg-space-950/80 p-1.5 sm:p-2 rounded-lg border border-slate-800/80 hover:border-slate-700 transition-colors min-w-0 overflow-hidden">
            <ProgressBar
              label="Water"
              current={resources.water.current}
              max={resources.water.max}
              unit="%"
              icon={<Droplets className="w-3.5 h-3.5" />}
              netChange={resources.water.netChange}
              size="sm"
              compact={true}
              tooltip="Hydration & greenhouse irrigation. Recycled by Water Recycler."
            />
          </div>

          {/* Food */}
          <div className="bg-space-950/80 p-1.5 sm:p-2 rounded-lg border border-slate-800/80 hover:border-slate-700 transition-colors min-w-0 overflow-hidden">
            <ProgressBar
              label="Food"
              current={resources.food.current}
              max={resources.food.max}
              unit="u"
              icon={<Sprout className="w-3.5 h-3.5" />}
              netChange={resources.food.netChange}
              size="sm"
              compact={true}
              tooltip="Daily astronaut nutrition rations. Cultivated in Greenhouses."
            />
          </div>

          {/* Power */}
          <div className="bg-space-950/80 p-1.5 sm:p-2 rounded-lg border border-slate-800/80 hover:border-slate-700 transition-colors min-w-0 overflow-hidden">
            <ProgressBar
              label="Power"
              current={resources.power.current}
              max={resources.power.max}
              unit="kWh"
              icon={<Zap className="w-3.5 h-3.5" />}
              netChange={resources.power.netChange}
              size="sm"
              compact={true}
              tooltip="Battery storage charge. Produced by Solar Panels, consumed by all systems."
            />
          </div>

          {/* Crew Health */}
          <div className="bg-space-950/80 p-1.5 sm:p-2 rounded-lg border border-slate-800/80 hover:border-slate-700 transition-colors min-w-0 overflow-hidden">
            <ProgressBar
              label="Health"
              current={resources.crewHealth.current}
              max={resources.crewHealth.max}
              unit="%"
              icon={<HeartPulse className="w-3.5 h-3.5" />}
              netChange={resources.crewHealth.netChange}
              size="sm"
              compact={true}
              tooltip="Astronaut biological well-being. Maintained by Medical Bay."
            />
          </div>

          {/* Radiation Shield */}
          <div className="bg-space-950/80 p-1.5 sm:p-2 rounded-lg border border-slate-800/80 hover:border-slate-700 transition-colors min-w-0 overflow-hidden">
            <ProgressBar
              label="Shield"
              current={resources.radiationShield.current}
              max={resources.radiationShield.max}
              unit="%"
              icon={<ShieldCheck className="w-3.5 h-3.5" />}
              netChange={resources.radiationShield.netChange}
              size="sm"
              compact={true}
              tooltip="Regolith and magnetic shelter integrity against cosmic rays."
            />
          </div>
        </div>

        {/* Right: Secondary Resources & Advance Day Button (Desktop xl+) */}
        <div className="hidden xl:flex items-center gap-2.5 flex-shrink-0">
          <div className="flex items-center gap-2 pr-2 border-r border-slate-800 font-mono text-xs">
            <div className="flex items-center gap-1" title="Construction supplies for building and repairs">
              <Wrench className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-bold text-slate-100">{resources.supplies.current}</span>
              <span className="text-[9px] text-slate-500">MAT</span>
            </div>
            <div className="flex items-center gap-1" title="Scientific research points to unlock new tech">
              <FlaskConical className="w-3.5 h-3.5 text-purple-400" />
              <span className="font-bold text-slate-100">{resources.researchPoints.current}</span>
              <span className="text-[9px] text-slate-500">SCI</span>
            </div>
          </div>

          <Button
            variant={isMars ? 'mars' : 'lunar'}
            size="sm"
            onClick={advanceDay}
            disabled={isGameOver || isVictory}
            icon={<Play className="w-3.5 h-3.5 fill-current" />}
          >
            End Sol {currentDay}
          </Button>
        </div>
      </div>
    </div>
  );
};
