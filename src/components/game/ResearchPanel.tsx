import React from 'react';
import {
  FlaskConical,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { soundFx } from '../../services/audioService';

interface ResearchPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResearchPanel: React.FC<ResearchPanelProps> = ({ isOpen, onClose }) => {
  const { resources, unlockedResearch, conductResearch, destination } = useGameStore();

  const isMars = destination === 'mars';
  const completedCount = unlockedResearch.filter((r) => r.completed).length;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Astrobiology & Advanced Systems Research"
      subtitle={`Available Scientific Research Points: ${resources.researchPoints.current} SCI`}
      icon={<FlaskConical className="w-5 h-5 text-purple-400" />}
      maxWidth="xl"
      variant={isMars ? 'mars' : 'lunar'}
    >
      <div className="space-y-4">
        {/* Progress Header */}
        <div className="p-3.5 rounded-xl bg-space-950/80 border border-slate-800 flex items-center justify-between font-mono text-xs">
          <span className="text-slate-300">
            Completed Research: <strong className="text-purple-400">{completedCount}</strong> of{' '}
            {unlockedResearch.length} Projects
          </span>
          <Badge variant="purple" size="sm">
            Science Lab Online
          </Badge>
        </div>

        {/* Research Topics Grid */}
        <div className="space-y-3">
          {unlockedResearch.map((topic) => {
            const canAfford = resources.researchPoints.current >= topic.cost;

            return (
              <div
                key={topic.id}
                className={`p-4 rounded-xl border transition-all ${
                  topic.completed
                    ? 'bg-purple-950/25 border-purple-500/40 text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.15)]'
                    : 'bg-space-950/70 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-display font-bold text-sm text-slate-100">
                        {topic.title}
                      </h4>
                      <Badge variant="purple" size="sm">
                        {topic.category}
                      </Badge>
                      {topic.completed && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" /> RESEARCHED
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {topic.description}
                    </p>
                  </div>

                  {!topic.completed && (
                    <Button
                      variant={isMars ? 'mars' : 'lunar'}
                      size="sm"
                      disabled={!canAfford}
                      onClick={() => {
                        soundFx.playResearchUnlock();
                        conductResearch(topic.id);
                      }}
                    >
                      Research ({topic.cost} SCI)
                    </Button>
                  )}
                </div>

                {/* Permanent In-game Bonus */}
                <div className="mt-3 p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/25 text-[11px] font-mono text-emerald-300 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 flex-shrink-0 text-emerald-400" />
                  <span>
                    <strong>Colony Effect:</strong> {topic.effectDescription}
                  </span>
                </div>

                {/* Real-World Scientific Concept & NASA Connection */}
                <div className="mt-2 p-2.5 rounded-lg bg-sky-950/30 border border-sky-500/20 text-xs font-sans text-sky-300 space-y-1">
                  <p>
                    <strong>NASA Engineering Concept:</strong> {topic.scientificConcept}
                  </p>
                  <p className="text-[11px] text-sky-400/90 font-mono">
                    NASA Source: {topic.nasaConnection}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-2 flex justify-end">
          <Button variant="secondary" size="md" onClick={onClose}>
            Back to Outpost
          </Button>
        </div>
      </div>
    </Modal>
  );
};
