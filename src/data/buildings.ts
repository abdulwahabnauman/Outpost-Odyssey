import { BuildingType, BuildingState, BuildingCost } from '../types/game';

export interface BuildingBlueprint {
  type: BuildingType;
  name: string;
  category: 'life_support' | 'power' | 'resource' | 'science' | 'habitat';
  description: string;
  educationalFact: string;
  iconName: string;
  baseCost: BuildingCost;
  upgradeCostMultiplier: number;
  maxLevel: number;
  statsByLevel: {
    level: number;
    powerConsumption: number;
    powerProduction: number;
    resourceProduction: {
      oxygen?: number;
      water?: number;
      food?: number;
      research?: number;
    };
    resourceConsumption: {
      water?: number;
      supplies?: number;
    };
    shieldContribution?: number;
    batteryCapacity?: number;
    crewCapacity?: number;
  }[];
}

export const BUILDING_BLUEPRINTS: Record<BuildingType, BuildingBlueprint> = {
  life_support: {
    type: 'life_support',
    name: 'ECLSS Oxygen Generator',
    category: 'life_support',
    description: 'Electrolyzes recycled water into breathable oxygen and scrubs toxic carbon dioxide from ambient habitat air.',
    educationalFact: 'On the ISS and Artemis Gateway, the Environmental Control and Life Support System (ECLSS) recycles up to 98% of oxygen and water.',
    iconName: 'Wind',
    baseCost: { supplies: 30, powerCostToBuild: 10 },
    upgradeCostMultiplier: 1.5,
    maxLevel: 3,
    statsByLevel: [
      {
        level: 1,
        powerConsumption: 12,
        powerProduction: 0,
        resourceProduction: { oxygen: 12 },
        resourceConsumption: { water: 2 },
      },
      {
        level: 2,
        powerConsumption: 16,
        powerProduction: 0,
        resourceProduction: { oxygen: 20 },
        resourceConsumption: { water: 3 },
      },
      {
        level: 3,
        powerConsumption: 20,
        powerProduction: 0,
        resourceProduction: { oxygen: 30 },
        resourceConsumption: { water: 4 },
      },
    ],
  },
  solar_array: {
    type: 'solar_array',
    name: 'Photovoltaic Solar Array',
    category: 'power',
    description: 'High-efficiency multi-junction solar cells that capture sunlight to generate electricity for all outpost systems.',
    educationalFact: 'Solar flux at Mars is only 43% of that at Earth, meaning Martian solar panels must be significantly larger or combined with nuclear kilopower.',
    iconName: 'Sun',
    baseCost: { supplies: 25 },
    upgradeCostMultiplier: 1.4,
    maxLevel: 3,
    statsByLevel: [
      {
        level: 1,
        powerConsumption: 0,
        powerProduction: 30,
        resourceProduction: {},
        resourceConsumption: {},
      },
      {
        level: 2,
        powerConsumption: 0,
        powerProduction: 55,
        resourceProduction: {},
        resourceConsumption: {},
      },
      {
        level: 3,
        powerConsumption: 0,
        powerProduction: 85,
        resourceProduction: {},
        resourceConsumption: {},
      },
    ],
  },
  battery_storage: {
    type: 'battery_storage',
    name: 'Lithium-Sulfur Battery Bank',
    category: 'power',
    description: 'Deep-cycle cryogenic energy storage facility that stores surplus daytime power for nights and emergency brownouts.',
    educationalFact: 'A lunar night lasts approximately 14 Earth days, requiring massive energy storage buffers or regenerative fuel cells.',
    iconName: 'BatteryCharging',
    baseCost: { supplies: 20 },
    upgradeCostMultiplier: 1.5,
    maxLevel: 3,
    statsByLevel: [
      {
        level: 1,
        powerConsumption: 0,
        powerProduction: 0,
        resourceProduction: {},
        resourceConsumption: {},
        batteryCapacity: 60,
      },
      {
        level: 2,
        powerConsumption: 0,
        powerProduction: 0,
        resourceProduction: {},
        resourceConsumption: {},
        batteryCapacity: 120,
      },
      {
        level: 3,
        powerConsumption: 0,
        powerProduction: 0,
        resourceProduction: {},
        resourceConsumption: {},
        batteryCapacity: 200,
      },
    ],
  },
  water_recycler: {
    type: 'water_recycler',
    name: 'Vapor Compression Water Recycler',
    category: 'resource',
    description: 'Distills urine, humidity condensate, and graywater into ultra-pure potable water, dramatically reducing water loss.',
    educationalFact: 'Astronauts drink recycled sweat and urine filtered through reverse osmosis membranes. As astronaut Don Pettit famously said: "Yesterday’s coffee becomes today’s coffee!"',
    iconName: 'Droplets',
    baseCost: { supplies: 25 },
    upgradeCostMultiplier: 1.4,
    maxLevel: 3,
    statsByLevel: [
      {
        level: 1,
        powerConsumption: 8,
        powerProduction: 0,
        resourceProduction: { water: 10 },
        resourceConsumption: {},
      },
      {
        level: 2,
        powerConsumption: 12,
        powerProduction: 0,
        resourceProduction: { water: 18 },
        resourceConsumption: {},
      },
      {
        level: 3,
        powerConsumption: 16,
        powerProduction: 0,
        resourceProduction: { water: 28 },
        resourceConsumption: {},
      },
    ],
  },
  greenhouse: {
    type: 'greenhouse',
    name: 'Aeroponic Hydroponic Greenhouse',
    category: 'resource',
    description: 'Soil-less, LED-illuminated agricultural dome that cultivates dwarf wheat, leafy greens, radishes, and protein legumes.',
    educationalFact: 'NASA Veggie and Advanced Plant Habitat experiments aboard the ISS have grown red romaine lettuce, mizuna mustard, and chile peppers in microgravity.',
    iconName: 'Sprout',
    baseCost: { supplies: 35 },
    upgradeCostMultiplier: 1.5,
    maxLevel: 3,
    statsByLevel: [
      {
        level: 1,
        powerConsumption: 10,
        powerProduction: 0,
        resourceProduction: { food: 10, oxygen: 3 },
        resourceConsumption: { water: 4 },
      },
      {
        level: 2,
        powerConsumption: 15,
        powerProduction: 0,
        resourceProduction: { food: 18, oxygen: 6 },
        resourceConsumption: { water: 6 },
      },
      {
        level: 3,
        powerConsumption: 22,
        powerProduction: 0,
        resourceProduction: { food: 30, oxygen: 10 },
        resourceConsumption: { water: 8 },
      },
    ],
  },
  radiation_shield: {
    type: 'radiation_shield',
    name: 'Regolith Radiation Storm Shelter',
    category: 'life_support',
    description: 'Thick compacted regolith berm with electromagnetic deflector coils protecting habitat modules from solar proton events and cosmic rays.',
    educationalFact: 'A layer of lunar or Martian soil (regolith) 2 to 3 meters thick blocks up to 90% of harmful galactic cosmic rays (GCRs) and solar particle events (SPEs).',
    iconName: 'ShieldAlert',
    baseCost: { supplies: 30 },
    upgradeCostMultiplier: 1.4,
    maxLevel: 3,
    statsByLevel: [
      {
        level: 1,
        powerConsumption: 4,
        powerProduction: 0,
        resourceProduction: {},
        resourceConsumption: {},
        shieldContribution: 30,
      },
      {
        level: 2,
        powerConsumption: 7,
        powerProduction: 0,
        resourceProduction: {},
        resourceConsumption: {},
        shieldContribution: 60,
      },
      {
        level: 3,
        powerConsumption: 10,
        powerProduction: 0,
        resourceProduction: {},
        resourceConsumption: {},
        shieldContribution: 95,
      },
    ],
  },
  research_lab: {
    type: 'research_lab',
    name: 'Astrobiology & Materials Lab',
    category: 'science',
    description: 'Houses spectrometers, microscopes, and centrifuges to analyze planetary samples and unlock advanced technologies.',
    educationalFact: 'NASA’s Curiosity and Perseverance rovers carry miniature laboratories (SAM and SHERLOC) that vaporize rock powder to identify organic molecules.',
    iconName: 'Microscope',
    baseCost: { supplies: 35 },
    upgradeCostMultiplier: 1.5,
    maxLevel: 3,
    statsByLevel: [
      {
        level: 1,
        powerConsumption: 12,
        powerProduction: 0,
        resourceProduction: { research: 8 },
        resourceConsumption: {},
      },
      {
        level: 2,
        powerConsumption: 18,
        powerProduction: 0,
        resourceProduction: { research: 15 },
        resourceConsumption: {},
      },
      {
        level: 3,
        powerConsumption: 25,
        powerProduction: 0,
        resourceProduction: { research: 25 },
        resourceConsumption: {},
      },
    ],
  },
  comm_array: {
    type: 'comm_array',
    name: 'Deep Space High-Gain Dish',
    category: 'science',
    description: 'Ka-band and optical laser transceiver array maintaining broadband telemetry with NASA’s Deep Space Network (DSN) on Earth.',
    educationalFact: 'Laser communications (like NASA’s DSOC on the Psyche spacecraft) can transmit data across tens of millions of kilometers at speeds over 200 Mbps!',
    iconName: 'Radio',
    baseCost: { supplies: 25 },
    upgradeCostMultiplier: 1.4,
    maxLevel: 3,
    statsByLevel: [
      {
        level: 1,
        powerConsumption: 6,
        powerProduction: 0,
        resourceProduction: { research: 3 },
        resourceConsumption: {},
      },
      {
        level: 2,
        powerConsumption: 10,
        powerProduction: 0,
        resourceProduction: { research: 6 },
        resourceConsumption: {},
      },
      {
        level: 3,
        powerConsumption: 14,
        powerProduction: 0,
        resourceProduction: { research: 12 },
        resourceConsumption: {},
      },
    ],
  },
  medical_bay: {
    type: 'medical_bay',
    name: 'Crew Telemedicine Clinic',
    category: 'life_support',
    description: 'Equipped with ultrasound, automated blood analyzers, telemedicine links, and hyperbaric recovery beds to treat sick or injured crew.',
    educationalFact: 'Astronauts exercise 2.5 hours every day to combat muscle atrophy and bone demineralization caused by prolonged microgravity exposure.',
    iconName: 'HeartPulse',
    baseCost: { supplies: 30 },
    upgradeCostMultiplier: 1.5,
    maxLevel: 3,
    statsByLevel: [
      {
        level: 1,
        powerConsumption: 8,
        powerProduction: 0,
        resourceProduction: {},
        resourceConsumption: { supplies: 1 },
      },
      {
        level: 2,
        powerConsumption: 12,
        powerProduction: 0,
        resourceProduction: {},
        resourceConsumption: { supplies: 2 },
      },
      {
        level: 3,
        powerConsumption: 16,
        powerProduction: 0,
        resourceProduction: {},
        resourceConsumption: { supplies: 2 },
      },
    ],
  },
  habitat_module: {
    type: 'habitat_module',
    name: 'Inflatable TransHab Quarters',
    category: 'habitat',
    description: 'Multi-layer Kevlar and Nextel fabric pressurized living volume providing private sleep quarters, hygiene facilities, and recreation.',
    educationalFact: 'NASA tested the BEAM inflatable module on the ISS for over 8 years, proving inflatable fabric walls offer exceptional puncture resistance and thermal insulation.',
    iconName: 'Home',
    baseCost: { supplies: 40 },
    upgradeCostMultiplier: 1.5,
    maxLevel: 3,
    statsByLevel: [
      {
        level: 1,
        powerConsumption: 6,
        powerProduction: 0,
        resourceProduction: {},
        resourceConsumption: {},
        crewCapacity: 4,
      },
      {
        level: 2,
        powerConsumption: 10,
        powerProduction: 0,
        resourceProduction: {},
        resourceConsumption: {},
        crewCapacity: 6,
      },
      {
        level: 3,
        powerConsumption: 14,
        powerProduction: 0,
        resourceProduction: {},
        resourceConsumption: {},
        crewCapacity: 8,
      },
    ],
  },
};

export function createInitialBuilding(type: BuildingType, level: number = 1): BuildingState {
  const blueprint = BUILDING_BLUEPRINTS[type];
  const stats = blueprint.statsByLevel.find((s) => s.level === level) || blueprint.statsByLevel[0];

  return {
    id: `${type}_${Math.random().toString(36).substr(2, 6)}`,
    type,
    name: blueprint.name,
    level,
    maxLevel: blueprint.maxLevel,
    condition: 'operational',
    health: 100,
    enabled: true,
    powerConsumption: stats.powerConsumption,
    powerProduction: stats.powerProduction,
    resourceProduction: { ...stats.resourceProduction },
    resourceConsumption: { ...stats.resourceConsumption },
    shieldContribution: stats.shieldContribution,
    batteryCapacity: stats.batteryCapacity,
    crewCapacity: stats.crewCapacity,
    description: blueprint.description,
    educationalFact: blueprint.educationalFact,
  };
}

