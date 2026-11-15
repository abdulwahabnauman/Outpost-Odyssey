import React, { useState } from 'react';
import { Users, Heart, Smile, Sparkles, Radio, Check } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { CrewMember } from '../../types/game';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { soundFx } from '../../services/audioService';

interface CrewPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CrewPanel: React.FC<CrewPanelProps> = ({ isOpen, onClose }) => {
  const { crew, destination } = useGameStore();
  const [activeComms, setActiveComms] = useState<{ [id: string]: string }>({});
  const [assignedDuties, setAssignedDuties] = useState<{ [id: string]: string }>({
    'crew-1': 'Command Operations',
    'crew-2': 'Power & ECLSS Grid',
    'crew-3': 'Astrobiology Lab',
    'crew-4': 'Medical & Biosensors',
  });

  const isMars = destination === 'mars';

  const crewTransmissions: { [id: string]: string } = {
    'crew-1':
      'Mission Control, Base telemetry is nominal. Remember: during high solar flare activity, retreat non-essential crew to the regolith shield shelter!',
    'crew-2':
      'Engineering status report: Solar arrays lose 15% efficiency during dust storms. Keep backup fuel cell batteries above 40 kWh.',
    'crew-3':
      'Astrobiology log: NASA OSDR studies prove spirulina algae recycle human CO₂ into oxygen 4x faster than wheat crops!',
    'crew-4':
      'Medical briefing: Astronaut bone density decreases ~1% per month in partial gravity. The Medical Bay resistive exercise regimen is mandatory.',
  };

  const duties = [
    'Command Operations',
    'Power & ECLSS Grid',
    'Astrobiology Lab',
    'Medical & Biosensors',
  ];

  const handleCommsCheck = (memberId: string) => {
    soundFx.playClick();
    setActiveComms((prev) => ({
      ...prev,
      [memberId]: crewTransmissions[memberId] || 'All systems functional, Commander.',
    }));
  };

  const handleAssignDuty = (memberId: string, duty: string) => {
    soundFx.playClick();
    setAssignedDuties((prev) => ({
      ...prev,
      [memberId]: duty,
    }));
  };

  const getRoleBadge = (role: CrewMember['role']) => {
    switch (role) {
      case 'commander':
        return <Badge variant="cyan" size="sm">Commander</Badge>;
      case 'engineer':
        return <Badge variant="amber" size="sm">Flight Engineer</Badge>;
      case 'scientist':
        return <Badge variant="purple" size="sm">Lead Astrobiologist</Badge>;
      case 'medical':
        return <Badge variant="rose" size="sm">Medical Officer</Badge>;
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Expedition Crew & Station Duties"
      subtitle={`${crew.length} Astronauts Active on Station`}
      icon={<Users className="w-5 h-5 text-sky-400" />}
      maxWidth="xl"
      variant={isMars ? 'mars' : 'lunar'}
    >
      <div className="space-y-3">
        {crew.map((member) => (
          <div
            key={member.id}
            className="p-3.5 rounded-xl bg-space-950/80 border border-slate-800 hover:border-slate-700 transition-all space-y-2.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl p-2 rounded-xl bg-slate-900 border border-slate-800">
                  {member.avatar}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-display font-bold text-sm text-slate-100">{member.name}</h4>
                    {getRoleBadge(member.role)}
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 font-semibold uppercase">
                    Duty: {assignedDuties[member.id] || 'Station Specialist'}
                  </span>
                </div>
              </div>

              {/* Vitals & Radio Comms button */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2.5 font-mono text-xs pr-2 border-r border-slate-800">
                  <div className="flex items-center gap-1 text-rose-400" title="Physical Health">
                    <Heart className="w-3.5 h-3.5 fill-current" />
                    <span className="font-bold">{member.health}%</span>
                  </div>
                  <div className="flex items-center gap-1 text-amber-400" title="Morale">
                    <Smile className="w-3.5 h-3.5" />
                    <span className="font-bold">{member.morale}%</span>
                  </div>
                </div>

                <button
                  onClick={() => handleCommsCheck(member.id)}
                  title="Radio transmission check"
                  className="px-2 py-1 rounded-lg bg-sky-950 border border-sky-500/30 text-sky-400 hover:text-white flex items-center gap-1 text-[11px] font-mono"
                >
                  <Radio className="w-3 h-3" />
                  <span>Radio</span>
                </button>
              </div>
            </div>

            {/* Astronaut Comms Audio / Text Bubble if active */}
            {activeComms[member.id] && (
              <div className="p-2.5 rounded-lg bg-sky-950/40 border border-sky-500/25 text-xs font-mono text-sky-200 animate-in fade-in flex items-start gap-2">
                <span className="text-sky-400 font-bold flex-shrink-0">COMMS:</span>
                <p className="font-sans leading-relaxed">{activeComms[member.id]}</p>
              </div>
            )}

            {/* Duty Station Assignment selector */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-slate-800/80">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wide mr-1">
                Assign Station:
              </span>
              {duties.map((duty) => {
                const isCurrent = assignedDuties[member.id] === duty;
                return (
                  <button
                    key={duty}
                    onClick={() => handleAssignDuty(member.id, duty)}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all flex items-center gap-1 ${
                      isCurrent
                        ? 'bg-sky-500/20 border border-sky-400/50 text-sky-300 font-bold'
                        : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {isCurrent && <Check className="w-2.5 h-2.5" />}
                    <span>{duty.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Special Ability */}
            <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800/80 text-[11px] font-mono text-slate-300 flex items-center gap-2">
              <Sparkles className="w-3 h-3 flex-shrink-0 text-amber-400" />
              <span>
                <strong>Trait:</strong> {member.specialAbility}
              </span>
            </div>
          </div>
        ))}

        <div className="pt-2 flex justify-end">
          <Button variant="secondary" size="md" onClick={onClose}>
            Close Manifest
          </Button>
        </div>
      </div>
    </Modal>
  );
};
