import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { Button } from '../common/Button';
import { soundFx } from '../../services/audioService';

export const TutorialOverlay: React.FC = () => {
  const { isTutorialActive, tutorialStep, nextTutorialStep, skipTutorial } = useGameStore();

  if (!isTutorialActive) return null;

  const TUTORIAL_STEPS = [
    {
      title: 'Welcome, Junior Astronaut!',
      speaker: 'Cmdr. Maya Lin',
      avatar: '👩‍🚀',
      message:
        'Congratulations on being assigned as Mission Commander of Outpost Odyssey! Beyond Earth, human survival requires balancing life-support systems, power, and scientific progress. Let me walk you through your mission dashboard.',
      targetHint: 'Overview of the base',
    },
    {
      title: 'Resource Life Support Bar',
      speaker: 'Cmdr. Maya Lin',
      avatar: '👩‍🚀',
      message:
        'Look at the top resource bar. Oxygen, Water, Food, and Power must stay above zero. If Oxygen reaches zero or Crew Health drops to zero, the expedition fails! Watch the daily net change arrows (+/-) to know if you are gaining or losing reserves.',
      targetHint: 'Check your Oxygen and Power meters above',
    },
    {
      title: 'Building & Upgrading Infrastructure',
      speaker: 'Flight Eng. Tariq Vance',
      avatar: '👨‍🔧',
      message:
        'Click on any building module on the base canvas or click the + BUILD button to construct facilities. Solar arrays produce electricity, while life support and greenhouses consume it. Upgrade modules with construction supplies to boost their output!',
      targetHint: 'Explore the building construction menu',
    },
    {
      title: 'Daily Strategic Directives',
      speaker: 'Cmdr. Maya Lin',
      avatar: '👩‍🚀',
      message:
        'Every day brings unexpected situations: power brownouts, space weather warnings, or astrobiology discoveries. Click "Strategic Directives" to choose how to allocate energy and shelter your crew. Every choice involves real engineering trade-offs!',
      targetHint: 'Open daily strategic directives',
    },
    {
      title: 'Advancing Time: Sol Cycle',
      speaker: 'Cmdr. Maya Lin',
      avatar: '👩‍🚀',
      message:
        'When you have finished constructing, upgrading, and making decisions for the day, click the "End Day" button! The simulation engine calculates your production and consumption for the next 24 hours. Good luck, Commander!',
      targetHint: 'Click End Day to simulate 24 hours',
    },
  ];

  const currentStepData = TUTORIAL_STEPS[Math.min(tutorialStep, TUTORIAL_STEPS.length - 1)];
  const isLastStep = tutorialStep >= TUTORIAL_STEPS.length - 1;

  return (
    <div className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 pointer-events-none animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="w-full max-w-xl p-4 sm:p-5 rounded-2xl bg-space-900/95 border border-sky-400/50 backdrop-blur-xl shadow-[0_0_35px_rgba(56,189,248,0.25)] pointer-events-auto space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl p-1 rounded-lg bg-sky-950/80 border border-sky-500/30">
              {currentStepData.avatar}
            </span>
            <div>
              <span className="font-display font-bold text-sm text-sky-300">
                {currentStepData.speaker}
              </span>
              <p className="text-[10px] font-mono text-slate-400">
                Step {tutorialStep + 1} of {TUTORIAL_STEPS.length}: {currentStepData.title}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              skipTutorial();
            }}
            className="text-xs text-slate-400 hover:text-slate-200 font-mono px-2 py-1 rounded hover:bg-slate-800"
          >
            Skip Tutorial
          </button>
        </div>

        {/* Message */}
        <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
          {currentStepData.message}
        </p>

        {/* Footer controls */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-[11px] font-mono text-amber-400">
            🎯 {currentStepData.targetHint}
          </span>

          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              if (isLastStep) {
                skipTutorial();
              } else {
                nextTutorialStep();
              }
            }}
            icon={<ArrowRight className="w-3.5 h-3.5" />}
            iconPosition="right"
          >
            {isLastStep ? 'Ready to Command!' : 'Next Tip'}
          </Button>
        </div>
      </div>
    </div>
  );
};
