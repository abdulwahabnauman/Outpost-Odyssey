import React, { useState, useEffect } from 'react';
import {
  Wrench,
  FlaskConical,
  Users,
  Compass,
  Play,
  Terminal,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { BuildingState } from '../../types/game';
import { ResourceBar } from '../../components/game/ResourceBar';
import { OutpostCanvas } from '../../components/game/OutpostCanvas';
import { BuildingPanel } from '../../components/game/BuildingPanel';
import { DailyDecisionModal } from '../../components/game/DailyDecisionModal';
import { EventsPanel } from '../../components/game/EventsPanel';
import { ObjectivesPanel } from '../../components/game/ObjectivesPanel';
import { ResearchPanel } from '../../components/game/ResearchPanel';
import { CrewPanel } from '../../components/game/CrewPanel';
import { MissionLog } from '../../components/game/MissionLog';
import { TutorialOverlay } from '../../components/game/TutorialOverlay';
import { SolDebriefModal } from '../../components/game/SolDebriefModal';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';

export const GameplayPage: React.FC = () => {
  const {
    missionTitle,
    missionSubtitle,
    currentDay,
    destination,
    mode,
    advanceDay,
    activeDecision,
    activeEvents,
    isGameOver,
    isVictory,
  } = useGameStore();

  const [isBuildingPanelOpen, setIsBuildingPanelOpen] = useState(false);
  const [selectedBuilding, setSelectedBuilding] = useState<BuildingState | null>(null);
  const [isDecisionModalOpen, setIsDecisionModalOpen] = useState(false);
  const [isResearchPanelOpen, setIsResearchPanelOpen] = useState(false);
  const [isCrewPanelOpen, setIsCrewPanelOpen] = useState(false);
  const [isLogOpen, setIsLogOpen] = useState(false);
  const [isDebriefOpen, setIsDebriefOpen] = useState(false);
  const [debriefDay, setDebriefDay] = useState(1);

  const isMars = destination === 'mars';

  const handleAdvanceDay = () => {
    const prevDay = currentDay;
    advanceDay();
    const state = useGameStore.getState();
    if (!state.isGameOver && !state.isVictory) {
      setDebriefDay(prevDay);
      setIsDebriefOpen(true);
    }
  };

  const handleSelectBuilding = (building: BuildingState) => {
    setSelectedBuilding(building);
    setIsBuildingPanelOpen(true);
  };

  const handleOpenBuildMenu = () => {
    setSelectedBuilding(null);
    setIsBuildingPanelOpen(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore keystrokes inside form inputs
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.key === 'Escape') {
        setIsBuildingPanelOpen(false);
        setIsDecisionModalOpen(false);
        setIsResearchPanelOpen(false);
        setIsCrewPanelOpen(false);
        setIsDebriefOpen(false);
        return;
      }

      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        if (isDebriefOpen) {
          setIsDebriefOpen(false);
        } else if (!isGameOver && !isVictory) {
          handleAdvanceDay();
        }
        return;
      }

      if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        setIsBuildingPanelOpen((prev) => !prev);
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        setIsResearchPanelOpen((prev) => !prev);
      } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        setIsCrewPanelOpen((prev) => !prev);
      } else if (e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        setIsDecisionModalOpen((prev) => !prev);
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        setIsLogOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDebriefOpen, isGameOver, isVictory, currentDay]);

  return (
    <div className="w-full min-h-screen bg-space-950 flex flex-col pb-12">
      {/* Resource Header Bar */}
      <ResourceBar />

      <main className="max-w-7xl mx-auto px-3 sm:px-6 w-full pt-4 space-y-4 flex-1">
        {/* Mission Sub-header / Status Alert Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-space-900/80 border border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display font-extrabold text-lg text-white">
                {missionTitle}
              </h2>
              <Badge variant={isMars ? 'orange' : 'cyan'} size="sm">
                {destination.toUpperCase()}
              </Badge>
              <Badge variant="slate" size="sm">
                {mode.toUpperCase()}
              </Badge>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-0.5">{missionSubtitle}</p>
          </div>

          <div className="flex items-center gap-2">
            {/* Decision prompt alert button if decision pending */}
            {activeDecision && !activeDecision.chosenOptionId && (
              <button
                onClick={() => setIsDecisionModalOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/50 text-amber-300 text-xs font-mono font-bold flex items-center gap-1.5 animate-pulse shadow-[0_0_12px_rgba(245,158,11,0.3)] hover:bg-amber-500/30 transition-colors"
              >
                <Compass className="w-4 h-4" />
                <span>Directive Required!</span>
              </button>
            )}

            <button
              onClick={() => setIsLogOpen(!isLogOpen)}
              className={`p-2 rounded-xl border flex items-center gap-1.5 text-xs font-mono transition-colors ${isLogOpen
                ? 'bg-sky-950 border-sky-500/40 text-sky-300'
                : 'bg-space-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              title="Toggle Operations Log"
            >
              <Terminal className="w-4 h-4" />
              <span className="hidden sm:inline">Telemetry Log</span>
            </button>
          </div>
        </div>

        {/* Main Grid: Outpost Canvas + Side Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Visual Base (Canvas) */}
          <div className="lg:col-span-2 space-y-4">
            <OutpostCanvas
              onSelectBuilding={handleSelectBuilding}
              onOpenBuildMenu={handleOpenBuildMenu}
            />

            {/* Bottom Command Controls Deck */}
            <div className="p-3.5 rounded-2xl bg-space-900/80 border border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="glass"
                  size="sm"
                  onClick={handleOpenBuildMenu}
                  icon={<Wrench className="w-4 h-4 text-amber-400" />}
                >
                  <span>Construct</span>
                  <kbd className="hidden sm:inline-block ml-1 px-1 py-0.2 rounded bg-black/40 border border-slate-700 text-[10px] text-slate-400 font-mono">B</kbd>
                </Button>

                <Button
                  variant="glass"
                  size="sm"
                  onClick={() => setIsResearchPanelOpen(true)}
                  icon={<FlaskConical className="w-4 h-4 text-purple-400" />}
                >
                  <span>Research</span>
                  <kbd className="hidden sm:inline-block ml-1 px-1 py-0.2 rounded bg-black/40 border border-slate-700 text-[10px] text-slate-400 font-mono">R</kbd>
                </Button>

                <Button
                  variant="glass"
                  size="sm"
                  onClick={() => setIsCrewPanelOpen(true)}
                  icon={<Users className="w-4 h-4 text-sky-400" />}
                >
                  <span>Crew</span>
                  <kbd className="hidden sm:inline-block ml-1 px-1 py-0.2 rounded bg-black/40 border border-slate-700 text-[10px] text-slate-400 font-mono">C</kbd>
                </Button>

                <Button
                  variant="glass"
                  size="sm"
                  onClick={() => setIsDecisionModalOpen(true)}
                  icon={<Compass className="w-4 h-4 text-emerald-400" />}
                >
                  <span>Directives</span>
                  <kbd className="hidden sm:inline-block ml-1 px-1 py-0.2 rounded bg-black/40 border border-slate-700 text-[10px] text-slate-400 font-mono">D</kbd>
                </Button>
              </div>

              {/* End Day Button */}
              <Button
                variant={isMars ? 'mars' : 'lunar'}
                size="md"
                onClick={handleAdvanceDay}
                disabled={isGameOver || isVictory}
                icon={<Play className="w-4 h-4 fill-current" />}
              >
                <span>End Sol {currentDay}</span>
                <kbd className="hidden md:inline-block ml-1.5 px-1.5 py-0.2 rounded bg-black/30 border border-white/20 text-[10px] font-mono">Space</kbd>
              </Button>
            </div>

            {/* Collapsible Mission Log */}
            {isLogOpen && <MissionLog />}
          </div>

          {/* Right Sidebar: Objectives & Environmental Events */}
          <div className="space-y-4">
            {/* Objectives Panel */}
            <div className="p-4 rounded-2xl bg-space-900/80 border border-slate-800 space-y-3">
              <h3 className="font-display font-bold text-sm text-slate-100 flex items-center gap-2">
                <span>Mission Objectives</span>
              </h3>
              <ObjectivesPanel />
            </div>

            {/* Space Weather & Environmental Events Panel */}
            <div className="p-4 rounded-2xl bg-space-900/80 border border-slate-800 space-y-3">
              <h3 className="font-display font-bold text-sm text-slate-100 flex items-center justify-between">
                <span>Environmental Hazards</span>
                <span className="text-[10px] font-mono text-slate-400">
                  {activeEvents.length} Active
                </span>
              </h3>
              <EventsPanel />
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      <BuildingPanel
        isOpen={isBuildingPanelOpen}
        onClose={() => setIsBuildingPanelOpen(false)}
        selectedBuilding={selectedBuilding}
      />

      <DailyDecisionModal
        isOpen={isDecisionModalOpen}
        onClose={() => setIsDecisionModalOpen(false)}
      />

      <ResearchPanel
        isOpen={isResearchPanelOpen}
        onClose={() => setIsResearchPanelOpen(false)}
      />

      <CrewPanel
        isOpen={isCrewPanelOpen}
        onClose={() => setIsCrewPanelOpen(false)}
      />

      <SolDebriefModal
        isOpen={isDebriefOpen}
        onClose={() => setIsDebriefOpen(false)}
        previousDay={debriefDay}
      />

      {/* Guided Tutorial Overlay if Active */}
      <TutorialOverlay />
    </div>
  );
};
