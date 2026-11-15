import { GameEvent, DestinationId } from '../types/game';

export interface EventTemplate {
  id: string;
  title: string;
  eventType: GameEvent['eventType'];
  severity: GameEvent['severity'];
  applicableDestinations: DestinationId[];
  durationDays: number;
  description: string;
  educationalContext: string;
  nasaDataReference?: {
    source: string;
    description: string;
    url?: string;
  };
  environmentalModifiers: GameEvent['environmentalModifiers'];
}

export const EVENT_TEMPLATES: EventTemplate[] = [
  {
    id: 'evt-solar-storm-cme',
    title: 'Coronal Mass Ejection Impact',
    eventType: 'solar_storm',
    severity: 'high',
    applicableDestinations: ['moon', 'mars'],
    durationDays: 2,
    description: 'A geomagnetic solar particle event is bombarding the surface with high-energy protons. Radiation levels have tripled.',
    educationalContext: 'Coronal Mass Ejections (CMEs) send billions of tons of magnetized plasma across the solar system at speeds up to 3,000 km/s. NASA’s DONKI system tracks these space weather events.',
    nasaDataReference: {
      source: 'NASA DONKI Space Weather Database',
      description: 'Solar Energetic Particle (SEP) stream detected from coronal mass ejection.',
      url: 'https://ccmc.gsfc.nasa.gov/tools/DONKI/',
    },
    environmentalModifiers: {
      radiationHazardMultiplier: 2.5,
      powerDrainMultiplier: 1.2,
    },
  },
  {
    id: 'evt-mars-dust-storm',
    title: 'Regional Dust Storm',
    eventType: 'dust_storm',
    severity: 'medium',
    applicableDestinations: ['mars'],
    durationDays: 3,
    description: 'Fine red dust is lofted into the upper Martian atmosphere by thermal winds, obscuring sunlight and reducing solar cell efficiency.',
    educationalContext: 'Martian dust storms can swell to cover the entire planet for months, as occurred during the 2018 global storm that ended NASA’s Opportunity rover mission.',
    nasaDataReference: {
      source: 'NASA Mars Climate Sounder (MRO)',
      description: 'Atmospheric optical depth (tau) increase observed over Jezero basin.',
      url: 'https://mars.nasa.gov/mro/mission/instruments/mcs/',
    },
    environmentalModifiers: {
      solarEfficiencyMultiplier: 0.45,
    },
  },
  {
    id: 'evt-equipment-failure-pump',
    title: 'ECLSS Coolant Pump Cavitation',
    eventType: 'equipment_failure',
    severity: 'medium',
    applicableDestinations: ['moon', 'mars'],
    durationDays: 2,
    description: 'Vibration in the primary life-support cooling loop has caused pump cavitation, increasing oxygen generation power draw by 40%.',
    educationalContext: 'Moving fluids in low or zero gravity behave differently without buoyant bubble separation, creating mechanical stress on seals and impellers.',
    environmentalModifiers: {
      powerDrainMultiplier: 1.35,
      oxygenConsumptionMultiplier: 1.15,
    },
  },
  {
    id: 'evt-extreme-cold',
    title: 'Lunar Shadow Freeze',
    eventType: 'extreme_temperature',
    severity: 'medium',
    applicableDestinations: ['moon', 'mars'],
    durationDays: 2,
    description: 'Surface temperatures have dropped to -140°C. Habitat electric heaters must run at maximum output to prevent hydraulic freeze-up.',
    educationalContext: 'Without a thick atmosphere to retain heat, unlit regions on the Moon plunge to temperatures cold enough to liquefy gases.',
    nasaDataReference: {
      source: 'NASA Lunar Reconnaissance Orbiter (LRO) Diviner Radiometer',
      description: 'Diviner records surface temperatures as cold as -248°C in permanently shadowed craters.',
      url: 'https://www.lroc.asu.edu/',
    },
    environmentalModifiers: {
      powerDrainMultiplier: 1.3,
    },
  },
  {
    id: 'evt-water-seal-leak',
    title: 'Hydro-Recycler Manifold Micro-Leak',
    eventType: 'water_leak',
    severity: 'low',
    applicableDestinations: ['moon', 'mars'],
    durationDays: 2,
    description: 'A degraded elastomer gasket in the water recycling filtration module is leaking pressurized graywater into the drainage pan.',
    educationalContext: 'Rubber and silicone seals slowly outgas and become brittle when exposed to deep-space vacuum and thermal cycling.',
    environmentalModifiers: {
      waterLossMultiplier: 1.5,
    },
  },
  {
    id: 'evt-astrobiology-discovery',
    title: 'Ancient Hydrothermal Silica Bed Discovery',
    eventType: 'scientific_discovery',
    severity: 'low',
    applicableDestinations: ['moon', 'mars'],
    durationDays: 2,
    description: 'Rover sensors have uncovered layered deposits rich in opal silica, indicative of an ancient hydrothermal hot spring environment!',
    educationalContext: 'On Earth, hydrothermal springs preserve microfossils in silica sinter. NASA’s Perseverance rover searches for similar biosignatures in Jezero Crater delta sediments.',
    nasaDataReference: {
      source: 'NASA Mars 2020 Perseverance Rover PIXL / SHERLOC',
      description: 'Identification of hydrated silica phases in delta fan conglomerates.',
      url: 'https://mars.nasa.gov/mars2020/',
    },
    environmentalModifiers: {},
  },
  {
    id: 'evt-supply-canister-salvage',
    title: 'Artemis Cargo Drop Beacon',
    eventType: 'supply_cache',
    severity: 'low',
    applicableDestinations: ['moon', 'mars'],
    durationDays: 1,
    description: 'An automated commercial resupply payload landed 800 meters from the outpost, carrying fresh filter cartridges and emergency rations.',
    educationalContext: 'NASA’s Commercial Lunar Payload Services (CLPS) program contracts private landers to deliver instruments and supplies ahead of crewed missions.',
    environmentalModifiers: {},
  },
];

export function generateDailyEvent(
  day: number,
  destination: DestinationId,
  activeEvents: GameEvent[]
): GameEvent | null {
  // Prevent more than 2 simultaneous active events to avoid frustrating children
  if (activeEvents.filter((e) => !e.resolved).length >= 2) {
    return null;
  }

  // Day 1 has no random events to allow onboarding
  if (day <= 1) {
    return null;
  }

  // 40% probability of an event triggering on any given day
  if (Math.random() > 0.42) {
    return null;
  }

  const eligibleTemplates = EVENT_TEMPLATES.filter((tpl) =>
    tpl.applicableDestinations.includes(destination)
  );

  if (eligibleTemplates.length === 0) return null;

  const chosen = eligibleTemplates[Math.floor(Math.random() * eligibleTemplates.length)];

  // Check if identical event is already active
  if (activeEvents.some((e) => e.title === chosen.title && !e.resolved)) {
    return null;
  }

  return {
    id: `event_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    title: chosen.title,
    eventType: chosen.eventType,
    severity: chosen.severity,
    durationDays: chosen.durationDays,
    remainingDays: chosen.durationDays,
    description: chosen.description,
    educationalContext: chosen.educationalContext,
    nasaDataReference: chosen.nasaDataReference,
    environmentalModifiers: { ...chosen.environmentalModifiers },
    resolved: false,
  };
}

