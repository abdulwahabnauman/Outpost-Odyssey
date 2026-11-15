import React from 'react';
import { Users, Heart, Smile, Sparkles } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { CrewMember } from '../../types/game';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

interface CrewPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CrewPanel: React.FC<CrewPanelProps> = ({ isOpen, onClose }) => {
  const { crew, destination } = useGameStore();
  const isMars = destination === 'mars';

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
      title="Expedition Crew Manifest"
      subtitle={`${crew.length} Astronauts On Station`}
      icon={<Users className="w-5 h-5 text-sky-400" />}
      maxWidth="xl"
      variant={isMars ? 'mars' : 'lunar'}
    >
      <div className="space-y-3">
        {crew.map((member) => (
          <div
            key={member.id}
            className="p-4 rounded-xl bg-space-950/80 border border-slate-800 hover:border-slate-700 transition-all space-y-3 shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl p-2 rounded-xl bg-slate-900 border border-slate-800">
                  {member.avatar}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-display font-bold text-sm text-slate-100">{member.name}</h4>
                    {getRoleBadge(member.role)}
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400 font-semibold uppercase">
                    Status: {member.status}
                  </span>
                </div>
              </div>

              {/* Vitals */}
              <div className="flex items-center gap-3 font-mono text-xs">
                <div className="flex items-center gap-1 text-rose-400" title="Physical Health">
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span className="font-bold">{member.health}%</span>
                </div>
                <div className="flex items-center gap-1 text-amber-400" title="Mental Morale">
                  <Smile className="w-3.5 h-3.5" />
                  <span className="font-bold">{member.morale}%</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">{member.bio}</p>

            {/* Special Ability */}
            <div className="p-2.5 rounded-lg bg-sky-950/30 border border-sky-500/20 text-xs font-mono text-sky-300 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 flex-shrink-0 text-sky-400" />
              <span>
                <strong>Mission Trait:</strong> {member.specialAbility}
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
