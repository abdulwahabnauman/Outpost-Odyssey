import React from 'react';
import {
  Rocket,
  Play,
  Compass,
  Trophy,
  Flame,
  Sparkles,
  Sun,
  ChevronRight,
  Shield,
  Activity,
  Globe,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { StorageService } from '../../services/storageService';
import { soundFx } from '../../services/audioService';

export const HomePage: React.FC = () => {
  const { setView, startTutorial, continueSavedMission, spaceWeather, achievements } = useGameStore();
  const hasSavedGame = StorageService.hasSavedMission();
  const savedMission = StorageService.loadActiveMission();
  const unlockedAchievementsCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="w-full min-h-screen bg-space-950 text-slate-100 flex flex-col starfield-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-20">
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          {/* Top NASA Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-[11px] font-mono text-slate-300 tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>NASA Space Apps Challenge 2026 • Mission Trainer</span>
          </div>

          {/* Main Title & Tagline */}
          <div className="space-y-3">
            <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-white leading-none">
              OUTPOST <span className="text-sky-400">ODYSSEY</span>
            </h1>
            <p className="font-display font-medium text-lg sm:text-xl text-slate-300 tracking-wide max-w-xl mx-auto">
              Your Mission. Your Choices. <span className="text-sky-400 font-semibold">Their Survival.</span>
            </p>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed font-sans">
              Take command of humanity’s first permanent settlements on the Moon and Mars. Balance closed-loop life support, power distribution, and crew health against solar storms and deep space hazards.
            </p>
          </div>

          {/* Primary CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            {hasSavedGame && savedMission && (
              <Button
                variant="lunar"
                size="md"
                onClick={() => {
                  soundFx.playClick();
                  continueSavedMission();
                }}
                icon={<Play className="w-4 h-4 fill-current" />}
              >
                Continue Mission ({savedMission.destination === 'moon' ? 'Moon' : 'Mars'} • Sol {savedMission.currentDay})
              </Button>
            )}

            <Button
              variant="mars"
              size="md"
              onClick={() => {
                soundFx.playClick();
                setView('destinations');
              }}
              icon={<Compass className="w-4 h-4" />}
            >
              Start New Outpost
            </Button>

            <Button
              variant="secondary"
              size="md"
              onClick={() => {
                soundFx.playClick();
                startTutorial();
              }}
              icon={<Rocket className="w-4 h-4 text-sky-400" />}
            >
              Junior Astronaut Tutorial
            </Button>
          </div>

          {/* Live NASA Space Weather Banner & Quick Stats */}
          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-3 text-left pt-2">
            {/* Live Weather Card */}
            <div className="md:col-span-2 p-3.5 rounded-xl bg-space-900/90 border border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-amber-400 flex-shrink-0">
                  <Sun className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-slate-200 uppercase tracking-wide">
                      NASA Heliophysics Telemetry
                    </span>
                    <Badge variant="cyan" size="sm">
                      {spaceWeather.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400 font-sans mt-0.5">
                    Solar Activity: <strong className="text-amber-400 uppercase">{spaceWeather.calculatedHazardLevel}</strong> • {spaceWeather.educationalSummary}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  soundFx.playClick();
                  setView('science');
                }}
                className="text-xs font-mono text-sky-400 hover:text-sky-300 font-semibold inline-flex items-center gap-1 flex-shrink-0"
              >
                <span>Details</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Astronaut Career Stat Pill */}
            <div
              onClick={() => {
                soundFx.playClick();
                setView('achievements');
              }}
              className="p-3.5 rounded-xl bg-space-900/90 border border-slate-800 flex items-center justify-between cursor-pointer hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-amber-400">
                  <Trophy className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Mission Badges</div>
                  <div className="font-mono font-bold text-sm text-slate-200">
                    {unlockedAchievementsCount} / {achievements.length} Unlocked
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Telemetry Ticker Strip */}
      <div className="w-full border-y border-slate-800/80 bg-space-900/60 py-2 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-[11px] font-mono text-slate-400 gap-4 overflow-x-auto">
          <div className="flex items-center gap-2 flex-shrink-0">
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>MISSION CLOCK: <strong>NOMINAL</strong></span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Globe className="w-3.5 h-3.5 text-sky-400" />
            <span>TARGET WORLDS: <strong>LUNA & MARS</strong></span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>CLOSED-LOOP ECLSS: <strong>OXYGEN + WATER RECYCLING</strong></span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Sun className="w-3.5 h-3.5 text-orange-400" />
            <span>DONKI SPACE WEATHER FEED: <strong>CONNECTED</strong></span>
          </div>
        </div>
      </div>

      {/* Feature Showcase Grid */}
      <section className="py-12 border-t border-slate-900 bg-space-900/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-2 mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Authentic Space Exploration Simulation
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-sans">
              Designed to teach children and teenagers genuine aerospace engineering trade-offs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Two Worlds */}
            <div
              onClick={() => {
                soundFx.playClick();
                setView('destinations');
              }}
              className="p-6 rounded-2xl bg-space-950/80 border border-slate-800 hover:border-slate-700 cursor-pointer group transition-all space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-sky-950/70 border border-sky-500/30 flex items-center justify-center text-sky-400 group-hover:scale-105 transition-transform">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-100 group-hover:text-sky-300 transition-colors">
                Moon & Mars Destinations
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Experience physical differences in gravity (1/6g vs 3/8g), solar irradiance, vacuum vs thin CO₂ atmosphere, and extreme temperature swings.
              </p>
              <span className="text-xs font-mono text-sky-400 inline-flex items-center gap-1 font-semibold">
                Select Planet <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* Card 2: Campaign Mode */}
            <div
              onClick={() => {
                soundFx.playClick();
                setView('campaign');
              }}
              className="p-6 rounded-2xl bg-space-950/80 border border-slate-800 hover:border-slate-700 cursor-pointer group transition-all space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-950/70 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                <Trophy className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-100 group-hover:text-amber-300 transition-colors">
                6-Stage Campaign
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Progress from your first 3-day lunar foothold, through solar radiation superstorms and grid blackouts, to permanent self-sufficient Martian cities.
              </p>
              <span className="text-xs font-mono text-amber-400 inline-flex items-center gap-1 font-semibold">
                View Missions <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* Card 3: NASA Open Data */}
            <div
              onClick={() => {
                soundFx.playClick();
                setView('science');
              }}
              className="p-6 rounded-2xl bg-space-950/80 border border-slate-800 hover:border-slate-700 cursor-pointer group transition-all space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-950/70 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-105 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-100 group-hover:text-purple-300 transition-colors">
                NASA Open Science Data
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Connect directly with real heliophysics space weather from NASA DONKI and astronaut biological research studies from NASA OSDR.
              </p>
              <span className="text-xs font-mono text-purple-400 inline-flex items-center gap-1 font-semibold">
                Explore Science <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge & Free Play Quick Launcher */}
      <section className="py-12 border-t border-slate-900 bg-space-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-space-900 via-slate-900 to-space-950 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Flame className="w-5 h-5 text-orange-400" />
                <h3 className="font-display font-bold text-xl text-white">
                  Ready for Emergency Challenges?
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 max-w-xl font-sans">
                Test your crisis management in high-stakes scenarios: survive sudden electrical grid blackouts, coronal mass ejection blasts, or catastrophic water filtration leaks.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="mars"
                size="md"
                onClick={() => {
                  soundFx.playClick();
                  setView('challenges');
                }}
              >
                Play Challenges
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  soundFx.playClick();
                  setView('destinations');
                }}
              >
                Free Play Sandbox
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
