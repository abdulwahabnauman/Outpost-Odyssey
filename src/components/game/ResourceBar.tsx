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
  RotateCcw,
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
    mode,
    difficulty,
    advanceDay,
    isGameOver,
    isVictory,
  } = useGameStore();

  const isMars = destination === 'mars';

  return (
    <div className="w-full bg-space-900/90 backdrop-blur-md border-b border-slate-800/80 p-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Day & Destination Info */}
        <div className="flex items-center justify-between lg:justify-start gap-3 sm:gap-4 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div
              className={`p-2 rounded-xl flex items-center justify-center font-mono font-bold text-sm ${
                isMars
                  ? 'bg-orange-950/80 border border-orange-500/40 text-orange-400'
                  : 'bg-sky-950/80 border border-sky-500/40 text-sky-400'
              }`}
            >
              <Calendar className="w-4 h-4 mr-1.5" />
              <span>
                {isMars ? 'SOL' : 'DAY'} {currentDay}
                <span className="text-slate-500 font-normal">/{targetDays}</span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xs text-slate-100 uppercase tracking-wide">
                {isMars ? 'Ares Settlement' : 'Artemis Base Alpha'}
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Badge variant={isMars ? 'orange' : 'cyan'} size="sm">
                  {destination}
                </Badge>
                <Badge variant="slate" size="sm">
                  {difficulty}
                </Badge>
              </div>
            </div>
          </div>

          {/* End Day Advance Button on Mobile */}
          <div className="lg:hidden">
            <Button
              variant={isMars ? 'mars' : 'lunar'}
              size="sm"
              onClick={advanceDay}
              disabled={isGameOver || isVictory}
              icon={<Play className="w-3.5 h-3.5 fill-current" />}
            >
              Next Day
            </Button>
          </div>
        </div>

        {/* Essential 6 Resources Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2.5 sm:gap-4 flex-1">
          {/* Oxygen */}
          <div className="bg-space-950/60 p-2 sm:p-2.5 rounded-xl border border-slate-800/60 hover:border-sky-500/30 transition-colors">
            <ProgressBar
              label="Oxygen"
              current={resources.oxygen.current}
              max={resources.oxygen.max}
              unit="%"
              icon={<Wind className="w-3.5 h-3.5" />}
              netChange={resources.oxygen.netChange}
              tooltip="Breathable air. Consumed by crew, produced by Life Support (ECLSS)."
            />
          </div>

          {/* Water */}
          <div className="bg-space-950/60 p-2 sm:p-2.5 rounded-xl border border-slate-800/60 hover:border-sky-500/30 transition-colors">
            <ProgressBar
              label="Water"
              current={resources.water.current}
              max={resources.water.max}
              unit="%"
              icon={<Droplets className="w-3.5 h-3.5" />}
              netChange={resources.water.netChange}
              tooltip="Hydration & greenhouse irrigation. Recycled by Water Recycler."
            />
          </div>

          {/* Food */}
          <div className="bg-space-950/60 p-2 sm:p-2.5 rounded-xl border border-slate-800/60 hover:border-sky-500/30 transition-colors">
            <ProgressBar
              label="Food"
              current={resources.food.current}
              max={resources.food.max}
              unit="u"
              icon={<Sprout className="w-3.5 h-3.5" />}
              netChange={resources.food.netChange}
              tooltip="Daily astronaut nutrition rations. Cultivated in Greenhouses."
            />
          </div>

          {/* Power */}
          <div className="bg-space-950/60 p-2 sm:p-2.5 rounded-xl border border-slate-800/60 hover:border-sky-500/30 transition-colors">
            <ProgressBar
              label="Power"
              current={resources.power.current}
              max={resources.power.max}
              unit="kWh"
              icon={<Zap className="w-3.5 h-3.5" />}
              netChange={resources.power.netChange}
              tooltip="Battery storage charge. Produced by Solar Panels, consumed by all systems."
            />
          </div>

          {/* Crew Health */}
          <div className="bg-space-950/60 p-2 sm:p-2.5 rounded-xl border border-slate-800/60 hover:border-sky-500/30 transition-colors">
            <ProgressBar
              label="Crew Health"
              current={resources.crewHealth.current}
              max={resources.crewHealth.max}
              unit="%"
              icon={<HeartPulse className="w-3.5 h-3.5" />}
              netChange={resources.crewHealth.netChange}
              tooltip="Astronaut biological well-being. Maintained by Medical Bay and adequate life support."
            />
          </div>

          {/* Radiation Shield */}
          <div className="bg-space-950/60 p-2 sm:p-2.5 rounded-xl border border-slate-800/60 hover:border-sky-500/30 transition-colors">
            <ProgressBar
              label="Shielding"
              current={resources.radiationShield.current}
              max={resources.radiationShield.max}
              unit="%"
              icon={<ShieldCheck className="w-3.5 h-3.5" />}
              netChange={resources.radiationShield.netChange}
              tooltip="Regolith and magnetic shelter integrity against cosmic rays and solar flares."
            />
          </div>
        </div>

        {/* Secondary Resources & Advance Day Button (Desktop) */}
        <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
          <div className="flex items-center gap-3 pr-2 border-r border-slate-800 font-mono text-xs">
            <div className="flex items-center gap-1.5" title="Construction supplies for building and repairs">
              <Wrench className="w-4 h-4 text-amber-400" />
              <span className="font-bold text-slate-100">{resources.supplies.current}</span>
              <span className="text-[10px] text-slate-500">MAT</span>
            </div>
            <div className="flex items-center gap-1.5" title="Scientific research points to unlock new tech">
              <FlaskConical className="w-4 h-4 text-purple-400" />
              <span className="font-bold text-slate-100">{resources.researchPoints.current}</span>
              <span className="text-[10px] text-slate-500">SCI</span>
            </div>
          </div>

          <Button
            variant={isMars ? 'mars' : 'lunar'}
            size="md"
            onClick={advanceDay}
            disabled={isGameOver || isVictory}
            icon={<Play className="w-4 h-4 fill-current" />}
          >
            End Day {currentDay}
          </Button>
        </div>
      </div>
    </div>
  );
};
