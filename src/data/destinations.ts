import { DestinationId } from '../types/game';

export interface DestinationData {
  id: DestinationId;
  name: string;
  tagline: string;
  badge: string;
  gravity: string; // m/s²
  gravityRatio: number; // vs Earth
  atmosphere: string;
  atmospherePressure: string;
  temperatureRange: string;
  dayNightCycle: string;
  radiationLevel: 'High' | 'Severe';
  solarModifier: number;
  waterScarcityMultiplier: number;
  dustStormRisk: number; // 0 to 1
  description: string;
  uniqueChallenge: string;
  scientificFocus: string;
  accentColor: string;
  glowColor: string;
  bgGradient: string;
}

export const DESTINATIONS: Record<DestinationId, DestinationData> = {
  moon: {
    id: 'moon',
    name: 'The Moon (Luna)',
    tagline: 'Artemis Base Alpha — Shackleton Crater Rim',
    badge: 'Lunar Outpost',
    gravity: '1.62 m/s²',
    gravityRatio: 0.166,
    atmosphere: 'Hard Vacuum (No Atmosphere)',
    atmospherePressure: '0.00 kPa',
    temperatureRange: '-130°C to +120°C',
    dayNightCycle: 'Peaks of Eternal Light (South Pole)',
    radiationLevel: 'Severe',
    solarModifier: 1.15,
    waterScarcityMultiplier: 1.25,
    dustStormRisk: 0.0,
    description: 'Establish humanity’s permanent stepping stone at the lunar South Pole. With virtually no atmosphere and intense thermal swings, energy storage and radiation shelter are matter of survival.',
    uniqueChallenge: 'Long lunar nights and zero atmospheric shielding mean power grid resilience and micrometeoroid protection must never fail.',
    scientificFocus: 'In-situ resource utilization (ISRU) of polar crater water ice, radio astronomy from the lunar far side, and regolith sintering.',
    accentColor: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.4)',
    bgGradient: 'from-slate-950 via-slate-900 to-sky-950',
  },
  mars: {
    id: 'mars',
    name: 'Mars (Ares)',
    tagline: 'Ares Colony Prime — Jezero Crater',
    badge: 'Martian Settlement',
    gravity: '3.72 m/s²',
    gravityRatio: 0.38,
    atmosphere: 'Thin CO₂ (95.3% Carbon Dioxide)',
    atmospherePressure: '0.63 kPa (~0.6% of Earth)',
    temperatureRange: '-125°C to +20°C (Avg: -62°C)',
    dayNightCycle: '1 Sol (24 hours, 39 minutes)',
    radiationLevel: 'High',
    solarModifier: 0.65,
    waterScarcityMultiplier: 1.1,
    dustStormRisk: 0.35,
    description: 'Settle the Red Planet in the ancient dried river delta of Jezero Crater. Cold temperatures, distant sunlight, and planet-wide dust storms challenge your engineering ingenuity.',
    uniqueChallenge: 'Global Martian dust storms can obscure sunlight for weeks, demanding thermal management, alternative power, and closed-loop greenhouses.',
    scientificFocus: 'Astrobiology search for ancient biosignatures, atmospheric carbon dioxide extraction (MOXIE), and permafrost water mining.',
    accentColor: '#FB923C',
    glowColor: 'rgba(251, 146, 60, 0.4)',
    bgGradient: 'from-slate-950 via-stone-900 to-orange-950',
  },
};

