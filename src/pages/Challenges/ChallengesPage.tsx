import React from 'react';
import {
  Flame,
  Zap,
  Droplets,
  Sun,
  Play,
  Target,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { CHALLENGE_MISSIONS } from '../../data/missions';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { soundFx } from '../../services/audioService';

export const ChallengesPage: React.FC = () => {
  const { startChallenge } = useGameStore();

  const getChallengeIcon = (id: string) => {
    switch (id) {
      case 'challenge-solar-tempest':
        return <Sun className="w-6 h-6 text-amber-400" />;
      case 'challenge-blackout-jezero':
        return <Zap className="w-6 h-6 text-yellow-400" />;
      case 'challenge-water-shortage':
        return <Droplets className="w-6 h-6 text-cyan-400" />;
      default:
        return <Flame className="w-6 h-6 text-orange-400" />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-space-950 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <Badge variant="orange" size="md">
            Emergency Crisis Scenarios
          </Badge>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Challenge Scenarios
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-sans">
            Short, intense mission control scenarios testing your emergency preparedness. Resolve immediate mechanical failures and space weather hazards before irreversible catastrophe.
          </p>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CHALLENGE_MISSIONS.map((ch) => {
            const isMoon = ch.destination === 'moon';

            return (
              <div
                key={ch.id}
                className="p-6 rounded-3xl bg-space-900/80 border border-slate-800 hover:border-orange-500/40 hover:bg-slate-900/60 transition-all duration-300 flex flex-col justify-between space-y-5 shadow-xl"
              >
                <div className="space-y-4">
                  {/* Top Badges */}
                  <div className="flex items-center justify-between">
                    <Badge variant={isMoon ? 'cyan' : 'orange'} size="sm">
                      {isMoon ? 'Moon' : 'Mars'}
                    </Badge>
                    <Badge variant="rose" size="sm">
                      {ch.difficulty.toUpperCase()}
                    </Badge>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-black/40 border border-slate-800">
                      {getChallengeIcon(ch.id)}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">{ch.title}</h3>
                      <p className="text-xs font-mono text-slate-400 mt-0.5">{ch.subtitle}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {ch.description}
                  </p>

                  {/* Objectives summary */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-800">
                    <span className="text-[11px] font-mono text-slate-400 uppercase font-bold">
                      Critical Directives:
                    </span>
                    {ch.objectives.map((obj) => (
                      <div
                        key={obj.id}
                        className="text-xs font-mono text-slate-300 flex items-center gap-1.5"
                      >
                        <Target className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
                        <span>{obj.title}</span>
                      </div>
                    ))}
                  </div>

                  {/* Scientific Fact */}
                  <div className="p-2.5 rounded-xl bg-orange-950/30 border border-orange-500/20 text-[11px] font-sans text-orange-200">
                    <strong>Crisis Fact:</strong> {ch.scientificConcept}
                  </div>
                </div>

                {/* Launch Button */}
                <div className="pt-2">
                  <Button
                    variant={isMoon ? 'lunar' : 'mars'}
                    size="md"
                    className="w-full"
                    onClick={() => {
                      soundFx.playClick();
                      startChallenge(ch.id);
                    }}
                    icon={<Play className="w-4 h-4 fill-current" />}
                  >
                    Accept Challenge ({ch.durationDays} Days)
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
