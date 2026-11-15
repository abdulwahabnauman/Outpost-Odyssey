import React from 'react';
import {
  Star,
  Lock,
  Play,
  CheckCircle,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { CAMPAIGN_MISSIONS } from '../../data/missions';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { soundFx } from '../../services/audioService';

export const CampaignPage: React.FC = () => {
  const { campaignProgress, startCampaignMission } = useGameStore();

  const isMissionUnlocked = (order: number) => {
    return order <= campaignProgress.unlockedMissionIndex;
  };

  const getMissionStars = (missionId: string) => {
    return campaignProgress.missionStars[missionId] || 0;
  };

  return (
    <div className="w-full min-h-screen bg-space-950 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <Badge variant="amber" size="md">
            Campaign Narrative Mode
          </Badge>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            The High Frontier Campaign
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-sans">
            Guide humanity’s pioneers through a 6-stage operational campaign. Master closed-loop life support, endure solar coronal mass ejections, and establish the first permanent settlement on Mars.
          </p>
        </div>

        {/* Campaign Missions Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAMPAIGN_MISSIONS.map((mission) => {
            const unlocked = isMissionUnlocked(mission.order);
            const stars = getMissionStars(mission.id);
            const isCompleted = campaignProgress.completedMissionIds.includes(mission.id);
            const isMoon = mission.destination === 'moon';

            return (
              <div
                key={mission.id}
                className={`p-6 rounded-3xl border flex flex-col justify-between space-y-5 transition-all duration-300 relative ${
                  unlocked
                    ? 'bg-space-900/80 border-slate-800 hover:border-sky-500/40 hover:bg-slate-900/60 shadow-lg'
                    : 'bg-space-950/60 border-slate-900 opacity-60'
                }`}
              >
                {/* Header with Badges & Stars */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={isMoon ? 'cyan' : 'orange'} size="sm">
                      {isMoon ? 'Moon • Luna' : 'Mars • Ares'}
                    </Badge>

                    {/* Star Rating Display */}
                    <div className="flex items-center gap-1">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${
                            s <= stars
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-lg text-white">
                      {mission.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">
                      {mission.subtitle}
                    </p>
                  </div>
                </div>

                {/* Briefing Narrative */}
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {mission.description}
                </p>

                {/* Mission Specs & Scientific Concept */}
                <div className="space-y-2 pt-2 border-t border-slate-800 text-xs font-mono">
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Target Duration:</span>
                    <strong className="text-slate-200">{mission.durationDays} Days</strong>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Difficulty:</span>
                    <strong className="text-amber-400 uppercase">{mission.difficulty}</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-sky-950/30 border border-sky-500/20 text-[11px] font-sans text-sky-300">
                    <strong>Science Core:</strong> {mission.scientificConcept}
                  </div>
                </div>

                {/* Launch Button or Lock Status */}
                <div className="pt-2">
                  {unlocked ? (
                    <Button
                      variant={isMoon ? 'lunar' : 'mars'}
                      size="md"
                      className="w-full"
                      onClick={() => {
                        soundFx.playClick();
                        startCampaignMission(mission.id);
                      }}
                      icon={isCompleted ? <CheckCircle className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                    >
                      {isCompleted ? 'Replay Mission' : 'Commence Mission'}
                    </Button>
                  ) : (
                    <div className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-500 font-mono text-xs flex items-center justify-center gap-2">
                      <Lock className="w-4 h-4" />
                      <span>Complete Mission {mission.order - 1} to Unlock</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
