import { CrewMember } from '../types/game';

export const INITIAL_CREW: CrewMember[] = [
  {
    id: 'crew-1',
    name: 'Cmdr. Maya Lin',
    role: 'commander',
    health: 100,
    morale: 95,
    status: 'active',
    avatar: '👩‍🚀',
    bio: 'Former Artemis test pilot and aerospace systems engineer with 1,200 hours in lunar orbit simulation.',
    specialAbility: 'Command Decisiveness: Morale drops 30% slower during critical base emergencies.',
  },
  {
    id: 'crew-2',
    name: 'Dr. Tariq Vance',
    role: 'engineer',
    health: 100,
    morale: 90,
    status: 'active',
    avatar: '👨‍🔧',
    bio: 'Robotics and closed-loop environmental life-support specialist from MIT and NASA JPL.',
    specialAbility: 'Rapid Maintenance: Facility repair costs and construction supplies reduced by 20%.',
  },
  {
    id: 'crew-3',
    name: 'Dr. Elena Rostova',
    role: 'scientist',
    health: 100,
    morale: 92,
    status: 'active',
    avatar: '👩‍🔬',
    bio: 'Astrobiologist who specializes in extremophile bacterial resilience and planetary soil chemistry.',
    specialAbility: 'Deep Insight: Generates +25% bonus scientific research points from active experiments.',
  },
  {
    id: 'crew-4',
    name: 'Marcus Chen',
    role: 'medical',
    health: 100,
    morale: 88,
    status: 'active',
    avatar: '👨‍⚕️',
    bio: 'Spaceflight surgeon focusing on cosmic radiation counter-measures and zero-gravity cardiovascular adaptation.',
    specialAbility: 'Cellular Recovery: Accelerates crew health regeneration when Medical Bay is powered.',
  },
];

