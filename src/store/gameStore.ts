import { create } from 'zustand';
import {
  DestinationId,
  GameMode,
  Difficulty,
  GameResources,
  BuildingState,
  BuildingType,
  CrewMember,
  GameEvent,
  DailyDecision,
  MissionObjective,
  ResearchTopic,
  MissionSummary,
  Achievement,
  GameSettings,
} from '../types/game';
import { SpaceWeatherBriefing } from '../types/nasa';
import { BUILDING_BLUEPRINTS, createInitialBuilding } from '../data/buildings';
import { CAMPAIGN_MISSIONS, CHALLENGE_MISSIONS } from '../data/missions';
import { INITIAL_CREW } from '../data/crew';
import { RESEARCH_TOPICS } from '../data/research';
import { INITIAL_ACHIEVEMENTS } from '../data/achievements';
import { getDailyDecision } from '../data/decisions';
import { generateDailyEvent } from '../data/events';
import { calculateDailySimulation } from '../game/engine/formulas';
import { calculateMissionScore } from '../game/scoring/calculator';
import { StorageService, CampaignSaveState } from '../services/storageService';
import { fetchSpaceWeather, FALLBACK_SPACE_WEATHER } from '../services/nasaService';
import { soundFx } from '../services/audioService';

export type GameView =
  | 'landing'
  | 'destinations'
  | 'campaign'
  | 'gameplay'
  | 'challenges'
  | 'science'
  | 'achievements'
  | 'settings'
  | 'report';

export interface GameStoreState {
  currentView: GameView;
  destination: DestinationId;
  mode: GameMode;
  difficulty: Difficulty;

  // Active mission state
  missionId: string;
  missionTitle: string;
  missionSubtitle: string;
  currentDay: number;
  targetDays: number;
  isPaused: boolean;
  isGameOver: boolean;
  isVictory: boolean;
  failureReason?: string;
  missionSummary: MissionSummary | null;

  resources: GameResources;
  buildings: BuildingState[];
  crew: CrewMember[];
  activeEvents: GameEvent[];
  activeDecision: DailyDecision | null;
  objectives: MissionObjective[];
  unlockedResearch: ResearchTopic[];
  dailyLogs: Array<{ id: string; day: number; message: string; type: 'info' | 'warning' | 'alert' | 'success' }>;

  // Persistent meta-state
  campaignProgress: CampaignSaveState;
  achievements: Achievement[];
  settings: GameSettings;
  spaceWeather: SpaceWeatherBriefing;
  isLoadingWeather: boolean;

  // Tutorial state
  isTutorialActive: boolean;
  tutorialStep: number;

  // Action methods
  setView: (view: GameView) => void;
  startCampaignMission: (missionId: string) => void;
  startFreePlay: (destination: DestinationId, difficulty: Difficulty, days: number) => void;
  startChallenge: (challengeId: string) => void;
  startTutorial: () => void;
  nextTutorialStep: () => void;
  skipTutorial: () => void;
  continueSavedMission: () => boolean;

  advanceDay: () => void;
  constructBuilding: (type: BuildingType) => boolean;
  upgradeBuilding: (buildingId: string) => boolean;
  repairBuilding: (buildingId: string) => boolean;
  toggleBuildingEnabled: (buildingId: string) => void;

  chooseDecisionOption: (decisionId: string, optionId: string) => void;
  conductResearch: (researchId: string) => boolean;
  resolveEvent: (eventId: string, costSupplies: number, costPower: number, resolutionMessage: string) => boolean;
  conductSurveyExpedition: (surveyId: number, method: 'rover' | 'eva' | 'orbital', anomalyName: string, title: string) => boolean;

  updateSettings: (newSettings: Partial<GameSettings>) => void;
  resetAllProgress: () => void;
  loadInitialData: () => Promise<void>;
}

function createDefaultResources(initial?: Partial<Record<string, number>>): GameResources {
  const defaults = {
    oxygen: 100,
    water: 100,
    food: 100,
    power: 100,
    crewHealth: 100,
    radiationShield: 100,
    supplies: 60,
    researchPoints: 0,
    ...initial,
  };

  return {
    oxygen: { current: defaults.oxygen, max: 100, dailyProduction: 12, dailyConsumption: 10, netChange: 2 },
    water: { current: defaults.water, max: 100, dailyProduction: 10, dailyConsumption: 10, netChange: 0 },
    food: { current: defaults.food, max: 100, dailyProduction: 10, dailyConsumption: 8, netChange: 2 },
    power: { current: defaults.power, max: 100, dailyProduction: 30, dailyConsumption: 24, netChange: 6 },
    crewHealth: { current: defaults.crewHealth, max: 100, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
    radiationShield: { current: defaults.radiationShield, max: 100, dailyProduction: 2, dailyConsumption: 4, netChange: -2 },
    supplies: { current: defaults.supplies, max: 200, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
    researchPoints: { current: defaults.researchPoints, max: 500, dailyProduction: 0, dailyConsumption: 0, netChange: 0 },
  };
}

export const useGameStore = create<GameStoreState>((set, get) => ({
  currentView: 'landing',
  destination: 'moon',
  mode: 'campaign',
  difficulty: 'normal',

  missionId: 'campaign-1',
  missionTitle: 'Mission 1: First Steps',
  missionSubtitle: 'Establishing Lunar Foothold',
  currentDay: 1,
  targetDays: 3,
  isPaused: false,
  isGameOver: false,
  isVictory: false,
  failureReason: undefined,
  missionSummary: null,

  resources: createDefaultResources(),
  buildings: [],
  crew: INITIAL_CREW,
  activeEvents: [],
  activeDecision: null,
  objectives: [],
  unlockedResearch: RESEARCH_TOPICS,
  dailyLogs: [],

  campaignProgress: StorageService.loadCampaignProgress(),
  achievements: StorageService.loadAchievements(INITIAL_ACHIEVEMENTS),
  settings: StorageService.loadSettings(),
  spaceWeather: FALLBACK_SPACE_WEATHER,
  isLoadingWeather: false,

  isTutorialActive: false,
  tutorialStep: 0,

  setView: (view) => {
    soundFx.playClick();
    set({ currentView: view });
  },

  loadInitialData: async () => {
    const settings = StorageService.loadSettings();
    soundFx.setSoundEnabled(settings.soundEnabled);
    soundFx.setVolume(settings.soundVolume);

    set({ isLoadingWeather: true });
    try {
      const weather = await fetchSpaceWeather();
      set({ spaceWeather: weather, isLoadingWeather: false });
    } catch {
      set({ spaceWeather: FALLBACK_SPACE_WEATHER, isLoadingWeather: false });
    }
  },

  continueSavedMission: () => {
    const saved = StorageService.loadActiveMission();
    if (!saved) return false;

    soundFx.playClick();
    set({
      currentView: 'gameplay',
      missionId: saved.missionId,
      missionTitle: saved.missionTitle,
      destination: saved.destination,
      mode: saved.mode,
      difficulty: saved.difficulty,
      currentDay: saved.currentDay,
      targetDays: saved.targetDays,
      resources: saved.resources,
      buildings: saved.buildings,
      crew: saved.crew,
      activeEvents: saved.activeEvents,
      activeDecision: saved.activeDecision,
      objectives: saved.objectives,
      unlockedResearch: saved.unlockedResearch,
      dailyLogs: saved.dailyLogs.map((l) => ({ ...l, id: Math.random().toString() })),
      isGameOver: false,
      isVictory: false,
    });
    return true;
  },

  startCampaignMission: (missionId: string) => {
    const mission = CAMPAIGN_MISSIONS.find((m) => m.id === missionId) || CAMPAIGN_MISSIONS[0];
    soundFx.playClick();

    const buildings = mission.startingBuildings.map((t) => createInitialBuilding(t, 1));
    const resources = createDefaultResources({
      oxygen: mission.initialResources.oxygen,
      water: mission.initialResources.water,
      food: mission.initialResources.food,
      power: mission.initialResources.power,
      supplies: mission.initialResources.supplies,
      researchPoints: mission.initialResources.research,
    });

    const objectives = mission.objectives.map((o) => ({
      ...o,
      currentValue: o.type === 'resource' && o.resourceKey ? resources[o.resourceKey].current : 0,
      completed: false,
    }));

    const firstDecision = getDailyDecision(1);

    const initialLog = {
      id: Math.random().toString(),
      day: 1,
      message: `Mission started: ${mission.title}. Systems nominal on ${mission.destination === 'moon' ? 'the Moon' : 'Mars'}.`,
      type: 'info' as const,
    };

    set({
      currentView: 'gameplay',
      destination: mission.destination,
      mode: 'campaign',
      difficulty: mission.difficulty,
      missionId: mission.id,
      missionTitle: mission.title,
      missionSubtitle: mission.subtitle,
      currentDay: 1,
      targetDays: mission.durationDays,
      isPaused: false,
      isGameOver: false,
      isVictory: false,
      failureReason: undefined,
      missionSummary: null,
      resources,
      buildings,
      crew: INITIAL_CREW.map((c) => ({ ...c, health: 100, morale: 95, status: 'active' })),
      activeEvents: [],
      activeDecision: firstDecision,
      objectives,
      dailyLogs: [initialLog],
      isTutorialActive: false,
    });

    // Auto-save initial state
    const current = get();
    StorageService.saveActiveMission({
      version: 1,
      savedAt: new Date().toISOString(),
      missionId: mission.id,
      missionTitle: mission.title,
      destination: mission.destination,
      mode: 'campaign',
      difficulty: mission.difficulty,
      currentDay: 1,
      targetDays: mission.durationDays,
      resources,
      buildings,
      crew: current.crew,
      activeEvents: [],
      activeDecision: firstDecision,
      objectives,
      unlockedResearch: current.unlockedResearch,
      dailyLogs: [initialLog],
    });
  },

  startFreePlay: (destination, difficulty, days) => {
    soundFx.playClick();
    const startRes = difficulty === 'easy' ? 120 : difficulty === 'normal' ? 100 : 80;
    const resources = createDefaultResources({
      oxygen: startRes,
      water: startRes,
      food: startRes,
      power: startRes,
      supplies: difficulty === 'easy' ? 90 : 60,
      researchPoints: 10,
    });

    const startingTypes: BuildingType[] = [
      'life_support',
      'solar_array',
      'battery_storage',
      'water_recycler',
      'habitat_module',
    ];
    const buildings = startingTypes.map((t) => createInitialBuilding(t, 1));

    const objectives: MissionObjective[] = [
      {
        id: 'fp-survive',
        title: `Survive ${days} Days`,
        description: `Maintain colony operations throughout the entire ${days}-day duration.`,
        type: 'survival',
        targetValue: days,
        currentValue: 0,
        completed: false,
        isMandatory: true,
      },
      {
        id: 'fp-food-prod',
        title: 'Agricultural Independence',
        description: 'Construct a Hydroponic Greenhouse.',
        type: 'building',
        targetValue: 1,
        currentValue: 0,
        completed: false,
        isMandatory: false,
        buildingType: 'greenhouse',
      },
      {
        id: 'fp-research',
        title: 'Scientific Progress',
        description: 'Accumulate 50 Scientific Research Points.',
        type: 'research',
        targetValue: 50,
        currentValue: 10,
        completed: false,
        isMandatory: false,
      },
    ];

    set({
      currentView: 'gameplay',
      destination,
      mode: 'freeplay',
      difficulty,
      missionId: 'freeplay-custom',
      missionTitle: `Free Play: ${destination === 'moon' ? 'Luna Station' : 'Ares Settlement'}`,
      missionSubtitle: `${days} Days Expedited Sandbox (${difficulty.toUpperCase()})`,
      currentDay: 1,
      targetDays: days,
      isPaused: false,
      isGameOver: false,
      isVictory: false,
      failureReason: undefined,
      missionSummary: null,
      resources,
      buildings,
      crew: INITIAL_CREW,
      activeEvents: [],
      activeDecision: getDailyDecision(1),
      objectives,
      dailyLogs: [
        {
          id: Math.random().toString(),
          day: 1,
          message: `Free Play sandbox initiated on ${destination === 'moon' ? 'The Moon' : 'Mars'}. Good luck Commander!`,
          type: 'info',
        },
      ],
      isTutorialActive: false,
    });
  },

  startChallenge: (challengeId) => {
    soundFx.playClick();
    const ch = CHALLENGE_MISSIONS.find((c) => c.id === challengeId) || CHALLENGE_MISSIONS[0];
    const buildings = ch.startingBuildings.map((t) => createInitialBuilding(t, 1));
    const resources = createDefaultResources(ch.initialResources);

    const objectives = ch.objectives.map((o) => ({
      ...o,
      currentValue: o.type === 'resource' && o.resourceKey ? resources[o.resourceKey].current : 0,
      completed: false,
    }));

    set({
      currentView: 'gameplay',
      destination: ch.destination,
      mode: 'challenge',
      difficulty: ch.difficulty,
      missionId: ch.id,
      missionTitle: ch.title,
      missionSubtitle: ch.subtitle,
      currentDay: 1,
      targetDays: ch.durationDays,
      isPaused: false,
      isGameOver: false,
      isVictory: false,
      failureReason: undefined,
      missionSummary: null,
      resources,
      buildings,
      crew: INITIAL_CREW,
      activeEvents: [],
      activeDecision: getDailyDecision(1),
      objectives,
      dailyLogs: [
        {
          id: Math.random().toString(),
          day: 1,
          message: `CRISIS ALERT: ${ch.title} active! Address critical objectives immediately.`,
          type: 'alert',
        },
      ],
      isTutorialActive: false,
    });
  },

  startTutorial: () => {
    const mission = CAMPAIGN_MISSIONS[0];
    const buildings = mission.startingBuildings.map((t) => createInitialBuilding(t, 1));
    const resources = createDefaultResources(mission.initialResources);

    set({
      currentView: 'gameplay',
      destination: 'moon',
      mode: 'tutorial',
      difficulty: 'easy',
      missionId: 'tutorial-mission',
      missionTitle: 'Tutorial: Junior Astronaut Orientation',
      missionSubtitle: 'Interactive Mission Control Walkthrough',
      currentDay: 1,
      targetDays: 3,
      isPaused: false,
      isGameOver: false,
      isVictory: false,
      resources,
      buildings,
      crew: INITIAL_CREW,
      activeEvents: [],
      activeDecision: getDailyDecision(1),
      objectives: mission.objectives,
      dailyLogs: [
        {
          id: Math.random().toString(),
          day: 1,
          message: 'Welcome to your Junior Astronaut Training! Follow the step-by-step instructions from Commander Maya.',
          type: 'info',
        },
      ],
      isTutorialActive: true,
      tutorialStep: 0,
    });
  },

  nextTutorialStep: () => {
    soundFx.playClick();
    set((state) => ({ tutorialStep: state.tutorialStep + 1 }));
  },

  skipTutorial: () => {
    soundFx.playClick();
    set({ isTutorialActive: false });
  },

  // Advance Day Simulation
  advanceDay: () => {
    const state = get();
    if (state.isGameOver || state.isVictory) return;

    soundFx.playDayAdvance();

    // 1. Run simulation formulas
    const simResult = calculateDailySimulation({
      resources: state.resources,
      buildings: state.buildings,
      events: state.activeEvents,
      destination: state.destination,
      difficulty: state.difficulty,
      crewCount: state.crew.length,
      unlockedResearch: state.unlockedResearch,
      spaceWeatherHazardMultiplier: state.spaceWeather.hazardMultiplier,
    });

    const nextDay = state.currentDay + 1;

    // 2. Decrement remaining days on active events & purge expired
    const updatedEvents: GameEvent[] = state.activeEvents
      .map((e) => ({ ...e, remainingDays: e.remainingDays - 1 }))
      .filter((e) => e.remainingDays > 0 && !e.resolved);

    // 3. Roll for potential new random event
    const newEvent = generateDailyEvent(nextDay, state.destination, updatedEvents);
    if (newEvent) {
      updatedEvents.push(newEvent);
      soundFx.playAlert();
    }

    // 4. Update daily decisions
    const nextDecision = getDailyDecision(nextDay);

    // 5. Update objectives
    const updatedObjectives = state.objectives.map((obj) => {
      let currentVal = obj.currentValue;

      if (obj.type === 'survival') {
        currentVal = nextDay - 1; // Days completed
      } else if (obj.type === 'resource' && obj.resourceKey) {
        currentVal = simResult.updatedResources[obj.resourceKey].current;
      } else if (obj.type === 'health') {
        currentVal = simResult.updatedResources.crewHealth.current;
      } else if (obj.type === 'shield') {
        currentVal = simResult.updatedResources.radiationShield.current;
      } else if (obj.type === 'research') {
        currentVal = simResult.updatedResources.researchPoints.current;
      } else if (obj.type === 'building' && obj.buildingType) {
        const count = simResult.updatedBuildings.filter((b) => b.type === obj.buildingType && b.enabled).length;
        currentVal = count;
      }

      const isComplete = currentVal >= obj.targetValue;
      return {
        ...obj,
        currentValue: Math.round(currentVal),
        completed: isComplete,
      };
    });

    // Check survival objective specifically
    const hasSurvivedTargetDays = nextDay > state.targetDays;

    // 6. Handle critical failure
    if (simResult.isFailure) {
      soundFx.playFailure();
      const failureSummary = calculateMissionScore({
        missionId: state.missionId,
        destination: state.destination,
        totalDays: state.targetDays,
        survivedDays: state.currentDay,
        isSuccess: false,
        failureReason: simResult.failureReason || 'Mission failed due to catastrophic resource loss.',
        finalResources: simResult.updatedResources,
        buildings: simResult.updatedBuildings,
        objectives: updatedObjectives,
        eventsResolvedCount: 0,
        totalEventsEncountered: state.activeEvents.length,
        researchPointsEarned: simResult.updatedResources.researchPoints.current,
        crewHealthAverage: simResult.updatedResources.crewHealth.current,
      });

      StorageService.clearActiveMission();
      StorageService.saveMissionHistory(failureSummary);

      set({
        currentDay: nextDay,
        resources: simResult.updatedResources,
        buildings: simResult.updatedBuildings,
        isGameOver: true,
        isVictory: false,
        failureReason: simResult.failureReason,
        missionSummary: failureSummary,
        currentView: 'report',
      });
      return;
    }

    // 7. Handle victory condition
    if (hasSurvivedTargetDays) {
      const allMandatoryMet = updatedObjectives
        .filter((o) => o.isMandatory)
        .every((o) => o.completed);

      soundFx.playVictory();

      const victorySummary = calculateMissionScore({
        missionId: state.missionId,
        destination: state.destination,
        totalDays: state.targetDays,
        survivedDays: state.targetDays,
        isSuccess: allMandatoryMet,
        finalResources: simResult.updatedResources,
        buildings: simResult.updatedBuildings,
        objectives: updatedObjectives,
        eventsResolvedCount: 1,
        totalEventsEncountered: Math.max(1, state.activeEvents.length),
        researchPointsEarned: simResult.updatedResources.researchPoints.current,
        crewHealthAverage: simResult.updatedResources.crewHealth.current,
      });

      // Update Campaign progress
      const currentProg = state.campaignProgress;
      const completedIds = Array.from(new Set([...currentProg.completedMissionIds, state.missionId]));
      const highestIndex = Math.max(currentProg.unlockedMissionIndex, completedIds.length + 1);
      const updatedProg: CampaignSaveState = {
        unlockedMissionIndex: highestIndex,
        completedMissionIds: completedIds,
        missionStars: {
          ...currentProg.missionStars,
          [state.missionId]: Math.max(currentProg.missionStars[state.missionId] || 0, victorySummary.starsEarned),
        },
        totalScoreEarned: currentProg.totalScoreEarned + victorySummary.score,
      };

      StorageService.saveCampaignProgress(updatedProg);
      StorageService.saveMissionHistory(victorySummary);
      StorageService.clearActiveMission();

      // Check achievements
      const updatedAchievements = state.achievements.map((ach) => {
        if (ach.id === 'ach-first-footprint') {
          return { ...ach, unlocked: true, unlockedAt: new Date().toISOString() };
        }
        if (ach.id === 'ach-pristine-health' && simResult.updatedResources.crewHealth.current >= 90) {
          return { ...ach, unlocked: true, unlockedAt: new Date().toISOString() };
        }
        if (ach.id === 'ach-mars-settler' && state.destination === 'mars' && state.targetDays >= 7) {
          return { ...ach, unlocked: true, unlockedAt: new Date().toISOString() };
        }
        if (ach.id === 'ach-campaign-hero' && completedIds.length >= 6) {
          return { ...ach, unlocked: true, unlockedAt: new Date().toISOString() };
        }
        return ach;
      });
      StorageService.saveAchievements(updatedAchievements);

      set({
        resources: simResult.updatedResources,
        buildings: simResult.updatedBuildings,
        isGameOver: false,
        isVictory: true,
        missionSummary: victorySummary,
        campaignProgress: updatedProg,
        achievements: updatedAchievements,
        currentView: 'report',
      });
      return;
    }

    // 8. Normal continuation to next day
    const newLogs = [...state.dailyLogs];
    newLogs.unshift({
      id: Math.random().toString(),
      day: nextDay,
      message: `Day ${nextDay} commenced. Power Net: ${simResult.summary.powerNet > 0 ? '+' : ''}${simResult.summary.powerNet} units, Oxygen Net: ${simResult.summary.oxygenNet > 0 ? '+' : ''}${simResult.summary.oxygenNet} units.`,
      type: 'info',
    });

    for (const alert of simResult.criticalAlerts) {
      newLogs.unshift({
        id: Math.random().toString(),
        day: nextDay,
        message: alert,
        type: 'alert',
      });
    }

    if (newEvent) {
      newLogs.unshift({
        id: Math.random().toString(),
        day: nextDay,
        message: `EVENT ALERT: ${newEvent.title} active! (${newEvent.description})`,
        type: 'warning',
      });
    }

    set({
      currentDay: nextDay,
      resources: simResult.updatedResources,
      buildings: simResult.updatedBuildings,
      activeEvents: updatedEvents,
      activeDecision: nextDecision,
      objectives: updatedObjectives,
      dailyLogs: newLogs.slice(0, 50),
    });

    // Auto-save progress
    StorageService.saveActiveMission({
      version: 1,
      savedAt: new Date().toISOString(),
      missionId: state.missionId,
      missionTitle: state.missionTitle,
      destination: state.destination,
      mode: state.mode,
      difficulty: state.difficulty,
      currentDay: nextDay,
      targetDays: state.targetDays,
      resources: simResult.updatedResources,
      buildings: simResult.updatedBuildings,
      crew: state.crew,
      activeEvents: updatedEvents,
      activeDecision: nextDecision,
      objectives: updatedObjectives,
      unlockedResearch: state.unlockedResearch,
      dailyLogs: newLogs.slice(0, 30),
    });
  },

  // Building Construction
  constructBuilding: (type: BuildingType) => {
    const state = get();
    const blueprint = BUILDING_BLUEPRINTS[type];
    const cost = blueprint.baseCost;

    if (state.resources.supplies.current < cost.supplies) {
      soundFx.playAlert();
      return false;
    }

    soundFx.playConstruct();

    const newBuilding = createInitialBuilding(type, 1);
    const updatedSupplies = state.resources.supplies.current - cost.supplies;
    const updatedBuildings = [...state.buildings, newBuilding];

    // Check achievement for closed-loop
    const hasGreenhouse = updatedBuildings.some((b) => b.type === 'greenhouse');
    const hasWaterRecycler = updatedBuildings.some((b) => b.type === 'water_recycler');
    let updatedAchievements = state.achievements;
    if (hasGreenhouse && hasWaterRecycler) {
      updatedAchievements = state.achievements.map((ach) =>
        ach.id === 'ach-closed-loop' ? { ...ach, unlocked: true, unlockedAt: new Date().toISOString() } : ach
      );
      StorageService.saveAchievements(updatedAchievements);
    }

    set({
      resources: {
        ...state.resources,
        supplies: {
          ...state.resources.supplies,
          current: updatedSupplies,
        },
      },
      buildings: updatedBuildings,
      achievements: updatedAchievements,
      dailyLogs: [
        {
          id: Math.random().toString(),
          day: state.currentDay,
          message: `Constructed ${blueprint.name} (-${cost.supplies} Supplies).`,
          type: 'success',
        },
        ...state.dailyLogs,
      ],
    });
    return true;
  },

  upgradeBuilding: (buildingId: string) => {
    const state = get();
    const building = state.buildings.find((b) => b.id === buildingId);
    if (!building || building.level >= building.maxLevel) return false;

    const blueprint = BUILDING_BLUEPRINTS[building.type];
    const upgradeCost = Math.round(blueprint.baseCost.supplies * blueprint.upgradeCostMultiplier * building.level);

    if (state.resources.supplies.current < upgradeCost) {
      soundFx.playAlert();
      return false;
    }

    soundFx.playConstruct();

    const newLevel = building.level + 1;
    const nextStats = blueprint.statsByLevel.find((s) => s.level === newLevel) || blueprint.statsByLevel[0];

    const updatedBuildings = state.buildings.map((b) => {
      if (b.id !== buildingId) return b;
      return {
        ...b,
        level: newLevel,
        health: 100,
        condition: 'optimal' as const,
        powerConsumption: nextStats.powerConsumption,
        powerProduction: nextStats.powerProduction,
        resourceProduction: { ...nextStats.resourceProduction },
        resourceConsumption: { ...nextStats.resourceConsumption },
        shieldContribution: nextStats.shieldContribution,
        batteryCapacity: nextStats.batteryCapacity,
        crewCapacity: nextStats.crewCapacity,
      };
    });

    set({
      resources: {
        ...state.resources,
        supplies: {
          ...state.resources.supplies,
          current: state.resources.supplies.current - upgradeCost,
        },
      },
      buildings: updatedBuildings,
      dailyLogs: [
        {
          id: Math.random().toString(),
          day: state.currentDay,
          message: `Upgraded ${building.name} to Level ${newLevel} (-${upgradeCost} Supplies).`,
          type: 'success',
        },
        ...state.dailyLogs,
      ],
    });
    return true;
  },

  repairBuilding: (buildingId: string) => {
    const state = get();
    const building = state.buildings.find((b) => b.id === buildingId);
    if (!building || building.health >= 98) return false;

    const repairCost = Math.max(5, Math.round(((100 - building.health) / 100) * 15));
    if (state.resources.supplies.current < repairCost) {
      soundFx.playAlert();
      return false;
    }

    soundFx.playConstruct();

    const updatedBuildings = state.buildings.map((b) => {
      if (b.id !== buildingId) return b;
      return { ...b, health: 100, condition: 'optimal' as const };
    });

    set({
      resources: {
        ...state.resources,
        supplies: {
          ...state.resources.supplies,
          current: state.resources.supplies.current - repairCost,
        },
      },
      buildings: updatedBuildings,
      dailyLogs: [
        {
          id: Math.random().toString(),
          day: state.currentDay,
          message: `Repaired ${building.name} to 100% integrity (-${repairCost} Supplies).`,
          type: 'info',
        },
        ...state.dailyLogs,
      ],
    });
    return true;
  },

  toggleBuildingEnabled: (buildingId: string) => {
    soundFx.playClick();
    set((state) => ({
      buildings: state.buildings.map((b) => (b.id === buildingId ? { ...b, enabled: !b.enabled } : b)),
    }));
  },

  chooseDecisionOption: (decisionId: string, optionId: string) => {
    const state = get();
    if (!state.activeDecision || state.activeDecision.id !== decisionId) return;

    const option = state.activeDecision.options.find((o) => o.id === optionId);
    if (!option) return;

    soundFx.playClick();
    const cons = option.consequence;

    // Apply immediate resource adjustments
    const currentRes = { ...state.resources };
    if (cons.resources) {
      for (const [key, delta] of Object.entries(cons.resources)) {
        const k = key as keyof GameResources;
        if (currentRes[k]) {
          const newVal = Math.max(0, Math.min(currentRes[k].max, currentRes[k].current + (delta || 0)));
          currentRes[k] = { ...currentRes[k], current: Math.round(newVal * 10) / 10 };
        }
      }
    }

    if (cons.researchPointsDelta) {
      currentRes.researchPoints = {
        ...currentRes.researchPoints,
        current: Math.max(0, currentRes.researchPoints.current + cons.researchPointsDelta),
      };
    }

    // Apply crew health / morale
    let updatedCrew = state.crew;
    if (cons.crewHealthDelta || cons.crewMoraleDelta) {
      updatedCrew = state.crew.map((c) => ({
        ...c,
        health: Math.max(0, Math.min(100, c.health + (cons.crewHealthDelta || 0))),
        morale: Math.max(0, Math.min(100, c.morale + (cons.crewMoraleDelta || 0))),
      }));
    }

    set({
      resources: currentRes,
      crew: updatedCrew,
      activeDecision: {
        ...state.activeDecision,
        chosenOptionId: optionId,
      },
      dailyLogs: [
        {
          id: Math.random().toString(),
          day: state.currentDay,
          message: `Decision Executed: "${option.label}". ${cons.educationalNote}`,
          type: 'info',
        },
        ...state.dailyLogs,
      ],
    });
  },

  conductResearch: (researchId: string) => {
    const state = get();
    const topic = state.unlockedResearch.find((r) => r.id === researchId);
    if (!topic || topic.completed) return false;

    if (state.resources.researchPoints.current < topic.cost) {
      soundFx.playAlert();
      return false;
    }

    soundFx.playVictory();

    const updatedResearch = state.unlockedResearch.map((r) => (r.id === researchId ? { ...r, completed: true } : r));

    // Check achievement for 3 research topics
    const completedCount = updatedResearch.filter((r) => r.completed).length;
    let updatedAchievements = state.achievements;
    if (completedCount >= 3) {
      updatedAchievements = state.achievements.map((ach) =>
        ach.id === 'ach-breakthrough-science' ? { ...ach, unlocked: true, unlockedAt: new Date().toISOString() } : ach
      );
      StorageService.saveAchievements(updatedAchievements);
    }

    set({
      resources: {
        ...state.resources,
        researchPoints: {
          ...state.resources.researchPoints,
          current: state.resources.researchPoints.current - topic.cost,
        },
      },
      unlockedResearch: updatedResearch,
      achievements: updatedAchievements,
      dailyLogs: [
        {
          id: Math.random().toString(),
          day: state.currentDay,
          message: `RESEARCH UNLOCKED: ${topic.title}! ${topic.effectDescription}`,
          type: 'success',
        },
        ...state.dailyLogs,
      ],
    });
    return true;
  },

  resolveEvent: (eventId: string, costSupplies: number, costPower: number, resolutionMessage: string) => {
    const state = get();
    const evt = state.activeEvents.find((e) => e.id === eventId);
    if (!evt || evt.resolved) return false;

    if (state.resources.supplies.current < costSupplies || state.resources.power.current < costPower) {
      soundFx.playAlert();
      return false;
    }

    soundFx.playConstruct();

    const updatedEvents = state.activeEvents.map((e) =>
      e.id === eventId ? { ...e, resolved: true } : e
    );

    set({
      resources: {
        ...state.resources,
        supplies: {
          ...state.resources.supplies,
          current: Math.max(0, state.resources.supplies.current - costSupplies),
        },
        power: {
          ...state.resources.power,
          current: Math.max(0, state.resources.power.current - costPower),
        },
      },
      activeEvents: updatedEvents,
      dailyLogs: [
        {
          id: Math.random().toString(),
          day: state.currentDay,
          message: `Crisis Mitigated: ${resolutionMessage}`,
          type: 'success',
        },
        ...state.dailyLogs,
      ],
    });
    return true;
  },

  conductSurveyExpedition: (_surveyId: number, method: 'rover' | 'eva' | 'orbital', anomalyName: string, title: string) => {
    const state = get();
    let sciReward = 8;
    let suppliesReward = 0;
    let powerCost = 0;
    let oxygenCost = 0;
    let logMsg = '';

    if (method === 'rover') {
      powerCost = 5;
      if (state.resources.power.current < powerCost) {
        soundFx.playAlert();
        return false;
      }
      sciReward = 15;
      suppliesReward = 2;
      logMsg = `Dispatched autonomous surface rover to survey ${anomalyName} (${title}). Gathered +${sciReward} Scientific Points, +${suppliesReward} Materials (-${powerCost} kWh Power).`;
      soundFx.playConstruct();
    } else if (method === 'eva') {
      oxygenCost = 6;
      if (state.resources.oxygen.current < oxygenCost) {
        soundFx.playAlert();
        return false;
      }
      sciReward = 25;
      suppliesReward = 5;
      logMsg = `Astronaut crew executed surface EVA at ${anomalyName} (${title}). Harvested +${sciReward} Scientific Points, +${suppliesReward} Mineral Materials (-${oxygenCost} kg O₂).`;
      soundFx.playResearchUnlock();
    } else {
      sciReward = 8;
      logMsg = `Orbital remote sensors surveyed ${anomalyName} from orbit. Gathered +${sciReward} Scientific Telemetry.`;
      soundFx.playClick();
    }

    const updatedRes = { ...state.resources };
    if (powerCost > 0) {
      updatedRes.power = { ...updatedRes.power, current: Math.max(0, updatedRes.power.current - powerCost) };
    }
    if (oxygenCost > 0) {
      updatedRes.oxygen = { ...updatedRes.oxygen, current: Math.max(0, updatedRes.oxygen.current - oxygenCost) };
    }
    updatedRes.researchPoints = { ...updatedRes.researchPoints, current: updatedRes.researchPoints.current + sciReward };
    if (suppliesReward > 0) {
      updatedRes.supplies = { ...updatedRes.supplies, current: Math.min(updatedRes.supplies.max, updatedRes.supplies.current + suppliesReward) };
    }

    set({
      resources: updatedRes,
      dailyLogs: [
        {
          id: Math.random().toString(),
          day: state.currentDay,
          message: logMsg,
          type: 'success',
        },
        ...state.dailyLogs,
      ],
    });
    return true;
  },

  updateSettings: (newSettings) => {
    const updated = { ...get().settings, ...newSettings };
    soundFx.setSoundEnabled(updated.soundEnabled);
    soundFx.setVolume(updated.soundVolume);
    StorageService.saveSettings(updated);
    set({ settings: updated });
  },

  resetAllProgress: () => {
    StorageService.resetAllProgress();
    soundFx.playAlert();
    set({
      campaignProgress: {
        unlockedMissionIndex: 1,
        completedMissionIds: [],
        missionStars: {},
        totalScoreEarned: 0,
      },
      achievements: INITIAL_ACHIEVEMENTS,
      settings: StorageService.loadSettings(),
      currentView: 'landing',
    });
  },
}));
