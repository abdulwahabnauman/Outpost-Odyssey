import { describe, it, expect } from 'vitest';
import { calculateMissionScore, ScoreInput } from '../src/game/scoring/calculator';

describe('Mission Scoring Calculator', () => {
  it('awards high score and 3 stars for flawless survival and high remaining resources', () => {
    const input: ScoreInput = {
      missionId: 'campaign-1',
      destination: 'moon',
      totalDays: 3,
      survivedDays: 3,
      isSuccess: true,
      finalResources: {
        oxygen: { current: 95, max: 100, dailyProduction: 10, dailyConsumption: 8, netChange: 2 },
        water: { current: 90, max: 100, dailyProduction: 10, dailyConsumption: 10, netChange: 0 },
        food: { current: 85, max: 100, dailyProduction: 10, dailyConsumption: 8, netChange: 2 },
        power: { current: 90, max: 100, dailyProduction: 30, dailyConsumption: 20, netChange: 10 },
        crewHealth: { current: 100, max: 100, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
        radiationShield: { current: 90, max: 100, dailyProduction: 2, dailyConsumption: 4, netChange: -2 },
        supplies: { current: 50, max: 200, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
        researchPoints: { current: 60, max: 500, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
      },
      buildings: [
        {
          id: 'b1',
          type: 'life_support',
          name: 'ECLSS',
          level: 1,
          maxLevel: 3,
          condition: 'optimal',
          health: 100,
          enabled: true,
          powerConsumption: 12,
          powerProduction: 0,
          resourceProduction: {},
          resourceConsumption: {},
          description: '',
          educationalFact: '',
        },
      ],
      objectives: [
        { id: 'o1', title: 'Survive 3 Days', description: '', type: 'survival', targetValue: 3, currentValue: 3, completed: true, isMandatory: true },
      ],
      eventsResolvedCount: 1,
      totalEventsEncountered: 1,
      researchPointsEarned: 60,
      crewHealthAverage: 100,
    };

    const summary = calculateMissionScore(input);

    expect(summary.success).toBe(true);
    expect(summary.score).toBeGreaterThanOrEqual(800);
    expect(summary.starsEarned).toBe(3);
    expect(summary.scoreBreakdown.crewSurvival).toBeGreaterThan(250);
  });

  it('caps score and sets 0 stars when mission fails', () => {
    const input: ScoreInput = {
      missionId: 'campaign-1',
      destination: 'moon',
      totalDays: 3,
      survivedDays: 1,
      isSuccess: false,
      failureReason: 'Oxygen ran out',
      finalResources: {
        oxygen: { current: 0, max: 100, dailyProduction: 0, dailyConsumption: 8, netChange: -8 },
        water: { current: 20, max: 100, dailyProduction: 0, dailyConsumption: 10, netChange: -10 },
        food: { current: 30, max: 100, dailyProduction: 0, dailyConsumption: 8, netChange: -8 },
        power: { current: 0, max: 100, dailyProduction: 0, dailyConsumption: 20, netChange: -20 },
        crewHealth: { current: 0, max: 100, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
        radiationShield: { current: 10, max: 100, dailyProduction: 0, dailyConsumption: 4, netChange: -4 },
        supplies: { current: 0, max: 200, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
        researchPoints: { current: 0, max: 500, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
      },
      buildings: [],
      objectives: [],
      eventsResolvedCount: 0,
      totalEventsEncountered: 1,
      researchPointsEarned: 0,
      crewHealthAverage: 0,
    };

    const summary = calculateMissionScore(input);

    expect(summary.success).toBe(false);
    expect(summary.starsEarned).toBe(0);
    expect(summary.score).toBeLessThan(500);
  });
});

