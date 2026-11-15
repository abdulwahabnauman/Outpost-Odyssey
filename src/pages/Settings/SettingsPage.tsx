import React, { useState } from 'react';
import {
  Volume2,
  RotateCcw,
  ShieldAlert,
  CheckCircle,
  Eye,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, resetAllProgress, startTutorial } = useGameStore();
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [resetSuccessMessage, setResetSuccessMessage] = useState(false);

  const handleReset = () => {
    resetAllProgress();
    setIsResetConfirmOpen(false);
    setResetSuccessMessage(true);
    setTimeout(() => setResetSuccessMessage(false), 3000);
  };

  return (
    <div className="w-full min-h-screen bg-space-950 py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <Badge variant="cyan" size="md">
            Mission Control Configuration
          </Badge>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Settings & Audio
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-sans">
            Customize telemetry audio synthesis, visual animations, difficulty baseline, and session data.
          </p>
        </div>

        {resetSuccessMessage && (
          <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-xs font-mono text-center flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>All local mission progress and save data reset successfully!</span>
          </div>
        )}

        {/* Audio Preferences Card */}
        <div className="p-6 rounded-3xl bg-space-900/80 border border-slate-800 space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Volume2 className="w-5 h-5 text-sky-400" />
            <h3 className="font-display font-bold text-base text-white">Audio & Acoustics</h3>
          </div>

          <div className="space-y-4">
            {/* Sound Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <span className="font-display font-medium text-sm text-slate-200">
                  Sound Effects (Synthesized Tones)
                </span>
                <p className="text-xs text-slate-400 font-sans">
                  Play Web Audio API clicks, construction chimes, and warning alerts
                </p>
              </div>

              <button
                onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.soundEnabled ? 'bg-sky-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.soundEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Volume Slider */}
            {settings.soundEnabled && (
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-xs font-mono text-slate-400">
                  <span>Synthesizer Volume:</span>
                  <span className="text-sky-400 font-bold">
                    {Math.round(settings.soundVolume * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.soundVolume}
                  onChange={(e) => updateSettings({ soundVolume: parseFloat(e.target.value) })}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
                />
              </div>
            )}
          </div>
        </div>

        {/* Accessibility & Visual Card */}
        <div className="p-6 rounded-3xl bg-space-900/80 border border-slate-800 space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Eye className="w-5 h-5 text-purple-400" />
            <h3 className="font-display font-bold text-base text-white">Accessibility & Motion</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-display font-medium text-sm text-slate-200">
                  Reduced Motion
                </span>
                <p className="text-xs text-slate-400 font-sans">
                  Minimizes visual pulsing and sliding animations
                </p>
              </div>

              <button
                onClick={() => updateSettings({ reducedMotion: !settings.reducedMotion })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.reducedMotion ? 'bg-purple-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.reducedMotion ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-display font-medium text-sm text-slate-200">
                  Automatic Saving
                </span>
                <p className="text-xs text-slate-400 font-sans">
                  Saves mission telemetry automatically when simulated day advances
                </p>
              </div>

              <button
                onClick={() => updateSettings({ autoSave: !settings.autoSave })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.autoSave ? 'bg-sky-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.autoSave ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Tutorial & Orientation Card */}
        <div className="p-6 rounded-3xl bg-space-900/80 border border-slate-800 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-base text-white">
              Junior Astronaut Tutorial
            </h3>
            <p className="text-xs text-slate-400 font-sans mt-0.5">
              Replay the step-by-step walkthrough guided by Commander Maya Lin
            </p>
          </div>

          <Button variant="secondary" size="md" onClick={startTutorial}>
            Launch Tutorial
          </Button>
        </div>

        {/* Reset Progress Danger Zone */}
        <div className="p-6 rounded-3xl bg-rose-950/20 border border-rose-500/30 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-base text-rose-300">
              Clear Mission Records
            </h3>
            <p className="text-xs text-slate-400 font-sans mt-0.5">
              Erase all campaign mission stars, achievements, and active saves from this browser
            </p>
          </div>

          <Button
            variant="danger"
            size="md"
            onClick={() => setIsResetConfirmOpen(true)}
            icon={<RotateCcw className="w-4 h-4" />}
          >
            Reset Progress
          </Button>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      <Modal
        isOpen={isResetConfirmOpen}
        onClose={() => setIsResetConfirmOpen(false)}
        title="Confirm Progress Reset"
        subtitle="This action cannot be undone."
        icon={<ShieldAlert className="w-5 h-5 text-rose-400" />}
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
            Are you sure you want to reset all saved missions, campaign unlocks, and earned astronaut badges?
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setIsResetConfirmOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="danger" size="md" onClick={handleReset}>
              Yes, Reset Everything
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
