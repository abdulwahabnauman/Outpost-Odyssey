import { describe, it, expect } from 'vitest';
import { calculateDailySimulation, DailySimulationInput } from '../src/game/engine/formulas';
import { createInitialBuilding } from '../src/data/buildings';
import { RESEARCH_TOPICS } from '../src/data/research';

function mockResources(overrides = {}) {
  return {
    oxygen: { current: 100, max: 100, dailyProduction: 10, dailyConsumption: 8, netChange: 2 },
    water: { current: 100, max: 100, dailyProduction: 10, dailyConsumption: 10, netChange: 0 },
    food: { current: 100, max: 100, dailyProduction: 10, dailyConsumption: 8, netChange: 2 },
    power: { current: 100, max: 100, dailyProduction: 30, dailyConsumption: 20, netChange: 10 },
    crewHealth: { current: 100, max: 100, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
    radiationShield: { current: 100, max: 100, dailyProduction: 2, dailyConsumption: 4, netChange: -2 },
    supplies: { current: 60, max: 200, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
    researchPoints: { current: 0, max: 500, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
    ...overrides,
  };
}

describe('Simulation Engine - Resource Calculations', () => {
  it('correctly calculates nominal daily production and consumption with life support and solar array', () => {
    const input: DailySimulationInput = {
      resources: mockResources(),
      buildings: [
        createInitialBuilding('life_support', 1),
        createInitialBuilding('solar_array', 1),
        createInitialBuilding('battery_storage', 1),
        createInitialBuilding('water_recycler', 1),
      ],
      events: [],
      destination: 'moon',
      difficulty: 'normal',
      crewCount: 4,
      unlockedResearch: RESEARCH_TOPICS,
      spaceWeatherHazardMultiplier: 1.0,
    };

    const result = calculateDailySimulation(input);

    expect(result.isFailure).toBe(false);
    expect(result.summary.oxygenProduced).toBeGreaterThan(0);
    expect(result.summary.oxygenConsumed).toBe(10); // 4 * 2.5 on normal
    expect(result.summary.powerGenerated).toBeGreaterThan(0);
    expect(result.updatedResources.crewHealth.current).toBe(100);
  });

  it('detects critical failure when oxygen drops to zero and stays zero', () => {
    const input: DailySimulationInput = {
      resources: mockResources({
        oxygen: { current: 0, max: 100, dailyProduction: 0, dailyConsumption: 10, netChange: -10 },
      }),
      buildings: [], // No life support running
      events: [],
      destination: 'moon',
      difficulty: 'normal',
      crewCount: 4,
      unlockedResearch: RESEARCH_TOPICS,
      spaceWeatherHazardMultiplier: 1.0,
    };

    const result = calculateDailySimulation(input);

    expect(result.isFailure).toBe(true);
    expect(result.criticalAlerts.length).toBeGreaterThan(0);
    expect(result.failureReason).toContain('atmospheric failure');
  });

  it('reduces solar power generation when a Martian dust storm event is active', () => {
    const buildings = [createInitialBuilding('solar_array', 1)];

    // Normal calculation
    const normalInput: DailySimulationInput = {
      resources: mockResources(),
      buildings,
      events: [],
      destination: 'mars',
      difficulty: 'normal',
      crewCount: 4,
      unlockedResearch: RESEARCH_TOPICS,
      spaceWeatherHazardMultiplier: 1.0,
    };
    const normalResult = calculateDailySimulation(normalInput);

    // Dust storm calculation
    const stormInput: DailySimulationInput = {
      resources: mockResources(),
      buildings,
      events: [
        {
          id: 'test-dust-storm',
          title: 'Regional Dust Storm',
          eventType: 'dust_storm',
          severity: 'high',
          durationDays: 3,
          remainingDays: 2,
          description: 'Heavy atmospheric dust',
          educationalContext: 'Martian dust blocks solar energy',
          environmentalModifiers: {
            solarEfficiencyMultiplier: 0.45,
          },
          resolved: false,
        },
      ],
      destination: 'mars',
      difficulty: 'normal',
      crewCount: 4,
      unlockedResearch: RESEARCH_TOPICS,
      spaceWeatherHazardMultiplier: 1.0,
    };
    const stormResult = calculateDailySimulation(stormInput);

    expect(stormResult.summary.powerGenerated).toBeLessThan(normalResult.summary.powerGenerated);
  });

  it('applies research bonus when tandem perovskite solar cells are researched', () => {
    const buildings = [createInitialBuilding('solar_array', 1)];

    const unresearchedInput: DailySimulationInput = {
      resources: mockResources(),
      buildings,
      events: [],
      destination: 'moon',
      difficulty: 'normal',
      crewCount: 4,
      unlockedResearch: RESEARCH_TOPICS.map((r) => ({ ...r, completed: false })),
      spaceWeatherHazardMultiplier: 1.0,
    };
    const unresearchedResult = calculateDailySimulation(unresearchedInput);

    const researchedInput: DailySimulationInput = {
      resources: mockResources(),
      buildings,
      events: [],
      destination: 'moon',
      difficulty: 'normal',
      crewCount: 4,
      unlockedResearch: RESEARCH_TOPICS.map((r) =>
        r.id === 'res-perovskite-solar' ? { ...r, completed: true } : { ...r, completed: false }
      ),
      spaceWeatherHazardMultiplier: 1.0,
    };
    const researchedResult = calculateDailySimulation(researchedInput);

    expect(researchedResult.summary.powerGenerated).toBeGreaterThan(unresearchedResult.summary.powerGenerated);
  });
});

