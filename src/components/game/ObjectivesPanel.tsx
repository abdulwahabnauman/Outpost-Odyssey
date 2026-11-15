import React from 'react';
import { CheckCircle2, Circle, Target } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { Badge } from '../common/Badge';

export const ObjectivesPanel: React.FC = () => {
  const { objectives } = useGameStore();

  const completedCount = objectives.filter((o) => o.completed).length;
  const progressPct = objectives.length > 0 ? Math.round((completedCount / objectives.length) * 100) : 0;

  return (
    <div className="space-y-3">
      {/* Header with overall completion percentage */}
      <div className="p-3 rounded-xl bg-space-950/80 border border-slate-800 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 font-display font-bold text-xs text-slate-100">
            <Target className="w-4 h-4 text-sky-400" />
            <span>Mission Progress</span>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            {completedCount} of {objectives.length} Objectives Fulfilled
          </span>
        </div>

        <div className="text-right">
          <span className="font-mono font-bold text-base text-sky-400">{progressPct}%</span>
        </div>
      </div>

      {/* Objectives list */}
      <div className="space-y-2">
        {objectives.map((obj) => (
          <div
            key={obj.id}
            className={`p-3 rounded-xl border transition-all ${
              obj.completed
                ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                : 'bg-space-950/60 border-slate-800 hover:border-slate-700 text-slate-300'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex-shrink-0">
                  {obj.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-500" />
                  )}
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h5
                      className={`font-display font-semibold text-xs ${
                        obj.completed ? 'text-emerald-300 line-through' : 'text-slate-100'
                      }`}
                    >
                      {obj.title}
                    </h5>
                    {obj.isMandatory ? (
                      <Badge variant="rose" size="sm">
                        Required
                      </Badge>
                    ) : (
                      <Badge variant="cyan" size="sm">
                        Bonus
                      </Badge>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans mt-0.5 leading-tight">
                    {obj.description}
                  </p>
                </div>
              </div>

              {/* Progress counter */}
              <div className="font-mono text-xs font-bold flex-shrink-0 text-right">
                <span className={obj.completed ? 'text-emerald-400' : 'text-slate-400'}>
                  {obj.currentValue}
                </span>
                <span className="text-slate-600">/{obj.targetValue}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
