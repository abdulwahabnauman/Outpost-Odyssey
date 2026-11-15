import React, { useState } from 'react';
import {
  Award,
  Trophy,
  Footprints,
  Sprout,
  Zap,
  ShieldCheck,
  Compass,
  Microscope,
  HeartPulse,
  Lock,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { Badge } from '../../components/common/Badge';

export const AchievementsPage: React.FC = () => {
  const { achievements } = useGameStore();
  const [filter, setFilter] = useState<string>('all');

  const getAchievementIcon = (iconName: string, unlocked: boolean) => {
    const className = `w-6 h-6 ${unlocked ? 'text-amber-400' : 'text-slate-600'}`;
    switch (iconName) {
      case 'Footprints':
        return <Footprints className={className} />;
      case 'Sprout':
        return <Sprout className={className} />;
      case 'Zap':
        return <Zap className={className} />;
      case 'ShieldCheck':
        return <ShieldCheck className={className} />;
      case 'Compass':
        return <Compass className={className} />;
      case 'Microscope':
        return <Microscope className={className} />;
      case 'Trophy':
        return <Trophy className={className} />;
      case 'HeartPulse':
        return <HeartPulse className={className} />;
      default:
        return <Award className={className} />;
    }
  };

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const filteredAchievements = achievements.filter(
    (a) => filter === 'all' || a.category === filter
  );

  return (
    <div className="w-full min-h-screen bg-space-950 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <Badge variant="amber" size="md">
            Astronaut Honors & Commendations
          </Badge>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Mission Badges
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-sans">
            Earn official mission pins as you master resource recycling, survive solar storms, and unlock breakthroughs in closed-loop extraterrestrial habitat engineering.
          </p>

          <div className="pt-2 font-mono text-xs text-sky-400 font-bold">
            {unlockedCount} of {achievements.length} Badges Awarded
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {['all', 'survival', 'engineering', 'science', 'exploration'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold capitalize transition-all ${
                filter === cat
                  ? 'bg-amber-500 text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                  : 'bg-space-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredAchievements.map((ach) => (
            <div
              key={ach.id}
              className={`p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between space-y-4 ${
                ach.unlocked
                  ? 'bg-space-900/80 border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                  : 'bg-space-950/60 border-slate-900 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`p-3.5 rounded-2xl border ${
                    ach.unlocked
                      ? 'bg-amber-950/50 border-amber-500/40'
                      : 'bg-slate-900/50 border-slate-800'
                  }`}
                >
                  {getAchievementIcon(ach.icon, ach.unlocked)}
                </div>

                <Badge variant={ach.unlocked ? 'amber' : 'slate'} size="sm">
                  {ach.unlocked ? 'Awarded' : 'Locked'}
                </Badge>
              </div>

              <div>
                <h3 className="font-display font-bold text-base text-white">{ach.title}</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed font-sans">
                  {ach.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 font-mono text-[11px] text-slate-500 flex items-center justify-between">
                <span className="uppercase">{ach.category}</span>
                {ach.unlocked && ach.unlockedAt && (
                  <span className="text-amber-400/80">
                    {new Date(ach.unlockedAt).toLocaleDateString()}
                  </span>
                )}
                {!ach.unlocked && (
                  <span className="flex items-center gap-1 text-slate-600">
                    <Lock className="w-3 h-3" /> Undiscovered
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
