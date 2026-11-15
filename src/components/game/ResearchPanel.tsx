import React, { useState } from 'react';
import {
  FlaskConical,
  CheckCircle2,
  Sparkles,
  Layers,
  ArrowRight,
  Shield,
  Zap,
  Sprout,
  Radio,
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
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'life_support' | 'energy' | 'deep_space'>('all');

  const isMars = destination === 'mars';
  const completedCount = unlockedResearch.filter((r) => r.completed).length;

  // Filter research items
  const filteredResearch = unlockedResearch.filter((topic) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'life_support') return topic.category === 'life_support' || topic.category === 'agriculture';
    if (selectedCategory === 'energy') return topic.category === 'energy' || topic.category === 'shielding';
    if (selectedCategory === 'deep_space') return topic.category === 'science';
    return true;
  });

  // Assign tiers based on cost thresholds: Tier 1 (<= 25), Tier 2 (30-35), Tier 3 (>= 40)
  const getTier = (cost: number) => {
    if (cost <= 25) return { number: 1, label: 'Tier 1 • Surface Fundamentals' };
    if (cost <= 35) return { number: 2, label: 'Tier 2 • Closed-Loop Infrastructure' };
    return { number: 3, label: 'Tier 3 • Autonomous Expansion' };
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'agriculture':
        return <Sprout className="w-3.5 h-3.5 text-emerald-400" />;
      case 'shielding':
        return <Shield className="w-3.5 h-3.5 text-indigo-400" />;
      case 'energy':
        return <Zap className="w-3.5 h-3.5 text-amber-400" />;
      case 'life_support':
        return <FlaskConical className="w-3.5 h-3.5 text-sky-400" />;
      case 'science':
        return <Radio className="w-3.5 h-3.5 text-purple-400" />;
      default:
        return <FlaskConical className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Astrobiology & Advanced Systems Research Matrix"
      subtitle={`Available Research Telemetry: ${resources.researchPoints.current} SCI`}
      icon={<FlaskConical className="w-5 h-5 text-purple-400" />}
      maxWidth="2xl"
      variant={isMars ? 'mars' : 'lunar'}
    >
      <div className="space-y-4">
        {/* Progress & Telemetry Header */}
        <div className="p-3.5 rounded-xl bg-space-950/80 border border-slate-800 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-950/50 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold">
              {completedCount}/{unlockedResearch.length}
            </div>
            <div>
              <span className="text-slate-200 font-bold">Scientific Advancements</span>
              <p className="text-[11px] text-slate-400">
                {completedCount === unlockedResearch.length
                  ? 'All technological breakthroughs deployed!'
                  : `${unlockedResearch.length - completedCount} projects pending flight qualification`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-purple-300 font-bold bg-purple-950/40 border border-purple-500/30 px-2.5 py-1 rounded-lg">
              {resources.researchPoints.current} SCI Available
            </span>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => {
              soundFx.playClick();
              setSelectedCategory('all');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-purple-600 text-white'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            All Disciplines
          </button>
          <button
            onClick={() => {
              soundFx.playClick();
              setSelectedCategory('life_support');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-colors ${
              selectedCategory === 'life_support'
                ? 'bg-purple-600 text-white'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            ECLSS & Biosystems
          </button>
          <button
            onClick={() => {
              soundFx.playClick();
              setSelectedCategory('energy');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-colors ${
              selectedCategory === 'energy'
                ? 'bg-purple-600 text-white'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Power & Sintered Shielding
          </button>
          <button
            onClick={() => {
              soundFx.playClick();
              setSelectedCategory('deep_space');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-colors ${
              selectedCategory === 'deep_space'
                ? 'bg-purple-600 text-white'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Laser Comms & Data
          </button>
        </div>

        {/* Research Topics Matrix */}
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {filteredResearch.map((topic) => {
            const canAfford = resources.researchPoints.current >= topic.cost;
            const tier = getTier(topic.cost);

            return (
              <div
                key={topic.id}
                className={`p-4 rounded-xl border transition-all ${
                  topic.completed
                    ? 'bg-purple-950/20 border-purple-500/40 text-purple-200'
                    : 'bg-space-950/70 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 flex items-center gap-1">
                        <Layers className="w-3 h-3 text-purple-400" />
                        {tier.label}
                      </span>

                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 flex items-center gap-1">
                        {getCategoryIcon(topic.category)}
                        {topic.category.toUpperCase()}
                      </span>

                      {topic.completed && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 font-bold ml-auto sm:ml-0">
                          <CheckCircle2 className="w-3.5 h-3.5" /> DEPLOYED
                        </span>
                      )}
                    </div>

                    <h4 className="font-display font-bold text-sm text-slate-100">
                      {topic.title}
                    </h4>

                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {topic.description}
                    </p>
                  </div>

                  <div className="flex items-center sm:flex-col items-end gap-2 flex-shrink-0">
                    {!topic.completed ? (
                      <Button
                        variant={isMars ? 'mars' : 'lunar'}
                        size="sm"
                        disabled={!canAfford}
                        onClick={() => {
                          soundFx.playResearchUnlock();
                          conductResearch(topic.id);
                        }}
                        icon={<ArrowRight className="w-3.5 h-3.5" />}
                      >
                        Research ({topic.cost} SCI)
                      </Button>
                    ) : (
                      <Badge variant="emerald" size="sm">
                        Online
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Permanent Colony Benefit */}
                <div className="mt-3 p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-[11px] font-mono text-emerald-300 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 flex-shrink-0 text-emerald-400" />
                  <span>
                    <strong>Permanent Colony Benefit:</strong> {topic.effectDescription}
                  </span>
                </div>

                {/* NASA Research Connection */}
                <div className="mt-2 p-2.5 rounded-lg bg-sky-950/25 border border-sky-500/20 text-xs font-sans text-sky-200 space-y-1">
                  <div className="text-[11px] font-mono text-sky-400 font-semibold">
                    NASA Flight Experiment: {topic.nasaConnection}
                  </div>
                  <p className="text-[11px] text-slate-300">
                    <strong>Aerospace Science:</strong> {topic.scientificConcept}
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
