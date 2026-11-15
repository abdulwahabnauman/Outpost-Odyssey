import { DailyDecision } from '../types/game';

export const DAILY_DECISION_POOL: DailyDecision[] = [
  {
    id: 'dec-power-priority',
    title: 'Energy Budget Allocation',
    situation: 'Solar flux will dip tomorrow due to low sun elevation. How should the outpost allocate battery storage?',
    contextFact: 'The ISS solar arrays produce up to 120 kilowatts, but battery charge must be conserved during the 45-minute night of every 90-minute orbit.',
    category: 'power',
    urgency: 'high',
    options: [
      {
        id: 'opt-life-first',
        label: 'Prioritize Life Support (Safe)',
        description: 'Direct maximum power to ECLSS and thermal control. Research lab operations will be throttled.',
        costDescription: '-5 Research Points, +10 Oxygen Reserve security, 100% ECLSS uptime.',
        consequence: {
          resources: { oxygen: 8 },
          crewMoraleDelta: 5,
          researchPointsDelta: -5,
          educationalNote: 'Prioritizing life support guarantees crew oxygen and heating, preventing life-threatening emergencies.',
        },
      },
      {
        id: 'opt-balance-grid',
        label: 'Balanced Power Rationing',
        description: 'Distribute power evenly across greenhouse, life support, and research instruments at 80% nominal load.',
        costDescription: 'Moderate efficiency across all modules. Minor wear on battery banks.',
        consequence: {
          resources: { power: -5 },
          crewMoraleDelta: 0,
          educationalNote: 'Balanced rationing keeps all experiments running, but leaves smaller margins for unexpected spikes.',
        },
      },
      {
        id: 'opt-science-surge',
        label: 'Prioritize Scientific Research (High Risk)',
        description: 'Keep the mass spectrometer and electron microscopes fully energized to complete an urgent experiment.',
        costDescription: '+15 Research Points, -10 Power buffer, minor crew stress.',
        consequence: {
          resources: { power: -12 },
          researchPointsDelta: 15,
          crewMoraleDelta: -5,
          educationalNote: 'Prioritizing science accelerates breakthroughs, but drains critical backup batteries.',
        },
      },
    ],
  },
  {
    id: 'dec-water-management',
    title: 'Greywater Filtration Threshold',
    situation: 'The primary water recycling catalytic oxidizer is showing particulate buildup. How do we proceed?',
    contextFact: 'NASA’s Environmental Control and Life Support System (ECLSS) achieves up to 98% water recovery aboard the ISS.',
    category: 'food',
    urgency: 'medium',
    options: [
      {
        id: 'opt-deep-clean',
        label: 'Deep Clean & Filter Flush',
        description: 'Take the recycler offline for 12 hours for deep chemical backflushing with spare filter beds.',
        costDescription: '-5 Construction Supplies, +15 Water Recovery Efficiency tomorrow.',
        consequence: {
          resources: { supplies: -5, water: 8 },
          crewMoraleDelta: 3,
          educationalNote: 'Preventive maintenance keeps closed-loop efficiency above 95% and avoids catastrophic blockages.',
        },
      },
      {
        id: 'opt-reduce-irrigation',
        label: 'Throttle Greenhouse Irrigation',
        description: 'Lower greenhouse moisture dosing by 20% to reduce stress on the water recycler.',
        costDescription: 'Conserves 6 units of water, slightly reduces harvest yield.',
        consequence: {
          resources: { water: 6, food: -4 },
          crewMoraleDelta: -2,
          educationalNote: 'Reducing greenhouse water protects water reserves, but slightly stunts plant growth.',
        },
      },
      {
        id: 'opt-run-hot',
        label: 'Run at High Temperature (Risk Wear)',
        description: 'Increase boiler temperatures to burn off organic residues without downtime.',
        costDescription: '-8 Power units, risk of membrane micro-fracture.',
        consequence: {
          resources: { power: -8 },
          crewMoraleDelta: -3,
          educationalNote: 'Pushing equipment beyond operational specs risks permanent failure in high-pressure steam circuits.',
        },
      },
    ],
  },
  {
    id: 'dec-solar-storm-prep',
    title: 'Solar Particle Event Readiness',
    situation: 'Solar observatories report an elevated M-class solar flare. Energetic protons will wash over the outpost in 8 hours.',
    contextFact: 'Without Earth’s protective magnetic field, astronauts outside low-Earth orbit are exposed to both galactic cosmic radiation and solar particle events.',
    category: 'radiation',
    urgency: 'critical',
    options: [
      {
        id: 'opt-shelter-crew',
        label: 'Full Bunker Shelter Protocol',
        description: 'Order all astronauts into the reinforced regolith storm shelter and lock magnetic blast seals.',
        costDescription: 'No outdoor operations for 24 hours. Zero radiation dose. -5 Morale from confinement.',
        consequence: {
          crewHealthDelta: 5,
          crewMoraleDelta: -3,
          radiationExposureRiskDelta: -20,
          educationalNote: 'A regolith storm shelter provides dense mass shielding, safely absorbing harmful proton streams.',
        },
      },
      {
        id: 'opt-active-shield-boost',
        label: 'Overcharge Electromagnetic Deflectors',
        description: 'Divert auxiliary electrical power into external magnetic coils to deflect charged particles.',
        costDescription: '-15 Power units, habitat remains partially accessible.',
        consequence: {
          resources: { power: -15 },
          crewHealthDelta: 0,
          radiationExposureRiskDelta: -10,
          educationalNote: 'Active electromagnetic shielding mimics a miniature planetary magnetosphere, but requires substantial electricity.',
        },
      },
      {
        id: 'opt-minimal-shield',
        label: 'Routine Alert Only',
        description: 'Keep crew on standard shifts, relying solely on passive habitat hull shielding.',
        costDescription: 'Conserves power and time, but increases crew radiation exposure.',
        consequence: {
          crewHealthDelta: -10,
          crewMoraleDelta: -8,
          radiationExposureRiskDelta: 15,
          educationalNote: 'Standard spacecraft walls cannot stop high-energy solar protons, exposing crew to cellular damage.',
        },
      },
    ],
  },
  {
    id: 'dec-eva-science-sample',
    title: 'Extense Crater Exploration Opportunity',
    situation: 'Satellite radar indicates an exposed ice-bearing regolith stratum 500 meters from the airlock.',
    contextFact: 'Water ice permanently trapped in lunar craters could provide life support water and be split into hydrogen-oxygen rocket fuel.',
    category: 'science',
    urgency: 'low',
    options: [
      {
        id: 'opt-rover-scout',
        label: 'Deploy Autonomous Rover',
        description: 'Send the unmanned robotic rover to drill core samples and transmit optical spectra.',
        costDescription: '-6 Power units, safe and risk-free.',
        consequence: {
          resources: { power: -6 },
          researchPointsDelta: 12,
          educationalNote: 'Robotic rovers explore hazardous terrain without putting astronaut lives at risk.',
        },
      },
      {
        id: 'opt-crew-eva',
        label: 'Astronaut Field EVA Expedition',
        description: 'Suit up two crew members for a manual geologic sample return sortie.',
        costDescription: '-6 Oxygen, -4 Water, high scientific payoff, +10 Crew Morale.',
        consequence: {
          resources: { oxygen: -6, water: -4 },
          researchPointsDelta: 24,
          crewMoraleDelta: 8,
          educationalNote: 'Human astronauts can identify subtle geologic features and collect pristine samples far faster than robotic rovers.',
        },
      },
      {
        id: 'opt-pass-eva',
        label: 'Postpone Expedition',
        description: 'Conserve all consumables and catalog the coordinate for future missions.',
        costDescription: 'Zero resource consumption.',
        consequence: {
          crewMoraleDelta: -2,
          educationalNote: 'Passing on discoveries conserves life support resources when reserves are running lean.',
        },
      },
    ],
  },
  {
    id: 'dec-crew-wellness-routine',
    title: 'Crew Physical Conditioning Protocol',
    situation: 'Astronaut medical logs show muscle tension and bone mass loss trends. How should the commander schedule conditioning?',
    contextFact: 'Astronauts on the ISS exercise 2.5 hours every day using the ARED (Advanced Resistive Exercise Device) and T2 treadmill.',
    category: 'crew',
    urgency: 'medium',
    options: [
      {
        id: 'opt-intensive-exercise',
        label: 'Rigorous 2.5-Hour Resistive Workout',
        description: 'Enforce high-intensity resistance training and hydration re-uptake.',
        costDescription: '-4 Water, -3 Food, +10 Crew Health.',
        consequence: {
          resources: { water: -4, food: -3 },
          crewHealthDelta: 10,
          crewMoraleDelta: 5,
          educationalNote: 'Resistive exercise places stress on bones and skeletal muscles, preventing bone demineralization in low gravity.',
        },
      },
      {
        id: 'opt-light-calisthenics',
        label: 'Standard Maintenance Conditioning',
        description: 'Balanced 1-hour moderate cycle ergometer session.',
        costDescription: '-2 Water, -1 Food, +4 Crew Health.',
        consequence: {
          resources: { water: -2, food: -1 },
          crewHealthDelta: 4,
          crewMoraleDelta: 2,
          educationalNote: 'Moderate cardio preserves cardiovascular volume without excessive metabolic caloric expenditure.',
        },
      },
      {
        id: 'opt-mental-recreation',
        label: 'Rest & Earth Communication Video Uplink',
        description: 'Designate an evening for video calls with families on Earth and crew recreation.',
        costDescription: '-5 Power (for broadband link), +15 Crew Morale.',
        consequence: {
          resources: { power: -5 },
          crewMoraleDelta: 15,
          crewHealthDelta: 2,
          educationalNote: 'Psychological well-being and staying connected with loved ones on Earth is essential for long-duration deep space survival.',
        },
      },
    ],
  },
];

export function getDailyDecision(day: number): DailyDecision {
  const index = (day - 1) % DAILY_DECISION_POOL.length;
  const original = DAILY_DECISION_POOL[index];
  return {
    ...original,
    id: `${original.id}_day_${day}`,
  };
}

