import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { DESTINATIONS } from '../../data/destinations';
import { DestinationId, Difficulty } from '../../types/game';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { soundFx } from '../../services/audioService';

export const DestinationPage: React.FC = () => {
  const { startCampaignMission, startFreePlay } = useGameStore();
  const [selectedDestination, setSelectedDestination] = useState<DestinationId>('moon');
  const [selectedMode, setSelectedMode] = useState<'campaign' | 'freeplay'>('campaign');
  const [freePlayDifficulty, setFreePlayDifficulty] = useState<Difficulty>('normal');
  const [freePlayDays, setFreePlayDays] = useState<number>(10);

  const destData = DESTINATIONS[selectedDestination];

  const handleLaunch = () => {
    if (selectedMode === 'campaign') {
      if (selectedDestination === 'moon') {
        startCampaignMission('campaign-1');
      } else {
        startCampaignMission('campaign-4'); // First Mars mission
      }
    } else {
      startFreePlay(selectedDestination, freePlayDifficulty, freePlayDays);
    }
  };

  return (
    <div className="w-full min-h-screen bg-space-950 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <Badge variant="cyan" size="md">
            Outpost Deployment Vector
          </Badge>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Select Your Destination
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-sans">
            Choose where humanity establishes its permanent off-world settlement. Each destination features unique physical constraints, solar irradiance levels, and life-support hurdles.
          </p>
        </div>

        {/* Planet Selection Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(['moon', 'mars'] as DestinationId[]).map((id) => {
            const dest = DESTINATIONS[id];
            const isSelected = selectedDestination === id;
            const isMoon = id === 'moon';

            return (
              <div
                key={id}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedDestination(id);
                }}
                className={`p-6 rounded-3xl border cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between space-y-6 ${
                  isSelected
                    ? isMoon
                      ? 'bg-gradient-to-b from-slate-900 via-space-900 to-space-950 border-sky-400 shadow-[0_0_30px_rgba(56,189,248,0.25)]'
                      : 'bg-gradient-to-b from-stone-900 via-stone-950 to-space-950 border-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.25)]'
                    : 'bg-space-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/40'
                }`}
              >
                {/* Header with Title & Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                      {dest.badge}
                    </span>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                      {dest.name}
                    </h3>
                    <p className="text-xs font-mono text-slate-400">{dest.tagline}</p>
                  </div>

                  <div className="text-right">
                    <Badge variant={isMoon ? 'cyan' : 'orange'} size="sm">
                      {isMoon ? '1/6th Earth G' : '3/8th Earth G'}
                    </Badge>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {dest.description}
                </p>

                {/* Environmental Spec Table */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-mono text-xs pt-3 border-t border-slate-800">
                  <div className="p-2.5 rounded-xl bg-black/40 border border-slate-800/80">
                    <span className="text-[10px] text-slate-400">Surface Gravity</span>
                    <p className="font-bold text-slate-200 mt-0.5">{dest.gravity}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-slate-800/80">
                    <span className="text-[10px] text-slate-400">Atmosphere</span>
                    <p className="font-bold text-slate-200 mt-0.5 line-clamp-1">{dest.atmospherePressure}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-slate-800/80">
                    <span className="text-[10px] text-slate-400">Solar Output</span>
                    <p className="font-bold text-amber-400 mt-0.5">
                      {Math.round(dest.solarModifier * 100)}% Earth Norm
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-slate-800/80">
                    <span className="text-[10px] text-slate-400">Radiation Risk</span>
                    <p className="font-bold text-rose-400 mt-0.5">{dest.radiationLevel}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-slate-800/80 col-span-2 sm:col-span-2">
                    <span className="text-[10px] text-slate-400">Temperature Extremes</span>
                    <p className="font-bold text-slate-200 mt-0.5">{dest.temperatureRange}</p>
                  </div>
                </div>

                {/* Core Engineering Challenge */}
                <div
                  className={`p-3.5 rounded-xl text-xs font-sans border ${
                    isMoon
                      ? 'bg-sky-950/40 border-sky-500/25 text-sky-200'
                      : 'bg-orange-950/40 border-orange-500/25 text-orange-200'
                  }`}
                >
                  <strong>Primary Engineering Challenge:</strong> {dest.uniqueChallenge}
                </div>

                {/* Selection Indicator */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-mono text-slate-400">
                    {isSelected ? '✓ Destination Selected' : 'Click to select this world'}
                  </span>
                  <div
                    className={`w-6 h-6 rounded-full border flex items-center justify-center ${
                      isSelected
                        ? isMoon
                          ? 'border-sky-400 bg-sky-500 text-slate-950'
                          : 'border-orange-400 bg-orange-500 text-slate-950'
                        : 'border-slate-700 bg-slate-900'
                    }`}
                  >
                    {isSelected && <CheckCircle className="w-4 h-4" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mode Configuration Card */}
        <div className="p-6 rounded-3xl bg-space-900/70 border border-slate-800 max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h4 className="font-display font-bold text-lg text-white">Mission Configuration</h4>
              <p className="text-xs text-slate-400 font-mono">
                Launch into Campaign storyline or configure a Free Play sandbox
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSelectedMode('campaign')}
                className={`px-3 py-1.5 rounded-lg text-xs font-display font-semibold transition-all ${
                  selectedMode === 'campaign'
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Campaign Missions
              </button>
              <button
                onClick={() => setSelectedMode('freeplay')}
                className={`px-3 py-1.5 rounded-lg text-xs font-display font-semibold transition-all ${
                  selectedMode === 'freeplay'
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Free Play Sandbox
              </button>
            </div>
          </div>

          {/* Free Play Controls if selected */}
          {selectedMode === 'freeplay' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-300 font-bold">
                  Difficulty Level:
                </label>
                <div className="flex items-center gap-2">
                  {(['easy', 'normal', 'hard'] as Difficulty[]).map((d) => (
                    <button
                      key={d}
                      onClick={() => setFreePlayDifficulty(d)}
                      className={`flex-1 py-2 rounded-xl text-xs font-mono font-bold capitalize transition-all border ${
                        freePlayDifficulty === d
                          ? 'bg-sky-950 border-sky-400 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                          : 'bg-space-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-300 font-bold">
                  Expedition Duration:
                </label>
                <div className="flex items-center gap-2">
                  {[5, 10, 15, 20].map((days) => (
                    <button
                      key={days}
                      onClick={() => setFreePlayDays(days)}
                      className={`flex-1 py-2 rounded-xl text-xs font-mono font-bold transition-all border ${
                        freePlayDays === days
                          ? 'bg-sky-950 border-sky-400 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                          : 'bg-space-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {days} Days
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Launch Button */}
          <div className="pt-2 flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">
              Target: <strong className="text-white uppercase">{selectedDestination}</strong> • Mode:{' '}
              <strong className="text-sky-400 uppercase">{selectedMode}</strong>
            </span>

            <Button
              variant={selectedDestination === 'mars' ? 'mars' : 'lunar'}
              size="lg"
              onClick={handleLaunch}
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
            >
              Launch Expedition to {destData.name.split(' ')[0]}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
