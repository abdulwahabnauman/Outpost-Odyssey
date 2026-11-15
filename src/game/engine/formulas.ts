import {
  GameResources,
  BuildingState,
  BuildingCondition,
  GameEvent,
  DestinationId,
  Difficulty,
  ResearchTopic,
} from '../../types/game';
import { DESTINATIONS } from '../../data/destinations';

export interface DailySimulationInput {
  resources: GameResources;
  buildings: BuildingState[];
  events: GameEvent[];
  destination: DestinationId;
  difficulty: Difficulty;
  crewCount: number;
  unlockedResearch: ResearchTopic[];
  spaceWeatherHazardMultiplier?: number;
}

export interface DailySimulationResult {
  updatedResources: GameResources;
  updatedBuildings: BuildingState[];
  criticalAlerts: string[];
  isFailure: boolean;
  failureReason?: string;
  summary: {
    powerGenerated: number;
    powerConsumed: number;
    powerNet: number;
    oxygenProduced: number;
    oxygenConsumed: number;
    oxygenNet: number;
    waterProduced: number;
    waterConsumed: number;
    waterNet: number;
    foodProduced: number;
    foodConsumed: number;
    foodNet: number;
    researchGenerated: number;
    shieldDamage: number;
    healthChange: number;
  };
}

export const BASE_DAILY_USAGE = {
  easy: { oxygenPerAstronaut: 2.0, waterPerAstronaut: 2.0, foodPerAstronaut: 1.8 },
  normal: { oxygenPerAstronaut: 2.5, waterPerAstronaut: 2.5, foodPerAstronaut: 2.0 },
  hard: { oxygenPerAstronaut: 3.0, waterPerAstronaut: 3.0, foodPerAstronaut: 2.5 },
};

export function calculateDailySimulation(input: DailySimulationInput): DailySimulationResult {
  const {
    resources,
    buildings,
    events,
    destination,
    difficulty,
    crewCount,
    unlockedResearch,
    spaceWeatherHazardMultiplier = 1.0,
  } = input;

  const destData = DESTINATIONS[destination];
  const usageRates = BASE_DAILY_USAGE[difficulty];

  // Active environmental multipliers from events
  let solarMultiplier = destData.solarModifier;
  let radiationHazardMultiplier = destData.radiationLevel === 'Severe' ? 1.4 : 1.1;
  radiationHazardMultiplier *= spaceWeatherHazardMultiplier;

  let oxygenMultiplier = 1.0;
  let waterMultiplier = destData.waterScarcityMultiplier;
  let powerDrainMultiplier = 1.0;

  for (const evt of events) {
    if (!evt.resolved && evt.remainingDays > 0) {
      if (evt.environmentalModifiers.solarEfficiencyMultiplier !== undefined) {
        solarMultiplier *= evt.environmentalModifiers.solarEfficiencyMultiplier;
      }
      if (evt.environmentalModifiers.radiationHazardMultiplier !== undefined) {
        radiationHazardMultiplier *= evt.environmentalModifiers.radiationHazardMultiplier;
      }
      if (evt.environmentalModifiers.oxygenConsumptionMultiplier !== undefined) {
        oxygenMultiplier *= evt.environmentalModifiers.oxygenConsumptionMultiplier;
      }
      if (evt.environmentalModifiers.waterLossMultiplier !== undefined) {
        waterMultiplier *= evt.environmentalModifiers.waterLossMultiplier;
      }
      if (evt.environmentalModifiers.powerDrainMultiplier !== undefined) {
        powerDrainMultiplier *= evt.environmentalModifiers.powerDrainMultiplier;
      }
    }
  }

  // Check research bonuses
  const hasAeroponics = unlockedResearch.some((r) => r.id === 'res-aeroponics' && r.completed);
  const hasPerovskite = unlockedResearch.some((r) => r.id === 'res-perovskite-solar' && r.completed);
  const hasMoxie = unlockedResearch.some((r) => r.id === 'res-closed-loop-eclss' && r.completed);
  const hasBioregenerative = unlockedResearch.some((r) => r.id === 'res-bioregenerative-recovery' && r.completed);
  const hasDsoc = unlockedResearch.some((r) => r.id === 'res-dsoc-comm' && r.completed);
  const hasSintering = unlockedResearch.some((r) => r.id === 'res-regolith-sintering' && r.completed);

  // 1. Calculate Maximum Battery Capacity from Batteries
  let maxBatteryCap = 100; // Base baseline storage
  for (const b of buildings) {
    if (b.enabled && b.type === 'battery_storage' && b.batteryCapacity) {
      maxBatteryCap += b.batteryCapacity;
    }
  }

  // 2. Power Generation & Consumption
  let powerGenerated = 0;
  let powerNeeded = 0;

  for (const b of buildings) {
    if (b.enabled) {
      if (b.type === 'solar_array') {
        let prod = b.powerProduction * solarMultiplier;
        if (hasPerovskite) prod *= 1.25;
        powerGenerated += prod;
      } else {
        powerGenerated += b.powerProduction;
      }
      powerNeeded += b.powerConsumption * powerDrainMultiplier;
    }
  }

  // Determine if there is sufficient power
  const availablePower = resources.power.current + powerGenerated;
  let powerShortage = false;
  let actualPowerEnd = 0;

  if (availablePower >= powerNeeded) {
    actualPowerEnd = Math.min(maxBatteryCap, availablePower - powerNeeded);
  } else {
    powerShortage = true;
    actualPowerEnd = 0;
  }

  // 3. Life Support & Production
  let oxygenProduced = 0;
  let waterProduced = 0;
  let foodProduced = 0;
  let researchGenerated = 0;
  let totalShieldCapacity = 20; // baseline hull shielding

  for (const b of buildings) {
    if (!b.enabled) continue;

    // In a total blackout, active mechanical systems run at 30% emergency capacity
    const efficiency = powerShortage ? 0.3 : (b.health / 100);

    // Oxygen
    if (b.resourceProduction.oxygen) {
      let ox = b.resourceProduction.oxygen * efficiency;
      if (hasMoxie && b.type === 'life_support') ox *= 1.3;
      oxygenProduced += ox;
    }

    // Water
    if (b.resourceProduction.water) {
      let w = b.resourceProduction.water * efficiency;
      if (hasBioregenerative && b.type === 'water_recycler') w *= 1.2;
      waterProduced += w;
    }

    // Food
    if (b.resourceProduction.food) {
      let f = b.resourceProduction.food * efficiency;
      if (hasAeroponics && b.type === 'greenhouse') f *= 1.2;
      foodProduced += f;
    }

    // Research
    if (b.resourceProduction.research && !powerShortage) {
      let r = b.resourceProduction.research * (b.health / 100);
      if (hasDsoc && (b.type === 'comm_array' || b.type === 'research_lab')) r *= 1.5;
      researchGenerated += r;
    }

    // Shield contribution
    if (b.shieldContribution && b.enabled) {
      totalShieldCapacity += b.shieldContribution * (b.health / 100);
    }
  }

  // 4. Crew Consumption
  let oxygenConsumed = crewCount * usageRates.oxygenPerAstronaut * oxygenMultiplier;
  let waterConsumed = crewCount * usageRates.waterPerAstronaut * waterMultiplier;
  let foodConsumed = crewCount * usageRates.foodPerAstronaut;

  // Additional water consumption from greenhouse
  for (const b of buildings) {
    if (b.enabled && b.type === 'greenhouse') {
      let greenhouseWater = b.resourceConsumption.water || 4;
      if (hasAeroponics) greenhouseWater *= 0.65;
      waterConsumed += greenhouseWater;
    }
    if (b.enabled && b.type === 'life_support') {
      let lsWater = b.resourceConsumption.water || 2;
      if (hasMoxie) lsWater *= 0.5;
      waterConsumed += lsWater;
    }
  }

  // 5. Compute Ending Resource Quantities
  const oxygenNet = oxygenProduced - oxygenConsumed;
  const waterNet = waterProduced - waterConsumed;
  const foodNet = foodProduced - foodConsumed;
  const powerNet = powerGenerated - powerNeeded;

  const newOxygen = Math.max(0, Math.min(100, resources.oxygen.current + oxygenNet));
  const newWater = Math.max(0, Math.min(100, resources.water.current + waterNet));
  const newFood = Math.max(0, Math.min(100, resources.food.current + foodNet));
  const newPower = Math.max(0, Math.min(maxBatteryCap, actualPowerEnd));
  const newResearch = Math.max(0, resources.researchPoints.current + researchGenerated);

  // 6. Shield Degradation and Radiation Risk
  let shieldDegradation = 4 * radiationHazardMultiplier;
  if (hasSintering) shieldDegradation *= 0.6;
  const newShield = Math.max(0, Math.min(100, resources.radiationShield.current - shieldDegradation + 2));

  // 7. Crew Health Impact
  let healthChange = 0;
  const criticalAlerts: string[] = [];

  if (newOxygen <= 0) {
    healthChange -= 35;
    criticalAlerts.push('CRITICAL: Oxygen completely exhausted! Crew suffocating!');
  } else if (newOxygen < 20) {
    healthChange -= 10;
    criticalAlerts.push('WARNING: Oxygen critically low (below 20 units).');
  }

  if (newWater <= 0) {
    healthChange -= 20;
    criticalAlerts.push('CRITICAL: Out of drinking water! Dehydration hazard.');
  } else if (newWater < 15) {
    healthChange -= 5;
    criticalAlerts.push('WARNING: Water reserves dangerously low.');
  }

  if (newFood <= 0) {
    healthChange -= 15;
    criticalAlerts.push('CRITICAL: Food supplies exhausted!');
  }

  if (newPower <= 0) {
    healthChange -= 10;
    criticalAlerts.push('WARNING: Total base blackout. Thermal control disabled.');
  }

  if (newShield < 25) {
    const radPenalty = (25 - newShield) * 0.4 * radiationHazardMultiplier;
    healthChange -= radPenalty;
    criticalAlerts.push('ALERT: Severe radiation penetrating habitat modules.');
  }

  // Natural recovery if all conditions are healthy
  const hasActiveMedicalBay = buildings.some((b) => b.enabled && b.type === 'medical_bay' && b.health > 50);
  if (newOxygen > 40 && newWater > 30 && newFood > 30 && newPower > 20 && newShield > 40) {
    const recoveryRate = hasActiveMedicalBay ? 8 : 4;
    healthChange += recoveryRate;
  }

  const newCrewHealth = Math.max(0, Math.min(100, resources.crewHealth.current + healthChange));

  // 8. Building wear and tear
  const updatedBuildings = buildings.map((b) => {
    let wear = 1.0;
    if (powerShortage) wear += 2.0;
    if (events.some((e) => !e.resolved && e.eventType === 'dust_storm' && b.type === 'solar_array')) {
      wear += 4.0;
    }
    const newHealth = Math.max(0, Math.round(b.health - wear));
    const condition: BuildingCondition =
      newHealth > 75 ? 'optimal' : newHealth > 40 ? 'operational' : newHealth > 0 ? 'damaged' : 'offline';

    return {
      ...b,
      health: newHealth,
      condition,
    };
  });

  // 9. Failure conditions check
  let isFailure = false;
  let failureReason: string | undefined;

  if (newCrewHealth <= 0) {
    isFailure = true;
    failureReason = 'Crew health fell to zero. All astronauts required emergency medical evacuation.';
  } else if (newOxygen <= 0 && resources.oxygen.current <= 0) {
    isFailure = true;
    failureReason = 'Complete atmospheric failure: Life support was unable to produce breathable air for 24 hours.';
  }

  const updatedResources: GameResources = {
    oxygen: {
      current: Math.round(newOxygen * 10) / 10,
      max: 100,
      dailyProduction: Math.round(oxygenProduced * 10) / 10,
      dailyConsumption: Math.round(oxygenConsumed * 10) / 10,
      netChange: Math.round(oxygenNet * 10) / 10,
    },
    water: {
      current: Math.round(newWater * 10) / 10,
      max: 100,
      dailyProduction: Math.round(waterProduced * 10) / 10,
      dailyConsumption: Math.round(waterConsumed * 10) / 10,
      netChange: Math.round(waterNet * 10) / 10,
    },
    food: {
      current: Math.round(newFood * 10) / 10,
      max: 100,
      dailyProduction: Math.round(foodProduced * 10) / 10,
      dailyConsumption: Math.round(foodConsumed * 10) / 10,
      netChange: Math.round(foodNet * 10) / 10,
    },
    power: {
      current: Math.round(newPower * 10) / 10,
      max: maxBatteryCap,
      dailyProduction: Math.round(powerGenerated * 10) / 10,
      dailyConsumption: Math.round(powerNeeded * 10) / 10,
      netChange: Math.round(powerNet * 10) / 10,
    },
    crewHealth: {
      current: Math.round(newCrewHealth * 10) / 10,
      max: 100,
      dailyProduction: healthChange > 0 ? Math.round(healthChange * 10) / 10 : 0,
      dailyConsumption: healthChange < 0 ? Math.round(Math.abs(healthChange) * 10) / 10 : 0,
      netChange: Math.round(healthChange * 10) / 10,
    },
    radiationShield: {
      current: Math.round(newShield * 10) / 10,
      max: 100,
      dailyProduction: 2,
      dailyConsumption: Math.round(shieldDegradation * 10) / 10,
      netChange: Math.round((2 - shieldDegradation) * 10) / 10,
    },
    supplies: {
      ...resources.supplies,
    },
    researchPoints: {
      current: Math.round(newResearch),
      max: 500,
      dailyProduction: Math.round(researchGenerated),
      dailyConsumption: 0,
      netChange: Math.round(researchGenerated),
    },
  };

  return {
    updatedResources,
    updatedBuildings,
    criticalAlerts,
    isFailure,
    failureReason,
    summary: {
      powerGenerated: Math.round(powerGenerated),
      powerConsumed: Math.round(powerNeeded),
      powerNet: Math.round(powerNet),
      oxygenProduced: Math.round(oxygenProduced),
      oxygenConsumed: Math.round(oxygenConsumed),
      oxygenNet: Math.round(oxygenNet),
      waterProduced: Math.round(waterProduced),
      waterConsumed: Math.round(waterConsumed),
      waterNet: Math.round(waterNet),
      foodProduced: Math.round(foodProduced),
      foodConsumed: Math.round(foodConsumed),
      foodNet: Math.round(foodNet),
      researchGenerated: Math.round(researchGenerated),
      shieldDamage: Math.round(shieldDegradation),
      healthChange: Math.round(healthChange),
    },
  };
}
