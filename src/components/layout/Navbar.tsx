import React, { useState } from 'react';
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
  Menu,
  X,
  Radio,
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
    isGameOver,
    isVictory,
  } = useGameStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ambientActive, setAmbientActive] = useState(false);

  const toggleSound = () => {
    updateSettings({ soundEnabled: !settings.soundEnabled });
    if (!settings.soundEnabled) {
      soundFx.playClick();
    }
  };

  const toggleAmbient = () => {
    if (ambientActive) {
      soundFx.stopAmbientHum();
      setAmbientActive(false);
    } else {
      soundFx.startAmbientHum();
      setAmbientActive(true);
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
    { id: 'landing', label: 'Home', icon: <Rocket className="w-3.5 h-3.5" /> },
    { id: 'destinations', label: 'Destinations', icon: <Compass className="w-3.5 h-3.5" /> },
    { id: 'campaign', label: 'Campaign', icon: <Trophy className="w-3.5 h-3.5" /> },
    { id: 'challenges', label: 'Challenges', icon: <Flame className="w-3.5 h-3.5" /> },
    { id: 'science', label: 'Science', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'achievements', label: 'Badges', icon: <Award className="w-3.5 h-3.5" /> },
  ] as const;

  const handleNavClick = (viewId: typeof navItems[number]['id']) => {
    soundFx.playClick();
    setView(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-space-950/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Brand Block */}
        <div
          onClick={() => handleNavClick('landing')}
          className="flex items-center gap-2 cursor-pointer group select-none flex-shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-sky-950/70 border border-sky-500/30 flex items-center justify-center text-sky-400 transition-colors group-hover:border-sky-400">
            <Rocket className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-display font-black text-sm sm:text-base tracking-tight text-white">
              OUTPOST<span className="text-sky-400">ODYSSEY</span>
            </span>
            <span className="hidden md:inline-block text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-slate-400 uppercase tracking-wider">
              NASA Apps 2026
            </span>
          </div>
        </div>

        {/* Center Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5 bg-slate-900/70 p-1 rounded-xl border border-slate-800/80 flex-shrink-0">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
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
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Space Weather Status Pill */}
          <button
            onClick={() => {
              soundFx.playClick();
              setView('science');
            }}
            title="NASA DONKI Solar Telemetry"
            className={`hidden md:flex items-center gap-1.5 px-2 py-1 rounded-lg text-[10px] font-mono font-semibold border transition-colors whitespace-nowrap ${weatherBadgeColor}`}
          >
            {spaceWeather.calculatedHazardLevel === 'severe' ? (
              <ShieldAlert className="w-3 h-3" />
            ) : (
              <Sun className="w-3 h-3" />
            )}
            <span>SOLAR:</span>
            <span className="uppercase">{spaceWeather.calculatedHazardLevel}</span>
          </button>

          {/* Active Mission Quick Resume button */}
          {hasActiveGame && currentView !== 'gameplay' && (
            <button
              onClick={() => {
                soundFx.playClick();
                setView('gameplay');
              }}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-500/20 border border-emerald-500/40 hover:bg-emerald-500/30 text-emerald-300 transition-all whitespace-nowrap"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Sol {currentDay}</span>
            </button>
          )}

          {/* Utility Icon Cluster */}
          <div className="flex items-center bg-slate-900/80 border border-slate-800 rounded-lg p-0.5">
            {/* Ambient Cosmic Drone Hum Toggle */}
            <button
              onClick={toggleAmbient}
              title={ambientActive ? 'Mute Deep Space Ambient Drone' : 'Enable Deep Space Ambient Drone'}
              className={`p-1.5 rounded-md transition-colors ${
                ambientActive
                  ? 'bg-sky-500/20 text-sky-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              title={settings.soundEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
              className="p-1.5 rounded-md text-slate-400 hover:text-slate-200 transition-colors"
            >
              {settings.soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-rose-400" />
              )}
            </button>

            {/* Settings */}
            <button
              onClick={() => {
                soundFx.playClick();
                setView('settings');
              }}
              className="p-1.5 rounded-md text-slate-400 hover:text-slate-200 transition-colors"
              title="Settings"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => {
              soundFx.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            title="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4 text-sky-400" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-space-950/95 border-b border-slate-800/80 px-4 py-3 space-y-1 animate-in slide-in-from-top-2 duration-150">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-mono font-medium transition-all ${
                  isActive
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                    : 'text-slate-300 hover:bg-slate-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
