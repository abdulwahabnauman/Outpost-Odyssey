import React from 'react';
import {
  Sun,
  Zap,
  Wind,
  Droplets,
  Sprout,
  Shield,
  AlertTriangle,
  Compass,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { getNasaSolFact } from '../../data/educationalFacts';
import { soundFx } from '../../services/audioService';

interface SolDebriefModalProps {
  isOpen: boolean;
  onClose: () => void;
  previousDay: number;
}

export const SolDebriefModal: React.FC<SolDebriefModalProps> = ({
  isOpen,
  onClose,
  previousDay,
}) => {
  const { currentDay, resources, activeEvents, destination, crew } = useGameStore();

  const isMars = destination === 'mars';
  const solFact = getNasaSolFact(previousDay, destination);

  const avgMorale = Math.round(
    crew.reduce((acc, c) => acc + c.morale, 0) / (crew.length || 1)
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Sol ${previousDay} Mission Debrief`}
      subtitle={`Transition to Sol ${currentDay} • Orbital Telemetry Log`}
      icon={<Sun className="w-5 h-5 text-amber-400" />}
      maxWidth="lg"
      variant={isMars ? 'mars' : 'lunar'}
    >
      <div className="space-y-4">
        {/* Night Cycle Telemetry Summary */}
        <div className="p-3.5 rounded-xl bg-space-950/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400 font-semibold uppercase tracking-wider">
              Life Support & Energy Delta (Last 24h)
            </span>
            <span className="text-slate-400">
              Crew Morale: <strong className="text-sky-300">{avgMorale}%</strong>
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
            {/* Power */}
            <div className="p-2 rounded-lg bg-black/40 border border-slate-800/80 font-mono text-center">
              <div className="flex items-center justify-center gap-1 text-[11px] text-amber-400">
                <Zap className="w-3 h-3" /> Power
              </div>
              <p
                className={`text-xs font-bold mt-0.5 ${
                  resources.power.netChange >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {resources.power.netChange >= 0 ? '+' : ''}
                {resources.power.netChange} kW
              </p>
            </div>

            {/* Oxygen */}
            <div className="p-2 rounded-lg bg-black/40 border border-slate-800/80 font-mono text-center">
              <div className="flex items-center justify-center gap-1 text-[11px] text-sky-400">
                <Wind className="w-3 h-3" /> Oxygen
              </div>
              <p
                className={`text-xs font-bold mt-0.5 ${
                  resources.oxygen.netChange >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {resources.oxygen.netChange >= 0 ? '+' : ''}
                {resources.oxygen.netChange} kg
              </p>
            </div>

            {/* Water */}
            <div className="p-2 rounded-lg bg-black/40 border border-slate-800/80 font-mono text-center">
              <div className="flex items-center justify-center gap-1 text-[11px] text-blue-400">
                <Droplets className="w-3 h-3" /> Water
              </div>
              <p
                className={`text-xs font-bold mt-0.5 ${
                  resources.water.netChange >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {resources.water.netChange >= 0 ? '+' : ''}
                {resources.water.netChange} L
              </p>
            </div>

            {/* Food */}
            <div className="p-2 rounded-lg bg-black/40 border border-slate-800/80 font-mono text-center">
              <div className="flex items-center justify-center gap-1 text-[11px] text-emerald-400">
                <Sprout className="w-3 h-3" /> Food
              </div>
              <p
                className={`text-xs font-bold mt-0.5 ${
                  resources.food.netChange >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {resources.food.netChange >= 0 ? '+' : ''}
                {resources.food.netChange} rat
              </p>
            </div>

            {/* Shield */}
            <div className="p-2 rounded-lg bg-black/40 border border-slate-800/80 font-mono text-center col-span-2 sm:col-span-1">
              <div className="flex items-center justify-center gap-1 text-[11px] text-indigo-400">
                <Shield className="w-3 h-3" /> Shield
              </div>
              <p
                className={`text-xs font-bold mt-0.5 ${
                  resources.radiationShield.netChange >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {resources.radiationShield.netChange >= 0 ? '+' : ''}
                {resources.radiationShield.netChange}%
              </p>
            </div>
          </div>
        </div>

        {/* Environmental Hazards Status if Active */}
        {activeEvents.length > 0 ? (
          <div className="p-3 rounded-xl bg-amber-950/25 border border-amber-500/30 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-0.5 text-xs font-sans">
              <span className="font-bold text-amber-200">
                Active Hazard Alert: {activeEvents.map((e) => e.title).join(', ')}
              </span>
              <p className="text-[11px] text-amber-300/80 font-mono">
                Duration remaining: {Math.max(...activeEvents.map((e) => e.remainingDays))} Sol(s).
                Monitor life support and power generation grids closely.
              </p>
            </div>
          </div>
        ) : (
          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Environmental Status: Nominal</span>
            <Badge variant="emerald" size="sm">
              Stable
            </Badge>
          </div>
        )}

        {/* NASA Educational Sol Insight Card */}
        <div className="p-4 rounded-xl bg-sky-950/20 border border-sky-500/25 space-y-2">
          <div className="flex items-center justify-between gap-2 border-b border-sky-500/20 pb-2">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-sky-400" />
              <span className="font-display font-bold text-xs text-sky-200">
                NASA Sol Insight: {solFact.title}
              </span>
            </div>
            <Badge variant="cyan" size="sm">
              {solFact.flightMission}
            </Badge>
          </div>

          <p className="text-xs text-slate-300 font-sans leading-relaxed">
            {solFact.details}
          </p>

          <div className="pt-1 text-[11px] font-mono text-sky-400/90 flex items-center gap-1.5">
            <Compass className="w-3 h-3 text-sky-400" />
            <span>Concept: {solFact.concept}</span>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="pt-2 flex items-center justify-end">
          <Button
            variant={isMars ? 'mars' : 'lunar'}
            size="md"
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Commence Sol {currentDay}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

