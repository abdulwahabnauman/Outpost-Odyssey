import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Star,
  RotateCcw,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { soundFx } from '../../services/audioService';

export const MissionReportPage: React.FC = () => {
  const {
    missionSummary,
    missionTitle,
    destination,
    startCampaignMission,
    setView,
  } = useGameStore();

  useEffect(() => {
    if (missionSummary?.success) {
      soundFx.playVictory();
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#38bdf8', '#fb923c', '#10b981', '#f59e0b'],
        });
      } catch {
        // Ignore in environments without canvas
      }
    } else if (missionSummary && !missionSummary.success) {
      soundFx.playFailure();
    }
  }, [missionSummary]);

  if (!missionSummary) {
    return (
      <div className="w-full min-h-screen bg-space-950 flex flex-col items-center justify-center p-6 text-center">
        <p className="text-slate-400 font-mono text-sm">No recent mission debrief found.</p>
        <Button variant="primary" size="md" className="mt-4" onClick={() => setView('landing')}>
          Return Home
        </Button>
      </div>
    );
  }

  const isSuccess = missionSummary.success;
  const isMars = destination === 'mars';

  return (
    <div className="w-full min-h-screen bg-space-950 py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Main Status Header Card */}
        <div
          className={`p-6 sm:p-8 rounded-3xl border text-center space-y-4 relative overflow-hidden ${
            isSuccess
              ? 'bg-gradient-to-b from-emerald-950/40 via-space-900 to-space-950 border-emerald-500/40 shadow-[0_0_40px_rgba(16,185,129,0.2)]'
              : 'bg-gradient-to-b from-rose-950/40 via-space-900 to-space-950 border-rose-500/40 shadow-[0_0_40px_rgba(244,63,94,0.2)]'
          }`}
        >
          {/* Badge & Stars */}
          <div className="flex flex-col items-center gap-2">
            <Badge variant={isSuccess ? 'emerald' : 'rose'} size="md">
              {isSuccess ? 'MISSION ACCOMPLISHED' : 'EXPEDITION ABORTED'}
            </Badge>

            {isSuccess && (
              <div className="flex items-center gap-2 pt-2">
                {[1, 2, 3].map((s) => (
                  <Star
                    key={s}
                    className={`w-8 h-8 ${
                      s <= missionSummary.starsEarned
                        ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.6)]'
                        : 'text-slate-700'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
              {isSuccess ? 'Outpost Operations Successful' : 'Critical Colony Failure'}
            </h2>
            <p className="text-xs sm:text-sm font-mono text-slate-300 mt-1">{missionTitle}</p>
          </div>

          {/* Failure reason explanation if failed */}
          {!isSuccess && missionSummary.reason && (
            <div className="max-w-xl mx-auto p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/30 text-xs font-sans text-rose-200">
              <strong>Failure Cause:</strong> {missionSummary.reason}
            </div>
          )}

          {/* Score Counter */}
          <div className="pt-2">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
              Composite Evaluation Score
            </span>
            <div className="font-mono font-black text-5xl sm:text-6xl text-white mt-1">
              <span className={isSuccess ? 'text-emerald-400' : 'text-rose-400'}>
                {missionSummary.score}
              </span>
              <span className="text-xl sm:text-2xl text-slate-600 font-normal">/1000 PTS</span>
            </div>
          </div>
        </div>

        {/* 6 Category Score Breakdown */}
        <div className="p-6 rounded-3xl bg-space-900/80 border border-slate-800 space-y-4">
          <h3 className="font-display font-bold text-sm text-slate-200 uppercase tracking-wider">
            Evaluation Breakdown
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs">
            <div className="p-3 rounded-xl bg-space-950/80 border border-slate-800">
              <span className="text-[10px] text-slate-400">Crew Survival</span>
              <p className="font-bold text-base text-sky-400 mt-0.5">
                {missionSummary.scoreBreakdown.crewSurvival}
                <span className="text-slate-600 font-normal text-xs">/300</span>
              </p>
            </div>

            <div className="p-3 rounded-xl bg-space-950/80 border border-slate-800">
              <span className="text-[10px] text-slate-400">Resource Efficiency</span>
              <p className="font-bold text-base text-emerald-400 mt-0.5">
                {missionSummary.scoreBreakdown.resourceEfficiency}
                <span className="text-slate-600 font-normal text-xs">/200</span>
              </p>
            </div>

            <div className="p-3 rounded-xl bg-space-950/80 border border-slate-800">
              <span className="text-[10px] text-slate-400">Infrastructure</span>
              <p className="font-bold text-base text-amber-400 mt-0.5">
                {missionSummary.scoreBreakdown.infrastructureManagement}
                <span className="text-slate-600 font-normal text-xs">/150</span>
              </p>
            </div>

            <div className="p-3 rounded-xl bg-space-950/80 border border-slate-800">
              <span className="text-[10px] text-slate-400">Scientific Research</span>
              <p className="font-bold text-base text-purple-400 mt-0.5">
                {missionSummary.scoreBreakdown.scientificDiscoveries}
                <span className="text-slate-600 font-normal text-xs">/150</span>
              </p>
            </div>

            <div className="p-3 rounded-xl bg-space-950/80 border border-slate-800">
              <span className="text-[10px] text-slate-400">Emergency Response</span>
              <p className="font-bold text-base text-orange-400 mt-0.5">
                {missionSummary.scoreBreakdown.emergencyResponse}
                <span className="text-slate-600 font-normal text-xs">/100</span>
              </p>
            </div>

            <div className="p-3 rounded-xl bg-space-950/80 border border-slate-800">
              <span className="text-[10px] text-slate-400">Directives & Objectives</span>
              <p className="font-bold text-base text-cyan-400 mt-0.5">
                {missionSummary.scoreBreakdown.objectives}
                <span className="text-slate-600 font-normal text-xs">/100</span>
              </p>
            </div>
          </div>
        </div>

        {/* Lessons Learned Card */}
        {missionSummary.lessonsLearned && missionSummary.lessonsLearned.length > 0 && (
          <div className="p-6 rounded-3xl bg-space-900/80 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-slate-200 font-display font-bold text-sm uppercase tracking-wider">
              <BookOpen className="w-4 h-4 text-sky-400" />
              <span>Lessons Learned & Engineering Debrief</span>
            </div>

            <div className="space-y-2">
              {missionSummary.lessonsLearned.map((lesson, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-space-950/80 border border-slate-800 text-xs font-sans text-slate-300 leading-relaxed flex items-start gap-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 flex-shrink-0" />
                  <span>{lesson}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <Button
            variant="secondary"
            size="md"
            onClick={() => startCampaignMission(missionSummary.missionId)}
            icon={<RotateCcw className="w-4 h-4" />}
          >
            Replay Scenario
          </Button>

          <div className="flex items-center gap-3">
            <Button variant="glass" size="md" onClick={() => setView('campaign')}>
              Campaign Timeline
            </Button>

            <Button
              variant={isMars ? 'mars' : 'lunar'}
              size="md"
              onClick={() => setView('destinations')}
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
            >
              Next Destination
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
