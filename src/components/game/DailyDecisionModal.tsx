import React from 'react';
import {
  Compass,
  HelpCircle,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { soundFx } from '../../services/audioService';

interface DailyDecisionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DailyDecisionModal: React.FC<DailyDecisionModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { activeDecision, chooseDecisionOption, destination, currentDay } = useGameStore();

  if (!activeDecision) return null;

  const isMars = destination === 'mars';

  const urgencyBadge = {
    low: <Badge variant="slate" size="sm">Standard Priority</Badge>,
    medium: <Badge variant="cyan" size="sm">Moderate Urgency</Badge>,
    high: <Badge variant="amber" size="sm">High Priority</Badge>,
    critical: <Badge variant="rose" size="sm" pulse>Critical Priority</Badge>,
  }[activeDecision.urgency];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Day ${currentDay} Commander Directive`}
      subtitle={`Strategic Operations • ${activeDecision.category.toUpperCase()}`}
      icon={<Compass className="w-5 h-5" />}
      maxWidth="xl"
      variant={isMars ? 'mars' : 'lunar'}
    >
      <div className="space-y-4">
        {/* Situation Header */}
        <div className="p-4 rounded-xl bg-space-950/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display font-bold text-base text-slate-100">
              {activeDecision.title}
            </h4>
            {urgencyBadge}
          </div>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">
            {activeDecision.situation}
          </p>

          {/* NASA Context Fact */}
          <div className="pt-2 border-t border-slate-800/80 flex items-start gap-2 text-xs font-sans text-sky-300">
            <HelpCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-sky-400" />
            <span>
              <strong>Scientific Background:</strong> {activeDecision.contextFact}
            </span>
          </div>
        </div>

        {/* Options Selection */}
        <div className="space-y-2.5">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
            Choose Course of Action:
          </span>

          {activeDecision.options.map((option) => {
            const isSelected = activeDecision.chosenOptionId === option.id;

            return (
              <div
                key={option.id}
                onClick={() => {
                  soundFx.playClick();
                  chooseDecisionOption(activeDecision.id, option.id);
                }}
                className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-200 group relative ${
                  isSelected
                    ? 'bg-sky-950/90 border-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.25)]'
                    : 'bg-space-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm text-slate-100 group-hover:text-sky-300 transition-colors">
                        {option.label}
                      </span>
                      {isSelected && (
                        <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" /> SELECTED
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      {option.description}
                    </p>
                  </div>

                  <span className="p-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Consequences / Cost preview */}
                <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-amber-400">
                  <span>Trade-off: {option.costDescription}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Confirm / Close Button */}
        <div className="pt-2 flex justify-end">
          <Button variant={isMars ? 'mars' : 'lunar'} size="md" onClick={onClose}>
            {activeDecision.chosenOptionId ? 'Confirm Strategy & Return' : 'Decide Later'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
