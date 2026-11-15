export type DestinationId = 'moon' | 'mars';

export type GameMode = 'campaign' | 'freeplay' | 'challenge' | 'tutorial';

export type Difficulty = 'easy' | 'normal' | 'hard';

export type BuildingType =
  | 'life_support'
  | 'solar_array'
  | 'battery_storage'
  | 'water_recycler'
  | 'greenhouse'
  | 'radiation_shield'
  | 'research_lab'
  | 'comm_array'
  | 'medical_bay'
  | 'habitat_module';

export type BuildingCondition = 'optimal' | 'operational' | 'damaged' | 'offline';

export interface BuildingCost {
  supplies: number;
  powerCostToBuild?: number;
}

export interface BuildingState {
  id: string;
  type: BuildingType;
  name: string;
  level: number;
  maxLevel: number;
  condition: BuildingCondition;
  health: number; // 0 - 100
  enabled: boolean;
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
  description: string;
  educationalFact: string;
}

export interface ResourceState {
  current: number;
  max: number;
  dailyProduction: number;
  dailyConsumption: number;
  netChange: number;
}

export interface GameResources {
  oxygen: ResourceState;
  water: ResourceState;
  food: ResourceState;
  power: ResourceState;
  crewHealth: ResourceState;
  radiationShield: ResourceState;
  supplies: ResourceState;
  researchPoints: ResourceState;
}

export type CrewRole = 'commander' | 'engineer' | 'scientist' | 'medical';

export type CrewStatus = 'active' | 'resting' | 'treatment' | 'exhausted';

export interface CrewMember {
  id: string;
  name: string;
  role: CrewRole;
  health: number; // 0 - 100
  morale: number; // 0 - 100
  status: CrewStatus;
  avatar: string;
  bio: string;
  specialAbility: string;
}

export interface MissionObjective {
  id: string;
  title: string;
  description: string;
  type: 'survival' | 'resource' | 'building' | 'research' | 'health' | 'shield';
  targetValue: number;
  currentValue: number;
  completed: boolean;
  isMandatory: boolean;
  resourceKey?: keyof GameResources;
  buildingType?: BuildingType;
}

export interface DecisionConsequence {
  resources?: Partial<Record<keyof GameResources, number>>;
  buildingConditionChanges?: { buildingType: BuildingType; deltaHealth: number }[];
  crewHealthDelta?: number;
  crewMoraleDelta?: number;
  researchPointsDelta?: number;
  radiationExposureRiskDelta?: number;
  educationalNote: string;
}

export interface DecisionOption {
  id: string;
  label: string;
  description: string;
  costDescription: string;
  consequence: DecisionConsequence;
}

export interface DailyDecision {
  id: string;
  title: string;
  situation: string;
  contextFact: string;
  category: 'power' | 'food' | 'radiation' | 'equipment' | 'science' | 'crew';
  urgency: 'low' | 'medium' | 'high' | 'critical';
  options: DecisionOption[];
  chosenOptionId?: string;
}

export interface GameEvent {
  id: string;
  title: string;
  eventType:
    | 'solar_storm'
    | 'dust_storm'
    | 'equipment_failure'
    | 'extreme_temperature'
    | 'water_leak'
    | 'scientific_discovery'
    | 'meteor_shower'
    | 'supply_cache';
  severity: 'low' | 'medium' | 'high' | 'critical';
  durationDays: number;
  remainingDays: number;
  description: string;
  educationalContext: string;
  nasaDataReference?: {
    source: string;
    description: string;
    url?: string;
  };
  environmentalModifiers: {
    solarEfficiencyMultiplier?: number;
    radiationHazardMultiplier?: number;
    oxygenConsumptionMultiplier?: number;
    waterLossMultiplier?: number;
    powerDrainMultiplier?: number;
  };
  resolved: boolean;
}

export interface ResearchTopic {
  id: string;
  title: string;
  category: 'energy' | 'life_support' | 'agriculture' | 'shielding' | 'science';
  cost: number; // research points
  completed: boolean;
  description: string;
  scientificConcept: string;
  nasaConnection: string;
  effectDescription: string;
  unlockedBuilding?: BuildingType;
}

export interface MissionSummary {
  missionId: string;
  destination: DestinationId;
  totalDays: number;
  survivedDays: number;
  success: boolean;
  score: number;
  scoreBreakdown: {
    crewSurvival: number;
    resourceEfficiency: number;
    infrastructureManagement: number;
    scientificDiscoveries: number;
    emergencyResponse: number;
    objectives: number;
  };
  starsEarned: number;
  reason?: string;
  lessonsLearned: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'survival' | 'engineering' | 'science' | 'exploration';
  unlocked: boolean;
  unlockedAt?: string;
  progress?: number;
  maxProgress?: number;
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  soundVolume: number;
  musicVolume: number;
  reducedMotion: boolean;
  autoSave: boolean;
  difficulty: Difficulty;
  highContrast: boolean;
}

