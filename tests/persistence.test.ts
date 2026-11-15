import { describe, it, expect, beforeEach } from 'vitest';
import { StorageService, ActiveMissionSaveState } from '../src/services/storageService';
import { INITIAL_ACHIEVEMENTS } from '../src/data/achievements';

describe('Persistence and Storage Service', () => {
  // Simple in-memory localStorage mock for node environment
  let store: Record<string, string> = {};

  beforeEach(() => {
    store = {};
    globalThis.localStorage = {
      getItem: (key: string) => store[key] || null,
      setItem: (key: string, value: string) => {
        store[key] = value;
      },
      removeItem: (key: string) => {
        delete store[key];
      },
      clear: () => {
        store = {};
      },
      length: 0,
      key: () => null,
    };
  });

  it('saves and loads an active mission state correctly', () => {
    const mockMission: ActiveMissionSaveState = {
      version: 1,
      savedAt: new Date().toISOString(),
      missionId: 'campaign-1',
      missionTitle: 'Mission 1: First Steps',
      destination: 'moon',
      mode: 'campaign',
      difficulty: 'normal',
      currentDay: 2,
      targetDays: 3,
      resources: {
        oxygen: { current: 85, max: 100, dailyProduction: 10, dailyConsumption: 8, netChange: 2 },
        water: { current: 80, max: 100, dailyProduction: 10, dailyConsumption: 10, netChange: 0 },
        food: { current: 75, max: 100, dailyProduction: 10, dailyConsumption: 8, netChange: 2 },
        power: { current: 90, max: 100, dailyProduction: 30, dailyConsumption: 20, netChange: 10 },
        crewHealth: { current: 100, max: 100, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
        radiationShield: { current: 95, max: 100, dailyProduction: 2, dailyConsumption: 4, netChange: -2 },
        supplies: { current: 40, max: 200, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
        researchPoints: { current: 15, max: 500, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
      },
      buildings: [],
      crew: [],
      activeEvents: [],
      activeDecision: null,
      objectives: [],
      unlockedResearch: [],
      dailyLogs: [],
    };

    expect(StorageService.hasSavedMission()).toBe(false);

    const saved = StorageService.saveActiveMission(mockMission);
    expect(saved).toBe(true);
    expect(StorageService.hasSavedMission()).toBe(true);

    const loaded = StorageService.loadActiveMission();
    expect(loaded).not.toBeNull();
    expect(loaded?.missionId).toBe('campaign-1');
    expect(loaded?.currentDay).toBe(2);
    expect(loaded?.resources.oxygen.current).toBe(85);
  });

  it('handles corrupted or invalid save state gracefully without crashing', () => {
    localStorage.setItem('outpost_odyssey_save_v1', '{ invalid json ...');

    const loaded = StorageService.loadActiveMission();
    expect(loaded).toBeNull();
    expect(StorageService.hasSavedMission()).toBe(false);
  });

  it('persists campaign progression and stars', () => {
    StorageService.saveCampaignProgress({
      unlockedMissionIndex: 3,
      completedMissionIds: ['campaign-1', 'campaign-2'],
      missionStars: { 'campaign-1': 3, 'campaign-2': 2 },
      totalScoreEarned: 1650,
    });

    const prog = StorageService.loadCampaignProgress();
    expect(prog.unlockedMissionIndex).toBe(3);
    expect(prog.completedMissionIds).toContain('campaign-2');
    expect(prog.missionStars['campaign-1']).toBe(3);
  });

  it('persists and merges achievements correctly', () => {
    const updatedAchievements = INITIAL_ACHIEVEMENTS.map((a) =>
      a.id === 'ach-first-footprint' ? { ...a, unlocked: true, unlockedAt: '2026-11-15' } : a
    );

    StorageService.saveAchievements(updatedAchievements);
    const loaded = StorageService.loadAchievements(INITIAL_ACHIEVEMENTS);

    const firstFootprint = loaded.find((a) => a.id === 'ach-first-footprint');
    expect(firstFootprint?.unlocked).toBe(true);
    expect(firstFootprint?.unlockedAt).toBe('2026-11-15');
  });
});
