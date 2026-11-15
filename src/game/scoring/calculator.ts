import {
  GameResources,
  BuildingState,
  MissionObjective,
  DestinationId,
  MissionSummary,
} from '../../types/game';

export interface ScoreInput {
  missionId: string;
  destination: DestinationId;
  totalDays: number;
  survivedDays: number;
  isSuccess: boolean;
  failureReason?: string;
  finalResources: GameResources;
  buildings: BuildingState[];
  objectives: MissionObjective[];
  eventsResolvedCount: number;
  totalEventsEncountered: number;
  researchPointsEarned: number;
  crewHealthAverage: number;
}

export function calculateMissionScore(input: ScoreInput): MissionSummary {
  const {
    missionId,
    destination,
    totalDays,
    survivedDays,
    isSuccess,
    failureReason,
    finalResources,
    buildings,
    objectives,
    eventsResolvedCount,
    totalEventsEncountered,
    researchPointsEarned,
    crewHealthAverage,
  } = input;

  // 1. Crew Survival (Max: 300)
  // Ratio of survived days to total days * health ratio
  const dayRatio = Math.min(1.0, survivedDays / Math.max(1, totalDays));
  const healthRatio = Math.max(0, crewHealthAverage / 100);
  const crewSurvivalScore = Math.round(300 * dayRatio * (isSuccess ? (0.5 + 0.5 * healthRatio) : 0.4 * dayRatio));

  // 2. Resource Efficiency (Max: 200)
  // Average percentage of essential consumables remaining at end
  const oxPct = Math.min(1.0, finalResources.oxygen.current / 100);
  const waterPct = Math.min(1.0, finalResources.water.current / 100);
  const foodPct = Math.min(1.0, finalResources.food.current / 100);
  const powerPct = Math.min(1.0, finalResources.power.current / finalResources.power.max);
  const avgRes = (oxPct + waterPct + foodPct + powerPct) / 4;
  const resourceEfficiencyScore = Math.round(200 * avgRes);

  // 3. Infrastructure Management (Max: 150)
  // Average condition/health of active buildings
  let avgBuildingHealth = 0;
  if (buildings.length > 0) {
    const totalHealth = buildings.reduce((sum, b) => sum + b.health, 0);
    avgBuildingHealth = totalHealth / (buildings.length * 100);
  }
  const infrastructureScore = Math.round(150 * avgBuildingHealth);

  // 4. Scientific Discoveries (Max: 150)
  // Based on research points gathered
  const scienceRatio = Math.min(1.0, researchPointsEarned / 80);
  const scientificDiscoveriesScore = Math.round(150 * scienceRatio);

  // 5. Emergency Response (Max: 100)
  let emergencyRatio = 1.0;
  if (totalEventsEncountered > 0) {
    emergencyRatio = eventsResolvedCount / totalEventsEncountered;
  }
  const emergencyResponseScore = Math.round(100 * emergencyRatio);

  // 6. Mission Objectives (Max: 100)
  const completedObjs = objectives.filter((o) => o.completed).length;
  const totalObjs = Math.max(1, objectives.length);
  const objectivesScore = Math.round(100 * (completedObjs / totalObjs));

  const rawTotal =
    crewSurvivalScore +
    resourceEfficiencyScore +
    infrastructureScore +
    scientificDiscoveriesScore +
    emergencyResponseScore +
    objectivesScore;

  const totalScore = isSuccess ? Math.min(1000, Math.max(100, rawTotal)) : Math.min(450, rawTotal);

  let starsEarned = 0;
  if (isSuccess) {
    if (totalScore >= 800) starsEarned = 3;
    else if (totalScore >= 600) starsEarned = 2;
    else starsEarned = 1;
  }

  // Educational takeaways tailored to performance
  const lessonsLearned: string[] = [];
  if (crewHealthAverage < 70) {
    lessonsLearned.push('Radiation shielding and regular conditioning in the medical bay prevent severe health degradation.');
  } else {
    lessonsLearned.push('Rigorous environmental control preserved astronaut physical resilience throughout the expedition.');
  }

  if (finalResources.power.current < 25) {
    lessonsLearned.push('High-capacity battery storage banks are required to survive orbital eclipses and dust storms.');
  } else {
    lessonsLearned.push('Proactive power grid balancing maintained nominal temperatures across all habitat modules.');
  }

  if (scienceRatio > 0.5) {
    lessonsLearned.push('Dedicated research instruments unlocked essential closed-loop ISRU technologies.');
  } else {
    lessonsLearned.push('Investing more power into research unlocks advanced hydroponics and microwave sintering.');
  }

  return {
    missionId,
    destination,
    totalDays,
    survivedDays,
    success: isSuccess,
    score: totalScore,
    scoreBreakdown: {
      crewSurvival: crewSurvivalScore,
      resourceEfficiency: resourceEfficiencyScore,
      infrastructureManagement: infrastructureScore,
      scientificDiscoveries: scientificDiscoveriesScore,
      emergencyResponse: emergencyResponseScore,
      objectives: objectivesScore,
    },
    starsEarned,
    reason: failureReason,
    lessonsLearned,
  };
}

