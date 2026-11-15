import React from 'react';
import {
  Rocket,
  Compass,
  Trophy,
  Volume2,
  VolumeX,
  Play,
  RotateCcw,
  Sparkles,
  Award,
  Sun,
  ShieldAlert,
  Flame,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { soundFx } from '../../services/audioService';

export const Navbar: React.FC = () => {
  const {
    currentView,
    setView,
    settings,
    updateSettings,
    spaceWeather,
    currentDay,
    missionTitle,
    isGameOver,
    isVictory,
  } = useGameStore();

  const toggleSound = () => {
    updateSettings({ soundEnabled: !settings.soundEnabled });
    if (!settings.soundEnabled) {
      soundFx.playClick();
    }
  };

  const hasActiveGame = currentDay >= 1 && !isGameOver && !isVictory;

  const weatherBadgeColor = {
    low: 'text-emerald-400 bg-emerald-950/60 border-emerald-500/30',
    moderate: 'text-amber-400 bg-amber-950/60 border-amber-500/30',
    elevated: 'text-orange-400 bg-orange-950/60 border-orange-500/30',
    severe: 'text-rose-400 bg-rose-950/70 border-rose-500/40 animate-pulse',
  }[spaceWeather?.calculatedHazardLevel || 'low'];

  const navItems = [
    { id: 'landing', label: 'Home', icon: <Rocket className="w-4 h-4" /> },
    { id: 'destinations', label: 'Destinations', icon: <Compass className="w-4 h-4" /> },
    { id: 'campaign', label: 'Campaign', icon: <Trophy className="w-4 h-4" /> },
    { id: 'challenges', label: 'Challenges', icon: <Flame className="w-4 h-4" /> },
    { id: 'science', label: 'NASA Science', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'achievements', label: 'Achievements', icon: <Award className="w-4 h-4" /> },
  ] as const;

  return (
    <header className="sticky top-0 z-40 w-full bg-space-950/85 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Logo and Brand */}
        <div
          onClick={() => setView('landing')}
          className="flex items-center gap-2.5 cursor-pointer group select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 via-sky-600 to-indigo-900 p-0.5 shadow-[0_0_15px_rgba(56,189,248,0.3)] group-hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] transition-all">
            <div className="w-full h-full bg-space-950 rounded-[10px] flex items-center justify-center text-sky-400">
              <Rocket className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-black text-lg tracking-tight text-white group-hover:text-sky-300 transition-colors">
                OUTPOST<span className="text-sky-400">ODYSSEY</span>
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.2 rounded bg-sky-950 border border-sky-500/30 text-sky-400 font-bold uppercase">
                NASA Space Apps
              </span>
            </div>
            <p className="hidden md:block text-[10px] font-mono text-slate-400">
              Junior Astronaut Mission Trainer
            </p>
          </div>
        </div>

        {/* Center Nav Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800/80">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium font-display transition-all ${
                  isActive
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30 shadow-[0_0_10px_rgba(56,189,248,0.2)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Tools */}
        <div className="flex items-center gap-2">
          {/* Space Weather Status Pill */}
          <button
            onClick={() => setView('science')}
            title="Click to view live NASA Space Weather data"
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium border transition-colors ${weatherBadgeColor}`}
          >
            {spaceWeather.calculatedHazardLevel === 'severe' ? (
              <ShieldAlert className="w-3.5 h-3.5" />
            ) : (
              <Sun className="w-3.5 h-3.5" />
            )}
            <span className="hidden md:inline">SOLAR:</span>
            <span className="uppercase font-bold">{spaceWeather.calculatedHazardLevel}</span>
          </button>

          {/* Active Mission Quick Resume button */}
          {hasActiveGame && currentView !== 'gameplay' && (
            <button
              onClick={() => setView('gameplay')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold font-display bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-slate-950 shadow-[0_0_12px_rgba(16,185,129,0.35)] transition-all animate-pulse"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Resume Sol {currentDay}</span>
            </button>
          )}

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            title={settings.soundEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-sky-300 hover:border-slate-700 transition-colors"
          >
            {settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-rose-400" />}
          </button>

          {/* Mobile Menu Icon (Switches to Settings or nav) */}
          <button
            onClick={() => setView('settings')}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
            title="Settings & Audio"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
